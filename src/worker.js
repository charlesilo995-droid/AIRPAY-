const APP_NAME = "AIRPAY";
const PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#071a33"><title>AIRPAY — Your money, one place</title>
<style>
:root{--navy:#071a33;--navy2:#102b4d;--mint:#16c79a;--mint2:#dffaf2;--ink:#12243a;--muted:#7d8ba0;--line:#e8edf4;--bg:#f4f7fb;--white:#fff}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}button,input{font:inherit}button{cursor:pointer}.shell{min-height:100vh}.topbar{height:76px;background:var(--navy);color:white;display:flex;align-items:center;justify-content:space-between;padding:0 max(22px,calc((100% - 1180px)/2))}.logo{font-size:25px;font-weight:900;letter-spacing:.09em}.logo span{color:#36e0b2}.secure{font-size:12px;color:#b5c7d9}.wrap{max-width:1180px;margin:32px auto;padding:0 20px}.authgrid{display:grid;grid-template-columns:1.05fr .95fr;gap:34px;align-items:center;max-width:980px;margin:52px auto}.hero{padding:20px}.pill{display:inline-flex;gap:8px;align-items:center;background:var(--mint2);color:#087c60;padding:8px 12px;border-radius:30px;font-size:12px;font-weight:800}.hero h1{font-size:clamp(38px,5vw,58px);line-height:1.03;letter-spacing:-.05em;color:var(--navy);margin:18px 0}.hero p{font-size:16px;line-height:1.7;color:var(--muted);max-width:430px}.features{display:flex;gap:18px;flex-wrap:wrap;margin-top:28px;color:#52657b;font-size:13px;font-weight:700}.card{background:white;border:1px solid var(--line);border-radius:24px;padding:30px;box-shadow:0 18px 60px #102b4d0b}.card h2{margin:0 0 6px;font-size:25px;color:var(--navy)}.sub{color:var(--muted);font-size:13px;line-height:1.5}.tabs{display:flex;background:#f1f4f8;padding:4px;border-radius:12px;margin:22px 0}.tabs button{flex:1;border:0;background:transparent;border-radius:9px;padding:11px;color:#758399;font-weight:800}.tabs button.active{background:white;color:var(--navy);box-shadow:0 2px 8px #102b4d12}label{display:block;font-size:12px;font-weight:800;margin:16px 0 7px;color:#42536a}input{width:100%;padding:14px 15px;border:1px solid #dce4ee;border-radius:11px;outline:none;background:white}input:focus{border-color:var(--mint);box-shadow:0 0 0 3px #16c79a1c}.primary{width:100%;border:0;background:var(--mint);color:#032c24;padding:15px;border-radius:12px;font-weight:900;margin-top:20px}.primary:disabled{opacity:.6}.linkbtn{border:0;background:transparent;color:#087e65;font-weight:800;padding:10px 0}.msg{font-size:13px;line-height:1.5;margin-top:14px;color:#b44b38;min-height:20px}.msg.ok{color:#078465}.fine{font-size:11px;color:#9aa5b4;line-height:1.5;margin-top:16px}.dash{display:none}.dashhead{display:flex;align-items:center;justify-content:space-between;margin:25px 0}.welcome{font-size:25px;font-weight:900;color:var(--navy)}.muted{color:var(--muted);font-size:13px;margin-top:5px}.logout{border:1px solid var(--line);background:white;border-radius:10px;padding:10px 14px;font-weight:800;color:#43556b}.balance{background:linear-gradient(125deg,#071a33,#143d62);color:white;border-radius:24px;padding:28px;position:relative;overflow:hidden}.balance:after{content:"";position:absolute;width:220px;height:220px;border-radius:50%;background:#16c79a22;right:-55px;top:-90px}.bal-label{color:#bfd0df;font-size:13px}.amount{font-size:clamp(36px,6vw,48px);font-weight:900;letter-spacing:-.04em;margin:12px 0}.accounttag{font-size:11px;color:#c3d2e0}.actions{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:20px 0}.action{background:white;border:1px solid var(--line);border-radius:17px;padding:18px 10px;text-align:center;color:var(--navy);font-weight:800;font-size:12px}.action i{display:grid;place-items:center;width:42px;height:42px;border-radius:13px;background:var(--mint2);color:#087e65;font-style:normal;font-size:20px;margin:0 auto 10px}.section{background:white;border:1px solid var(--line);border-radius:20px;padding:22px;margin-top:18px}.section h3{margin:0 0 8px;color:var(--navy)}.empty{padding:28px;text-align:center;color:#8a98aa;font-size:13px}.bottom{display:none}.hidden{display:none!important}@media(max-width:760px){.topbar{height:65px;padding:0 18px}.authgrid{grid-template-columns:1fr;margin:20px auto;gap:16px}.hero{padding:12px 4px}.hero h1{font-size:39px;margin:12px 0}.hero p{font-size:14px}.features{gap:10px}.card{padding:23px}.wrap{padding:0 14px;margin:20px auto}.dashhead{margin:16px 2px}.actions{grid-template-columns:repeat(2,1fr);gap:10px}.action{padding:15px 8px}.bottom{display:flex;position:fixed;bottom:0;left:0;right:0;background:white;border-top:1px solid var(--line);justify-content:space-around;padding:10px 3px calc(10px + env(safe-area-inset-bottom));z-index:5}.bottom button{border:0;background:none;color:#758399;font-size:10px;font-weight:800}.bottom b{display:block;font-size:19px;margin-bottom:3px}.dash .wrap{padding-bottom:90px}}
</style></head><body><div class="shell"><header class="topbar"><div class="logo">AIR<span>PAY</span></div><div class="secure">● Secure account access</div></header>
<main id="auth" class="authgrid"><section class="hero"><div class="pill">✦ YOUR FINANCES, SIMPLIFIED</div><h1>One account.<br>More possibilities.</h1><p>Welcome to AIRPAY. A simple place to manage your account as we build reliable financial services step by step.</p><div class="features"><span>✓ Secure access</span><span>✓ Clear records</span><span>✓ Built for Nigeria</span></div></section>
<section class="card"><h2 id="formTitle">Welcome back</h2><div class="sub" id="formSub">Sign in to continue to your AIRPAY account.</div><div class="tabs"><button id="loginTab" class="active" type="button">Sign in</button><button id="registerTab" type="button">Create account</button></div><form id="authForm"><div id="nameField" class="hidden"><label for="fullName">FULL NAME</label><input id="fullName" autocomplete="name" placeholder="Your full name" maxlength="100"></div><label for="email">EMAIL ADDRESS</label><input id="email" type="email" autocomplete="email" placeholder="name@example.com" required maxlength="254"><label for="password">PASSWORD</label><input id="password" type="password" autocomplete="current-password" placeholder="Enter your password" required minlength="10" maxlength="128"><button class="primary" id="submitBtn" type="submit">Sign in securely</button></form><button id="forgotBtn" class="linkbtn" type="button">Forgot password?</button><div id="message" class="msg" role="status" aria-live="polite"></div><div class="fine">Never share your password, card PIN or one-time codes. AIRPAY preview does not accept deposits or process real payments.</div></section></main>
<main id="dashboard" class="dash"><div class="wrap"><div class="dashhead"><div><div class="welcome" id="welcome">Good to see you</div><div class="muted">Your AIRPAY account overview</div></div><button class="logout" id="logoutBtn">Sign out ↗</button></div><section class="balance"><div class="bal-label">Available wallet balance · Demo display</div><div class="amount">₦0.00</div><div class="accounttag">NGN WALLET · LIVE BALANCE NOT CONNECTED</div></section><div class="actions"><button class="action" data-feature="Add money"><i>＋</i>Add money</button><button class="action" data-feature="Transfer"><i>↗</i>Transfer</button><button class="action" data-feature="Airtime"><i>▤</i>Airtime</button><button class="action" data-feature="Pay bills"><i>⌁</i>Pay bills</button></div><section class="section"><h3>Recent activity</h3><div class="empty">No transactions yet.<br>Your account activity will appear here.</div></section><section class="section"><h3>Account security</h3><div class="muted" id="userEmail"></div><div class="muted">Email verified · Secure session enabled</div></section></div><nav class="bottom"><button><b>⌂</b>Home</button><button data-feature="Payments"><b>⇄</b>Payments</button><button data-feature="Activity"><b>◷</b>Activity</button><button data-feature="Profile"><b>◎</b>Profile</button></nav></main></div>
<script>
const $=id=>document.getElementById(id);let mode="login";
function message(text,ok=false){$("message").textContent=text;$("message").className="msg"+(ok?" ok":"")}
function setMode(next){mode=next;$("loginTab").classList.toggle("active",mode==="login");$("registerTab").classList.toggle("active",mode==="register");$("nameField").classList.toggle("hidden",mode!=="register");$("forgotBtn").classList.toggle("hidden",mode!=="login");$("formTitle").textContent=mode==="login"?"Welcome back":"Create your AIRPAY account";$("formSub").textContent=mode==="login"?"Sign in to continue to your AIRPAY account.":"Register with your email and create a strong password.";$("submitBtn").textContent=mode==="login"?"Sign in securely":"Create account";$("password").autocomplete=mode==="login"?"current-password":"new-password";message("")}
async function api(path,body){const res=await fetch(path,{method:"POST",headers:{"content-type":"application/json"},credentials:"same-origin",body:JSON.stringify(body)});const data=await res.json().catch(()=>({error:"Unexpected response"}));if(!res.ok)throw new Error(data.error||data.message||"Request failed");return data}
function showDashboard(user){$("auth").style.display="none";$("dashboard").style.display="block";$("welcome").textContent="Hello, "+(user.fullName||"AIRPAY user");$("userEmail").textContent=user.email||""}
async function checkSession(){try{const r=await fetch("/api/auth/me",{credentials:"same-origin"});if(r.ok){const d=await r.json();showDashboard(d.user)}}catch{}}
$("loginTab").onclick=()=>setMode("login");$("registerTab").onclick=()=>setMode("register");
$("authForm").onsubmit=async e=>{e.preventDefault();const btn=$("submitBtn");btn.disabled=true;btn.textContent="Please wait…";message("");try{if(mode==="register"){const d=await api("/api/auth/register",{fullName:$("fullName").value.trim(),email:$("email").value.trim(),password:$("password").value});message(d.message||"Check your email to verify your account.",true)}else{const d=await api("/api/auth/login",{email:$("email").value.trim(),password:$("password").value});showDashboard(d.user)}}catch(err){message(err.message)}finally{btn.disabled=false;btn.textContent=mode==="login"?"Sign in securely":"Create account"}};
$("forgotBtn").onclick=async()=>{const email=$("email").value.trim();if(!email){message("Enter your email address first.");return}try{const d=await api("/api/auth/forgot-password",{email});message(d.message||"If your account exists, reset instructions will be sent.",true)}catch(err){message(err.message)}};
$("logoutBtn").onclick=async()=>{try{await api("/api/auth/logout",{});}finally{$("dashboard").style.display="none";$("auth").style.display="grid";setMode("login");message("You have signed out.",true)}};
document.querySelectorAll("[data-feature]").forEach(b=>b.addEventListener("click",()=>alert(b.dataset.feature+" will be enabled after secure payment integrations are completed. No money has been moved.")));
checkSession();
</script></body></html>`;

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
        env.DB.prepare("INSERT INTO wallets(id,user_id,currency,available_balance_minor,ledger_balance_minor) VALUES(?,?,?,0,0)").bind(id(),userId,"NGN"),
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
  if (request.method==="GET" && path==="/reset-password") {
    const page = "<!doctype html><html lang='en'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Reset AIRPAY password</title><body style='font-family:system-ui;background:#f4f7fb;padding:24px'><main style='max-width:420px;margin:8vh auto;background:white;padding:28px;border-radius:20px'><h1>Reset your password</h1><p>Choose a new password with at least 10 characters.</p><form id='f'><input id='p' type='password' minlength='10' maxlength='128' required placeholder='New password' style='display:block;width:100%;padding:14px;box-sizing:border-box;margin:16px 0'><button style='padding:14px;width:100%;background:#16c79a;border:0;border-radius:10px;font-weight:bold'>Update password</button></form><p id='m' role='status'></p><script>document.getElementById('f').onsubmit=async e=>{e.preventDefault();const token=new URLSearchParams(location.search).get('token')||'';const r=await fetch('/api/auth/reset-password',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({token,password:document.getElementById('p').value})});const d=await r.json();document.getElementById('m').textContent=d.message||d.error||'Request failed';};</script></main></body></html>";
    return new Response(page,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff"}});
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
    return new Response(PAGE,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff","referrer-policy":"strict-origin-when-cross-origin"}});
  }
};