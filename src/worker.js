const APP_NAME = "AIRPAY";
const PBKDF2_ITERATIONS = 310000;
const SESSION_SECONDS = 60 * 60 * 24 * 7;
const TOKEN_SECONDS = 30 * 60;

const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", ...headers }
});
const id = () => crypto.randomUUID();
const b64url = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const randomToken = () => b64url(crypto.getRandomValues(new Uint8Array(32)));
const hex = (bytes) => [...new Uint8Array(bytes)].map(x=>x.toString(16).padStart(2,"0")).join("");
const digest = async (value) => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)));
async function hashPassword(password, salt) {
  const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:new Uint8Array(salt.match(/.{2}/g).map(x=>parseInt(x,16))),iterations:PBKDF2_ITERATIONS}, material, 256);
  return hex(bits);
}
function validEmail(email) { return typeof email === "string" && email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
function cookie(name, value, maxAge) { return `${name}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`; }
function clearCookie() { return "airpay_session=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0"; }
function getCookie(request, name) {
  const raw = request.headers.get("Cookie") || "";
  const item = raw.split(";").map(x=>x.trim()).find(x=>x.startsWith(name+"="));
  return item ? item.slice(name.length+1) : "";
}
async function sendMail(env, to, subject, textBody, htmlBody) {
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) throw new Error("EMAIL_NOT_CONFIGURED");
  const response = await fetch("https://api.resend.com/emails", {
    method:"POST",
    headers:{"Authorization":`Bearer ${env.RESEND_API_KEY}`,"Content-Type":"application/json"},
    body:JSON.stringify({from:env.EMAIL_FROM,to:[to],subject,text:textBody,html:htmlBody})
  });
  if (!response.ok) throw new Error("EMAIL_SEND_FAILED");
}
async function rateLimit(db, key, max, minutes) {
  const now = new Date();
  const row = await db.prepare("SELECT attempts, window_started_at FROM auth_rate_limits WHERE rate_key=?").bind(key).first();
  if (!row || (now - new Date(row.window_started_at)) > minutes*60000) {
    await db.prepare("INSERT INTO auth_rate_limits(rate_key,attempts,window_started_at) VALUES(?,1,?) ON CONFLICT(rate_key) DO UPDATE SET attempts=1,window_started_at=excluded.window_started_at").bind(key,now.toISOString()).run();
    return false;
  }
  if (row.attempts >= max) return true;
  await db.prepare("UPDATE auth_rate_limits SET attempts=attempts+1 WHERE rate_key=?").bind(key).run();
  return false;
}
async function sessionUser(request, env) {
  const raw = getCookie(request,"airpay_session");
  if (!raw) return null;
  const tokenHash = await digest(raw);
  return await env.DB.prepare("SELECT u.id,u.email,u.full_name,u.email_verified,u.status FROM auth_sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.revoked_at IS NULL AND s.expires_at>? AND u.status='active' AND u.email_verified=1").bind(tokenHash,new Date().toISOString()).first();
}
async function createSession(userId, env) {
  const raw = randomToken();
  await env.DB.prepare("INSERT INTO auth_sessions(id,user_id,token_hash,expires_at) VALUES(?,?,?,?)").bind(id(),userId,await digest(raw),new Date(Date.now()+SESSION_SECONDS*1000).toISOString()).run();
  return raw;
}
async function handleAuth(request, env, url) {
  if (!env.DB) return json({error:"Database is not configured"},503);
  const path=url.pathname;
  if (request.method==="POST" && path==="/api/auth/register") {
    const body=await request.json().catch(()=>null);
    if (!body || !validEmail(body.email) || typeof body.fullName!=="string" || body.fullName.trim().length<2 || body.fullName.length>100 || typeof body.password!=="string" || body.password.length<10 || body.password.length>128) return json({error:"Enter a valid name, email and password (10–128 characters)."},400);
    const email=body.email.trim().toLowerCase();
    if (await rateLimit(env.DB,"register:"+email,4,60)) return json({error:"Too many attempts. Try again later."},429);
    const exists=await env.DB.prepare("SELECT id FROM users WHERE email=?").bind(email).first();
    if (exists) return json({message:"If this email can be registered, a verification message will be sent."},202);
    const userId=id(), salt=hex(crypto.getRandomValues(new Uint8Array(16))), passwordHash=await hashPassword(body.password,salt);
    const token=randomToken(), tokenHash=await digest(token), expires=new Date(Date.now()+TOKEN_SECONDS*1000).toISOString();
    try {
      await env.DB.batch([
        env.DB.prepare("INSERT INTO users(id,email,full_name,password_hash,password_salt,email_verified,status) VALUES(?,?,?,?,?,0,'pending_verification')").bind(userId,email,body.fullName.trim(),passwordHash,salt),
        env.DB.prepare("INSERT INTO profiles(user_id) VALUES(?)").bind(userId),
        env.DB.prepare("INSERT INTO email_verification_tokens(id,user_id,token_hash,expires_at) VALUES(?,?,?,?)").bind(id(),userId,tokenHash,expires)
      ]);
      const link=`${url.origin}/api/auth/verify?token=${encodeURIComponent(token)}`;
      await sendMail(env,email,"Verify your AIRPAY email",`Welcome to AIRPAY. Verify your email using this link: ${link}`,`<p>Welcome to AIRPAY.</p><p><a href="${link}">Verify your email address</a></p><p>This link expires in 30 minutes.</p>`);
    } catch (error) {
      await env.DB.batch([
        env.DB.prepare("DELETE FROM users WHERE id=? AND email_verified=0").bind(userId),
        env.DB.prepare("DELETE FROM email_verification_tokens WHERE user_id=?").bind(userId)
      ]).catch(()=>{});
      return json({error:error.message==="EMAIL_NOT_CONFIGURED"?"Email delivery is not configured yet. AIRPAY registration is temporarily unavailable.":"Could not complete registration. Please try again later."},503);
    }
    return json({message:"Account created. Check your email for the verification link."},201);
  }
  if (request.method==="GET" && path==="/api/auth/verify") {
    const token=url.searchParams.get("token")||"";
    if (token.length<30 || token.length>200) return json({error:"Invalid or expired verification link."},400);
    const tokenHash=await digest(token), now=new Date().toISOString();
    const row=await env.DB.prepare("SELECT user_id FROM email_verification_tokens WHERE token_hash=? AND consumed_at IS NULL AND expires_at>?").bind(tokenHash,now).first();
    if (!row) return json({error:"Invalid or expired verification link."},400);
    await env.DB.batch([
      env.DB.prepare("UPDATE users SET email_verified=1,status='active',updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(row.user_id),
      env.DB.prepare("UPDATE email_verification_tokens SET consumed_at=? WHERE token_hash=?").bind(now,tokenHash)
    ]);
    return new Response("<!doctype html><html><meta name='viewport' content='width=device-width'><title>AIRPAY verified</title><body style='font-family:system-ui;padding:40px;text-align:center'><h1>Email verified</h1><p>Your AIRPAY account is ready. You can return to the app and sign in.</p></body></html>",{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}});
  }
  if (request.method==="POST" && path==="/api/auth/login") {
    const body=await request.json().catch(()=>null);
    if (!body || !validEmail(body.email) || typeof body.password!=="string") return json({error:"Enter your email and password."},400);
    const email=body.email.trim().toLowerCase();
    if (await rateLimit(env.DB,"login:"+email,8,15)) return json({error:"Too many login attempts. Try again in 15 minutes."},429);
    const user=await env.DB.prepare("SELECT id,email,full_name,password_hash,password_salt,email_verified,status FROM users WHERE email=?").bind(email).first();
    if (!user) return json({error:"Email or password is incorrect."},401);
    const candidate=await hashPassword(body.password,user.password_salt);
    if (candidate!==user.password_hash) return json({error:"Email or password is incorrect."},401);
    if (!user.email_verified || user.status!=="active") return json({error:"Please verify your email before signing in."},403);
    const session=await createSession(user.id,env);
    await env.DB.prepare("INSERT INTO audit_events(id,actor_user_id,event_type,target_type,target_id) VALUES(?,?,'login','user',?)").bind(id(),user.id,user.id).run();
    return json({user:{id:user.id,email:user.email,fullName:user.full_name},message:"Signed in successfully."},200,{"set-cookie":cookie("airpay_session",session,SESSION_SECONDS)});
  }
  if (request.method==="GET" && path==="/api/auth/me") {
    const user=await sessionUser(request,env);
    if (!user) return json({error:"Not signed in."},401);
    return json({user:{id:user.id,email:user.email,fullName:user.full_name,emailVerified:!!user.email_verified}});
  }
  if (request.method==="POST" && path==="/api/auth/logout") {
    const raw=getCookie(request,"airpay_session");
    if (raw) await env.DB.prepare("UPDATE auth_sessions SET revoked_at=? WHERE token_hash=? AND revoked_at IS NULL").bind(new Date().toISOString(),await digest(raw)).run();
    return json({message:"Signed out."},200,{"set-cookie":clearCookie()});
  }
  if (request.method==="POST" && path==="/api/auth/forgot-password") {
    const body=await request.json().catch(()=>null);
    if (!body || !validEmail(body.email)) return json({message:"If an account exists, password reset instructions will be sent."},202);
    const email=body.email.trim().toLowerCase();
    if (await rateLimit(env.DB,"reset:"+email,3,60)) return json({message:"If an account exists, password reset instructions will be sent."},202);
    const user=await env.DB.prepare("SELECT id FROM users WHERE email=? AND status='active' AND email_verified=1").bind(email).first();
    if (user) {
      const token=randomToken(), tokenHash=await digest(token), expires=new Date(Date.now()+TOKEN_SECONDS*1000).toISOString();
      await env.DB.prepare("INSERT INTO password_reset_tokens(id,user_id,token_hash,expires_at) VALUES(?,?,?,?)").bind(id(),user.id,tokenHash,expires).run();
      const link=`${url.origin}/reset-password?token=${encodeURIComponent(token)}`;
      try { await sendMail(env,email,"Reset your AIRPAY password",`Reset your password using this link: ${link}`,`<p><a href="${link}">Reset your AIRPAY password</a></p><p>This link expires in 30 minutes.</p>`); }
      catch { return json({error:"Password reset email is temporarily unavailable. Please try again later."},503); }
    }
    return json({message:"If an account exists, password reset instructions will be sent."},202);
  }
  if (request.method==="POST" && path==="/api/auth/reset-password") {
    const body=await request.json().catch(()=>null);
    if (!body || typeof body.token!=="string" || body.token.length<30 || typeof body.password!=="string" || body.password.length<10 || body.password.length>128) return json({error:"Invalid reset request. Use a valid link and a password of at least 10 characters."},400);
    const tokenHash=await digest(body.token), now=new Date().toISOString();
    const row=await env.DB.prepare("SELECT user_id FROM password_reset_tokens WHERE token_hash=? AND consumed_at IS NULL AND expires_at>?").bind(tokenHash,now).first();
    if (!row) return json({error:"This reset link is invalid or expired."},400);
    const salt=hex(crypto.getRandomValues(new Uint8Array(16))), passwordHash=await hashPassword(body.password,salt);
    await env.DB.batch([
      env.DB.prepare("UPDATE users SET password_hash=?,password_salt=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(passwordHash,salt,row.user_id),
      env.DB.prepare("UPDATE password_reset_tokens SET consumed_at=? WHERE token_hash=?").bind(now,tokenHash),
      env.DB.prepare("UPDATE auth_sessions SET revoked_at=? WHERE user_id=? AND revoked_at IS NULL").bind(now,row.user_id)
    ]);
    return json({message:"Password updated. Sign in with your new password."});
  }
  return json({error:"Route not found."},404);
}
export default {
  async fetch(request, env) {
    const url=new URL(request.url);
    if (url.pathname==="/health") return json({app:APP_NAME,status:"ok",stage:"authentication-api",database:!!env.DB});
    if (url.pathname.startsWith("/api/auth/")) return handleAuth(request,env,url).catch(()=>json({error:"Unexpected server error."},500));
    if (request.method!=="GET" && request.method!=="HEAD") return json({error:"Route not implemented."},404);
    if (url.pathname!=="/") return json({error:"Not found."},404);
    return new Response("AIRPAY foundation is being rebuilt. Authentication API is available when the Worker is deployed and email secrets are configured.",{headers:{"content-type":"text/plain; charset=utf-8","cache-control":"no-store"}});
  }
};