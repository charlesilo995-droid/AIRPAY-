const APP_NAME = "AIRPAY";

const PAGE = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#071b35">
  <title>AIRPAY — Banking made simple</title>
  <style>
    *{box-sizing:border-box}body{margin:0;font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;background:#f3f6fb;color:#10243d}
    .top{background:#071b35;color:#fff;padding:22px max(22px,calc((100% - 1080px)/2));display:flex;align-items:center;justify-content:space-between}
    .brand{font-size:24px;font-weight:850;letter-spacing:.08em}.brand span{color:#27d4a5}
    .tag{font-size:12px;color:#b9c9dc}
    main{max-width:1080px;margin:48px auto;padding:0 20px;display:grid;grid-template-columns:1.15fr .85fr;gap:28px;align-items:center}
    .intro{padding:28px 10px}.eyebrow{color:#078b70;font-weight:750;font-size:12px;letter-spacing:.15em;text-transform:uppercase}
    h1{font-size:clamp(36px,6vw,58px);line-height:1.04;margin:14px 0;color:#071b35;letter-spacing:-.04em}
    .lead{font-size:17px;line-height:1.7;color:#5c6d82;max-width:500px}
    .panel{background:#fff;border:1px solid #e5ebf3;border-radius:24px;padding:30px;box-shadow:0 18px 55px #0c254010}
    .panel h2{margin:0 0 8px;font-size:25px}.muted{color:#738196;font-size:14px;line-height:1.5}
    label{display:block;font-size:13px;font-weight:700;margin:20px 0 8px}
    input{width:100%;padding:15px;border:1px solid #dce4ef;border-radius:12px;font:inherit;outline:none}
    input:focus{border-color:#0ba982;box-shadow:0 0 0 3px #0ba98218}
    button{width:100%;margin-top:20px;padding:15px;border:0;border-radius:12px;background:#0ba982;color:white;font-size:15px;font-weight:800}
    .notice{margin-top:14px;padding:12px;border-radius:12px;background:#f1f6fb;color:#65758a;font-size:12px;line-height:1.5}
    footer{max-width:1080px;margin:20px auto;padding:20px;color:#8492a4;font-size:12px}
    @media(max-width:760px){main{grid-template-columns:1fr;margin:24px auto;gap:16px}.intro{padding:18px 4px}.panel{padding:24px}.top{padding:18px 20px}}
  </style>
</head>
<body>
  <header class="top"><div class="brand">AIR<span>PAY</span></div><div class="tag">A fresh start · Secure by design</div></header>
  <main>
    <section class="intro">
      <div class="eyebrow">Your money, made simpler</div>
      <h1>Everyday banking.<br>One clear place.</h1>
      <p class="lead">AIRPAY is being rebuilt from the ground up. We're putting the foundations first: reliable accounts, clear transactions and security before live financial services.</p>
    </section>
    <section class="panel">
      <h2>Welcome to AIRPAY</h2>
      <p class="muted">The new account system is not active yet. This page is the clean project starting point.</p>
      <label for="email">Email address</label>
      <input id="email" type="email" autocomplete="email" placeholder="you@example.com" disabled>
      <label for="password">Password</label>
      <input id="password" type="password" autocomplete="current-password" placeholder="Password" disabled>
      <button type="button" disabled style="opacity:.55;cursor:not-allowed">Sign in — coming after secure auth setup</button>
      <div class="notice">No real deposits, transfers, airtime purchases or payments are enabled on this rebuild yet. Never enter bank passwords, card PINs or API secrets on this preview.</div>
    </section>
  </main>
  <footer>© AIRPAY · Rebuilding carefully, one verified step at a time.</footer>
</body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json({ app: APP_NAME, status: "ok", stage: "clean-foundation" });
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return Response.json({ error: "Route not implemented yet" }, { status: 501 });
    }
    if (url.pathname !== "/") {
      return Response.json({ error: "Not found" }, { status: 404 });
    }
    return new Response(PAGE, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
        "x-content-type-options": "nosniff",
        "referrer-policy": "strict-origin-when-cross-origin"
      }
    });
  }
};
