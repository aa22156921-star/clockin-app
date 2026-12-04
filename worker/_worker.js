var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// _worker.js
var EMPLOYEE_HTML = `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0f766e">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="\u6D2A\u82F1\u5925\u4F34 \u00D7 \u4EBA\u6613\u7CFB\u7D71">
<link rel="icon" href="/fav-64.png">
<link rel="apple-touch-icon" href="/icon-180.png">
<link rel="manifest" href="/manifest.json">
<title>\u6D2A\u82F1\u5925\u4F34 \u00D7 \u4EBA\u6613\u7CFB\u7D71</title>
<style>
  :root { --brand:#0f766e; --ok:#15803d; --warn:#b45309; --bad:#b91c1c; --bg:#f4f6f5; --text:#1c2421; --muted:#5f6b67; --line:#e2e8e6; }
  * { box-sizing:border-box; }
  body { margin:0; font-family:-apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif; background:var(--bg); color:var(--text);
         padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom); }
  main { max-width:440px; margin:0 auto; padding:18px 16px 40px; }
  .card { background:#fff; border-radius:14px; padding:18px; box-shadow:0 1px 3px rgba(0,0,0,.06); margin-bottom:14px; }
  h1 { font-size:21px; margin:4px 0 14px; }
  h2 { font-size:17px; margin:0 0 10px; }
  p, li { line-height:1.7; font-size:15px; }
  ol { padding-left:20px; margin:8px 0; }
  .muted { color:var(--muted); font-size:13px; line-height:1.6; }
  button { font-size:17px; padding:14px; border:1px solid #cfd8d5; border-radius:12px; background:#fff; color:var(--text); width:100%; }
  button.main { background:var(--brand); color:#fff; border-color:var(--brand); font-weight:700; }
  button:disabled { opacity:.5; }
  input.name { width:100%; font-size:22px; text-align:center; padding:12px; border:1px solid #cfd8d5; border-radius:12px; margin:8px 0 14px; }
  input.code { width:100%; font-size:28px; letter-spacing:10px; text-align:center; padding:12px; border:1px solid #cfd8d5; border-radius:12px; margin:8px 0 14px; }
  label.chk { display:flex; gap:10px; align-items:flex-start; font-size:15px; margin:14px 0; line-height:1.6; }
  label.chk input { width:22px; height:22px; flex:none; margin-top:2px; }
  .msg { font-size:14px; margin-top:10px; min-height:20px; }
  .msg.err { color:var(--bad); }
  header { text-align:center; margin:4px 0 14px; }
  #who { font-size:18px; font-weight:700; }
  #clock { font-size:46px; font-weight:700; font-variant-numeric:tabular-nums; margin-top:4px; }
  #date { color:var(--muted); }
  #status { border-left:6px solid #cbd5e1; }
  #status.ok { border-left-color:var(--ok); }
  #status.warn { border-left-color:var(--warn); }
  #status.err { border-left-color:var(--bad); }
  #sTitle { font-size:20px; font-weight:700; margin-bottom:6px; }
  #sDetail { color:var(--muted); font-size:14px; line-height:1.7; white-space:pre-line; }
  #todayLog { margin-top:8px; font-size:12.5px; color:var(--muted); }
  .shift { display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid var(--line); font-size:15px; }
  .shift:last-child { border-bottom:0; }
  h1.big { font-size:30px; text-align:center; line-height:1.35; margin:6px 0 18px; }
  .istep { display:flex; align-items:center; gap:14px; background:#fff; border-radius:18px; padding:16px; margin-bottom:12px; box-shadow:0 1px 3px rgba(0,0,0,.08); }
  .inum { flex:none; width:48px; height:48px; border-radius:50%; background:#0f766e; color:#fff; font-size:28px; font-weight:800; display:flex; align-items:center; justify-content:center; }
  .itxt { font-size:23px; font-weight:700; line-height:1.55; }
  .ibtn { display:inline-flex; align-items:center; gap:6px; font-size:23px; font-weight:800; color:#1a56db; border:2px solid #1a56db; border-radius:12px; padding:4px 12px; background:#eef3ff; vertical-align:middle; }
  .ibtn.sm { font-size:18px; padding:1px 8px; }
  .ibtn.sm svg { width:22px; height:22px; }
  .ihint { font-size:17px; color:#5f6b67; margin:-4px 0 14px 8px; line-height:1.8; }
  .appicon { display:inline-block; width:36px; height:36px; border-radius:9px; background:#0f766e; vertical-align:middle; position:relative; }
  .appicon::after { content:''; position:absolute; left:11px; top:7px; width:14px; height:14px; border:4px solid #fff; border-radius:50% 50% 50% 0; transform:rotate(-45deg); box-sizing:border-box; }
  .istep.warn { background:#fff7e6; border:2px solid #f0b429; }
  .istep.warn .inum { background:#d97706; }
  .isub { font-size:17px; color:#5f6b67; font-weight:400; margin-top:4px; }
  label.chk.big { font-size:21px; font-weight:700; margin:6px 0 0; }
  label.chk.big input { width:30px; height:30px; }
  button.huge { font-size:26px; padding:20px; border-radius:16px; margin-top:6px; }
  input.huge { font-size:30px; padding:16px; }
  .msg.big { font-size:20px; line-height:1.6; text-align:center; }
  .arrow { text-align:center; font-size:56px; color:#0f766e; animation:bob 1s infinite; }
  @keyframes bob { 0%,100% { transform:translateY(0); } 50% { transform:translateY(10px); } }
  .view { display:none; }
  .step { font-size:13px; color:var(--brand); font-weight:700; margin-bottom:4px; }
  .sync-note { text-align:right; font-size:12px; color:var(--muted); margin:4px 2px 0; }
  .row2 { display:flex; gap:10px; margin-bottom:14px; }
  .row2 button { font-size:21px; font-weight:800; padding:18px 8px; border-width:2px; border-color:var(--brand); color:var(--brand); }
  .seg { display:flex; gap:8px; flex-wrap:wrap; }
  .seg button { flex:1; min-width:28%; font-size:19px; padding:14px 6px; }
  .seg button.on, .chips button.on { background:var(--brand); color:#fff; border-color:var(--brand); font-weight:700; }
  .chips button { width:auto; display:inline-block; margin:0 6px 8px 0; font-size:17px; padding:10px 14px; }
  .lbl { display:block; font-size:18px; font-weight:700; margin:18px 0 8px; }
  .fin { width:100%; box-sizing:border-box; font-size:20px; padding:12px; border:1px solid #cfd8d5; border-radius:12px; background:#fff; }
  .req { padding:12px 0; border-bottom:1px solid var(--line); }
  .req:last-child { border-bottom:0; }
  .req b { font-size:17px; }
  .req .sub { color:var(--muted); font-size:14px; margin-top:4px; line-height:1.6; }
  .tag { display:inline-block; font-size:13px; padding:2px 8px; border-radius:99px; margin-right:6px; font-weight:700; }
  .t-pending { background:#fef3c7; color:#92400e; } .t-approved { background:#dcfce7; color:#166534; }
  .t-rejected { background:#fee2e2; color:#991b1b; } .t-cancelled { background:#eef1f0; color:#5f6b67; }
  .req .acts { display:flex; gap:8px; margin-top:10px; }
  .req .acts button { padding:10px; font-size:17px; }
  .req .acts .ok { background:var(--ok); color:#fff; border-color:var(--ok); font-weight:700; }
  #apprCard { border:2px solid #f0b429; }
  button.link { border:0; background:none; color:var(--muted); font-size:17px; text-decoration:underline; margin-top:6px; }
  .consent { background:#f8faf9; border:1px solid var(--line); border-radius:10px; padding:4px 14px; }
  /* \u4F11\u606F\u4E00\u4E0B\uFF1A2048 */
  #gCard summary { list-style:none; cursor:pointer; display:flex; align-items:center; justify-content:space-between; font-weight:700; font-size:17px; }
  #gCard summary::-webkit-details-marker { display:none; }
  #gCard summary:focus { outline:none; }
  #gCard summary .gHint { font-weight:400; font-size:13px; color:var(--muted); }
  #gCard[open] summary .gHint { display:none; }
  .gBar { display:flex; gap:8px; align-items:center; margin:12px 0 10px; }
  .gStat { flex:1; background:#f1f5f4; border-radius:10px; padding:6px 10px; text-align:center; }
  .gStat small { display:block; font-size:11px; color:var(--muted); letter-spacing:.5px; }
  .gStat b { font-size:20px; font-variant-numeric:tabular-nums; }
  .gBar button { width:auto; padding:10px 14px; font-size:15px; }
  #gBoard { position:relative; display:grid; grid-template-columns:repeat(4,1fr); grid-template-rows:repeat(4,1fr); gap:8px; padding:8px; border-radius:14px;
            background:linear-gradient(160deg,#0f3b37,#0b2a27); touch-action:none; user-select:none; -webkit-user-select:none; aspect-ratio:1; }
  #gBoard .t { border-radius:10px; display:flex; align-items:center; justify-content:center; font-weight:800; font-variant-numeric:tabular-nums;
               background:rgba(255,255,255,.06); color:#e7fffb; font-size:24px; transition:transform .08s; }
  #gBoard .t.pop { transform:scale(1.08); }
  #gOver { position:absolute; inset:0; border-radius:14px; background:rgba(8,30,28,.82); color:#e7fffb; display:none;
           flex-direction:column; align-items:center; justify-content:center; gap:10px; font-size:20px; font-weight:700; }
  #gOver button { width:auto; padding:10px 20px; }
  .gTip { font-size:12px; color:var(--muted); text-align:center; margin-top:8px; }
  .pfSheet { background:#fff; border:1px solid #cfd8d5; border-radius:10px; overflow:hidden; }
  .pfH { background:#0f766e; color:#fff; font-weight:700; font-size:15px; padding:7px 12px; }
  .pfH small { font-weight:normal; opacity:.85; }
  .pfR { display:flex; align-items:center; border-top:1px solid #e2e8e6; min-height:46px; margin:0; }
  .pfH + .pfR { border-top:0; }
  .pfR > span { flex:0 0 122px; align-self:stretch; display:flex; align-items:center; background:#f4f6f5; padding:0 8px 0 10px; font-size:14.5px; color:#33403c; white-space:nowrap; border-right:1px solid #e2e8e6; }
  .pfR > span i { color:#b91c1c; font-style:normal; margin-left:2px; }
  .pfR input, .pfR select, .pfR > b { flex:1; min-width:0; border:0; background:transparent; font-size:17px; padding:10px; outline:none; font-family:inherit; color:inherit; }
  .pfR input:focus, .pfR select:focus { background:#f0fdfa; }

  /* \u6DF1\u8272\u6A21\u5F0F\uFF08\u50CF Google \u7684\u6DF1\u8272\u4E3B\u984C\uFF09\uFF1A19:00\u201306:00 \u6216\u624B\u6A5F\u8A2D\u5B9A\u6DF1\u8272\u6642\u81EA\u52D5\u5207\u63DB\uFF1B\u53F3\u4E0B\u89D2\u53EF\u5207\u300C\u81EA\u52D5\uFF0F\u6DF1\u8272\uFF0F\u6DFA\u8272\u300D */
  html.dark { color-scheme:dark; --bg:#121614; --text:#e3e8e6; --muted:#9aa7a3; --line:#2c3633; --brand:#2bb3a3; --ok:#4ade80; --warn:#fbbf24; --bad:#f87171; }
  html.dark body { background:var(--bg); color:var(--text); }
  html.dark .card, html.dark .istep, html.dark .pfSheet { background:#1d2321; box-shadow:none; }
  html.dark button, html.dark .fin, html.dark input, html.dark select, html.dark textarea { background:#232a28; color:var(--text); border-color:#38443f; }
  html.dark button.main, html.dark .seg button.on, html.dark .chips button.on { background:#0f766e; border-color:#0f766e; color:#fff; }
  html.dark .req .acts .ok { background:#15803d; border-color:#15803d; color:#fff; }
  html.dark .t-pending { background:#3a2f12; color:#fcd34d; } html.dark .t-approved { background:#143322; color:#86efac; }
  html.dark .t-rejected { background:#3b1717; color:#fca5a5; } html.dark .t-cancelled { background:#262d2b; color:#9aa7a3; }
  html.dark .consent, html.dark .gStat, html.dark .pfR > span { background:#232a28; color:var(--text); }
  html.dark .pfR { border-color:#2c3633; } html.dark .pfR > span { border-color:#2c3633; }
  html.dark .pfR input:focus, html.dark .pfR select:focus { background:#16302c; }
  html.dark .istep.warn { background:#33290f; border-color:#a16207; }
  html.dark .ibtn { background:#1c2740; color:#93b4ff; border-color:#5b7fd6; }
  html.dark .ihint, html.dark .isub { color:var(--muted); }
  html.dark #status { border-left-color:#3a4642; }
  html.dark #apprCard { border-color:#a16207; }
  html.dark [style*="background:#fff7e6"], html.dark [style*="background:#fffbeb"] { background:#33290f !important; color:var(--text) !important; }
  html.dark [style*="background:#eef6f4"], html.dark [style*="background:#ecfdf5"], html.dark [style*="background:#f0fdf4"] { background:#16302c !important; color:var(--text) !important; }
  html.dark [style*="background:#fef2f2"] { background:#3b1717 !important; color:#fecaca !important; }
  html.dark [style*="background:#fff"] { background:#1d2321 !important; }
  html.dark a { color:#7dd3c8; }
  html.dark #themeBtn { background:#232a28; color:var(--text); border-color:#38443f; }
  #themeBtn { position:fixed; right:12px; bottom:calc(12px + env(safe-area-inset-bottom)); z-index:50; width:auto; font-size:13px; padding:7px 11px; border-radius:999px; border:1px solid #cfd8d5; background:#fff; color:#1c2421; box-shadow:0 1px 4px rgba(0,0,0,.12); opacity:.85; }
</style>
<script>(function () {
  var MODES = ['auto', 'dark', 'light'], NAME = { auto: '\u{1F313} \u81EA\u52D5', dark: '\u{1F319} \u6DF1\u8272', light: '\u2600\uFE0F \u6DFA\u8272' };
  function pref() { try { return localStorage.getItem('theme') || 'auto'; } catch (e) { return 'auto'; } }
  function apply() {
    var p = pref(), h = new Date().getHours(), sys = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches;
    var d = p === 'dark' || (p === 'auto' && (sys || h >= 19 || h < 6));
    document.documentElement.classList.toggle('dark', d);
    var b = document.getElementById('themeBtn'); if (b) b.textContent = NAME[p];
  }
  apply(); setInterval(apply, 60000);
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.createElement('button'); b.id = 'themeBtn'; b.type = 'button'; b.title = '\u81EA\u52D5\uFF1A\u665A\u4E0A 7 \u9EDE\u5230\u65E9\u4E0A 6 \u9EDE\u3001\u6216\u624B\u6A5F\u8A2D\u5B9A\u6DF1\u8272\u6642\u8B8A\u6697';
    b.onclick = function () { var p = MODES[(MODES.indexOf(pref()) + 1) % 3]; try { localStorage.setItem('theme', p); } catch (e) {} apply(); };
    document.body.appendChild(b); apply();
  });
})();<\/script>

</head>
<body>
<main>
  <!-- 0. iPhone\uFF1A\u5148\u52A0\u5230\u684C\u9762 -->
  <section class="view" id="vHome">
    <div style="text-align:center"><img src="/icon-180.png" alt="\u6D2A\u82F1" style="width:76px;height:76px;border-radius:18px;box-shadow:0 1px 4px rgba(0,0,0,.2)"></div>
    <h1 class="big">\u5148\u52A0\u5230\u624B\u6A5F\u684C\u9762</h1>
    <div class="istep"><div class="inum">1</div><div class="itxt">\u6309\u6700\u4E0B\u9762 <span class="ibtn"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#1a56db" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg> \u5206\u4EAB</span></div></div>
    <div class="istep"><div class="inum">2</div><div class="itxt">\u6309 <span class="ibtn"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#1a56db" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg> \u52A0\u5165\u4E3B\u756B\u9762</span></div></div>
    <div class="istep"><div class="inum">3</div><div class="itxt">\u6309 <span class="ibtn">\u65B0\u589E</span><div class="isub">\u518D\u5F9E\u684C\u9762\u7684 <b>\u6D2A\u82F1\u5925\u4F34 \u00D7 \u4EBA\u6613\u7CFB\u7D71</b> \u6253\u958B</div></div></div>
    <div class="arrow">\u2193</div>
    <button class="link" id="btnSkipHome">\u4E0D\u52A0\u684C\u9762\uFF0C\u76F4\u63A5\u958B\u59CB</button>
  </section>

  <!-- 1. \u8F38\u5165\u59D3\u540D\uFF0B\u540C\u610F\uFF08\u4E00\u500B\u756B\u9762\u5B8C\u6210\uFF09-->
  <section class="view" id="vStart">
    <div style="text-align:center"><img src="/icon-180.png" alt="\u6D2A\u82F1" style="width:76px;height:76px;border-radius:18px;box-shadow:0 1px 4px rgba(0,0,0,.2)"></div>
    <h1 class="big">\u8F38\u5165\u59D3\u540D\u8207\u8EAB\u5206\u8B49\u5B57\u865F</h1>
    <input class="name huge" id="code" autocomplete="name" maxlength="30" placeholder="\u4F8B\uFF1A\u738B\u5C0F\u660E">
    <input class="name huge" id="id5" maxlength="10" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="\u8EAB\u5206\u8B49\u5B57\u865F" style="text-transform:uppercase">
    <p class="muted" style="text-align:center;margin:-6px 0 12px;font-size:13px">\u53EA\u7528\u4F86\u78BA\u8A8D\u662F\u4F60\u672C\u4EBA\uFF0C\u7CFB\u7D71\u4E0D\u6703\u5132\u5B58\u8EAB\u5206\u8B49\u865F\u78BC</p>
    <button class="main huge" id="btnStart">\u958B\u59CB</button>
    <div class="msg big" id="rMsg"></div>
    <div class="istep warn" id="allowTip" style="margin-top:14px"><div class="itxt" style="font-size:20px">\u8DF3\u51FA\u8996\u7A97\u8ACB\u6309 <span class="ibtn">\u5141\u8A31</span></div></div>
    <p class="muted" style="text-align:center;margin-top:10px">\u6309\u300C\u958B\u59CB\u300D\u5373\u540C\u610F\u516C\u53F8\u5728\u4E0A\u4E0B\u73ED\u6642\u9593\u8A18\u9304\u6253\u5361\u4F4D\u7F6E\uFF0C\u50C5\u7528\u65BC\u51FA\u52E4\u7BA1\u7406\u3002</p>
  </section>

  <!-- 3. \u4E3B\u756B\u9762\uFF1A\u6253\u958B\u5373\u6253\u5361 -->
  <section class="view" id="vMain">
    <header style="position:relative;padding-top:30px">
      <a id="toClock" href="/clock" aria-label="\u5207\u63DB\u5230\u6253\u5361\u9418" style="position:absolute;left:0;top:0;width:50px;padding:6px 0 4px;border-radius:12px;background:#1F2A44;color:#F3EBD8;text-decoration:none;display:flex;flex-direction:column;align-items:center;gap:2px;box-shadow:0 1px 3px rgba(0,0,0,.25)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F3EBD8" stroke-width="2" stroke-linecap="round"><rect x="4" y="3" width="16" height="18" rx="3"/><circle cx="12" cy="12" r="5"/><path d="M12 9.5V12l1.8 1.2"/></svg><span style="font-size:11px;font-weight:700;letter-spacing:1px">\u6253\u5361\u9418</span></a>
      <div id="fbTip" style="position:absolute;left:16px;top:60px;writing-mode:vertical-rl;letter-spacing:2px;font-size:12px;line-height:1.3;color:var(--muted);cursor:pointer;border-left:2px solid var(--brand);padding:4px 2px;white-space:nowrap">\u554F\u984C\u53CD\u6620\u5728\u4E0B\u65B9</div>
      <div id="who" style="font-size:30px;font-weight:700;letter-spacing:.5px"></div>
      <div id="greet" style="font-size:19px;opacity:.9;margin-top:4px"></div>
      <div id="clock">--:--:--</div>
      <div id="date"></div>
      <div class="sync-note">\u51FA\u52E4\u7D00\u9304\u540C\u6B65\u532F\u5165\u4EBA\u6613\uFF08NUEIP\uFF09\u7CFB\u7D71</div>
    </header>
    <div class="card" id="peekCard" style="display:none;cursor:pointer"><h2 id="peekT">\u4ECA\u65E5\u51FA\u52E4</h2><div id="peekD" style="font-size:16px"></div><div class="muted" style="font-size:13px;margin-top:4px">\u9EDE\u9019\u88E1\u6253\u958B\u8003\u52E4\u67E5\u6838 \u203A</div></div>
    <div class="card" id="status">
      <div id="sTitle">\u5B9A\u4F4D\u4E2D</div>
      <div id="sDetail"></div>
      <div id="todayLog" style="display:none"></div>
      <div style="text-align:right;font-size:12px;color:var(--muted);margin-top:6px">\u5F8C\u53F0\u7D00\u9304\u81EA\u52D5\u9304\u5165\u4EBA\u6613 NUEIP \u7CFB\u7D71</div>
    </div>
    <div class="row2" style="margin-bottom:14px"><button class="main" id="btnClockIn" style="font-size:22px;padding:16px 0;color:#fff">\u4E0A\u73ED</button><button class="main" id="btnClockOut" style="font-size:22px;padding:16px 0;color:#fff">\u4E0B\u73ED</button></div>
        <button class="main" id="btnRetry" style="display:none">\u91CD\u65B0\u6253\u5361</button>
    <details class="card" id="ntcCard" style="display:none;padding:10px 14px;border-left:4px solid var(--warn)"><summary style="cursor:pointer;font-size:15px;font-weight:700">\uD83D\uDD14 \u901A\u77E5 <span id="ntcN" style="color:var(--bad)"></span><span class="muted" style="float:right;font-weight:normal;font-size:13px">\u9EDE\u958B\u770B \u203A</span><div id="ntcPeek" style="font-size:14px;font-weight:normal"></div></summary><div id="ntcList" style="margin-top:8px"></div></details>
    <div class="card" id="myCard" style="display:none"><h2>\u6211\u7684\u7533\u8ACB</h2><div id="myRecent"></div></div>
    <div class="row2"><button id="btnFix">\u88DC\u5361</button><button id="btnLeave">\u8ACB\u5047</button></div>
    <div class="row2"><button id="btnCheck">\u7C3D\u5230<small style="display:block;font-size:12px;font-weight:normal;opacity:.75;margin-top:2px">\uFF08\u5916\u52D9\u53EF\u6253\u5361\u7D00\u9304\uFF09</small></button><button id="btnOt">\u52A0\u73ED<small style="display:block;font-size:12px;font-weight:normal;opacity:.75;margin-top:2px">\uFF08\u5047\u65E5\u652F\u63F4\uFF09</small></button></div>
    <div class="row2"><button id="btnOut">\u5916\u51FA</button><button id="btnMine">\u6838\u51C6\u67E5\u8A62</button></div>
    <div class="row2"><button id="btnAtt">\u6211\u7684\u51FA\u52E4\u7D00\u9304</button><button id="btnBal">\u5047\u671F\u9918\u984D</button></div>
    <div class="row2" id="payRow"><button id="btnPay">\u85AA\u8CC7\u55AE</button><button id="btnReport" class="main" style="color:#fff;visibility:hidden">\u5831\u73ED<small style="display:block;font-size:12px;font-weight:normal;opacity:.85;margin-top:2px">\uFF08\u8A18\u9304\u73FE\u5728\u4F4D\u7F6E\uFF09</small></button></div>
    <div class="row2" id="bossRow" style="display:none"><button id="btnBoss">\u8003\u52E4\u67E5\u6838</button><button style="visibility:hidden" tabindex="-1" aria-hidden="true">\u3000</button></div>
    <div class="row2" id="msgRow"><button id="msgBtn" type="button">\u554F\u984C\u53CD\u6620<small style="display:block;font-size:12px;font-weight:normal;opacity:.75;margin-top:2px">\uFF08\u8A0A\u606F\u30FB\u56DE\u8986\uFF09</small><span id="msgDot" style="display:none;margin-left:5px;font-size:11px;color:#fff;background:var(--bad);border-radius:8px;padding:0 5px;vertical-align:top"></span></button><button style="visibility:hidden" tabindex="-1" aria-hidden="true">\u3000</button></div>
    <div class="card" id="apprCard" style="display:none"><h2>\u5F85\u6211\u6838\u51C6 <span id="apprN"></span></h2><div id="apprList"></div></div>
    <details class="card" id="supCard" style="display:none"><summary style="font-weight:700;font-size:17px;cursor:pointer">\u90E8\u5C6C\u51FA\u52E4\u6D88\u606F <span id="supN" class="muted"></span></summary>
      <div id="supToday" style="display:none;margin:8px 0;font-size:15px"></div>
      <div class="row2" style="margin:8px 0"><button id="supPdfD">今日考勤報表</button><button id="supPdfW">本週考勤報表</button></div>
      <p class="muted" style="margin:6px 0">只顯示今天（待核准的申請保留到處理完），\u6709\u73ED\u8868\u7684\u90E8\u5C6C\u3002\u6253\u5361\u7CFB\u7D71\u70BA\u4E3B\u3001\u4EBA\u6613\u70BA\u8F14\uFF08\u542B\u88DC\u5361\u3001\u5916\u51FA\u3001\u5831\u73ED\uFF09\uFF1B\u4EBA\u6613\u8CC7\u6599\u532F\u5165\u5F8C\u624D\u5224\u5B9A\uFF0C\u8DDF\u6708\u7D50\u4E00\u81F4\u3002</p>
      <div id="supList"></div></details>
    <details class="card" id="depCard" style="display:none"><summary style="font-weight:700;font-size:17px;cursor:pointer">\u4EE3\u7406\u4EBA</summary><div id="depBody" style="margin-top:8px"></div></details>
    <div class="card" id="shiftCard">
      <h2>\u6211\u7684\u73ED</h2>
      <div id="shifts"></div>
    </div>
    <details class="card" id="gCard" style="display:none">
      <summary><span>\u{1F3AE} \u4F11\u606F\u4E00\u4E0B\uFF1A2048</span><span class="gHint">\u9EDE\u958B\u73A9 \u203A</span></summary>
      <div class="gBar"><div class="gStat"><small>\u5206\u6578</small><b id="gScore">0</b></div><div class="gStat"><small>\u6700\u9AD8</small><b id="gBest">0</b></div><button id="gNew">\u91CD\u65B0\u958B\u59CB</button></div>
      <div id="gBoard"><div id="gOver"><div id="gOverMsg">\u6C92\u6709\u6B65\u53EF\u4EE5\u8D70\u4E86</div><button id="gAgain" class="main" style="color:#fff">\u518D\u4F86\u4E00\u5C40</button></div></div>
      <div class="gTip">\u5728\u683C\u5B50\u4E0A\u5F80\u4E0A\u4E0B\u5DE6\u53F3\u6ED1\uFF0C\u76F8\u540C\u6578\u5B57\u6703\u5408\u4F75\u3002\u503C\u52E4\u4E2D\u8ACB\u4EE5\u52E4\u52D9\u70BA\u512A\u5148\u3002</div>
    </details>
    <div class="card muted" id="permHelp" style="display:none">\u8ACB\u5230\u624B\u6A5F\u8A2D\u5B9A\u958B\u555F\u9019\u500B\u7DB2\u7AD9\u7684\u5B9A\u4F4D\u6B0A\u9650</div>
    <div style="text-align:center;margin-top:18px"><button class="link" id="btnLogout">\u767B\u51FA\uFF08\u63DB\u4EBA\u6216\u63DB\u624B\u6A5F\u6642\u4F7F\u7528\uFF09</button></div>
  </section>

  <!-- \u8A0A\u606F\uFF08\u53F3\u4E0A\u89D2\u4FE1\u5C01\uFF09\uFF1A\u4E00\u822C\u54E1\u5DE5\uFF1D\u6709\u554F\u984C\u53CD\u6620\u7D66\u8CC7\u8A0A\u90E8\uFF1B\u9673\u8ED2\u670B\u3001\u9673\u8679\u6751\uFF1D\u53E6\u53EF\u767C\u8A0A\u606F\u7D66\u4EFB\u4F55\u4EBA\u3001\u56DE\u8986\u53CD\u6620 -->
  <section class="view" id="vMsg">
    <button class="link" data-back style="width:auto">\u2190 \u8FD4\u56DE</button>
    <h1 class="big">\u8A0A\u606F</h1>
    <details class="card" id="madCard" style="display:none" open><summary style="font-weight:700;font-size:17px;cursor:pointer">\u767C\u8A0A\u606F\uFF0F\u54E1\u5DE5\u53CD\u6620 <span id="madN" style="color:var(--bad)"></span></summary>
      <p class="muted" style="margin:6px 0">\u7BA1\u7406\u54E1\u5C08\u7528\uFF1A\u767C\u8A0A\u606F\u7D66\u4EFB\u4F55\u4EBA\uFF08\u986F\u793A\u5728\u5C0D\u65B9 App \u901A\u77E5\uFF09\uFF0C\u4EE5\u53CA\u56DE\u8986\u54E1\u5DE5\u53CD\u6620\u3002</p>
      <input id="madName" class="fin" list="madList" placeholder="\u8F38\u5165\u59D3\u540D\u6216\u54E1\u7DE8\uFF0C\u6309\u52A0\u5165"><datalist id="madList"></datalist>
      <div class="row2" style="margin-top:6px"><button id="madAdd">\u52A0\u5165</button><button id="madMgmt">\uFF0B\u7BA1\u7406\u8655</button></div>
      <select id="madSite" class="fin" style="margin-top:6px"><option value="">\uFF0B\u6574\u500B\u6848\u5834\u2026</option></select>
      <div id="madTo" style="margin:8px 0;line-height:2"></div>
      <textarea id="madText" class="fin" maxlength="1000" placeholder="\u8A0A\u606F\u5167\u5BB9" style="width:100%;min-height:80px"></textarea>
      <button id="madSend" class="main" style="color:#fff;margin-top:8px">\u9001\u51FA</button>
      <div id="madInfo" class="muted" style="margin-top:6px"></div>
      <h3 style="margin:14px 0 6px">\u54E1\u5DE5\u53CD\u6620</h3><div id="madInbox"></div></details>
    <details class="card" id="msgCard" open><summary style="font-weight:700;font-size:17px;cursor:pointer">\u6709\u554F\u984C\u53CD\u6620\uFF08\u8CC7\u8A0A\u90E8\u6545\u969C\u6392\u9664\uFF09 <span id="msgN" class="muted"></span></summary>
      <p class="muted" style="margin:6px 0">\u6253\u5361\u3001\u5B9A\u4F4D\u3001\u73ED\u8868\u6216\u7CFB\u7D71\u6709\u4EFB\u4F55\u554F\u984C\uFF0C\u8ACB\u7ACB\u5373\u5BEB\u5728\u9019\u88E1\uFF0C\u6703\u76F4\u63A5\u9001\u5230\u8CC7\u8A0A\u90E8\uFF08\u4E5F\u526F\u672C\u7D66\u4F60\u7684\u76F4\u5C6C\u4E3B\u7BA1\uFF09\uFF0C\u7CFB\u7D71\u6703\u81EA\u52D5\u9644\u4E0A\u4F60\u7684\u624B\u6A5F\u578B\u865F\u548C\u6700\u8FD1\u6253\u5361\u7D00\u9304\uFF0C\u65B9\u4FBF\u5C0D\u4E0A\u554F\u984C\u3001\u99AC\u4E0A\u4FEE\u6B63\u3002\u611F\u8B1D\u5354\u52A9\uFF01</p>
      <textarea id="msgText" class="fin" maxlength="1000" placeholder="\u4F8B\u5982\uFF1A\u4ECA\u5929\u6309\u4E0A\u73ED\u4E00\u76F4\u6C92\u6709\u5B9A\u4F4D" style="width:100%;min-height:80px"></textarea>
      <button id="msgSend" class="main" style="color:#fff;margin-top:8px">\u9001\u51FA</button>
      <div id="msgInfo" class="muted" style="margin-top:6px"></div>
      <div id="msgList" style="margin-top:8px"></div></details>
  </section>

  <!-- \u7533\u8ACB\u67E5\u8A62 -->
  <section class="view" id="vMine">
    <button class="link" data-back style="width:auto">\u2190 \u8FD4\u56DE</button>
    <h1 class="big">\u6838\u51C6\u67E5\u8A62</h1>
    <p class="muted" style="margin:-4px 0 12px">\u88DC\u5361\u3001\u8ACB\u5047\u3001\u5916\u51FA\u7533\u5831\u7684\u7533\u8ACB\u8207\u6838\u51C6\u7D50\u679C\uFF08\u6700\u8FD1 20 \u7B46\uFF09</p>
    <div class="card"><div id="myList"><div class="muted">\u8B80\u53D6\u4E2D\u2026</div></div></div>
  </section>

  <!-- \u6211\u7684\u51FA\u52E4\u7D00\u9304 -->
  <section class="view" id="vAtt">
    <button class="link" data-back style="width:auto">\u2190 \u8FD4\u56DE</button>
    <h1 class="big">\u6211\u7684\u51FA\u52E4\u7D00\u9304</h1>
    <div class="seg" id="aMonth"></div>
    <p class="muted" id="aSum" style="margin:10px 0"></p>
    <div class="card" style="padding:6px 14px"><div id="aList"><div class="muted">\u8B80\u53D6\u4E2D\u2026</div></div></div>
    <p class="muted" style="margin-top:8px">\u4EE5\u6253\u5361\u7CFB\u7D71\u7684\u7D00\u9304\u70BA\u6E96\uFF1A\u4E0A\u4E0B\u73ED\u6253\u5361\u3001\u88DC\u5361\u3001\u5916\u51FA\u3001\u7C3D\u5230\u3001\u5831\u73ED\uFF08\u6642\u9593\u8207\u5730\u9EDE\uFF09\u3002\u4E0A\u73ED\uFF1D\u7576\u5929\u7B2C\u4E00\u6B21\u6253\u4E0A\u73ED\uFF0C\u4E0B\u73ED\uFF1D\u6700\u5F8C\u4E00\u6B21\u6253\u4E0B\u73ED\uFF1B\u6709\u7591\u554F\u8ACB\u7528\u300C\u88DC\u5361\u300D\u6216\u554F\u4E3B\u7BA1\u3002</p>
  </section>

  <!-- \u88DC\u5361 -->
  <section class="view" id="vFix">
    <button class="link" data-back style="width:auto">\u2190 \u8FD4\u56DE</button>
    <h1 class="big">\u88DC\u5361</h1>
    <div class="seg" id="fIo"><button data-v="in" class="on">\u4E0A\u73ED</button><button data-v="out">\u4E0B\u73ED</button></div>
    <span class="lbl">\u54EA\u4E00\u5929</span><div class="seg" id="fDay"></div>
    <span class="lbl">\u5E7E\u9EDE</span><input type="time" id="fTime" class="fin">
    <span class="lbl">\u539F\u56E0</span>
    <div class="chips" id="fWhy"><button>\u5FD8\u8A18\u6253\u5361</button><button>\u624B\u6A5F\u6C92\u96FB</button><button>\u6C92\u6709\u7DB2\u8DEF</button><button>\u5B9A\u4F4D\u5931\u6557</button><button>\u81E8\u6642\u652F\u63F4\u5176\u4ED6\u6848\u5834</button><button>\u5176\u4ED6</button></div>
    <input id="fNote" class="fin" maxlength="100" placeholder="\u88DC\u5145\u8AAA\u660E\uFF08\u53EF\u4E0D\u586B\uFF09">
    <button class="main" id="fGo" style="margin-top:18px;font-size:21px;padding:18px">\u9001\u51FA\u88DC\u5361</button>
    <div class="msg big" id="fMsg"></div>
    <p class="muted">\u9001\u51FA\u6642\u6703\u9644\u4E0A\u4F60\u73FE\u5728\u7684\u4F4D\u7F6E\uFF1B\u4E3B\u7BA1\u6838\u51C6\u5F8C\u624D\u7B97\u6578\u3002</p>
    <p class="muted">\u5E79\u90E8\u65E9\u4E0A\u5FD8\u4E86\u6253\u4E0A\u73ED\u5361\uFF1A\u7576\u5929\u4E2D\u5348 12:30 \u524D\u88DC\u5361\uFF0C\u7CFB\u7D71\u5C0D\u7167\u4EBA\u6613\u6253\u5361\u3001App \u5B9A\u4F4D\u6216\u5831\u73ED\uFF0C\u78BA\u8A8D\u65E9\u4E0A\u6709\u5230\u5C31\u4E0D\u7B97\u9072\u5230\uFF0C\u53EA\u8A18\u4E00\u7B46\u7F3A\u5361\uFF1B\u67E5\u7121\u7D00\u9304\u7684\u8981\u7B49\u4E3B\u7BA1\u6838\u51C6\u5F8C\u624D\u91CD\u7B97\u3002</p>
  </section>

  <!-- \u8ACB\u5047 -->
  <section class="view" id="vBoss">
    <button class="link" data-back style="width:auto">\u2190 \u8FD4\u56DE</button>
    <h1 class="big">\u8003\u52E4\u67E5\u6838</h1>
    <div class="row2"><input type="date" id="bDate" class="fin"><button id="bLoad">\u67E5\u8A62</button></div>
    <div class="muted" id="bSum" style="margin:6px 0 10px;font-size:15px"></div>
    <div class="row2" style="margin:8px 0"><button id="bPdfD">今日考勤報表</button><button id="bPdfW">本週考勤報表</button></div>
    <input id="bQ" class="fin" placeholder="\u641C\u5C0B\u59D3\u540D\u3001\u6848\u5834" style="margin-bottom:10px">
    <div class="card"><h2>\u9700\u6CE8\u610F\uFF08\u9072\u5230\u30FB\u4E0D\u5728\u6848\u5834\uFF09</h2><div id="bItems"></div></div>
    <div class="card"><h2>\u4ECA\u65E5\u5831\u73ED</h2><div id="bReps"></div></div>
    <div class="card"><h2>\u4ECA\u65E5\u6253\u5361\u7D00\u9304\uFF08\u6253\u5361\u7CFB\u7D71\uFF0B\u4EBA\u6613\uFF09</h2><div id="bPunch"></div></div>
    <div class="card"><h2>\u6392\u73ED\u5C0D\u61C9\u554F\u984C <span id="bSiN" class="muted"></span></h2><p class="muted" style="margin:0 0 6px">\u4ECA\u5929\u6709\u6392\u73ED\u3001\u4F46\u7CFB\u7D71\u5C0D\u4E0D\u4E0A\u7684\u4EBA\uFF08\u6C92\u7D81\u624B\u6A5F\u3001\u6C92\u54E1\u7DE8\u3001\u4EBA\u6613\u67E5\u7121\u6B64\u4EBA\u3001\u73ED\u8868\u6C92\u6307\u5B9A\u6848\u5834\uFF09\u8207\u7A7A\u73ED\u3002</p><div id="bSched"></div></div>
    <div class="card"><h2>\u5E79\u90E8\u30FB\u6A5F\u52D5 \u6700\u5F8C\u4F4D\u7F6E</h2><div id="bTrack"></div></div>
    <details class="card" id="alCard"><summary style="font-weight:700;font-size:17px;cursor:pointer">特休・代金 <span id="alN" class="muted">（點開查看）</span></summary>
      <p class="muted" style="margin:6px 0">特休餘額來自人易。代金＝剩餘天數 × 日薪（月薪 ÷ 30），是預估金額，實際發放以會計核算為準。</p>
      <div class="seg" id="alF"><button data-v="due" class="on">已到期＋60 天內到期</button><button data-v="all">全部</button></div>
      <div id="alSum" style="margin:10px 0;font-size:15px;line-height:1.7"></div><div id="alList"></div></details>
    <p class="muted">\u67E5\u8A62\u7D00\u9304\u6703\u7559\u5B58\u3002\u7ACB\u5373\u5B9A\u4F4D\u53EA\u5728\u5C0D\u65B9\u4E0A\u73ED\u6642\u6BB5\u6709\u6548\u3002</p>
  </section>

  <section class="view" id="vPay">
    <button class="link" data-back style="width:auto">\u2190 \u8FD4\u56DE</button>
    <h1 class="big">\u85AA\u8CC7\u55AE</h1>
    <div class="card" id="supSlip" style="display:none"><h2>\u4E0B\u8F09\u540C\u4EC1\u85AA\u8CC7\u55AE\uFF08\u4E3B\u7BA1\uFF09</h2>
      <div style="display:flex;gap:8px"><input id="supSlipName" class="name" style="flex:1;min-width:0;font-size:18px" maxlength="30" placeholder="\u8F38\u5165\u59D3\u540D\u6216\u54E1\u7DE8" autocomplete="off"><button id="supSlipGo" style="width:auto;padding:0 18px">\u4E0B\u8F09</button></div>
      <div id="supSlipMsg" class="muted" style="margin-top:6px">\u4E0B\u8F09\u5F8C\u662F Word \u6A94\uFF0C\u53EF\u4EE5\u76F4\u63A5\u5217\u5370\u3002\u6BCF\u6B21\u4E0B\u8F09\u90FD\u6703\u7559\u7D00\u9304\u3002</div></div>
    <div id="slipList"><div class="muted">\u8B80\u53D6\u4E2D\u2026</div></div>
    <p class="muted" style="margin-top:10px">\u53EA\u986F\u793A\u516C\u53F8\u5DF2\u78BA\u8A8D\u7684\u6708\u4EFD\u3002\u5C0D\u91D1\u984D\u6709\u7591\u554F\u8ACB\u6D3D\u7BA1\u7406\u8655\u3002</p>
    <p class="muted"><a href="https://honyingsecurity.aa22156921.workers.dev/?openExternalBrowser=1">115 \u5E74 10 \u6708\u4EE5\u524D\u7684\u85AA\u8CC7\uFF08\u820A\u67E5\u8A62\u7CFB\u7D71\uFF09</a></p>
  </section>

  <section class="view" id="vBal">
    <button class="link" data-back style="width:auto">\u2190 \u8FD4\u56DE</button>
    <h1 class="big">\u5047\u671F\u9918\u984D</h1>
    <div id="balList"><div class="muted">\u8B80\u53D6\u4E2D\u2026</div></div>
    <p class="muted" style="margin-top:10px">\u9918\u984D\u4EE5\u516C\u53F8\u7CFB\u7D71\u7D00\u9304\u70BA\u6E96\uFF0C\u8ACB\u5047\u6838\u51C6\u5F8C\u6703\u81EA\u52D5\u6263\u9664\uFF1B\u6709\u6392\u73ED\u7684\u4F9D\u73ED\u8868\u6642\u6578\u7B97 1 \u5929\uFF08\u4F8B\uFF1A12 \u5C0F\u6642\u73ED\u8ACB 1 \u5929\uFF1D1 \u5929\uFF09\uFF0C\u6C92\u6392\u73ED\u7684 8 \u5C0F\u6642\u7B97 1 \u5929\u3002</p>
    <button class="main" id="balLeave" style="margin-top:6px">\u6211\u8981\u8ACB\u5047</button>
  </section>

  <section class="view" id="vOt">
    <button class="link" data-back style="width:auto">\u2190 \u8FD4\u56DE</button>
    <h1 class="big">\u52A0\u73ED\u7533\u8ACB\uFF08\u5047\u65E5\u652F\u63F4\uFF09</h1>
    <p class="muted" style="margin-top:0">\u5E73\u5E38\u4E0A\u73ED\u65E5\u6C92\u6709\u52A0\u73ED\uFF1B\u53EA\u6709\u4F11\u5047\u65E5\u53BB\u652F\u63F4\uFF0C\u624D\u7533\u8ACB\u52A0\u73ED\uFF0C\u4E3B\u7BA1\u6838\u51C6\u624D\u7B97\u3002\u4E0B\u73ED\u6642\u9593\u904E\u592A\u4E45\u4E0D\u80FD\u76F4\u63A5\u6309\u4E0B\u73ED\uFF0C\u8981\u7528\u88DC\u5361\u3002</p>
    <span class="lbl">\u54EA\u5929</span><input type="date" id="otDate" class="fin">
    <span class="lbl">\u6642\u9593\uFF08\u53EF\u8DE8\u591C\uFF09</span>
    <div class="row2"><input type="time" id="otT1" class="fin"><input type="time" id="otT2" class="fin"></div>
    <div id="otHint" class="muted" style="margin:6px 2px 0"></div>
    <span class="lbl">\u52A0\u73ED\u539F\u56E0</span><input id="otNote" class="fin" maxlength="100" placeholder="\u4F8B\u5982\uFF1A\u4F11\u5047\u65E5\u652F\u63F4\u25CB\u25CB\u6848\u5834">
    <button class="main" id="otGo" style="margin-top:14px">\u9001\u51FA\u52A0\u73ED\u7533\u8ACB</button>
    <div class="msg big" id="otMsg"></div>
  </section>

  <section class="view" id="vOut">
    <button class="link" data-back style="width:auto">\u2190 \u8FD4\u56DE</button>
    <h1 class="big">\u5916\u51FA\u7533\u5831</h1>
    <span class="lbl">\u54EA\u5929</span>
    <div class="seg" id="oDay"><button data-v="0" class="on">\u4ECA\u5929</button><button data-v="1">\u660E\u5929</button></div>
    <span class="lbl">\u6642\u9593</span>
    <div class="row2"><input type="time" id="oT1" class="fin"><input type="time" id="oT2" class="fin"></div>
    <span class="lbl">\u51FA\u884C\u5730\u9EDE</span><input id="oPlace" class="fin" maxlength="40" list="oSites" placeholder="\u6848\u5834\u540D\u7A31\uFF0C\u6216\u5B8C\u6574\u5730\u5740\uFF0F\u5E97\u540D">
    <datalist id="oSites"></datalist>
    <span class="lbl">\u4E8B\u7531</span>
    <div class="chips" id="oWhy"><button>\u5DE1\u67E5\u6848\u5834</button><button>\u62DC\u8A2A\u7BA1\u59D4\u6703\uFF0F\u5BA2\u6236</button><button>\u8655\u7406\u5BA2\u8A34</button><button>\u652F\u63F4\u5176\u4ED6\u6848\u5834</button><button>\u9280\u884C\uFF0F\u516C\u6240\u8FA6\u516C\u4E8B</button><button>\u958B\u6703\uFF0F\u8A13\u7DF4</button><button>\u5176\u4ED6</button></div>
    <span class="lbl">\u8AAA\u660E\uFF08\u5FC5\u586B\uFF1A\u53BB\u505A\u4EC0\u9EBC\u3001\u627E\u8AB0\uFF09</span><input id="oNote" class="fin" maxlength="100" placeholder="\u4F8B\uFF1A\u7BA1\u59D4\u6703\u958B\u6703\uFF0C\u8A0E\u8AD6\u5E74\u5EA6\u5408\u7D04">
    <button class="main" id="oGo" style="margin-top:18px;font-size:21px;padding:18px">\u9001\u51FA\u7533\u5831</button>
    <div class="msg big" id="oMsg"></div>
    <p class="muted">\u5916\u51FA\u671F\u9593\u7CFB\u7D71\u6703\u81EA\u52D5\u5B9A\u4F4D\uFF0C\u6BD4\u5C0D\u662F\u5426\u771F\u7684\u5728\u7533\u5831\u7684\u51FA\u884C\u5730\u9EDE\uFF1B\u4E0D\u7B26\u6703\u901A\u5831\u4E3B\u7BA1\u3002\u79C1\u4EBA\u4E8B\u52D9\u8ACB\u6539\u8ACB\u5047\u3002</p>
  </section>

  <section class="view" id="vLeave">
    <button class="link" data-back style="width:auto">\u2190 \u8FD4\u56DE</button>
    <h1 class="big">\u8ACB\u5047</h1>
    <span class="lbl">\u5047\u5225</span><select id="lType" class="fin"></select><div id="lHint" class="muted" style="margin:6px 2px 0"></div>
    <span class="lbl">\u5F9E\u54EA\u5929</span><input type="date" id="lFrom" class="fin">
    <span class="lbl">\u5230\u54EA\u5929</span><input type="date" id="lTo" class="fin">
    <span class="lbl">\u6642\u9593</span>
    <div class="seg" id="lAll"><button data-v="1" class="on">\u6574\u5929</button><button data-v="0">\u90E8\u5206\u6642\u6BB5</button></div>
    <div id="lTimes" style="display:none;margin-top:10px" class="row2"><input type="time" id="lT1" class="fin"><input type="time" id="lT2" class="fin"></div>
    <span class="lbl">\u539F\u56E0\uFF08\u53EF\u4E0D\u586B\uFF09</span><input id="lNote" class="fin" maxlength="100">
    <button class="main" id="lGo" style="margin-top:18px;font-size:21px;padding:18px">\u9001\u51FA\u8ACB\u5047</button>
    <div class="msg big" id="lMsg"></div>
    <p class="muted">\u9001\u51FA\u5F8C\u7531\u4F60\u7684\u4E3B\u7BA1\u6838\u51C6\uFF0C\u6838\u51C6\u7D50\u679C\u6703\u986F\u793A\u5728\u300C\u6211\u7684\u7533\u8ACB\u300D\u3002</p>
  </section>

  <!-- 2. \u540D\u55AE\u4E0A\u6C92\u6709\u7684\u4EBA\uFF1A\u7B2C\u4E00\u6B21\u7D81\u5B9A\u5F8C\u586B\u57FA\u672C\u8CC7\u6599 -->
  <section class="view" id="vProfile">
    <h1 style="text-align:center;margin:6px 0 2px">\u4EBA\u54E1\u8CC7\u6599\u8868</h1>
    <p class="muted" id="pfWho" style="text-align:center;margin:0 0 12px"></p>
    <div class="pfSheet">
      <div class="pfH">\u57FA\u672C\u8CC7\u6599</div>
      <label class="pfR"><span>\u59D3\u540D</span><b id="pfName"></b></label>
      <label class="pfR" id="pfIdBox"><span>\u8EAB\u5206\u8B49\u5B57\u865F<i>*</i></span><input id="pfId5" maxlength="10" autocomplete="off" autocapitalize="characters" spellcheck="false" style="text-transform:uppercase" placeholder="A123456789"></label>
      <label class="pfR" style="display:none"><span>\u624B\u6A5F</span><input id="pfPhone" type="tel" inputmode="tel" maxlength="20" autocomplete="tel" placeholder="0912345678"></label>
      <label class="pfR" style="display:none"><span>\u901A\u8A0A\u5730\u5740</span><input id="pfAddr" maxlength="120" autocomplete="street-address" placeholder="\u7E23\u5E02\u3001\u8DEF\u540D\u3001\u9580\u724C"></label>
      <label class="pfR" style="display:none"><span>Email</span><input id="pfEmail" type="email" inputmode="email" maxlength="80" autocomplete="email" placeholder="\u53EF\u4E0D\u586B"></label>
      <div class="pfH">\u4EFB\u8077\u8CC7\u6599</div>
      <label class="pfR" style="display:none"><span>\u90E8\u9580</span><input id="pfDept" maxlength="40" list="pfDepts" placeholder="\u4F8B\uFF1A\u4E00\u8655\u4EBA\u54E1"></label>
      <label class="pfR"><span>職位<i>*</i></span><input id="pfTitle" maxlength="30" placeholder="例：保全、總幹事、督導"></label>
      <label class="pfR"><span>案場或部處<i>*</i></span><input id="pfSite" maxlength="40" list="pfSites" placeholder="例：碧波白、一處(幹部)"></label>
      <label class="pfR" style="display:none"><span>\u5165\u8077\u65E5</span><input id="pfHire" type="date"></label>
      <label class="pfR" style="display:none"><span>\u4ECA\u5E74\u5DF2\u4F11\u7279\u4F11</span><input id="pfAl" inputmode="decimal" maxlength="4" placeholder="\u5929\uFF08\u6C92\u4F11\u904E\u586B 0\uFF09"></label>
      <div class="pfH" style="display:none">\u85AA\u8CC7\u30FB\u52DE\u5065\u4FDD <small>\uFF08\u4E0D\u77E5\u9053\u53EF\u4E0D\u586B\uFF09</small></div>
      <label class="pfR" style="display:none"><span>\u85AA\u8CC7\u65B9\u5F0F</span><select id="pfPayType"><option value="">\u4E0D\u77E5\u9053</option><option>\u6708\u85AA</option><option>\u65E5\u85AA</option><option>\u6642\u85AA</option></select></label>
      <label class="pfR" style="display:none"><span>\u85AA\u8CC7\u91D1\u984D</span><input id="pfPay" inputmode="numeric" maxlength="9" placeholder="\u5143"></label>
      <label class="pfR" style="display:none"><span>\u52DE\u4FDD\u6295\u4FDD\u85AA\u8CC7</span><input id="pfLabor" inputmode="numeric" maxlength="7" placeholder="\u5143"></label>
      <label class="pfR" style="display:none"><span>\u5065\u4FDD\u6295\u4FDD\u85AA\u8CC7</span><input id="pfHealth" inputmode="numeric" maxlength="7" placeholder="\u5143"></label>
    </div>
    <datalist id="pfDepts"></datalist><datalist id="pfSites"></datalist>
    <p class="muted" style="margin:8px 2px 0"><i style="color:#b91c1c;font-style:normal">*</i> \u5FC5\u586B</p>
    <div style="display:none;margin-top:12px;padding:10px 12px;border:1px solid #f0c36d;background:#fffbeb;border-radius:10px;font-size:15px;line-height:1.6">
      <b style="color:#b91c1c">\u4EE5\u4E0A\u8CC7\u6599\u5FC5\u9808\u771F\u5BE6\u586B\u5BEB\u3002</b>\u586B\u5BEB\u5167\u5BB9\u5C07\u4F5C\u70BA\u516C\u53F8\u4EBA\u4E8B\u3001\u85AA\u8CC7\u8207\u52DE\u5065\u4FDD\u6838\u5C0D\u4F9D\u64DA\uFF0C\u5982\u6709\u4E0D\u5BE6\u7531\u586B\u5BEB\u4EBA\u81EA\u884C\u8CA0\u8CAC\u3002
      <label style="display:flex;align-items:center;gap:8px;margin-top:8px;font-weight:700"><input type="checkbox" id="pfTrue" style="width:22px;height:22px;margin:0">\u6211\u78BA\u8A8D\u4EE5\u4E0A\u8CC7\u6599\u7686\u771F\u5BE6\u586B\u5BEB</label>
    </div>
    <button class="main" id="pfGo" style="margin-top:16px;font-size:20px;padding:16px">\u9001\u51FA\uFF0C\u958B\u59CB\u6253\u5361</button>
    <div class="msg big" id="pfMsg"></div>
  </section>

  <!-- \u5831\u73ED\uFF08\u4E3B\u7BA1\u30FB\u7763\u5C0E\u30FB\u5E79\u90E8\u30FB\u5167\u52E4\uFF09 -->
  <section class="view" id="vReport">
    <button class="link" id="rpBack">\u2190 \u8FD4\u56DE</button>
    <h1 class="big">\u5831\u73ED</h1>
    <span class="lbl">\u5730\u9EDE\uFF08\u53EF\u4E0D\u586B\uFF09</span><input id="rpPlace" class="fin" maxlength="60" list="rpSites"><datalist id="rpSites"></datalist>
    <span class="lbl">\u539F\u56E0\u8AAA\u660E\uFF08\u81EA\u5DF1\u586B\u5BEB\uFF09</span><input id="rpNote" class="fin" maxlength="200">
    <button class="main" id="rpGo" style="margin-top:18px;font-size:21px;padding:18px">\u5831\u73ED\u6253\u5361\uFF08\u81EA\u52D5\u8A18\u9304\u4F4D\u7F6E\uFF09</button>
    <div class="msg big" id="rpMsg"></div>
    <p class="muted" style="text-align:center;margin-top:10px">\u6309\u4E0B\u6642\u81EA\u52D5\u8A18\u9304\u4F60\u73FE\u5728\u7684\u4F4D\u7F6E\uFF08\u7D93\u7DEF\u5EA6\uFF09\u3002</p>
  </section>

  <!-- \u505C\u7528 -->
  <section class="view" id="vDisabled">
    <div class="card"><h1>\u5E33\u865F\u5DF2\u505C\u7528</h1><p>\u8ACB\u806F\u7D61\u7BA1\u7406\u54E1\u3002</p></div>
  </section>
</main>

<script>
// \u5728 LINE \u5167\u5EFA\u700F\u89BD\u5668\u6253\u958B\u6642\uFF0C\u81EA\u52D5\u6539\u7528\u624B\u6A5F\u7684\u9810\u8A2D\u700F\u89BD\u5668
if (/\\bLine\\//i.test(navigator.userAgent) && location.search.indexOf('openExternalBrowser=1') < 0) {
  location.replace(location.pathname + '?openExternalBrowser=1');
}
(function () {
  var $ = function (id) { return document.getElementById(id); };
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function tw(ms) { var t = new Date(ms + 8 * 3600e3); return { d: t.getUTCFullYear() + '/' + pad(t.getUTCMonth() + 1) + '/' + pad(t.getUTCDate()),
    md: (t.getUTCMonth() + 1) + '/' + t.getUTCDate(), w: '\u65E5\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D'.charAt(t.getUTCDay()), hm: pad(t.getUTCHours()) + ':' + pad(t.getUTCMinutes()), s: pad(t.getUTCSeconds()) }; }
  function show(v) { ['vMsg', 'vHome', 'vStart', 'vProfile', 'vReport', 'vMain', 'vDisabled', 'vFix', 'vLeave', 'vOt', 'vOut', 'vBoss', 'vPay', 'vMine', 'vAtt', 'vBal'].forEach(function (id) { $(id).style.display = id === v ? 'block' : 'none'; }); }


  function api(path, opt) {
    opt = opt || {}; opt.credentials = 'same-origin';
    opt.headers = Object.assign({ 'Content-Type': 'application/json' }, opt.headers || {});
    var t = ls('ck_dev'); if (t) opt.headers['X-Device'] = t;
    return fetch(path, opt).then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { d._status = r.status; return d; }); });
  }

  var isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var standalone = window.navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);

  var skew = 0, me = null;
  function now() { return Date.now() + skew; }
  setInterval(function () { if (!me) return; var x = tw(now()); $('clock').textContent = x.hm + ':' + x.s; $('date').textContent = x.d + '\uFF08' + x.w + '\uFF09'; }, 1000);

  function getPos() {
    return new Promise(function (res) {
      if (!navigator.geolocation) return res({ err: 'unsupported' });
      navigator.geolocation.getCurrentPosition(function (p) { res({ lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy }); },
        function (e) { res({ err: e.code === 1 ? 'denied' : e.code === 3 ? 'timeout' : 'unavailable' }); },
        { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
    });
  }

  // ---------- \u555F\u52D5 ----------
  function boot() {
    api('/api/me').then(function (d) {
      if (typeof d.now === 'number') skew = d.now - Date.now();
      if (d.disabled) return show('vDisabled');
      if (d.error || d._status >= 500) { show('vMain'); setStatus('err', '\u7CFB\u7D71\u66AB\u6642\u7121\u6CD5\u9023\u7DDA', '\u8ACB\u7A0D\u5F8C\u518D\u6253\u958B\uFF0C\u4E0D\u7528\u91CD\u65B0\u8F38\u5165\u59D3\u540D'); return; }
      if (d.bound && d.needProfile) return showProfile(d);
      if (d.bound) { me = d; enterMain(); if (/[?&]view=att\\b/.test(location.search)) openAtt(); return; }
      if (isIOS && !standalone && ls('ck_skip_home') !== '1') return show('vHome');
      show('vStart'); if (/ClockinApp/.test(navigator.userAgent)) $('allowTip').style.display = 'none';
    }).catch(function () { show('vMain'); setStatus('err', '\u7DB2\u8DEF\u932F\u8AA4', ''); });
  }

  $('btnLogout').onclick = function () {
    if (!confirm('\u78BA\u5B9A\u8981\u767B\u51FA\u300C' + (me && me.name || '') + '\u300D\uFF1F\\n\u767B\u51FA\u5F8C\u9019\u652F\u624B\u6A5F\u4E0D\u6703\u518D\u8A18\u9304\u4F4D\u7F6E\uFF0C\u8981\u91CD\u65B0\u8F38\u5165\u59D3\u540D\u548C\u8EAB\u5206\u8B49\u5B57\u865F\u624D\u80FD\u518D\u4F7F\u7528\u3002')) return;
    api('/api/logout', { method: 'POST', body: '{}' }).catch(function () {}).then(function () {
      ls('ck_dev', ''); me = null; $('code').value = ''; $('id5').value = ''; $('btnStart').textContent = '\u958B\u59CB'; boot();
    });
  };
  $('btnSkipHome').onclick = function () { ls('ck_skip_home', '1'); show('vStart'); };

  // ---------- \u8F38\u5165\u59D3\u540D \u2192 \u5141\u8A31\u5B9A\u4F4D \u2192 \u7D81\u5B9A\uFF08\u4E00\u6B21\u5B8C\u6210\uFF09----------
  function rErr(t) { $('rMsg').className = 'msg big err'; $('rMsg').innerHTML = t; }
  $('code').oninput = function () {
    var n = $('code').value.replace(/\\s+/g, ''); $('rMsg').textContent = '';
    $('btnStart').textContent = n.length >= 2 ? '\u6211\u662F\u300C' + n + '\u300D\uFF0C\u958B\u59CB' : '\u958B\u59CB';
  };
  $('btnStart').onclick = function () {
    var name = $('code').value.replace(/\\s+/g, ''), id5 = $('id5').value.toUpperCase().replace(/[\\s-]+/g, '');
    if (name.length < 2) return rErr('\u8ACB\u8F38\u5165\u4F60\u7684\u59D3\u540D');
    if (!/^[A-Z][0-9A-D]\\d{8}$/.test(id5)) return rErr('\u8ACB\u8F38\u5165\u5B8C\u6574\u8EAB\u5206\u8B49\u5B57\u865F\uFF08\u4F8B\uFF1AA123456789\uFF09');
    $('btnStart').disabled = true; $('rMsg').className = 'msg big'; $('rMsg').textContent = '\u5B9A\u4F4D\u4E2D\u2026';
    getPos().then(function (p) {
      if (p.err === 'denied') {
        $('btnStart').disabled = false;
        return rErr('\u5B9A\u4F4D\u88AB\u62D2\u7D55\u4E86<br>' + (isIOS ? 'iPhone\uFF1A\u8A2D\u5B9A \u2192 \u96B1\u79C1\u6B0A \u2192 \u5B9A\u4F4D\u670D\u52D9 \u2192 \u6253\u958B<br>\u518D\u5230 Safari \u7DB2\u7AD9 \u2192 \u9078\u300C\u4F7F\u7528 App \u671F\u9593\u300D' : '\u6309\u7DB2\u5740\u5217\u5DE6\u908A\u7684\u5716\u793A \u2192 \u6B0A\u9650 \u2192 \u4F4D\u7F6E \u2192 \u5141\u8A31') + '<br>\u6539\u597D\u5F8C\u518D\u6309\u4E00\u6B21');
      }
      return api('/api/register', { method: 'POST', body: JSON.stringify({ name: name, idNo: id5, consent: true }) }).then(function (d) {
        $('btnStart').disabled = false;
        if (!d.ok) return rErr(d.error || '\u7D81\u5B9A\u5931\u6557');
        ls('ck_dev', d.token); ls('ck_consent', '1'); $('rMsg').textContent = ''; boot();
      });
    }).catch(function () { $('btnStart').disabled = false; rErr('\u7DB2\u8DEF\u932F\u8AA4\uFF0C\u8ACB\u518D\u6309\u4E00\u6B21'); });
  };

  // ---------- \u5831\u73ED ----------
  var rpDone = [];
  function rpDraw() {}
  function openReport() {
    $('rpPlace').value = ''; $('rpNote').value = ''; $('rpMsg').textContent = '';
    fillList('rpSites', me && me.sites); if (!rpDone.length && me && me.reports) rpDone = me.reports.slice(); rpDraw(); show('vReport'); window.scrollTo(0, 0);
  }
  $('btnReport').onclick = openReport;
  $('rpBack').onclick = function () { show('vMain'); };
  $('rpGo').onclick = function () {
    var m = $('rpMsg'), b = { type: '\u5831\u73ED', place: $('rpPlace').value.trim(), note: $('rpNote').value.trim() };
    $('rpGo').disabled = true; m.className = 'msg big'; m.textContent = '\u5B9A\u4F4D\u4E2D\u2026';
    getPos().then(function (p) {
      if (p.lat != null) { b.lat = p.lat; b.lng = p.lng; b.acc = p.acc; } m.textContent = '\u9001\u51FA\u4E2D\u2026';
      return api('/api/report', { method: 'POST', body: JSON.stringify(b) }).then(function (r) {
        $('rpGo').disabled = false;
        if (!r.ok) { m.className = 'msg big err'; m.textContent = r.error || '\u5831\u73ED\u5931\u6557\uFF0C\u8ACB\u518D\u6309\u4E00\u6B21'; return; }
        rpDone.unshift({ time: r.time, type: b.type, place: b.place || '\uFF08\u672A\u586B\u5730\u9EDE\uFF09', at: r.at }); rpDraw();
        m.className = 'msg big'; m.textContent = '\u5DF2\u5831\u73ED \u2713 ' + r.time + '\u3000\u4F4D\u7F6E\uFF1A' + r.at;
      });
    }).catch(function () { $('rpGo').disabled = false; m.className = 'msg big err'; m.textContent = '\u7DB2\u8DEF\u932F\u8AA4\uFF0C\u8ACB\u518D\u6309\u4E00\u6B21'; });
  };

  // ---------- \u540D\u55AE\u4E0A\u6C92\u6709\u7684\u4EBA\uFF1A\u586B\u57FA\u672C\u8CC7\u6599\u5F8C\u624D\u9032\u6253\u5361\u9801 ----------
  function fillList(id, arr) { var dl = $(id); dl.innerHTML = ''; (arr || []).forEach(function (n) { var o = document.createElement('option'); o.value = n; dl.appendChild(o); }); }
  var pfNeedId = false, pfDeptList = [];
  function showProfile(d) {
    var f = d.form || {};
    $('pfName').textContent = d.name; $('pfWho').textContent = '\u7B2C\u4E00\u6B21\u4F7F\u7528\u8ACB\u586B\u4E00\u6B21\uFF0C\u4E4B\u5F8C\u6253\u5361\u4E0D\u7528\u518D\u586B';
    $('pfIdBox').style.display = f.needId ? 'flex' : 'none'; $('pfId5').value = ''; pfNeedId = !!f.needId;
    $('pfDept').value = f.dept || ''; $('pfTitle').value = f.title || ''; $('pfSite').value = f.site || ''; $('pfPhone').value = f.phone || ''; $('pfEmail').value = f.email || ''; $('pfAddr').value = f.address || ''; $('pfHire').value = f.hireDate || ''; $('pfAl').value = f.alUsed === '' || f.alUsed == null ? '' : f.alUsed; $('pfTrue').checked = false;
    $('pfPay').value = f.payAmount || ''; $('pfLabor').value = f.laborIns || ''; $('pfHealth').value = f.healthIns || '';
    $('pfPayType').value = f.payType || '';
    pfDeptList = f.depts || []; fillList('pfDepts', f.depts); fillList('pfSites', (f.sites || []).concat(pfDeptList)); if (!$('pfSite').value) $('pfSite').value = f.dept || ''; $('pfMsg').textContent = '';
    show('vProfile');
  }
  $('pfGo').onclick = function () {
    var v = { dept: $('pfDept').value.trim(), title: $('pfTitle').value.trim(), site: $('pfSite').value.trim(), phone: $('pfPhone').value.replace(/[\\s()]/g, ''), email: $('pfEmail').value.trim(), address: $('pfAddr').value.trim(), hireDate: $('pfHire').value, alUsed: $('pfAl').value.trim(), truthful: $('pfTrue').checked,
      payType: $('pfPayType').value, payAmount: $('pfPay').value.replace(/\\D+/g, ''), laborIns: $('pfLabor').value.replace(/\\D+/g, ''), healthIns: $('pfHealth').value.replace(/\\D+/g, '') };
    if (v.site && pfDeptList.indexOf(v.site) >= 0) v.dept = v.site; v.truthful = true;
    var miss = []; if (!v.title) miss.push('職位'); if (!v.site) miss.push('案場或部處');
    v.idNo = $('pfId5').value.toUpperCase().replace(/[\\s-]+/g, ''); if (pfNeedId && !/^[A-Z][0-9A-D]\\d{8}$/.test(v.idNo)) miss.unshift('\u5B8C\u6574\u8EAB\u5206\u8B49\u5B57\u865F');
    var m = $('pfMsg');
    if (!miss.length && !v.truthful) { m.className = 'msg big err'; m.textContent = '\u8ACB\u52FE\u9078\u300C\u6211\u78BA\u8A8D\u4EE5\u4E0A\u8CC7\u6599\u7686\u771F\u5BE6\u586B\u5BEB\u300D'; return; }
    if (miss.length) { m.className = 'msg big err'; m.textContent = '\u8ACB\u586B\u5BEB\uFF1A' + miss.join('\u3001'); return; }
    $('pfGo').disabled = true; m.className = 'msg big'; m.textContent = '\u9001\u51FA\u4E2D\u2026';
    api('/api/profile', { method: 'POST', body: JSON.stringify(v) }).then(function (d) {
      $('pfGo').disabled = false;
      if (!d.ok) { m.className = 'msg big err'; m.textContent = d.error || '\u9001\u51FA\u5931\u6557\uFF0C\u8ACB\u518D\u6309\u4E00\u6B21'; return; }
      m.textContent = ''; boot();
    }).catch(function () { $('pfGo').disabled = false; m.className = 'msg big err'; m.textContent = '\u7DB2\u8DEF\u932F\u8AA4\uFF0C\u8ACB\u518D\u6309\u4E00\u6B21'; });
  };

  // ---------- \u4E3B\u756B\u9762\uFF1A\u6253\u958B\u5373\u6253\u5361 ----------
  function setStatus(kind, title, detail) { $('status').className = 'card ' + (kind || ''); $('sTitle').textContent = title; $('sDetail').textContent = detail || ''; }

  function enterMain() {
    show('vMain'); $('bossRow').style.display = me.viewer ? 'flex' : 'none'; $('btnReport').style.visibility = me.canReport ? 'visible' : 'hidden'; if (!me.canReport) { $('btnReport').style.display = 'none'; $('payRow').appendChild($('msgBtn')); $('msgRow').style.display = 'none'; } if (!me.viewer && !me.isSup) { ['btnCheck', 'btnOut'].forEach(function (id) { $(id).parentNode.style.display = 'none'; }); $('btnBal').style.display = 'none'; $('btnBal').parentNode.appendChild($('btnPay')); } /* \u4E0D\u80FD\u5831\u73ED\u7684\u4EBA\uFF1A\u554F\u984C\u53CD\u6620\u653E\u5230\u85AA\u8CC7\u55AE\u65C1\u908A\u7684\u7A7A\u4F4D */ $('who').textContent = icon() + ' ' + greet() + '\uFF0C' + given(me.name); $('greet').textContent = subline(); if (me.empNo) { var sn = document.createElement('small'); sn.textContent = me.name + '\u3000' + me.empNo; /* 員編旁邊放全名 */ sn.style.cssText = 'display:block;font-size:.55em;margin-top:4px;opacity:.7;font-weight:normal;letter-spacing:.5px'; $('who').appendChild(sn); }
    var box = $('shifts'); box.innerHTML = '';
    $('shiftCard').style.display = me.upcoming.length ? '' : 'none';
    me.upcoming.forEach(function (s) {
      var a = tw(s.start), b = tw(s.end), d = document.createElement('div'); d.className = 'shift';
      var l = document.createElement('span'); l.textContent = a.md + '\uFF08' + a.w + '\uFF09' + s.name;
      var r = document.createElement('span'); r.textContent = a.hm + '\u2013' + b.hm; d.appendChild(l); d.appendChild(r); box.appendChild(d);
    });
    record(); loadMy(); loadNotices(); loadMsg(); if (me.viewer) { peek(); if (!window._peekT) window._peekT = setInterval(function () { if (document.visibilityState !== 'hidden' && $('vMain').style.display !== 'none') { peek(); loadNotices(); } }, 10 * 60e3); }
  }
  // \u7BA1\u7406\u8655\u9996\u9801\u51FA\u52E4\u63D0\u9192\uFF1A\u4EA4\u73ED\u8207\u9EDE\u540D\u6642\u6BB5\uFF0806:30\u201308:00\u300109:30\u201310:30\u300117:30\u201319:45\uFF09\u9192\u76EE\u63D0\u9192\u67E5\u770B\uFF0C\u5E73\u6642\u986F\u793A\u4ECA\u65E5\u6578\u5B57\uFF1B\u6BCF 10 \u5206\u9418\u66F4\u65B0
  function peek() {
    api('/api/boss?peek=1').then(function (d) {
      if (!d || d.error || !d.peek) return;
      var t = new Date(now() + 8 * 3600e3), m = t.getUTCHours() * 60 + t.getUTCMinutes();
      var due = (m >= 390 && m < 480) || (m >= 570 && m < 630) || (m >= 1050 && m < 1185);
      var c = $('peekCard'); c.style.display = ''; c.style.border = due ? '2px solid var(--bad)' : '';
      $('peekT').textContent = due ? '\u23F0 \u73FE\u5728\u662F\u67E5\u770B\u51FA\u52E4\u6642\u9593' : '\u4ECA\u65E5\u51FA\u52E4';
      $('peekD').textContent = '\u6392\u73ED ' + d.scheduled + ' \u4EBA\u30FB\u5DF2\u5230 ' + d.arrived + ' \u4EBA\u30FB\u9700\u6CE8\u610F ' + d.need + ' \u7B46' + (d.wait ? '\u30FB\u5F85\u4EBA\u6613\u6BD4\u5C0D ' + d.wait + ' \u4EBA' : '') + '\u30FB\u5831\u73ED ' + d.reports + ' \u7B46';
    }).catch(function () {});
  }
  // \u7BA1\u7406\u54E1\uFF08\u9673\u8ED2\u670B\u3001\u9673\u8679\u6751\uFF09\uFF1A\u767C\u8A0A\u606F\u7D66\u4EFB\u4F55\u4EBA\u3001\u56DE\u8986\u54E1\u5DE5\u53CD\u6620
  var MAD = { to: {}, people: [] };
  function madDraw() { var box = $('madTo'); box.innerHTML = ''; var ks = Object.keys(MAD.to);
    if (!ks.length) box.appendChild(el('span', '\u5C1A\u672A\u9078\u6536\u4EF6\u4EBA', 'muted'));
    ks.forEach(function (id) { var t = el('span', MAD.to[id] + ' \u2715'); t.style.cssText = 'display:inline-block;cursor:pointer;margin:0 6px 4px 0;padding:2px 8px;border-radius:10px;background:#e6f4f1'; t.onclick = function () { delete MAD.to[id]; madDraw(); }; box.appendChild(t); });
    if (ks.length) box.appendChild(el('span', '\u5171 ' + ks.length + ' \u4EBA', 'muted')); }
  function madInbox() {
    api('/api/msg/inbox').then(function (d) { var box = $('madInbox'); box.innerHTML = ''; var rows = (d && d.rows) || [], open = rows.filter(function (r) { return !r.reply; }).length;
      $('madN').textContent = open ? '\u672A\u56DE\u8986 ' + open : ''; $('msgDot').style.display = open ? '' : 'none'; $('msgDot').textContent = open;
      if (!rows.length) box.appendChild(el('div', '\u76EE\u524D\u6C92\u6709\u53CD\u6620', 'muted'));
      rows.slice(0, 30).forEach(function (r) { var d1 = el('div', '', 'shift'); d1.style.cssText = 'display:block';
        d1.appendChild(el('div', r.when + '\u3000' + r.name + (r.site ? '\uFF08' + r.site + '\uFF09' : ''), 'muted')); d1.appendChild(el('div', r.body)); if (r.diag) { var dg = el('div', r.diag, 'muted'); dg.style.cssText = 'font-size:12px;white-space:pre-wrap;margin-top:2px'; d1.appendChild(dg); }
        if (r.reply) { var rp = el('div', '\u5DF2\u56DE\u8986\uFF08' + (r.reply_by || '') + ' ' + r.replyWhen + '\uFF09\uFF1A' + r.reply); rp.style.cssText = 'margin-top:4px;color:var(--ok)'; d1.appendChild(rp); }
        var bt = el('button', r.reply ? '\u518D\u56DE\u8986' : '\u56DE\u8986'); bt.style.cssText = 'margin-top:6px;padding:6px 12px;width:auto';
        bt.onclick = function () { var t = prompt('\u56DE\u8986\u300C' + r.name + '\u300D\uFF1A', r.reply ? '' : '\u8B1D\u8B1D\u60A8\u7684\u53CD\u6620\uFF0C'); if (!t || !t.trim()) return;
          api('/api/msg/reply', { method: 'POST', body: JSON.stringify({ id: r.id, body: t.trim() }) }).then(function (x) { if (x && x.error) alert(x.error); madInbox(); }); };
        d1.appendChild(bt); box.appendChild(d1); }); }).catch(function () {});
  }
  function madInit() {
    $('madCard').style.display = '';
    api('/api/msg/people').then(function (d) { MAD.people = (d && d.people) || []; var dl = $('madList'); dl.innerHTML = ''; var sites = {};
      MAD.people.forEach(function (e) { var o = document.createElement('option'); o.value = e.name + (e.emp_no ? ' ' + e.emp_no : ''); dl.appendChild(o); if (e.site_id) sites[e.site_id] = e.site; });
      var ss = $('madSite'); ss.length = 1; Object.keys(sites).sort(function (a, b) { return sites[a] < sites[b] ? -1 : 1; }).forEach(function (id) { var o = document.createElement('option'); o.value = id; o.textContent = sites[id]; ss.appendChild(o); }); madDraw(); });
    madInbox();
  }
  $('madAdd').onclick = function () { var v = $('madName').value.trim(); if (!v) return; var n = v.split(' ')[0];
    var e = MAD.people.filter(function (x) { return x.name === n || (x.emp_no && x.emp_no.toUpperCase() === v.toUpperCase()); })[0];
    if (!e) { alert('\u627E\u4E0D\u5230\u300C' + v + '\u300D'); return; } MAD.to[e.id] = e.name; $('madName').value = ''; madDraw(); };
  $('madMgmt').onclick = function () { MAD.people.forEach(function (e) { if (['Q113', 'Q252', 'Q251', 'Q114'].indexOf(String(e.emp_no || '').toUpperCase()) >= 0) MAD.to[e.id] = e.name; }); madDraw(); };
  $('madSite').onchange = function () { var sid = +$('madSite').value; if (!sid) return; MAD.people.forEach(function (e) { if (e.site_id === sid) MAD.to[e.id] = e.name; }); $('madSite').value = ''; madDraw(); };
  $('madSend').onclick = function () { var ids = Object.keys(MAD.to).map(Number), t = $('madText').value.trim();
    if (!ids.length || !t) { $('madInfo').textContent = '\u8ACB\u9078\u6536\u4EF6\u4EBA\u4E26\u8F38\u5165\u5167\u5BB9'; return; }
    if (!confirm('\u9001\u51FA\u7D66 ' + ids.length + ' \u4EBA\uFF1F')) return;
    api('/api/msg/send', { method: 'POST', body: JSON.stringify({ ids: ids, body: t }) }).then(function (d) {
      if (!d || d.error) { $('madInfo').textContent = (d && d.error) || '\u9001\u51FA\u5931\u6557'; return; }
      $('madInfo').textContent = '\u5DF2\u9001\u51FA\u7D66 ' + d.n + ' \u4EBA'; $('madText').value = ''; MAD.to = {}; madDraw(); }); };
  // \u6709\u554F\u984C\u53CD\u6620\uFF1A\u9001\u5230\u7BA1\u7406\u8655\uFF08\u9673\u8ED2\u670B\u3001\u5F8C\u53F0\uFF09\u8207\u76F4\u5C6C\u4E3B\u7BA1\uFF1B\u986F\u793A\u81EA\u5DF1\u9001\u51FA\u7684\u5167\u5BB9\u8207\u56DE\u8986
  function loadMsg() {
    api('/api/msg').then(function (d) {
      var items = (d && d.items) || [], box = $('msgList'); box.innerHTML = ''; if (d && d.admin && !MAD.init) { MAD.init = 1; madInit(); }
      $('msgN').textContent = items.length ? '\uFF08' + items.length + '\uFF09' : '';
      items.forEach(function (x) {
        var d1 = el('div', '', 'shift'); d1.style.cssText = 'display:block';
        d1.appendChild(el('div', x.when + '\u3000\u9001\u7D66 ' + (x.to || '\u8CC7\u8A0A\u90E8'), 'muted'));
        d1.appendChild(el('div', x.body));
        var rp = el('div', x.reply ? '\u56DE\u8986\uFF08' + x.replyWhen + '\uFF09\uFF1A' + x.reply : '\u5DF2\u9001\u51FA\uFF0C\u8655\u7406\u4E2D'); rp.style.cssText = 'margin-top:4px;color:' + (x.reply ? 'var(--ok)' : 'var(--muted)'); d1.appendChild(rp);
        box.appendChild(d1);
      });
    }).catch(function () {});
  }
  $('fbTip').onclick = function () { $('msgBtn').scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  $('msgBtn').onclick = function () { show('vMsg'); window.scrollTo(0, 0); loadMsg(); if (MAD.init) madInbox(); };
  $('msgSend').onclick = function () {
    var t = $('msgText').value.trim(); if (!t) { $('msgInfo').textContent = '\u8ACB\u5148\u5BEB\u5167\u5BB9'; return; }
    $('msgSend').disabled = true; $('msgInfo').textContent = '\u9001\u51FA\u4E2D\u2026';
    api('/api/msg', { method: 'POST', body: JSON.stringify({ body: t }) }).then(function (d) {
      $('msgSend').disabled = false;
      if (!d || d.error) { $('msgInfo').textContent = (d && d.error) || '\u9001\u51FA\u5931\u6557\uFF0C\u8ACB\u518D\u8A66\u4E00\u6B21'; return; }
      $('msgText').value = ''; $('msgInfo').textContent = '\u5DF2\u9001\u51FA\u7D66 ' + d.to + '\uFF0C\u8B1D\u8B1D\u4F60\u7684\u53CD\u6620\uFF01'; loadMsg();
    }).catch(function () { $('msgSend').disabled = false; $('msgInfo').textContent = '\u9001\u51FA\u5931\u6557\uFF0C\u8ACB\u518D\u8A66\u4E00\u6B21'; });
  };
  // \u7BA1\u7406\u8655\u901A\u77E5\uFF1A\u672A\u8B80\u9192\u76EE\u6A19\u793A\uFF0C\u9EDE\u958B\u8A18\u70BA\u5DF2\u8B80
  function loadNotices() {
    api('/api/notices').then(function (d) {
      var items = (d && d.items) || [], box = $('ntcList'); box.innerHTML = '';
      var un = items.filter(function (x) { return !x.read; }).length;
      $('ntcCard').style.display = items.length ? '' : 'none'; $('ntcN').textContent = un ? '\u672A\u8B80 ' + un : ''; var pk = $('ntcPeek'); pk.innerHTML = ''; items.filter(function (x) { return !x.read; }).slice(0, 4).forEach(function (x) { var r = el('div', '\u25CF ' + x.title + '\u3000' + x.when); r.style.cssText = 'margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text)'; pk.appendChild(r); });
      items.slice(0, 20).forEach(function (x) {
        var d1 = el('div', '', 'shift'); d1.style.cssText = 'display:block;cursor:pointer';
        var t = el('div'); var dot = el('span', x.read ? '' : '\u25CF '); dot.style.color = 'var(--bad)'; t.appendChild(dot);
        var tt = el('b', x.title); if (x.read) tt.style.fontWeight = 'normal'; t.appendChild(tt); t.appendChild(el('span', '\u3000' + x.when, 'muted'));
        var bd = el('div', x.body); bd.style.cssText = 'display:none;white-space:pre-wrap;margin-top:6px;font-size:15px';
        d1.appendChild(t); d1.appendChild(bd);
        d1.onclick = function () { if (x.go === 'appr') { var ac = $('apprCard'); if (ac && ac.style.display !== 'none') { $('ntcCard').open = false; ac.scrollIntoView({ behavior: 'smooth', block: 'start' }); } else { loadMy(); } return; } bd.style.display = bd.style.display === 'none' ? 'block' : 'none';
          if (!x.read) { x.read = true; dot.textContent = ''; tt.style.fontWeight = 'normal'; un--; $('ntcN').textContent = un > 0 ? '\u672A\u8B80 ' + un : '';
            api('/api/notices', { method: 'POST', body: JSON.stringify({ id: x.id }) }); } };
        box.appendChild(d1);
      });
    }).catch(function () {});
  }

  // ---------- \u88DC\u5361\uFF0F\u8ACB\u5047\uFF0F\u6838\u51C6 ----------
  var my = null;
  function el(t, txt, cls) { var e = document.createElement(t); if (txt != null) e.textContent = txt; if (cls) e.className = cls; return e; }
  function seg(id, onPick) {
    var box = $(id);
    box.onclick = function (ev) { var b = ev.target.closest('button'); if (!b || !box.contains(b)) return;
      [].forEach.call(box.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); }); if (onPick) onPick(b); };
  }
  function segVal(id) { var b = $(id).querySelector('button.on'); return b ? (b.getAttribute('data-v') || b.textContent) : ''; }
  function reqItem(r, mine) {
    var d = el('div', null, 'req');
    var top = el('div'); if (!mine) top.appendChild(el('b', r.name + '\u3000'));
    top.appendChild(el('b', r.kindName + '\uFF1A' + r.text)); d.appendChild(top);
    var sub = el('div', null, 'sub');
    sub.appendChild(el('span', r.statusName, 'tag t-' + r.status));
    sub.appendChild(document.createTextNode((r.reason || '') + (mine ? '' : '\u3000\u{1F4CD}' + (r.at || (r.lat != null ? '\u7121\u5C0D\u61C9\u6848\u5834' : '\u6C92\u6709\u5B9A\u4F4D'))) + (r.note ? (r.decided_by === '\u7CFB\u7D71\u81EA\u52D5\u5BE9\u6838' ? '\u3000\u7CFB\u7D71\uFF1A' : '\u3000\u4E3B\u7BA1\uFF1A') + r.note : '')));
    d.appendChild(sub);
    // \u8A62\u554F\u8207\u56DE\u8986
    (r.msgs || []).forEach(function (m) {
      var line = el('div', (m.who === 'emp' ? '\u6211' : (m.who === 'admin' ? '\u7BA1\u7406\u54E1' : '\u4E3B\u7BA1 ' + (m.name || ''))) + '\uFF08' + m.at + '\uFF09\uFF1A' + m.text);
      line.style.cssText = 'margin-top:6px;padding:6px 10px;border-radius:8px;font-size:14px;' + (m.who === 'emp' ? 'background:#eef6f4' : 'background:#fff7e6;border:1px solid #f0c36d');
      if (!mine && m.who === 'emp') line.textContent = r.name + '\uFF08' + m.at + '\uFF09\uFF1A' + m.text;
      d.appendChild(line);
    });
    var box = el('div'); box.style.cssText = 'display:flex;gap:6px;margin-top:8px';
    var inp = el('input'); inp.className = 'fin'; inp.style.cssText = 'font-size:15px;padding:8px'; inp.maxLength = 300;
    inp.placeholder = mine ? (r.waiting ? '\u56DE\u8986\u4E3B\u7BA1\u7684\u554F\u984C' : '\u88DC\u5145\u8AAA\u660E\uFF08\u53EF\u4E0D\u586B\uFF09') : '\u8A62\u554F\uFF1A\u5728\u54EA\u88E1\uFF1F\u70BA\u4EC0\u9EBC\u88DC\u5361\uFF1F';
    var send = el('button', mine ? '\u56DE\u8986' : '\u8A62\u554F'); send.style.cssText = 'width:auto;flex:0 0 auto;white-space:nowrap;padding:8px 14px;font-size:15px';
    send.onclick = function () { var t = inp.value.trim(); if (!t) return; send.disabled = true;
      api('/api/request/msg', { method: 'POST', body: JSON.stringify({ id: r.id, text: t }) }).then(function (x) { send.disabled = false; if (x.error) { alert(x.error); return; } loadMy(); }); };
    box.appendChild(inp); box.appendChild(send);
    if (mine && r.waiting) { var hint = el('div', '\u26A0\uFE0F \u4E3B\u7BA1\u6709\u554F\u984C\uFF0C\u8ACB\u56DE\u8986'); hint.style.cssText = 'color:#b91c1c;font-weight:700;margin-top:6px'; d.appendChild(hint); }
    if (!mine || r.waiting || r.status === 'pending') d.appendChild(box);
    if (mine && r.status === 'pending') {
      var a = el('div', null, 'acts'), c = el('button', '\u53D6\u6D88\u7533\u8ACB');
      c.onclick = function () { c.disabled = true; api('/api/request/cancel', { method: 'POST', body: JSON.stringify({ id: r.id }) }).then(loadMy); };
      a.appendChild(c); d.appendChild(a);
    }
    if (!mine) {
      var a2 = el('div', null, 'acts'), ok = el('button', '\u540C\u610F', 'ok'), no = el('button', '\u9000\u56DE');
      var go = function (yes) {
        ok.disabled = no.disabled = true;
        api('/api/approve', { method: 'POST', body: JSON.stringify({ id: r.id, ok: yes, note: '' }) }).then(function (x) { if (x.error) { sub.appendChild(el('div', x.error)); } loadMy(); });
      };
      ok.onclick = function () { go(true); };
      no.onclick = function () { if (no.textContent !== '\u78BA\u5B9A\u9000\u56DE') { no.textContent = '\u78BA\u5B9A\u9000\u56DE'; no.style.borderColor = '#b91c1c'; no.style.color = '#b91c1c'; return; } go(false); };
      a2.appendChild(ok); a2.appendChild(no); d.appendChild(a2);
    }
    return d;
  }
  function loadMy() {
    api('/api/my').then(function (d) {
      if (d.error) return; my = d;
      var sp = d.sup; $('supCard').style.display = sp && sp.show ? '' : 'none';
      if (sp && sp.show) {
        var sl = $('supList'); sl.innerHTML = ''; $('supN').textContent = '\uFF08\u9072\u5230\uFF0F\u7121\u5361 ' + sp.notices.length + '\u3001\u7533\u8ACB ' + sp.reqs.length + '\uFF09';
        sp.notices.forEach(function (n) { var x = el('div', n.text); x.style.cssText = 'padding:6px 0;border-top:1px solid var(--line);font-size:15px'; var t = el('span', n.kindName, 'tag ' + (n.kind === 'late' ? 't-pending' : 't-rejected')); t.style.marginRight = '6px'; x.insertBefore(t, x.firstChild); sl.appendChild(x); });
        sp.reqs.forEach(function (r) { var x = el('div', r.name + '\u3000' + r.kindName + '\uFF1A' + r.text); x.style.cssText = 'padding:6px 0;border-top:1px solid var(--line);font-size:15px'; var t = el('span', r.statusName, 'tag t-' + r.status); t.style.marginLeft = '6px'; x.appendChild(t); sl.appendChild(x); });
        var tdy = sp.today, te = $('supToday'); te.style.display = tdy ? '' : 'none'; if (tdy) { te.textContent = '\u4ECA\u65E5\uFF08' + tdy.date.slice(5).replace('-', '/') + '\uFF09\u5DF2\u6253\u5361 ' + tdy.punched + ' / ' + tdy.total + ' \u4EBA\u30FB\u8ACB\u5047 ' + tdy.leave.length + ' \u4EBA' + (tdy.leave.length ? '\uFF08' + tdy.leave.join('\u3001') + '\uFF09' : '') + '\u30FB\u6709\u6392\u73ED\u672A\u6253\u5361 ' + tdy.miss.length + ' \u4EBA' + (tdy.miss.length ? '\uFF1A' + tdy.miss.join('\u3001') : ''); }
        if (!sp.notices.length && !sp.reqs.length) sl.appendChild(el('div', '今天沒有遲到、無上班卡或申請。', 'muted'));
      }
      var dp = d.deputy, db = $('depBody'); $('depCard').style.display = 'none'; // \u4EE3\u7406\u4EBA\u4E0D\u5728\u9996\u9801\u986F\u793A\uFF08\u9673\u8ED2\u670B 12/01\uFF09
      if (dp) {
        db.innerHTML = ''; db.appendChild(el('div', dp.route)); if (dp.backup) db.appendChild(el('div', dp.backup, 'muted'));
        (dp.depts || []).forEach(function (x) {
          var box = el('div'); box.style.cssText = 'margin-top:10px;padding-top:8px;border-top:1px solid var(--line)';
          box.appendChild(el('b', x.dept_name + '\uFF08\u4F60\u662F\u4E3B\u7BA1\uFF09'));
          if (x.deputies.length) box.appendChild(el('div', '\u4EE3\u7406\u4EBA\uFF1A' + x.deputies.join('\u3001'), 'muted'));
          else {
            box.appendChild(el('div', '\u9084\u6C92\u6709\u4EE3\u7406\u4EBA\uFF0C\u53EF\u4EE5\u81EA\u5DF1\u8A2D\u5B9A\uFF1A', 'muted'));
            var row = el('div'); row.className = 'row2'; var inp = el('input'); inp.className = 'fin'; inp.placeholder = '\u4EE3\u7406\u4EBA\u59D3\u540D'; var go = el('button', '\u8A2D\u5B9A'); var m = el('div', '', 'msg');
            go.onclick = function () { go.disabled = true; api('/api/deputy', { method: 'POST', body: JSON.stringify({ dept_id: x.dept_id, name: inp.value.trim() }) }).then(function (r) { go.disabled = false; if (r.error) { m.className = 'msg err'; m.textContent = r.error; return; } loadMy(); }).catch(function () { go.disabled = false; m.textContent = '\u7DB2\u8DEF\u932F\u8AA4'; }); };
            row.appendChild(inp); row.appendChild(go); box.appendChild(row); box.appendChild(m);
          }
          db.appendChild(box);
        });
        if (dp.chain) { var c = el('div'); c.style.cssText = 'margin-top:10px;padding-top:8px;border-top:1px solid var(--line)'; c.appendChild(el('b', dp.chain.role + '\u9806\u4F4D\uFF1A\u4F60\u662F\u7B2C ' + dp.chain.order + ' \u9806\u4F4D\uFF08' + dp.chain.status + '\uFF09')); c.appendChild(el('div', dp.chain.names.map(function (n, i) { return (i + 1) + '. ' + n; }).join('\u3000'), 'muted')); if (dp.chain.rule) c.appendChild(el('div', dp.chain.rule, 'muted')); db.appendChild(c); }
      }
      $('apprCard').style.display = d.approvals.length ? '' : 'none'; $('apprN').textContent = '\uFF08' + d.approvals.length + '\uFF09';
      var al = $('apprList'); al.innerHTML = ''; d.approvals.forEach(function (r) { al.appendChild(reqItem(r, false)); });
      var ml = $('myList'); ml.innerHTML = ''; if (!d.mine.length) ml.appendChild(el('div', '\u76EE\u524D\u6C92\u6709\u7533\u8ACB\u7D00\u9304', 'muted'));
      d.mine.forEach(function (r) { ml.appendChild(reqItem(r, true)); });
      // \u4E3B\u756B\u9762\uFF1A\u7C3D\u6838\u4E2D\uFF0C\u4EE5\u53CA 3 \u5929\u5167\u6709\u7D50\u679C\u7684\u7533\u8ACB\uFF08\u6838\u51C6\uFF0F\u9000\u56DE\u7B2C\u4E00\u6642\u9593\u770B\u5230\uFF09
      var cut = now() - 3 * 86400e3, rec = d.mine.filter(function (r) { return r.status === 'pending' || r.waiting || (r.decided_ms && r.decided_ms >= cut && r.status !== 'cancelled'); }).slice(0, 5);
      var mr = $('myRecent'); mr.innerHTML = ''; rec.forEach(function (r) { mr.appendChild(reqItem(r, true)); });
      $('myCard').style.display = rec.length ? '' : 'none';
    });
  }
  $('btnMine').onclick = function () { show('vMine'); loadMy(); };
  // ---------- \u6211\u7684\u51FA\u52E4\u7D00\u9304 ----------
  var WK = '\u65E5\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D';
  function loadAtt(m) {
    $('aList').innerHTML = '<div class="muted">\u8B80\u53D6\u4E2D\u2026</div>';
    api('/api/my-attendance?month=' + m).then(function (d) {
      if (d.error) { $('aList').textContent = d.error; return; }
      $('aSum').textContent = d.month.replace('-', ' \u5E74 ') + ' \u6708\uFF1A\u6709\u6253\u5361 ' + d.summary.punchDays + ' \u5929' + (d.summary.leaveDays ? '\u3001\u8ACB\u5047 ' + d.summary.leaveDays + ' \u5929' : '');
      var box = $('aList'); box.innerHTML = '';
      if (!d.days.length) { box.appendChild(el('div', '\u9019\u500B\u6708\u9084\u6C92\u6709\u7D00\u9304', 'muted')); return; }
      d.days.forEach(function (x) {
        var w = new Date(x.date + 'T00:00:00Z').getUTCDay(), row = el('div'); row.style.cssText = 'padding:10px 0;border-bottom:1px solid var(--line)';
        var top = el('div'); top.style.cssText = 'display:flex;justify-content:space-between;font-weight:700';
        top.appendChild(el('span', x.date.slice(5).replace('-', '/') + '\uFF08' + WK[w] + '\uFF09')); top.appendChild(el('span', x.shift || '', 'muted'));
        row.appendChild(top);
        var line = function (t) { var e = el('div', t); e.style.cssText = 'font-size:15px;margin-top:3px'; row.appendChild(e); };
        line('\u4E0A\u73ED ' + (x.in ? x.in.time + '\u3000' + x.in.at : '\u2014') + '\u3000\uFF5C\u3000\u4E0B\u73ED ' + (x.out ? x.out.time + '\u3000' + x.out.at : '\u2014'));
        if (x.leave) line('\u{1F3D6} \u8ACB\u5047\uFF1A' + x.leave);
        if (x.fix.length) line('\u270D\uFE0F ' + x.fix.join('\u3001'));
        x.outs.forEach(function (o) { line('\u{1F697} \u5916\u51FA ' + o); });
        x.checks.forEach(function (c) { line('\u{1F4CD} \u7C3D\u5230 ' + c.time + '\u3000' + c.at); });
        x.reports.forEach(function (r) { line('\u{1F4DD} \u5831\u73ED ' + r.time + '\u3000' + (r.place ? r.place + '\uFF0F' : '') + '\u5B9A\u4F4D\uFF1A' + r.at); });
        box.appendChild(row);
      });
    });
  }
  function openAtt() {
    var t = new Date(now() + 8 * 3600e3), cur = t.toISOString().slice(0, 7), p = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() - 1, 1)).toISOString().slice(0, 7);
    var seg = $('aMonth'); seg.innerHTML = '';
    [[cur, '\u9019\u500B\u6708'], [p, '\u4E0A\u500B\u6708']].forEach(function (m, k) { var b = el('button', m[1]); b.setAttribute('data-v', m[0]); if (!k) b.className = 'on'; seg.appendChild(b); });
    seg.onclick = function (ev) { var b = ev.target.closest('button'); if (!b) return; [].forEach.call(seg.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); }); loadAtt(b.getAttribute('data-v')); };
    show('vAtt'); window.scrollTo(0, 0); loadAtt(cur);
  }
  $('btnAtt').onclick = openAtt;
  setInterval(function () { if (me && document.visibilityState === 'visible') loadMy(); }, 60e3); // \u6BCF\u5206\u9418\u66F4\u65B0\uFF0C\u6838\u51C6\u7D50\u679C\u99AC\u4E0A\u770B\u5230
  [].forEach.call(document.querySelectorAll('[data-back]'), function (b) { b.onclick = function () { show('vMain'); loadMy(); }; });

  // \u88DC\u5361
  function shiftOf(date) { return my && my.recent.filter(function (x) { return x.date === date; })[0]; }
  function fixDefaultTime() {
    var day = segVal('fDay'), io = segVal('fIo'), sh = shiftOf(day);
    $('fTime').value = sh ? (io === 'in' ? sh.start : sh.end) : tw(now()).hm;
  }
  seg('fIo', fixDefaultTime); seg('fDay', fixDefaultTime); seg('fWhy');
  $('btnFix').onclick = function () {
    var box = $('fDay'); box.innerHTML = '';
    var base = my ? my.today : null;
    for (var i = 0; i < 3; i++) {
      var ms = now() - i * 86400e3, x = tw(ms), iso = new Date(ms + 8 * 3600e3).toISOString().slice(0, 10);
      var b = el('button', (i === 0 ? '\u4ECA\u5929' : i === 1 ? '\u6628\u5929' : '\u524D\u5929') + ' ' + x.md); b.setAttribute('data-v', iso); if (i === 0) b.className = 'on'; box.appendChild(b);
    }
    $('fMsg').textContent = ''; $('fNote').value = ''; [].forEach.call($('fWhy').querySelectorAll('button'), function (x) { x.classList.remove('on'); });
    fixDefaultTime(); show('vFix'); window.scrollTo(0, 0);
  };
  $('fGo').onclick = function () {
    var why = segVal('fWhy'), note = $('fNote').value.trim();
    if (!why) { $('fMsg').className = 'msg big err'; $('fMsg').textContent = '\u8ACB\u9EDE\u4E00\u500B\u539F\u56E0'; return; }
    $('fGo').disabled = true; $('fMsg').className = 'msg big'; $('fMsg').textContent = '\u9001\u51FA\u4E2D\u2026';
    getPos().then(function (p) {
      var b = { kind: 'punch', io: segVal('fIo'), date: segVal('fDay'), time: $('fTime').value, reason: why + (note ? '\uFF1A' + note : '') };
      if (!p.err) { b.lat = p.lat; b.lng = p.lng; b.acc = p.acc; }
      return api('/api/request', { method: 'POST', body: JSON.stringify(b) });
    }).then(function (d) {
      $('fGo').disabled = false;
      if (d.error) { $('fMsg').className = 'msg big err'; $('fMsg').textContent = d.error; return; }
      if (d.rejected) { $('fMsg').className = 'msg big err'; $('fMsg').textContent = '\u5DF2\u9000\u56DE\uFF1A' + d.message; loadMy(); return; }
      $('fMsg').textContent = '\u5DF2\u9001\u51FA \u2713 \u7B49\u4E3B\u7BA1\u6838\u51C6'; setTimeout(function () { show('vMain'); loadMy(); }, 1200);
    }).catch(function () { $('fGo').disabled = false; $('fMsg').className = 'msg big err'; $('fMsg').textContent = '\u7DB2\u8DEF\u932F\u8AA4\uFF0C\u8ACB\u518D\u6309\u4E00\u6B21'; });
  };

  // \u8ACB\u5047
  seg('lAll', function (b) { $('lTimes').style.display = b.getAttribute('data-v') === '1' ? 'none' : 'flex'; });
  $('btnLeave').onclick = function () {
    var sel = $('lType'); sel.innerHTML = '';
    ((my && my.leaveTypes) || []).forEach(function (t) { sel.appendChild(el('option', t)); });
    var today = new Date(now() + 8 * 3600e3).toISOString().slice(0, 10);
    $('lFrom').value = today; $('lTo').value = today; $('lT1').value = '09:00'; $('lT2').value = '18:00'; $('lNote').value = ''; $('lMsg').textContent = '';
    show('vLeave'); window.scrollTo(0, 0); $('lHint').textContent = ''; lTypeRule(); leaveHint();
  };
  $('lFrom').onchange = function () { if ($('lTo').value < $('lFrom').value) $('lTo').value = $('lFrom').value; };
  var hintT = null;
  function leaveHint() {
    clearTimeout(hintT); hintT = setTimeout(function () {
      var all = segVal('lAll') === '1', h = $('lHint');
      var qs = '?type=' + encodeURIComponent($('lType').value) + '&from=' + $('lFrom').value + '&to=' + ($('lTo').value || $('lFrom').value) + '&allDay=' + (all ? 1 : 0) + '&time=' + $('lT1').value + '&time_to=' + $('lT2').value;
      api('/api/leave-hint' + qs).then(function (d) { h.textContent = d.text || ''; h.style.color = d.warn ? 'var(--bad)' : ''; }).catch(function () { h.textContent = ''; });
    }, 250);
  }
  // \u7279\u4F11\u53EA\u80FD\u6574\u5929\uFF08\u4EE5\u5929\u70BA\u55AE\u4F4D\uFF09
  function lTypeRule() {
    var al = /\u7279\u4F11|\u7279\u5225\u4F11\u5047/.test($('lType').value), part = $('lAll').querySelector('[data-v="0"]');
    part.style.display = al ? 'none' : '';
    if (al && segVal('lAll') !== '1') { $('lAll').querySelector('[data-v="1"]').click(); }
  }
  $('lType').addEventListener('change', lTypeRule);
  ['lType', 'lFrom', 'lTo', 'lT1', 'lT2'].forEach(function (id) { $(id).addEventListener('change', leaveHint); });
  $('lAll').addEventListener('click', function () { setTimeout(leaveHint, 0); });
  $('lGo').onclick = function () {
    var all = segVal('lAll') === '1';
    var b = { kind: 'leave', leave_type: $('lType').value, date: $('lFrom').value, date_to: $('lTo').value, allDay: all, time: $('lT1').value, time_to: $('lT2').value, reason: $('lNote').value.trim() };
    $('lGo').disabled = true; $('lMsg').className = 'msg big'; $('lMsg').textContent = '\u9001\u51FA\u4E2D\u2026';
    api('/api/request', { method: 'POST', body: JSON.stringify(b) }).then(function (d) {
      $('lGo').disabled = false;
      if (d.error) { $('lMsg').className = 'msg big err'; $('lMsg').textContent = d.error; return; }
      $('lMsg').textContent = '\u5DF2\u9001\u51FA \u2713 \u7B49\u4E3B\u7BA1\u6838\u51C6'; setTimeout(function () { show('vMain'); loadMy(); }, 1200);
    }).catch(function () { $('lGo').disabled = false; $('lMsg').className = 'msg big err'; $('lMsg').textContent = '\u7DB2\u8DEF\u932F\u8AA4\uFF0C\u8ACB\u518D\u6309\u4E00\u6B21'; });
  };

  // \u52A0\u73ED\u7533\u8ACB
  function otHint() { var a = $('otT1').value, b = $('otT2').value; if (!a || !b) { $('otHint').textContent = ''; return; } var m = (+b.slice(0, 2) * 60 + +b.slice(3) - (+a.slice(0, 2) * 60 + +a.slice(3)) + 1440) % 1440; $('otHint').textContent = m ? '\u5171 ' + Math.round(m / 6) / 10 + ' \u5C0F\u6642' + (b <= a ? '\uFF08\u5230\u9694\u5929\uFF09' : '') : ''; }
  $('otT1').onchange = otHint; $('otT2').onchange = otHint;
  $('btnOt').onclick = function () {
    var t = new Date(now() + 8 * 3600e3); $('otDate').value = t.toISOString().slice(0, 10); $('otT1').value = '09:00'; $('otT2').value = '18:00'; $('otNote').value = ''; $('otMsg').textContent = ''; otHint();
    show('vOt'); window.scrollTo(0, 0);
  };
  $('otGo').onclick = function () {
    var b = { kind: 'ot', date: $('otDate').value, time: $('otT1').value, time_to: $('otT2').value, reason: $('otNote').value.trim() };
    if (b.reason.length < 2) { $('otMsg').className = 'msg big err'; $('otMsg').textContent = '\u8ACB\u586B\u52A0\u73ED\u539F\u56E0'; return; }
    $('otGo').disabled = true; $('otMsg').className = 'msg big'; $('otMsg').textContent = '\u9001\u51FA\u4E2D\u2026';
    api('/api/request', { method: 'POST', body: JSON.stringify(b) }).then(function (r) {
      $('otGo').disabled = false;
      if (r.error) { $('otMsg').className = 'msg big err'; $('otMsg').textContent = r.error; return; }
      $('otMsg').className = 'msg big ok'; $('otMsg').textContent = '\u5DF2\u9001\u51FA\uFF0C\u7B49\u4E3B\u7BA1\u6838\u51C6\u3002'; loadMy();
    }).catch(function () { $('otGo').disabled = false; $('otMsg').className = 'msg big err'; $('otMsg').textContent = '\u7DB2\u8DEF\u932F\u8AA4\uFF0C\u8ACB\u518D\u6309\u4E00\u6B21'; });
  };

  seg('oDay'); seg('oWhy');
  $('btnOut').onclick = function () {
    var t = new Date(now() + 8 * 3600e3), hh = ('0' + t.getUTCHours()).slice(-2), mm = t.getUTCMinutes() < 30 ? '30' : '00', h2 = mm === '00' ? ('0' + ((t.getUTCHours() + 1) % 24)).slice(-2) : hh;
    $('oT1').value = h2 + ':' + mm; $('oT2').value = ('0' + ((+h2 + 2) % 24)).slice(-2) + ':' + mm;
    $('oPlace').value = ''; $('oNote').value = ''; $('oMsg').textContent = '';
    [].forEach.call($('oWhy').querySelectorAll('button'), function (x) { x.classList.remove('on'); });
    var dl = $('oSites'); dl.innerHTML = ''; ((my && my.sites) || []).forEach(function (n) { var o = document.createElement('option'); o.value = n; dl.appendChild(o); });
    show('vOut'); window.scrollTo(0, 0);
  };
  $('oGo').onclick = function () {
    var why = segVal('oWhy'), note = $('oNote').value.trim();
    if (!why) { $('oMsg').className = 'msg big err'; $('oMsg').textContent = '\u8ACB\u9078\u5916\u51FA\u4E8B\u7531'; return; }
    if (note.length < 4) { $('oMsg').className = 'msg big err'; $('oMsg').textContent = '\u8ACB\u586B\u5BEB\u8AAA\u660E\uFF08\u53BB\u505A\u4EC0\u9EBC\u3001\u627E\u8AB0\uFF09'; return; }
    var d = new Date(now() + 8 * 3600e3 + (segVal('oDay') === '1' ? 86400e3 : 0)).toISOString().slice(0, 10);
    var b = { kind: 'out', date: d, time: $('oT1').value, time_to: $('oT2').value, place: $('oPlace').value.trim(), reason: why + (note ? '\uFF1A' + note : '') };
    $('oGo').disabled = true; $('oMsg').className = 'msg big'; $('oMsg').textContent = '\u9001\u51FA\u4E2D\u2026';
    getPos().then(function (p) { if (p.lat != null) { b.lat = p.lat; b.lng = p.lng; b.acc = p.acc; } return api('/api/request', { method: 'POST', body: JSON.stringify(b) }); }).then(function (r) {
      $('oGo').disabled = false;
      if (r.error) { $('oMsg').className = 'msg big err'; $('oMsg').textContent = r.error; return; }
      if (r.rejected) { $('oMsg').className = 'msg big err'; $('oMsg').textContent = '\u5DF2\u9000\u56DE\uFF1A' + r.message; loadMy(); return; }
      $('oMsg').textContent = '\u5DF2\u9001\u51FA \u2713 \u7B49\u4E3B\u7BA1\u6838\u51C6'; setTimeout(function () { show('vMain'); loadMy(); }, 1200);
    }).catch(function () { $('oGo').disabled = false; $('oMsg').className = 'msg big err'; $('oMsg').textContent = '\u7DB2\u8DEF\u932F\u8AA4\uFF0C\u8ACB\u518D\u6309\u4E00\u6B21'; });
  };

  // ---------- \u85AA\u8CC7\u55AE\uFF08\u5DF2\u78BA\u8A8D\u6708\u4EFD\uFF09----------
  var money = function (v) { return v == null || v === '' ? '\u2014' : Number(v).toLocaleString() + ' \u5143'; };
  // ---------- \u4E3B\u7BA1\u4E0B\u8F09\u540C\u4EC1\u85AA\u8CC7\u55AE ----------
  var supSlipInit = false;
  function supSlip() {
    if (supSlipInit) return; supSlipInit = true;
    api('/api/sup-payslip').then(function (d) { if (d && d.ok) $('supSlip').style.display = ''; }).catch(function () {});
    var msg = function (t, bad) { $('supSlipMsg').textContent = t; $('supSlipMsg').style.color = bad ? 'var(--bad)' : ''; };
    var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var yy = function (p) { var y = p.split('-'); return (+y[0] - 1911) + ' \u5E74 ' + (+y[1]) + ' \u6708'; };
    function build(d) {
      var tr = function (k, v, b) { return '<tr><td width="60%" style="width:60%;padding:4px 8px;border:1px solid #999">' + esc(k) + '</td><td width="40%" style="width:40%;padding:4px 8px;border:1px solid #999;text-align:right' + (b ? ';font-weight:bold' : '') + '">' + esc(v) + '</td></tr>'; };
      var h = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>\u85AA\u8CC7\u55AE</title><style>body{font-family:"Microsoft JhengHei","PMingLiU",sans-serif;font-size:12pt}table{border-collapse:collapse;width:100%;margin:6px 0 18px}h1{font-size:18pt}h2{font-size:14pt;margin:14px 0 4px}</style></head><body>';
      h += '<h1>' + esc(d.name) + '\uFF08' + esc(d.emp_no) + '\uFF09\u85AA\u8CC7\u55AE</h1>';
      if (!d.rows.length && !d.hist.length) h += '<p>\u76EE\u524D\u6C92\u6709\u5DF2\u78BA\u8A8D\u7684\u85AA\u8CC7\u55AE\u3002</p>';
      d.rows.forEach(function (r) {
        h += '<h2>' + yy(r.period) + ' \u85AA\u8CC7\u55AE</h2><table width="100%" style="width:16cm">';
        h += tr('\u672C\u85AA', money(r.base)); if (r.allow) h += tr('\u52A0\u7D66\uFF0F\u6D25\u8CBC', money(r.allow)); if (r.ot_pay) h += tr('\u52A0\u73ED\u8CBB', money(r.ot_pay)); h += tr('\u61C9\u767C\u5408\u8A08', money(r.gross), 1);
        if (r.leave_deduct) h += tr('\u8ACB\u5047\u6263\u6B3E', money(r.leave_deduct)); if (r.other_deduct) h += tr('\u5176\u4ED6\u6263\u6B3E\uFF08\u7F3A\u52E4\u7B49\uFF09', money(r.other_deduct));
        h += tr('\u52DE\u4FDD\u81EA\u4ED8', money(r.labor)) + tr('\u5065\u4FDD\u81EA\u4ED8', money(r.health)); if (r.pension_self) h += tr('\u52DE\u9000\u81EA\u63D0', money(r.pension_self));
        h += tr('\u5BE6\u767C\u91D1\u984D', money(r.net), 1);
        var info = []; if (r.work_days != null) info.push('\u51FA\u52E4 ' + r.work_days + ' \u5929'); if (r.late_min) info.push('\u9072\u5230 ' + r.late_min + ' \u5206'); if (r.early_min) info.push('\u65E9\u9000 ' + r.early_min + ' \u5206'); if (r.absent_days) info.push('\u66E0\u8077 ' + r.absent_days + ' \u5929');
        h += '</table><p>' + esc(info.join('\u3000')) + (info.length ? '\u3000' : '') + '\u78BA\u8A8D\u65E5\u671F\uFF1A' + esc(r.confirmed) + '</p>';
      });
      d.hist.forEach(function (r) {
        h += '<h2>' + yy(r.period) + ' \u85AA\u8CC7</h2><table width="100%" style="width:16cm">';
        if (r.base) h += tr('\u672C\u85AA', money(r.base)); if (r.daily) h += tr('\u65E5\u85AA', money(r.daily)); if (r.days) h += tr('\u51FA\u52E4\u5929\u6578', r.days + ' \u5929');
        if (r.duty) h += tr('\u8077\u52D9\u52A0\u7D66', money(r.duty)); if (r.full_att) h += tr('\u5168\u52E4\u734E\u91D1', money(r.full_att)); if (r.perf) h += tr('\u7E3E\u6548\u734E\u91D1', money(r.perf)); if (r.other) h += tr('\u5176\u4ED6', money(r.other));
        if (r.grade) h += tr('\u52DE\u5065\u4FDD\u6295\u4FDD\u7D1A\u8DDD', money(r.grade));
        h += tr('\u5BE6\u767C\u91D1\u984D', money(r.net), 1) + '</table><p>\u4F86\u6E90\uFF1A\u516C\u53F8\u539F\u6709\u85AA\u8CC7\u8868' + (r.dept ? '\uFF08' + esc(r.dept) + (r.title ? '\u30FB' + esc(r.title) : '') + '\uFF09' : '') + '</p>';
      });
      var t = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
      h += '<p style="color:#666;font-size:10pt">\u6D2A\u82F1\u5925\u4F34 \u00D7 \u4EBA\u6613\u7CFB\u7D71\u3000\u4E0B\u8F09\u65E5\u671F ' + t + '\u3000\u9650\u5167\u90E8\u4F7F\u7528\uFF0C\u8ACB\u52FF\u5916\u6D41</p></body></html>';
      var blob = new Blob(['\uFEFF' + h], { type: 'application/msword' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = '\u85AA\u8CC7\u55AE-' + d.name + '-' + d.emp_no + '-' + t.replace(/-/g, '') + '.doc';
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    }
    function go(no) {
      var n = $('supSlipName').value.trim(); if (!n) return msg('\u8ACB\u8F38\u5165\u540C\u4EC1\u7684\u59D3\u540D\u6216\u54E1\u7DE8', 1);
      $('supSlipGo').disabled = true; msg('\u67E5\u8A62\u4E2D\u2026');
      api('/api/sup-payslip', { method: 'POST', body: JSON.stringify({ name: n, emp_no: no || '' }) }).then(function (d) {
        $('supSlipGo').disabled = false;
        if (d && d.choose) {
          msg('\u6709 ' + d.choose.length + ' \u4F4D\u540C\u540D\uFF0C\u8ACB\u9078\u4E00\u4F4D\uFF1A');
          d.choose.forEach(function (c) { var b = el('button', c.name + '\uFF08' + c.emp_no + (c.active ? '' : '\uFF0C\u5DF2\u96E2\u8077') + '\uFF09', 'sm'); b.style.cssText = 'width:auto;margin:6px 6px 0 0'; b.onclick = function () { go(c.emp_no); }; $('supSlipMsg').appendChild(b); });
          return;
        }
        if (d && d.needId) {
          msg(d.error, 1);
          var w = el('div'); w.style.cssText = 'display:flex;gap:8px;margin-top:8px';
          var inp = el('input'); inp.className = 'name'; inp.maxLength = 12; inp.placeholder = '\u4F60\u7684\u8EAB\u5206\u8B49\u5B57\u865F'; inp.autocomplete = 'off'; inp.style.cssText = 'flex:1;min-width:0;font-size:18px;text-transform:uppercase';
          var ok = el('button', '\u6838\u5C0D'); ok.style.cssText = 'width:auto;padding:0 16px';
          ok.onclick = function () {
            var id = inp.value.toUpperCase().replace(/[\\s-]+/g, '');
            if (!/^[A-Z][0-9A-D]\\d{8}$/.test(id)) return msg('\u8ACB\u5BEB\u5B8C\u6574\u8EAB\u5206\u8B49\u5B57\u865F\uFF08\u4F8B\uFF1AA123456789\uFF09', 1);
            ok.disabled = true;
            api('/api/verify-id', { method: 'POST', body: JSON.stringify({ idNo: id }) }).then(function (v) {
              ok.disabled = false; if (!v || !v.ok) return msg((v && v.error) || '\u5C0D\u4E0D\u4E0A\uFF0C\u8ACB\u518D\u78BA\u8A8D\u4E00\u6B21', 1);
              go(no);
            }).catch(function () { ok.disabled = false; msg('\u7DB2\u8DEF\u932F\u8AA4\uFF0C\u8ACB\u7A0D\u5F8C\u518D\u8A66', 1); });
          };
          w.appendChild(inp); w.appendChild(ok); $('supSlipMsg').appendChild(w); inp.focus();
          return;
        }
        if (!d || !d.ok) return msg((d && d.error) || '\u4E0B\u8F09\u5931\u6557\uFF0C\u8ACB\u518D\u8A66\u4E00\u6B21', 1);
        build(d); msg('\u5DF2\u4E0B\u8F09 ' + d.name + '\uFF08' + d.emp_no + '\uFF09\u7684\u85AA\u8CC7\u55AE\uFF0C\u5171 ' + (d.rows.length + d.hist.length) + ' \u500B\u6708');
      }).catch(function () { $('supSlipGo').disabled = false; msg('\u7DB2\u8DEF\u932F\u8AA4\uFF0C\u8ACB\u7A0D\u5F8C\u518D\u8A66', 1); });
    }
    $('supSlipGo').onclick = function () { go(); };
    $('supSlipName').onkeydown = function (e) { if (e.key === 'Enter') go(); };
  }
  $('btnPay').onclick = function () {
    supSlip(); show('vPay'); window.scrollTo(0, 0); var box = $('slipList'); box.innerHTML = '<div class="muted">\u8B80\u53D6\u4E2D\u2026</div>';
    api('/api/my-payslips').then(function (d) {
      box.innerHTML = '';
      if (d.noEmpNo) { box.appendChild(el('div', '\u4F60\u7684\u5E33\u865F\u9084\u6C92\u5C0D\u4E0A\u54E1\u5DE5\u7DE8\u865F\uFF0C\u8ACB\u806F\u7D61\u7BA1\u7406\u8655\u3002', 'muted')); return; }
      if ((!d.rows || !d.rows.length) && (!d.hist || !d.hist.length)) { box.appendChild(el('div', '\u76EE\u524D\u9084\u6C92\u6709\u5DF2\u78BA\u8A8D\u7684\u85AA\u8CC7\u55AE\u3002', 'muted')); return; }
      var drawHist = function () { (d.hist || []).forEach(function (r) {
        var c = el('div', null, 'card'); var y = r.period.split('-');
        c.appendChild(el('h2', (+y[0] - 1911) + ' \u5E74 ' + (+y[1]) + ' \u6708 \u85AA\u8CC7'));
        var t = el('table'); t.style.cssText = 'width:100%;border-collapse:collapse;font-size:15px';
        var row = function (k, v, strong) { var tr = el('tr'); var a = el('td', k); a.style.cssText = 'padding:6px 0;color:var(--muted)'; var b = el('td', v); b.style.cssText = 'padding:6px 0;text-align:right' + (strong ? ';font-weight:700;font-size:18px' : ''); tr.appendChild(a); tr.appendChild(b); t.appendChild(tr); };
        if (r.base) row('\u672C\u85AA', money(r.base)); if (r.daily) row('\u65E5\u85AA', money(r.daily)); if (r.days) row('\u51FA\u52E4\u5929\u6578', r.days + ' \u5929');
        if (r.duty) row('\u8077\u52D9\u52A0\u7D66', money(r.duty)); if (r.full_att) row('\u5168\u52E4\u734E\u91D1', money(r.full_att)); if (r.perf) row('\u7E3E\u6548\u734E\u91D1', money(r.perf)); if (r.other) row('\u5176\u4ED6', money(r.other));
        if (r.grade) row('\u52DE\u5065\u4FDD\u6295\u4FDD\u7D1A\u8DDD', money(r.grade));
        row('\u5BE6\u767C\u91D1\u984D', money(r.net), true);
        c.appendChild(t);
        c.appendChild(el('div', '\u4F86\u6E90\uFF1A\u516C\u53F8\u539F\u6709\u85AA\u8CC7\u8868' + (r.dept ? '\uFF08' + r.dept + (r.title ? '\u30FB' + r.title : '') + '\uFF09' : '') + '\u3002\u660E\u7D30\u4EE5\u516C\u53F8\u767C\u653E\u7684\u85AA\u8CC7\u689D\u70BA\u6E96\u3002', 'muted'));
        box.appendChild(c);
      }); };
      d.rows.forEach(function (r) {
        var c = el('div', null, 'card'); var y = r.period.split('-');
        c.appendChild(el('h2', (+y[0] - 1911) + ' \u5E74 ' + (+y[1]) + ' \u6708 \u85AA\u8CC7\u55AE'));
        var t = el('table'); t.style.cssText = 'width:100%;border-collapse:collapse;font-size:15px';
        var row = function (k, v, strong) { var tr = el('tr'); var a = el('td', k); a.style.cssText = 'padding:6px 0;color:var(--muted)'; var b = el('td', v); b.style.cssText = 'padding:6px 0;text-align:right' + (strong ? ';font-weight:700;font-size:18px' : ''); tr.appendChild(a); tr.appendChild(b); t.appendChild(tr); };
        var sec = function (k) { var tr = el('tr'); var a = el('td', k); a.colSpan = 2; a.style.cssText = 'padding:10px 0 2px;font-weight:700;border-top:1px solid var(--line)'; tr.appendChild(a); t.appendChild(tr); };
        sec('\u61C9\u767C'); row('\u672C\u85AA', money(r.base)); if (r.allow) row('\u52A0\u7D66\uFF0F\u6D25\u8CBC', money(r.allow)); if (r.ot_pay) row('\u52A0\u73ED\u8CBB', money(r.ot_pay)); row('\u61C9\u767C\u5408\u8A08', money(r.gross), true);
        sec('\u6263\u6B3E'); if (r.leave_deduct) row('\u8ACB\u5047\u6263\u6B3E', money(r.leave_deduct)); if (r.other_deduct) row('\u5176\u4ED6\u6263\u6B3E\uFF08\u7F3A\u52E4\u7B49\uFF09', money(r.other_deduct));
        row('\u52DE\u4FDD\u81EA\u4ED8', money(r.labor)); row('\u5065\u4FDD\u81EA\u4ED8', money(r.health)); if (r.pension_self) row('\u52DE\u9000\u81EA\u63D0', money(r.pension_self));
        sec('\u5BE6\u767C'); row('\u5BE6\u767C\u91D1\u984D', money(r.net), true);
        c.appendChild(t);
        var info = []; if (r.work_days != null) info.push('\u51FA\u52E4 ' + r.work_days + ' \u5929'); if (r.late_min) info.push('\u9072\u5230 ' + r.late_min + ' \u5206'); if (r.early_min) info.push('\u65E9\u9000 ' + r.early_min + ' \u5206'); if (r.absent_days) info.push('\u66E0\u8077 ' + r.absent_days + ' \u5929');
        if (info.length) c.appendChild(el('div', info.join('\u3000'), 'muted'));
        c.appendChild(el('div', '\u78BA\u8A8D\u65E5\u671F\uFF1A' + r.confirmed, 'muted'));
        box.appendChild(c);
      });
      drawHist();
    }).catch(function () { box.textContent = '\u7DB2\u8DEF\u932F\u8AA4\uFF0C\u8ACB\u7A0D\u5F8C\u518D\u8A66'; });
  };
  // ---------- \u5047\u671F\u9918\u984D ----------
  var hrs = function (m) { var h = Math.round((m || 0) / 6) / 10; return h + ' \u5C0F\u6642' + (h >= 8 ? '\uFF08\u7D04 ' + Math.round(h / 8 * 10) / 10 + ' \u5929\uFF09' : ''); };
  $('btnBal').onclick = function () {
    show('vBal'); window.scrollTo(0, 0); var box = $('balList'); box.innerHTML = '<div class="muted">\u8B80\u53D6\u4E2D\u2026</div>';
    api('/api/my-balance').then(function (d) {
      box.innerHTML = '';
      if (d.noEmpNo) { box.appendChild(el('div', '\u4F60\u7684\u5E33\u865F\u9084\u6C92\u5C0D\u4E0A\u54E1\u5DE5\u7DE8\u865F\uFF0C\u8ACB\u806F\u7D61\u7BA1\u7406\u8655\u3002', 'muted')); return; }
      if (!d.rows.length) box.appendChild(el('div', '\u76EE\u524D\u6C92\u6709\u5047\u671F\u9918\u984D\u8CC7\u6599\uFF0C\u8ACB\u6D3D\u7BA1\u7406\u8655\u3002', 'muted'));
      d.rows.forEach(function (r) {
        var c = el('div', null, 'card'); var top = el('div'); top.style.cssText = 'display:flex;justify-content:space-between;align-items:baseline';
        top.appendChild(el('h2', r.type)); var rem = el('b', r.remainText || '\u5269 ' + hrs(r.remain)); rem.style.cssText = 'font-size:18px;color:var(--brand)'; top.appendChild(rem); c.appendChild(top);
        var sub = []; if (r.sub) sub.push(r.sub); if (r.from || r.to) sub.push('\u671F\u9593 ' + (r.from || '') + '\uFF5E' + (r.to || '')); if (r.grant) sub.push('\u7D66\u5047 ' + hrs(r.grant)); if (r.used) sub.push('\u5DF2\u7528 ' + hrs(r.used)); if (!r.current) sub.push('\uFF08\u5DF2\u904E\u671F\uFF09');
        c.appendChild(el('div', sub.join('\u3000'), 'muted')); box.appendChild(c);
      });
      (d.law || []).forEach(function (r) {
        var c = el('div', null, 'card'); var top = el('div'); top.style.cssText = 'display:flex;justify-content:space-between;align-items:baseline';
        top.appendChild(el('h2', r.type)); var u = el('b', r.text); u.style.cssText = 'font-size:15px;color:' + (r.limit && r.used > r.limit ? 'var(--bad)' : 'var(--text)'); top.appendChild(u); c.appendChild(top);
        if (r.sub) c.appendChild(el('div', '\u52DE\u57FA\u6CD5\uFF1A' + r.sub, 'muted')); box.appendChild(c);
      });
      if (d.records && d.records.length) {
        var rc = el('div', null, 'card'); rc.appendChild(el('h2', '\u6211\u7684\u8ACB\u5047\u7D00\u9304\uFF08\u4ECA\u5E74\uFF09'));
        d.records.forEach(function (r) {
          var it = el('div'); it.style.cssText = 'padding:8px 0;border-top:1px solid var(--line)';
          var a = el('div'); a.style.cssText = 'display:flex;justify-content:space-between;gap:8px';
          a.appendChild(el('b', r.type + '\u3000' + r.date.slice(5) + (r.to !== r.date ? '\uFF5E' + r.to.slice(5) : '') + '\u3000' + r.time));
          var st = el('span', r.status); st.style.cssText = 'font-size:13px;white-space:nowrap;color:' + (r.st === 'approved' ? 'var(--ok)' : r.st === 'pending' ? 'var(--warn)' : 'var(--muted)'); a.appendChild(st);
          it.appendChild(a);
          it.appendChild(el('div', '\u8A08 ' + r.days + ' \u5929' + (r.reason ? '\uFF5C' + r.reason : '') + (r.note ? '\uFF5C\u56DE\u8986\uFF1A' + r.note : ''), 'muted'));
          rc.appendChild(it);
        });
        box.appendChild(rc);
      }
      if (d.pending && d.pending.length) box.appendChild(el('div', '\u5BE9\u6838\u4E2D\u7684\u5047\u55AE\uFF1A' + d.pending.map(function (p) { return p.leave_type + ' ' + p.n + ' \u5F35'; }).join('\u3001') + '\uFF08\u6838\u51C6\u5F8C\u624D\u6703\u6263\u9664\uFF09', 'muted'));
    }).catch(function () { box.textContent = '\u7DB2\u8DEF\u932F\u8AA4\uFF0C\u8ACB\u7A0D\u5F8C\u518D\u8A66'; });
  };
  $('balLeave').onclick = function () { $('btnLeave').click(); };

  var BOSS = null;
  function bossRender() {
    if (!BOSS) return;
    var q = $('bQ').value.trim(), hit = function (t) { return !q || t.indexOf(q) >= 0; };
    var bi = $('bItems'); bi.innerHTML = '';
    var items = BOSS.items.filter(function (it) { return hit(it.name + (it.site || '') + (it.empNo || '')); });
    if (!items.length) bi.appendChild(el('div', q ? '\u627E\u4E0D\u5230' : '\u76EE\u524D\u6C92\u6709\u7570\u5E38 \u2713', 'muted'));
    items.forEach(function (it) {
      var d = el('div', '', 'shift'); var l = el('span'); l.appendChild(el('b', it.name + (it.empNo ? ' ' + it.empNo : '')));
      l.appendChild(document.createTextNode('\u3000' + (it.site || '') + '\u3000' + (it.shift || '') + (it.date !== BOSS.date ? '\uFF08' + it.date.slice(5) + '\uFF09' : '')));
      var r = el('span', it.what); r.style.color = it.level === 'red' ? 'var(--bad)' : 'var(--warn)'; r.style.fontWeight = '700';
      d.appendChild(l); d.appendChild(r); bi.appendChild(d);
    });
    var br = $('bReps'); br.innerHTML = '';
    var rs = (BOSS.reports || []).filter(function (x) { return hit(x.name + (x.dept || '') + (x.empNo || '') + (x.place || '') + (x.type || '') + (x.note || '')); });
    if (!rs.length) br.appendChild(el('div', q ? '\u627E\u4E0D\u5230' : '\u9019\u5929\u9084\u6C92\u6709\u4EBA\u5831\u73ED', 'muted'));
    rs.forEach(function (x) {
      var d = el('div', '', 'shift'); var l = el('span'); l.appendChild(el('b', x.time + '\u3000' + x.name + (x.empNo ? ' ' + x.empNo : '')));
      l.appendChild(document.createTextNode('\u3000' + (x.dept || '') + '\u3000' + x.type + (x.place ? '\uFF0F' + x.place : '') + (x.note ? '\uFF0F' + x.note : '')));
      l.appendChild(el('div', x.gps, 'muted')); d.appendChild(l);
      var r = el('span'); if (x.lat != null) { var a = el('a', '\u5730\u5716'); a.href = 'https://www.google.com/maps?q=' + x.lat + ',' + x.lng; a.target = '_blank'; r.appendChild(a); }
      d.appendChild(r); br.appendChild(d);
    });
    var bp = $('bPunch'); bp.innerHTML = '';
    var pu = (BOSS.punched || []).filter(function (x) { return hit(x.name + (x.dept || '') + (x.empNo || '')); });
    if (!pu.length) bp.appendChild(el('div', q ? '\u627E\u4E0D\u5230' : '\u9019\u5929\u9084\u6C92\u6709\u6253\u5361\u7D00\u9304', 'muted'));
    pu.forEach(function (x) {
      var d = el('div', '', 'shift'); var l = el('span'); l.appendChild(el('b', x.name + (x.empNo ? ' ' + x.empNo : '')));
      l.appendChild(document.createTextNode('\u3000' + (x.dept || '')));
      var s = '\u6253\u5361\u7CFB\u7D71 ' + (x.in ? x.in.time + '\uFF08' + x.in.at + '\uFF09' : '\u2014') + ' \uFF5E ' + (x.out ? x.out.time : '\u2014') + (x.nueip ? '\uFF5C\u4EBA\u6613 ' + (x.nueip.in || '\u2014') + ' \uFF5E ' + (x.nueip.out || '\u2014') : '');
      l.appendChild(el('div', s, 'muted')); d.appendChild(l); d.appendChild(el('span', x.src || '')); bp.appendChild(d);
    });
    var bs = $('bSched'); bs.innerHTML = '';
    var si = (BOSS.schedIssues || []).filter(function (x) { return hit(x.name + (x.site || '') + (x.empNo || '') + x.why); });
    $('bSiN').textContent = (BOSS.schedIssues || []).length + ' \u7B46\uFF0F\u6392\u73ED ' + (BOSS.schedCount || 0) + ' \u4EBA';
    if (!si.length) bs.appendChild(el('div', q ? '\u627E\u4E0D\u5230' : '\u4ECA\u5929\u6392\u73ED\u90FD\u5C0D\u5F97\u4E0A', 'muted'));
    si.forEach(function (x) {
      var d = el('div', '', 'shift'); var l = el('span'); l.appendChild(el('b', x.name + (x.empNo ? ' ' + x.empNo : '')));
      l.appendChild(document.createTextNode('\u3000' + (x.site || '\uFF08\u672A\u6307\u5B9A\u6848\u5834\uFF09') + '\u3000' + x.shift));
      var w = el('div', x.why); w.style.color = 'var(--warn)'; l.appendChild(w); d.appendChild(l); bs.appendChild(d);
    });
    var bt = $('bTrack'); bt.innerHTML = '';
    var tr = BOSS.tracked.filter(function (t) { return hit(t.name + (t.dept || '') + (t.emp_no || '') + (t.last && t.last.at || '')); });
    if (!tr.length) bt.appendChild(el('div', '\u6C92\u6709\u8CC7\u6599', 'muted'));
    tr.forEach(function (t) {
      var d = el('div', '', 'shift'); var l = el('span'); l.appendChild(el('b', t.name + (t.emp_no ? ' ' + t.emp_no : '')));
      l.appendChild(document.createTextNode('\u3000' + (t.title || '') + '\u3000' + (t.last ? t.last.when + ' ' + (t.last.at || '\u975E\u6848\u5834') : (t.app ? '\u9084\u6C92\u6709\u5B9A\u4F4D' : '\u672A\u88DD App'))));
      d.appendChild(l);
      var r = el('span');
      if (t.last) { var a = el('a', '\u5730\u5716'); a.href = 'https://www.google.com/maps?q=' + t.last.lat + ',' + t.last.lng; a.target = '_blank'; r.appendChild(a); }
      if (t.can_locate) { var b = el('button', '\u7ACB\u5373\u5B9A\u4F4D'); b.style.cssText = 'margin-left:8px;padding:4px 8px;font-size:14px;width:auto'; b.onclick = function () { b.disabled = true; api('/api/boss', { method: 'POST', body: JSON.stringify({ id: t.id }) }).then(function (x) { b.textContent = x.error ? x.error : '\u5DF2\u8981\u6C42 \u2713'; }); }; r.appendChild(b); }
      d.appendChild(r); bt.appendChild(d);
    });
  }
  function bossLoad() {
    $('bSum').textContent = '\u8F09\u5165\u4E2D\u2026';
    api('/api/boss?date=' + $('bDate').value).then(function (d) {
      if (d.error) { $('bSum').textContent = d.error; return; }
      BOSS = d; $('bSum').textContent = '\u6392\u73ED ' + d.summary.scheduled + ' \u4EBA\u30FB\u5DF2\u5230\u73ED ' + d.summary.arrived + ' \u4EBA\u30FB\u9700\u6CE8\u610F ' + d.items.length + ' \u7B46\u30FB\u5831\u73ED ' + (d.reports || []).length + ' \u7B46' + (d.summary.cmpWait ? '\u30FB\u5F85\u4EBA\u6613\u6BD4\u5C0D ' + d.summary.cmpWait + ' \u4EBA' : ''); bossRender();
    }).catch(function () { $('bSum').textContent = '\u7DB2\u8DEF\u932F\u8AA4'; });
  }
  $('peekCard').onclick = function () { $('btnBoss').click(); };
  /* 今日／本週考勤報表（Excel／Word，白底黑字）：App 內不能下載，改用 Chrome 開一次性連結（15 分鐘有效） */
  function attPdf(range, btn) {
    btn.disabled = true;
    api('/api/att-pdf-link?range=' + range, { method: 'POST', body: '{}' }).then(function (d) {
      btn.disabled = false; if (!d || d.error) { alert((d && d.error) || '產生失敗'); return; }
      if (/ClockinApp/.test(navigator.userAgent)) {
        location.href = 'googlechrome://navigate?url=' + encodeURIComponent(d.url);
        setTimeout(function () { if (document.visibilityState === 'visible') prompt('請複製這個連結，用瀏覽器開啟就能下載報表（15 分鐘內有效）', d.url); }, 2000);
      } else { var w = window.open(d.url, '_blank'); if (!w) location.href = d.url; }
    }).catch(function () { btn.disabled = false; alert('網路錯誤'); });
  }
  ['supPdfD', 'bPdfD'].forEach(function (id) { $(id).onclick = function () { attPdf('day', this); }; });
  ['supPdfW', 'bPdfW'].forEach(function (id) { $(id).onclick = function () { attPdf('week', this); }; });
  $('btnBoss').onclick = function () { $('bDate').value = new Date(now() + 8 * 3600e3).toISOString().slice(0, 10); show('vBoss'); window.scrollTo(0, 0); bossLoad(); };
  $('bLoad').onclick = bossLoad; $('bQ').oninput = function () { bossRender(); alRender(); };
  // 特休・代金（考勤查核）
  var AL = null;
  function money(n) { return Number(n || 0).toLocaleString('en-US') + ' 元'; }
  function alLoad() {
    $('alSum').textContent = '讀取中…';
    api('/api/boss?al=1').then(function (d) {
      if (!d || d.error) { $('alSum').textContent = (d && d.error) || '讀取失敗'; return; }
      AL = d; var s = d.summary;
      $('alN').textContent = '（已到期未結算 ' + s.ended.n + ' 人、60 天內到期 ' + s.soon.n + ' 人）';
      $('alSum').innerHTML = '';
      [['已到期未結算', s.ended, 'var(--bad)'], ['60 天內到期', s.soon, 'var(--warn)'], ['全部有剩', s.all, '']].forEach(function (x) {
        var e = el('div', x[0] + '：' + x[1].n + ' 人，剩 ' + x[1].days + ' 天，代金約 ' + money(x[1].amt)); if (x[2]) { e.style.color = x[2]; e.style.fontWeight = '700'; } $('alSum').appendChild(e);
      });
      if (s.noPay) $('alSum').appendChild(el('div', '另有 ' + s.noPay + ' 人沒有薪資資料，代金未計入', 'muted'));
      if (s.excluded && s.excluded.length) $('alSum').appendChild(el('div', '不列入（董事・家族）：' + s.excluded.join('、'), 'muted'));
      alRender();
    }).catch(function () { $('alSum').textContent = '網路錯誤'; });
  }
  function alRender() {
    if (!AL) return;
    var f = segVal('alF'), q = $('bQ').value.trim(), box = $('alList'); box.innerHTML = '';
    var rows = AL.rows.filter(function (r) { return (f === 'all' || r.status !== 'ok') && (!q || (r.name + r.dept + r.emp_no).indexOf(q) >= 0); });
    if (!rows.length) { box.appendChild(el('div', '沒有符合的人', 'muted')); return; }
    rows.forEach(function (r) {
      var d = el('div', null, 'req'), top = el('div');
      if (r.status === 'ended') top.appendChild(el('span', '已到期未結算', 'tag t-rejected'));
      else if (r.status === 'soon') top.appendChild(el('span', r.left + ' 天後到期', 'tag t-pending'));
      top.appendChild(el('b', r.name + '　剩 ' + r.days + ' 天')); d.appendChild(top);
      d.appendChild(el('div', (r.emp_no || '') + '　' + r.dept + (r.title ? '・' + r.title : '') + '　年度 ' + r.from + '～' + r.to, 'sub'));
      d.appendChild(el('div', r.daily ? '代金約 ' + money(r.amount) + '（日薪 ' + money(r.daily) + '，' + r.paySrc + '）' : '沒有薪資資料，無法估算代金', 'sub'));
      box.appendChild(d);
    });
  }
  seg('alF', alRender);
  $('alCard').addEventListener('toggle', function () { if ($('alCard').open && !AL) alLoad(); });

  function pick(L) { return L[Math.floor(Math.random() * L.length)]; }
  // \u62DB\u547C\u8A9E\uFF1A\u5927\u5B57\u300C\u5348\u5B89\uFF0C\u52AD\u8B19\u300D\uFF0B\u4E00\u53E5\u5C0F\u5B57\uFF0C\u4F9D\u6642\u6BB5\u8F2A\u6D41\u63DB
  function given(n) { n = String(n || '').replace(/\\(.*\\)$/, ''); return n.length >= 3 ? n.slice(-2) : n; }
  function hourTW() { return new Date(now() + 8 * 3600e3).getUTCHours(); }
  function greet() {
    var h = hourTW();
    return h >= 5 && h < 11 ? pick(['\u65E9\u5B89', '\u65E9\u5B89', '\u65B0\u7684\u4E00\u5929']) : h >= 11 && h < 18 ? pick(['\u5348\u5B89', '\u5348\u5B89', '\u4F60\u597D']) : h >= 18 && h < 23 ? pick(['\u665A\u4E0A\u597D', '\u665A\u5B89', '\u591C\u73ED\u958B\u59CB\u4E86']) : pick(['\u53C8\u662F\u500B\u9577\u591C', '\u591C\u6DF1\u4E86', '\u9084\u9192\u8457']);
  }
  function icon() { var h = hourTW(); return h >= 5 && h < 11 ? '\u{1F324}' : h >= 11 && h < 18 ? '\u2600\uFE0F' : '\u{1F319}'; }
  function subline() {
    var h = hourTW();
    return pick(h >= 5 && h < 11 ? ['\u6E96\u5099\u597D\u5C31\u6309\u4E0A\u73ED', '\u4ECA\u5929\u5728\u54EA\u500B\u6848\u5834\uFF1F', '\u65E9\u8D77\u8F9B\u82E6\u4E86']
      : h >= 11 && h < 18 ? ['\u4E0B\u5348\u4E5F\u9806\u5229', '\u8A18\u5F97\u88DC\u5145\u6C34\u5206', '\u6E96\u5099\u597D\u5C31\u6309\u4E0A\u73ED']
      : h >= 18 && h < 23 ? ['\u4ECA\u5929\u8F9B\u82E6\u4E86', '\u665A\u73ED\u6CE8\u610F\u5B89\u5168', '\u6E96\u5099\u597D\u5C31\u6309\u4E0A\u73ED']
      : ['\u71AC\u591C\u503C\u73ED\u8F9B\u82E6\u4E86', '\u6490\u4F4F\uFF0C\u5929\u5FEB\u4EAE\u4E86', '\u6CE1\u676F\u71B1\u7684\u518D\u7E7C\u7E8C', '\u591C\u73ED\u6CE8\u610F\u5B89\u5168']);
  }
  var CHEER = { in: ['\u503C\u52E4\u6CE8\u610F\u5B89\u5168', '\u4ECA\u5929\u4E5F\u9806\u5229'], out: ['\u8F9B\u82E6\u4E86', '\u8DEF\u4E0A\u5C0F\u5FC3'], check: ['\u503C\u52E4\u8F9B\u82E6\u4E86', '\u6CE8\u610F\u5B89\u5168'] };
  var KL = { in: '\u4E0A\u73ED', out: '\u4E0B\u73ED', check: '\u7C3D\u5230' };
  var busy = false, lastRun = 0, pendKind = null;
  function btns(dis) { $('btnRetry').disabled = dis; $('btnClockIn').disabled = dis; $('btnClockOut').disabled = dis; $('btnCheck').disabled = dis; }
  function record(kind) {
    kind = kind === 'in' || kind === 'out' || kind === 'check' ? kind : null;
    if (busy) { if (kind) pendKind = kind; return; } busy = true; lastRun = Date.now(); btns(true);
    setStatus('', kind ? (kind === 'check' ? '\u7C3D\u5230\u4E2D\u2026' : KL[kind] + '\u6253\u5361\u4E2D\u2026') : '\u5B9A\u4F4D\u4E2D', '');
    getPos().then(function (p) {
      $('permHelp').style.display = p.err === 'denied' ? 'block' : 'none';
      if (kind) p.kind = kind;
      return api('/api/ping', { method: 'POST', body: JSON.stringify(p) }).then(function (d) {
        if (d._status === 401) { ls('ck_dev', ''); me = null; return boot(); }
        if (d.needProfile) return boot(); // \u6C92\u6709\u4EBA\u54E1\u8CC7\u6599\u7559\u6A94 \u2192 \u5148\u586B\u5B8C\u6574\u624D\u80FD\u6253\u5361
        if (typeof d.now === 'number') skew = d.now - Date.now();
        var t = tw(d.now || now());
        if ('last' in d) renderLast(d.last);
        if (d.lateOut) return setStatus('warn', '\u4E0B\u73ED\u5361\u8ACB\u6539\u7528\u88DC\u5361', d.error);
        if (!d.ok) return setStatus('err', d.error || '\u8A18\u9304\u5931\u6557', '');
        var place = !d.located ? '\u6C92\u6709\u5B9A\u4F4D' : d.at ? d.at.name : '\u7121\u5C0D\u61C9\u4E0A\u73ED\u5730\u9EDE';
        if (d.kind === 'check') { if (!d.located) return setStatus('warn', '\u7C3D\u5230\u672A\u5B8C\u6210', t.hm + '\u3000\u6C92\u6709\u5B9A\u4F4D\uFF0C\u8ACB\u958B\u555F\u5B9A\u4F4D\u518D\u6309\u4E00\u6B21');
          return setStatus('ok', '\u7C3D\u5230 \u2713', t.hm + (d.at ? '\u3000' + d.at.name : '\u3000\uFF08\u4E0D\u5728\u6848\u5834\u7BC4\u570D\uFF09') + '\u3000' + pick(CHEER.check)); }
        if (d.kind) { var kl = KL[d.kind]; var roamer = d.last && d.last.roam;
          if (!d.located) return setStatus('warn', kl + '\u672A\u8A08\u5165', t.hm + '\u3000\u6C92\u6709\u5B9A\u4F4D\uFF0C\u8ACB\u958B\u555F\u5B9A\u4F4D\u518D\u6309\u4E00\u6B21');
          if (!d.at && !roamer) return setStatus('warn', kl + '\u672A\u8A08\u5165', t.hm + '\u3000\u4E0D\u5728\u6848\u5834\u7BC4\u570D\uFF0C\u8ACB\u5230\u6848\u5834\u518D\u6309\u4E00\u6B21\uFF08\u6216\u7533\u8ACB\u88DC\u5361\uFF09');
          return setStatus('ok', kl + '\u6253\u5361 \u2713', t.hm + (d.at ? '\u3000' + d.at.name : '') + '\u3000' + pick(CHEER[d.kind])); }
        // \u55AE\u7D14\u6253\u958B App\uFF1A\u53EA\u5728\u5F8C\u53F0\u7559\u5B9A\u4F4D\uFF0C\u4E0D\u7B97\u6253\u5361\uFF0C\u524D\u53F0\u4E0D\u986F\u793A\u5B9A\u4F4D\u7D00\u9304
        setStatus('', '\u8ACB\u6309\u300C\u4E0A\u73ED\u300D\u6216\u300C\u4E0B\u73ED\u300D\u6253\u5361', d.at ? '\u76EE\u524D\u5728 ' + d.at.name : '');
      });
    }).catch(function () { setStatus('err', '\u7DB2\u8DEF\u932F\u8AA4', ''); })
      .then(function () { busy = false; btns(false); if (pendKind) { var k = pendKind; pendKind = null; record(k); } });
  }
  $('btnRetry').onclick = function () { record(); };
  $('btnClockIn').onclick = function () { record('in'); };
  $('btnClockOut').onclick = function () { record('out'); };
  $('btnCheck').onclick = function () { show('vMain'); window.scrollTo(0, 0); record('check'); };

  // ---------- \u6700\u8FD1\u4E00\u7B46\u6253\u5361\uFF08\u5C0F\u5B57\uFF09----------
  function renderLast(r) {
    var box = $('todayLog');
    if (!r) { box.style.display = 'none'; return; }
    box.textContent = '\u4ECA\u5929' + (KL[r.kind] || '\u6253\u5361') + ' ' + r.t + (r.site ? '\u3000' + r.site : r.roam ? '\u3000\u5916\u52E4' : ''); box.style.display = 'block';
  }

  // \u5F9E\u80CC\u666F\u5207\u56DE\u4F86\u6642\u518D\u8A18\u4E00\u6B21\uFF0830 \u79D2\u5167\u4E0D\u91CD\u8907\uFF09
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && me && Date.now() - lastRun > 30e3) { api('/api/me').then(function (d) { if (d.bound) { me = d; } record(); loadMy(); }); } });

  // ---------- \u4F11\u606F\u4E00\u4E0B\uFF1A2048\uFF08\u53EA\u5728\u9019\u652F\u624B\u6A5F\u8A18\u5206\uFF0C\u4E0D\u4E0A\u50B3\uFF09----------
  (function () {
    var N = 4, g, score, best = 0, over = false, cells = [];
    var COL = { 2: '#14524c', 4: '#17655d', 8: '#0f766e', 16: '#0d9488', 32: '#0891b2', 64: '#0369a1', 128: '#4f46e5', 256: '#7c3aed', 512: '#a21caf', 1024: '#be185d', 2048: '#d97706' };
    function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
    var board = $('gBoard');
    for (var i = 0; i < N * N; i++) { var c = document.createElement('div'); c.className = 't'; board.insertBefore(c, $('gOver')); cells.push(c); }
    function empty() { var e = []; for (var i = 0; i < N * N; i++) if (!g[i]) e.push(i); return e; }
    function add() { var e = empty(); if (e.length) g[e[Math.floor(Math.random() * e.length)]] = Math.random() < 0.9 ? 2 : 4; }
    function draw(popAt) {
      for (var i = 0; i < N * N; i++) {
        var v = g[i], c = cells[i]; c.textContent = v || '';
        c.style.background = v ? (COL[v] || '#f59e0b') : 'rgba(255,255,255,.06)';
        c.style.fontSize = v >= 1024 ? '18px' : v >= 128 ? '21px' : '24px';
        c.className = 't' + (popAt && popAt[i] ? ' pop' : '');
      }
      setTimeout(function () { cells.forEach(function (c) { c.className = 't'; }); }, 90);
      $('gScore').textContent = score; if (score > best) { best = score; store('ck_2048_best', best); } $('gBest').textContent = best;
      $('gOver').style.display = over ? 'flex' : 'none';
      store('ck_2048', JSON.stringify({ g: g, s: score, o: over }));
    }
    function start() { g = []; for (var i = 0; i < N * N; i++) g.push(0); score = 0; over = false; add(); add(); draw(); }
    function line(idx) { // \u4E00\u5217\u5F80\u524D\u63A8\u4E26\u5408\u4F75
      var v = idx.map(function (i) { return g[i]; }).filter(Boolean), out = [], pop = {}, moved = false;
      for (var k = 0; k < v.length; k++) { if (v[k] === v[k + 1]) { out.push(v[k] * 2); score += v[k] * 2; pop[out.length - 1] = 1; k++; if (v[k] * 2 === 2048 && !store('ck_2048_won')) { store('ck_2048_won', '1'); setTimeout(function () { alert('2048\uFF01\u592A\u5F37\u4E86 \u{1F389}'); }, 120); } } else out.push(v[k]); }
      while (out.length < N) out.push(0);
      var pops = {}; idx.forEach(function (i, j) { if (g[i] !== out[j]) moved = true; g[i] = out[j]; if (pop[j]) pops[i] = 1; });
      return { moved: moved, pops: pops };
    }
    function move(dir) { // 0 \u5DE6 1 \u53F3 2 \u4E0A 3 \u4E0B
      if (over) return; var moved = false, pops = {};
      for (var r = 0; r < N; r++) {
        var idx = []; for (var k = 0; k < N; k++) idx.push(dir < 2 ? r * N + k : k * N + r);
        if (dir === 1 || dir === 3) idx.reverse();
        var x = line(idx); moved = moved || x.moved; for (var p in x.pops) pops[p] = 1;
      }
      if (!moved) return; add();
      if (!empty().length) { over = true; for (var i = 0; i < N * N; i++) { var cc = i % N, rr = (i - cc) / N; if ((cc < N - 1 && g[i] === g[i + 1]) || (rr < N - 1 && g[i] === g[i + N])) { over = false; break; } } }
      draw(pops);
    }
    var sx = 0, sy = 0;
    board.addEventListener('touchstart', function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; }, { passive: true });
    board.addEventListener('touchmove', function (e) { e.preventDefault(); }, { passive: false });
    board.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
      move(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 0 : 1) : (dy < 0 ? 2 : 3));
    });
    document.addEventListener('keydown', function (e) {
      if (!$('gCard').open) return; var m = { ArrowLeft: 0, ArrowRight: 1, ArrowUp: 2, ArrowDown: 3 }[e.key];
      if (m !== undefined) { e.preventDefault(); move(m); }
    });
    $('gNew').onclick = start; $('gAgain').onclick = start;
    best = Number(store('ck_2048_best')) || 0;
    try { var s = JSON.parse(store('ck_2048') || 'null'); if (s && s.g && s.g.length === N * N) { g = s.g; score = s.s || 0; over = !!s.o; draw(); } else start(); } catch (e) { start(); }
  })();

  boot();
})();
<\/script>
<!-- \u66F4\u65B0\u516C\u544A\uFF1A\u5927\u6539\u52D5\u6642\u6539 NEWS \u7684 id \u548C\u6587\u5B57\uFF0C\u6BCF\u652F\u624B\u6A5F\u53EA\u51FA\u73FE\u4E00\u6B21 -->
<style>
#news{position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top));z-index:999;width:min(92vw,420px);transform:translateX(-50%);padding:12px 16px;border-radius:14px;background:rgba(17,44,41,.86);color:#fff;font-size:15px;line-height:1.5;font-weight:600;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.25);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);cursor:pointer;opacity:0;pointer-events:none}
#news small{display:block;margin-top:4px;font-size:12px;font-weight:400;opacity:.7}
#news.on{pointer-events:auto;animation:newsIn 12s ease-in-out forwards}
@keyframes newsIn{0%{opacity:0;transform:translate(-50%,-14px)}4%{opacity:1;transform:translate(-50%,0)}94%{opacity:1;transform:translate(-50%,-3px)}100%{opacity:0;transform:translate(-50%,-16px)}}
</style>
<div id="news" role="status" aria-live="polite"></div>
<script>
(function () {
  var NEWS = { id: "2026-12-02a", times: 2, lines: ["\u4ECB\u9762\u66F4\u65B0", "\u9996\u9801\u56DE\u5230\u539F\u672C\u7684\u529F\u80FD\u9801\uFF0C\u540D\u7A31\u6539\u56DE\u300C\u6D2A\u82F1\u5925\u4F34 \u00D7 \u4EBA\u6613\u7CFB\u7D71\u300D", "\u4E0A\u73ED\u4E00\u5929\u53EA\u8A18\u7B2C\u4E00\u6B21\uFF0C\u8981\u5148\u6253\u4E0B\u73ED\u624D\u80FD\u518D\u6253\u4E0A\u73ED", "\u8981\u5728\u6848\u5834\u6253\u5361\u624D\u6703\u8A18\u9304\uFF0C\u4E0D\u5728\u6848\u5834\u8ACB\u6309\u300C\u88DC\u5361\u300D", "\u60F3\u7528\u6253\u5361\u9418\uFF1A\u6309\u5DE6\u4E0A\u89D2\u300C\u6253\u5361\u9418\u300D\u5207\u63DB"] };
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var seen = (get('news_seen') || '').split('|'), cnt = seen[0] === NEWS.id ? (+seen[1] || 0) : 0;
  if (!NEWS.id || cnt >= NEWS.times) return;
  set('news_seen', NEWS.id + '|' + (cnt + 1));
  setTimeout(function () {
    var n = document.getElementById('news'); if (!n) return;
    n.innerHTML = '';
    NEWS.lines.forEach(function (t, i) { var d = document.createElement(i ? 'div' : 'b'); d.textContent = (i ? '\u2022 ' : '') + t; if (!i) d.style.cssText = 'display:block;font-size:16px;margin-bottom:4px'; else d.style.cssText = 'text-align:left;font-weight:500'; n.appendChild(d); });
    var sm = document.createElement('small'); sm.textContent = "\u9EDE\u4E00\u4E0B\u95DC\u9589"; n.appendChild(sm);
    n.style.display = ''; n.classList.add('on');
    var hide = function () { n.classList.remove('on'); n.style.display = 'none'; };
    n.onclick = hide; setTimeout(hide, 12100);
  }, 900);
})();
</script>
</body>
</html>
`;
var ADMIN_HTML = `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>\u6D2A\u82F1\u7CFB\u7D71 \u5F8C\u53F0</title>
<link rel="icon" href="/fav-64.png">
<style>
  :root { --brand:#0f766e; --bg:#f4f6f5; --text:#1c2421; --muted:#5f6b67; --line:#e2e8e6; --ok:#15803d; --warn:#b45309; --bad:#b91c1c; }
  * { box-sizing:border-box; }
  body { margin:0; font-family:-apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif; background:var(--bg); color:var(--text); }
  main { max-width:1200px; margin:0 auto; padding:16px 14px 60px; }
  h1 { font-size:21px; margin:4px 0 14px; }
  h2 { font-size:16px; margin:0 0 10px; }
  .card { background:#fff; border-radius:12px; padding:14px; box-shadow:0 1px 3px rgba(0,0,0,.06); margin-bottom:14px; }
  input, select, button, textarea { font-size:15px; padding:9px 11px; border:1px solid #cfd8d5; border-radius:8px; background:#fff; color:var(--text); font-family:inherit; }
  textarea { width:100%; min-height:110px; }
  button { cursor:pointer; white-space:nowrap; }
  button.primary { background:var(--brand); color:#fff; border-color:var(--brand); }
  button.danger { color:var(--bad); }
  button.sm { padding:5px 9px; font-size:13px; }
  .row { display:flex; flex-wrap:wrap; gap:10px; align-items:end; }
  .row label { font-size:13px; color:var(--muted); display:flex; flex-direction:column; gap:4px; }
  .tabs { display:flex; gap:6px; margin-bottom:14px; overflow-x:auto; padding-bottom:4px; }
  .tabs button { border-radius:999px; }
  .tabSep { flex:none; width:1px; align-self:stretch; margin:4px 2px; background:var(--line); }
  .tabs button.on { background:var(--text); color:#fff; border-color:var(--text); }
  table { width:100%; border-collapse:collapse; font-size:14px; }
  th, td { text-align:left; padding:8px 7px; border-bottom:1px solid var(--line); white-space:nowrap; vertical-align:middle; }
  th { color:var(--muted); font-weight:600; font-size:13px; background:#fafbfb; position:sticky; top:0; }
  .scroll { overflow:auto; max-height:70vh; }
  .tag { display:inline-block; padding:2px 8px; border-radius:999px; font-size:12px; font-weight:700; }
  .t-ok { background:#dcfce7; color:var(--ok); } .t-late, .t-far { background:#fef3c7; color:var(--warn); }
  .t-missing { background:#fee2e2; color:var(--bad); } .t-pending { background:#eef2f1; color:var(--muted); }
  .stats { display:flex; gap:22px; flex-wrap:wrap; margin:2px 0 12px; font-size:13px; color:var(--muted); }
  .stats b { font-size:20px; color:var(--text); display:block; }
  .muted { color:var(--muted); font-size:13px; line-height:1.6; }
  .msg { font-size:14px; margin-top:8px; white-space:pre-line; }
  .msg.err { color:var(--bad); } .msg.ok { color:var(--ok); }
  a { color:var(--brand); }
  .grid td { padding:2px; } .grid th { padding:6px 4px; text-align:center; }
  .grid input { width:46px; padding:5px 2px; text-align:center; font-size:13px; border-color:#e2e8e6; }
  .grid input.chg { background:#fef9c3; border-color:#eab308; }
  .grid .we { background:#fdf2f2; }
  .grid td.name { position:sticky; left:0; background:#fff; font-weight:600; padding:4px 8px; z-index:1; }
  .sec { display:none; }
  @media print { body > main > *:not(#qrBox) { display:none !important; } #qrBox { position:static !important; padding-top:40px !important; } .noprint { display:none !important; } #qrImg { max-width:360px !important; } }
  code { background:#eef2f1; padding:1px 6px; border-radius:5px; }

  /* \u6DF1\u8272\u6A21\u5F0F\uFF08\u50CF Google \u7684\u6DF1\u8272\u4E3B\u984C\uFF09\uFF1A19:00\u201306:00 \u6216\u7CFB\u7D71\u8A2D\u5B9A\u6DF1\u8272\u6642\u81EA\u52D5\u5207\u63DB\uFF1B\u53F3\u4E0B\u89D2\u53EF\u5207\u300C\u81EA\u52D5\uFF0F\u6DF1\u8272\uFF0F\u6DFA\u8272\u300D */
  html.dark { color-scheme:dark; --bg:#121614; --text:#e3e8e6; --muted:#9aa7a3; --line:#2c3633; --brand:#2bb3a3; --ok:#4ade80; --warn:#fbbf24; --bad:#f87171; }
  html.dark body { background:var(--bg); color:var(--text); }
  html.dark .card { background:#1d2321; box-shadow:none; }
  html.dark input, html.dark select, html.dark button, html.dark textarea { background:#232a28; color:var(--text); border-color:#38443f; }
  html.dark button.primary { background:#0f766e; border-color:#0f766e; color:#fff; }
  html.dark .tabs button.on { background:var(--text); color:#121614; border-color:var(--text); }
  html.dark th { color:var(--muted); } html.dark th, html.dark td { border-color:#2c3633; }
  html.dark tr:hover td { background:#202725; }
  html.dark .t-ok { background:#143322 !important; color:#86efac !important; } html.dark .t-late { background:#3a2f12 !important; color:#fcd34d !important; }
  html.dark .t-missing { background:#3b1717 !important; color:#fca5a5 !important; } html.dark .t-far { background:#3a2f12 !important; color:#fcd34d !important; } html.dark .t-pending, html.dark .t-leave { background:#262d2b !important; color:#c9d3d0 !important; }
  html.dark [style*="background:#fff7e6"], html.dark [style*="background:#fffbeb"], html.dark [style*="background:#fef9c3"], html.dark [style*="background:#fef3c7"] { background:#33290f !important; color:var(--text) !important; }
  html.dark [style*="background:#ecfdf5"], html.dark [style*="background:#f0fdf4"], html.dark [style*="background:#dcfce7"], html.dark [style*="background:#eef2f1"], html.dark [style*="background:#f3f5f4"] { background:#1f2a27 !important; color:var(--text) !important; }
  html.dark [style*="background:#fef2f2"], html.dark [style*="background:#fee2e2"], html.dark [style*="background:#fdf2f2"] { background:#3b1717 !important; color:#fecaca !important; }
  html.dark [style*="background:#fff"], html.dark [style*="background:#fafbfb"] { background:#1d2321 !important; }
  html.dark a { color:#7dd3c8; }
  html.dark #themeBtn { background:#232a28; color:var(--text); border-color:#38443f; }
  #themeBtn { position:fixed; right:12px; bottom:calc(12px + env(safe-area-inset-bottom)); z-index:50; width:auto; font-size:13px; padding:7px 11px; border-radius:999px; border:1px solid #cfd8d5; background:#fff; color:#1c2421; box-shadow:0 1px 4px rgba(0,0,0,.12); opacity:.85; }
</style>
<script>(function () {
  var MODES = ['auto', 'dark', 'light'], NAME = { auto: '\u{1F313} \u81EA\u52D5', dark: '\u{1F319} \u6DF1\u8272', light: '\u2600\uFE0F \u6DFA\u8272' };
  function pref() { try { return localStorage.getItem('theme') || 'auto'; } catch (e) { return 'auto'; } }
  function apply() {
    var p = pref(), h = new Date().getHours(), sys = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches;
    var d = p === 'dark' || (p === 'auto' && (sys || h >= 19 || h < 6));
    document.documentElement.classList.toggle('dark', d);
    var b = document.getElementById('themeBtn'); if (b) b.textContent = NAME[p];
  }
  apply(); setInterval(apply, 60000);
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.createElement('button'); b.id = 'themeBtn'; b.type = 'button'; b.title = '\u81EA\u52D5\uFF1A\u665A\u4E0A 7 \u9EDE\u5230\u65E9\u4E0A 6 \u9EDE\u3001\u6216\u624B\u6A5F\u8A2D\u5B9A\u6DF1\u8272\u6642\u8B8A\u6697';
    b.onclick = function () { var p = MODES[(MODES.indexOf(pref()) + 1) % 3]; try { localStorage.setItem('theme', p); } catch (e) {} apply(); };
    document.body.appendChild(b); apply();
  });
})();<\/script>

</head>
<body>
<main>
  <h1><img src="/icon-180.png" alt="" style="width:34px;height:34px;vertical-align:-8px;margin-right:8px">\u6D2A\u82F1\u7CFB\u7D71 \u5F8C\u53F0</h1>

  <div class="card" id="login">
    <div class="row">
      <label>\u7BA1\u7406\u5BC6\u78BC<input id="key" type="password" autocomplete="current-password"></label>
      <button class="primary" id="loginBtn">\u767B\u5165</button>
    </div>
    <div class="msg err" id="loginMsg"></div>
  </div>

  <div id="qrBox" style="display:none;position:fixed;inset:0;background:#fff;z-index:50;overflow:auto;text-align:center;padding:24px 16px">
    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:28px">
      <div style="flex:1;min-width:260px;max-width:400px">
        <div style="font-size:30px;font-weight:800;margin:8px 0 4px">iPhone</div>
        <div id="qrImg" style="margin:14px auto"></div>
        <div id="qrUrl" class="muted" style="font-size:13px;word-break:break-all"></div>
      </div>
      <div id="apkCol" style="flex:1;min-width:260px;max-width:400px;display:none">
        <div style="font-size:30px;font-weight:800;margin:8px 0 4px">\u5B89\u5353</div>
        <div id="qrApk" style="margin:14px auto"></div>
        <div id="apkUrl" class="muted" style="font-size:13px;word-break:break-all"></div>
      </div>
    </div>
    <p class="muted" style="max-width:640px;margin:12px auto 0;font-size:15px">\u7B2C\u4E00\u6B21\u6253\u958B\uFF1A\u540C\u610F\u5B9A\u4F4D \u2192 \u8F38\u5165\u81EA\u5DF1\u7684\u59D3\u540D\u3002iPhone \u8ACB\u7528 Safari \u958B\uFF0C\u5148\u300C\u52A0\u5165\u4E3B\u756B\u9762\u300D\u518D\u5F9E\u684C\u9762\u5716\u793A\u6253\u958B\u3002<br>
      <span id="apkHint" style="display:none">\u5B89\u5353\u5B89\u88DD\u6642\u5982\u679C\u51FA\u73FE\u300C\u7981\u6B62\u5B89\u88DD\u4E0D\u660E\u4F86\u6E90\u300D\uFF0C\u8ACB\u6309\u300C\u8A2D\u5B9A \u2192 \u5141\u8A31\u9019\u500B\u4F86\u6E90\u300D\u518D\u5B89\u88DD\u3002</span></p>
    <div class="row noprint" style="justify-content:center;margin-top:16px">
      <select id="qrSite"></select><button class="primary" id="qrJoin">\u958B\u555F\u6848\u5834\u5206\u4EAB\u9801</button>
      <button class="primary" id="qrPrint">\u5217\u5370</button>
      <button id="qrDl">\u4E0B\u8F09\u5716\u7247</button>
      <button id="qrCopy">\u8907\u88FD\u7DB2\u5740</button>
      <button id="qrClose">\u95DC\u9589</button>
    </div>
    <p class="muted noprint">\u9019\u500B QR Code \u53EA\u5728\u5F8C\u53F0\u986F\u793A\uFF0C\u54E1\u5DE5\u9801\u9762\u770B\u4E0D\u5230\u3002</p>
  </div>

  <div id="app" style="display:none">
    <div class="tabs" id="tabs">
      <button data-t="today">\u4ECA\u65E5\u7570\u5E38</button>
      <button data-t="ping">\u4ECA\u65E5\u51FA\u52E4</button>
      <button data-t="msg">\u8A0A\u606F\uFF0F\u54E1\u5DE5\u53CD\u6620 <span id="msgBadge" class="tag t-missing" style="display:none"></span></button>
      <button data-t="req">\u7533\u8ACB\u6838\u51C6 <span id="reqBadge" class="tag t-missing" style="display:none"></span></button>
      <button data-t="report" class="on">\u54E1\u5DE5\u51FA\u73FE\u6642\u5730</button>
      <button data-t="app">App \u4EBA\u54E1\u5B9A\u4F4D</button>
      <span class="tabSep"></span>
      <button data-t="sched">\u73ED\u8868</button>
      <button data-t="shift">\u73ED\u5225</button>
      <button data-t="site">\u5DE5\u5730</button>
      <span class="tabSep"></span>
      <button data-t="emp">\u54E1\u5DE5</button>
      <button data-t="pf">\u4EBA\u54E1\u8CC7\u6599</button>
      <button data-t="staff">\u4EBA\u4E8B\u540D\u518A</button>
      <button data-t="hr">\u4EBA\u4E8B\u5EFA\u6A94</button>
      <button data-t="ins">\u52A0\u9000\u4FDD\u7D00\u9304</button>
      <span class="tabSep"></span>
      <button data-t="att">\u51FA\u52E4\u6708\u7D50</button>
      <button data-t="pay">\u85AA\u8CC7\u7D1A\u8DDD</button>
      <button data-t="paycalc">\u7D50\u7B97\u7CFB\u7D71</button>
      <button data-t="lab">\u52DE\u6AA2\u8CC7\u6599</button>
      <span class="tabSep"></span>
      <button data-t="audit">\u64CD\u4F5C\u7D00\u9304</button>
      <button id="qrBtn" style="margin-left:auto;background:#0f766e;color:#fff;border-color:#0f766e">\u25A6 \u6253\u5361 QR Code</button>
    </div>

    <!-- \u4ECA\u65E5\u7570\u5E38 -->
    <section class="sec" id="s-today">
      <div class="card">
        <div class="row"><label>\u65E5\u671F<input type="date" id="tDate"></label><button class="primary" id="tLoad">\u91CD\u65B0\u6574\u7406</button><span class="muted" id="tMsg"></span></div>
        <div class="stats" id="tStats" style="margin-top:10px"></div>
      </div>
      <div class="card" id="tPendWrap" style="display:none"><h2 style="margin-top:0">\u5F85\u6838\u51C6\u7533\u8ACB <span id="tPendN"></span></h2><div class="scroll"><table><tbody id="tPend"></tbody></table></div></div>
      <div class="card"><h2 style="margin-top:0">\u9700\u8981\u8655\u7406\u7684\u51FA\u52E4</h2>
        <p class="muted" style="margin:0 0 8px">\u53EA\u5217\u51FA\u7570\u5E38\uFF1B\u6B63\u5E38\u5230\u73ED\u7684\u4E0D\u6703\u51FA\u73FE\u5728\u9019\u88E1\u3002\u5305\u542B\u6628\u5929\u8DE8\u591C\u7684\u73ED\u3002</p>
        <div class="scroll"><table><thead><tr><th>\u72C0\u6CC1</th><th>\u65E5\u671F</th><th>\u59D3\u540D</th><th>\u73ED\u5225</th><th>\u6848\u5834</th></tr></thead><tbody id="tRows"></tbody></table></div></div>
      <div class="card"><div class="row"><h2 style="margin:0 auto 0 0">\u4ECA\u65E5\u6253\u5361\u4EBA <span id="tPunN" class="muted"></span></h2><input id="tPunQ" placeholder="\u641C\u5C0B\u59D3\u540D\u3001\u90E8\u9580\u3001\u6848\u5834"></div>
        <p class="muted" style="margin:6px 0 8px">\u6253\u5361\u7CFB\u7D71\u7576\u5929\u6709\u6309\u4E0A\u73ED\uFF0F\u4E0B\u73ED\uFF08\u81EA\u52D5\u5B9A\u4F4D\u4E0D\u7B97\uFF09\u7684\u4EBA\uFF0C\u52A0\u4E0A\u4EBA\u6613\uFF08NUEIP\uFF09\u7576\u5929\u6709\u6253\u5361\u7684\u4EBA\uFF08\u6BCF\u5929\u81EA\u52D5\u532F\u5165\uFF09\uFF0C\u4E0D\u8AD6\u6709\u6C92\u6709\u6392\u73ED\uFF1B\u4F9D\u4E0A\u73ED\u6642\u9593\u6392\u5E8F\u3002</p>
        <div class="scroll"><table><thead><tr><th>\u4E0A\u73ED</th><th>\u4E0A\u73ED\u5730\u9EDE</th><th>\u4E0B\u73ED</th><th>\u4E0B\u73ED\u5730\u9EDE</th><th>\u4EBA\u6613\u4E0A\u73ED</th><th>\u4EBA\u6613\u4E0B\u73ED</th><th>\u6BD4\u5C0D</th><th>\u59D3\u540D</th><th>\u54E1\u7DE8</th><th>\u8077\u7A31</th><th>\u90E8\u9580</th></tr></thead><tbody id="tPun"></tbody></table></div></div>
      <div class="card"><h2 style="margin-top:0">\u4ECA\u65E5\u5831\u73ED <span id="tRepN" class="muted"></span></h2>
        <p class="muted" style="margin:0 0 8px">\u4E3B\u7BA1\u30FB\u7763\u5C0E\u30FB\u5E79\u90E8\u30FB\u5167\u52E4\u7559\u4E0B\u7684\u5831\u73ED\u7D00\u9304\uFF08\u5730\u9EDE\u3001\u539F\u56E0\u81EA\u5DF1\u586B\uFF0C\u53EF\u4E0D\u586B\uFF09\u3002\u4E0D\u505A\u5408\u683C\u5224\u5B9A\uFF0C\u53EA\u8A18\u6309\u4E0B\u6642\u7684\u771F\u5BE6 GPS \u5B9A\u4F4D\uFF08\u5C0D\u5230\u7684\u6848\u5834\u3001\u5730\u5740\u3001\u8AA4\u5DEE\uFF09\uFF0C\u771F\u5047\u7531\u5F8C\u53F0\u62FF\u5EA7\u6A19\u6838\u5C0D\uFF1B\u6709\u5730\u5716\u9023\u7D50\u3002</p>
        <div class="scroll"><table><thead><tr><th>\u6642\u9593</th><th>\u59D3\u540D</th><th>\u8077\u7A31</th><th>\u985E\u578B</th><th>\u5730\u9EDE</th><th>\u539F\u56E0\u8AAA\u660E</th><th>\u4F4D\u7F6E\uFF08\u5BE6\u969B\uFF09</th><th>\u5B9A\u4F4D</th><th>\u63A1\u8A08</th></tr></thead><tbody id="tRep"></tbody></table></div></div>
      <div class="card"><div class="row"><h2 style="margin:0 auto 0 0">\u53EF\u5831\u73ED\u540D\u55AE\uFF08\u4E3B\u7BA1\u30FB\u5E79\u90E8\u30FB\u5167\u52E4\uFF09 <span id="supN" class="muted"></span></h2>
        <input id="supAdd" placeholder="\u8F38\u5165\u59D3\u540D\u52A0\u5165"><button id="supAddBtn">\u52A0\u5165</button><button id="supLoad">\u91CD\u65B0\u6574\u7406</button></div>
        <p class="muted" style="margin:6px 0 8px">\u5148\u4F9D\u73FE\u6709\u8CC7\u6599\u81EA\u52D5\u6293\uFF1A\u8077\u7A31\uFF08\u7D93\u7406\u3001\u5354\u7406\u3001\u8944\u7406\u3001\u7763\u5C0E\u3001\u526F\u7406\u3001\u4E3B\u4EFB\u3001\u5E79\u90E8\u3001\u6A5F\u52D5\u2026\uFF09\u3001NUEIP \u90E8\u9580\u4E3B\u7BA1\u3001\u5E79\u90E8\uFF0F\u5167\u52E4\uFF0F\u5F8C\u52E4\uFF0F\u7E3D\u7BA1\u7406\u8655\u7B49\u90E8\u9580\u3001\u8003\u52E4\u67E5\u6838\u5E33\u865F\u3002\u6293\u4E0D\u5230\u7684\u53EF\u5728\u9019\u88E1\u52A0\u5165\uFF0C\u4E0D\u8A72\u6709\u7684\u53EF\u6392\u9664\u3002</p>
        <div class="scroll"><table><thead><tr><th>\u59D3\u540D</th><th>\u54E1\u7DE8</th><th>\u8077\u7A31</th><th>\u90E8\u9580</th><th>\u4F9D\u64DA</th><th>\u624B\u6A5F\u7D81\u5B9A</th><th></th></tr></thead><tbody id="supRows"></tbody></table></div>
        <p class="muted" id="supOff"></p></div>
      <div class="card"><div class="row"><h2 style="margin:0 auto 0 0">\u65B0\u589E\u5E33\u865F\u5C0D\u9F4A</h2><select id="naDays"><option value="1">\u4ECA\u5929</option><option value="7" selected>\u8FD1 7 \u5929</option><option value="31">\u8FD1 31 \u5929</option></select></div>
        <p class="muted" style="margin:6px 0 8px">\u6BCF\u5929\u65E9\u4E0A 6 \u9EDE\u7CFB\u7D71\u81EA\u52D5\u5C0D\u9F4A\u4E00\u6B21\uFF08\u540D\u518A\u59D3\u540D\u552F\u4E00\u7684\u81EA\u52D5\u5E36\u5165\u54E1\u7DE8\uFF09\u3002\u300C\u672A\u5C0D\u4E0A\u300D\u7684\u8ACB\u5230\u300C\u54E1\u5DE5\u300D\u586B\u54E1\u7DE8\uFF1B\u300C\u4EBA\u6613\u65B0\u9032\u672A\u7D81\u5B9A\u300D\u662F\u4EBA\u6613\u6709\u65B0\u4EBA\u3001\u4F46\u9084\u6C92\u5728\u624B\u6A5F\u7D81\u5B9A\u6253\u5361\u7684\u4EBA\u3002</p>
        <div class="scroll"><table><thead><tr><th>\u7D81\u5B9A\uFF0F\u5EFA\u7ACB\u6642\u9593</th><th>\u59D3\u540D</th><th>\u54E1\u7DE8</th><th>\u90E8\u9580</th><th>\u8077\u7A31</th><th>\u5C0D\u9F4A\u7D50\u679C</th></tr></thead><tbody id="naRows"></tbody></table></div>
        <h3 style="margin:14px 0 6px;font-size:15px">\u4EBA\u6613\u65B0\u9032\u672A\u7D81\u5B9A\uFF08\u5230\u8077 45 \u5929\u5167\uFF09<span class="muted" id="naHireN"></span></h3>
        <div class="scroll"><table><thead><tr><th>\u5230\u8077\u65E5</th><th>\u59D3\u540D</th><th>\u54E1\u7DE8</th><th>\u90E8\u9580</th><th>\u8077\u7A31</th></tr></thead><tbody id="naHires"></tbody></table></div>
        <h3 style="margin:14px 0 6px;font-size:15px">\u4EBA\u6613\u6709\u6253\u5361\u3001\u9084\u6C92\u7528\u6253\u5361\u7CFB\u7D71\uFF08\u8FD1 7 \u5929\uFF09<span class="muted" id="naNuN"></span></h3>
        <p class="muted" style="margin:0 0 6px">\u9019\u4E9B\u4EBA\u8FD1 7 \u5929\u9084\u5728\u4EBA\u6613\u6253\u5361\uFF0C\u4F46\u9084\u6C92\u5728\u624B\u6A5F\u7D81\u5B9A\u672C\u7CFB\u7D71\uFF0C\u8ACB\u901A\u77E5\u8F49\u7528\u3002\u8CC7\u6599\u4F86\u81EA\u6BCF\u65E5\u4EBA\u6613\u532F\u5165\u3002</p>
        <div class="scroll"><table><thead><tr><th>\u59D3\u540D</th><th>\u54E1\u7DE8</th><th>\u90E8\u9580</th><th>\u8077\u7A31</th><th>\u4EBA\u6613\u6253\u5361\u5929\u6578</th><th>\u6700\u5F8C\u4E00\u6B21</th></tr></thead><tbody id="naNu"></tbody></table></div></div>
      <div class="card" id="tTodo" style="display:none"><h2 style="margin-top:0">\u8CC7\u6599\u5F85\u88DC</h2><div id="tTodoBody" class="muted"></div></div>
    </section>

    <!-- \u7533\u8ACB\u6838\u51C6 -->
    <!-- \u54E1\u5DE5\u53CD\u6620 -->
    <section class="sec" id="s-msg">
      <div class="card"><div class="row"><button class="primary" id="mLoad">\u91CD\u65B0\u6574\u7406</button><span class="muted" id="mMsg"></span></div>
        <p class="muted" style="margin:8px 0 0">\u54E1\u5DE5\u5F9E App\u300C\u6709\u554F\u984C\u53CD\u6620\u300D\u9001\u51FA\u7684\u5167\u5BB9\uFF08\u540C\u6642\u901A\u77E5\u9673\u8ED2\u670B\u8207\u76F4\u5C6C\u4E3B\u7BA1\uFF09\u3002\u6309\u300C\u56DE\u8986\u300D\u5F8C\uFF0C\u56DE\u8986\u6703\u986F\u793A\u5728\u54E1\u5DE5 App \u9996\u9801\u7684\u901A\u77E5\u3002\u8FD1 60 \u5929\uFF0C\u672A\u56DE\u8986\u6392\u524D\u9762\u3002</p></div>
      <div class="card"><h2>\u767C\u8A0A\u606F</h2>
        <p class="muted" style="margin:0 0 8px">\u53EF\u9078\u4EFB\u4F55\u4EBA\uFF0C\u8A0A\u606F\u6703\u986F\u793A\u5728\u5C0D\u65B9 App \u9996\u9801\u7684\u300C\u901A\u77E5\u300D\uFF08\u672A\u8B80\u9192\u76EE\u6A19\u793A\uFF09\u3002</p>
        <div class="row"><input id="sdName" list="sdList" placeholder="\u8F38\u5165\u59D3\u540D\u6216\u54E1\u7DE8" style="min-width:180px"><datalist id="sdList"></datalist><button id="sdAdd">\u52A0\u5165</button>
          <select id="sdSite"><option value="">\uFF0B\u6574\u500B\u6848\u5834\u2026</option></select><button id="sdMgmt">\uFF0B\u7BA1\u7406\u8655</button><button id="sdAll">\uFF0B\u5168\u90E8\u5728\u8077</button><button id="sdClear">\u6E05\u9664</button></div>
        <div id="sdTo" style="margin:8px 0;line-height:2"></div>
        <input id="sdTitle" placeholder="\u6A19\u984C\uFF08\u53EF\u7A7A\u767D\uFF0C\u9810\u8A2D\u300C\u7BA1\u7406\u8655\u8A0A\u606F\u300D\uFF09" style="width:100%;margin-bottom:6px">
        <textarea id="sdBody" placeholder="\u8A0A\u606F\u5167\u5BB9"></textarea>
        <div class="row" style="margin-top:6px"><button class="primary" id="sdSend">\u9001\u51FA</button><span class="muted" id="sdMsg"></span></div></div>
      <div class="card"><div class="scroll"><table><thead><tr><th>\u6642\u9593</th><th>\u59D3\u540D</th><th>\u6848\u5834</th><th>\u5167\u5BB9</th><th>\u9001\u7D66</th><th>\u56DE\u8986</th><th></th></tr></thead><tbody id="mRows"></tbody></table></div></div>
    </section>

    <section class="sec" id="s-req">
      <div class="card">
        <div class="row"><select id="qStatus"><option value="pending">\u5F85\u6838\u51C6</option><option value="approved">\u5DF2\u6838\u51C6</option><option value="rejected">\u5DF2\u9000\u56DE</option><option value="all">\u5168\u90E8</option></select>
          <button class="primary" id="qLoad">\u67E5\u8A62</button><button id="qCsv">\u532F\u51FA\uFF08\u7D66\u4EBA\u8CC7\u767B\u9304 NUEIP\uFF09</button><span class="muted" id="qMsg"></span></div>
        <p class="muted" style="margin:8px 0 0">\u54E1\u5DE5\u5F9E\u624B\u6A5F\u9001\u51FA\u88DC\u5361\u3001\u8ACB\u5047\uFF0C\u9810\u8A2D\u7531\u4ED6\u5728 NUEIP \u7684\u90E8\u9580\u4E3B\u7BA1\u6838\u51C6\uFF1B\u7BA1\u7406\u54E1\u53EF\u4EE5\u4EE3\u70BA\u6838\u51C6\u3002\u6838\u51C6\u7684\u88DC\u5361\u6703\u76F4\u63A5\u7B97\u9032\u51FA\u52E4\u5831\u8868\u3002</p>
      </div>
      <div class="card"><div class="scroll"><table><thead><tr><th>\u7533\u8ACB\u6642\u9593</th><th>\u59D3\u540D</th><th>\u985E\u578B</th><th>\u5167\u5BB9</th><th>\u539F\u56E0</th><th>\u9001\u51FA\u4F4D\u7F6E</th><th>\u72C0\u614B</th><th></th></tr></thead><tbody id="qRows"></tbody></table></div></div>
    </section>

    <!-- \u64CD\u4F5C\u7D00\u9304 -->
    <section class="sec" id="s-staff">
      <div class="card"><div class="row"><input id="stQ" placeholder="\u641C\u5C0B\u59D3\u540D\u3001\u54E1\u7DE8\u3001\u6848\u5834\u3001\u8077\u7A31" style="min-width:220px"><button class="primary" id="stLoad">\u91CD\u65B0\u6574\u7406</button>
        <button id="stMerge">\u540D\u518A\u5C0D\u61C9\u54E1\u5DE5</button><button id="stCsv" title="\u540D\u518A\u5168\u90E8\u6B04\u4F4D\uFF0B\u5E33\u865F\u3001\u7D81\u5B9A\u3001\u8FFD\u8E64\u3001\u6392\u73ED\u3001\u6700\u8FD1\u5B9A\u4F4D">\u532F\u51FA\u5B8C\u6574\u6E05\u518A\uFF08Excel\uFF09</button><span class="muted" id="stMsg"></span></div>
        <p class="muted" style="margin:8px 0 0">\u6BCF\u5929\u65E9\u4E0A\u5F9E NUEIP \u8907\u88FD\u4E00\u4EFD\uFF08\u54E1\u7DE8\u3001\u59D3\u540D\u3001\u90E8\u9580\u3001\u8077\u7A31\u3001\u5230\u8077\u65E5\uFF09\uFF0C\u53EA\u8B80\u4E0D\u6539 NUEIP\u3002\u54E1\u5DE5\u6253\u958B\u6253\u5361\u53EA\u8981\u8F38\u5165\u59D3\u540D\uFF1B\u540D\u518A\u88E1\u540C\u540D\u53EA\u6709\u4E00\u4F4D\u5C31\u81EA\u52D5\u5E36\u5165\u54E1\u7DE8\uFF0C\u5C0D\u4E0D\u5230\u7684\u6703\u5217\u5728\u4E0B\u9762\u300C\u5F85\u88DC\u54E1\u7DE8\u300D\u3002</p>
        <div class="stats" id="stStats" style="margin-top:10px"></div></div>
      <div class="card" id="stUnWrap" style="display:none;border-color:#f59e0b"><h2 style="margin-top:0">\u5F85\u8655\u7406\u54E1\u7DE8\uFF08\u6C92\u6709\u54E1\u7DE8\u3001\u5C0D\u4E0D\u5230\u540D\u518A\u3001\u6216\u54E1\u7DE8\u91CD\u8907\uFF09</h2>
        <p class="muted" style="margin:0 0 8px">\u8ACB\u5230\u4EBA\u6613\u65B0\u589E\u6216\u78BA\u8A8D\u6B64\u4EBA\u7684\u54E1\u5DE5\u7DE8\u865F\uFF0C\u518D\u5230\u300C\u54E1\u5DE5\u300D\u5206\u9801\u586B\u4E0A\u54E1\u7DE8\uFF0C\u7CFB\u7D71\u5C31\u6703\u81EA\u52D5\u5C0D\u4E0A\u3002</p>
        <div class="scroll"><table><thead><tr><th>\u59D3\u540D</th><th>\u76EE\u524D\u54E1\u7DE8</th><th>\u7D81\u5B9A\u65E5</th></tr></thead><tbody id="stUnmatched"></tbody></table></div></div>
      <div class="card" id="stHrWrap" style="display:none;border-color:#0f766e"><h2 style="margin-top:0">\u5DF2\u5EFA\u6A94\u3001\u4EBA\u6613\u5C1A\u7121\uFF08\u8ACB\u5230\u4EBA\u6613\u65B0\u589E\uFF09</h2><div class="row" style="margin:0 0 8px"><button id="stToNueip" class="primary">\u532F\u51FA\u4EBA\u6613\u65B0\u589E\u54E1\u5DE5\u6A94\uFF08Excel\uFF09</button><span class="muted" id="stToMsg"></span></div>
        <p class="muted" style="margin:0 0 8px">\u4EBA\u4E8B\u5EFA\u6A94\u88E1\u6709\u3001\u4F46\u4EBA\u6613\u540D\u518A\u9084\u6C92\u6709\u7684\u4EBA\uFF0C\u591A\u534A\u662F\u65B0\u9032\u4EBA\u54E1\u3002\u5230\u4EBA\u6613\u65B0\u589E\u5F8C\uFF0C\u9694\u5929\u65E9\u4E0A\u540C\u6B65\u5C31\u6703\u81EA\u52D5\u5C0D\u4E0A\u3002</p>
        <div class="scroll"><table><thead><tr><th>\u59D3\u540D</th><th>\u6D3E\u99D0\u793E\u5340</th><th>\u8077\u4F4D</th><th>\u5230\u8077\u65E5</th><th>\u5EFA\u6A94\u72C0\u614B</th><th>\u5EFA\u6A94\u65E5</th></tr></thead><tbody id="stHrOnly"></tbody></table></div></div>
      <div class="card"><div class="scroll"><table><thead><tr><th>\u54E1\u7DE8</th><th>\u59D3\u540D</th><th>\u90E8\u9580\uFF0F\u6848\u5834</th><th>\u8077\u7A31</th><th>\u5230\u8077\u65E5</th><th>\u6253\u5361\u7D81\u5B9A</th><th>\u4EBA\u4E8B\u5EFA\u6A94</th></tr></thead><tbody id="stRows"></tbody></table></div></div>
    </section>

    <section class="sec" id="s-hr">
      <div class="card"><div class="row"><b style="margin-right:auto">\u4EBA\u4E8B\u6383\u63CF\u5EFA\u6A94</b><a id="hrOpen" target="_blank" rel="noopener">\u53E6\u958B\u8996\u7A97 \u2197</a></div>
        <p class="muted" style="margin:6px 0 0">\u62CD\u8EAB\u5206\u8B49\u3001\u5230\u8077\u55AE\u5EFA\u6A94\u3002\u7528\u4EBA\u4E8B\u5EFA\u6A94\u7684\u901A\u884C\u78BC\u767B\u5165\u3002\u5EFA\u597D\u7684\u4EBA\u6703\u5728\u300C\u4EBA\u4E8B\u540D\u518A\u300D\u986F\u793A\u5EFA\u6A94\u72C0\u614B\uFF1B\u4EBA\u6613\u9084\u6C92\u6709\u7684\u65B0\u4EBA\uFF0C\u6703\u5217\u5728\u540D\u518A\u9801\u300C\u5DF2\u5EFA\u6A94\u3001\u4EBA\u6613\u5C1A\u7121\u300D\u63D0\u9192\u4F60\u53BB\u4EBA\u6613\u65B0\u589E\u3002</p></div>
      <iframe id="hrFrame" style="width:100%;height:78vh;border:0;border-radius:12px;background:#fff" allow="camera; clipboard-write" referrerpolicy="no-referrer"></iframe>
    </section>

    <section class="sec" id="s-pf">
      <div class="card"><div class="row"><button class="primary" id="pfLoad">\u91CD\u65B0\u6574\u7406</button><label><input type="checkbox" id="pfOnlyMiss"> \u53EA\u770B\u9084\u6C92\u586B</label><label><input type="checkbox" id="pfOnlyDiff"> \u53EA\u770B\u8207\u7CFB\u7D71\u4E0D\u7B26</label><input id="pfQ" placeholder="\u641C\u5C0B\u59D3\u540D\u3001\u90E8\u9580\u3001\u6848\u5834"><button id="pfCsv">\u532F\u51FA Excel\uFF08CSV\uFF09</button><button id="pfZip">\u5168\u90E8\u8CC7\u6599\u8868 PDF\uFF08ZIP\uFF09</button><button id="pfUp" class="primary">\u4E0A\u50B3\u5230 Google \u96F2\u7AEF\u786C\u789F</button><button id="pfGset">\u96F2\u7AEF\u8A2D\u5B9A</button><span class="muted" id="pfMsg"></span></div>
        <p class="muted" style="margin:8px 0 0">\u5DF2\u7D93\u7559\u6A94\u7684\u4EBA\u4E0D\u7528\u518D\u586B\uFF1B\u9084\u6C92\u7559\u6A94\u7684\u4EBA\uFF08\u542B\u820A\u5E33\u865F\u3001\u7BA1\u7406\u54E1\u672C\u4EBA\uFF09\u4E00\u6253\u958B\u5C31\u8981\u5148\u586B\u5B8C\u6574\uFF0C\u6C92\u586B\u5B8C\u4E0D\u80FD\u6253\u5361\u3001\u88DC\u5361\u3001\u8ACB\u5047\u3001\u5916\u51FA\u3001\u5831\u73ED\u3002\u6BCF\u6B21\u586B\u5BEB\u90FD\u7559\u5E95\u3002\u300C\u8207\u7CFB\u7D71\u8CC7\u6599\u6BD4\u5C0D\u300D\u81EA\u52D5\u5C0D\u7167\u4EBA\u4E8B\u540D\u518A\uFF08NUEIP\uFF09\u3001\u85AA\u8CC7\u7D50\u69CB\uFF0F\u85AA\u8CC7\u6A94\u3001\u4ECA\u5E74\u6838\u51C6\u7684\u7279\u4F11\uFF1B\u7279\u4F11\u61C9\u6709\u5929\u6578\u4F9D\u52DE\u57FA\u6CD5\u9031\u5E74\u5236\u3001\u4EE5\u4ECA\u5929\u7684\u5E74\u8CC7\u4F30\u7B97\u3002\u9084\u6C92\u7528\u5B8C\u6574\u8EAB\u5206\u8B49\u5B57\u865F\u9A57\u8B49\u904E\u7684\u4EBA\u6703\u4E00\u4F75\u88DC\u586B\uFF08\u53EA\u5B58\u96DC\u6E4A\uFF0C\u4E0D\u5B58\u865F\u78BC\uFF09\uFF1B\u9A57\u8B49\u904E\u4E4B\u5F8C\u6253\u5361\u4E0D\u7528\u518D\u8F38\u5165\u3002</p></div>
      <div class="card">
        <div class="row"><h2 style="margin:0 auto 0 0">\u7279\u4F11\u5E74\u5EA6\u7D50\u7B97\uFF08\u905E\u5EF6\uFF0F\u6298\u767C\u4EE3\u91D1\uFF09 <span id="alN" class="muted"></span></h2><button id="alXlsx">\u7D50\u7B97\u7D00\u9304\u532F\u51FA Excel</button></div>
        <p class="muted" style="margin:6px 0 8px">\u4F9D\u52DE\u57FA\u6CD5\xA738 \u9031\u5E74\u5236\uFF08\u6EFF\u534A\u5E74 3 \u5929\u3001\u6EFF 1 \u5E74 7 \u5929\u30012 \u5E74 10 \u5929\u30013 \u5E74 14 \u5929\u30015 \u5E74 15 \u5929\u300110 \u5E74\u8D77\u6BCF\u5E74\u52A0 1 \u5929\uFF0C\u6700\u591A 30 \u5929\uFF09\u3002\u7279\u4F11\u5E74\u5EA6\u7D50\u675F\u9084\u6C92\u4F11\u5B8C\u7684\u6703\u5217\u5728\u9019\u88E1\uFF1A\u300C\u905E\u5EF6\u300D\u4F75\u5165\u4E0B\u4E00\u5E74\u5EA6\uFF1B\u905E\u5EF6\u904E\u7684\u5E74\u5EA6\u518D\u6C92\u4F11\u5B8C\u53EA\u80FD\u300C\u6298\u767C\u4EE3\u91D1\u300D\u3002\u7D50\u7B97\u5F8C\u6C38\u4E45\u7559\u5B58\uFF0C\u4E0D\u80FD\u522A\u9664\u3002</p>
        <div class="scroll"><table><thead><tr><th>\u59D3\u540D</th><th>\u54E1\u7DE8</th><th>\u5230\u8077\u65E5</th><th>\u7279\u4F11\u5E74\u5EA6</th><th>\u61C9\u6709</th><th>\u5DF2\u4F11</th><th>\u672A\u4F11</th><th>\u8655\u7406</th></tr></thead><tbody id="alDue"></tbody></table></div>
        <details style="margin-top:10px"><summary>\u7D50\u7B97\u7D00\u9304 <span id="alDoneN" class="muted"></span></summary>
          <div class="scroll"><table><thead><tr><th>\u7D50\u7B97\u6642\u9593</th><th>\u59D3\u540D</th><th>\u54E1\u7DE8</th><th>\u7279\u4F11\u5E74\u5EA6</th><th>\u61C9\u6709</th><th>\u5DF2\u4F11</th><th>\u672A\u4F11</th><th>\u8655\u7406</th><th>\u5929\u6578</th><th>\u905E\u5EF6\u5230</th><th>\u5099\u8A3B</th></tr></thead><tbody id="alDone"></tbody></table></div></details>
      </div>
      <div class="card" id="pfGbox" style="display:none">
        <h2 style="margin-top:0">Google \u96F2\u7AEF\u786C\u789F\u8A2D\u5B9A\uFF08\u53EA\u8981\u505A\u4E00\u6B21\uFF09</h2>
        <ol style="line-height:1.9;margin:0 0 10px;padding-left:22px">
          <li>\u7528\u8981\u5B58\u6A94\u7684 Google \u5E33\u865F\u6253\u958B <a href="https://script.google.com/home/projects/create" target="_blank" rel="noopener">script.google.com \u65B0\u5C08\u6848</a></li>
          <li>\u628A\u4E0B\u9762\u6574\u6BB5\u7A0B\u5F0F\u78BC\u8CBC\u4E0A\uFF08\u53D6\u4EE3\u539F\u672C\u5167\u5BB9\uFF09\uFF0C\u6309\u300C\u5132\u5B58\u300D</li>
          <li>\u53F3\u4E0A\u300C\u90E8\u7F72\u300D\u2192\u300C\u65B0\u589E\u90E8\u7F72\u4F5C\u696D\u300D\u2192 \u985E\u578B\u9078\u300C\u7DB2\u9801\u61C9\u7528\u7A0B\u5F0F\u300D\u2192 \u57F7\u884C\u8EAB\u5206\uFF1A<b>\u6211</b>\uFF1B\u5B58\u53D6\u6B0A\uFF1A<b>\u4EFB\u4F55\u4EBA</b> \u2192\u300C\u90E8\u7F72\u300D\uFF0C\u4F9D\u63D0\u793A\u6388\u6B0A</li>
          <li>\u8907\u88FD\u300C\u7DB2\u9801\u61C9\u7528\u7A0B\u5F0F\u7DB2\u5740\u300D\uFF08\u2026/exec \u7D50\u5C3E\uFF09\uFF0C\u8CBC\u5230\u4E0B\u9762\u6309\u300C\u5132\u5B58\u300D</li>
        </ol>
        <textarea id="pfGcode" readonly style="width:100%;height:190px;font-family:monospace;font-size:12px"></textarea>
        <div class="row" style="margin-top:8px"><button id="pfGcopy">\u8907\u88FD\u7A0B\u5F0F\u78BC</button><input id="pfGurl" placeholder="https://script.google.com/macros/s/\u2026\u2026/exec" style="flex:1;min-width:280px"><button class="primary" id="pfGsave">\u5132\u5B58</button><span class="muted" id="pfGmsg"></span></div>
        <p class="muted" style="margin:8px 0 0">\u6A94\u6848\u6703\u5B58\u5728\u96F2\u7AEF\u786C\u789F\u300C\u6D2A\u82F1\u4EBA\u54E1\u8CC7\u6599\u8868\uFF0F\u90E8\u9580\u300D\u8CC7\u6599\u593E\uFF0C\u540C\u540D\u6A94\u6703\u63DB\u6210\u6700\u65B0\u7248\u3002\u7A0B\u5F0F\u78BC\u88E1\u7684\u901A\u884C\u78BC\u53EA\u6709\u9019\u500B\u5F8C\u53F0\u77E5\u9053\uFF0C\u5225\u4EBA\u7121\u6CD5\u4E0A\u50B3\u3002</p>
      </div>
      <div class="card"><div class="scroll"><table><thead><tr><th>\u586B\u5BEB\u6642\u9593</th><th>\u59D3\u540D</th><th>\u8CC7\u6599\u8868</th><th>\u8207\u7CFB\u7D71\u8CC7\u6599\u6BD4\u5C0D</th><th>\u54E1\u7DE8</th><th>\u90E8\u9580</th><th>\u8077\u7A31</th><th>\u6848\u5834</th><th>\u5165\u8077\u65E5</th><th>\u7279\u4F11\uFF08\u61C9\u6709\uFF0F\u5DF2\u4F11\uFF0F\u5269\uFF09</th><th>\u624B\u6A5F</th><th>\u901A\u8A0A\u5730\u5740</th><th>Email</th><th>\u85AA\u8CC7</th><th>\u52DE\u4FDD</th><th>\u5065\u4FDD</th><th>\u8EAB\u5206\u8B49\u9A57\u8B49</th><th>\u624B\u6A5F\u7D81\u5B9A</th></tr></thead><tbody id="pfRows"></tbody></table></div></div>
    </section>

    <section class="sec" id="s-lab">
      <div class="card">
        <h2 style="margin-top:0">\u52DE\u6AA2\u8CC7\u6599\u532F\u51FA</h2>
        <div class="row"><label>\u6708\u4EFD<input type="month" id="labMonth"></label><button class="primary" id="labGo">\u532F\u51FA Excel</button><span class="muted" id="labMsg"></span></div>
        <p class="muted" style="margin:10px 0 0;line-height:1.8">\u4E00\u500B\u6A94\u6848\u5167\u542B\uFF1A<b>\u8AAA\u660E</b>\u3001<b>\u51FA\u52E4\u7D00\u9304</b>\uFF08\u9010\u65E5\u3001\u8A18\u8F09\u81F3\u5206\u9418\uFF1A\u8868\u5B9A\u73ED\u5225\u3001\u5BE6\u969B\u4E0A\u4E0B\u73ED\u6642\u9593\u3001\u6253\u5361\u65B9\u5F0F\u3001\u5730\u9EDE\u3001\u9072\u5230\uFF0F\u7F3A\u5361\u3001\u8ACB\u5047\uFF09\u3001<b>\u8ACB\u5047\u7D00\u9304</b>\u3001<b>\u88DC\u5361\u7D00\u9304</b>\uFF08\u542B\u6838\u51C6\u4EBA\u3001\u6838\u51C6\u6642\u9593\uFF09\u3001<b>\u5916\u51FA\u7D00\u9304</b>\u3001<b>\u5831\u73ED\u7D00\u9304</b>\u3001<b>\u7279\u4F11\u7D71\u8A08</b>\uFF08\u61C9\u6709\uFF0F\u5DF2\u4F11\uFF0F\u5269\u9918\uFF09\u3001<b>\u4EBA\u54E1\u540D\u518A</b>\u3002<br>
        \u52DE\u52D5\u57FA\u6E96\u6CD5\u7B2C 30 \u689D\uFF1A\u96C7\u4E3B\u61C9\u7F6E\u5099\u52DE\u5DE5\u51FA\u52E4\u7D00\u9304\uFF0C\u9010\u65E5\u8A18\u8F09\u81F3\u5206\u9418\u70BA\u6B62\uFF0C\u4E26\u4FDD\u5B58\u4E94\u5E74\u3002\u672C\u7CFB\u7D71\u5B9A\u4F4D\u8207\u6253\u5361\u7D00\u9304\u4E0D\u6703\u81EA\u52D5\u522A\u9664\u3002<br>
        \u52A0\u73ED\u6642\u6578\u3001\u5DE5\u8CC7\u6E05\u518A\u3001\u52DE\u5065\u4FDD\u6295\u4FDD\u660E\u7D30\u8ACB\u7531\u4EBA\u6613\uFF08NUEIP\uFF09\u532F\u51FA\u4F75\u9644\u3002\u6BCF\u6B21\u532F\u51FA\u90FD\u6703\u8A18\u5728\u300C\u64CD\u4F5C\u7D00\u9304\u300D\u3002</p>
      </div>
    </section>

    <section class="sec" id="s-audit">
      <div class="card"><div class="row"><button class="primary" id="aLoad2">\u91CD\u65B0\u6574\u7406</button><span class="muted">\u8AB0\u5728\u4EC0\u9EBC\u6642\u9593\u505A\u4E86\u4EC0\u9EBC\uFF0C\u53EA\u80FD\u770B\u3001\u4E0D\u80FD\u6539\u3002\u6700\u8FD1 500 \u7B46\u3002</span></div></div>
      <div class="card"><div class="scroll"><table><thead><tr><th>\u6642\u9593</th><th>\u8AB0</th><th>\u52D5\u4F5C</th><th>\u5167\u5BB9</th></tr></thead><tbody id="auRows"></tbody></table></div></div>
    </section>

    <!-- \u52A0\u9000\u4FDD\u7D00\u9304 -->
    <section class="sec" id="s-ins">
      <div class="card"><div class="row">
        <label>\u5F9E<input type="date" id="inFrom"></label><label>\u5230<input type="date" id="inTo"></label>
        <label>\u6848\u5834<input id="inSite" list="inSites" placeholder="\u5168\u90E8" size="12"><datalist id="inSites"></datalist></label>
        <label>\u7A2E\u985E<select id="inKind"><option value="">\u52A0\u4FDD\uFF0B\u9000\u4FDD</option><option>\u52A0\u4FDD</option><option>\u9000\u4FDD</option></select></label>
        <button class="primary" id="inLoad">\u67E5\u8A62</button><span class="muted" id="inMsg"></span>
      </div>
      <p class="muted" style="margin:8px 0 0">\u4F86\u6E90\uFF1ALINE \u52DE\u5065\u4FDD\u52A0\u9000\u4FDD\u7FA4\u7D44\uFF0CAI \u6BCF\u5929 12:43\uFF0F17:43\uFF0F22:43 \u81EA\u52D5\u5BEB\u5165\u3002\u9000\u4FDD\u7684\u4EBA\u5728\u54E1\u5DE5\u9801\u986F\u793A\u300C\u96E2\u8077\u300D\uFF08\u7070\u8272\uFF09\uFF0C\u5E33\u865F\u4E0D\u505C\u7528\uFF1B\u9000\u4FDD\u65E5\u4EE5\u5F8C\u4E0D\u5217\u5165\u61C9\u51FA\u52E4\u3001\u73ED\u8868\u4E5F\u4E0D\u6392\u5165\u3002</p></div>
      <div class="card"><div class="scroll"><table><thead><tr><th>\u751F\u6548\u65E5</th><th>\u7A2E\u985E</th><th>\u59D3\u540D</th><th>\u54E1\u7DE8</th><th>\u6848\u5834</th><th>\u8077\u7A31</th><th>\u76EE\u524D\u72C0\u614B</th><th>\u5099\u8A3B</th><th>\u5BEB\u5165\u6642\u9593</th></tr></thead><tbody id="inRows"></tbody></table></div></div>
    </section>

    <!-- \u51FA\u52E4\u6708\u7D50 -->
    <section class="sec" id="s-att">
      <div class="card">
        <div class="row">
          <label>\u6708\u4EFD<input type="month" id="atMonth"></label>
          <label>\u7BC4\u570D<select id="atScope"><option value="sup">\u5E79\u90E8\uFF08\u542B\u5167\u52E4\u3001\u53EF\u5831\u73ED\u540D\u55AE\uFF09</option><option value="all">\u5168\u90E8\uFF08\u5E79\u90E8\uFF0B\u6709\u73ED\u8868\u7684\u4EBA\uFF09</option></select></label>
          <label><span><input type="checkbox" id="atOnlyPend"> \u53EA\u770B\u5F85\u78BA\u8A8D</span></label>
          <button class="primary" id="atLoad">\u8A08\u7B97</button>
          <button id="atXlsx">\u532F\u51FA Excel</button>
          <button id="atPay" class="primary" style="margin-left:auto">\u628A\u300C\u78BA\u8A8D\u7570\u5E38\u300D\u5BEB\u5165\u85AA\u8CC7\u8A66\u7B97</button>
        </div>
        <div class="msg" id="atMsg"></div>
        <details style="margin-top:8px"><summary>\u5224\u5B9A\u898F\u5247\u8207\u53C3\u6578</summary>
          <p class="muted" style="margin:8px 0">\u4EE5\u73ED\u8868\u4E0A\u73ED\u6642\u9593\u70BA T\uFF08\u6C92\u6709\u73ED\u8868\u7684\u5E79\u90E8\u3001\u5167\u52E4\u4EE5 09:00\uFF0C\u9031\u672B\u8207\u570B\u5B9A\u5047\u65E5\u4E0D\u7B97\uFF1B\u9084\u6C92\u958B\u59CB\u7528\u6253\u5361\u7CFB\u7D71\u4E4B\u524D\u7684\u65E5\u5B50\u4E0D\u5224\u5B9A\uFF09\uFF1A<br>
          1. T+<b class="atg"></b> \u5206\u9418\u5167\u6709\u4E0A\u73ED\u5361 \u2192 \u6B63\u5E38<br>2. T+<b class="atr"></b> \u5206\u9418\u5167\u6709\u5831\u73ED\uFF0C\u4E14\u4E0A\u73ED\u5361\u5728 T+<b class="ata"></b> \u5206\u9418\u5167 \u2192 \u6B63\u5E38\uFF08\u5831\u73ED\uFF0B\u5EF6\u5F8C\u6253\u5361\uFF09<br>
          3. \u4E0A\u73ED\u5361\u665A\u65BC T+<b class="atg"></b>\uFF0C\u4E14 T+<b class="atr"></b> \u524D\u6C92\u5831\u73ED \u2192 \u9072\u5230\uFF08\u6263\u85AA\u7531\u51FA\u7D0D\u7D44\u6C7A\u5B9A\uFF09<br>4. \u6709\u5831\u73ED\uFF0C\u4F46\u4E0A\u73ED\u5361\u665A\u65BC T+<b class="ata"></b> \u2192 \u9072\u5230\uFF0C\u5F85\u78BA\u8A8D<br>5. \u6574\u5929\u6C92\u6709\u4E0A\u73ED\u5361\u4E5F\u6C92\u6709\u5831\u73ED \u2192 \u66E0\u8077\uFF0C\u5F85\u78BA\u8A8D\uFF08\u6263\u85AA\u7531\u51FA\u7D0D\u7D44\u6C7A\u5B9A\uFF1B<b class="atf"></b> \u4EE5\u524D\u904E\u6E21\u671F\u4E0D\u5224\u66E0\u8077\uFF09<br>\u4E0B\u73ED\u904E\u665A\uFF1A\u8D85\u904E\u4E0B\u73ED\u6642\u9593 <b class="atl"></b> \u5206\u9418\uFF08\u6709\u6838\u51C6\u52A0\u73ED\u5247\u5230\u52A0\u73ED\u7D50\u675F\u5F8C 30 \u5206\u9418\uFF09\u624B\u6A5F\u4E0D\u80FD\u76F4\u63A5\u6309\u4E0B\u73ED\uFF0C\u53EA\u80FD\u88DC\u5361\u7533\u8ACB\u3002<br>\u65E9\u9000\uFF1A\u4E0B\u73ED\u5361\u65E9\u65BC\u4E0B\u73ED\u6642\u9593 \u2192 \u65E9\u9000\uFF0C\u8DDF\u9072\u5230\u4E00\u6A23\u6309\u5206\u9418\u6263\uFF08\u4FDD\u5168\u3001\u7269\u696D\u4E0D\u80FD\u63D0\u65E9\uFF1B\u5E79\u90E8\u4E0B\u73ED\u524D\u5831\u73ED\u53EF\u62B5\uFF09<br>6. \u6C92\u6253\u4E0B\u73ED\u5361\uFF1A\u4E0B\u73ED\u524D <b class="ato"></b> \u5206\u9418\u8D77\uFF0818:00 \u4E0B\u73ED\uFF1D16:30 \u524D\u5F8C\uFF09\u6709\u5831\u73ED \u2192 \u4EE5\u5831\u73ED\u4EE3\u66FF\uFF0C\u4E0D\u7B97\u7F3A\u5361\uFF1B\u6C92\u6709 \u2192 \u7F3A\u4E0B\u73ED\u5361\uFF0C\u5F85\u78BA\u8A8D\u3001\u4E0D\u6263\u6B3E<br><b>\u5831\u73ED\u76F8\u95DC\uFF082\u30014\u30016\uFF09\u53EA\u9069\u7528\u5E79\u90E8</b>\uFF1B\u4FDD\u5168\u3001\u7269\u696D\u53EA\u770B\u6253\u5361\u3002<br>
          \u6709\u5831\u73ED\u4F46\u6C92\u6709\u4E0A\u73ED\u5361 \u2192 \u8996\u70BA\u6709\u51FA\u52E4\u3001\u4E0D\u6263\u3002<br>\u52A0\u73ED\uFF1A\u53EA\u6709\u4F11\u5047\u65E5\u652F\u63F4\u53EF\u4EE5\u7533\u8ACB\uFF08\u4E0A\u73ED\u65E5\u4E0D\u80FD\u7533\u8ACB\uFF09\uFF0C\u4E3B\u7BA1\u6838\u51C6\u624D\u7B97\uFF1B\u52A0\u73ED\u8CBB\u4F9D\u52DE\u57FA\u6CD5\xA724\uFF08\u6BCF\u5C0F\u6642\uFF1D\u6708\u85AA\xF730\xF78\uFF1B\u5E73\u65E5\u524D 2 \u5C0F\u6642 \xD74/3\u3001\u4E4B\u5F8C \xD75/3\uFF1B\u4F11\u606F\u65E5\u524D 2 \u5C0F\u6642 \xD74/3\u30013\uFF5E8 \u5C0F\u6642 \xD75/3\u30019\uFF5E12 \u5C0F\u6642 \xD78/3\uFF1B\u570B\u5B9A\u5047\u65E5\u3001\u4F8B\u5047\u65E5 \xD72\uFF09\u3002\u6C92\u7533\u8ACB\u7684\u665A\u4E0B\u73ED\u53EA\u7B97\u665A\u6309\u4E0B\u73ED\u3002<br>\u8ACB\u5047\u6263\u85AA\uFF1A\u4E8B\u5047\u3001\u5BB6\u5EAD\u7167\u9867\u5047\u4E0D\u7D66\u85AA\uFF0C\u75C5\u5047\u3001\u751F\u7406\u5047\u534A\u85AA\uFF08\u65E5\u85AA\uFF1D\u6708\u85AA\xF730\uFF09\uFF0C\u5176\u4ED6\u5047\u7167\u7D66\u3002\u4FDD\u5168\u4E00\u5929 10 \u5C0F\u6642\u3001\u5176\u4ED6\u4E00\u5929 8 \u5C0F\u6642\u3002<br>\u6708\u85AA\u4EE5\u85AA\u8CC7\u7D50\u69CB\uFF08\u6700\u65B0\u4E00\u671F\uFF0C10 \u6708\u6838\u767C\uFF09\u70BA\u6E96\uFF0C\u6C92\u6709\u624D\u7528\u85AA\u8CC7\u6A94\u3002\u5DF2\u6838\u51C6\u7684\u8ACB\u5047\u4E0D\u7B97\u7570\u5E38\u3002<br>
          \u6263\u6B3E\uFF1A\u9072\u5230\uFF1D\u6708\u85AA\xF730\xF78\xF760\xD7\u9072\u5230\u5206\u9418\uFF08\u53EA\u6309\u5BE6\u969B\u6642\u9593\uFF0C\u4E0D\u53E6\u7F70\uFF09\uFF1B\u66E0\u8077\uFF1D\u6708\u85AA\xF730\u3002\u5168\u52E4\u734E\u91D1\u53E6\u8A02\uFF0C\u9019\u88E1\u4E0D\u7B97\u3002<b>\u53EA\u6709\u6309\u300C\u78BA\u8A8D\u7570\u5E38\u300D\u7684\u624D\u5BEB\u9032\u85AA\u8CC7</b>\uFF0C\u672A\u78BA\u8A8D\u7684\u4E0D\u6263\u3002</p>
          <div class="row"><label>\u4E0A\u73ED\u5361\u5BEC\u9650\uFF08\u5206\uFF09<input type="number" id="atG" style="width:90px"></label><label>\u5831\u73ED\u671F\u9650\uFF08\u5206\uFF09<input type="number" id="atR" style="width:90px"></label><label>\u5831\u73ED\u5F8C\u6253\u5361\u671F\u9650\uFF08\u5206\uFF09<input type="number" id="atA" style="width:90px"></label><label>\u4E0B\u73ED\u524D\u5831\u73ED\u53EF\u4EE3\u66FF\u4E0B\u73ED\u5361\uFF08\u5206\uFF09<input type="number" id="atO" style="width:90px"></label><label>\u4E0B\u73ED\u904E\u665A\u4E0D\u80FD\u76F4\u63A5\u6253\u5361\uFF08\u5206\uFF09<input type="number" id="atL" style="width:90px"></label><button id="atSaveRule">\u5132\u5B58\u53C3\u6578</button></div>
        </details>
      </div>
      <div class="card"><h2>\u6BCF\u4EBA\u5C0F\u8A08</h2><div class="scroll"><table><thead><tr><th>\u59D3\u540D</th><th>\u54E1\u7DE8</th><th>\u5224\u5B9A\u4F9D\u64DA</th><th>\u6708\u85AA\uFF08\u63DB\u7B97\u4F86\u6E90\uFF09</th><th>\u61C9\u4E0A\u73ED</th><th>\u6B63\u5E38</th><th>\u9072\u5230</th><th>\u65E9\u9000</th><th>\u66E0\u8077</th><th>\u7F3A\u4E0B\u73ED\u5361</th><th>\u52A0\u73ED\uFF08\u6838\u51C6\uFF09\uFF0F\u52A0\u73ED\u8CBB</th><th>\u8ACB\u5047\u6263\u85AA</th><th>\u5F85\u78BA\u8A8D</th><th>\u5DF2\u78BA\u8A8D\u6263\u6B3E</th></tr></thead><tbody id="atPeople"></tbody></table></div></div>
      <div class="card" id="atNsCard" style="display:none"><h2>\u9019\u500B\u6708\u6C92\u6709\u6392\u73ED\u7684\u4FDD\u5168\u3001\u7269\u696D <span id="atNsN" class="muted"></span></h2>
        <p class="muted" style="margin-top:0">\u73ED\u8868\u4E0A\u7DDA\u5F8C\uFF0C\u4FDD\u5168\u3001\u7269\u696D\u6574\u500B\u6708\u90FD\u6C92\u6392\u73ED\u5C31\u8996\u70BA\u4E0D\u5728\u8077\u3002\u78BA\u8A8D\u5F8C\u6309\u300C\u505C\u7528\u300D\uFF08\u4E0D\u522A\u8CC7\u6599\uFF0C\u53EA\u662F\u4E0D\u80FD\u518D\u6253\u5361\uFF09\u3002</p>
        <div class="scroll"><table><thead><tr><th>\u59D3\u540D</th><th>\u54E1\u7DE8</th><th>\u8077\u7A31</th><th>\u90E8\u9580</th><th>\u6700\u5F8C\u4E00\u6B21\u5B9A\u4F4D</th><th></th></tr></thead><tbody id="atNs"></tbody></table></div></div>
      <div class="card"><h2>\u7570\u5E38\u660E\u7D30</h2><div class="scroll"><table><thead><tr><th>\u65E5\u671F</th><th>\u59D3\u540D</th><th>\u4E0A\u73ED\u6642\u9593</th><th>\u4E0A\u73ED\u5361</th><th>\u6700\u65E9\u5831\u73ED</th><th>\u5224\u5B9A</th><th>\u5206\u9418</th><th>\u6A19\u8A18</th><th>\u9810\u4F30\u6263\u6B3E</th><th>\u8655\u7406</th></tr></thead><tbody id="atRows"></tbody></table></div></div>
    </section>

    <!-- \u7D50\u7B97\u7CFB\u7D71 -->
    <section class="sec" id="s-pay">
      <div class="card"><div class="row"><b style="font-size:16px">試算到今日</b><button class="primary" id="ptLoad">計算</button><button id="ptXlsx">匯出 Excel</button><input id="ptQ" placeholder="查詢：部、案場或姓名" size="16"><span class="muted" id="ptSum"></span></div>
        <p class="muted" style="margin:6px 0">內勤＝月薪 ÷ 當月天數 × 本月已過天數。保全＝38,200 ÷ 20 × 本月出勤班數（最多 20 班，打卡系統或人易有上班卡的天數）；超過 20 班的部分按約定日額＝（本薪 − 38,200）÷ 4，本薪取人事資料或最近一期薪資草稿，日額可逐人修改。只是試算，不會寫入薪資。</p>
        <div class="scroll" id="ptBox" style="display:none"><table><thead><tr><th>類別</th><th>部／案場</th><th>姓名</th><th>員編</th><th>月薪（來源）</th><th>天數／班數</th><th>超過 20 班</th><th>超過的日額</th><th>試算到今日</th><th>算式</th></tr></thead><tbody id="ptRows"></tbody></table></div></div>
      <div class="row" style="display:none"><button id="pyTabLv">\u85AA\u8CC7\u7D1A\u8DDD</button><button id="pyTabCa">\u6838\u7B97</button></div>
      <div class="card"><div class="row">
        <label>\u6708\u4EFD<select id="pyPeriod"></select></label>
        <label>\u90E8\u9580<select id="pyDept"><option value="">\u5168\u90E8</option></select></label>
        <label>\u72C0\u614B<select id="pyStatus"><option value="">\u5168\u90E8</option></select></label>
        <label>\u641C\u5C0B<input id="pyQ" placeholder="\u59D3\u540D\uFF0F\u8077\u7A31" size="10"></label>
        <button id="pyLoad">\u91CD\u65B0\u6574\u7406</button>
      </div>
      <p class="muted" style="margin:6px 0 0" id="pyHint"></p></div>
      <div class="card"><div class="stats" id="pyStats"></div></div>
      <div class="card" id="pyRuleCard" style="display:none">
        <div class="row"><b style="font-size:16px">\u6838\u7B97\u898F\u5247</b><button class="primary sm" id="prNew">\uFF0B\u65B0\u589E\u898F\u5247</button><span class="muted">\u898F\u5247\u53EF\u4EE5\u81EA\u5DF1\u65B0\u589E\uFF1B\u6BCF\u500B\u4EBA\u5728\u4E0B\u65B9\u540D\u518A\u9078\u4E00\u689D\u898F\u5247\u5C31\u6703\u7B97\u51FA\u7D50\u679C\u3002</span></div>
        <div class="scroll" style="margin-top:8px"><table><thead><tr><th>\u898F\u5247\u540D\u7A31</th><th>\u985E\u578B</th><th>\u8A2D\u5B9A</th><th>\u52A0\u6E1B\u9805\u76EE</th><th>\u5957\u7528\u4EBA\u6578</th><th></th></tr></thead><tbody id="prRows"></tbody></table></div>
        <div id="prForm" style="display:none;margin-top:12px;padding:14px;border:1px solid #d6dde3;border-radius:12px">
          <div class="row">
            <label>\u898F\u5247\u540D\u7A31<input id="prName" placeholder="\u4F8B\uFF1A\u7D04\u5B9A\u7D44\u5408 1900" size="16"></label>
            <label>\u985E\u578B<select id="prKind"></select></label>
          </div>
          <p class="muted" id="prDesc" style="margin:8px 0"></p>
          <div class="row" id="prFields"></div>
          <div style="margin-top:10px"><b>\u52A0\u6E1B\u9805\u76EE</b> <span class="muted">\uFF08\u4F8B\uFF1A\u4EA4\u901A\u6D25\u8CBC \uFF0B1000\u3001\u5236\u670D\u8CBB \u2212500\uFF09</span></div>
          <div id="prItems"></div>
          <div class="row" style="margin-top:6px"><button class="sm" id="prAddItem">\uFF0B\u65B0\u589E\u9805\u76EE</button></div>
          <div class="row" style="margin-top:12px"><button class="primary" id="prSave">\u5132\u5B58\u898F\u5247</button><button id="prCancel">\u53D6\u6D88</button><span class="muted" id="prMsg"></span></div>
        </div>
        <div class="row" style="margin-top:12px"><span>\u628A\u76EE\u524D\u7BE9\u9078\u51FA\u4F86\u7684 <b id="prCnt">0</b> \u4EBA\uFF0C\u4E00\u6B21\u5957\u7528</span><select id="prBulk"></select><button id="prBulkGo">\u5957\u7528</button></div>
      </div>
      <div class="card" id="pyCalcCard" style="display:none">
        <div class="row"><b style="font-size:16px">\u6838\u7B97\u540D\u518A</b>
          <label>\u52A0\u5165\u4EBA\u54E1<input id="pcAddName" placeholder="\u59D3\u540D" size="8" list="pcNames"></label><datalist id="pcNames"></datalist>
          <button class="sm" id="pcAdd">\u52A0\u5165</button><button class="primary sm" id="pcSync">\u5F9E\u6253\u5361\u5E36\u5165\u51FA\u52E4</button><span class="muted" id="pcMsg">\u672C\u85AA\u3001\u52A0\u7D66\u53D6\u81EA\u85AA\u8CC7\u7D1A\u8DDD\uFF1B\u6838\u7B97\u65E5\u6578\u9810\u8A2D\u7528\u6253\u5361\u51FA\u52E4\uFF08\u6B63\u5E38\uFF0B\u7F3A\u5361\u5929\u6578\uFF09\uFF0C\u6709\u624B\u586B\u5C31\u4EE5\u624B\u586B\u70BA\u6E96\u3002</span></div>
        <div class="scroll" style="margin-top:8px"><table><thead><tr><th>\u59D3\u540D</th><th>\u90E8\u9580\uFF0F\u6848\u5834</th><th>\u8077\u7A31</th><th>\u672C\u85AA</th><th>\u65E5\u85AA</th><th>\u52A0\u7D66\u5408\u8A08</th><th>\u6392\u73ED</th><th>\u6253\u5361\u51FA\u52E4</th><th>\u8ACB\u5047</th><th>\u6838\u7B97\u65E5\u6578</th><th>\u6838\u7B97\u898F\u5247</th><th>\u6838\u7B97\u7D50\u679C\uFF08\u61C9\u767C\uFF09</th><th></th></tr></thead><tbody id="pyCRows"></tbody></table></div>
      </div>
      <div class="card" id="pyLevelCard"><div class="scroll"><table><thead><tr><th>\u59D3\u540D</th><th>\u90E8\u9580\uFF0F\u6848\u5834</th><th>\u8077\u7A31</th><th>\u72C0\u614B</th><th>\u672C\u85AA</th><th>\u65E5\u85AA</th><th>\u8077\u52D9\u52A0\u7D66</th><th>\u5168\u52E4</th><th>\u7E3E\u6548</th><th>\u4F19\u98DF\uFF0F\u5176\u4ED6</th><th>\u4E0A\u73ED\u65E5\u6578</th><th>\u5BE6\u9818</th><th>\u52DE\u4FDD\u7D1A\u8DDD</th><th>\u5099\u8A3B</th></tr></thead><tbody id="pyRows"></tbody></table></div></div>
    </section>

<!-- \u51FA\u52E4\u5831\u8868 -->
    <section class="sec" id="s-report">
      <div class="card"><div class="row">
        <label>\u8D77\u65E5<input type="date" id="rFrom"></label>
        <label>\u8FC4\u65E5<input type="date" id="rTo"></label>
        <label>\u59D3\u540D<input id="rName" placeholder="\u5168\u90E8" size="8"></label>
        <button id="rMonth">\u6B64\u4EBA\u8FD1\u4E00\u500B\u6708</button>
        <label style="display:none">\u986F\u793A<select id="rOnly"><option value="">\u5168\u90E8</option><option value="bad">\u53EA\u770B\u7570\u5E38</option></select></label>
        <button class="primary" id="rLoad">\u67E5\u8A62</button>
        <button class="primary" id="rXlsx">\u532F\u51FA Excel</button>
        <button id="rCsv">\u4E0B\u8F09 CSV</button>
        <button id="rDay">下載今日出勤表</button>
        <button id="rWeek">下載本週出勤表</button>
        <button class="primary" id="rNue" style="display:none">\u532F\u51FA NUEIP \u6A94</button>
      </div></div>
      <div class="card" style="display:none">
        <h2 style="margin-top:0">\u532F\u5165\u4EBA\u6613\uFF08NUEIP\uFF09</h2>
        <ol class="muted" style="margin:0 0 10px;padding-left:20px;line-height:1.8">
          <li>\u9078\u4E0A\u9762\u7684\u8D77\u65E5\u3001\u8FC4\u65E5\uFF08\u4E00\u6B21\u6700\u591A 31 \u5929\uFF09\uFF0C\u6309\u300C\u2460 \u4E0B\u8F09\u6253\u5361\u532F\u5165\u6A94\u300D\uFF0C\u5F97\u5230 TXT\u3002\u6838\u51C6\u7684\u88DC\u5361\u5DF2\u7B97\u9032\u53BB\uFF1B\u4E0D\u5728\u6848\u5834\u7BC4\u570D\u3001\u6C92\u6709\u54E1\u7DE8\u7684\u4EBA\u4E0D\u6703\u532F\u51FA\uFF0C\u6703\u5217\u5728\u4E0B\u65B9\u3002</li>
          <li>\u5230\u4EBA\u6613\u5F8C\u53F0\u7684<b>\u6253\u5361\u8CC7\u6599\u532F\u5165</b>\uFF0C\u9078\u9019\u500B TXT \u4E0A\u50B3\u3002\u6A94\u6848\u6BCF\u884C\u662F\uFF1A\u54E1\u7DE8,\u65E5\u671F \u6642\u9593,1\uFF08\u4E0A\u73ED\uFF09\u6216 2\uFF08\u4E0B\u73ED\uFF09,\u5730\u9EDE\u3002\u4EBA\u6613\u7684\u532F\u5165\u683C\u5F0F\u8981\u5148\u8A2D\u5B9A\u6210\u540C\u6A23\u7684\u6B04\u4F4D\u9806\u5E8F\uFF08\u53EA\u8981\u8A2D\u4E00\u6B21\uFF09\u3002</li>
          <li>\u6309\u300C\u2461 \u4E0B\u8F09\u8ACB\u5047\u30FB\u5916\u51FA\u6E05\u55AE\u300D\uFF1A\u4EBA\u6613\u4E0D\u80FD\u7528\u7A0B\u5F0F\u5BEB\u5165\u8ACB\u5047\uFF0C\u9019\u4EFD\u662F\u5DF2\u6838\u51C6\u7684\u8ACB\u5047\u548C\u5916\u51FA\uFF0C\u7D66\u4EBA\u8CC7\u5728\u4EBA\u6613\u88DC\u767B\u6216\u6838\u5C0D\u3002</li>
        </ol>
        <div class="row"><button class="primary" id="nTxt">\u2460 \u4E0B\u8F09\u6253\u5361\u532F\u5165\u6A94</button><button id="nForms">\u2461 \u4E0B\u8F09\u8ACB\u5047\u30FB\u5916\u51FA\u6E05\u55AE</button>
          <label style="font-size:13px"><input type="checkbox" id="nAll"> \u4E0D\u5728\u6848\u5834\u7684\u4E5F\u532F\u51FA</label><span class="muted" id="nMsg"></span></div>
        <div class="muted" id="nSkip" style="margin-top:8px"></div>
      </div>
      <div class="card">
        <div class="stats" id="rStats"></div>
        <div class="scroll"><table>
          <thead><tr><th>\u65E5\u671F</th><th>\u59D3\u540D</th><th>\u65B9\u5F0F</th><th>\u6848\u5834</th><th>\u5230\u9054</th><th>\u5230\u9054\u4F4D\u7F6E</th><th>\u96E2\u958B</th><th>\u96E2\u958B\u4F4D\u7F6E</th></tr></thead>
          <tbody id="rRows"></tbody>
        </table></div>
        <div id="uWrap" style="display:none;margin-top:18px">
          <h2>\u6709\u5B9A\u4F4D\u3001\u4F46\u7576\u5929\u6C92\u6709\u6392\u73ED</h2>
          <p class="muted" style="margin-top:0">\u53EF\u80FD\u662F\u4EE3\u73ED\u3001\u52A0\u73ED\u3001\u73ED\u8868\u6F0F\u6392\uFF0C\u6216\u540D\u5B57\u548C\u73ED\u8868\u5C0D\u4E0D\u4E0A\u3002</p>
          <div class="scroll"><table><thead><tr><th>\u65E5\u671F</th><th>\u59D3\u540D</th><th>\u7B2C\u4E00\u6B21</th><th>\u6700\u5F8C\u4E00\u6B21</th><th>\u6B21\u6578</th><th>\u4F4D\u7F6E</th></tr></thead><tbody id="uRows"></tbody></table></div>
        </div>
        <p class="muted">\u54E1\u5DE5\u6709\u6253\u958B App \u6216\u7DB2\u9801\u4E26\u958B\u555F\u5B9A\u4F4D\uFF0C\u5C31\u6703\u8A18\u4E0B\u7576\u6642\u7684\u6642\u9593\u8207\u4F4D\u7F6E\uFF1A\u7576\u5929\u7B2C\u4E00\u7B46\uFF1D\u5230\u9054\uFF0C\u6700\u5F8C\u4E00\u7B46\uFF1D\u96E2\u958B\u3002\u6C92\u6253\u958B\u5C31\u4E0D\u6703\u6709\u7D00\u9304\uFF0C\u4E5F\u4E0D\u7B97\u7F3A\u52E4\u3002\u6642\u9593\u4EE5\u4F3A\u670D\u5668\u70BA\u6E96\u3002</p>
      </div>
    </section>

    <!-- \u73ED\u8868 -->
    <section class="sec" id="s-sched">
      <div class="card">
        <div class="row">
          <label>\u6708\u4EFD<input type="month" id="mMonth"></label>
          <button class="primary" id="mLoad">\u8F09\u5165</button>
          <button id="mSave">\u5132\u5B58\u8B8A\u66F4</button>
        </div>
        <div class="msg" id="mMsg"></div>
        <p class="muted">\u6BCF\u683C\u586B\u73ED\u5225\u4EE3\u865F\uFF0C\u7A7A\u767D\uFF1D\u4F11\u5047\u3002\u82E5\u7576\u5929\u5728\u5225\u7684\u5DE5\u5730\uFF0C\u5BEB\u6210 <code>\u65E9@\u4FE1\u7FA9A</code>\u3002\u9EC3\u8272\u683C\u5B50\uFF1D\u5C1A\u672A\u5132\u5B58\u3002</p>
        <div class="scroll"><table class="grid" id="mGrid"></table></div>
      </div>
      <div class="card">
        <h2>\u532F\u5165\u6708\u73ED\u8868</h2>
        <p class="muted">\u683C\u5F0F\uFF1A\u7B2C\u4E00\u6B04\u662F\u59D3\u540D\uFF0C\u6A19\u984C\u5217\u662F\u65E5\u671F\uFF081\u30012\u30013\u2026\u6216 11/1\u300111/2\u2026\uFF09\uFF0C\u683C\u5B50\u88E1\u662F\u73ED\u5225\u4EE3\u865F\u3002<br>
          \u53EF\u4EE5\u9078 Excel / CSV \u6A94\uFF0C\u6216\u5F9E Excel\u3001Google \u8A66\u7B97\u8868\u6574\u584A\u8907\u88FD\u8CBC\u5230\u4E0B\u9762\u3002\u7167\u7247\u6216\u5176\u4ED6\u683C\u5F0F\u7684\u73ED\u8868\uFF0C\u50B3\u7D66 Claude \u8F49\u63DB\u5373\u53EF\u3002</p>
        <div class="row">
          <label>\u532F\u5165\u5230\u6708\u4EFD<input type="month" id="iMonth"></label>
          <label>\u6A94\u6848<input type="file" id="iFile" accept=".xlsx,.xls,.csv,.tsv,.txt"></label>
        </div>
        <textarea id="iText" placeholder="\u6216\u628A\u73ED\u8868\u6574\u584A\u8CBC\u5728\u9019\u88E1" style="margin-top:10px"></textarea>
        <div class="row" style="margin-top:10px">
          <button id="iParse">\u9810\u89BD</button>
          <button class="primary" id="iGo" disabled>\u78BA\u8A8D\u532F\u5165</button>
        </div>
        <div class="msg" id="iMsg"></div>
      </div>
    </section>

    <!-- \u54E1\u5DE5 -->
    <section class="sec" id="s-emp">
      <div class="card">
        <h2>\u8EAB\u5206\u8B49\u540D\u55AE</h2>
        <p class="muted" style="margin-top:0">\u4E0A\u50B3 Excel\uFF08\u5169\u6B04\uFF1A\u59D3\u540D\u3001\u8EAB\u5206\u8B49\u5B57\u865F\uFF1B\u5B8C\u6574\u5B57\u865F\u6216\u5F8C 5 \u78BC\u90FD\u53EF\u4EE5\uFF09\u3002\u6574\u4EFD\u53D6\u4EE3\u820A\u540D\u55AE\uFF1B\u7CFB\u7D71\u53EA\u5B58\u52A0\u5BC6\u5F8C\u7684\u7D50\u679C\uFF0C\u4E0D\u5B58\u865F\u78BC\u3002\u54E1\u5DE5\u7D81\u5B9A\u6642\u4E00\u5F8B\u8F38\u5165\u5B8C\u6574\u8EAB\u5206\u8B49\u5B57\u865F\u9A57\u8B49\u672C\u4EBA\uFF1B\u540D\u55AE\u4E0A\u6C92\u6709\u7684\u4EBA\u7B2C\u4E00\u6B21\u8F38\u5165\u5C31\u81EA\u52D5\u8A18\u9304\uFF0C\u4E4B\u5F8C\u6253\u5361\u4E0D\u7528\u518D\u8F38\u5165\u3002</p>
        <div class="row"><label>Excel<input type="file" id="idvFile" accept=".xlsx,.xls,.csv"></label><span class="muted" id="idvMsg"></span></div>
      </div>
      <div class="card">
        <h2>\u65B0\u589E\u54E1\u5DE5</h2>
        <div class="row">
          <label style="flex:1;min-width:220px">\u59D3\u540D\uFF08\u4E00\u884C\u4E00\u4F4D\uFF0C\u53EF\u4E00\u6B21\u8CBC\u5F88\u591A\uFF09<textarea id="eNames" style="min-height:80px"></textarea></label>
          <label>\u9810\u8A2D\u5DE5\u5730<select id="eSite"></select></label>
          <button class="primary" id="eAdd">\u65B0\u589E</button>
        </div>
        <div class="msg" id="eMsg"></div>
      </div>
      <div class="card">
        <div class="row" style="margin-bottom:8px"><button class="primary" id="eShare">\u8907\u88FD iPhone \u9023\u7D50</button><button class="primary" id="eShareA">\u8907\u88FD\u5B89\u5353\u9023\u7D50</button><span class="muted" id="eShareMsg"></span></div>
        <div class="row" style="margin-bottom:8px"><label>\u5B89\u5353 App\uFF08.apk\uFF09<input type="file" id="apkFile" accept=".apk"></label><button id="apkUp">\u4E0A\u67B6 App</button><span class="muted" id="apkMsg"></span></div>
        <p class="muted" style="margin-top:0">\u628A\u7DB2\u5740\u50B3\u7D66\u54E1\u5DE5\uFF0C\u54E1\u5DE5\u8F38\u5165\u81EA\u5DF1\u7684\u59D3\u540D\u5C31\u6703\u548C\u624B\u6A5F\u7D81\u5B9A\u3002\u300C\u81EA\u884C\u767B\u8A18\u300D\uFF1D\u540D\u5B57\u4E0D\u5728\u4F60\u5EFA\u7ACB\u7684\u540D\u55AE\u88E1\uFF0C\u8ACB\u78BA\u8A8D\u662F\u5426\u6253\u932F\u5B57\u6216\u4E0D\u662F\u54E1\u5DE5\u3002\u6BCF\u4EBA\u9810\u8A2D\u6700\u591A\u7D81 2 \u53F0\u88DD\u7F6E\uFF08\u4F8B\u5982\u624B\u6A5F\uFF0B\u96FB\u8166\uFF09\u3002\u63DB\u624B\u6A5F\u6642\u6309\u300C\u89E3\u9664\u7D81\u5B9A\u300D\u6703\u6E05\u9664\u5168\u90E8\u88DD\u7F6E\u3002<br>\u300C\u5E79\u90E8\u5B9A\u6642\u5B9A\u4F4D\u300D\uFF1A\u586B <code>1-5 09:00,12:00,18:00</code> \uFF1D\u9031\u4E00\u5230\u4E94\u9019\u4E09\u500B\u6642\u9593\u81EA\u52D5\u5B9A\u4F4D\u4E00\u6B21\uFF08\u9700\u5B89\u88DD\u5B89\u5353 App\uFF1BiPhone \u7DB2\u9801\u7248\u53EA\u80FD\u6253\u958B\u6642\u8A18\u9304\uFF09\u3002<br>\u300C\u5916\u52E4\u300D\u6253\u52FE\uFF1D\u5E79\u90E8\u3001\u7763\u5C0E\u3001\u6A5F\u52D5\u4EBA\u54E1\uFF1A\u4E0D\u6BD4\u5C0D\u6848\u5834\uFF0C\u53EA\u8A18\u6642\u9593\u8207\u5BE6\u969B\u4F4D\u7F6E\u3002\u6709\u586B\u5B9A\u6642\u5B9A\u4F4D\u7684\u4EBA\u4E5F\u81EA\u52D5\u8996\u70BA\u5916\u52E4\u3002</p>
        <div class="scroll"><table>
          <thead><tr><th>\u59D3\u540D</th><th>\u5728\u8077\u72C0\u614B</th><th>NUEIP \u54E1\u7DE8</th><th>\u5E79\u90E8\u5B9A\u6642\u5B9A\u4F4D</th><th>\u5916\u52E4</th><th>\u8003\u52E4\u67E5\u6838</th><th>\u9810\u8A2D\u5DE5\u5730</th><th>\u72C0\u614B</th><th>\u88DD\u7F6E</th><th>\u7D81\u5B9A\u6642\u9593</th><th>\u6700\u5F8C\u5B9A\u4F4D</th><th></th></tr></thead>
          <tbody id="eRows"></tbody>
        </table></div>
      </div>
    </section>

    <!-- \u73ED\u5225 -->
    <section class="sec" id="s-shift">
      <div class="card">
        <div class="row">
          <label>\u4EE3\u865F\uFF08\u73ED\u8868\u4E0A\u5BEB\u7684\u5B57\uFF09<input id="fCode" placeholder="\u65E9" size="6"></label>
          <label>\u540D\u7A31<input id="fName" placeholder="\u65E9\u73ED" size="8"></label>
          <label>\u4E0A\u73ED<input type="time" id="fStart" value="08:00"></label>
          <label>\u4E0B\u73ED<input type="time" id="fEnd" value="17:00"></label>
          <button class="primary" id="fSave">\u65B0\u589E / \u66F4\u65B0</button>
        </div>
        <div class="msg" id="fMsg"></div>
        <p class="muted">\u4E0B\u73ED\u6642\u9593\u6BD4\u4E0A\u73ED\u65E9\u6703\u81EA\u52D5\u7576\u6210\u8DE8\u591C\u73ED\uFF08\u4F8B\uFF1A22:00\u201306:00\uFF09\u3002\u4EE3\u865F\u76F8\u540C\u6703\u66F4\u65B0\u3002</p>
      </div>
      <div class="card"><table><thead><tr><th>\u4EE3\u865F</th><th>\u540D\u7A31</th><th>\u6642\u9593</th><th></th></tr></thead><tbody id="fRows"></tbody></table></div>
    </section>

    <!-- \u5DE5\u5730 -->
    <section class="sec" id="s-site">
      <div class="card">
        <div class="row">
          <label>\u5DE5\u5730\u540D\u7A31<input id="sName" placeholder="\u4FE1\u7FA9A"></label>
          <label>\u7D93\u7DEF\u5EA6\u6216\u5730\u5740<input id="sCoord" placeholder="25.0330, 121.5654 \u6216 \u53F0\u5317\u5E02\u2026\u8DEF\u2026\u865F" size="30"></label>
          <label>\u7BC4\u570D\uFF08\u516C\u5C3A\uFF09<input id="sRadius" type="number" value="200" style="width:100px"></label>
          <button class="primary" id="sAdd">\u5132\u5B58</button>
          <button id="sCancel" style="display:none">\u53D6\u6D88\u7DE8\u8F2F</button>
        </div>
        <div class="msg" id="sMsg"></div>
        <p class="muted">Google \u5730\u5716\uFF1A\u96FB\u8166\u6309\u53F3\u9375\u3001\u624B\u6A5F\u9577\u6309\u5DE5\u5730\u4F4D\u7F6E\uFF0C\u9EDE\u6700\u4E0A\u9762\u7684\u6578\u5B57\u5373\u53EF\u8907\u88FD\u7D93\u7DEF\u5EA6\u3002</p>
      </div>
      <div class="card" id="gapCard" style="display:none">
        <h2>\u9084\u6C92\u6709\u5EA7\u6A19\u7684\u6848\u5834 <span id="gapN" class="muted"></span></h2>
        <p class="muted" style="margin-top:0">\u4EBA\u6613\u90E8\u9580\u540D\u7A31\u6216\u54E1\u5DE5\u4EBA\u54E1\u8CC7\u6599\u586B\u7684\u6848\u5834\uFF0C\u5DE5\u5730\u8868\u88E1\u627E\u4E0D\u5230\u5C0D\u61C9\u7684\uFF08\u540D\u7A31\u76F8\u8FD1\u7684\u6703\u81EA\u52D5\u8996\u70BA\u540C\u4E00\u500B\uFF09\u3002\u6309\u300C\u52A0\u5EA7\u6A19\u300D\u5E36\u5230\u4E0A\u9762\u586B\u7D93\u7DEF\u5EA6\uFF1B\u4E0D\u662F\u6848\u5834\u7684\u6309\u300C\u4E0D\u662F\u6848\u5834\u300D\u5C31\u4E0D\u6703\u518D\u51FA\u73FE\u3002\u6BCF\u5929\u65E9\u4E0A\u81EA\u52D5\u6AA2\u67E5\uFF0C\u6709\u65B0\u7684\u6703\u8A18\u5728\u64CD\u4F5C\u7D00\u9304\u3002</p>
        <div class="scroll"><table><thead><tr><th>\u540D\u7A31</th><th>\u4F86\u6E90</th><th>\u4EBA\u6578</th><th>\u7B2C\u4E00\u6B21\u767C\u73FE</th><th></th></tr></thead><tbody id="gapRows"></tbody></table></div>
      </div>
      <div class="card">
        <h2>\u6279\u6B21\u532F\u5165\u5DE5\u5730</h2>
        <div class="row" style="margin:0 0 8px"><label>\u4EBA\u6613\u532F\u51FA\u7684\u6253\u5361\u5730\u9EDE\u6A94\uFF08Excel\uFF0FCSV\uFF09<input type="file" id="bFile" accept=".xlsx,.xls,.csv"></label></div>
        <p class="muted" style="margin:0 0 8px">\u4EBA\u6613\u5F8C\u53F0\u532F\u51FA GPS \u6253\u5361\u5730\u9EDE\u5F8C\u76F4\u63A5\u9078\u6A94\uFF0C\u6703\u81EA\u52D5\u8B80\u51FA\u540D\u7A31\u3001\u7DEF\u5EA6\u3001\u7D93\u5EA6\u3001\u7BC4\u570D\u4E26\u5E36\u5230\u4E0B\u9762\u9810\u89BD\u3002\u540C\u540D\u7684\u5DE5\u5730\u53EA\u66F4\u65B0\u5EA7\u6A19\uFF0C\u4E0D\u6703\u522A\u9664\u4EFB\u4F55\u5DE5\u5730\u3002</p>
        <p class="muted" style="margin-top:0">\u4E00\u884C\u4E00\u500B\u5DE5\u5730\uFF1A<code>\u540D\u7A31, \u7DEF\u5EA6, \u7D93\u5EA6</code>\uFF0C\u6700\u5F8C\u53EF\u4EE5\u518D\u52A0\u7BC4\u570D\u516C\u5C3A\u6578\u3002\u53EF\u4EE5\u5F9E Excel \u6574\u584A\u8907\u88FD\u8CBC\u4E0A\uFF08\u540D\u7A31\u3001\u7DEF\u5EA6\u3001\u7D93\u5EA6\u5404\u4E00\u6B04\uFF09\u3002\u540D\u7A31\u5DF2\u5B58\u5728\u7684\u6703\u66F4\u65B0\u5EA7\u6A19\u3002<br>\u4F8B\uFF1A<code>\u9060\u96C4\u5927\u672A\u4F86, 25.078484, 121.375648</code>\u3000\u6216\u3000<code>\u667A\u532F\u5B78 25.046745,121.389753 300</code></p>
        <textarea id="bText" placeholder="\u9060\u96C4\u5927\u672A\u4F86, 25.078484, 121.375648&#10;\u91D1\u6377\u5E02, 25.046637, 121.384414, 250"></textarea>
        <div class="row" style="margin-top:10px">
          <label>\u6C92\u5BEB\u7BC4\u570D\u6642\u9810\u8A2D\uFF08\u516C\u5C3A\uFF09<input id="bRadius" type="number" value="200" style="width:100px"></label>
          <button id="bParse">\u9810\u89BD</button>
          <button class="primary" id="bGo" disabled>\u78BA\u8A8D\u532F\u5165</button>
        </div>
        <div class="msg" id="bMsg"></div>
        <div class="scroll" id="bPrev" style="display:none;margin-top:8px"><table><thead><tr><th>#</th><th>\u540D\u7A31</th><th>\u7D93\u7DEF\u5EA6</th><th>\u7BC4\u570D</th><th>\u72C0\u614B</th></tr></thead><tbody id="bRows"></tbody></table></div>
      </div>
      <div class="card"><table><thead><tr><th>\u5DE5\u5730</th><th>\u7D93\u7DEF\u5EA6</th><th>\u7BC4\u570D</th><th></th></tr></thead><tbody id="sRows"></tbody></table></div>
    </section>

    <!-- \u5B9A\u4F4D\u7D00\u9304 -->
    <section class="sec" id="s-ping">
      <div class="card"><div class="row">
        <label>\u65E5\u671F<input type="date" id="pDate"></label>
        <button class="primary" id="pLoad">\u67E5\u8A62</button>
      </div></div>
      <div class="card scroll"><table><thead><tr><th>\u6642\u9593</th><th>\u59D3\u540D</th><th>\u5C0D\u61C9\u4E0A\u73ED\u5730\u9EDE</th><th>\u4F4D\u7F6E</th><th>\u8AA4\u5DEE</th><th>IP</th></tr></thead><tbody id="pRows"></tbody></table></div>
    </section>

    <!-- \u5B89\u5353 App \u4EBA\u54E1\u5B9A\u4F4D -->
    <section class="sec" id="s-app">
      <div class="card">
        <div class="row"><button class="primary" id="aLoad">\u91CD\u65B0\u6574\u7406</button><span class="muted" id="aMsg"></span></div>
        <p class="muted" style="margin:8px 0 0">\u5217\u51FA\u6709\u5B89\u88DD\u5B89\u5353 App \u4E26\u7D81\u5B9A\u7684\u4EBA\u3002\u6309\u59D3\u540D\u53EF\u770B\u4ED6\u7576\u5929\u7684\u5B9A\u4F4D\u8ECC\u8DE1\u8207\u5730\u5716\u3002<br>\u300C\u7ACB\u5373\u5B9A\u4F4D\u300D\uFF1A\u53EA\u5728\u4ED6\u7684\u4E0A\u73ED\u6642\u6BB5\uFF08\u5B9A\u6642\u5B9A\u4F4D\u7684\u7B2C\u4E00\u500B\u5230\u6700\u5F8C\u4E00\u500B\u6642\u9593\uFF09\u53EF\u4EE5\u6309\uFF1B\u5B89\u5353 App \u7D04 10 \u5206\u9418\u5167\u56DE\u5831\uFF0CiPhone \u6377\u5F91\u5728\u4E0B\u500B\u6574\u9EDE\uFF08\u6216\u4ED6\u6253\u958B LINE \u6642\uFF09\u56DE\u5831\u3002</p>
        <div class="scroll" style="margin-top:8px"><table>
          <thead><tr><th>\u59D3\u540D</th><th>\u54E1\u7DE8</th><th>\u5B9A\u6642\u5B9A\u4F4D</th><th>\u6700\u5F8C\u5B9A\u4F4D</th><th>\u4F4D\u7F6E</th><th>App</th><th>\u7ACB\u5373\u5B9A\u4F4D</th></tr></thead>
          <tbody id="aRows"></tbody>
        </table></div>
      </div>
      <div class="card">
        <div class="row"><h2 style="margin:0 auto 0 0">\u61C9\u8FFD\u8E64\u540D\u55AE\uFF08\u5E79\u90E8\u30FB\u6A5F\u52D5\uFF09</h2><button id="tkLoad">\u91CD\u65B0\u6574\u7406</button></div>
        <p class="muted" style="margin:6px 0 8px">\u4F9D\u4EBA\u4E8B\u540D\u518A\u8077\u7A31\u81EA\u52D5\u5217\u5165\uFF1A\u7D93\u7406\u3001\u5354\u7406\u3001\u8944\u7406\u3001\u7763\u5C0E\u3001\u526F\u7406\uFF08\u5E73\u65E5 9\u300112\u300118 \u9EDE\u81EA\u52D5\u5B9A\u4F4D\uFF0C9\uFF5E18 \u9EDE\u53EF\u7ACB\u5373\u5B9A\u4F4D\uFF09\uFF1B\u8077\u7A31\u542B\u300C\u6A5F\u52D5\u300D\uFF08\u4F9D\u73ED\u8868\uFF0C\u6BCF\u73ED\u81EA\u52D5\u5B9A\u4F4D 3 \u6B21\uFF0C\u4E0A\u73ED\u6642\u6BB5\u53EF\u7ACB\u5373\u5B9A\u4F4D\uFF09\u3002\u53EA\u5728\u4E0A\u73ED\u6642\u6BB5\u5B9A\u4F4D\u3002\u9084\u6C92\u88DD App \u7684\u8981\u8ACB\u4ED6\u5B89\u88DD\uFF0C\u624D\u6293\u5F97\u5230\u4F4D\u7F6E\u3002</p>
        <div class="stats" id="tkStats"></div>
        <div class="scroll"><table><thead><tr><th>\u985E\u5225</th><th>\u54E1\u7DE8</th><th>\u59D3\u540D</th><th>\u8077\u7A31</th><th>\u90E8\u9580\uFF0F\u6848\u5834</th><th>\u8FFD\u8E64\u65B9\u5F0F</th><th>\u72C0\u614B</th><th>\u6700\u5F8C\u5B9A\u4F4D</th></tr></thead><tbody id="tkRows"></tbody></table></div>
      </div>
      <div class="card" id="aDetail" style="display:none">
        <div class="row">
          <h2 id="aName" style="margin:0 auto 0 0"></h2>
          <label>\u65E5\u671F<input type="date" id="aDate"></label>
          <button class="primary" id="aDay">\u67E5\u8A62</button>
        </div>
        <iframe id="aMap" style="width:100%;height:340px;border:0;border-radius:10px;margin-top:10px;background:#eef2f1" loading="lazy" referrerpolicy="no-referrer"></iframe>
        <div class="scroll" style="margin-top:8px"><table><thead><tr><th>\u6642\u9593</th><th>\u5C0D\u61C9\u4E0A\u73ED\u5730\u9EDE</th><th>\u4F4D\u7F6E</th><th>\u8AA4\u5DEE</th></tr></thead><tbody id="aPings"></tbody></table></div>
      </div>
    </section>
  </div>
</main>

<script>
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var KEY = ''; try { KEY = sessionStorage.getItem('ck_admin') || ''; } catch (e) {}
  var SITES = [], SHIFTS = [], EMPS = [];

  function api(path, data) {
    var opt = { headers: { 'X-Admin-Key': KEY, 'Content-Type': 'application/json' } };
    if (data !== undefined) { opt.method = 'POST'; opt.body = JSON.stringify(data); }
    return fetch('/api/admin' + path, opt).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (r.status === 401) { logout('\u5BC6\u78BC\u932F\u8AA4'); throw new Error('401'); }
        if (!r.ok) { var e = new Error(d.error || ('HTTP ' + r.status)); e.data = d; throw e; }
        return d;
      });
    });
  }
  function el(tag, text, cls) { var e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; }
  function td(tr, content) { var c = el('td'); if (content instanceof Node) c.appendChild(content); else if (content != null) c.textContent = content; tr.appendChild(c); return c; }
  function msg(id, text, kind) { $(id).textContent = text || ''; $(id).className = 'msg ' + (kind || ''); }
  function mapLink(lat, lng, text) { var a = el('a', text); a.href = 'https://www.google.com/maps?q=' + lat + ',' + lng; a.target = '_blank'; a.rel = 'noopener'; return a; }
  function today() { return new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10); }
  function confirmBtn(label, cls, fn) { var b = el('button', label, 'sm ' + (cls || '')); b.onclick = function () { if (b.dataset.c !== '1') { b.dataset.c = '1'; b.textContent = '\u78BA\u5B9A\uFF1F'; setTimeout(function () { b.dataset.c = ''; b.textContent = label; }, 4000); return; } fn(); }; return b; }
  function copyText(t, cb) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(cb, function () { var x = el('textarea'); x.value = t; document.body.appendChild(x); x.select(); try { document.execCommand('copy'); } catch (e) {} x.remove(); cb(); }); }
  function err(id) { return function (e) { if (e.message !== '401') msg(id, e.message, 'err'); }; }

  // ---------- \u767B\u5165 ----------
  function logout(m) { KEY = ''; try { sessionStorage.removeItem('ck_admin'); } catch (e) {} $('app').style.display = 'none'; $('login').style.display = ''; $('loginMsg').textContent = m || ''; }
  $('loginBtn').onclick = function () { KEY = $('key').value; api('/sites').then(function () { try { sessionStorage.setItem('ck_admin', KEY); } catch (e) {} enter(); }).catch(function () {}); };
  $('key').onkeydown = function (e) { if (e.key === 'Enter') $('loginBtn').click(); };
  function enter() { $('login').style.display = 'none'; $('app').style.display = ''; refreshBase().then(function () { tab('report'); }); }
  function refreshBase() {
    return Promise.all([api('/sites'), api('/shifts'), api('/employees')]).then(function (r) { SITES = r[0].sites; SHIFTS = r[1].shifts; EMPS = r[2].employees; buildNoMap(); });
  }
  // \u6240\u6709\u5206\u9801\uFF08\u5305\u542B\u4EE5\u5F8C\u65B0\u589E\u7684\uFF09\uFF1A\u8868\u683C\u88E1\u53EA\u8981\u51FA\u73FE\u54E1\u5DE5\u59D3\u540D\uFF0C\u5C31\u5728\u65C1\u908A\u5C0F\u5B57\u6A19\u4E0A\u54E1\u7DE8\uFF1B\u6C92\u6709\u54E1\u7DE8\u6A19\u300C\u672A\u7DE8\u300D
  var NOMAP = {};
  function buildNoMap() { NOMAP = {}; EMPS.forEach(function (e) { if (e.active) NOMAP[e.name] = e.emp_no || ''; }); tagNames(document.getElementById('app')); }
  function tagNames(root) {
    if (!root || !root.querySelectorAll) return;
    var cells = Array.prototype.slice.call(root.querySelectorAll('td, .name'));
    if (root.matches && root.matches('td, .name')) cells.push(root);
    cells.forEach(function (c) {
      if (c.dataset.no || c.children.length || !c.textContent || c.closest('#s-staff, #s-emp')) return;
      var n = c.textContent.trim(); if (!(n in NOMAP)) return;
      c.dataset.no = '1';
      var sm = document.createElement('small'); sm.textContent = NOMAP[n] || '\u672A\u7DE8'; sm.style.cssText = 'margin-left:5px;font-size:11px;color:' + (NOMAP[n] ? 'var(--muted,#6b7280)' : '#b91c1c');
      c.appendChild(sm);
    });
  }
  new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (nd) { if (nd.nodeType === 1 && nd.tagName !== 'SMALL') tagNames(nd); }); }); })
    .observe(document.body, { childList: true, subtree: true });

  // ---------- \u5206\u9801 ----------
  var loaders = {};
  function tab(t) {
    Array.prototype.forEach.call($('tabs').children, function (b) { if (b.dataset.t) b.className = b.dataset.t === t ? 'on' : ''; });
    var sec = t === 'paycalc' ? 'pay' : t;
    ['today', 'msg', 'req', 'report', 'sched', 'emp', 'staff', 'pf', 'lab', 'hr', 'shift', 'site', 'ping', 'app', 'audit', 'pay', 'att', 'ins'].forEach(function (s) { $('s-' + s).style.display = s === sec ? 'block' : 'none'; });
    if (loaders[t]) loaders[t]();
  }
  Array.prototype.forEach.call($('tabs').children, function (b) { if (b.dataset.t) b.onclick = function () { tab(b.dataset.t); }; });

  // ---------- \u54E1\u5DE5\u51FA\u52E4\u7D00\u9304\uFF08\u8207\u624B\u6A5F\u300C\u6211\u7684\u51FA\u52E4\u7D00\u9304\u300D\u76F8\u540C\uFF09----------
  function attOpen(id, name) {
    var ov = el('div'); ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:50;overflow:auto;padding:24px 12px';
    var card = el('div'); card.style.cssText = 'background:#fff;max-width:900px;margin:0 auto;border-radius:12px;padding:14px';
    var bar = el('div', null, 'row'), mo = el('input'); mo.type = 'month'; mo.value = today().slice(0, 7); var close = el('button', '\u95DC\u9589');
    bar.appendChild(el('b', name + ' \u7684\u51FA\u52E4\u7D00\u9304')); bar.appendChild(mo); bar.appendChild(close); var info = el('div', '', 'muted'); var box = el('div'); box.className = 'scroll';
    card.appendChild(bar); card.appendChild(info); card.appendChild(box); ov.appendChild(card); document.body.appendChild(ov);
    close.onclick = function () { document.body.removeChild(ov); }; ov.onclick = function (e) { if (e.target === ov) close.onclick(); };
    var load = function () {
      box.innerHTML = '\u8B80\u53D6\u4E2D\u2026';
      api('/emp-attendance?id=' + id + '&month=' + mo.value).then(function (d) {
        info.textContent = d.month + '\uFF1A\u6709\u6253\u5361 ' + d.summary.punchDays + ' \u5929\u3001\u8ACB\u5047 ' + d.summary.leaveDays + ' \u5929';
        var t = el('table'), h = el('tr'); ['\u65E5\u671F', '\u73ED\u5225', '\u4E0A\u73ED', '\u4E0B\u73ED', '\u8ACB\u5047', '\u88DC\u5361', '\u5916\u51FA', '\u7C3D\u5230', '\u5831\u73ED'].forEach(function (x) { h.appendChild(el('th', x)); }); t.appendChild(h);
        d.days.forEach(function (x) { var tr = el('tr');
          [x.date, x.shift, x.in ? x.in.time + ' ' + x.in.at : '\u2014', x.out ? x.out.time + ' ' + x.out.at : '\u2014', x.leave, x.fix.join('\u3001'), x.outs.join('\u3001'),
            x.checks.map(function (c) { return c.time + ' ' + c.at; }).join('\u3001'), x.reports.map(function (r) { return r.time + ' ' + (r.place ? r.place + '\uFF0F' : '') + r.at; }).join('\u3001')].forEach(function (v) { td(tr, v || ''); }); t.appendChild(tr); });
        box.innerHTML = ''; box.appendChild(d.days.length ? t : el('div', '\u9019\u500B\u6708\u6C92\u6709\u7D00\u9304', 'muted'));
      }).catch(function (e) { box.textContent = e.message; });
    };
    mo.onchange = load; load();
  }

  // ---------- \u4EBA\u54E1\u8CC7\u6599\u8868\uFF1A\u67E5\u770B\u3001PDF \u7559\u6A94 ----------
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pfSheet(r, h) { // h\uFF1A\u67D0\u4E00\u6B21\u586B\u5BEB\u7684\u5167\u5BB9\uFF08\u6B77\u6B21\u7559\u5E95\uFF09\uFF1B\u6C92\u6709\u5C31\u7528\u6700\u65B0\u8CC7\u6599
    h = h || { dept: r.dept, title: r.title, site: r.site, phone: r.phone, email: r.email, address: r.address, hire: r.hire_date, al: r.al_used, payType: r.pay_type, pay: r.pay_amount, lab: r.labor_ins, hea: r.health_ins, at: r.updated };
    var row = function (k, v) { return '<tr><th style="width:150px;background:#f3f5f4;text-align:left;padding:9px 12px;border:1px solid #9aa5a1;font-weight:600">' + k + '</th><td style="padding:9px 12px;border:1px solid #9aa5a1">' + esc(v) + '</td></tr>'; };
    var sec = function (t) { return '<tr><td colspan="2" style="background:#0f766e;color:#fff;font-weight:700;padding:7px 12px;border:1px solid #0f766e">' + t + '</td></tr>'; };
    var money = function (v) { return v ? Number(v).toLocaleString() + ' \u5143' : '\uFF08\u672A\u586B\uFF09'; };
    return '<div style="font-family:\\'PingFang TC\\',\\'Noto Sans TC\\',\\'Microsoft JhengHei\\',sans-serif;color:#111;width:720px;padding:36px 37px;background:#fff">'
      + '<div style="text-align:center;font-size:24px;font-weight:700;letter-spacing:2px">\u6D2A\u82F1\u7269\u696D\u96C6\u5718\u3000\u4EBA\u54E1\u8CC7\u6599\u8868</div>'
      + '<div style="text-align:right;font-size:13px;color:#444;margin:10px 0 6px">\u586B\u5BEB\u6642\u9593\uFF1A' + esc(h.at || '') + '</div>'
      + '<table style="width:100%;border-collapse:collapse;font-size:15px">'
      + sec('\u57FA\u672C\u8CC7\u6599') + row('\u59D3\u540D', r.name) + row('\u54E1\u5DE5\u7DE8\u865F', r.emp_no || '') + row('\u8EAB\u5206\u8B49\u9A57\u8B49', r.hasId ? '\u5DF2\u9A57\u8B49\u672C\u4EBA\uFF08\u7CFB\u7D71\u4E0D\u4FDD\u5B58\u865F\u78BC\uFF09' : '\u672A\u9A57\u8B49')
      + row('\u624B\u6A5F', h.phone) + row('\u901A\u8A0A\u5730\u5740', h.address) + row('Email', h.email || '\uFF08\u672A\u586B\uFF09')
      + sec('\u4EFB\u8077\u8CC7\u6599') + row('\u90E8\u9580', h.dept) + row('\u8077\u7A31', h.title) + row('\u6848\u5834', h.site) + row('\u5165\u8077\u65E5', h.hire || h.hire_date || '') + row('\u4ECA\u5E74\u5DF2\u4F11\u7279\u4F11', h.al == null ? '' : h.al + ' \u5929')
      + sec('\u85AA\u8CC7\u30FB\u52DE\u5065\u4FDD') + row('\u85AA\u8CC7\u65B9\u5F0F', h.payType || '\u4E0D\u77E5\u9053') + row('\u85AA\u8CC7\u91D1\u984D', money(h.pay)) + row('\u52DE\u4FDD\u6295\u4FDD\u85AA\u8CC7', money(h.lab)) + row('\u5065\u4FDD\u6295\u4FDD\u85AA\u8CC7', money(h.hea))
      + '</table>'
      + '<div style="margin-top:16px;padding:12px 14px;border:1px solid #9aa5a1;font-size:14px;line-height:1.7">\u8072\u660E\uFF1A\u672C\u4EBA\u78BA\u8A8D\u4EE5\u4E0A\u8CC7\u6599\u7686\u771F\u5BE6\u586B\u5BEB\uFF0C\u586B\u5BEB\u5167\u5BB9\u4F5C\u70BA\u516C\u53F8\u4EBA\u4E8B\u3001\u85AA\u8CC7\u8207\u52DE\u5065\u4FDD\u6838\u5C0D\u4F9D\u64DA\uFF0C\u5982\u6709\u4E0D\u5BE6\u7531\u586B\u5BEB\u4EBA\u81EA\u884C\u8CA0\u8CAC\u3002<br>\u2611 \u5DF2\u65BC ' + esc(h.at || '') + ' \u5728\u624B\u6A5F\u4E0A\u52FE\u9078\u78BA\u8A8D\u4E26\u9001\u51FA\uFF08' + esc(r.name) + '\uFF09</div>'
      + '<div style="margin-top:10px;font-size:12px;color:#666;text-align:right">\u6D2A\u82F1\u5925\u4F34\u7CFB\u7D71\u7559\u6A94\u3000\u5217\u5370\u65E5\u671F ' + today() + '</div></div>';
  }
  function loadScript(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = function () { rej(new Error('PDF \u5143\u4EF6\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u7DB2\u8DEF')); }; document.head.appendChild(s); }); }
  function loadPdfLibs() {
    var a = window.html2canvas ? Promise.resolve() : loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
    var b = window.jspdf ? Promise.resolve() : loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
    return Promise.all([a, b]);
  }
  function sheetPdf(html) { // \u56DE\u50B3 jsPDF \u7269\u4EF6\uFF08A4 \u76F4\u5F0F\uFF09
    var box = document.createElement('div'); box.style.cssText = 'position:fixed;left:-10000px;top:0'; box.innerHTML = html; document.body.appendChild(box);
    return html2canvas(box.firstChild, { scale: 2, backgroundColor: '#ffffff' }).then(function (cv) {
      document.body.removeChild(box);
      var pdf = new jspdf.jsPDF({ unit: 'mm', format: 'a4' }), w = 210, h = cv.height * w / cv.width;
      pdf.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, w, Math.min(h, 297)); return pdf;
    });
  }
  var pfName = function (r, h) { return '\u4EBA\u54E1\u8CC7\u6599\u8868_' + r.name + (r.emp_no ? '_' + r.emp_no : '') + '_' + String((h && h.at) || r.updated || today()).slice(0, 10) + '.pdf'; };
  function pfOpen(r) {
    var ov = el('div'); ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:50;overflow:auto;padding:24px 12px';
    var card = el('div'); card.style.cssText = 'background:#fff;max-width:820px;margin:0 auto;border-radius:12px;padding:14px';
    var bar = el('div', null, 'row'); var sel = el('select'); var dl = el('button', '\u4E0B\u8F09 PDF', 'primary'); var close = el('button', '\u95DC\u9589');
    var view = el('div'); view.style.cssText = 'overflow:auto;border:1px solid #ddd;margin-top:10px';
    bar.appendChild(el('b', r.name + ' \u7684\u4EBA\u54E1\u8CC7\u6599\u8868')); bar.appendChild(el('span', '\u3000\u7248\u672C\uFF1A')); bar.appendChild(sel); bar.appendChild(dl); bar.appendChild(close);
    card.appendChild(bar); card.appendChild(view); ov.appendChild(card); document.body.appendChild(ov);
    close.onclick = function () { document.body.removeChild(ov); }; ov.onclick = function (e) { if (e.target === ov) close.onclick(); };
    var hist = [];
    var draw = function () { var h = hist[sel.value] || null; view.innerHTML = pfSheet(r, h); };
    api('/profiles/history?id=' + r.id).then(function (d) {
      hist = d.rows; sel.innerHTML = '';
      hist.forEach(function (h, k) { var o = el('option', h.at + (k === 0 ? '\uFF08\u6700\u65B0\uFF09' : '')); o.value = k; sel.appendChild(o); });
      if (!hist.length) { var o = el('option', '\u6700\u65B0'); o.value = 0; sel.appendChild(o); }
      draw();
    }).catch(function () { draw(); });
    sel.onchange = draw;
    dl.onclick = function () { dl.disabled = true; dl.textContent = '\u7522\u751F\u4E2D\u2026'; var h = hist[sel.value] || null;
      loadPdfLibs().then(function () { return sheetPdf(pfSheet(r, h)); }).then(function (pdf) { saveBlob(pdf.output('blob'), pfName(r, h)); })
        .catch(function (e) { alert(e.message); }).then(function () { dl.disabled = false; dl.textContent = '\u4E0B\u8F09 PDF'; }); };
  }
  // ---------- \u4E0A\u50B3 Google \u96F2\u7AEF\u786C\u789F ----------
  var GD = { url: '', token: '' };
  function gCode(tok) {
    return ["// \u6D2A\u82F1\u5925\u4F34\uFF1A\u4EBA\u54E1\u8CC7\u6599\u8868\u5B58\u5230 Google \u96F2\u7AEF\u786C\u789F", "const TOKEN = '" + tok + "';", "const ROOT = '\u6D2A\u82F1\u4EBA\u54E1\u8CC7\u6599\u8868';", "",
      "function doPost(e) {", "  const d = JSON.parse(e.postData.contents);", "  if (d.token !== TOKEN) return out({ ok: false, error: '\u901A\u884C\u78BC\u4E0D\u5C0D' });",
      "  let f = folder(DriveApp.getRootFolder(), ROOT);", "  String(d.path || '').split('/').filter(String).forEach(function (p) { f = folder(f, p); });",
      "  const old = f.getFilesByName(d.name); while (old.hasNext()) old.next().setTrashed(true);",
      "  const file = f.createFile(Utilities.newBlob(Utilities.base64Decode(d.b64), 'application/pdf', d.name));", "  return out({ ok: true, url: file.getUrl() });", "}",
      "function doGet() { return out({ ok: true, ready: true }); }",
      "function folder(p, n) { const it = p.getFoldersByName(n); return it.hasNext() ? it.next() : p.createFolder(n); }",
      "function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }"].join('\\n');
  }
  function gLoad() { return api('/gdrive').then(function (d) { GD = d; $('pfGurl').value = d.url; $('pfGcode').value = d.token ? gCode(d.token) : '\uFF08\u6309\u300C\u5132\u5B58\u300D\u7522\u751F\u901A\u884C\u78BC\u5F8C\u6703\u51FA\u73FE\u7A0B\u5F0F\u78BC\uFF09'; $('pfUp').textContent = d.url ? '\u4E0A\u50B3\u5230 Google \u96F2\u7AEF\u786C\u789F' : '\u4E0A\u50B3\u5230 Google \u96F2\u7AEF\u786C\u789F\uFF08\u672A\u8A2D\u5B9A\uFF09'; }); }
  $('pfGset').onclick = function () { var bx = $('pfGbox'); bx.style.display = bx.style.display === 'none' ? 'block' : 'none'; if (bx.style.display === 'block') gLoad().then(function () { if (!GD.token) api('/gdrive', { url: '' }).then(gLoad); }); };
  $('pfGcopy').onclick = function () { $('pfGcode').select(); try { navigator.clipboard.writeText($('pfGcode').value); } catch (e) { document.execCommand('copy'); } $('pfGmsg').textContent = '\u5DF2\u8907\u88FD'; };
  $('pfGsave').onclick = function () { api('/gdrive', { url: $('pfGurl').value.trim() }).then(function () { $('pfGmsg').textContent = '\u5DF2\u5132\u5B58'; return gLoad(); }).catch(function (e) { $('pfGmsg').textContent = e.message; }); };
  function blobB64(blob) { return new Promise(function (res) { var fr = new FileReader(); fr.onload = function () { res(String(fr.result).split(',')[1]); }; fr.readAsDataURL(blob); }); }
  $('pfUp').onclick = function () {
    gLoad().then(function () {
      if (!GD.url) { $('pfGbox').style.display = 'block'; alert('\u8ACB\u5148\u5B8C\u6210\u300C\u96F2\u7AEF\u8A2D\u5B9A\u300D'); return; }
      var all = PF.filter(function (r) { return r.updated; }), fresh = all.filter(function (r) { return !r.gdrive_ms || r.gdrive_ms < r.updated_ms; });
      if (!all.length) { alert('\u9084\u6C92\u6709\u4EBA\u586B\u8CC7\u6599'); return; }
      var list = fresh.length && !confirm('\u6709 ' + fresh.length + ' \u4EFD\u65B0\u7684\uFF0F\u6709\u66F4\u65B0\u7684\u8CC7\u6599\u8868\u3002\\n\u6309\u300C\u78BA\u5B9A\u300D\u53EA\u4E0A\u50B3\u9019\u4E9B\uFF1B\u6309\u300C\u53D6\u6D88\u300D\u6539\u6210\u5168\u90E8 ' + all.length + ' \u4EFD\u91CD\u65B0\u4E0A\u50B3\u3002') ? all : (fresh.length ? fresh : all);
      var b = $('pfUp'); b.disabled = true; var ok = 0, bad = [], k = 0;
      return loadPdfLibs().then(function () {
        var next = function () {
          if (k >= list.length) return;
          var r = list[k++]; b.textContent = '\u4E0A\u50B3\u4E2D ' + k + '\uFF0F' + list.length;
          return sheetPdf(pfSheet(r)).then(function (pdf) { return blobB64(pdf.output('blob')); })
            .then(function (b64) { return api('/gdrive/upload', { empId: r.id, path: r.dept || r.st_dept || '\u672A\u586B\u90E8\u9580', name: pfName(r), b64: b64 }); })
            .then(function () { ok++; }, function (e) { bad.push(r.name + '\uFF1A' + e.message); }).then(next);
        };
        return next();
      }).then(function () { alert('\u4E0A\u50B3\u5B8C\u6210\uFF1A\u6210\u529F ' + ok + ' \u4EFD' + (bad.length ? '\\n\u5931\u6557\uFF1A\\n' + bad.slice(0, 10).join('\\n') : '')); loaders.pf(); })
        .catch(function (e) { alert(e.message); }).then(function () { b.disabled = false; b.textContent = '\u4E0A\u50B3\u5230 Google \u96F2\u7AEF\u786C\u789F'; });
    });
  };
  function saveBlob(blob, name) { var a = el('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { document.body.removeChild(a); }, 1000); }

  $('pfZip').onclick = function () {
    var list = PF.filter(function (r) { return r.updated; }); if (!list.length) { alert('\u9084\u6C92\u6709\u4EBA\u586B\u8CC7\u6599'); return; }
    var b = $('pfZip'); b.disabled = true;
    var zipLib = window.JSZip ? Promise.resolve() : loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
    Promise.all([loadPdfLibs(), zipLib]).then(function () {
      var zip = new JSZip(), k = 0;
      var next = function () {
        if (k >= list.length) return zip.generateAsync({ type: 'blob' });
        var r = list[k++]; b.textContent = '\u7522\u751F\u4E2D ' + k + '\uFF0F' + list.length;
        return sheetPdf(pfSheet(r)).then(function (pdf) { zip.file((r.dept || r.st_dept || '\u672A\u586B\u90E8\u9580').replace(/[\\\\/:*?"<>|]/g, '_') + '/' + pfName(r), pdf.output('blob')); return next(); });
      };
      return next();
    }).then(function (blob) { saveBlob(blob, '\u4EBA\u54E1\u8CC7\u6599\u8868_\u5168\u90E8_' + today() + '.zip'); })
      .catch(function (e) { alert(e.message); }).then(function () { b.disabled = false; b.textContent = '\u5168\u90E8\u8CC7\u6599\u8868 PDF\uFF08ZIP\uFF09'; });
  };

  // ---------- \u52DE\u6AA2\u8CC7\u6599 ----------
  $('labMonth').value = today().slice(0, 7);
  $('labGo').onclick = function () {
    var m = $('labMonth').value; if (!m) return; $('labGo').disabled = true; $('labMsg').textContent = '\u6574\u7406\u4E2D\u2026';
    Promise.all([loadXLSX(), api('/labor-pack?log=1&month=' + m), api('/profiles')]).then(function (res) {
      var d = res[1], pf = res[2].rows, wb = XLSX.utils.book_new();
      var add = function (name, head, rows, w) { var ws = XLSX.utils.aoa_to_sheet([head].concat(rows.length ? rows : [['\uFF08\u672C\u671F\u7121\u8CC7\u6599\uFF09']])); ws['!cols'] = head.map(function (h, k) { return { wch: (w && w[k]) || Math.max(8, String(h).length * 2 + 2) }; }); XLSX.utils.book_append_sheet(wb, ws, name); };
      var ST = { ok: '\u6B63\u5E38', late: '\u9072\u5230', missing: '\u672A\u6253\u5361', pending: '\u5C1A\u672A\u5230\u6642', leave: '\u8ACB\u5047' };
      var how = function (x) { return !x ? '' : x.manual ? '\u88DC\u5361' : x.btn ? '\u6309' + (x.btn === 'in' ? '\u4E0A\u73ED' : x.btn === 'out' ? '\u4E0B\u73ED' : '\u7C3D\u5230') : '\u81EA\u52D5'; };
      add('\u8AAA\u660E', ['\u9805\u76EE', '\u5167\u5BB9'], [
        ['\u4E8B\u696D\u55AE\u4F4D', '\u6D2A\u82F1\u7269\u696D\u96C6\u5718'], ['\u8CC7\u6599\u671F\u9593', d.from + ' \uFF5E ' + d.to], ['\u7522\u51FA\u6642\u9593', d.at],
        ['\u8CC7\u6599\u4F86\u6E90', '\u6D2A\u82F1\u5925\u4F34\u6253\u5361\u7CFB\u7D71\uFF08\u624B\u6A5F\u5B9A\u4F4D\u6253\u5361\uFF0C\u7D00\u9304\u540C\u6B65\u4EBA\u6613 NUEIP\uFF09'],
        ['\u51FA\u52E4\u7D00\u9304', '\u9010\u65E5\u8A18\u8F09\u81F3\u5206\u9418\uFF1B\u300C\u6253\u5361\u65B9\u5F0F\u300D\uFF1A\u81EA\u52D5\uFF1D\u5728\u6848\u5834\u6253\u958B\u5373\u8A18\u9304\u3001\u6309\u4E0A\u73ED\uFF0F\u6309\u4E0B\u73ED\uFF1D\u672C\u4EBA\u6309\u9215\u3001\u88DC\u5361\uFF1D\u4E3B\u7BA1\u6838\u51C6\u4E4B\u88DC\u767B'],
        ['\u4FDD\u5B58', '\u4F9D\u52DE\u52D5\u57FA\u6E96\u6CD5\u7B2C 30 \u689D\u4FDD\u5B58\u4E94\u5E74\uFF1B\u7CFB\u7D71\u7D00\u9304\u4E0D\u81EA\u52D5\u522A\u9664'],
        ['\u53E6\u9644', '\u52A0\u73ED\u6642\u6578\u3001\u5DE5\u8CC7\u6E05\u518A\u3001\u52DE\u5065\u4FDD\u6295\u4FDD\u660E\u7D30\u7531\u4EBA\u6613\uFF08NUEIP\uFF09\u532F\u51FA']], [12, 90]);
      add('\u51FA\u52E4\u7D00\u9304', ['\u65E5\u671F', '\u54E1\u7DE8', '\u59D3\u540D', '\u6848\u5834', '\u73ED\u5225', '\u8868\u5B9A\u4E0A\u73ED', '\u8868\u5B9A\u4E0B\u73ED', '\u4E0A\u73ED\u6253\u5361', '\u4E0A\u73ED\u65B9\u5F0F', '\u4E0A\u73ED\u5730\u9EDE', '\u4E0A\u73ED\u72C0\u614B', '\u9072\u5230(\u5206)', '\u4E0B\u73ED\u6253\u5361', '\u4E0B\u73ED\u65B9\u5F0F', '\u4E0B\u73ED\u5730\u9EDE', '\u4E0B\u73ED\u72C0\u614B', '\u8ACB\u5047'],
        d.report.map(function (r) { var i = r.in || {}, o = r.out || {};
          return [r.date, r.empNo || '', r.name, r.site || '', r.shift || '', r.code ? r.start : '', r.code ? r.end : '', i.time || '', how(r.in), r.in ? (i.at || '\u4E0D\u5728\u6848\u5834') : '', ST[r.inStatus] || (r.in ? '\u6709\u6253\u5361' : ''), i.lateMin || '', o.time || '', how(r.out), r.out ? (o.at || '\u4E0D\u5728\u6848\u5834') : '', ST[r.outStatus] || (r.out ? '\u6709\u6253\u5361' : ''), r.leave || '']; }),
        [11, 8, 10, 16, 10, 9, 9, 9, 9, 16, 9, 8, 9, 9, 16, 9, 14]);
      add('\u8ACB\u5047\u7D00\u9304', ['\u54E1\u7DE8', '\u59D3\u540D', '\u5047\u5225', '\u958B\u59CB\u65E5\u671F', '\u7D50\u675F\u65E5\u671F', '\u6642\u6BB5', '\u539F\u56E0', '\u7533\u8ACB\u6642\u9593', '\u6838\u51C6\u4EBA', '\u6838\u51C6\u6642\u9593'],
        d.leaves.map(function (r) { return [r.emp_no || '', r.name, r.leave_type || '', r.date, r.date_to || r.date, r.time ? r.time + '\u2013' + r.time_to : '\u6574\u5929', r.reason || '', r.created, r.decided_by || '', r.decided || '']; }));
      add('\u88DC\u5361\u7D00\u9304', ['\u54E1\u7DE8', '\u59D3\u540D', '\u65E5\u671F', '\u4E0A\uFF0F\u4E0B\u73ED', '\u88DC\u767B\u6642\u9593', '\u539F\u56E0', '\u7533\u8ACB\u6642\u9593', '\u7533\u8ACB\u6642\u4F4D\u7F6E', '\u6838\u51C6\u4EBA', '\u6838\u51C6\u6642\u9593'],
        d.fixes.map(function (r) { return [r.emp_no || '', r.name, r.date, r.io === 'in' ? '\u4E0A\u73ED' : '\u4E0B\u73ED', r.time || '', r.reason || '', r.created, r.at || (r.lat != null ? '\u4E0D\u5728\u6848\u5834' : '\u6C92\u6709\u5B9A\u4F4D'), r.decided_by || '', r.decided || '']; }));
      add('\u5916\u51FA\u7D00\u9304', ['\u54E1\u7DE8', '\u59D3\u540D', '\u65E5\u671F', '\u6642\u6BB5', '\u5730\u9EDE', '\u4E8B\u7531', '\u6838\u51C6\u4EBA', '\u5B9A\u4F4D\u6BD4\u5C0D'],
        d.outs.map(function (r) { return [r.emp_no || '', r.name, r.date, (r.time || '') + '\u2013' + (r.time_to || ''), r.leave_type || '', r.reason || '', r.decided_by || '', r.check ? r.check.text : '']; }));
      add('\u5831\u73ED\u7D00\u9304', ['\u65E5\u671F', '\u6642\u9593', '\u54E1\u7DE8', '\u59D3\u540D', '\u985E\u578B', '\u5730\u9EDE', '\u539F\u56E0\u8AAA\u660E', '\u5BE6\u969B\u4F4D\u7F6E', '\u5EA7\u6A19'],
        d.reports.map(function (r) { return [r.date, r.time, r.emp_no || '', r.name, r.type, r.place || '', r.note || '', (r.gps_site ? r.gps_site + ' ' : '') + (r.gps_addr || ''), r.lat != null ? r.lat + ',' + r.lng : '']; }));
      add('\u7279\u4F11\u7D71\u8A08', ['\u54E1\u7DE8', '\u59D3\u540D', '\u5165\u8077\u65E5', '\u61C9\u6709\u7279\u4F11\uFF08\u5929\uFF0C\u4F30\uFF09', '\u4ECA\u5E74\u5DF2\u4F11\uFF08\u81EA\u586B\uFF09', '\u4ECA\u5E74\u5DF2\u4F11\uFF08\u7CFB\u7D71\u6838\u51C6\uFF09', '\u5269\u9918\uFF08\u5929\uFF0C\u4F30\uFF09'],
        pf.map(function (r) { return [r.emp_no || '', r.name, r.hire_date || r.sys.hire || '', r.alEntitled == null ? '' : r.alEntitled, r.al_used == null ? '' : r.al_used, r.sys.alUsed == null ? '' : r.sys.alUsed, r.alLeft == null ? '' : r.alLeft]; }));
      add('\u4EBA\u54E1\u540D\u518A', ['\u54E1\u7DE8', '\u59D3\u540D', '\u90E8\u9580', '\u8077\u7A31', '\u6848\u5834', '\u5165\u8077\u65E5', '\u624B\u6A5F', '\u901A\u8A0A\u5730\u5740', 'Email', '\u8CC7\u6599\u586B\u5BEB\u6642\u9593'],
        pf.map(function (r) { return [r.emp_no || '', r.name, r.dept || r.st_dept || '', r.title || r.st_title || '', r.site || '', r.hire_date || r.sys.hire || '', r.phone || '', r.address || '', r.email || '', r.updated || '\u9084\u6C92\u586B']; }));
      XLSX.writeFile(wb, '\u52DE\u6AA2\u8CC7\u6599_\u6D2A\u82F1\u7269\u696D\u96C6\u5718_' + m + '.xlsx');
      $('labMsg').textContent = '\u5DF2\u532F\u51FA\uFF1A\u51FA\u52E4 ' + d.report.length + ' \u7B46\u3001\u8ACB\u5047 ' + d.leaves.length + ' \u7B46\u3001\u88DC\u5361 ' + d.fixes.length + ' \u7B46';
    }).catch(err('labMsg')).then(function () { $('labGo').disabled = false; });
  };

  // ---------- \u4EBA\u54E1\u8CC7\u6599\u7559\u5E95 ----------
  var PF = [];
  function pfPay(r) { return (r.pay_type || '') + (r.pay_amount ? ' ' + Number(r.pay_amount).toLocaleString() : ''); }
  function pfDraw() {
    var q = $('pfQ').value.trim(), only = $('pfOnlyMiss').checked, tb = $('pfRows'); tb.innerHTML = '';
    var rows = PF.filter(function (r) { return (!only || !r.updated) && (!$('pfOnlyDiff').checked || r.diffs.length) && (!q || [r.name, r.dept, r.st_dept, r.site, r.title].join(' ').indexOf(q) >= 0); });
    var done = PF.filter(function (r) { return r.updated; }).length;
    $('pfMsg').textContent = '\u5DF2\u586B ' + done + '\uFF0F' + PF.length + ' \u4EBA' + (q || only ? '\uFF0C\u986F\u793A ' + rows.length + ' \u4EBA' : '');
    rows.forEach(function (r) {
      var tr = el('tr'); td(tr, r.updated ? r.updated + (r.times > 1 ? '\uFF08\u7B2C ' + r.times + ' \u6B21\uFF09' : '') : el('span', '\u9084\u6C92\u586B', 'tag t-late'));
      td(tr, r.name); td(tr, r.emp_no || ''); td(tr, r.dept || r.st_dept || ''); td(tr, r.title || r.st_title || ''); td(tr, r.site || ''); td(tr, r.hire_date || ''); td(tr, (r.alEntitled == null ? '?' : r.alEntitled) + '\uFF0F' + (r.al_used == null ? (r.sys.alUsed == null ? '?' : r.sys.alUsed) : r.al_used) + '\uFF0F' + (r.alLeft == null ? '?' : r.alLeft) + ' \u5929'); td(tr, r.phone || ''); td(tr, r.address || ''); td(tr, r.email || '');
      td(tr, pfPay(r)); td(tr, r.labor_ins || ''); td(tr, r.health_ins || ''); td(tr, r.hasId ? '\u6709' : el('span', '\u7121', 'tag t-late')); td(tr, r.dev ? '\u5DF2\u7D81\u5B9A' : '\u672A\u7D81\u5B9A');
      var dc = el('div'); if (!r.updated) dc.textContent = ''; else if (!r.diffs.length) dc.appendChild(el('span', '\u4E00\u81F4', 'tag t-ok')); else r.diffs.forEach(function (x) { dc.appendChild(el('div', '\u26A0\uFE0F ' + x)); }); dc.style.minWidth = '240px'; dc.style.fontSize = '13px'; var dtd = el('td'); dtd.appendChild(dc); tr.insertBefore(dtd, tr.children[2]);
      var vt = el('td'); if (r.updated) { var vb = el('button', '\u67E5\u770B\uFF0FPDF', 'sm'); vb.onclick = function () { pfOpen(r); }; vt.appendChild(vb); }
      var ab = el('button', '\u51FA\u52E4\u7D00\u9304', 'sm'); ab.onclick = function () { attOpen(r.id, r.name); }; vt.appendChild(ab); tr.insertBefore(vt, tr.children[2]);
      tb.appendChild(tr);
    });
    if (!rows.length) { var tr = el('tr'); var c = td(tr, '\u6C92\u6709\u8CC7\u6599'); c.colSpan = 18; c.className = 'muted'; tb.appendChild(tr); }
  }
  var AL = null;
  function alLoad() {
    api('/al-settle').then(function (d) {
      AL = d; var tb = $('alDue'); tb.innerHTML = ''; $('alN').textContent = d.due.length ? '\u5F85\u8655\u7406 ' + d.due.length + ' \u4EBA' : '\u76EE\u524D\u6C92\u6709\u5F85\u8655\u7406';
      d.due.forEach(function (x) {
        var tr = el('tr'); td(tr, x.name); td(tr, x.emp_no || ''); td(tr, x.hire); td(tr, x.period_start + '\uFF5E' + x.period_end); td(tr, x.entitled + ' \u5929' + (x.defer ? '\uFF08\u542B\u905E\u5EF6 ' + x.defer + '\uFF09' : '')); td(tr, x.used + ' \u5929'); td(tr, x.unused + ' \u5929');
        var w = el('span'), note = el('input'); note.placeholder = '\u5099\u8A3B'; note.style.width = '110px';
        var go = function (act) { return function () { api('/al-settle', { emp_id: x.emp_id, period_start: x.period_start, action: act, note: note.value }).then(alLoad).catch(function (e) { alert(e.message); }); }; };
        if (x.canDefer) w.appendChild(confirmBtn('\u905E\u5EF6\u5230 ' + x.next.split('\uFF5E')[1] + ' \u524D', 'primary', go('defer')));
        w.appendChild(document.createTextNode(' ')); w.appendChild(confirmBtn('\u6298\u767C\u4EE3\u91D1', '', go('pay'))); w.appendChild(document.createTextNode(' ')); w.appendChild(note);
        td(tr, w); tb.appendChild(tr);
      });
      var tb2 = $('alDone'); tb2.innerHTML = ''; $('alDoneN').textContent = '\uFF08' + d.done.length + ' \u7B46\uFF09';
      d.done.forEach(function (x) { var tr = el('tr'); [x.at, x.name, x.emp_no || '', x.period_start + '\uFF5E' + x.period_end, x.entitled, x.used, x.unused, x.action === 'defer' ? '\u905E\u5EF6' : '\u6298\u767C\u4EE3\u91D1', x.days, x.carry_start ? x.carry_start + '\uFF5E' + x.carry_end : '', x.note || ''].forEach(function (v) { td(tr, v); }); tb2.appendChild(tr); });
    }).catch(function () {});
  }
  $('alXlsx').onclick = function () {
    if (!AL) return;
    var rows = [['\u7D50\u7B97\u6642\u9593', '\u59D3\u540D', '\u54E1\u7DE8', '\u7279\u4F11\u5E74\u5EA6\u8D77', '\u7279\u4F11\u5E74\u5EA6\u8FC4', '\u61C9\u6709\uFF08\u5929\uFF09', '\u5DF2\u4F11\uFF08\u5929\uFF09', '\u672A\u4F11\uFF08\u5929\uFF09', '\u8655\u7406', '\u5929\u6578', '\u905E\u5EF6\u5230', '\u5099\u8A3B', '\u8655\u7406\u4EBA']];
    AL.done.forEach(function (x) { rows.push([x.at, x.name, x.emp_no || '', x.period_start, x.period_end, x.entitled, x.used, x.unused, x.action === 'defer' ? '\u905E\u5EF6' : '\u6298\u767C\u4EE3\u91D1', x.days, x.carry_start ? x.carry_start + '\uFF5E' + x.carry_end : '', x.note || '', x.by || '']); });
    loadXLSX().then(function () { var ws = XLSX.utils.aoa_to_sheet(rows), wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, '\u7279\u4F11\u7D50\u7B97'); XLSX.writeFile(wb, '\u7279\u4F11\u5E74\u5EA6\u7D50\u7B97\u7D00\u9304_' + today() + '.xlsx'); });
  };
  loaders.pf = function () { alLoad(); $('pfMsg').textContent = '\u8F09\u5165\u4E2D\u2026'; api('/profiles').then(function (d) { PF = d.rows; pfDraw(); }).catch(err('pfMsg')); };
  $('pfLoad').onclick = loaders.pf; $('pfQ').oninput = pfDraw; $('pfOnlyMiss').onchange = pfDraw; $('pfOnlyDiff').onchange = pfDraw;
  $('pfCsv').onclick = function () {
    var head = ['\u586B\u5BEB\u6642\u9593', '\u59D3\u540D', '\u54E1\u7DE8', '\u90E8\u9580', '\u8077\u7A31', '\u6848\u5834', '\u5165\u8077\u65E5', '\u61C9\u6709\u7279\u4F11\uFF08\u4F30\uFF09', '\u4ECA\u5E74\u5DF2\u4F11\u7279\u4F11\uFF08\u81EA\u586B\uFF09', '\u4ECA\u5E74\u5DF2\u4F11\u7279\u4F11\uFF08\u7CFB\u7D71\u6838\u51C6\uFF09', '\u5269\u9918\u7279\u4F11\uFF08\u4F30\uFF09', '\u624B\u6A5F', '\u901A\u8A0A\u5730\u5740', 'Email', '\u85AA\u8CC7\u65B9\u5F0F', '\u85AA\u8CC7\u91D1\u984D', '\u52DE\u4FDD\u6295\u4FDD\u85AA\u8CC7', '\u5065\u4FDD\u6295\u4FDD\u85AA\u8CC7', '\u8EAB\u5206\u8B49\u9A57\u8B49', '\u624B\u6A5F\u7D81\u5B9A', '\u8207\u7CFB\u7D71\u8CC7\u6599\u6BD4\u5C0D'];
    var lines = [head].concat(PF.map(function (r) { return [r.updated || '\u9084\u6C92\u586B', r.name, r.emp_no || '', r.dept || r.st_dept || '', r.title || r.st_title || '', r.site || '', r.hire_date || '', r.alEntitled == null ? '' : r.alEntitled, r.al_used == null ? '' : r.al_used, r.sys.alUsed == null ? '' : r.sys.alUsed, r.alLeft == null ? '' : r.alLeft, r.phone || '', r.address || '', r.email || '', r.pay_type || '', r.pay_amount || '', r.labor_ins || '', r.health_ins || '', r.hasId ? '\u6709' : '\u7121', r.dev ? '\u5DF2\u7D81\u5B9A' : '\u672A\u7D81\u5B9A', r.updated ? (r.diffs.length ? r.diffs.join('\uFF1B') : '\u4E00\u81F4') : '']; }))
      .map(function (row) { return row.map(function (v) { v = String(v); if (/^[=+\\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }).join(','); });
    var a = el('a'); a.href = URL.createObjectURL(new Blob(['\\ufeff' + lines.join('\\r\\n')], { type: 'text/csv;charset=utf-8' })); a.download = '\u4EBA\u54E1\u8CC7\u6599_' + today() + '.csv'; a.click();
  };

  // ---------- \u4ECA\u65E5\u7570\u5E38 ----------
  $('tDate').value = today();
  function decideBtns(r, after) {
    var w = el('span');
    if (r.status === 'approved' && r.kind === 'leave') {
      var rv = el('button', '\u64A4\u92B7', 'sm danger');
      rv.onclick = function () { if (rv.textContent !== '\u78BA\u5B9A\u64A4\u92B7') { rv.textContent = '\u78BA\u5B9A\u64A4\u92B7'; return; } rv.disabled = true; api('/requests/revoke', { id: r.id }).then(function (d) { if (d.note) alert(d.note.replace(/^\uFF5C/, '')); after(); }).catch(function (x) { alert(x.message); after(); }); };
      w.appendChild(rv); return w;
    }
    if (r.status !== 'pending') return w;
    var ok = el('button', '\u6838\u51C6', 'primary sm'), no = el('button', '\u9000\u56DE', 'sm');
    var go = function (yes) { ok.disabled = no.disabled = true; api('/requests/decide', { id: r.id, ok: yes, note: '' }).then(after).catch(function (x) { alert(x.message); after(); }); };
    ok.onclick = function () { go(true); }; no.onclick = function () { if (no.textContent !== '\u78BA\u5B9A\u9000\u56DE') { no.textContent = '\u78BA\u5B9A\u9000\u56DE'; return; } go(false); };
    w.appendChild(ok); w.appendChild(document.createTextNode(' ')); w.appendChild(no); return w;
  }
  loaders.today = function () {
    $('tMsg').textContent = '\u8F09\u5165\u4E2D\u2026';
    api('/exceptions?date=' + $('tDate').value).then(function (d) {
      $('tMsg').textContent = '';
      var s = $('tStats'); s.innerHTML = '';
      [['\u4ECA\u5929\u6392\u73ED', d.summary.scheduled], ['\u5DF2\u5230\u73ED', d.summary.arrived], ['\u4ECA\u65E5\u6253\u5361', d.summary.punched || 0], ['\u9700\u8655\u7406', d.items.length], ['\u5F85\u6838\u51C6', d.pending.length]]
        .forEach(function (x) { var dv = el('div', x[0]); dv.prepend(el('b', String(x[1]))); s.appendChild(dv); });
      $('reqBadge').style.display = d.pending.length ? '' : 'none'; $('reqBadge').textContent = d.pending.length;
      $('tPendWrap').style.display = d.pending.length ? '' : 'none'; $('tPendN').textContent = '\uFF08' + d.pending.length + '\uFF09';
      var pb = $('tPend'); pb.innerHTML = '';
      d.pending.forEach(function (r) { var tr = el('tr'); td(tr, r.name); td(tr, r.kindName + '\uFF1A' + r.text); td(tr, r.reason || ''); td(tr, r.at || (r.lat != null ? '\u7121\u5C0D\u61C9\u6848\u5834' : '\u6C92\u6709\u5B9A\u4F4D')); td(tr, decideBtns(r, loaders.today)); pb.appendChild(tr); });
      var tb = $('tRows'); tb.innerHTML = '';
      d.items.forEach(function (it) {
        var tr = el('tr'); td(tr, el('span', it.what, 'tag ' + (it.level === 'red' ? 't-missing' : 't-late'))); td(tr, it.date.slice(5).replace('-', '/'));
        td(tr, it.name); td(tr, it.shift + (it.start ? ' ' + it.start + '\u2013' + it.end : '')); td(tr, it.site); tb.appendChild(tr);
      });
      if (!d.items.length) { var tr = el('tr'); var c = td(tr, '\u6C92\u6709\u7570\u5E38 \u{1F44D}'); c.colSpan = 5; c.className = 'muted'; tb.appendChild(tr); }
      tPunched = d.punched || []; drawPunched();
      var rb = $('tRep'); rb.innerHTML = ''; var reps = d.reports || []; $('tRepN').textContent = '\uFF08' + reps.length + ' \u7B46\uFF09';
      reps.forEach(function (r) {
        var tr = el('tr'); td(tr, r.time); td(tr, r.name); td(tr, r.title || ''); td(tr, r.type); td(tr, r.place); var c = td(tr, r.note || ''); c.style.maxWidth = '260px';
        var loc = el('span'); loc.appendChild(document.createTextNode((r.gps_site ? '\u6848\u5834\uFF1A' + r.gps_site + ' ' : '') + (r.gps_addr || '') + ' ')); if (r.lat != null) loc.appendChild(mapLink(r.lat, r.lng, '\u5730\u5716')); td(tr, loc);
        td(tr, el('span', r.lat != null ? 'GPS \u6709\u5B9A\u4F4D' + (r.acc != null ? '\uFF08\u8AA4\u5DEE\u7D04 ' + Math.round(r.acc) + ' \u516C\u5C3A\uFF09' : '') : (r.type === 'LINE\u5831\u73ED' ? 'LINE \u6587\u5B57\uFF0C\u7121\u5EA7\u6A19' : '\u6C92\u6709\u5B9A\u4F4D'), 'tag ' + (r.lat != null ? 't-ok' : 't-late')));
        var cc = td(tr, '');
        if (r.verdict === 'approved') cc.appendChild(el('span', '\u5DF2\u6838\u51C6', 'tag t-ok'));
        else if (r.verdict === 'rejected') cc.appendChild(el('span', '\u4E0D\u63A1\u8A08', 'tag t-missing'));
        else if (r.counts) cc.appendChild(el('span', '\u5728\u6848\u5834\uFF0C\u76F4\u63A5\u7B97', 'tag t-ok'));
        else { cc.appendChild(el('span', '\u5F85\u5BE9\u6838', 'tag t-late')); [['\u6838\u51C6', true], ['\u4E0D\u63A1\u8A08', false]].forEach(function (z) { var bt = el('button', z[0]); bt.style.cssText = 'margin-left:6px;padding:2px 8px;width:auto'; bt.onclick = function () { bt.disabled = true; api('/reports/review', { id: r.id, ok: z[1] }).then(function () { cc.innerHTML = ''; cc.appendChild(el('span', z[1] ? '\u5DF2\u6838\u51C6' : '\u4E0D\u63A1\u8A08', 'tag ' + (z[1] ? 't-ok' : 't-missing'))); }).catch(function (x) { bt.disabled = false; alert(x.message); }); }; cc.appendChild(bt); }); }
        rb.appendChild(tr);
      });
      if (!reps.length) { var tr0 = el('tr'); var c0 = td(tr0, '\u4ECA\u5929\u6C92\u6709\u5831\u73ED'); c0.colSpan = 9; c0.className = 'muted'; rb.appendChild(tr0); }
      loadSup(); loadNew();
      var todo = [];
      if (d.noEmpNo.length) todo.push('\u5DF2\u7D81\u5B9A\u4F46\u4EBA\u4E8B\u540D\u518A\u5C0D\u4E0D\u5230\uFF08\u8ACB\u5230\u4EBA\u6613\u65B0\u589E\u6216\u78BA\u8A8D\u54E1\u7DE8\uFF0C\u518D\u5230\u300C\u54E1\u5DE5\u300D\u586B\u54E1\u7DE8\uFF09\uFF1A' + d.noEmpNo.join('\u3001'));
      if (d.dupNo && d.dupNo.length) todo.push('\u54E1\u7DE8\u91CD\u8907\uFF08\u540C\u4E00\u500B\u54E1\u7DE8\u7D66\u4E86\u4E0D\u53EA\u4E00\u4EBA\uFF0C\u8ACB\u78BA\u8A8D\uFF09\uFF1A' + d.dupNo.join('\u3001'));
      if (d.sameName && d.sameName.length) todo.push('\u540D\u518A\u540C\u540D\u4E0D\u53EA\u4E00\u4F4D\uFF0C\u7CFB\u7D71\u7121\u6CD5\u5224\u65B7\u662F\u54EA\u4E00\u4F4D\uFF08\u8ACB\u5230\u300C\u54E1\u5DE5\u300D\u586B\u6B63\u78BA\u54E1\u7DE8\uFF09\uFF1A' + d.sameName.join('\u3001'));
      if (d.noSiteDepts.length) todo.push('NUEIP \u6848\u5834\u9084\u6C92\u6709\u5DE5\u5730\u5EA7\u6A19\uFF08\u5230\u300C\u5DE5\u5730\u300D\u65B0\u589E\uFF0C\u540D\u7A31\u76F8\u540C\u5373\u53EF\uFF09\uFF1A' + d.noSiteDepts.join('\u3001'));
      $('tTodo').style.display = todo.length ? '' : 'none'; $('tTodoBody').innerHTML = ''; todo.forEach(function (t) { $('tTodoBody').appendChild(el('p', t)); });
    }).catch(err('tMsg'));
  };
  $('tLoad').onclick = loaders.today;
  var tPunched = [];
  function drawPunched() {
    var q = $('tPunQ').value.trim(), tb = $('tPun'); tb.innerHTML = '';
    var rows = tPunched.filter(function (r) { return !q || [r.name, r.empNo, r.title, r.dept, r.in && r.in.at, r.out && r.out.at].join(' ').indexOf(q) >= 0; });
    $('tPunN').textContent = '\uFF08' + (q ? rows.length + '\uFF0F' : '') + tPunched.length + ' \u4EBA\uFF09';
    rows.forEach(function (r) {
      var tr = el('tr');
      td(tr, r.in ? r.in.time : '\u2014'); td(tr, r.in ? el('span', r.in.at, 'tag ' + (r.in.at === '\u4E0D\u5728\u6848\u5834' || r.in.at === '\u6C92\u6709\u5B9A\u4F4D' ? 't-late' : 't-ok')) : '');
      td(tr, r.out ? r.out.time : '\u2014'); td(tr, r.out ? r.out.at : '');
      td(tr, r.nueip ? r.nueip.in || '\u2014' : ''); td(tr, r.nueip ? r.nueip.out || '\u2014' : ''); td(tr, el('span', r.src || '', 'tag ' + (r.src === '\u4E00\u81F4' || r.src === '\u5169\u908A\u90FD\u6709' ? 't-ok' : 't-late')));
      td(tr, r.name); td(tr, r.empNo); td(tr, r.title); td(tr, r.dept); tb.appendChild(tr);
    });
    if (!rows.length) { var tr = el('tr'); var c = td(tr, tPunched.length ? '\u6C92\u6709\u7B26\u5408\u7684\u4EBA' : '\u4ECA\u5929\u9084\u6C92\u6709\u4EBA\u6253\u5361'); c.colSpan = 11; c.className = 'muted'; tb.appendChild(tr); }
  }
  $('tPunQ').oninput = drawPunched;
  function loadNew() {
    api('/new-accounts?days=' + $('naDays').value).then(function (d) {
      var tb = $('naRows'); tb.innerHTML = '';
      d.apps.forEach(function (r) { var tr = el('tr'); td(tr, r.at); td(tr, r.name); td(tr, r.empNo); td(tr, r.dept); td(tr, r.title);
        td(tr, r.status === 'ok' ? el('span', '\u5DF2\u5C0D\u4E0A', 'tag t-ok') : r.status === 'near' ? el('span', '\u672A\u5C0D\u4E0A\uFF0C\u540D\u518A\u53EF\u80FD\u662F\uFF1A' + r.hint, 'tag t-late') : el('span', '\u540D\u518A\u6C92\u6709\u6B64\u4EBA\uFF08\u4EBA\u6613\u53EF\u80FD\u9084\u6C92\u5EFA\uFF09', 'tag t-missing')); tb.appendChild(tr); });
      if (!d.apps.length) { var tr = el('tr'); var c = td(tr, '\u9019\u6BB5\u671F\u9593\u6C92\u6709\u65B0\u5E33\u865F'); c.colSpan = 6; c.className = 'muted'; tb.appendChild(tr); }
      var hb = $('naHires'); hb.innerHTML = ''; $('naHireN').textContent = '\uFF08' + d.hires.length + ' \u4EBA\uFF09';
      d.hires.forEach(function (r) { var tr = el('tr'); td(tr, r.arrive); td(tr, r.name); td(tr, r.empNo); td(tr, r.dept); td(tr, r.title); hb.appendChild(tr); });
      if (!d.hires.length) { var tr2 = el('tr'); var c2 = td(tr2, '\u6C92\u6709'); c2.colSpan = 5; c2.className = 'muted'; hb.appendChild(tr2); }
      var nb = $('naNu'); nb.innerHTML = ''; var nu = d.nueipOnly || []; $('naNuN').textContent = '\uFF08' + nu.length + ' \u4EBA\uFF09';
      nu.forEach(function (r) { var tr = el('tr'); td(tr, r.name); td(tr, r.empNo); td(tr, r.dept); td(tr, r.title); td(tr, r.days); td(tr, r.last); nb.appendChild(tr); });
      if (!nu.length) { var tr3 = el('tr'); var c3 = td(tr3, '\u6C92\u6709'); c3.colSpan = 6; c3.className = 'muted'; nb.appendChild(tr3); }
    }).catch(function () {});
  }
  $('naDays').onchange = loadNew;
  function loadSup() {
    api('/supervisors').then(function (d) {
      var tb = $('supRows'); tb.innerHTML = ''; $('supN').textContent = '\uFF08' + d.list.length + ' \u4EBA\uFF09';
      d.list.forEach(function (r) {
        var tr = el('tr'); td(tr, r.name); td(tr, r.empNo); td(tr, r.title); td(tr, r.dept); td(tr, r.why); td(tr, r.bound ? '\u5DF2\u7D81\u5B9A' : el('span', '\u672A\u7D81\u5B9A', 'tag t-late'));
        var x = el('button', '\u6392\u9664', 'sm'); x.onclick = function () { api('/employees/supervisor', { id: r.id, v: 0 }).then(loadSup).catch(function (e) { alert(e.message); }); }; td(tr, x); tb.appendChild(tr);
      });
      var off = $('supOff'); off.innerHTML = '';
      if (d.off.length) { off.appendChild(document.createTextNode('\u5DF2\u6392\u9664\uFF1A')); d.off.forEach(function (r) { var a = el('button', r.name + ' \u21BA', 'sm'); a.title = '\u6062\u5FA9\u81EA\u52D5\u5224\u65B7'; a.onclick = function () { api('/employees/supervisor', { id: r.id, v: null }).then(loadSup); }; off.appendChild(a); off.appendChild(document.createTextNode(' ')); }); }
    }).catch(function () {});
  }
  $('supLoad').onclick = loadSup;
  $('supAddBtn').onclick = function () { var n = $('supAdd').value.trim(); if (!n) return; api('/employees/supervisor', { name: n, v: 1 }).then(function () { $('supAdd').value = ''; loadSup(); }).catch(function (e) { alert(e.message); }); };

  // \u767C\u8A0A\u606F\uFF1A\u6536\u4EF6\u4EBA\u53EF\u591A\u9078\uFF08\u500B\u4EBA\u3001\u6574\u500B\u6848\u5834\u3001\u7BA1\u7406\u8655\u3001\u5168\u90E8\u5728\u8077\uFF09
  var SD = {};
  function sdDraw() { var box = $('sdTo'); box.innerHTML = ''; var ks = Object.keys(SD);
    if (!ks.length) box.appendChild(el('span', '\u5C1A\u672A\u9078\u6536\u4EF6\u4EBA', 'muted'));
    ks.forEach(function (id) { var t = el('span', SD[id] + ' \u2715', 'tag t-ok'); t.style.cssText = 'cursor:pointer;margin-right:6px'; t.onclick = function () { delete SD[id]; sdDraw(); }; box.appendChild(t); });
    if (ks.length) box.appendChild(el('span', '\u5171 ' + ks.length + ' \u4EBA', 'muted')); }
  function sdPrep() { (EMPS && EMPS.length ? Promise.resolve() : refreshBase()).then(function () {
    var dl = $('sdList'); dl.innerHTML = ''; EMPS.filter(function (e) { return e.active; }).forEach(function (e) { var o = document.createElement('option'); o.value = e.name + (e.emp_no ? ' ' + e.emp_no : ''); dl.appendChild(o); });
    var ss = $('sdSite'); ss.length = 1; SITES.forEach(function (x) { var o = document.createElement('option'); o.value = x.id; o.textContent = x.name; ss.appendChild(o); }); sdDraw(); }); }
  function sdAddEmp(e) { if (e && e.active) SD[e.id] = e.name; }
  $('sdAdd').onclick = function () { var v = $('sdName').value.trim(); if (!v) return; var n = v.split(' ')[0];
    var e = EMPS.filter(function (x) { return x.active && (x.name === n || (x.emp_no && x.emp_no.toUpperCase() === v.toUpperCase())); })[0];
    if (!e) { alert('\u627E\u4E0D\u5230\u300C' + v + '\u300D'); return; } sdAddEmp(e); $('sdName').value = ''; sdDraw(); };
  $('sdSite').onchange = function () { var sid = +$('sdSite').value; if (!sid) return; EMPS.forEach(function (e) { if (e.site_id === sid) sdAddEmp(e); }); $('sdSite').value = ''; sdDraw(); };
  $('sdMgmt').onclick = function () { EMPS.forEach(function (e) { if (['Q113', 'Q252', 'Q251', 'Q114'].indexOf(String(e.emp_no || '').toUpperCase()) >= 0) sdAddEmp(e); }); sdDraw(); };
  $('sdAll').onclick = function () { if (!confirm('\u8981\u52A0\u5165\u5168\u90E8\u5728\u8077\u4EBA\u54E1\u55CE\uFF1F')) return; EMPS.forEach(sdAddEmp); sdDraw(); };
  $('sdClear').onclick = function () { SD = {}; sdDraw(); };
  $('sdSend').onclick = function () { var ids = Object.keys(SD).map(Number), t = $('sdBody').value.trim();
    if (!ids.length || !t) { $('sdMsg').textContent = '\u8ACB\u9078\u6536\u4EF6\u4EBA\u4E26\u8F38\u5165\u5167\u5BB9'; return; }
    if (!confirm('\u9001\u51FA\u7D66 ' + ids.length + ' \u4EBA\uFF1F')) return;
    api('/msgs/send', { ids: ids, title: $('sdTitle').value.trim(), body: t }).then(function (d) { $('sdMsg').textContent = '\u5DF2\u9001\u51FA\u7D66 ' + d.n + ' \u4EBA'; $('sdBody').value = ''; $('sdTitle').value = ''; SD = {}; sdDraw(); }).catch(err('sdMsg')); };
  // ---------- \u54E1\u5DE5\u53CD\u6620 ----------
  loaders.msg = function () {
    sdPrep();
    $('mMsg').textContent = '\u8F09\u5165\u4E2D\u2026';
    api('/msgs').then(function (d) {
      var tb = $('mRows'); tb.innerHTML = ''; var open = d.rows.filter(function (r) { return !r.reply; }).length;
      $('mMsg').textContent = '\u5171 ' + d.rows.length + ' \u5247\uFF0C\u672A\u56DE\u8986 ' + open + ' \u5247';
      $('msgBadge').style.display = open ? '' : 'none'; $('msgBadge').textContent = open;
      d.rows.forEach(function (r) {
        var tr = el('tr'); td(tr, r.when); td(tr, r.name + (r.emp_no ? ' ' + r.emp_no : '')); td(tr, r.site || ''); var bc = td(tr, r.body); if (r.diag) { var dg = el('div', r.diag, 'muted'); dg.style.cssText = 'font-size:12px;white-space:pre-wrap'; bc.appendChild(dg); } td(tr, r.to_names || '');
        td(tr, r.reply ? r.reply + '\uFF08' + r.replyWhen + '\uFF09' : '');
        var b = el('button', r.reply ? '\u518D\u56DE\u8986' : '\u56DE\u8986', 'sm' + (r.reply ? '' : ' primary'));
        b.onclick = function () { var t = prompt('\u56DE\u8986\u300C' + r.name + '\u300D\uFF08\u6703\u986F\u793A\u5728\u4ED6 App \u9996\u9801\u7684\u901A\u77E5\uFF09\uFF1A', r.reply ? '' : '\u8B1D\u8B1D\u60A8\u7684\u53CD\u6620\uFF0C'); if (!t || !t.trim()) return;
          api('/msgs/reply', { id: r.id, body: t.trim() }).then(loaders.msg).catch(function (x) { alert(x.message || x); }); };
        td(tr, b); tb.appendChild(tr);
      });
    }).catch(err('mMsg'));
  };
  $('mLoad').onclick = function () { loaders.msg(); };

  // ---------- \u7533\u8ACB\u6838\u51C6 ----------
  var lastReqs = [];
  loaders.req = function () {
    $('qMsg').textContent = '\u8F09\u5165\u4E2D\u2026';
    api('/requests?status=' + $('qStatus').value).then(function (d) {
      lastReqs = d.requests; $('qMsg').textContent = '\u5171 ' + d.requests.length + ' \u7B46';
      var tb = $('qRows'); tb.innerHTML = '';
      d.requests.forEach(function (r) {
        var tr = el('tr'); td(tr, r.created); td(tr, r.name); td(tr, r.kindName); td(tr, r.text); td(tr, r.reason || '');
        var loc = el('span'); if (r.lat != null) { loc.appendChild(document.createTextNode((r.at || '\u7121\u5C0D\u61C9\u6848\u5834') + ' ')); loc.appendChild(mapLink(r.lat, r.lng, '\u5730\u5716')); } else loc.textContent = '\u6C92\u6709\u5B9A\u4F4D';
        td(tr, loc);
        td(tr, el('span', r.statusName + (r.decided_by ? '\uFF08' + r.decided_by + '\uFF09' : ''), 'tag ' + (r.status === 'approved' ? 't-ok' : r.status === 'pending' ? 't-late' : 't-missing')));
        if (r.check) { var ck = el('div', r.check.text, 'tag ' + (r.check.level === 'ok' ? 't-ok' : r.check.level === 'bad' ? 't-missing' : 't-pending')); ck.style.marginTop = '4px'; tr.children[5].appendChild(ck); }
        if (r.lv) { var lvd = el('div', r.lv.text); lvd.style.cssText = 'font-size:12px;margin-top:4px;padding:3px 6px;border-radius:6px;white-space:normal;max-width:420px;background:' + (r.lv.warn ? '#fef2f2;color:#991b1b' : '#f0fdf4'); tr.children[3].appendChild(lvd); }
        (r.msgs || []).forEach(function (m) { var ml = el('div', (m.who === 'emp' ? r.name : m.who === 'admin' ? '\u7BA1\u7406\u54E1' : '\u4E3B\u7BA1 ' + (m.name || '')) + '\uFF08' + m.at + '\uFF09\uFF1A' + m.text); ml.style.cssText = 'font-size:12px;margin-top:4px;padding:3px 6px;border-radius:6px;' + (m.who === 'emp' ? 'background:#ecfdf5' : 'background:#fff7e6'); tr.children[4].appendChild(ml); });
        if (r.msgs && r.msgs.length && !r.waiting) tr.children[1].appendChild(el('div', '\u54E1\u5DE5\u5DF2\u56DE\u8986', 'tag t-ok'));
        else if (r.waiting) tr.children[1].appendChild(el('div', '\u7B49\u54E1\u5DE5\u56DE\u8986', 'tag t-late'));
        var act = decideBtns(r, loaders.req);
        var ask = el('button', '\u8A62\u554F', 'sm'); ask.onclick = function () { var t = prompt('\u8981\u554F ' + r.name + ' \u4EC0\u9EBC\uFF1F\uFF08\u54E1\u5DE5\u6253\u958B\u624B\u6A5F\u6703\u770B\u5230\u4E26\u56DE\u8986\uFF09', '\u8ACB\u554F\u4F60\u88DC\u5361\u6642\u4EBA\u5728\u54EA\u88E1\uFF1F\u70BA\u4EC0\u9EBC\u5728\u9019\u88E1\u88DC\u5361\uFF1F'); if (!t) return; api('/requests/ask', { id: r.id, text: t }).then(loaders.req).catch(function (x) { alert(x.message); }); };
        act.appendChild(document.createTextNode(' ')); act.appendChild(ask);
        if (r.status === 'rejected' && r.decided_by === '\u7CFB\u7D71\u81EA\u52D5\u5BE9\u6838') {
          if (r.note) { var nt = el('div', r.note, 'muted'); tr.children[4].appendChild(nt); }
          var ro = el('button', '\u6539\u56DE\u5F85\u5BE9', 'sm'); ro.onclick = function () { api('/requests/reopen', { id: r.id }).then(loaders.req).catch(function (x) { alert(x.message); }); }; act.appendChild(ro);
        }
        td(tr, act); tb.appendChild(tr);
      });
      if (!d.requests.length) { var tr = el('tr'); var c = td(tr, '\u6C92\u6709\u7533\u8ACB'); c.colSpan = 8; c.className = 'muted'; tb.appendChild(tr); }
    }).catch(err('qMsg'));
  };
  $('qLoad').onclick = loaders.req; $('qStatus').onchange = loaders.req;
  $('qCsv').onclick = function () {
    var head = ['\u54E1\u5DE5\u7DE8\u865F', '\u59D3\u540D', '\u985E\u578B', '\u5047\u5225', '\u958B\u59CB\u65E5\u671F', '\u7D50\u675F\u65E5\u671F', '\u4E0A\u4E0B\u73ED', '\u6642\u9593\u8D77', '\u6642\u9593\u8FC4', '\u539F\u56E0', '\u72C0\u614B', '\u6838\u51C6\u4EBA', '\u6838\u51C6\u6642\u9593'];
    var lines = [head].concat(lastReqs.map(function (r) {
      return [r.emp_no || '', r.name, r.kindName, r.leave_type || '', r.date, r.date_to || r.date, r.io === 'in' ? '\u4E0A\u73ED' : r.io === 'out' ? '\u4E0B\u73ED' : '', r.time || '', r.time_to || '', r.reason || '', r.statusName, r.decided_by || '', r.decided || ''];
    })).map(function (row) { return row.map(function (v) { v = String(v); if (/^[=+\\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }).join(','); });
    var a = el('a'); a.href = URL.createObjectURL(new Blob(['\\ufeff' + lines.join('\\r\\n')], { type: 'text/csv;charset=utf-8' }));
    a.download = '\u88DC\u5361\u8ACB\u5047_' + $('qStatus').value + '_' + today() + '.csv'; a.click();
  };

  // ---------- \u64CD\u4F5C\u7D00\u9304 ----------
  // ---------- \u52A0\u9000\u4FDD\u7D00\u9304 ----------
  loaders.ins = function () {
    msg('inMsg', '\u8F09\u5165\u4E2D\u2026');
    var qs = '?from=' + ($('inFrom').value || '') + '&to=' + ($('inTo').value || '') + '&kind=' + encodeURIComponent($('inKind').value) + '&site=' + encodeURIComponent($('inSite').value.trim());
    api('/ins-events' + qs).then(function (d) {
      var dl = $('inSites'); dl.innerHTML = ''; d.sites.forEach(function (n) { var o = document.createElement('option'); o.value = n; dl.appendChild(o); });
      var tb = $('inRows'); tb.innerHTML = '';
      d.rows.forEach(function (r) { var tr = el('tr'); if (r.kind === '\u9000\u4FDD') tr.style.opacity = .75;
        td(tr, r.eff_date || ''); td(tr, el('span', r.kind, 'tag ' + (r.kind === '\u9000\u4FDD' ? 't-missing' : 't-ok'))); td(tr, r.name); td(tr, r.emp_no || ''); td(tr, r.site || ''); td(tr, r.title || ''); td(tr, r.cur || '\u2014'); td(tr, r.note || ''); td(tr, r.created); tb.appendChild(tr); });
      if (!d.rows.length) { var tr = el('tr'); var c = td(tr, '\u6C92\u6709\u8CC7\u6599'); c.colSpan = 9; c.className = 'muted'; tb.appendChild(tr); }
      msg('inMsg', '\u5171 ' + d.rows.length + ' \u7B46\uFF08\u52A0\u4FDD ' + d.rows.filter(function (r) { return r.kind === '\u52A0\u4FDD'; }).length + '\u3001\u9000\u4FDD ' + d.rows.filter(function (r) { return r.kind === '\u9000\u4FDD'; }).length + '\uFF09', '');
    }).catch(err('inMsg'));
  };
  $('inLoad').onclick = loaders.ins; $('inKind').onchange = loaders.ins;

  // ---------- \u51FA\u52E4\u6708\u7D50 ----------
  var AT = null;
  (function () { var d = new Date(Date.now() + 8 * 3600e3); $('atMonth').value = d.toISOString().slice(0, 7); })();
  function atDraw() {
    if (!AT) return;
    var P = AT.params; [['atg', P.grace], ['atr', P.report], ['ata', P.after], ['ato', P.outRep], ['atf', P.absentFrom], ['atl', P.lateOut]].forEach(function (x) { Array.prototype.forEach.call(document.getElementsByClassName(x[0]), function (n) { n.textContent = x[1]; }); });
    $('atG').value = P.grace; $('atR').value = P.report; $('atA').value = P.after; $('atO').value = P.outRep; $('atL').value = P.lateOut;
    var tp = $('atPeople'); tp.innerHTML = '';
    AT.people.forEach(function (s) {
      var tr = el('tr'); [s.name, s.emp_no || '', s.why, s.pay ? s.pay.toLocaleString() + '\uFF08' + s.paySrc + '\uFF09' : '\u5F85\u8A2D\u5B9A\u6708\u85AA', s.days, s.ok, s.late ? s.late + ' \u6B21\uFF0F' + s.lateMin + ' \u5206' : '0', s.early ? s.early + ' \u6B21\uFF0F' + s.earlyMin + ' \u5206' : '0', s.absent, s.noout, s.otMin ? Math.round(s.otMin / 6) / 10 + ' \u5C0F\u6642\uFF0F' + (s.otPay != null ? s.otPay.toLocaleString() + ' \u5143' : '\u5F85\u8A2D\u5B9A\u6708\u85AA') : '0', s.leaveNote ? s.leaveNote + (s.leaveDed != null ? '\uFF0F\u6263 ' + s.leaveDed.toLocaleString() + ' \u5143' : '') : '\u2014', s.pending, s.confAmt ? s.confAmt.toLocaleString() + ' \u5143\uFF08\u9072\u5230 ' + s.confLateMin + ' \u5206\u3001\u66E0\u8077 ' + s.confAbsent + ' \u5929\uFF09' : '0'].forEach(function (v) { td(tr, v); });
      if (s.pending) tr.children[12].appendChild(el('span', ' \u5F85\u8655\u7406', 'tag t-far')); tp.appendChild(tr);
    });
    var ns = AT.noSched || [], nb = $('atNs'); nb.innerHTML = ''; $('atNsCard').style.display = AT.schedLive && ns.length ? '' : 'none'; $('atNsN').textContent = ns.length + ' \u4EBA';
    ns.forEach(function (x) { var tr = el('tr'); [x.name, x.emp_no || '', x.title, x.dept, x.last || '\u2014'].forEach(function (v) { td(tr, v); });
      td(tr, confirmBtn('\u505C\u7528', 'danger', function () { api('/employees/deactivate', { id: x.id, note: AT.month + ' \u6C92\u6709\u6392\u73ED' }).then(atLoad).catch(err('atMsg')); })); nb.appendChild(tr); });
    var tb = $('atRows'); tb.innerHTML = ''; var only = $('atOnlyPend').checked;
    AT.rows.filter(function (r) { return !only || r.status === 'pending'; }).forEach(function (r) {
      var tr = el('tr'); td(tr, r.date); td(tr, r.name); td(tr, r.T + (r.basis !== '\u73ED\u8868' ? '\uFF08' + r.basis + '\uFF09' : '')); td(tr, r.punch || '\u2014'); td(tr, r.report || '\u2014');
      td(tr, el('span', r.verdict, 'tag ' + (r.kind === 'absent' ? 't-missing' : r.kind === 'late' || r.kind === 'early' ? 't-far' : 't-pending'))); td(tr, r.minutes != null ? r.minutes : ''); td(tr, r.mark + (r.note ? '\uFF5C' + r.note : ''));
      td(tr, r.amount != null ? r.amount.toLocaleString() + ' \u5143' : r.kind === 'noout' ? '\u4E0D\u6263' : r.kind ? '\u5F85\u8A2D\u5B9A\u6708\u85AA' : '');
      var w = el('span');
      if (r.kind) {
        if (r.status !== 'pending') { w.appendChild(el('span', (r.status === 'confirmed' ? '\u5DF2\u78BA\u8A8D\u7570\u5E38' : '\u4E0D\u7B97\u7570\u5E38') + (r.rnote ? '\uFF1A' + r.rnote : ''), 'tag ' + (r.status === 'confirmed' ? 't-missing' : 't-ok'))); w.appendChild(document.createTextNode(' ')); }
        var note = el('input'); note.placeholder = '\u5099\u8A3B'; note.style.width = '110px'; if (r.rnote) note.value = r.rnote;
        var go = function (st) { return function () { api('/att-review', { emp_id: r.emp_id, date: r.date, kind: r.kind, status: st, note: note.value }).then(atLoad).catch(function (e) { alert(e.message); }); }; };
        if (r.status !== 'confirmed') { var c = el('button', '\u78BA\u8A8D\u7570\u5E38', 'sm primary'); c.onclick = go('confirmed'); w.appendChild(c); w.appendChild(document.createTextNode(' ')); }
        if (r.status !== 'waived') { var n = el('button', '\u4E0D\u7B97\u7570\u5E38', 'sm'); n.onclick = go('waived'); w.appendChild(n); w.appendChild(document.createTextNode(' ')); }
        if (r.status !== 'pending') { var u = el('button', '\u6539\u56DE\u5F85\u78BA\u8A8D', 'sm'); u.onclick = go('pending'); w.appendChild(u); w.appendChild(document.createTextNode(' ')); }
        w.appendChild(note);
      }
      td(tr, w); tb.appendChild(tr);
    });
    if (!AT.rows.length) { var tr = el('tr'); var c = td(tr, '\u9019\u500B\u6708\u6C92\u6709\u7570\u5E38'); c.colSpan = 10; c.className = 'muted'; tb.appendChild(tr); }
  }
  function atLoad() {
    msg('atMsg', '\u8A08\u7B97\u4E2D\u2026');
    api('/att-month?month=' + $('atMonth').value + '&scope=' + $('atScope').value).then(function (d) {
      AT = d; atDraw();
      var pend = d.rows.filter(function (r) { return r.status === 'pending'; }).length;
      msg('atMsg', d.from ? '\u8A08\u7B97\u5340\u9593 ' + d.from + '\uFF5E' + d.to + '\uFF08\u5230\u6628\u5929\uFF09\uFF1A' + d.people.length + ' \u4EBA\uFF0C\u7570\u5E38 ' + d.rows.length + ' \u7B46\uFF0C\u5F85\u78BA\u8A8D ' + pend + ' \u7B46\u3002' : '\u9019\u500B\u6708\u9084\u6C92\u958B\u59CB', '');
    }).catch(err('atMsg'));
  }
  loaders.att = atLoad; $('atLoad').onclick = atLoad; $('atOnlyPend').onchange = atDraw;
  $('atSaveRule').onclick = function () { api('/att-rule', { grace: +$('atG').value, report: +$('atR').value, after: +$('atA').value, outRep: +$('atO').value, lateOut: +$('atL').value }).then(atLoad).catch(err('atMsg')); };
  $('atPay').onclick = function () {
    var b = this; if (b.textContent.indexOf('\u78BA\u5B9A') < 0) { b.textContent = '\u78BA\u5B9A\u5BEB\u5165\uFF1F\uFF08\u53EA\u5BEB\u5DF2\u78BA\u8A8D\u7684\uFF09'; return; }
    b.disabled = true; api('/att-to-payroll', { month: $('atMonth').value, scope: $('atScope').value }).then(function (d) {
      b.disabled = false; b.textContent = '\u628A\u300C\u78BA\u8A8D\u7570\u5E38\u300D\u5BEB\u5165\u85AA\u8CC7\u8A66\u7B97'; msg('atMsg', '\u5DF2\u5BEB\u5165 ' + d.done + ' \u4EBA' + (d.skip.length ? '\uFF1B\u7565\u904E\uFF1A' + d.skip.join('\u3001') : ''), 'ok');
    }).catch(function (e) { b.disabled = false; b.textContent = '\u628A\u300C\u78BA\u8A8D\u7570\u5E38\u300D\u5BEB\u5165\u85AA\u8CC7\u8A66\u7B97'; msg('atMsg', e.message, 'err'); });
  };
  $('atXlsx').onclick = function () {
    if (!AT) return;
    var rows = [['\u65E5\u671F', '\u59D3\u540D', '\u54E1\u7DE8', '\u4E0A\u73ED\u6642\u9593', '\u4F9D\u64DA', '\u4E0A\u73ED\u5361', '\u6700\u65E9\u5831\u73ED', '\u5224\u5B9A', '\u5206\u9418', '\u6A19\u8A18', '\u9810\u4F30\u6263\u6B3E', '\u8655\u7406\u72C0\u614B', '\u5099\u8A3B']];
    AT.rows.forEach(function (r) { rows.push([r.date, r.name, r.emp_no || '', r.T, r.basis, r.punch || '', r.report || '', r.verdict, r.minutes != null ? r.minutes : '', r.mark + (r.note ? '\uFF5C' + r.note : ''), r.amount != null ? r.amount : '', r.status === 'confirmed' ? '\u5DF2\u78BA\u8A8D\u7570\u5E38' : r.status === 'waived' ? '\u4E0D\u7B97\u7570\u5E38' : r.status === 'pending' ? '\u5F85\u78BA\u8A8D' : '', r.rnote || '']); });
    var sum = [['\u59D3\u540D', '\u54E1\u7DE8', '\u5224\u5B9A\u4F9D\u64DA', '\u6708\u85AA', '\u6708\u85AA\u4F86\u6E90', '\u61C9\u4E0A\u73ED', '\u6B63\u5E38', '\u9072\u5230\u6B21\u6578', '\u9072\u5230\u5206\u9418', '\u65E9\u9000\u6B21\u6578', '\u65E9\u9000\u5206\u9418', '\u66E0\u8077', '\u7F3A\u4E0B\u73ED\u5361', '\u52A0\u73ED\u5206\u9418\uFF08\u6838\u51C6\uFF09', '\u52A0\u73ED\u8CBB', '\u8ACB\u5047', '\u8ACB\u5047\u6263\u85AA', '\u5F85\u78BA\u8A8D', '\u5DF2\u78BA\u8A8D\u6263\u6B3E']];
    AT.people.forEach(function (s) { sum.push([s.name, s.emp_no || '', s.why, s.pay || '', s.paySrc, s.days, s.ok, s.late, s.lateMin, s.early, s.earlyMin, s.absent, s.noout, s.otMin, s.otPay != null ? s.otPay : '', s.leaveNote, s.leaveDed != null ? s.leaveDed : '', s.pending, s.confAmt]); });
    loadXLSX().then(function () { var wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(sum), '\u6BCF\u4EBA\u5C0F\u8A08'); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), '\u7570\u5E38\u660E\u7D30'); XLSX.writeFile(wb, '\u51FA\u52E4\u6708\u7D50_' + $('atMonth').value + '.xlsx'); });
  };

  loaders.audit = function () {
    api('/audit').then(function (d) {
      var tb = $('auRows'); tb.innerHTML = '';
      d.audit.forEach(function (a) { var tr = el('tr'); td(tr, a.when); td(tr, a.actor); td(tr, a.action); var c = td(tr, a.detail || ''); c.style.maxWidth = '480px'; c.style.wordBreak = 'break-all'; tb.appendChild(tr); });
      if (!d.audit.length) { var tr = el('tr'); var c = td(tr, '\u9084\u6C92\u6709\u7D00\u9304'); c.colSpan = 4; c.className = 'muted'; tb.appendChild(tr); }
    });
  };
  $('aLoad2').onclick = loaders.audit;

  // ---------- \u7D50\u7B97\u7CFB\u7D71\uFF1A\u85AA\u8CC7\u7D1A\u8DDD\uFF08\u552F\u8B80\uFF09\uFF0B \u6838\u7B97\uFF08\u6BCF\u6708\u540D\u518A \xD7 \u898F\u5247\uFF09 ----------
  var PAY = [], CALC = [], PY_PERIODS = { lv: [], ca: [] }, PY_SEL = { lv: '', ca: '' }, PYV = 'lv', NAMES = [];
  var RULES = [], ASSIGN = {}, PR_EDIT = null, PY_LIST = [];
  function pyMoney(v) { return v == null ? '' : Number(v).toLocaleString('zh-TW', { maximumFractionDigits: 2 }); }
  function pyFill(sel, vals, keep) { var cur = sel.value; sel.innerHTML = ''; if (keep) sel.appendChild(new Option('\u5168\u90E8', '')); vals.forEach(function (v) { sel.appendChild(new Option(v, v)); }); if (vals.indexOf(cur) >= 0 || (keep && cur === '')) sel.value = cur; }
  function pyAdd(r) { return ['duty', 'full_att', 'perf', 'other'].reduce(function (s, k) { return s + (r[k] || 0); }, 0); }
  function pyFilter(src) {
    var q = $('pyQ').value.trim(), dp = $('pyDept').value, stv = $('pyStatus').value;
    return src.filter(function (r) { return (!dp || r.dept === dp) && (!stv || r.status === stv) && (!q || (r.name + (r.title || '')).indexOf(q) >= 0); });
  }
  function pyStats(items) {
    var st = $('pyStats'); st.innerHTML = '';
    items.forEach(function (x) { var dv = el('div', x[0]); dv.prepend(el('b', String(x[1]))); st.appendChild(dv); });
  }
  function pyOpts() {
    var src = PYV === 'lv' ? PAY : CALC;
    var uniq = function (k) { var o = []; src.forEach(function (r) { if (r[k] && o.indexOf(r[k]) < 0) o.push(r[k]); }); return o; };
    pyFill($('pyDept'), uniq('dept'), true); pyFill($('pyStatus'), uniq('status'), true);
    pyFill($('pyPeriod'), PY_PERIODS[PYV], false); if (PY_SEL[PYV]) $('pyPeriod').value = PY_SEL[PYV];
  }
  function payRows() {
    if (PYV === 'ca') return calcRows();
    var list = pyFilter(PAY), tb = $('pyRows'); tb.innerHTML = '';
    var sum = 0, cnt = 0;
    list.forEach(function (r) {
      var tr = el('tr'); td(tr, r.name); td(tr, r.dept || ''); td(tr, r.title || ''); td(tr, el('span', r.status || '', 'tag ' + (r.status === '\u5728\u8077' ? 't-ok' : 't-late')));
      ['base', 'daily', 'duty', 'full_att', 'perf', 'other'].forEach(function (k) { var c = td(tr, pyMoney(r[k])); c.style.textAlign = 'right'; });
      var c1 = td(tr, r.days == null ? '' : String(r.days)); c1.style.textAlign = 'right';
      var c2 = td(tr, pyMoney(r.net)); c2.style.textAlign = 'right'; c2.style.fontWeight = '600';
      var c3 = td(tr, pyMoney(r.grade)); c3.style.textAlign = 'right';
      td(tr, r.note || '');
      if (r.net != null) { sum += r.net; cnt++; }
      tb.appendChild(tr);
    });
    if (!list.length) { var tr = el('tr'); var c = td(tr, PAY.length ? '\u627E\u4E0D\u5230' : '\u9019\u500B\u6708\u4EFD\u9084\u6C92\u6709\u8CC7\u6599'); c.colSpan = 14; c.className = 'muted'; tb.appendChild(tr); }
    pyStats([['\u4EBA\u6578', list.length], ['\u5BE6\u9818\u5408\u8A08', pyMoney(Math.round(sum))], ['\u5E73\u5747\u5BE6\u9818', cnt ? pyMoney(Math.round(sum / cnt)) : '\u2014']]);
  }
  function pyView(v) {
    PYV = v; $('pyTabLv').className = v === 'lv' ? 'primary' : ''; $('pyTabCa').className = v === 'ca' ? 'primary' : '';
    $('pyLevelCard').style.display = v === 'lv' ? '' : 'none'; $('pyCalcCard').style.display = v === 'ca' ? '' : 'none'; $('pyRuleCard').style.display = v === 'ca' ? '' : 'none';
    $('pyHint').textContent = v === 'lv' ? '\u85AA\u8CC7\u7D1A\u8DDD\uFF1A\u6BCF\u4EBA\u7684\u672C\u85AA\u3001\u52A0\u7D66\u3001\u5168\u52E4\u3001\u7E3E\u6548\u3001\u65E5\u6578\u3001\u5BE6\u9818\u3001\u52DE\u4FDD\u7D1A\u8DDD\uFF0C\u4F9D\u4E3B\u7BA1\u63D0\u4F9B\u7684 9\u300110 \u6708\u8CC7\u6599\u9304\u5165\uFF0C\u53EA\u80FD\u770B\u3001\u4E0D\u80FD\u6539\u3002'
      : '\u7D50\u7B97\u7CFB\u7D71\uFF1A\u6BCF\u500B\u6708\u4E00\u4EFD\u6838\u7B97\u540D\u518A\uFF0811 \u6708\u5148\u5E36\u5165 10 \u6708\u4ECD\u5728\u8077\u7684\u4EBA\uFF0C\u53EF\u52A0\u4EBA\u3001\u79FB\u9664\uFF09\uFF0C\u4EE5\u85AA\u8CC7\u7D1A\u8DDD\u7684\u672C\u85AA\u3001\u52A0\u7D66\u70BA\u57FA\u790E\uFF0C\u5957\u7528\u6BCF\u500B\u4EBA\u7684\u898F\u5247\u7B97\u51FA\u61C9\u767C\uFF08\u672A\u6263\u52DE\u5065\u4FDD\u3001\u672A\u6263\u8ACB\u5047\uFF09\u3002\u6ED1\u9F20\u79FB\u5230\u91D1\u984D\u4E0A\u53EF\u770B\u7B97\u5F0F\u3002';
    pyOpts(); payRows();
  }

  // ---- \u6838\u7B97\u898F\u5247 ----
  var PR_KINDS = {
    guard: { label: '\u4FDD\u5168\u898F\u5247\uFF08\u6708\u85AA\uFF09', fields: [['fullDays', '\u6EFF\u52E4\u5929\u6578', 24]], desc: '\u4E0A\u73ED\u65E5\u6578\u9054\u6EFF\u52E4\u5929\u6578\uFF08\u6216\u9084\u6C92\u586B\u65E5\u6578\uFF09\u9818\u5168\u984D\u672C\u85AA\uFF1B\u4E0D\u8DB3\u6642 \u672C\u85AA \xD7 \u4E0A\u73ED\u65E5\u6578 \xF7 \u6EFF\u52E4\u5929\u6578\u3002\u672C\u85AA\u53D6\u81EA\u85AA\u8CC7\u7D1A\u8DDD\u3002' },
    prop: { label: '\u7D14\u6708\u85AA', fields: [], desc: '\u9818\u5168\u984D\u672C\u85AA\uFF0C\u4EE5\u5168\u52E4\u8A08\u7B97\uFF0C\u4E0D\u770B\u4E0A\u73ED\u65E5\u6578\uFF08\u8ACB\u5047\u6263\u6B3E\u4E4B\u5F8C\u518D\u63A5\uFF09\u3002\u672C\u85AA\u53D6\u81EA\u85AA\u8CC7\u7D1A\u8DDD\u3002\u9069\u7528\u5167\u52E4\u3001\u4E3B\u7BA1\u3001\u7269\u696D\uFF0C\u4EE5\u53CA\u7D14\u6708\u85AA\u7684\u4FDD\u5168\u3002' },
    combo: { label: '\u7D04\u5B9A\u7D44\u5408', fields: [['base', '\u7D04\u5B9A\u85AA\u8CC7', null], ['days', '\u7D04\u5B9A\u5929\u6578', 20], ['hours', '\u7D04\u5B9A\u5DE5\u6642', 240], ['rate', '\u7D04\u5B9A\u52A0\u73ED\uFF0F\u65E5', 1900]], desc: '\u4E0A\u73ED\u6EFF\u7D04\u5B9A\u5929\u6578\uFF08\u7D04\u5B9A\u5DE5\u6642\uFF09\u9818\u7D04\u5B9A\u85AA\u8CC7\uFF0C\u8D85\u904E\u7684\u5929\u6578\u6BCF\u5929\u52A0\u300C\u7D04\u5B9A\u52A0\u73ED\uFF0F\u65E5\u300D\uFF1B\u4E0D\u8DB3\u7D04\u5B9A\u5929\u6578\u6642 \u7D04\u5B9A\u85AA\u8CC7 \xD7 \u4E0A\u73ED\u65E5\u6578 \xF7 \u7D04\u5B9A\u5929\u6578\u3002\u7D04\u5B9A\u85AA\u8CC7\u7A7A\u767D\uFF1D\u7528\u672C\u4EBA\u672C\u85AA\uFF1B\u7D04\u5B9A\u52A0\u73ED\u7A7A\u767D\uFF1D\u672C\u85AA \xF7 \u7D04\u5B9A\u5929\u6578\u3002' },
    g841: { label: '\u4FDD\u5168 84-1\uFF08\u672C\u85AA 20 \u5929\uFF0B\u7D04\u5B9A\u52A0\u73ED 4 \u5929\uFF09', fields: [['fullDays', '\u6EFF\u52E4\u5929\u6578', 24], ['normDays', '\u672C\u85AA\u5929\u6578', 20], ['lawBase', '\u672C\u85AA', 38200], ['dayTotal', '\u7D04\u5B9A\u52A0\u73ED\uFF0F\u65E5\uFF08\u6C92\u6709\u65E5\u85AA\u6642\uFF09', null]], desc: '\u672C\u85AA\uFF08\u9810\u8A2D 38,200\uFF09\u662F 20 \u5929\uFF0C\u7B2C 21\u201324 \u5929\u662F\u7D04\u5B9A\u52A0\u73ED\uFF0C\u6BCF\u5929\uFF1D\u65E5\u85AA\u6B04\uFF08\u4F8B 1,750\uFF09\uFF1B\u6C92\u6709\u65E5\u85AA\u6B04\u6642\uFF1D\uFF08\u85AA\u8CC7\u7D1A\u8DDD\u672C\u85AA\u6B04\u7684\u4EFB\u7528\u6708\u85AA \u2212 \u672C\u85AA\uFF09\xF7 4\u3002\u6EFF 24 \u5929\u9818\u5168\u984D\uFF1B20\u201323 \u5929\uFF1A\u672C\u85AA\uFF0B\uFF08\u4E0A\u73ED\u5929\u6578 \u2212 20\uFF09\xD7 \u7D04\u5B9A\u52A0\u73ED\uFF0F\u65E5\uFF1B\u4E0D\u5230 20 \u5929\uFF1A\u672C\u85AA \xD7 \u4E0A\u73ED\u5929\u6578 \xF7 20\uFF0C\u6C92\u6709\u52A0\u73ED\u3002\u7279\u4F11\u3001\u516C\u5047\u3001\u5A5A\u55AA\u3001\u516C\u50B7\u7B49\u6709\u85AA\u5047\u7B97\u4E0A\u73ED\uFF0C\u75C5\u5047\u7B97\u534A\u5929\uFF0C\u4E8B\u5047\u4E0D\u7B97\u3002' },
    pt: { label: 'PT \u898F\u5247\uFF08\u65E5\u85AA\uFF09', fields: [['rate', '\u6BCF\u65E5\u91D1\u984D', 1700]], desc: '\u6BCF\u65E5\u91D1\u984D \xD7 \u4E0A\u73ED\u65E5\u6578\u3002' }
  };
  function akey(r) { return r.name + '|' + (r.dept || ''); }
  function ruleById(id) { for (var i = 0; i < RULES.length; i++) if (RULES[i].id === id) return RULES[i]; return null; }
  function pyCalc(r, rule) {
    var p = rule.params || {}, d = r.days, amt, f;
    var num = function (v, dv) { return v == null || v === '' || isNaN(Number(v)) ? dv : Number(v); };
    if (rule.kind === 'guard') {
      if (r.base == null) return { err: '\u7F3A\u672C\u85AA' };
      var fd = num(p.fullDays, 24);
      if (d == null || d >= fd) { amt = r.base; f = '\u672C\u85AA ' + pyMoney(r.base); } else { amt = Math.round(r.base * d / fd); f = '\u672C\u85AA ' + pyMoney(r.base) + ' \xD7 ' + d + ' \xF7 ' + fd; }
    } else if (rule.kind === 'prop') {
      if (r.base == null) return { err: '\u7F3A\u672C\u85AA' };
      amt = r.base; f = '\u672C\u85AA ' + pyMoney(r.base) + '\uFF08\u5168\u52E4\uFF09';
    } else if (rule.kind === 'combo') {
      if (d == null) return { err: '\u7F3A\u4E0A\u73ED\u65E5\u6578' };
      var D = num(p.days, 20), B = num(p.base, r.base), R = num(p.rate, B != null ? Math.round(B / D) : null);
      if (R == null) return { err: '\u7F3A\u672C\u85AA' }; if (B == null) B = R * D;
      if (d >= D) { amt = B + (d - D) * R; f = '\u7D04\u5B9A ' + pyMoney(B) + (d > D ? ' \uFF0B ' + (d - D) + '\u5929 \xD7 ' + pyMoney(R) : ''); }
      else { amt = Math.round(B * d / D); f = '\u7D04\u5B9A ' + pyMoney(B) + ' \xD7 ' + d + ' \xF7 ' + D; }
    } else if (rule.kind === 'g841') {
      var fd2 = num(p.fullDays, 24), nd = num(p.normDays, 20), LB = num(p.lawBase, 38200), od = fd2 - nd, otd, B2;
      if (r.daily != null) { B2 = r.base != null ? r.base : LB; otd = r.daily; }
      else if (r.base != null) { B2 = Math.min(LB, r.base); otd = od > 0 ? (r.base - B2) / od : 0; }
      else if (num(p.dayTotal, null) != null) { B2 = LB; otd = num(p.dayTotal, 0); }
      else return { err: '\u7F3A\u4EFB\u7528\u85AA\u8CC7' };
      // \u7528\u6253\u5361\u5E36\u5165\u7684\u5929\u6578\u6642\uFF0C\u6574\u5929\u7684\u6709\u85AA\u5047\u8981\u7B97\u56DE\u4E0A\u73ED\uFF1A\u7279\u4F11\u3001\u516C\u5047\u3001\u5A5A\u55AA\u7522\u3001\u88DC\u4F11\u7B49\u5168\u85AA\uFF1B\u75C5\u5047\u3001\u751F\u7406\u5047\u534A\u5929\uFF1B\u4E8B\u5047\u3001\u5BB6\u5EAD\u7167\u9867\u5047\u4E0D\u7B97
      var pl = 0, plTxt = '';
      if (r._auto && r.leave_json) { try { var LJ = JSON.parse(r.leave_json); Object.keys(LJ).forEach(function (k) { var c = Number(LJ[k]) || 0, w = /\u4E8B\u5047|\u5BB6\u5EAD\u7167\u9867/.test(k) ? 0 : /\u75C5\u5047|\u751F\u7406\u5047/.test(k) ? 0.5 : 1; if (c && w) { pl += c * w; plTxt += ' ' + k + c + '\u5929' + (w < 1 ? '\xD7\u534A' : ''); } }); } catch (e) {} }
      var dd = d == null ? fd2 : Math.min(d + pl, fd2);
      f = pl ? '\uFF08\u542B\u6709\u85AA\u5047' + plTxt + '\uFF09' : '';
      if (dd >= nd) { amt = Math.round(B2 + (dd - nd) * otd); f += '\u672C\u85AA ' + pyMoney(B2) + (dd > nd ? ' \uFF0B \u52A0\u73ED ' + (dd - nd) + '\u5929 \xD7 ' + pyMoney(Math.round(otd)) : '') + (dd < fd2 ? '\uFF08' + fd2 + ' \u5929\u6EFF\u52E4\uFF0C\u5C11 ' + (fd2 - dd) + ' \u5929\uFF09' : ''); }
      else { amt = Math.round(B2 * dd / nd); f += '\u672C\u85AA ' + pyMoney(B2) + ' \xD7 ' + dd + ' \xF7 ' + nd + '\uFF08\u4E0D\u5230 ' + nd + ' \u5929\uFF0C\u6C92\u6709\u52A0\u73ED\uFF09'; }
    } else if (rule.kind === 'pt') {
      if (d == null) return { err: '\u7F3A\u4E0A\u73ED\u65E5\u6578' };
      var R2 = num(p.rate, 0); amt = R2 * d; f = pyMoney(R2) + ' \xD7 ' + d + '\u5929';
    } else return { err: '\u672A\u77E5\u985E\u578B' };
    var add = pyAdd(r); if (add) f += ' \uFF0B \u52A0\u7D66 ' + pyMoney(add);
    var it = 0; (p.items || []).forEach(function (x) { var v = (Number(x.amt) || 0) * (x.sign < 0 ? -1 : 1); if (v) { it += v; f += (v < 0 ? ' \u2212 ' : ' \uFF0B ') + (x.name || '\u9805\u76EE') + ' ' + pyMoney(Math.abs(v)); } });
    return { amt: amt + add + it, f: f };
  }
  function effRow(r) { if (r.days != null || r.att_days == null) return r; var o = {}; for (var k in r) o[k] = r[k]; o.days = r.att_days; o._auto = true; return o; }
  function resultCell(c, r) {
    r = effRow(r); var rule = ruleById(ASSIGN[akey(r)]); c.innerHTML = ''; c.title = ''; c.className = ''; c.style.textAlign = 'right'; c.style.fontWeight = '';
    if (!rule) { c.textContent = '\u2014'; c.className = 'muted'; return null; }
    var x = pyCalc(r, rule);
    if (x.err) { c.appendChild(el('span', x.err, 'tag t-missing')); return null; }
    c.textContent = pyMoney(x.amt); c.style.fontWeight = '600'; c.title = x.f; return x.amt;
  }
  function ruleSelect(cur) {
    var s = el('select'); s.appendChild(new Option('\u5F85\u8A2D\u5B9A', ''));
    RULES.forEach(function (ru) { s.appendChild(new Option(ru.name, String(ru.id))); }); s.value = cur ? String(cur) : ''; return s;
  }
  function calcStats() {
    var sum = 0, ok = 0, unset = 0, bad = 0;
    PY_LIST.forEach(function (r) { var ru = ruleById(ASSIGN[akey(r)]); if (!ru) { unset++; return; } var x = pyCalc(effRow(r), ru); if (x.err) bad++; else { ok++; sum += x.amt; } });
    pyStats([['\u540D\u518A\u4EBA\u6578', PY_LIST.length], ['\u5DF2\u7B97\u51FA', ok], ['\u5F85\u8A2D\u5B9A\u898F\u5247', unset], ['\u7F3A\u8CC7\u6599', bad], ['\u61C9\u767C\u5408\u8A08', pyMoney(Math.round(sum))]]);
  }
  function calcRows() {
    var list = pyFilter(CALC); PY_LIST = list; $('prCnt').textContent = list.length;
    var per = PY_SEL.ca, tb = $('pyCRows'); tb.innerHTML = '';
    list.forEach(function (r) {
      var tr = el('tr'); td(tr, r.name); td(tr, r.dept || ''); td(tr, r.title || '');
      var add = pyAdd(r);
      [pyMoney(r.base), pyMoney(r.daily), add ? pyMoney(add) : ''].forEach(function (x) { var c = td(tr, x); c.style.textAlign = 'right'; });
      [r.sched_days, r.att_days, r.leave_days].forEach(function (x) { var c = td(tr, x == null ? '' : String(x)); c.style.textAlign = 'right'; });
      var di = el('input'); di.type = 'number'; di.min = 0; di.max = 31; di.style.width = '64px'; di.value = r.days == null ? '' : r.days; di.placeholder = r.att_days == null ? '\u2014' : String(r.att_days); di.title = '\u7A7A\u767D\uFF1D\u7528\u6253\u5361\u51FA\u52E4'; td(tr, di);
      var sel = ruleSelect(ASSIGN[akey(r)]); td(tr, sel); var rc = td(tr, ''); resultCell(rc, r);
      var rm = el('button', '\u79FB\u9664', 'sm'); td(tr, rm);
      di.onchange = function () {
        var v = di.value === '' ? null : Number(di.value); di.disabled = true;
        api('/paycalc/days', { period: per, name: r.name, dept: r.dept || '', days: v }).then(function () { r.days = v; resultCell(rc, r); calcStats(); })
          .catch(function (x) { alert(x.message); di.value = r.days == null ? '' : r.days; }).then(function () { di.disabled = false; });
      };
      sel.onchange = function () {
        var id = sel.value ? Number(sel.value) : null; sel.disabled = true;
        api('/payrules/assign', { name: r.name, dept: r.dept || '', rule_id: id }).then(function () {
          if (id) ASSIGN[akey(r)] = id; else delete ASSIGN[akey(r)]; resultCell(rc, r); ruleRows(); calcStats();
        }).catch(function (x) { alert(x.message); sel.value = ASSIGN[akey(r)] ? String(ASSIGN[akey(r)]) : ''; }).then(function () { sel.disabled = false; });
      };
      rm.onclick = function () {
        if (rm.textContent !== '\u78BA\u5B9A\u79FB\u9664') { rm.textContent = '\u78BA\u5B9A\u79FB\u9664'; return; } rm.disabled = true;
        api('/paycalc/remove', { period: per, name: r.name, dept: r.dept || '' }).then(function () { CALC = CALC.filter(function (x) { return x !== r; }); calcRows(); })
          .catch(function (x) { alert(x.message); rm.disabled = false; });
      };
      tb.appendChild(tr);
    });
    if (!list.length) { var tr = el('tr'); var c = td(tr, CALC.length ? '\u627E\u4E0D\u5230' : '\u9019\u500B\u6708\u4EFD\u7684\u540D\u518A\u9084\u662F\u7A7A\u7684'); c.colSpan = 13; c.className = 'muted'; tb.appendChild(tr); }
    calcStats();
  }
  function ruleRows() {
    var tb = $('prRows'); tb.innerHTML = ''; var cnt = {};
    CALC.forEach(function (r) { var id = ASSIGN[akey(r)]; if (id) cnt[id] = (cnt[id] || 0) + 1; });
    RULES.forEach(function (ru) {
      var K = PR_KINDS[ru.kind] || { label: ru.kind, fields: [] }, p = ru.params || {};
      var tr = el('tr'); td(tr, el('b', ru.name)); td(tr, K.label);
      td(tr, K.fields.map(function (fd) { var v = p[fd[0]]; return fd[1] + ' ' + (v == null ? (fd[0] === 'base' ? '\u7528\u672C\u85AA' : fd[0] === 'rate' ? '\u672C\u85AA\xF7\u5929\u6578' : '\u2014') : fd[0] === 'fullDays' || fd[0] === 'days' ? v + '\u5929' : fd[0] === 'hours' ? v + 'H' : pyMoney(v)); }).join('\u3001') || '\u2014');
      td(tr, (p.items || []).map(function (x) { return (x.name || '\u9805\u76EE') + (x.sign < 0 ? ' \u2212' : ' \uFF0B') + pyMoney(x.amt); }).join('\u3001') || '\u2014');
      var c = td(tr, String(cnt[ru.id] || 0)); c.style.textAlign = 'right';
      var w = el('span'), e = el('button', '\u7DE8\u8F2F', 'sm'), dl = el('button', '\u522A\u9664', 'sm');
      e.onclick = function () { prOpen(ru); };
      dl.onclick = function () { if (dl.textContent !== '\u78BA\u5B9A\u522A\u9664') { dl.textContent = '\u78BA\u5B9A\u522A\u9664'; return; } api('/payrules/delete', { id: ru.id }).then(pyRulesReload).catch(function (x) { alert(x.message); }); };
      w.appendChild(e); w.appendChild(document.createTextNode(' ')); w.appendChild(dl); td(tr, w); tb.appendChild(tr);
    });
    if (!RULES.length) { var tr = el('tr'); var c = td(tr, '\u9084\u6C92\u6709\u898F\u5247\uFF0C\u6309\u300C\uFF0B\u65B0\u589E\u898F\u5247\u300D\u5EFA\u7ACB\u7B2C\u4E00\u689D'); c.colSpan = 6; c.className = 'muted'; tb.appendChild(tr); }
    var bs = $('prBulk'), cur = bs.value; bs.innerHTML = ''; bs.appendChild(new Option('\uFF08\u9078\u64C7\u898F\u5247\uFF09', '')); bs.appendChild(new Option('\u6E05\u9664\u70BA\u5F85\u8A2D\u5B9A', 'clear'));
    RULES.forEach(function (ru) { bs.appendChild(new Option(ru.name, String(ru.id))); }); bs.value = cur;
  }
  function prItemRow(x) {
    var row = el('div', null, 'row'); row.style.marginTop = '6px';
    var n = el('input'); n.placeholder = '\u9805\u76EE\u540D\u7A31'; n.size = 10; n.value = x.name || '';
    var sg = el('select'); sg.appendChild(new Option('\u52A0', '1')); sg.appendChild(new Option('\u6E1B', '-1')); sg.value = x.sign < 0 ? '-1' : '1';
    var a = el('input'); a.type = 'number'; a.placeholder = '\u91D1\u984D'; a.style.width = '110px'; a.value = x.amt == null ? '' : x.amt;
    var rm = el('button', '\u79FB\u9664', 'sm'); rm.onclick = function () { row.remove(); };
    row.appendChild(n); row.appendChild(sg); row.appendChild(a); row.appendChild(rm); row._get = function () { return { name: n.value.trim(), sign: Number(sg.value), amt: Number(a.value) || 0 }; };
    $('prItems').appendChild(row);
  }
  function prFields(kind, p) {
    var K = PR_KINDS[kind], box = $('prFields'); box.innerHTML = ''; $('prDesc').textContent = K.desc;
    K.fields.forEach(function (fd) {
      var lb = el('label', fd[1]); var i = el('input'); i.type = 'number'; i.style.width = '120px'; i.dataset.k = fd[0];
      i.value = p ? (p[fd[0]] == null ? '' : p[fd[0]]) : (fd[2] == null ? '' : fd[2]); if (fd[2] == null || fd[0] === 'rate' && kind === 'combo') i.placeholder = fd[0] === 'rate' ? '\u7A7A\u767D\uFF1D\u672C\u85AA\xF7\u5929\u6578' : fd[0] === 'dayTotal' ? '\u7A7A\u767D\uFF1D\u7528\u672C\u4EBA\u65E5\u85AA' : '\u7A7A\u767D\uFF1D\u7528\u672C\u85AA';
      lb.appendChild(i); box.appendChild(lb);
    });
  }
  function prOpen(ru) {
    PR_EDIT = ru || null; $('prForm').style.display = ''; $('prMsg').textContent = '';
    var ks = $('prKind'); ks.innerHTML = ''; Object.keys(PR_KINDS).forEach(function (k) { ks.appendChild(new Option(PR_KINDS[k].label, k)); });
    ks.value = ru ? ru.kind : 'guard'; $('prName').value = ru ? ru.name : '';
    prFields(ks.value, ru ? ru.params : null); $('prItems').innerHTML = ''; ((ru && ru.params.items) || []).forEach(prItemRow);
    $('prName').focus();
  }
  $('prNew').onclick = function () { prOpen(null); };
  $('prKind').onchange = function () { prFields($('prKind').value, null); };
  $('prAddItem').onclick = function () { prItemRow({}); };
  $('prCancel').onclick = function () { $('prForm').style.display = 'none'; };
  $('prSave').onclick = function () {
    var name = $('prName').value.trim(); if (!name) { $('prMsg').textContent = '\u8ACB\u586B\u898F\u5247\u540D\u7A31'; return; }
    var params = {}; Array.prototype.forEach.call($('prFields').querySelectorAll('input'), function (i) { params[i.dataset.k] = i.value === '' ? null : Number(i.value); });
    params.items = Array.prototype.map.call($('prItems').children, function (r) { return r._get(); }).filter(function (x) { return x.name || x.amt; });
    $('prSave').disabled = true;
    api('/payrules/save', { id: PR_EDIT ? PR_EDIT.id : null, name: name, kind: $('prKind').value, params: params }).then(function () { $('prForm').style.display = 'none'; return pyRulesReload(); })
      .catch(function (x) { $('prMsg').textContent = x.message; }).then(function () { $('prSave').disabled = false; });
  };
  $('prBulkGo').onclick = function () {
    var v = $('prBulk').value; if (!v) { alert('\u5148\u9078\u64C7\u898F\u5247'); return; } if (!PY_LIST.length) return;
    var b = $('prBulkGo'); if (b.textContent !== '\u78BA\u5B9A\u5957\u7528 ' + PY_LIST.length + ' \u4EBA') { b.textContent = '\u78BA\u5B9A\u5957\u7528 ' + PY_LIST.length + ' \u4EBA'; return; }
    b.disabled = true;
    api('/payrules/assign_bulk', { rule_id: v === 'clear' ? null : Number(v), people: PY_LIST.map(function (r) { return { name: r.name, dept: r.dept || '' }; }) })
      .then(pyRulesReload).catch(function (x) { alert(x.message); }).then(function () { b.disabled = false; b.textContent = '\u5957\u7528'; });
  };
  function pyRulesReload() {
    return api('/payrules').then(function (d) {
      RULES = d.rules.map(function (r) { var p = {}; try { p = JSON.parse(r.params || '{}'); } catch (e) {} return { id: r.id, name: r.name, kind: r.kind, params: p }; });
      ASSIGN = {}; d.assigns.forEach(function (a) { ASSIGN[a.name + '|' + (a.dept || '')] = a.rule_id; });
      ruleRows(); payRows();
    });
  }
  // ---- \u540D\u518A\uFF1A\u5F9E\u6253\u5361\u5E36\u5165\u51FA\u52E4 ----
  $('pcSync').onclick = function () {
    var b = $('pcSync'); b.disabled = true; $('pcMsg').textContent = '\u5E36\u5165\u4E2D\u2026';
    api('/paycalc/sync_att', { period: PY_SEL.ca }).then(function (d) { $('pcMsg').textContent = '\u5DF2\u5E36\u5165 ' + d.n + ' \u4EBA\u7684 ' + PY_SEL.ca + ' \u51FA\u52E4\uFF08\u4F9D\u59D3\u540D\u5C0D\u4E0A\u6253\u5361\u7CFB\u7D71\u7684\u54E1\u5DE5\uFF09\u3002'; return loadCalc(); })
      .catch(function (x) { $('pcMsg').textContent = x.message; }).then(function () { b.disabled = false; });
  };
  // ---- \u540D\u518A\uFF1A\u52A0\u5165\u4EBA\u54E1 ----
  $('pcAdd').onclick = function () {
    var n = $('pcAddName').value.trim(); if (!n) return; $('pcAdd').disabled = true;
    api('/paycalc/add', { period: PY_SEL.ca, name: n }).then(function (d) { $('pcMsg').textContent = '\u5DF2\u52A0\u5165 ' + n + (d.found ? '\uFF08\u5DF2\u5E36\u5165\u85AA\u8CC7\u7D1A\u8DDD\uFF09' : '\uFF08\u85AA\u8CC7\u7D1A\u8DDD\u627E\u4E0D\u5230\u9019\u500B\u4EBA\uFF0C\u672C\u85AA\u8ACB\u53E6\u5916\u88DC\uFF09'); $('pcAddName').value = ''; return loadCalc(); })
      .catch(function (x) { $('pcMsg').textContent = x.message; }).then(function () { $('pcAdd').disabled = false; });
  };

  function loadLevel() {
    return api('/paystruct' + (PY_SEL.lv ? '?period=' + encodeURIComponent(PY_SEL.lv) : '')).then(function (d) {
      PY_PERIODS.lv = d.periods; PY_SEL.lv = d.period || ''; PAY = d.rows;
      var nm = $('pcNames'); nm.innerHTML = ''; NAMES = d.names || []; NAMES.forEach(function (x) { nm.appendChild(new Option(x)); });
    });
  }
  function loadCalc() {
    return api('/paycalc' + (PY_SEL.ca ? '?period=' + encodeURIComponent(PY_SEL.ca) : '')).then(function (d) {
      PY_PERIODS.ca = d.periods; PY_SEL.ca = d.period || ''; CALC = d.rows; if (PYV === 'ca') { pyOpts(); ruleRows(); payRows(); }
    });
  }
  loaders.pay = function () { PYV = 'lv'; pyLoadAll(); };
  loaders.paycalc = function () { PYV = 'ca'; pyLoadAll(); };
  function pyLoadAll() {
    Promise.all([loadLevel(), loadCalc()]).then(pyRulesReload).then(function () { pyView(PYV); }).catch(function (x) { alert(x.message); });
  };
  $('pyTabLv').onclick = function () { pyView('lv'); }; $('pyTabCa').onclick = function () { pyView('ca'); };
  $('pyLoad').onclick = pyLoadAll;
  $('pyPeriod').onchange = function () { PY_SEL[PYV] = $('pyPeriod').value; (PYV === 'lv' ? loadLevel() : loadCalc()).then(function () { pyOpts(); payRows(); }).catch(function (x) { alert(x.message); }); };
  $('pyDept').onchange = payRows; $('pyStatus').onchange = payRows; $('pyQ').oninput = payRows;

  // ---------- \u4EBA\u4E8B\u540D\u518A ----------
  var STAFF = [];
  function staffRows() {
    var q = $('stQ').value.trim().toUpperCase(), tb = $('stRows'); tb.innerHTML = '';
    var list = STAFF.filter(function (r) { return !q || (r.emp_no + r.name + (r.dept_name || '') + (r.title || '')).toUpperCase().indexOf(q) >= 0; });
    list.slice(0, 600).forEach(function (r) {
      var tr = el('tr'); td(tr, r.emp_no); td(tr, r.name); td(tr, r.dept_name || ''); td(tr, r.title || ''); td(tr, r.arrive || '');
      td(tr, el('span', r.devices > 0 ? '\u5DF2\u7D81\u5B9A' : r.emp_id ? '\u5DF2\u5EFA\u7ACB\u672A\u7D81\u5B9A' : '\u672A\u52A0\u5165', 'tag ' + (r.devices > 0 ? 't-ok' : r.emp_id ? 't-late' : 't-pending')));
      td(tr, r.hr ? el('span', HRST[r.hr.status] + (r.hr.files ? '\u30FB\u{1F4CE}' + r.hr.files : ''), 'tag t-ok') : (HRON ? el('span', '\u672A\u5EFA\u6A94', 'tag t-pending') : '\u2014'));
      tb.appendChild(tr);
    });
    if (!list.length) { var tr = el('tr'); var c = td(tr, STAFF.length ? '\u627E\u4E0D\u5230' : '\u540D\u518A\u9084\u662F\u7A7A\u7684\uFF0C\u7B49\u6BCF\u5929\u65E9\u4E0A\u540C\u6B65'); c.colSpan = 7; c.className = 'muted'; tb.appendChild(tr); }
  }
  var HRON = false, HRST = { pending: '\u5F85\u6838\u5C0D', confirmed: '\u5DF2\u5EFA\u6A94', imported: '\u5DF2\u5165\u4EBA\u6613' };
  loaders.staff = function () {
    api('/staff').then(function (d) {
      STAFF = d.staff; HRON = !!d.hrOn;
      var hw = $('stHrWrap'), hb = $('stHrOnly'); hb.innerHTML = ''; hw.style.display = ((d.hrOnly || []).length || (d.unmatched || []).length) ? '' : 'none';
      (d.hrOnly || []).forEach(function (h) { var tr = el('tr'); td(tr, h.name); td(tr, h.dept_name || ''); td(tr, h.title || ''); td(tr, h.hire_date || ''); td(tr, el('span', HRST[h.status] || h.status, 'tag t-late')); td(tr, h.created); hb.appendChild(tr); });
      var bound = STAFF.filter(function (r) { return r.devices > 0; }).length;
      var st = $('stStats'); st.innerHTML = '';
      [['\u540D\u518A\u4EBA\u6578', STAFF.length], ['\u5DF2\u7D81\u5B9A\u6253\u5361', bound], ['\u5C1A\u672A\u7D81\u5B9A', STAFF.length - bound]].concat(HRON ? [['\u5DF2\u5EFA\u6A94', STAFF.filter(function (r) { return r.hr; }).length], ['\u5DF2\u5EFA\u6A94\u30FB\u4EBA\u6613\u5C1A\u7121', (d.hrOnly || []).length]] : []).forEach(function (x) { var dv = el('div', x[0]); dv.prepend(el('b', String(x[1]))); st.appendChild(dv); });
      $('stMsg').textContent = d.synced ? '\u6700\u5F8C\u540C\u6B65 ' + d.synced : '';
      var um = $('stUnmatched'); um.innerHTML = ''; $('stUnWrap').style.display = d.unmatched.length ? '' : 'none';
      $('stUnWrap').style.display = (d.unmatched.length || (d.dupNo || []).length) ? '' : 'none';
      (d.dupNo || []).forEach(function (x) { var tr = el('tr'); td(tr, x.names); td(tr, el('span', '\u54E1\u7DE8\u91CD\u8907 ' + x.no, 'tag t-missing')); td(tr, ''); um.appendChild(tr); });
      d.unmatched.forEach(function (e) { var tr = el('tr'); td(tr, e.name); td(tr, e.emp_no || '\u2014'); td(tr, e.bound_at ? e.bound_at.slice(0, 10) : ''); um.appendChild(tr); });
      staffRows();
    });
  };
  $('stLoad').onclick = loaders.staff;
  var HR_URL = /^hys\\./.test(location.hostname) ? '/hr/' : 'https://hr-scan.aa22156921.workers.dev/';
  loaders.hr = function () { $('hrOpen').href = HR_URL; if (!$('hrFrame').src) $('hrFrame').src = HR_URL; };
  $('stQ').oninput = staffRows;
  $('stToNueip').onclick = function () {
    $('stToMsg').textContent = '\u7522\u751F\u4E2D\u2026';
    Promise.all([api('/staff/to-nueip?log=1'), loadXLSX()]).then(function (res) {
      var d = res[0];
      if (!d.rows.length) { $('stToMsg').textContent = '\u76EE\u524D\u6C92\u6709\u8981\u65B0\u589E\u5230\u4EBA\u6613\u7684\u4EBA \u2713'; return; }
      var head = Object.keys(d.rows[0]), rows = [head].concat(d.rows.map(function (r) { return head.map(function (k) { return r[k]; }); }));
      var ws = XLSX.utils.aoa_to_sheet(rows); ws['!cols'] = head.map(function (k) { return { wch: Math.max(8, k.length * 2 + 4) }; });
      var wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, '\u4EBA\u6613\u65B0\u589E\u54E1\u5DE5');
      XLSX.writeFile(wb, '\u4EBA\u6613\u65B0\u589E\u54E1\u5DE5_' + d.at + '.xlsx');
      $('stToMsg').textContent = '\u5DF2\u532F\u51FA ' + d.rows.length + ' \u4EBA\uFF08\u542B\u8EAB\u5206\u8B49\u7B49\u500B\u8CC7\uFF0C\u5DF2\u8A18\u5165\u64CD\u4F5C\u7D00\u9304\uFF1B\u532F\u5165\u4EBA\u6613\u5F8C\u9694\u5929\u540C\u6B65\u6703\u81EA\u52D5\u5C0D\u4E0A\u4E26\u6A19\u300C\u5DF2\u532F\u5165\u300D\uFF09';
    }).catch(function (e) { $('stToMsg').textContent = '\u532F\u51FA\u5931\u6557\uFF1A' + e.message; });
  };
  $('stMerge').onclick = function () { api('/staff/merge', {}).then(function (d) { $('stMsg').textContent = '\u88DC\u4E0A ' + d.merged + ' \u4F4D\u54E1\u5DE5\u7684\u54E1\u7DE8'; loaders.staff(); }); };
  $('stCsv').onclick = function () {
    $('stMsg').textContent = '\u532F\u51FA\u4E2D\u2026';
    Promise.all([api('/staff/export'), loadXLSX()]).then(function (res) {
      var d = res[0], head = d.rows.length ? Object.keys(d.rows[0]) : ['\u54E1\u7DE8', '\u59D3\u540D'];
      var rows = [head].concat(d.rows.map(function (r) { return head.map(function (k) { return r[k]; }); }));
      var ws = XLSX.utils.aoa_to_sheet(rows); ws['!cols'] = head.map(function (k) { return { wch: Math.max(6, k.length * 2 + 2) }; });
      ws['!autofilter'] = { ref: XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: rows.length - 1, c: head.length - 1 } }) };
      var wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, '\u4EBA\u54E1\u6E05\u518A');
      XLSX.writeFile(wb, '\u6D2A\u82F1\u4EBA\u54E1\u6E05\u518A_' + d.at + '.xlsx');
      $('stMsg').textContent = '\u5DF2\u532F\u51FA ' + d.rows.length + ' \u4EBA\u3001' + head.length + ' \u6B04\uFF08\u5DF2\u8A18\u5165\u64CD\u4F5C\u7D00\u9304\uFF09';
    }).catch(function (e) { $('stMsg').textContent = '\u532F\u51FA\u5931\u6557\uFF1A' + e.message; });
  };

  // ---------- \u51FA\u52E4\u5831\u8868 ----------
  var ST = { ok: ['\u6B63\u5E38', 't-ok'], late: ['\u9072\u5230', 't-late'], missing: ['\u672A\u6253\u5361', 't-missing'], pending: ['\u672A\u5230\u6642\u9593', 't-pending'], leave: ['\u8ACB\u5047', 't-pending'] };
  var lastReport = [];
  $('rFrom').value = $('rTo').value = today();
  function statusCell(st, p) {
    var w = el('span'); var s = ST[st]; w.appendChild(el('span', s[0] + (st === 'late' && p ? ' ' + p.lateMin + ' \u5206' : ''), 'tag ' + s[1]));
    if (p) w.appendChild(document.createTextNode(' ' + p.time)); return w;
  }
  function freeCell(p) { if (!p) return '\u2014'; var w = el('span', p.time + ' '); w.appendChild(el('span', p.btn ? '\u6309' + (p.btn === 'in' ? '\u4E0A\u73ED' : '\u4E0B\u73ED') : p.manual ? '\u88DC\u5361' : '\u81EA\u52D5', 'tag ' + (p.btn ? 't-ok' : 't-pending'))); return w; }
  function posCell(p) {
    if (!p) return '';
    var w = el('span');
    w.appendChild(document.createTextNode((p.at || '\u7121\u5C0D\u61C9\u4E0A\u73ED\u5730\u9EDE') + ' '));
    w.appendChild(mapLink(p.lat, p.lng, p.dist != null ? p.dist + ' m' : '\u5730\u5716'));
    if (p.inRange === false) { w.appendChild(document.createTextNode(' ')); w.appendChild(el('span', '\u7BC4\u570D\u5916', 'tag t-far')); }
    return w;
  }
  function isBad(r) { return r.inStatus === 'late' || r.inStatus === 'missing' || r.outStatus === 'missing' || (r.in && r.in.inRange === false) || (r.out && r.out.inRange === false); }
  function monthOf(n) {
    n = (n || $('rName').value).trim(); if (!n) { alert('\u5148\u8F38\u5165\u59D3\u540D'); $('rName').focus(); return; }
    $('rName').value = n; $('rTo').value = today();
    $('rFrom').value = new Date(Date.now() + 8 * 3600e3 - 30 * 86400e3).toISOString().slice(0, 10);
    loaders.report();
  }
  $('rMonth').onclick = function () { monthOf(); };
  loaders.report = function () {
    var q = '?from=' + $('rFrom').value + '&to=' + ($('rTo').value || $('rFrom').value);
    return api('/report' + q).then(function (d) {
      var name = $('rName').value.trim(), only = $('rOnly').value;
      var near = function (p, q) { if (p.length !== q.length) return false; var k = 0; for (var i = 0; i < p.length; i++) if (p[i] !== q[i]) k++; return k === 1; };
      var rows = d.report.filter(function (r) { return (!name || r.name.indexOf(name) >= 0 || near(r.name.replace(/\\(.*\\)$/, ""), name)) && (!only || isBad(r)); });
      lastReport = rows;
      var tb = $('rRows'); tb.innerHTML = '';
      rows.forEach(function (r) {
        var tr = el('tr'); td(tr, r.date.slice(5).replace('-', '/')); var nl = el('a', r.name); nl.href = '#'; nl.title = '\u770B\u6B64\u4EBA\u8FD1\u4E00\u500B\u6708'; nl.onclick = function (ev) { ev.preventDefault(); monthOf(r.name); }; td(tr, nl); td(tr, r.free ? '\u4F9D\u5B9A\u4F4D' : r.shift + ' ' + r.start + '\u2013' + r.end); td(tr, r.site);
        td(tr, r.free ? freeCell(r.in) : statusCell(r.inStatus, r.in)); td(tr, posCell(r.in)); td(tr, r.free ? freeCell(r.out) : statusCell(r.outStatus, r.out)); td(tr, posCell(r.out)); tb.appendChild(tr);
      });
      if (!rows.length) { var tr = el('tr'); var c = td(tr, d.report.length ? '\u6C92\u6709\u7B26\u5408\u7684\u8CC7\u6599' : '\u9019\u6BB5\u671F\u9593\u6C92\u6709\u4EBA\u958B\u555F\u5B9A\u4F4D'); c.colSpan = 8; c.className = 'muted'; tb.appendChild(tr); }
      var ub = $('uRows'); ub.innerHTML = '';
      var us = (d.unscheduled || []).filter(function (u) { return !name || u.name.indexOf(name) >= 0; });
      us.forEach(function (u) {
        var tr = el('tr'); td(tr, u.date.slice(5).replace('-', '/')); td(tr, u.name); td(tr, u.first); td(tr, u.last); td(tr, u.count);
        var w = el('span'); w.appendChild(document.createTextNode((u.at || '\u7121\u5C0D\u61C9\u4E0A\u73ED\u5730\u9EDE') + ' ')); w.appendChild(mapLink(u.lat, u.lng, u.dist != null ? u.dist + ' m' : '\u5730\u5716')); td(tr, w);
        ub.appendChild(tr);
      });
      $('uWrap').style.display = us.length ? '' : 'none';
      var all = name ? rows : d.report, cnt = function (f) { return all.filter(f).length; };
      var s = $('rStats'); s.innerHTML = '';
      [[name ? '\u51FA\u73FE\u5929\u6578' : '\u51FA\u73FE\u4EBA\u6B21', name ? Object.keys(all.reduce(function (o, r) { o[r.date] = 1; return o; }, {})).length : all.length], ['\u6709\u96E2\u958B\u7D00\u9304', cnt(function (r) { return !!r.out; })], ['\u4E0D\u5728\u6848\u5834', cnt(function (r) { return (r.in && r.in.inRange === false) || (r.out && r.out.inRange === false); })]]
        .forEach(function (x) { var dv = el('div', x[0]); dv.prepend(el('b', String(x[1]))); s.appendChild(dv); });
    }).catch(err('rStats'));
  };
  $('rLoad').onclick = loaders.report;
  /* 快捷：今日／本週（週一到今天）出勤表，查詢後直接匯出 Excel */
  function quickReport(from) { $('rFrom').value = from; $('rTo').value = today(); $('rName').value = ''; var p = loaders.report(); if (p && p.then) p.then(function () { if (lastReport.length) $('rXlsx').click(); else alert('這段期間沒有出勤資料'); }); }
  $('rDay').onclick = function () { quickReport(today()); };
  $('rWeek').onclick = function () { var t = today(), d = new Date(t + 'T12:00:00Z'), back = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - back); quickReport(d.toISOString().slice(0, 10)); };
  // \u532F\u51FA Excel\uFF1A\u660E\u7D30\uFF08\u6BCF\u4EBA\u6BCF\u5929\u4E00\u5217\uFF09\uFF0B\u4EBA\u54E1\u7D71\u8A08\uFF08\u6BCF\u4EBA\u4E00\u5217\uFF09
  $('rXlsx').onclick = function () {
    if (!lastReport.length) { alert('\u5148\u6309\u300C\u67E5\u8A62\u300D\u627E\u51FA\u8981\u532F\u51FA\u7684\u8CC7\u6599'); return; }
    var pos = function (x) { return x && x.time ? (x.at || '\u7121\u5C0D\u61C9\u6848\u5834') : ''; };
    var xy = function (x) { return x && x.lat ? x.lat + ',' + x.lng : ''; };
    var head = ['\u65E5\u671F', '\u59D3\u540D', '\u54E1\u7DE8', '\u5230\u9054\u6642\u9593', '\u5230\u9054\u65B9\u5F0F', '\u5230\u9054\u5730\u9EDE', '\u5230\u9054\u8DDD\u96E2(m)', '\u96E2\u958B\u6642\u9593', '\u96E2\u958B\u65B9\u5F0F', '\u96E2\u958B\u5730\u9EDE', '\u96E2\u958B\u8DDD\u96E2(m)', '\u662F\u5426\u5728\u6848\u5834', '\u5230\u9054\u5EA7\u6A19', '\u96E2\u958B\u5EA7\u6A19'];
    var how = function (x) { return !x ? '' : x.btn ? '\u6309' + (x.btn === 'in' ? '\u4E0A\u73ED' : '\u4E0B\u73ED') : x.manual ? '\u88DC\u5361' : '\u81EA\u52D5'; };
    var rows = lastReport.map(function (r) {
      var i = r.in || {}, o = r.out || {};
      var inside = (r.in && r.in.inRange === false) || (r.out && r.out.inRange === false) ? '\u5426' : (r.in || r.out ? '\u662F' : '');
      return [r.date, r.name, r.empNo || '', i.time || '', how(r.in), pos(r.in), i.dist != null ? i.dist : '', o.time || '', how(r.out), pos(r.out), o.dist != null ? o.dist : '', inside, xy(r.in), xy(r.out)];
    });
    var per = {};
    lastReport.forEach(function (r) {
      var k = r.name + '|' + (r.empNo || ''), p = per[k] || (per[k] = { name: r.name, no: r.empNo || '', days: {}, outDays: 0, outside: 0, first: r.date, last: r.date, sites: {} });
      p.days[r.date] = 1; if (r.out) p.outDays++; if ((r.in && r.in.inRange === false) || (r.out && r.out.inRange === false)) p.outside++;
      if (r.date < p.first) p.first = r.date; if (r.date > p.last) p.last = r.date;
      [r.in, r.out].forEach(function (x) { if (x && x.at) p.sites[x.at] = (p.sites[x.at] || 0) + 1; });
    });
    var sum = Object.keys(per).map(function (k) { var p = per[k];
      var top = Object.keys(p.sites).sort(function (a, b) { return p.sites[b] - p.sites[a]; }).slice(0, 3).join('\u3001');
      return [p.name, p.no, Object.keys(p.days).length, p.outDays, p.outside, p.first, p.last, top]; })
      .sort(function (a, b) { return b[2] - a[2] || a[0].localeCompare(b[0]); });
    var fn = '\u54E1\u5DE5\u51FA\u73FE\u6642\u5730_' + $('rFrom').value + '_' + ($('rTo').value || $('rFrom').value);
    loadXLSX().then(function () {
      var wb = XLSX.utils.book_new();
      var w1 = XLSX.utils.aoa_to_sheet([head].concat(rows)); w1['!cols'] = head.map(function (h, i) { return { wch: [11, 10, 9, 9, 9, 18, 10, 9, 9, 18, 10, 9, 22, 22][i] }; });
      var h2 = ['\u59D3\u540D', '\u54E1\u7DE8', '\u51FA\u73FE\u5929\u6578', '\u6709\u96E2\u958B\u7D00\u9304\u5929\u6578', '\u4E0D\u5728\u6848\u5834\u5929\u6578', '\u7B2C\u4E00\u5929', '\u6700\u5F8C\u4E00\u5929', '\u5E38\u51FA\u73FE\u5730\u9EDE'];
      var w2 = XLSX.utils.aoa_to_sheet([h2].concat(sum)); w2['!cols'] = h2.map(function (h, i) { return { wch: [10, 9, 9, 13, 12, 11, 11, 30][i] }; });
      XLSX.utils.book_append_sheet(wb, w1, '\u660E\u7D30'); XLSX.utils.book_append_sheet(wb, w2, '\u4EBA\u54E1\u7D71\u8A08');
      XLSX.writeFile(wb, fn + '.xlsx');
    }).catch(function (e) { alert('Excel \u5143\u4EF6\u8F09\u5165\u5931\u6557\uFF0C\u6539\u7528\u300C\u4E0B\u8F09 CSV\u300D\u3002' + (e && e.message ? '\\n' + e.message : '')); });
  };
  $('rCsv').onclick = function () {
    var L = function (s, p) { return ST[s][0] + (s === 'late' && p ? p.lateMin + '\u5206' : ''); };
    var head = ['\u65E5\u671F', '\u59D3\u540D', '\u73ED\u5225', '\u4E0A\u73ED', '\u4E0B\u73ED', '\u73ED\u8868\u5DE5\u5730', '\u4E0A\u73ED\u72C0\u614B', '\u4E0A\u73ED\u6642\u9593', '\u4E0A\u73ED\u5B9A\u4F4D\u5730\u9EDE', '\u4E0A\u73ED\u8DDD\u96E2(m)', '\u4E0A\u73ED\u7BC4\u570D', '\u4E0B\u73ED\u72C0\u614B', '\u4E0B\u73ED\u6642\u9593', '\u4E0B\u73ED\u5B9A\u4F4D\u5730\u9EDE', '\u4E0B\u73ED\u8DDD\u96E2(m)', '\u4E0B\u73ED\u7BC4\u570D', '\u4E0A\u73ED\u5EA7\u6A19', '\u4E0B\u73ED\u5EA7\u6A19'];
    var lines = [head].concat(lastReport.map(function (r) {
      var i = r.in || {}, o = r.out || {};
      var AT = function (x) { return x.time ? (x.at || '\u7121\u5C0D\u61C9\u4E0A\u73ED\u5730\u9EDE') : ''; };
      return [r.date, r.name, r.shift, r.start, r.end, r.site, (r.free ? (r.in ? '\u5230\u9054' : '') : L(r.inStatus, r.in)), i.time || '', AT(i), i.dist != null ? i.dist : '', i.inRange == null ? '' : (i.inRange ? '\u5167' : '\u5916'),
              (r.free ? (r.out ? '\u96E2\u958B' : '') : L(r.outStatus, r.out)), o.time || '', AT(o), o.dist != null ? o.dist : '', o.inRange == null ? '' : (o.inRange ? '\u5167' : '\u5916'),
              i.lat ? i.lat + ',' + i.lng : '', o.lat ? o.lat + ',' + o.lng : ''];
    })).map(function (row) { return row.map(function (v) { v = String(v); if (/^[=+\\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }).join(','); });
    var a = el('a'); a.href = URL.createObjectURL(new Blob(['\uFEFF' + lines.join('\\r\\n')], { type: 'text/csv;charset=utf-8' }));
    a.download = '\u51FA\u52E4_' + $('rFrom').value + '_' + $('rTo').value + '.csv'; a.click();
  };

  // ---------- \u532F\u51FA NUEIP\uFF08\u59D3\u540D\uFF0F\u6848\u5834\uFF0F\u6642\u9593\uFF0F\u662F\u5426\u5230\u73ED\uFF09----------
  $('rNue').onclick = function () {
    if (!lastReport.length) { alert('\u5148\u6309\u300C\u67E5\u8A62\u300D\u627E\u51FA\u8981\u532F\u51FA\u7684\u65E5\u671F'); return; }
    var JUDGE = function (r) {
      if (r.inStatus === 'leave' && r.outStatus === 'leave') return '\u8ACB\u5047\uFF08' + r.leave + '\uFF09';
      if (r.inStatus === 'pending' && r.outStatus === 'pending') return '\u672A\u5230\u6642\u9593';
      if (r.inStatus === 'missing' && r.outStatus === 'missing') return '\u672A\u5230\u73ED';
      var bad = [];
      if (r.inStatus === 'late') bad.push('\u9072\u5230' + (r.in && r.in.lateMin ? r.in.lateMin + '\u5206' : ''));
      if (r.inStatus === 'missing') bad.push('\u4E0A\u73ED\u672A\u6253\u5361');
      if (r.outStatus === 'missing') bad.push('\u4E0B\u73ED\u672A\u6253\u5361');
      if ((r.in && r.in.inRange === false) || (r.out && r.out.inRange === false)) bad.push('\u4E0D\u5728\u6848\u5834\u7BC4\u570D');
      return bad.length ? bad.join('\u3001') : '\u7B26\u5408';
    };
    var rows = [['\u65E5\u671F', '\u54E1\u5DE5\u7DE8\u865F', '\u59D3\u540D', '\u6848\u5834', '\u73ED\u5225', '\u8868\u5B9A\u4E0A\u73ED', '\u8868\u5B9A\u4E0B\u73ED', '\u4E0A\u73ED\u6253\u5361', '\u4E0B\u73ED\u6253\u5361', '\u662F\u5426\u7B26\u5408\u5230\u73ED', '\u4E0A\u73ED\u5B9A\u4F4D\u5730\u9EDE', '\u4E0B\u73ED\u5B9A\u4F4D\u5730\u9EDE']];
    lastReport.forEach(function (r) {
      var i = r.in || {}, o = r.out || {};
      rows.push([r.date.replace(/-/g, '/'), r.empNo || '', r.name, r.site, r.shift, r.start, r.end, i.time || '', o.time || '', JUDGE(r),
                 i.time ? (i.at || '\u7121\u5C0D\u61C9\u4E0A\u73ED\u5730\u9EDE') : '', o.time ? (o.at || '\u7121\u5C0D\u61C9\u4E0A\u73ED\u5730\u9EDE') : '']);
    });
    loadXLSX().then(function () {
      var ws = XLSX.utils.aoa_to_sheet(rows);
      ws['!cols'] = [{ wch: 11 }, { wch: 10 }, { wch: 14 }, { wch: 8 }, { wch: 9 }, { wch: 9 }, { wch: 9 }, { wch: 9 }, { wch: 22 }, { wch: 16 }, { wch: 16 }];
      var wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, '\u51FA\u52E4');
      XLSX.writeFile(wb, '\u6D2A\u82F1\u51FA\u52E4_' + $('rFrom').value + '_' + $('rTo').value + '.xlsx');
    }).catch(function (e) { alert(e.message); });
  };

  // ---------- \u532F\u5165\u4EBA\u6613\uFF1A\u6253\u5361 TXT\u3001\u8ACB\u5047\u5916\u51FA\u6E05\u55AE ----------
  $('nTxt').onclick = function () {
    var f = $('rFrom').value, t = $('rTo').value || f; if (!f) { alert('\u5148\u9078\u8D77\u65E5'); return; }
    $('nMsg').textContent = '\u7522\u751F\u4E2D\u2026'; $('nSkip').textContent = '';
    var q = '/nueip?date=' + f + '&to=' + t + '&fmt=' + encodeURIComponent('{no},{date} {sec},{io},{site}') + '&dfmt=yyyy-MM-dd&in=1&out=2' + ($('nAll').checked ? '&all=1' : '');
    fetch('/api/admin' + q, { headers: { 'X-Admin-Key': KEY } }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      var n = r.headers.get('X-Count'), sk = decodeURIComponent(r.headers.get('X-Skipped') || '');
      return r.blob().then(function (b) {
        var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = '\u4EBA\u6613\u6253\u5361\u532F\u5165_' + f + (t !== f ? '_' + t : '') + '.txt'; a.click();
        $('nMsg').textContent = '\u5DF2\u4E0B\u8F09 ' + n + ' \u7B46'; $('nSkip').textContent = sk ? '\u6C92\u6709\u532F\u51FA\uFF1A' + sk : '';
      });
    }).catch(function (e) { $('nMsg').textContent = e.message; });
  };
  $('nForms').onclick = function () {
    var f = $('rFrom').value, t = $('rTo').value || f; if (!f) { alert('\u5148\u9078\u8D77\u65E5'); return; }
    api('/nueip-forms?date=' + f + '&to=' + t).then(function (d) {
      var rows = [['\u985E\u5225', '\u54E1\u5DE5\u7DE8\u865F', '\u59D3\u540D', '\u5047\u5225\uFF0F\u5916\u51FA\u5730\u9EDE', '\u8D77\u65E5', '\u8FC4\u65E5', '\u8D77\u6642', '\u8FC4\u6642', '\u539F\u56E0', '\u6838\u51C6\u4EBA', '\u6838\u51C6\u6642\u9593', '\u5B9A\u4F4D\u6BD4\u5C0D']];
      d.rows.forEach(function (r) { rows.push([r.kindName, r.emp_no || '', r.name, r.leave_type || '', r.date, r.date_to || r.date, r.time || '\u5168\u5929', r.time_to || '', r.reason || '', r.decided_by || '', r.decided || '', r.check ? r.check.text : '']); });
      return loadXLSX().then(function () {
        var ws = XLSX.utils.aoa_to_sheet(rows), wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, '\u8ACB\u5047\u5916\u51FA');
        XLSX.writeFile(wb, '\u4EBA\u6613\u88DC\u767B_\u8ACB\u5047\u5916\u51FA_' + f + (t !== f ? '_' + t : '') + '.xlsx');
        $('nMsg').textContent = '\u8ACB\u5047\u30FB\u5916\u51FA ' + d.rows.length + ' \u7B46';
      });
    }).catch(function (e) { $('nMsg').textContent = e.message; });
  };

  // ---------- \u73ED\u8868\u683C\u5B50 ----------
  function monthDays(m) { var p = m.split('-').map(Number); return new Date(Date.UTC(p[0], p[1], 0)).getUTCDate(); }
  function thisMonth() { return today().slice(0, 7); }
  $('mMonth').value = $('iMonth').value = thisMonth();
  var gridOrig = {};
  function siteName(id) { var s = SITES.filter(function (x) { return x.id === id; })[0]; return s ? s.name : ''; }
  loaders.sched = function () {
    var m = $('mMonth').value; if (!m) return;
    refreshBase().then(function () { return api('/schedule?month=' + m); }).then(function (d) {
      var days = monthDays(m), map = {}; gridOrig = {};
      d.schedule.forEach(function (s) { map[s.emp_id + '|' + s.date] = s.shift_code + (s.site_id ? '@' + siteName(s.site_id) : ''); });
      var t = $('mGrid'); t.innerHTML = '';
      var hr = el('tr'); hr.appendChild(el('th', '\u59D3\u540D'));
      for (var i = 1; i <= days; i++) { var dt = new Date(Date.UTC(+m.slice(0, 4), +m.slice(5) - 1, i)).getUTCDay(); var th = el('th', i + '\\n' + '\u65E5\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D'.charAt(dt)); th.style.whiteSpace = 'pre'; if (dt === 0 || dt === 6) th.className = 'we'; hr.appendChild(th); }
      var thead = el('thead'); thead.appendChild(hr); t.appendChild(thead);
      var tb = el('tbody');
      EMPS.filter(function (e) { return e.active; }).forEach(function (e) {
        var tr = el('tr'); var n = td(tr, e.name); n.className = 'name';
        for (var i = 1; i <= days; i++) {
          var date = m + '-' + (i < 10 ? '0' : '') + i, k = e.id + '|' + date, v = map[k] || '';
          gridOrig[k] = v; var inp = el("input"); inp.value = v; inp.title = v; inp.dataset.k = k;
          inp.oninput = function () { this.className = this.value.trim() !== gridOrig[this.dataset.k] ? 'chg' : ''; };
          td(tr, inp);
        }
        tb.appendChild(tr);
      });
      t.appendChild(tb);
      if (!EMPS.length) msg('mMsg', '\u9084\u6C92\u6709\u54E1\u5DE5\u3002\u8ACB\u5148\u5230\u300C\u54E1\u5DE5\u300D\u65B0\u589E\uFF0C\u6216\u76F4\u63A5\u532F\u5165\u73ED\u8868\uFF08\u6703\u81EA\u52D5\u5EFA\u7ACB\u54E1\u5DE5\uFF09\u3002');
      else if (!SHIFTS.length) msg('mMsg', '\u9084\u6C92\u6709\u73ED\u5225\u3002\u8ACB\u5148\u5230\u300C\u73ED\u5225\u300D\u8A2D\u5B9A\uFF0C\u4F8B\u5982 \u65E9 08:00\u201317:00\u3002', 'err');
      else msg('mMsg', '\u53EF\u7528\u73ED\u5225\uFF1A' + SHIFTS.map(function (s) { return s.code + '\uFF08' + s.start + '\u2013' + s.end + '\uFF09'; }).join('\u3001'));
    }).catch(err('mMsg'));
  };
  $('mLoad').onclick = loaders.sched;
  function splitCell(v) { v = String(v || '').trim(); var at = v.split(/[@\uFF20]/); return { code: at[0].trim(), site: (at[1] || '').trim() }; }
  $('mSave').onclick = function () {
    var entries = [];
    Array.prototype.forEach.call($('mGrid').querySelectorAll('input.chg'), function (i) {
      var k = i.dataset.k.split('|'), c = splitCell(i.value); entries.push({ emp_id: +k[0], date: k[1], code: c.code, site: c.site });
    });
    if (!entries.length) return msg('mMsg', '\u6C92\u6709\u8B8A\u66F4');
    api('/schedule', { entries: entries }).then(function (d) { msg('mMsg', '\u5DF2\u5132\u5B58 ' + d.saved + ' \u683C' + (d.resigned && d.resigned.length ? '\uFF1B\u5DF2\u96E2\u8077\u4E0D\u6392\u5165\uFF1A' + d.resigned.join('\u3001') : ''), 'ok'); loaders.sched(); })
      .catch(function (e) { msg('mMsg', e.message + (e.data && e.data.problems ? '\\n' + e.data.problems.join('\\n') : ''), 'err'); });
  };

  // ---------- \u532F\u5165 ----------
  var parsed = null, rawRows = null;
  var PT = null;
  function ptLabel(r) { return (r.bu ? r.bu + '｜' : '') + (r.dept || ''); }
  function ptShow() {
    var d = PT; if (!d) return; var q = $('ptQ').value.trim(), tb = $('ptRows'); tb.innerHTML = '';
    var rows = d.rows.filter(function (r) { return !q || (ptLabel(r) + ' ' + r.name + ' ' + r.empNo).indexOf(q) >= 0; });
    var tot = rows.reduce(function (t, r) { return t + r.pay; }, 0);
    $('ptSum').textContent = d.month + '（1～' + d.day + ' 日，當月 ' + d.dim + ' 天）' + (q ? '查詢「' + q + '」' : '') + '共 ' + rows.length + ' 人，合計 ' + tot.toLocaleString() + ' 元';
    rows.forEach(function (r) {
        var tr = el('tr'); [r.kind, ptLabel(r), r.name, r.empNo, r.base.toLocaleString() + '（' + r.baseSrc + '）', r.n, r.over || ''].forEach(function (v) { tr.appendChild(el('td', String(v))); });
        var tdr = el('td');
        if (r.kind === '保全') { var inp = el('input'); inp.type = 'number'; inp.style.width = '80px'; inp.value = r.rate; inp.title = '超過 20 班時每班的約定日額'; inp.onchange = function () { api('/pay-today/rate', { emp_no: r.empNo, rate: inp.value }).then(function () { $('ptLoad').click(); }).catch(function (x) { alert(x.message); }); }; tdr.appendChild(inp); }
        tr.appendChild(tdr); var tp = el('td', r.pay.toLocaleString()); tp.style.textAlign = 'right'; tr.appendChild(tp); tr.appendChild(el('td', r.how)); tb.appendChild(tr);
    });
  }
  $('ptQ').oninput = ptShow;
  $('ptLoad').onclick = function () {
    $('ptSum').textContent = '計算中…'; $('ptLoad').disabled = true;
    api('/pay-today').then(function (d) { $('ptLoad').disabled = false; PT = d; $('ptBox').style.display = ''; ptShow(); })
      .catch(function (x) { $('ptLoad').disabled = false; $('ptSum').textContent = '計算失敗：' + x.message; });
  };
  $('ptXlsx').onclick = function () {
    if (!PT) { alert('先按「計算」'); return; }
    loadXLSX().then(function () {
      var rows = [['試算到今日', PT.month + '（1～' + PT.day + ' 日）'], [], ['類別', '部', '案場／部門', '姓名', '員編', '月薪', '月薪來源', '天數／班數', '超過20班', '超過的日額', '試算到今日', '算式']];
      var q = $('ptQ').value.trim(); PT.rows.filter(function (r) { return !q || (ptLabel(r) + ' ' + r.name + ' ' + r.empNo).indexOf(q) >= 0; }).forEach(function (r) { rows.push([r.kind, r.bu, r.dept, r.name, r.empNo, r.base, r.baseSrc, r.n, r.over, r.rate == null ? '' : r.rate, r.pay, r.how]); });
      var tot = rows.slice(3).reduce(function (t, r) { return t + (r[10] || 0); }, 0); rows.push([], ['', '', '', '合計', '', '', '', '', '', '', tot]);
      var wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), '試算到今日'); XLSX.writeFile(wb, '薪資試算到今日_' + PT.today + '.xlsx');
    });
  };
  function loadXLSX() {
    if (window.XLSX) return Promise.resolve();
    return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; s.onload = res; s.onerror = function () { rej(new Error('Excel \u8B80\u53D6\u5143\u4EF6\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u6539\u7528\u8CBC\u4E0A')); }; document.head.appendChild(s); });
  }
  $('iFile').onchange = function () {
    var f = this.files[0]; if (!f) return; msg('iMsg', '\u8B80\u53D6\u4E2D\u2026');
    var isText = /\\.(csv|tsv|txt)$/i.test(f.name);
    (isText ? f.text().then(function (t) { rawRows = textRows(t); }) :
      loadXLSX().then(function () { return f.arrayBuffer(); }).then(function (buf) {
        var wb = XLSX.read(buf, { type: 'array', cellDates: true }); var ws = wb.Sheets[wb.SheetNames[0]];
        rawRows = XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: '' });
      })).then(function () { $('iText').value = ''; msg('iMsg', '\u5DF2\u8B80\u53D6\u300C' + f.name + '\u300D\uFF0C\u6309\u300C\u9810\u89BD\u300D\u3002'); }).catch(function (e) { msg('iMsg', e.message, 'err'); });
  };
  function textRows(t) { var lines = t.replace(/\\r/g, '').split('\\n').filter(function (l) { return l.trim(); }); var sep = lines.some(function (l) { return l.indexOf('\\t') >= 0; }) ? '\\t' : ','; return lines.map(function (l) { return l.split(sep).map(function (c) { return c.replace(/^"|"$/g, '').trim(); }); }); }
  function dayOf(v) {
    if (v instanceof Date) return v.getDate();
    if (typeof v === 'number') { if (v >= 1 && v <= 31 && v === Math.floor(v)) return v; if (v > 30000) return new Date(Math.round((v - 25569) * 86400e3)).getUTCDate(); return null; }
    var s = String(v).trim(); var m = s.match(/^(\\d{1,2})(?:\u65E5|\u865F)?$/); if (m && +m[1] >= 1 && +m[1] <= 31) return +m[1];
    m = s.match(/(\\d{1,2})\\s*[\\/\\-\u6708.]\\s*(\\d{1,2})/); if (m && +m[2] >= 1 && +m[2] <= 31) return +m[2];
    return null;
  }
  var OFF = /^(\u4F11|\u4F8B|\u4F8B\u5047|\u4F11\u5047|off|OFF|-|\uFF0D|x|X|\u7279\u4F11|\u5047)$/;
  $('iParse').onclick = function () {
    var rows = $('iText').value.trim() ? textRows($('iText').value) : rawRows;
    if (!rows || !rows.length) return msg('iMsg', '\u8ACB\u5148\u9078\u6A94\u6848\u6216\u8CBC\u4E0A\u73ED\u8868', 'err');
    var month = $('iMonth').value; if (!month) return msg('iMsg', '\u8ACB\u9078\u64C7\u6708\u4EFD', 'err');
    var days = monthDays(month), hIdx = -1, cols = {};
    for (var r = 0; r < Math.min(rows.length, 15) && hIdx < 0; r++) {
      var c2 = {}, n = 0; rows[r].forEach(function (v, ci) { var d = dayOf(v); if (d && d <= days) { c2[ci] = d; n++; } });
      if (n >= 7) { hIdx = r; cols = c2; }
    }
    if (hIdx < 0) return msg('iMsg', '\u627E\u4E0D\u5230\u65E5\u671F\u6A19\u984C\u5217\uFF08\u8981\u6709 1\u30012\u30013\u2026 \u6216 11/1\u300111/2\u2026\uFF09', 'err');
    var firstDayCol = Math.min.apply(null, Object.keys(cols).map(Number));
    var entries = [], names = [], codes = {}, siteNames = {};
    rows.slice(hIdx + 1).forEach(function (row) {
      var name = ''; for (var i = 0; i < firstDayCol; i++) { var v = String(row[i] == null ? '' : row[i]).trim(); if (v && !/^\\d+$/.test(v)) { name = v; break; } }
      if (!name) return; names.push(name);
      Object.keys(cols).forEach(function (ci) {
        var raw = String(row[ci] == null ? '' : row[ci]).trim(), d = cols[ci], date = month + '-' + (d < 10 ? '0' : '') + d;
        var c = OFF.test(raw) ? { code: '', site: '' } : splitCell(raw);
        if (c.code) codes[c.code] = (codes[c.code] || 0) + 1; if (c.site) siteNames[c.site] = 1;
        entries.push({ name: name, date: date, code: c.code, site: c.site });
      });
    });
    if (!entries.length) return msg('iMsg', '\u6C92\u6709\u8B80\u5230\u4EFB\u4F55\u54E1\u5DE5\u5217', 'err');
    var known = SHIFTS.map(function (s) { return s.code; }), unknown = Object.keys(codes).filter(function (c) { return known.indexOf(c) < 0; });
    var newEmps = names.filter(function (n) { return !EMPS.some(function (e) { return e.name === n; }); });
    var badSites = Object.keys(siteNames).filter(function (s) { return !SITES.some(function (x) { return x.name === s; }); });
    parsed = entries;
    var t = '\u8B80\u5230 ' + names.length + ' \u4F4D\u54E1\u5DE5\u3001' + Object.keys(cols).length + ' \u5929\u3002\\n\u73ED\u5225\u4F7F\u7528\u6B21\u6578\uFF1A' + Object.keys(codes).map(function (c) { return c + '\xD7' + codes[c]; }).join('\u3001');
    if (newEmps.length) t += '\\n\u6703\u65B0\u589E\u54E1\u5DE5\uFF1A' + newEmps.join('\u3001');
    var bad = false;
    if (unknown.length) { t += '\\n\u26A0 \u6C92\u6709\u8A2D\u5B9A\u7684\u73ED\u5225\uFF1A' + unknown.join('\u3001') + '\uFF08\u8ACB\u5148\u5230\u300C\u73ED\u5225\u300D\u65B0\u589E\uFF09'; bad = true; }
    if (badSites.length) { t += '\\n\u26A0 \u6C92\u6709\u8A2D\u5B9A\u7684\u5DE5\u5730\uFF1A' + badSites.join('\u3001'); bad = true; }
    t += '\\n\u6CE8\u610F\uFF1A\u532F\u5165\u6703\u8986\u84CB\u9019\u4E9B\u54E1\u5DE5\u8A72\u6708\u4EFD\u7684\u73ED\u8868\uFF0C\u7A7A\u767D\u6216\u300C\u4F11\u300D\u6703\u6E05\u9664\u7576\u5929\u7684\u73ED\u3002';
    msg('iMsg', t, bad ? 'err' : ''); $('iGo').disabled = bad;
  };
  $('iGo').onclick = function () {
    if (!parsed) return; $('iGo').disabled = true;
    api('/schedule', { entries: parsed, createMissing: true }).then(function (d) {
      msg('iMsg', '\u532F\u5165\u5B8C\u6210\uFF1A' + d.saved + ' \u683C' + (d.created.length ? '\uFF0C\u65B0\u589E\u54E1\u5DE5 ' + d.created.length + ' \u4F4D' : '') + (d.resigned && d.resigned.length ? '\uFF1B\u5DF2\u96E2\u8077\u4E0D\u6392\u5165\uFF1A' + d.resigned.join('\u3001') : ''), 'ok');
      parsed = null; $('mMonth').value = $('iMonth').value; loaders.sched();
    }).catch(function (e) { $('iGo').disabled = false; msg('iMsg', e.message + (e.data && e.data.problems ? '\\n' + e.data.problems.join('\\n') : ''), 'err'); });
  };

  // ---------- \u54E1\u5DE5 ----------
  function siteSelect(val, withNone) {
    var s = el('select'); if (withNone !== false) { var o = el('option', '\uFF08\u672A\u8A2D\u5B9A\uFF09'); o.value = ''; s.appendChild(o); }
    SITES.forEach(function (x) { var o = el('option', x.name); o.value = x.id; s.appendChild(o); }); s.value = val || ''; return s;
  }
  function idvCount() { api('/idv').then(function (d) { $('idvMsg').textContent = '\u76EE\u524D\u540D\u55AE\uFF1A' + d.count + ' \u7B46'; }).catch(function () {}); }
  $('idvFile').onchange = function () {
    var f = this.files[0]; if (!f) return; $('idvMsg').textContent = '\u8B80\u53D6\u4E2D\u2026';
    loadXLSX().then(function () { return f.arrayBuffer(); }).then(function (buf) {
      var wb = XLSX.read(buf, { type: 'array' }), aoa = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: false });
      var head = (aoa[0] || []).map(function (x) { return String(x || ''); });
      var ni = head.findIndex(function (x) { return x.indexOf('\u59D3\u540D') >= 0; }), ii = head.findIndex(function (x) { return x.indexOf('\u8EAB\u5206\u8B49') >= 0; });
      if (ni < 0 || ii < 0) throw new Error('\u627E\u4E0D\u5230\u300C\u59D3\u540D\u300D\u6216\u300C\u8EAB\u5206\u8B49\u300D\u6B04\u4F4D');
      var rows = aoa.slice(1).filter(function (r) { return r[ni]; }).map(function (r) { return [String(r[ni]), (function (v) { v = String(v == null ? '' : v).toUpperCase().replace(/[\\s-]+/g, ''); return /^[A-Z][0-9A-D]\\d{8}$/.test(v) ? v : v.replace(/\\D+/g, '').padStart(5, '0').slice(-5); })(r[ii])]; });
      if (!confirm('\u532F\u5165 ' + rows.length + ' \u7B46\uFF0C\u53D6\u4EE3\u76EE\u524D\u7684\u540D\u55AE\uFF1F')) return null;
      return api('/idv', { rows: rows });
    }).then(function (d) { if (d) { $('idvMsg').textContent = '\u5DF2\u532F\u5165 ' + d.saved + ' \u7B46' + (d.bad.length ? '\uFF1B\u683C\u5F0F\u4E0D\u5C0D\u7565\u904E\uFF1A' + d.bad.join('\u3001') : ''); } })
      .catch(function (e) { $('idvMsg').textContent = '\u532F\u5165\u5931\u6557\uFF1A' + e.message; });
    this.value = '';
  };
  loaders.emp = function () {
    idvCount();
    apkStatus();
    refreshBase().then(function () {
      var es = $('eSite'), keep = es.value, fresh = siteSelect(keep); es.innerHTML = fresh.innerHTML; es.value = keep;
      var tb = $('eRows'); tb.innerHTML = '';
      EMPS.forEach(function (e) {
        var tr = el('tr'); if (!e.active || e.emp_status === '\u96E2\u8077') tr.style.opacity = .5;
        var nm = td(tr, e.name); if (e.title || e.dept_name) { nm.appendChild(el('br')); nm.appendChild(el('span', [e.title, e.dept_name].filter(Boolean).join('\u30FB'), 'muted')); }
        td(tr, e.emp_status ? el('span', e.emp_status + (e.emp_since ? ' ' + e.emp_since : ''), 'tag ' + (e.emp_status === '\u96E2\u8077' ? 't-missing' : 't-ok')) : el('span', '\u2014', 'muted'));
        var no = el('input'); no.value = e.emp_no || ''; no.size = 7; no.placeholder = '\u672A\u586B'; no.style.padding = '4px 6px';
        no.onchange = function () { api('/employees/empno', { id: e.id, emp_no: no.value.trim() }).then(function () { no.style.background = '#dcfce7'; }).catch(function (x) { alert(x.message || x); }); };
        td(tr, no);
        var ap = el('input'); ap.value = e.auto_ping || ''; ap.size = 18; ap.placeholder = '\u4F8B 1-5 09:00,12:00,18:00\uFF0F\u73ED\u8868\uFF0F\u4E0D\u8FFD\u8E64'; ap.style.padding = '4px 6px';
        ap.onchange = function () { api('/employees/auto', { id: e.id, auto_ping: ap.value.trim() }).then(function () { ap.style.background = '#dcfce7'; }).catch(function (x) { ap.style.background = '#fee2e2'; alert(x.message || x); }); };
        td(tr, ap);
        var rm = el('input'); rm.type = 'checkbox'; rm.checked = !!e.roam; rm.title = '\u5E79\u90E8\u3001\u7763\u5C0E\u3001\u6A5F\u52D5\uFF1A\u4E0D\u6BD4\u5C0D\u6848\u5834\uFF0C\u53EA\u8A18\u6642\u9593\u8207\u4F4D\u7F6E';
        rm.onchange = function () { api('/employees/roam', { id: e.id, roam: rm.checked }).catch(function (x) { alert(x.message || x); rm.checked = !rm.checked; }); };
        td(tr, rm);
        var vw = el('input'); vw.type = 'checkbox'; vw.checked = !!e.viewer; vw.title = '\u8003\u52E4\u67E5\u6838\u5E33\u865F\uFF1A\u624B\u6A5F\u4E0A\u53EF\u67E5\u672A\u5230\u73ED\u3001\u5404\u6848\u5834\u4EBA\u54E1\u3001\u5E79\u90E8\u6A5F\u52D5\u4F4D\u7F6E\uFF1B\u672C\u4EBA\u6253\u5361\u4E0D\u6BD4\u5C0D\u6848\u5834';
        vw.onchange = function () { api('/employees/viewer', { id: e.id, viewer: vw.checked }).catch(function (x) { alert(x.message || x); vw.checked = !vw.checked; }); };
        td(tr, vw);
        var ss = siteSelect(e.site_id); ss.onchange = function () { api('/employees/update', { id: e.id, site_id: +ss.value || null, active: e.active, max_devices: e.max_devices }).then(loaders.emp); }; td(tr, ss);
        td(tr, el('span', !e.active ? '\u505C\u7528' : e.bound ? '\u5DF2\u7D81\u5B9A' : '\u672A\u7D81\u5B9A', 'tag ' + (!e.active ? 't-pending' : e.bound ? 't-ok' : 't-late')));
        if (e.self) { tr.lastChild.appendChild(document.createTextNode(' ')); tr.lastChild.appendChild(el('span', '\u81EA\u884C\u767B\u8A18', 'tag t-late')); }
        var dv = el('span'); dv.appendChild(document.createTextNode((e.deviceKinds.join('\u3001') || '\u2014') + '\u3000\u4E0A\u9650 '));
        var mx = el('select'); [1, 2, 3, 20].forEach(function (n) { var o = el('option', n === 20 ? '\u4E0D\u9650\uFF08\u7BA1\u7406\u54E1\u6E2C\u8A66\uFF09' : n + ' \u53F0'); o.value = n; mx.appendChild(o); }); mx.value = e.max_devices || 2;
        mx.style.padding = '4px'; mx.onchange = function () { api('/employees/update', { id: e.id, site_id: e.site_id, active: e.active, max_devices: +mx.value }).then(loaders.emp); };
        dv.appendChild(mx); td(tr, dv);
        td(tr, e.bound_at ? new Date(Date.parse(e.bound_at) + 8 * 3600e3).toISOString().slice(0, 16).replace('T', ' ') : '');
        td(tr, e.last || '');
        var act = el('span');
        var scb = el('button', 'iPhone \u6377\u5F91', 'sm'); scb.title = '\u7522\u751F iPhone \u6377\u5F91\u81EA\u52D5\u56DE\u5831\u4EE3\u78BC';
        scb.onclick = function () {
          if (!confirm('\u8981\u5E6B\u300C' + e.name + '\u300D\u7522\u751F iPhone \u6377\u5F91\u4EE3\u78BC\u55CE\uFF1F\\n\uFF08\u4E4B\u524D\u7522\u751F\u904E\u7684\u6377\u5F91\u4EE3\u78BC\u6703\u5931\u6548\uFF09')) return;
          api('/employees/shortcut', { id: e.id }).then(function (d) { showShortcut(e.name, d); }).catch(function (x) { alert(x.message || x); });
        };
        act.appendChild(scb);
        var msb = el('button', '\u50B3\u8A0A\u606F', 'sm'); msb.title = '\u50B3\u8A0A\u606F\u7D66\u9019\u4F4D\u54E1\u5DE5\uFF08\u986F\u793A\u5728\u4ED6 App \u9996\u9801\u7684\u300C\u901A\u77E5\u300D\uFF09';
        msb.onclick = function () {
          var t = prompt('\u50B3\u8A0A\u606F\u7D66\u300C' + e.name + '\u300D\uFF08\u6703\u986F\u793A\u5728\u4ED6 App \u9996\u9801\u7684\u300C\u901A\u77E5\u300D\uFF09\uFF1A');
          if (!t || !t.trim()) return;
          api('/employees/message', { id: e.id, body: t.trim() }).then(function () { alert('\u5DF2\u9001\u51FA\uFF0C' + e.name + ' \u6253\u958B App \u5C31\u6703\u770B\u5230'); }).catch(function (x) { alert(x.message || x); });
        };
        act.appendChild(document.createTextNode(' ')); act.appendChild(msb);
        if (e.bound) act.appendChild(confirmBtn('\u89E3\u9664\u7D81\u5B9A', 'danger', function () { api('/employees/unbind', { id: e.id }).then(loaders.emp); }));
        act.appendChild(document.createTextNode(' '));
        act.appendChild(confirmBtn(e.active ? '\u505C\u7528' : '\u555F\u7528', '', function () { api('/employees/update', { id: e.id, site_id: e.site_id, active: !e.active, max_devices: e.max_devices }).then(loaders.emp); }));
        td(tr, act); tb.appendChild(tr);
      });
      if (!EMPS.length) { var tr = el('tr'); var c = td(tr, '\u9084\u6C92\u6709\u54E1\u5DE5'); c.colSpan = 10; c.className = 'muted'; tb.appendChild(tr); }
    }).catch(err('eMsg'));
  };
  $('eShare').onclick = function () { copyText('\u51FA\u52E4\u6253\u5361\uFF08iPhone\uFF09\uFF1A\\n' + location.origin + '/?openExternalBrowser=1', function () { $('eShareMsg').textContent = '\u5DF2\u8907\u88FD iPhone \u9023\u7D50'; }); };
  $('eShareA').onclick = function () { copyText('\u51FA\u52E4\u6253\u5361\uFF08\u5B89\u5353 App\uFF09\uFF1A\\n' + location.origin + '/android?openExternalBrowser=1', function () { $('eShareMsg').textContent = '\u5DF2\u8907\u88FD\u5B89\u5353\u9023\u7D50'; }); };
  function apkStatus() { api('/apk').then(function (d) { $('apkMsg').textContent = d.source === 'github' ? '\u76EE\u524D\u7248\u672C\uFF1A' + d.latest + '\uFF08\u81EA\u52D5\u5F9E GitHub \u53D6\u5F97\u6700\u65B0\u7248\uFF0C\u4E0D\u7528\u624B\u52D5\u4E0A\u67B6\uFF09' : d.apk ? '\u76EE\u524D\u7248\u672C\uFF1A' + (d.apk.version || '') + '\uFF08' + Math.round(d.apk.size / 1024) + ' KB\uFF09' : '\u5C1A\u672A\u4E0A\u67B6\u5B89\u5353 App'; }).catch(function () {}); }
  $('apkUp').onclick = function () {
    var f = $('apkFile').files[0]; if (!f) { $('apkMsg').textContent = '\u8ACB\u5148\u9078 APK \u6A94'; return; }
    var m = f.name.match(/v?(\\d+\\.\\d+\\.\\d+)/), rd = new FileReader();
    rd.onload = function () { var b64 = String(rd.result).split(',')[1];
      api('/apk', { data: b64, version: m ? 'v' + m[1] : '' }).then(function () { $('apkMsg').textContent = m ? '\u5DF2\u4E0A\u67B6 \u2713 \u54E1\u5DE5\u6253\u958B App \u6703\u63D0\u793A\u66F4\u65B0' : '\u5DF2\u4E0A\u67B6\uFF0C\u4F46\u6A94\u540D\u6C92\u6709\u7248\u672C\u865F\uFF08\u4F8B\u5982 v1.0.9\uFF09\uFF0CApp \u4E0D\u6703\u63D0\u793A\u66F4\u65B0'; if (m) setTimeout(apkStatus, 4000); }).catch(function (e) { $('apkMsg').textContent = e.message; }); };
    rd.readAsDataURL(f);
  };
  $('eAdd').onclick = function () {
    var names = $('eNames').value.split(/\\n|,|\u3001/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (!names.length) return msg('eMsg', '\u8ACB\u8F38\u5165\u59D3\u540D', 'err');
    api('/employees', { names: names, site_id: +$('eSite').value || null }).then(function () { $('eNames').value = ''; msg('eMsg', '\u5DF2\u65B0\u589E ' + names.length + ' \u4F4D', 'ok'); loaders.emp(); }).catch(err('eMsg'));
  };

  // ---------- \u73ED\u5225 ----------
  loaders.shift = function () {
    api('/shifts').then(function (d) {
      SHIFTS = d.shifts; var tb = $('fRows'); tb.innerHTML = '';
      d.shifts.forEach(function (s) {
        var tr = el('tr'); td(tr, s.code); td(tr, s.name); td(tr, s.start + '\u2013' + s.end + (s.end <= s.start ? '\uFF08\u8DE8\u591C\uFF09' : ''));
        var a = el('span'); var eb = el('button', '\u7DE8\u8F2F', 'sm'); eb.onclick = function () { $('fCode').value = s.code; $('fName').value = s.name; $('fStart').value = s.start; $('fEnd').value = s.end; };
        a.appendChild(eb); a.appendChild(document.createTextNode(' ')); a.appendChild(confirmBtn('\u522A\u9664', 'danger', function () { api('/shifts/delete', { code: s.code }).then(loaders.shift); }));
        td(tr, a); tb.appendChild(tr);
      });
      if (!d.shifts.length) { var tr = el('tr'); var c = td(tr, '\u9084\u6C92\u6709\u73ED\u5225'); c.colSpan = 4; c.className = 'muted'; tb.appendChild(tr); }
    }).catch(err('fMsg'));
  };
  $('fSave').onclick = function () {
    api('/shifts', { code: $('fCode').value.trim(), name: $('fName').value.trim(), start: $('fStart').value, end: $('fEnd').value })
      .then(function () { msg('fMsg', '\u5DF2\u5132\u5B58', 'ok'); $('fCode').value = $('fName').value = ''; loaders.shift(); }).catch(err('fMsg'));
  };

  // ---------- \u5DE5\u5730 ----------
  var editSite = null;
  loaders.site = function () {
    loadGaps();
    api('/sites').then(function (d) {
      SITES = d.sites; var tb = $('sRows'); tb.innerHTML = '';
      d.sites.forEach(function (s) {
        var tr = el('tr'); td(tr, s.name); td(tr, mapLink(s.lat, s.lng, s.lat.toFixed(6) + ', ' + s.lng.toFixed(6))); td(tr, s.radius + ' m');
        var a = el('span'); var eb = el('button', '\u7DE8\u8F2F', 'sm');
        eb.onclick = function () { editSite = s.id; $('sName').value = s.name; $('sCoord').value = s.lat + ', ' + s.lng; $('sRadius').value = s.radius; $('sCancel').style.display = ''; window.scrollTo(0, 0); };
        a.appendChild(eb); a.appendChild(document.createTextNode(' ')); a.appendChild(confirmBtn('\u505C\u7528', 'danger', function () { api('/sites/delete', { id: s.id }).then(loaders.site); }));
        td(tr, a); tb.appendChild(tr);
      });
      if (!d.sites.length) { var tr = el('tr'); var c = td(tr, '\u9084\u6C92\u6709\u5DE5\u5730'); c.colSpan = 4; c.className = 'muted'; tb.appendChild(tr); }
    }).catch(err('sMsg'));
  };
  function loadGaps() {
    api('/sites/gaps').then(function (d) {
      var tb = $('gapRows'); tb.innerHTML = ''; $('gapCard').style.display = d.gaps.length ? '' : 'none'; $('gapN').textContent = d.gaps.length + ' \u500B';
      d.gaps.forEach(function (g) {
        var tr = el('tr'); td(tr, g.name); td(tr, g.src.join('\u3001')); td(tr, g.n); td(tr, g.first);
        var a = el('span'), ab = el('button', '\u52A0\u5EA7\u6A19', 'sm primary');
        ab.onclick = function () { resetSite(); $('sName').value = g.name; $('sCoord').focus(); window.scrollTo(0, 0); msg('sMsg', '\u8CBC\u4E0A\u300C' + g.name + '\u300D\u7684\u7D93\u7DEF\u5EA6\u5F8C\u6309\u5132\u5B58', ''); };
        a.appendChild(ab); a.appendChild(document.createTextNode(' '));
        a.appendChild(confirmBtn('\u4E0D\u662F\u6848\u5834', '', function () { api('/sites/ignore', { name: g.name }).then(loadGaps); }));
        td(tr, a); tb.appendChild(tr);
      });
    }).catch(function () {});
  }
  function resetSite() { editSite = null; $('sName').value = $('sCoord').value = ''; $('sRadius').value = 200; $('sCancel').style.display = 'none'; }
  $('sCancel').onclick = resetSite;
  $('sAdd').onclick = function () {
    var m = $('sCoord').value.match(/(-?\\d+(?:\\.\\d+)?)\\s*[,\uFF0C\\s]\\s*(-?\\d+(?:\\.\\d+)?)/);
    if (!m) {
      var addr = $('sCoord').value.trim();
      if (!/[\u8DEF\u8857\u9053\u5DF7\u5F04\u865F\u6BB5]/.test(addr)) return msg('sMsg', '\u8ACB\u8CBC\u7D93\u7DEF\u5EA6\uFF08\u4F8B\uFF1A25.0330, 121.5654\uFF09\u6216\u5B8C\u6574\u5730\u5740', 'err');
      msg('sMsg', '\u7528\u5730\u5740\u67E5\u5EA7\u6A19\u4E2D\u2026');
      return api('/sites/geocode', { addr: addr }).then(function (g) {
        $('sCoord').value = g.lat.toFixed(6) + ', ' + g.lng.toFixed(6);
        if (g.level !== '\u9580\u724C') $('sRadius').value = g.level === '\u5F04' ? 250 : 400;
        var box = $('sMsg'); box.innerHTML = ''; box.className = 'msg';
        box.appendChild(document.createTextNode('\u67E5\u5230\uFF08\u7CBE\u78BA\u5230' + g.level + (g.level === '\u9580\u724C' ? '' : '\uFF0C\u4E0D\u662F\u9580\u724C\uFF0C\u7BC4\u570D\u5DF2\u653E\u5927') + '\uFF09\uFF1A')); box.appendChild(mapLink(g.lat, g.lng, '\u5728\u5730\u5716\u78BA\u8A8D'));
        box.appendChild(document.createTextNode('\u3000\u6C92\u554F\u984C\u518D\u6309\u4E00\u6B21\u300C\u5132\u5B58\u300D\u3002'));
      }).catch(err('sMsg'));
    }
    api('/sites', { id: editSite, name: $('sName').value.trim(), lat: +m[1], lng: +m[2], radius: +$('sRadius').value || 200 })
      .then(function () { msg('sMsg', '\u5DF2\u5132\u5B58', 'ok'); resetSite(); loaders.site(); }).catch(err('sMsg'));
  };

  // ---------- \u6279\u6B21\u532F\u5165\u5DE5\u5730 ----------
  var bParsed = null;
  var LINE_RE = /^(.+?)[\\s,\uFF0C\u3001:\uFF1A|]+(-?\\d{1,3}\\.\\d+)\\s*[,\uFF0C\\s]\\s*(-?\\d{1,3}\\.\\d+)(?:\\s*[,\uFF0C\\s]\\s*(\\d{2,4}))?\\s*(?:\u516C\u5C3A|m|M)?\\s*$/;
  $('bFile').onchange = function () {
    var f = this.files[0]; if (!f) return;
    var rd = new FileReader(); msg('bMsg', '\u8B80\u53D6\u4E2D\u2026');
    rd.onload = function () {
      try {
        var wb = XLSX.read(new Uint8Array(rd.result), { type: 'array' }), lines = [];
        wb.SheetNames.forEach(function (sn) {
          var rows = XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1, defval: '' }), hi = -1, c = {};
          for (var r = 0; r < Math.min(rows.length, 15) && hi < 0; r++) {
            var t = rows[r].map(function (x) { return String(x).replace(/\\s/g, ''); }), k = {};
            t.forEach(function (x, i) {
              if (k.lat == null && /\u7DEF\u5EA6|lat/i.test(x) && !/\u7D93\u7DEF/.test(x)) k.lat = i;
              else if (k.lng == null && /\u7D93\u5EA6|lng|lon/i.test(x) && !/\u7D93\u7DEF/.test(x)) k.lng = i;
              else if (k.ll == null && /\u7D93\u7DEF|\u5EA7\u6A19|\u5750\u6A19|GPS/i.test(x)) k.ll = i;
              else if (k.r == null && /\u7BC4\u570D|\u534A\u5F91|\u8DDD\u96E2|radius/i.test(x)) k.r = i;
              else if (k.name == null && /\u540D\u7A31|\u5730\u9EDE|\u6848\u5834|\u5DE5\u5730|\u64DA\u9EDE|name/i.test(x)) k.name = i;
            });
            if (k.name != null && ((k.lat != null && k.lng != null) || k.ll != null)) { hi = r; c = k; }
          }
          if (hi < 0) return;
          rows.slice(hi + 1).forEach(function (row) {
            var name = String(row[c.name] || '').trim(), lat, lng;
            if (c.lat != null) { lat = parseFloat(row[c.lat]); lng = parseFloat(row[c.lng]); }
            else { var m = String(row[c.ll]).match(/(-?\\d+\\.\\d+)\\s*[,\uFF0C\\s]\\s*(-?\\d+\\.\\d+)/); if (m) { lat = +m[1]; lng = +m[2]; } }
            if (!name || !isFinite(lat) || !isFinite(lng)) return;
            var rr = c.r != null ? parseInt(String(row[c.r]).replace(/[^\\d]/g, ''), 10) : NaN;
            lines.push(name.replace(/[,\uFF0C]/g, ' ') + ', ' + lat + ', ' + lng + (rr >= 20 && rr <= 5000 ? ', ' + rr : ''));
          });
        });
        if (!lines.length) return msg('bMsg', '\u6A94\u6848\u88E1\u627E\u4E0D\u5230\u300C\u540D\u7A31\uFF0F\u7DEF\u5EA6\uFF0F\u7D93\u5EA6\u300D\u6B04\u4F4D\uFF0C\u8ACB\u78BA\u8A8D\u662F\u4EBA\u6613\u532F\u51FA\u7684\u6253\u5361\u5730\u9EDE\u6A94', 'err');
        $('bText').value = lines.join('\\n'); $('bParse').onclick();
      } catch (e) { msg('bMsg', '\u8B80\u4E0D\u5230\u9019\u500B\u6A94\u6848\uFF1A' + e.message, 'err'); }
    };
    loadXLSX().then(function () { rd.readAsArrayBuffer(f); }).catch(function (e) { msg('bMsg', e.message, 'err'); }); this.value = '';
  };
  $('bText').oninput = function () { $('bGo').disabled = true; bParsed = null; };
  $('bParse').onclick = function () {
    var def = Math.round(+$('bRadius').value) || 200, out = [], bad = [], seen = {};
    $('bText').value.replace(/\\r/g, '').split('\\n').forEach(function (raw, i) {
      var line = raw.replace(/\\t/g, ' ').trim(); if (!line) return;
      var m = line.match(LINE_RE);
      if (!m) { bad.push(i + 1); return; }
      var name = m[1].replace(/[\\s,\uFF0C\u3001:\uFF1A|]+$/, '').trim(), lat = +m[2], lng = +m[3], r = m[4] ? +m[4] : def;
      if (Math.abs(lat) > 90 || Math.abs(lng) > 180) { bad.push(i + 1); return; }
      if (lat > 100 || (Math.abs(lng) < 90 && Math.abs(lat) > 90)) { bad.push(i + 1); return; }
      seen[name] = out.length; out.push({ name: name, lat: lat, lng: lng, radius: r });
    });
    var uniq = Object.keys(seen).map(function (k) { return out[seen[k]]; });
    var tb = $('bRows'); tb.innerHTML = '';
    uniq.forEach(function (s, i) {
      var tr = el('tr'); td(tr, i + 1); td(tr, s.name); td(tr, mapLink(s.lat, s.lng, s.lat + ', ' + s.lng)); td(tr, s.radius + ' m');
      var ex = SITES.filter(function (x) { return x.name === s.name; })[0];
      var same = ex && Math.abs(ex.lat - s.lat) < 1e-6 && Math.abs(ex.lng - s.lng) < 1e-6 && ex.radius === s.radius;
      td(tr, el('span', same ? '\u4E0D\u8B8A' : ex ? '\u66F4\u65B0\u5EA7\u6A19' : '\u65B0\u589E', 'tag ' + (same ? '' : ex ? 't-late' : 't-ok'))); tb.appendChild(tr);
    });
    $('bPrev').style.display = uniq.length ? '' : 'none';
    bParsed = uniq.length ? uniq : null; $('bGo').disabled = !bParsed;
    var t = '\u8B80\u5230 ' + uniq.length + ' \u500B\u5DE5\u5730\u3002' + (out.length > uniq.length ? '\uFF08\u91CD\u8907\u7684\u540D\u7A31\u4EE5\u6700\u5F8C\u4E00\u884C\u70BA\u6E96\uFF09' : '') + '\\n\u9EDE\u5EA7\u6A19\u53EF\u4EE5\u958B Google \u5730\u5716\u78BA\u8A8D\u4F4D\u7F6E\u3002';
    if (bad.length) t += '\\n\u26A0 \u7B2C ' + bad.join('\u3001') + ' \u884C\u770B\u4E0D\u61C2\uFF0C\u5DF2\u7565\u904E\u3002\u683C\u5F0F\uFF1A\u540D\u7A31, \u7DEF\u5EA6, \u7D93\u5EA6';
    msg('bMsg', t, bad.length ? 'err' : '');
  };
  $('bGo').onclick = function () {
    if (!bParsed) return; $('bGo').disabled = true;
    api('/sites/bulk', { sites: bParsed }).then(function (d) {
      msg('bMsg', '\u5B8C\u6210\uFF1A\u65B0\u589E ' + d.added + ' \u500B\u3001\u66F4\u65B0 ' + d.updated + ' \u500B', 'ok'); $('bText').value = ''; $('bPrev').style.display = 'none'; bParsed = null; loaders.site();
    }).catch(function (e) { $('bGo').disabled = false; if (e.message !== '401') msg('bMsg', e.message, 'err'); });
  };

  // ---------- \u6253\u5361 QR Code\uFF08\u53EA\u5728\u5F8C\u53F0\uFF09----------
  function loadQR() {
    if (window.qrcode) return Promise.resolve();
    return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js'; s.onload = res; s.onerror = function () { rej(new Error('QR \u5143\u4EF6\u8F09\u5165\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u7DB2\u8DEF')); }; document.head.appendChild(s); });
  }
  var qrData = '';
  function svgQR(text, box) { var q = qrcode(0, 'M'); q.addData(text); q.make(); box.innerHTML = q.createSvgTag({ cellSize: 10, margin: 3, scalable: true }); var s = box.querySelector('svg'); s.style.width = '100%'; s.style.height = 'auto'; return q; }
  $('qrBtn').onclick = function () {
    var url = location.origin + '/?openExternalBrowser=1';
    Promise.all([loadQR(), api('/apk').catch(function () { return {}; })]).then(function (r) {
      var q = svgQR(url, $('qrImg')); qrData = q.createDataURL(12, 4); $('qrUrl').textContent = url;
      var has = r[1] && r[1].apk;
      $('apkCol').style.display = has ? '' : 'none'; $('apkHint').style.display = has ? '' : 'none';
      if (has) { var au = location.origin + '/android?openExternalBrowser=1'; svgQR(au, $('qrApk')); $('apkUrl').textContent = au + '\uFF08' + (r[1].apk.version || '') + '\uFF09'; }
      var qs = $('qrSite'); qs.innerHTML = '<option value="">\uFF08\u4E0D\u6307\u5B9A\u6848\u5834\uFF09</option>'; SITES.forEach(function (x) { if (x.active !== 0) { var o = document.createElement('option'); o.value = o.textContent = x.name; qs.appendChild(o); } });
      $('qrBox').style.display = 'block';
    }).catch(function (e) { alert(e.message); });
  };
  $('qrJoin').onclick = function () { var v = $('qrSite').value; window.open('/join' + (v ? '?site=' + encodeURIComponent(v) : ''), '_blank'); };
  $('qrClose').onclick = function () { $('qrBox').style.display = 'none'; };
  $('qrDl').onclick = function () { var a = el('a'); a.href = qrData; a.download = '\u51FA\u52E4\u6253\u5361QRCode.gif'; a.click(); };
  $('qrCopy').onclick = function () { copyText(location.origin + '/?openExternalBrowser=1', function () { $('qrCopy').textContent = '\u5DF2\u8907\u88FD \u2713'; }); };

  // ---------- \u5B9A\u4F4D\u7D00\u9304 ----------
  $('pDate').value = today();
  var ERR = { denied: '\u62D2\u7D55\u5B9A\u4F4D', timeout: '\u5B9A\u4F4D\u903E\u6642', unavailable: '\u7121\u6CD5\u5B9A\u4F4D', unsupported: '\u4E0D\u652F\u63F4\u5B9A\u4F4D', no_location: '\u7121\u4F4D\u7F6E' };
  loaders.ping = function () {
    api('/pings?date=' + $('pDate').value).then(function (d) {
      var tb = $('pRows'); tb.innerHTML = '';
      d.pings.forEach(function (p) {
        var tr = el('tr'); td(tr, p.time); td(tr, p.name);
        if (p.lat == null) td(tr, '\u2014');
        else if (p.at) td(tr, el('span', p.at.name + '\uFF08' + p.at.dist + ' m\uFF09', 'tag t-ok'));
        else td(tr, el('span', '\u7121\u5C0D\u61C9\u4E0A\u73ED\u5730\u9EDE' + (p.nearest ? '\uFF08\u6700\u8FD1\uFF1A' + p.nearest.name + ' ' + p.nearest.dist + ' m\uFF09' : ''), 'tag t-far'));
        td(tr, p.lat != null ? mapLink(p.lat, p.lng, p.lat.toFixed(5) + ', ' + p.lng.toFixed(5)) : el('span', ERR[p.err] || p.err, 'tag t-missing'));
        td(tr, p.acc != null ? '\xB1' + Math.round(p.acc) + ' m' : ''); td(tr, p.ip); tb.appendChild(tr);
      });
      if (!d.pings.length) { var tr = el('tr'); var c = td(tr, '\u9019\u5929\u6C92\u6709\u7D00\u9304'); c.colSpan = 6; c.className = 'muted'; tb.appendChild(tr); }
    });
  };
  $('pLoad').onclick = loaders.ping;

  // ---------- \u5B89\u5353 App \u4EBA\u54E1\u5B9A\u4F4D ----------
  var aSel = null;
  function placeTag(at, nearest) {
    if (at) return el('span', at.name + '\uFF08' + at.dist + ' m\uFF09', 'tag t-ok');
    return el('span', '\u7121\u5C0D\u61C9\u4E0A\u73ED\u5730\u9EDE' + (nearest ? '\uFF08\u6700\u8FD1\uFF1A' + nearest.name + ' ' + nearest.dist + ' m\uFF09' : ''), 'tag t-far');
  }
  function ago(ms, now) { var m = Math.round((now - ms) / 60e3); return m < 60 ? m + ' \u5206\u9418\u524D' : m < 1440 ? Math.round(m / 60) + ' \u5C0F\u6642\u524D' : Math.round(m / 1440) + ' \u5929\u524D'; }
  function showMap(lat, lng) { $('aMap').src = 'https://maps.google.com/maps?q=' + lat + ',' + lng + '&z=16&output=embed'; }
  function loadTracked() {
    api('/tracked').then(function (d) {
      var tb = $('tkRows'); tb.innerHTML = '';
      var on = d.list.filter(function (r) { return r.app > 0; }).length, web = d.list.filter(function (r) { return !r.app && r.dev > 0; }).length;
      var st = $('tkStats'); st.innerHTML = '';
      [['\u61C9\u8FFD\u8E64', d.list.length], ['\u5DF2\u88DD App\uFF0F\u6377\u5F91', on], ['\u53EA\u7D81\u7DB2\u9801\uFF08\u6293\u4E0D\u5230\u80CC\u666F\u4F4D\u7F6E\uFF09', web], ['\u5C1A\u672A\u7D81\u5B9A', d.list.length - on - web]].forEach(function (x) { var dv = el('div', x[0]); dv.prepend(el('b', String(x[1]))); st.appendChild(dv); });
      d.list.forEach(function (r) {
        var tr = el('tr'); td(tr, r.kind); td(tr, r.emp_no); td(tr, r.name); td(tr, r.title); td(tr, r.dept_name || '');
        td(tr, r.auto_ping === '\u73ED\u8868' ? '\u4F9D\u73ED\u8868' : r.auto_ping === '\u4E0D\u8FFD\u8E64' ? '\u4E0D\u8FFD\u8E64\uFF08\u53EA\u5728\u5916\u51FA\u6642\u6BB5\uFF09' : (r.auto_ping || '\u2014'));
        td(tr, el('span', r.app > 0 ? '\u5DF2\u88DD App' : r.dev > 0 ? '\u53EA\u7D81\u7DB2\u9801' : '\u672A\u7D81\u5B9A', 'tag ' + (r.app > 0 ? 't-ok' : r.dev > 0 ? 't-late' : 't-missing')));
        td(tr, r.last || '\u2014'); tb.appendChild(tr);
      });
    });
  }
  $('tkLoad').onclick = loadTracked;
  loaders.app = function () {
    loadTracked();
    $('aMsg').textContent = '\u8F09\u5165\u4E2D\u2026';
    api('/app-staff').then(function (d) {
      var tb = $('aRows'); tb.innerHTML = ''; $('aMsg').textContent = '\u5171 ' + d.staff.length + ' \u4EBA';
      d.staff.forEach(function (s) {
        var tr = el('tr'); if (!s.active) tr.style.opacity = .5;
        var nm = el('a', s.name); nm.href = '#'; nm.style.fontWeight = '700';
        nm.onclick = function (ev) { ev.preventDefault(); openStaff(s); }; td(tr, nm);
        td(tr, s.emp_no || '\u2014'); td(tr, s.auto_ping === '\u73ED\u8868' ? '\u4F9D\u73ED\u8868' : (s.auto_ping || '\u2014'));
        td(tr, s.loc ? s.loc.when + '\uFF08' + ago(s.loc.ms, d.now) + '\uFF09' : (s.last && s.last.err ? el('span', ERR[s.last.err] || s.last.err, 'tag t-missing') : '\u9084\u6C92\u6709\u5B9A\u4F4D'));
        td(tr, s.loc ? placeTag(s.loc.at, s.loc.nearest) : '');
        td(tr, s.has_app ? 'v' + (s.app_version || '?') : 'iPhone \u6377\u5F91');
        var lc = el('span');
        if (s.waiting) lc.appendChild(el('span', '\u5DF2\u8981\u6C42\uFF0C\u7B49\u5F85\u56DE\u5831\u2026', 'tag t-late'));
        else if (s.can_locate) {
          var lb = el('button', '\u7ACB\u5373\u5B9A\u4F4D', 'primary sm');
          lb.onclick = function () {
            lb.disabled = true;
            api('/employees/locate', { id: s.id }).then(function () { lb.replaceWith(el('span', s.has_app ? '\u5DF2\u8981\u6C42\uFF0C\u7B49\u5F85\u56DE\u5831\u2026' : '\u5DF2\u8981\u6C42\uFF0C\u4E0B\u500B\u6574\u9EDE\u56DE\u5831', 'tag t-late')); startWatch(); })
              .catch(function (x) { lb.disabled = false; alert(x.message || x); });
          };
          lc.appendChild(lb);
        } else lc.appendChild(el('span', s.auto_ping ? '\u975E\u4E0A\u73ED\u6642\u6BB5' : '\u672A\u8A2D\u5B9A\u5B9A\u6642\u5B9A\u4F4D', 'muted'));
        td(tr, lc);
        tb.appendChild(tr);
      });
      if (!d.staff.length) { var tr = el('tr'); var c = td(tr, '\u9084\u6C92\u6709\u4EBA\u7528\u5B89\u5353 App \u7D81\u5B9A'); c.colSpan = 7; c.className = 'muted'; tb.appendChild(tr); }
      if (d.staff.some(function (x) { return x.waiting; })) startWatch();
    }).catch(err('aMsg'));
  };
  function openStaff(s) {
    aSel = s; $('aDetail').style.display = ''; $('aName').textContent = s.name + (s.emp_no ? '\uFF08' + s.emp_no + '\uFF09' : '');
    $('aDate').value = s.loc ? s.loc.when.slice(0, 10) : today();
    if (s.loc) showMap(s.loc.lat, s.loc.lng); else $('aMap').removeAttribute('src');
    loadDay(); $('aDetail').scrollIntoView({ behavior: 'smooth' });
  }
  function loadDay() {
    if (!aSel) return;
    api('/pings?date=' + $('aDate').value + '&emp=' + aSel.id).then(function (d) {
      var tb = $('aPings'); tb.innerHTML = '';
      d.pings.forEach(function (p, i) {
        var tr = el('tr'); td(tr, p.time);
        td(tr, p.lat == null ? '\u2014' : placeTag(p.at, p.nearest));
        if (p.lat != null) { var a = el('a', '\u770B\u5730\u5716'); a.href = '#'; a.onclick = function (ev) { ev.preventDefault(); showMap(p.lat, p.lng); }; var c = td(tr, a); c.appendChild(document.createTextNode('\u3000')); c.appendChild(mapLink(p.lat, p.lng, 'Google \u5730\u5716')); }
        else td(tr, el('span', ERR[p.err] || p.err, 'tag t-missing'));
        td(tr, p.acc != null ? '\xB1' + Math.round(p.acc) + ' m' : ''); tb.appendChild(tr);
        if (i === 0 && p.lat != null) showMap(p.lat, p.lng);
      });
      if (!d.pings.length) { var tr = el('tr'); var c = td(tr, '\u9019\u5929\u6C92\u6709\u5B9A\u4F4D'); c.colSpan = 4; c.className = 'muted'; tb.appendChild(tr); }
    });
  }
  // \u6709\u4EBA\u5728\u7B49\u56DE\u5831\u6642\uFF0C\u6BCF 30 \u79D2\u81EA\u52D5\u91CD\u65B0\u6574\u7406\uFF08\u6700\u591A 20 \u5206\u9418\uFF09
  var watchTimer = null, watchEnd = 0;
  function startWatch() {
    watchEnd = Date.now() + 20 * 60e3;
    if (watchTimer) return;
    watchTimer = setInterval(function () {
      if (Date.now() > watchEnd || $('s-app').style.display === 'none') { clearInterval(watchTimer); watchTimer = null; return; }
      if (document.hidden) return;
      loaders.app(); if (aSel) loadDay();
    }, 120e3);
  }
  // iPhone \u6377\u5F91\u8A2D\u5B9A\u8CC7\u8A0A\uFF08\u4EE3\u78BC\u53EA\u986F\u793A\u4E00\u6B21\uFF09
  function showShortcut(name, d) {
    var w = el('div'); w.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:50;display:flex;align-items:center;justify-content:center;padding:16px';
    var c = el('div', null, 'card'); c.style.cssText = 'max-width:560px;width:100%;max-height:90vh;overflow:auto;margin:0';
    c.innerHTML = '<h2 style="margin-top:0"></h2>'
      + '<p class="muted">\u56DE\u5831\u6642\u9593\u7531\u5F8C\u53F0\u300C\u5E79\u90E8\u5B9A\u6642\u5B9A\u4F4D\u300D\u6C7A\u5B9A\uFF0C\u4EE5\u5F8C\u6539\u6642\u9593\u53EA\u8981\u6539\u5F8C\u53F0\uFF0C\u624B\u6A5F\u4E0D\u7528\u518D\u52D5\u3002\u4EE3\u78BC\u53EA\u986F\u793A\u9019\u4E00\u6B21\u3002</p>'
      + '<ol style="line-height:1.9;padding-left:20px">'
      + '<li>\u300C\u6377\u5F91\u300D\u2192 \u53F3\u4E0A <b>\uFF0B</b> \u2192 \u540D\u7A31\u6253\u300C\u6D2A\u82F1\u7CFB\u7D71\u56DE\u5831\u300D</li>'
      + '<li>\u52A0\u5165 <b>\u53D6\u5F97 URL \u5167\u5BB9</b>\uFF0C\u7DB2\u5740\u586B\u300C\u8A62\u554F\u7DB2\u5740\u300D\u2192 \u5C55\u958B \u2192 \u6A19\u982D\u65B0\u589E <b>X-Device</b>\uFF1D\u4EE3\u78BC\uFF08\u65B9\u6CD5\u7DAD\u6301 GET\uFF09</li>'
      + '<li>\u52A0\u5165 <b>\u5982\u679C</b>\uFF1A\u300CURL \u7684\u5167\u5BB9\u300D<b>\u662F</b> <b>1</b></li>'
      + '<li>\u5728\u300C\u5982\u679C\u300D\u88E1\u9762\u52A0\u5165 <b>\u53D6\u5F97\u76EE\u524D\u4F4D\u7F6E</b></li>'
      + '<li>\u518D\u52A0\u5165 <b>\u53D6\u5F97 URL \u5167\u5BB9</b>\uFF0C\u7DB2\u5740\u586B\u300C\u56DE\u5831\u7DB2\u5740\u300D\u2192 \u65B9\u6CD5 <b>POST</b> \u2192 \u6A19\u982D <b>X-Device</b>\uFF1D\u4EE3\u78BC \u2192 \u672C\u6587 <b>JSON</b>\uFF0C\u6578\u5B57\u6B04\u4F4D <b>lat</b>\uFF1D\u76EE\u524D\u4F4D\u7F6E\u7684\u7DEF\u5EA6\u3001<b>lng</b>\uFF1D\u76EE\u524D\u4F4D\u7F6E\u7684\u7D93\u5EA6</li>'
      + '<li>\u6309 \u25B6 \u8A66\u8DD1\uFF0C\u5141\u8A31\u5B9A\u4F4D</li>'
      + '<li>\u300C\u81EA\u52D5\u5316\u300D\u2192 \uFF0B \u2192\u300C\u7279\u5B9A\u6642\u9593\u300D\u2192 \u6BCF\u5929 \u2192 \u9078\u300C<b>\u7ACB\u5373\u57F7\u884C</b>\u300D\u2192\u300C\u6D2A\u82F1\u7CFB\u7D71\u56DE\u5831\u300D\u3002<b>\u6BCF\u500B\u6574\u9EDE\u5404\u505A\u4E00\u500B</b>\uFF08\u5EFA\u8B70 08:00\uFF5E20:00\uFF0C\u5171 13 \u500B\uFF09</li>'
      + '<li>\uFF08\u5EFA\u8B70\uFF09\u518D\u52A0\u4E00\u500B\u300CApp\u300D\u2192 \u9078 <b>LINE</b> \u2192\u300C\u5DF2\u958B\u555F\u300D\u2192 \u7ACB\u5373\u57F7\u884C \u2192 \u6D2A\u82F1\u7CFB\u7D71\u56DE\u5831\u3002\u4ED6\u6253\u958B LINE \u6642\u4E5F\u6703\u6AA2\u67E5\uFF0C\u300C\u7ACB\u5373\u5B9A\u4F4D\u300D\u6703\u66F4\u5FEB</li>'
      + '</ol>'
      + '<p class="muted">\u624B\u6A5F\u6BCF\u6B21\u53EA\u662F\u554F\u300C\u8981\u4E0D\u8981\u56DE\u5831\u300D\uFF0C\u5F8C\u53F0\u8AAA\u4E0D\u7528\u5C31\u4E0D\u6703\u6293\u5B9A\u4F4D\u3002\u6574\u9EDE\u89F8\u767C\uFF0C\u6240\u4EE5\u8A2D\u5B9A 9:30 \u6703\u5728 10:00 \u56DE\u5831\u3002</p>';
    c.querySelector('h2').textContent = name + ' \u7684 iPhone \u6377\u5F91\u8A2D\u5B9A';
    function line(label, val) {
      var r = el('div'); r.style.cssText = 'display:flex;gap:8px;align-items:center;margin:6px 0';
      r.appendChild(el('b', label)); var i = el('input'); i.value = val; i.readOnly = true; i.style.cssText = 'flex:1;font-family:monospace;font-size:13px;padding:6px';
      var b = el('button', '\u8907\u88FD', 'sm'); b.onclick = function () { i.select(); try { navigator.clipboard.writeText(val); } catch (x) { document.execCommand('copy'); } b.textContent = '\u5DF2\u8907\u88FD'; };
      r.appendChild(i); r.appendChild(b); c.appendChild(r);
    }
    line('\u8A62\u554F\u7DB2\u5740', d.url.replace('/api/ping', '/api/should-report')); line('\u56DE\u5831\u7DB2\u5740', d.url); line('\u4EE3\u78BC', d.token);
    var close = el('button', '\u95DC\u9589', 'primary'); close.style.marginTop = '10px'; close.onclick = function () { w.remove(); };
    c.appendChild(close); w.appendChild(c); document.body.appendChild(w);
  }
  $('aLoad').onclick = loaders.app;
  $('aDay').onclick = loadDay;

  if (KEY) api('/sites').then(enter).catch(function () {});
})();
<\/script>
</body>
</html>
`;
var ANDROID_HTML = `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0f766e">
<title>\u6D2A\u82F1\u5925\u4F34 \u5B89\u5353 App</title>
<link rel="icon" href="/fav-64.png">
<style>
  * { box-sizing:border-box; }
  body { margin:0; font-family:-apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif; background:#f4f6f5; color:#1c2421; }
  main { max-width:480px; margin:0 auto; padding:20px 16px 48px; }
  h1 { font-size:30px; text-align:center; margin:8px 0 18px; }
  .dl { display:block; text-align:center; background:#0f766e; color:#fff; text-decoration:none; font-size:28px; font-weight:800; padding:22px 0; border-radius:18px; box-shadow:0 4px 0 #0b5a54; }
  .dl:active { transform:translateY(3px); box-shadow:0 1px 0 #0b5a54; }
  .step { background:#fff; border-radius:18px; padding:18px 18px 18px 74px; margin-top:16px; position:relative; box-shadow:0 1px 3px rgba(0,0,0,.08); }
  .num { position:absolute; left:16px; top:16px; width:44px; height:44px; border-radius:50%; background:#0f766e; color:#fff; font-size:26px; font-weight:800; display:flex; align-items:center; justify-content:center; }
  .t { font-size:23px; font-weight:800; line-height:1.35; }
  .d { font-size:19px; line-height:1.6; margin-top:6px; color:#3b4542; }
  .btn { display:inline-block; font-size:18px; font-weight:800; color:#1a56db; border:2px solid #1a56db; border-radius:999px; padding:2px 12px; margin:2px 2px; white-space:nowrap; background:#eef3ff; }
  .warn { background:#fff7e6; border:2px solid #f0b429; }
  .warn .num { background:#d97706; }
  .web { display:block; text-align:center; margin-top:24px; font-size:18px; color:#5f6b67; }
  #notAndroid { display:none; background:#fee2e2; color:#7f1d1d; border-radius:14px; padding:14px; font-size:19px; margin-bottom:16px; text-align:center; }
</style>
</head>
<body>
<main>
  <div id="notAndroid">\u9019\u662F<b>\u5B89\u5353</b>\u624B\u6A5F\u5C08\u7528\u3002<br>iPhone \u8ACB\u6383\u53E6\u4E00\u500B QR Code\u3002</div>
  <div style="text-align:center"><img src="/icon-180.png" alt="\u6D2A\u82F1" style="width:96px;height:96px;border-radius:22px;box-shadow:0 1px 4px rgba(0,0,0,.2)"></div>
  <h1>\u6D2A\u82F1\u5925\u4F34 App</h1>

  <a class="dl" id="dl" href="/app.apk">\u2B07 \u4E0B\u8F09 App</a>

  <div class="step">
    <div class="num">1</div>
    <div class="t">\u6309\u4E0A\u9762\u7DA0\u8272\u300C\u4E0B\u8F09 App\u300D</div>
    <div class="d">\u5982\u679C\u8DF3\u51FA\u63D0\u793A\uFF0C\u6309 <span class="btn">\u4E0B\u8F09</span> \u6216 <span class="btn">\u4ECD\u8981\u4E0B\u8F09</span></div>
  </div>

  <div class="step">
    <div class="num">2</div>
    <div class="t">\u4E0B\u8F09\u597D\uFF0C\u6309 <span class="btn">\u958B\u555F</span></div>
    <div class="d">\u627E\u4E0D\u5230\uFF1F\u5F80\u4E0B\u62C9\u901A\u77E5\u5217\uFF0C\u6309\u300C\u6D2A\u82F1\u5925\u4F34\u300D\u7684\u4E0B\u8F09\u6A94</div>
  </div>

  <div class="step warn">
    <div class="num">3</div>
    <div class="t">\u51FA\u73FE\u300C\u4E0D\u660E\u4F86\u6E90\u300D\u6216\u300C\u5DF2\u5C01\u9396\u300D</div>
    <div class="d">\u6309 <span class="btn">\u8A2D\u5B9A</span> \u2192 \u6253\u958B <span class="btn">\u5141\u8A31\u9019\u500B\u4F86\u6E90</span> \u2192 \u6309\u8FD4\u56DE \u2192 \u6309 <span class="btn">\u5B89\u88DD</span><br>Play \u5B89\u5168\u9632\u8B77\u8DF3\u51FA\u4F86\uFF1A\u6309 <span class="btn">\u4ECD\u8981\u5B89\u88DD</span></div>
  </div>

  <div class="step">
    <div class="num">4</div>
    <div class="t">\u6253\u958B\u300C\u6D2A\u82F1\u5925\u4F34\u300D\uFF0C\u8F38\u5165\u59D3\u540D</div>
    <div class="d">\u6253\u81EA\u5DF1\u7684\u540D\u5B57\uFF0C\u6309\u5169\u6B21 <span class="btn">\u78BA\u8A8D</span></div>
  </div>

  <div class="step warn">
    <div class="num">5</div>
    <div class="t">\u5B9A\u4F4D\u4E00\u5B9A\u8981\u5141\u8A31</div>
    <div class="d">\u5148\u6309 <span class="btn">\u4F7F\u7528\u61C9\u7528\u7A0B\u5F0F\u6642\u5141\u8A31</span><br>\u518D\u9078 <span class="btn">\u4E00\u5F8B\u5141\u8A31</span>\uFF08\u6216\u300C\u6C38\u9060\u5141\u8A31\u300D\uFF09<br>\u7CBE\u78BA\u4F4D\u7F6E\u8981 <span class="btn">\u958B\u555F</span></div>
  </div>

  <div class="step">
    <div class="num">6</div>
    <div class="t">\u5176\u4ED6\u4E5F\u90FD\u6309\u300C\u5141\u8A31\u300D</div>
    <div class="d">\u901A\u77E5 <span class="btn">\u5141\u8A31</span>\u3000\u9B27\u9418 <span class="btn">\u958B\u555F</span>\u3000\u7701\u96FB <span class="btn">\u5141\u8A31</span></div>
  </div>

  <a class="web" href="/">\u4E0D\u60F3\u88DD App\uFF1F\u6309\u9019\u88E1\u7528\u7DB2\u9801\u6253\u5361</a>
</main>
<script>
  if (!/Android/i.test(navigator.userAgent)) document.getElementById('notAndroid').style.display = 'block';
<\/script>
</body>
</html>
`;
var JOIN_HTML = `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0f766e">
<link rel="icon" href="/fav-64.png">
<title>\u6D2A\u82F1\u5925\u4F34 \u00D7 \u4EBA\u6613\u7CFB\u7D71\uFF5C\u52A0\u5165\u51FA\u52E4\u6253\u5361</title>
<style>
  :root { --brand:#0f766e; --text:#1c2421; --muted:#5f6b67; --line:#e2e8e6; --bg:#f4f6f5; }
  * { box-sizing:border-box; }
  body { margin:0; font-family:-apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif; background:var(--bg); color:var(--text); }
  main { max-width:760px; margin:0 auto; padding:20px 16px 40px; }
  .sheet { background:#fff; border-radius:18px; padding:26px 22px; box-shadow:0 1px 4px rgba(0,0,0,.08); }
  .top { display:flex; align-items:center; gap:14px; justify-content:center; text-align:left; }
  .top img { width:56px; height:56px; border-radius:14px; }
  h1 { font-size:26px; margin:0; letter-spacing:1px; }
  .site { color:var(--brand); font-size:22px; font-weight:800; margin-top:2px; }
  .lead { text-align:center; font-size:18px; color:var(--muted); margin:14px 0 18px; }
  .qrs { display:flex; flex-wrap:wrap; gap:18px; justify-content:center; }
  .qr { flex:1; min-width:220px; max-width:340px; border:2px solid var(--line); border-radius:16px; padding:14px; text-align:center; }
  .qr h2 { margin:0 0 6px; font-size:24px; }
  .qr .box svg { width:100%; height:auto; display:block; }
  .qr .hint { font-size:14px; color:var(--muted); margin-top:6px; }
  ol { font-size:19px; line-height:1.75; padding-left:26px; margin:20px 0 6px; }
  ol b { color:var(--brand); }
  .desk { border:2px solid var(--brand); border-radius:14px; padding:12px 14px; margin-top:16px; }
  .desk .dt { font-size:19px; font-weight:800; color:var(--brand); margin-bottom:8px; }
  .desk .dc { display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:16px; line-height:1.9; }
  .desk .dt2 { font-size:15px; color:var(--muted); margin-top:6px; }
  .k { display:inline-block; border:1px solid #cfd8d5; border-radius:8px; padding:0 7px; background:#f4f6f5; font-weight:700; }
  @media (max-width:420px) { .desk .dc { grid-template-columns:1fr; gap:4px; } }
  .note { font-size:14px; color:var(--muted); line-height:1.7; border-top:1px dashed var(--line); padding-top:10px; margin-top:12px; }
  .tools { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:16px; }
  .tools button, .tools a { font:inherit; font-size:17px; font-weight:700; padding:14px 8px; border-radius:12px; border:2px solid var(--brand); background:#fff; color:var(--brand); text-align:center; text-decoration:none; cursor:pointer; }
  .tools .main { background:var(--brand); color:#fff; }
  .tools .line { background:#06c755; border-color:#06c755; color:#fff; }
  .ok { text-align:center; color:var(--brand); min-height:22px; margin-top:8px; font-size:15px; }
  @media print {
    @page { size:A4; margin:14mm; }
    body { background:#fff; }
    main { max-width:none; padding:0; }
    .sheet { box-shadow:none; padding:0; }
    .noprint { display:none !important; }
    h1 { font-size:36px; } .site { font-size:28px; }
    .qr { max-width:300px; }
  }
</style>
</head>
<body>
<main>
  <div class="sheet">
    <div class="top">
      <img src="/icon-180.png" alt="" onerror="this.style.display='none'">
      <div><h1>\u6D2A\u82F1\u5925\u4F34 \u00D7 \u4EBA\u6613\u7CFB\u7D71</h1><div class="site" id="site"></div></div>
    </div>
    <p class="lead">\u7528\u624B\u6A5F\u6383\u63CF\u4E0B\u65B9 QR Code\uFF0C\u4E00\u5206\u9418\u5B8C\u6210\u8A2D\u5B9A</p>
    <div class="qrs">
      <div class="qr"><h2>iPhone\uFF0F\u5B89\u5353 \u90FD\u6383\u9019\u500B</h2><div class="box" id="qrI"></div><div class="hint">\u7528\u624B\u6A5F\u76F8\u6A5F\u6383\u63CF\u5C31\u6703\u6253\u958B</div></div>
    </div>
    <ol>
      <li>\u6383\u63CF QR Code\uFF0C<b>\u5141\u8A31\u5B9A\u4F4D</b></li>
      <li>\u7B2C\u4E00\u6B21\uFF1A<b>\u9EDE\u684C\u4E0A\u7684\u5361\u7247</b>\uFF0C\u5BEB\u4E0A<b>\u81EA\u5DF1\u7684\u59D3\u540D</b>\u548C<b>\u8EAB\u5206\u8B49\u5B57\u865F</b></li>
      <li>\u5230\u73ED\u3001\u96E2\u958B\u6642\uFF1A<b>\u9EDE\u6253\u5361\u9418</b>\u9760\u8FD1\u4E00\u9EDE\uFF0C<b>\u628A\u5361\u7247\u5F80\u4E0B\u6ED1\u9032\u6253\u5361\u9418</b>\u5C31\u6253\u597D\u4E86</li>
    </ol>
    <div class="desk">
      <div class="dt">\u52A0\u5230\u624B\u6A5F\u684C\u9762\uFF08\u53EA\u8981\u505A\u4E00\u6B21\uFF09</div>
      <div class="dc">
        <div><b>iPhone</b>\uFF08\u7528 Safari\uFF09<br>\u6309\u4E0B\u65B9 <span class="k">\u5206\u4EAB \u2B06</span> \u2192 <span class="k">\u52A0\u5165\u4E3B\u756B\u9762</span></div>
        <div><b>\u5B89\u5353</b>\uFF08\u7528 Chrome\uFF09<br>\u6309\u53F3\u4E0A <span class="k">\u22EE</span> \u2192 <span class="k">\u52A0\u5230\u4E3B\u756B\u9762</span></div>
      </div>
      <div class="dt2">\u4EE5\u5F8C\u5F9E\u684C\u9762\u7684\u300C\u6D2A\u82F1\u5925\u4F34 \u00D7 \u4EBA\u6613\u7CFB\u7D71\u300D\u5716\u793A\u6253\u958B\u5373\u53EF</div>
    </div>
    <div class="note">\u5B9A\u4F4D\u53EA\u7528\u65BC\u51FA\u52E4\u7BA1\u7406\uFF0C\u7CFB\u7D71\u4E0D\u5132\u5B58\u8EAB\u5206\u8B49\u865F\u78BC\u3002</div>
  </div>

  <div class="tools noprint">
    <button class="main" id="bShare">\u5206\u4EAB\u7D66\u540C\u4E8B</button>
    <a class="line" id="bLine" target="_blank" rel="noopener">\u50B3\u5230 LINE</a>
    <button id="bCopy">\u8907\u88FD\u9080\u8ACB\u8A0A\u606F</button>
    <button id="bPrint">\u5217\u5370\u6D77\u5831</button>
  </div>
  <div class="ok noprint" id="msg"></div>
</main>
<script>
(function () {
  function $(id) { return document.getElementById(id); }
  var site = (new URLSearchParams(location.search).get('site') || '').slice(0, 40);
  $('site').textContent = site || '';
  if (site) document.title = '\u6D2A\u82F1\u5925\u4F34 \u00D7 \u4EBA\u6613\u7CFB\u7D71\uFF5C' + site + ' \u51FA\u52E4\u6253\u5361';
  var iUrl = location.origin + '/?openExternalBrowser=1';
  var shareUrl = location.origin + '/join' + (site ? '?site=' + encodeURIComponent(site) : '');
  var text = '\u3010\u6D2A\u82F1\u5925\u4F34 \u00D7 \u4EBA\u6613\u7CFB\u7D71' + (site ? '\uFF5C' + site : '') + '\u3011\\n'
    + '\u8ACB\u7528\u624B\u6A5F\u6253\u958B\u4E0B\u9762\u9023\u7D50\u5B8C\u6210\u8A2D\u5B9A\uFF08\u7D04\u4E00\u5206\u9418\uFF09\uFF1A\\n'
    + iUrl + '\\n'
    + '\u7B2C\u4E00\u6B21\u6253\u958B\uFF1A\u5141\u8A31\u5B9A\u4F4D \u2192 \u9EDE\u684C\u4E0A\u7684\u5361\u7247\uFF0C\u5BEB\u4E0A\u59D3\u540D\u548C\u8EAB\u5206\u8B49\u5B57\u865F\uFF0C\u518D\u52A0\u5230\u624B\u6A5F\u684C\u9762\u3002\\n'
    + '\u5230\u73ED\u3001\u96E2\u958B\u6642\uFF1A\u9EDE\u6253\u5361\u9418\uFF0C\u628A\u5361\u7247\u5F80\u4E0B\u6ED1\u9032\u6253\u5361\u9418\u5C31\u6253\u597D\u4E86\u3002';
  $('bLine').href = 'https://line.me/R/msg/text/?' + encodeURIComponent(text);
  function say(t) { $('msg').textContent = t; setTimeout(function () { $('msg').textContent = ''; }, 2500); }
  function copy(t) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t).then(function () { say('\u5DF2\u8907\u88FD \u2713 \u53EF\u4EE5\u76F4\u63A5\u8CBC\u5230\u7FA4\u7D44'); });
    var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); say('\u5DF2\u8907\u88FD \u2713 \u53EF\u4EE5\u76F4\u63A5\u8CBC\u5230\u7FA4\u7D44'); } catch (e) { say('\u8ACB\u9577\u6309\u9078\u53D6\u6587\u5B57\u8907\u88FD'); }
    document.body.removeChild(ta); return Promise.resolve();
  }
  $('bCopy').onclick = function () { copy(text); };
  $('bShare').onclick = function () {
    if (navigator.share) navigator.share({ title: '\u6D2A\u82F1\u5925\u4F34 \u00D7 \u4EBA\u6613\u7CFB\u7D71', text: text, url: shareUrl }).catch(function () {});
    else copy(text);
  };
  $('bPrint').onclick = function () { window.print(); };
  function draw(url, box) {
    var q = qrcode(0, 'M'); q.addData(url); q.make();
    box.innerHTML = q.createSvgTag({ cellSize: 10, margin: 2, scalable: true });
  }
  var s = document.createElement('script');
  s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';
  s.onload = function () { draw(iUrl, $('qrI')); };
  s.onerror = function () { $('qrI').textContent = iUrl; };
  document.head.appendChild(s);
})();
<\/script>
</body>
</html>
`;
var ICONS = { "/icon-180.png": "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", "/icon-192.png": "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", "/icon-512.png": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAMAAADDpiTIAAAAkFBMVEX//////v/+/v/7//////7//v7+/v78//7+//z//vz+/vz9//z6//z///n8//n+//X//+z//f///P/+/f/8/f/+/fz+/fL++v79+eP578nz5arr1IjmxmDtwULowUrrwzvswjzvwTztwT3rwT7uwELuwEDuwD/twD/vwD3pwEXwvkXvvkHvvz7wvj7rvkPjvU4dLahOAADJk0lEQVR42u2dB2Pa2LaFjegSEkUSuImiRsf//9/dbx3hBDImAkwSJxe9ufNmkoyNpa19dlnl4eF+3a/7db/u1/26X/frft2v+3W/7tf9ul/3637dr/t1v+7X/bpf9+t+3a/7db/u1/26X/frft2v+3W/7tf9ul/3637dr/t1v+7X/bpf9+t+3a/7db/u1/26X/frft2vv+OqVCp1c9Xu9+JfvmoPtfer3v52tVq1w+der5hw0O98+9P3uPjbnzyPsFKvWNbxr7put9vtPT49PT0XF//09PjYc1utHzNE/R4Ff+2z1ytt/qnF8x72eo+6nsylh/7yyvX29jZeLsdvb/qXl5f3YCgC4nHo6uGTFu5R8Jc9fE714lXXa86zNtfr/onrme90JUkyj6IoTVe6zL8nS11jc5mAeCIv7I+I9j0K/o4X39J7X+vx5M1D54Gbp6pHzvNe8sjn8yzPIx73pLjy9Xq93WwWs9ksnk759SjhD3Lx3xIGL4TBkDCwLOWC+z3+ym8+p33NHT6aZ8+DTybxYrte8cyzfKZrOkkmetEjc83NFc8TPXWiIkvTbGJ+X38k2275ld2OjMDxoGQwpESoWPcg+JrVXsXiuSjnc7qPd9vtdrMmt6dZlmfRLtIDjqeL2WQ6nS0WeZZlG3Ot12T/efHUef5pttA1M3+bLfjtNI3ieL3e7cYkAxMEfJt7EHytq902pT0PXy/+eDffbHnveXSR8nwy5xmvi2trLvPUFxOlhFixkBEdeZ7pD3z/o2tzQEzjDb+2jmNTHry9B4EJuntR8DVqfdV7Jutz3nPOR9OpMjr/QGafzmLe6zxXqtcLnpvnnWVzZYR58Q/8o35f/yPxp0oDqfkz+hu/mkXpnD8SxzGHxs4EgaJAteE9E/zpM596r9XbP3xO/Emsy9RxPFY9/9kiW62nyQeXedRppqduHj7veHL0B5VG1msTIkTEnC9MDO1Wq+1skixfTSroFUF4fxJ/ptXj725x5FPjm8M+m39wffyr5v0/8Tv7K8+L1HH8tfSfRZF6iqWCQO3BQ/seA7898/P3rnn44yXPP8rjxWL+Oy+Cg06RAdLL06PGjfc88BsfP5Pdmnn133Zz8jTVWWQy9G++ND5a7+gRn590Ftw3Sr8p9avZe3p+fV3SvEWrKJnvKPZ19s+j3xsA2zX/t1jEyXL8YmKgck8Dv/qqN3TuP9Po79J4NplHS01seP3natSi7LcGwMJMlqg805WpBzgKHhr3PPBLB30PD/T6FPxq0WnMI1OgL5T/i+Hd7y0D1CEoANYMFSINip5693LgF779GvA/v7xR8Ud69NFOtb+mdrkJgPnvDoCEKnDHsbPIGBrF2Xa9M23BvRz4NW9/yOPXyx+lzGeX1F+bxYJxH2mYYzg2g530NwcAJQhl4HaTa4TAh+Ek0KjwcXgPgVt3fQ+Vhx4vP0taxj3TZL7J0niqWT33f7swD4Nf3OS/NQCipcZCW+bJzBz5CNNJnBflwNPjfThw2+TffVTuT/eDuXkSLzSl0XA3neeb/ZBm85sjINOqyGwSI6bHakWmcbZh4UgeeNao+J4GbpL7+xWXro/cn2tlnzOPpQDQ41+nxbIn/xYA+eHTMWM8DgUzINgPfbliWkZCZ73efL/yzPz2lIdnNodJ8d/F+73BNPkwADbbTVZsm4jDtYLRjIvnnEpzUxHex8Sfv8LKw5Cjf5nw5KPk3Cmvns5msVGMZKwE9IR44Dq0zYZoGqe78e74IpimRWux3O8KYgo7sxUEQnCiDTj8HN8Gy1kWz+KIpdHLU7d2Pwg+N/Krt4rKL55tsiRJLsjP08lUJVpqUrPZ9JNAtO1dEQeCePxwKSDMaI9jfcO0PzMRQeRsZhvOmfMvvpMSQTIeKwSG9+nQp2Z+qvyWS7byFFdUf5eV6Ds99mwe5VtKB87n2Wa9eyuwn3vU5/tVAEUFINupqdiorIgXm5RswEaRafNFAZAWcwmlkreX5969Frju8bPp5e1/m0zm8Szn1VxeFgBEjLLANObF3wjek+zhHE+PXb580+s0fL+h//mNarXKiKkrAOkeK7xUe7klgXAsxJz1l5SGqdkdG3Qhf72ZluCeBS59/G3WPXr741lW7FxWzH4uWfes1wuD6OEfMsFDCkRXz9UVhqGjy+Yv/tfqeJ6Q490uhIGh4AVmz7RbZQZGOGXsdEkAGGhhtlAAEA2b+dhkgXstcNHZbz0w8H/jUF6rfIuF8YnSi+Y8jAdUjQsVZvK+Qfa64cAfvF99v+/7ff0vJCT6g1HfD91gNOo/tPawUibOMwHGo0uKD0CmBdREc6r1hghachAM71ng/KtdeTBvP0l4veMUNtDtaVKG3/jhMUwzTWmiPZZT6H4/DO1aoxEWF8/+/bI9J+CyrJbXVmiMfJtU8Kg8YACFF20ZSf5EAG1FgSxkLjABN6By8OEeAWeVfr5mvsA8Vmtm/ImAXqbXBvERX9QFqAkYm6fvttrhaNS2nU6z6XgevDCv0yH7v18dXdUml227brtlh412GLrdnpk/cABcMl/Sx+QQ2KUrhkRzzSoikGmqBbr3avCcoR9AH97+7ZbRClMWk/yXgncvKOgumdNGvHlMY4YQ/njcTaflunbT6vfbYgZ6DqHw7WpWqx1KAbvfHwwoEWCHhp5DuuCfe2YIkVyQe/ICmgTjKMu1o0wZVs8m7I3fXtgX30Pg54/fMmOfMZO5nHV/QgGg90ln6QbgxSWZOF2bYVzXUbp3GtUOlZ7dbzQsy/cHpP164/tlWZYetmtbagwatq0TIhgNfMezXe2fl8wOzw6AzaZYTickMFESsoS/Z7MsIh0JPXYPgZPZ3291i6kfZ7d6uFglYB7nZgYcm7nuh6d9UXWpAE8ygCJKGal5/G7Y8XiwVHqBXvhG32rysDn9FQIKBf6yef7kBejipAJ+12pyONSpECkFWh6ZwC1mUTkjIuaIc+a9zHynU1L8iS6AFz+mBUwMjDjVABrgEhG5mCWvQo3U74/6RPZ3H3n757NF/uOs97/w3KPTPlGpzoaIAGD6s4jV87GU7bqhbzVs1274jf9ePGkagIHtNqtN89rbduOjyw7tltLSrphFROSkVOMBasyL5lICEE21Jurd+4EPS/8WYz9oPdFssxER46KbS5xMDY0nSmB6rtZvSv7DIe+xb516sPxOw+pT8VlWo+yCXG5mUllKjac3n84wvmhAPI926gkTgxtq3UPgP9m/8TDUvp+p72K9vqzv1vB93yqCDVpoE8frP+y2Q1p9IuDEA+YYsFsc8pW+X/b8a/QQQiK+RZt1tlhr6wcW4KLBZCYOOtPsydJkp3sl8J/OnzeMk3MyY3rCDPeSe7tmYqdWkZEPz2euUsulraOOY6LkKwQ+fKrMfpoc8RQDfmkKCPwGXaHAqPCCNqv1bBKzoZhc0BvMDGAoUpimDKbuLeEPW5/h8ytPkOndxjB6LwuAtQFhaPW3Tc3IxfWCauCrnGuaSu/Dh+qG/WrHazARLD0B1EMwIgx1Diyn9HebRZ5ctpxkKslwSCCDfDJhV6x+4B4B+9f/oaYbG2l0R+9PPX/ZyCdbz5m6a2y8znak124HJQffPP8WBcCpI77lVYKqN+zyYMOyAGCOoE4iUBJgMKS1MpuG+LIAoLBhOQCWUeG6fGU6fK8Eitf/UfWVNBzSSKiceL7YZvklx6vom5A0Mo3bel6nyvk+qFvNVss0907z4wAIg6Zfe3oKfc8rCwDHaYftBtNib6hYTQQUyaeX7abWgiLFWm1lRpxi/PKk4L/3fu7Tq2qjZaStnanl4sX6kr2PgYgtZhr7vzz2ht1mUxP9vua6LY126f8/vtgNPVIwhMPSAPAHbte1/FGt0+kSruNEqgG79DIamWAC+QaomjnlosR0hP/vxWBbxfWSd0nDEo7+2AC25hct/vJUG6NZpOra64aj0HU9t+8z9unXWfSw8v24sGsw7H95e3sedp3yAGi7DgOkIKC2VC24hAwwXl0ETzCVA0MiZtupRkritL48tv6vK4F6zdXaB6h/TI0kYQbejXU+P7O+ep8SZRDEYp7/01ADXKs/GoReh7mvGfhZpwLAstz+E2fP66MTlAVAs1kZDJgmBmHYCcLhEw3hLE4vWRIBSBKIXQui2ATBfLXOYkqW7v/xYLBuRj8zgFdzMP6xOnphP7KzAiBK2bFlpmCcMP5T9e/y5IOqpY1/0zMBoIFv8zAAKOUa+nfLZwXM4HESzd5ehn4HnECDV7x9YmhkAqBf6zj1UUA7oHUVOWc2B0o6jw0E7AyIYiyMKgEAaJSuVXyG6XTHqfX/uiamBOY4TTfzUzP+ElJGxIqNxLrYTifpeqUbOQrtsleZ4ZDV8YiRvut5w+e36SqavD11PSY9DjOB0P3paQCYoKF9YVjjk8csLHerXb6gBpnG1wgMKOJnu9cn+/8yAtoVV5PfZDq/6orSfJGbTQvV2ESrVjcI2+2yAHDdQeB0XZpEZ0T1uZytlTseu92wwka43W+UlgMN5oc2SnQvb4wt4kgla7a6lpcu0MLy/3M7UHvoienFOO26W7dZc6KOQewvo9U6eXt+DC2v2y4d6na7fd/udmnsmiOeISdPymz2pTd0nWrVa/mlX4CO0LLYMI56z2/sHDV/XpsK/7oA4OPPZrv/v2OA0f/jy5IlXnp1AGw3qzHj+OU4ma3fnnthtdN1y6f6oEH6vus2HC9wn98YPG830W7CZNbzOn7LCcoDgDGD5XRrIyLgdTeWzChDoexKViolAbDDLcfA8P8qAvbN/0a8jXV2ZQCQ+mPtZMn/z70gaHa77UFpOc/rTwTYVtNtPb2Op7PNAm7njHbM6XihZVX90rmw07H8um1gAjSwk5l+CI35rhSZiSkOyQFvz/9PEdCuUH4tWfvSSq1W1/E5880qjXl5VpzhTH+r1SbLnfIM7vtuN/TDwA91iGviBPJosXl77gaNdt3qlK8FCAC6S7fr2QN+igTuAOfQ5Ep9IignVLPASBGZefy/KQTaqv7HUZKj7ZCvr+T0Q8SmEQNkoxpq2O106oPRwGqWPT6GOW5Y8bxR+PwWidLPDCLdLMjBg0HYphEoPwIMcLjtCUhMHUDbyvxyel0A5NoQReIQRfPl61P9/yIJ1Ppa/XDnl8kchMTkyi7AwO7Wa9C2zz0LvF83JACapc+vaQ3AgHiM816X0UQjiOVytdkuli89Joie0ywPgG6LTYPGCwybKGQjeCOTa6VJ2CivN2ALxqtNXKyH/v3j33d1+G5Ra9/ttMe9NgAAC/PyqofzrGrAM+Wx2KUB4DnAQDyd32+gDpnh8PopAKgjhmFToMDyLoA9MgEAjNQLRj2tMeEQRtdqjMRw0/WTCGMwfun98wSiurr/ZcbPzBQNjeboWlWXGR3ULk7Uw3ecVtioBGz/3Fb5+8vqtxkQhOkmoX6XOjxHwCJbvj7agd8uzwBWteW2G2wY+syGB1oNzWbrawMgk66AUCIL6VTPNc36t7dD9VrP7H6yCTG/ZSK+Sy/uoAu1Z5BfIK4p38F8s/EL2dM4Xqt0EGRTv3eqweML6mJa0OTaPeXxfMUhMPSZJAfvOPHGiakif6JlkwdalcFo1Op6tLMsIiMjOL5ZX9jTGIkThAhoR1AmXnAMPLlW7V/e/av2Tq9u/jVyN/dMzLtsDu/nyR+5Xbtx9jUYQBLpdJ/Hs2h5mIlX2wXDgJBJv1kgDDQqLD1PBnzvTvPpdbcAx6qVtFn2JFd2NRs2BNPdP10I1DVCHy9T1r2fF2iKsjXvS28YOOH5z59lEOgeDoDdLDrI2uhLbVOdJq4fGHy4wZGVlgN+HbBBl5wmeapUn2idJlcGAIgRIY0hj/y7EWDKf4k7xuv1p/Tc4kKhK6IBgOTVvOD5k7orYWhq9+3qiNCZMRF+7nkBMx6ulg6B0gBgzzgQg5BmcLNgJ72MkuTqAGAVPl5m21SolofWP9n+CfjLs2NqAp7qyrtUHASSBaZ/e+k1A3vYDC4IgGY1HHWf3/gQq+1BBhBOM5rrEKAX5IJLYpVjhTsdTgGmClpqziQnEhki65W6s4sdyZG5ZGRmQv9g/ifxviULtTuUXde+JfvnH0P+4QAIA2vUCi4JADY+OgAW08lmfdhTAknURLjHkydLKAL8wRlT4WZ7NAo6HqgWxompQX1HVx5vEIijZSqjonT5D0KGa1aX5SvILYb3AvFfHQB6+FTtpgBk+DPwreolZ4BVFQxsxRTpMAgB6EWogUw5f8EUkfsdgyc5I584/oAA4GfbxYgZwBiLV1cHgEZbzKVpCzQV/Lfmwo1AuzOA0VqerqefC4BIbFvWJ71OwFDWal7QBNC/d59fhchLD4EIgpRtN5OJggpOcGCZAKiXdgEWKwhiyhlqN8xiIZtKUeTKI2BjKsiputtp8vrU/pdyQN2C+DFeb2MtP9eiWH4qA4hnp5q9GgzCvnVJDdgAyfGaMIZO14cBkC6TfLuFYypkgHIAp8A5AdC3oJbUAAn6am8pA+aTxbUZQJISkSQJoxTa4fr1Ofx3ckDdF/EH4rbAftyi1Xz6mQDQ89cGnalN0HKtM1L1QQDwrjK4W2ZHorLpDoDWGjJ/pM1SKC45AVApPU8qvu90HX/UCjkExjHDgOnVAWA8bI2WKQfSajEdP9v/SgQA/lGjxM/F8nctB7aLZNc+DoDn4ZCxDS9g+5IcEIICYIoMu3OyXh1+3SyZ5uzmkzXMgi6wAqDE5YHVZK6EvExjNPJCVsMRFqXktqv3QlMxHKJMcpboIrEb+kdOgbbAX0LCT6YKANLc7CLhxeOBmfSYVzoAqpSAAZStdvnAxmn6lAod1jcWg1sWbxG6Y+ujz0AAzFf5JFoIXMBaodnwHbv86w7CsAlrbMB6Sb2gtEWv7QIEG94Lmq7WMsNhKBj+CxHQrvTE+12No+n8sxe7s4UwWBqZh/YFvZ8/8OF3tofdZ9S7tH+KP4D069XNZmCEgRcF/qB8FPwdKgzVmEMA68GYBf9nf0qsrImGmZAO/0AE1Pu8GsvMyKt8OgAkwZfN8kwY4Atq/6CqfC5SD+3au+rfiTVkrP2Sg6pE46Laoh+yF9RO8Aa+VbnuFdbVi/E/UAnW9f5LwgVdhc/beWwWczI4SjtPXfeiBYDnohPX9IaMANJiEZGdCADUZRgGVIB8DQYXfItBfwhfaImzaDz77E+ZSeAatvu/EAEm/wOdBziLh+sNAgCvmPVs/NwdXbYBcjwX6gczYFZAkXJ9dop9SIFJD66B8EUBUBmF7ATGVJY38K+UypREDrez+V9eCbYryv+Ifa2ojmafd/NYLBjZr5LXx4F/Sfvfsv02AeAzAljw+Dn/s/RUAOzS7e6lZ9MGXvQtasHIqz2+om2yuMGPyaxUWvcsBlQJ/r1SIu1+72Us/hbiOMl0+nlnT9TjxAJ9dpF1vWQF6PkSfuw+g0SO94rupwNgkfMNQs/qXDJidhqDZlVMg2ix+XQNgL6w8cTEqgC48PNf61Lf9sn/0yltbWrmG58vjwCBTqeAt/yqdUkAdDr+yNMSCA7f3j/GGAmc4pzyHVCPviwAnEG16j6+TpafrwFyiUkoAiKGA5MZJ9LfGQHm/I8wb98spoVb+6cDYLeW6O5zl56udcHTaZIwbFXpdPvvAXAqHNNdMhXQAKxP9aIA6PvNJilgHH++BkgLPTEjkwxa8PWp9jcyyOt11X+zlVacRuz9Bl3Abqfu+LGOVMtFXYDvdATbmJGJCvXO0x8F6Q4lmafhZTgDh7WgVfXUCMSf/jnjyHDmkshoYG5oev7CQtD0f5i0MPZHGQOTJl7eT5dH0W47E4knsFveBU8H6ndHG9vZAhZO/G7pccoOFpCm4GHeGUTRQ3BQazRAcup5HH9+3oWSnNom/gbvjOpp9xdGQA3212s004J0LtXsbLe+QX8k8ObrY0u6z/Xy3i/EDaTWrDWb/qjTeXzZrVeTwnRExgMnK9JsphTMMGDEUjjsjyyUI8qnTk3HHQwKYMBccgHpKtt8JgDSNEf5Bt0Dja0i6MN/GVa41hb8fyrtjP96rF3fH08mq/FLLQQI2Cgd0/XRiYHowVWtNkQFZg99RieSbjS12CaCG3UM24TlcPnYyXLcPqJzOmgiSUiy9FhkSXwLf+oohTUEZaT2V7G/ef5jVLV38xvMfw+xe0xp7MDzquUBgFqEZCL7bbvVgAr6Ok43eXROD5ZJBC7iEPCtGjBhdgJ+65wAQJfM62ocGO2mU0af+bUI8WPzAabf6y1lafcvioBaWOM+TKZsb6P5Tb1ao+Sl51lsgMthQDBAfKkFoRkWCAe8pIBcLbMzWMeCLMzhHHeB/be1Gfb7pYSTapMjAOKomEJ5ISifp/PPZ4BYXqbrbTb+q/jj4L9fkU4AdhknyW0DYPzU9iyJQJWzAL2mnn+fTGBrBswWabFanjGI3wHsW6fs458qXc+qQRi1y/GhBEA4qHtNCYfMpHKp9HcDI+NYHMj1WhK4z+7fMhIMjfCzKtl4Mr1pAOQaAgmLfcau1jNSUKAFAp8BDSsEgdHKN5KyAkjgHTFwBCM8QlFK9d15AdC3g1GXeXNmdMDQPbxB2ZPJx3iL6Uzy14wDzAIY4W62Gfkt5r+HATB+6QadGgZv5QHgABlFCgwioA4A6jpmEuty1xk14NEyJ1gy3rkRsE/HbZd3hNKnQEfOssLhy5h3llnu8hYBkMqkZCremCagfwVxtOZ3GQDFknAh485mNz0BXp9aQcc2BX5pDdBCxgF3sEBU4KVZra3PsB1KMwXAHNjRgjs+GhEAEoktLQItbMbCtmXpu435ToL03MDMnpkgnfR0B+dETNi/oAyo9bUSmUJ2XeTQt/KbBgC3IKiGLk6PZwSAjaIfyiGBZsDI/G9l9BOfcegiPSHW+mY9NdpTVcvtlqPO2E1QbRhW8SMpgDUOo/zPB4CRTo0lhbVMFlMIzF8/B/Ql/zSThj8uT0sO01sGAJU5Gd11gn65FAS8PYRcqtVQrTlyhBv5AGdpuXAbMxjFSZxuInFP0BTtNs9YPVkKAAwKNHLg/NsIwJbfAgIFAkb+JDFg1uWz+9UFJNpqALdr2qAVtPeJaLM3jACggAHIC073ckFH9KIHoVMdAAMb09mJsjOZpmcEAN4+C2NAst0KHma1Wr51xmLQMscOlDIJEK9XW1yMblD/aCq8liRuNouSWfzlZ8JtCODLmFmKaA4Yv8Sb9fzzRHB8wKLdfMMQ4NGrVkIXyGYBxfy5JihJwPdHpgIkAOZaSpcHAK/czshGJMKKCxnAQPjctZCY5f6AnoOFrpwukxsEQIbdnFTGZ0JTp7QCXzkC6m1u9xbx3luW/lAmZ1gtZdvxkjEwNLNzH0bHcyojEnK+vW4UvVzmQh/iPDiqnL8WsmHBvGVZlIpqdJvep/jkZADJmX3prUC/xQaA/eUtwB9HATCFej1jGvZQeWiciQaUxkvLHT2+vl27lonmG3HFum5w0WKwAfsQE5PbBcC3gjDGqgpt8697CrQfKAApuHarmwZARPqDzQcS4KnVOBsMGgQhWG0JEl8LRMiy7UoT4dAKw4v4h6wEIwXATceg2CHCPscV5bn7VU+BOhDQJe4dy90qv+kZIA/mZT5hJUav3TjzDGAmE+oAAFp3ZTG23s7QbWH2GDiXEJAbDJ6WCoBFdMtNSCZuFdw19kJf9BCoMQR7o9ZGAHszv+nFTpTOeqImSN/ozAxg1WQJhJT0tVA0FgLxepsAQW1ekgHskfsy3iUQO9KbrsKwVKIM2CoRWu0vCQHR64b6T7a7ASjmaAmcs1VKF9O3p4cLHoRldcTYlBZndm3cJQmWABTe4SX4o9qo/vy2E998nd70NjCd3Mw2yUQCIvWvqACuhhvYFcy2GweAvIQzTWb7FwRAEHoSBI8Fr7l2CDNeLrYSbBleBkHlTiyn2ebGAcAPst5uBLAev3xBzmAb4i0NdyoF9tvugJEU5qfOmQP3LinGwQGoJJGW99VuDuNlvlgbMbJLaoCghQ7lFCHkm1ZC88l0BTCAnUAUvz37tS9XADBx5X5lRgH7pl2ACKEI+aVAIi5B6odeT44Qq9U0jq/dxaMBjNeXMMIXpJ6KAweRAGB4d9NVKOpBzMRyLFKnX3A1HJreRyCQzOChbhr7FJbRZovDWuei91BLCda6q2t1SVF+TVV2bQUPazTq5waAN6w9Awdc3fYopKaAJpRMtuvdcpO+frHFoB9KAp7zNl/jqpyWt4FTpXY6bRy/BdTOjABsFn+7pKK8v4DyZTCm1/J1KWvHtLu3nAZCT0bKHUeYXFDQ/87WdL0rzhlpgMSosxwdXkg15MmcANAwgL1iw0cTqByI0HeHD89L9GaQ+jEeseIg5cl3peOY7y1pYK5s/y2Lj1PSBWwYhwFXw2JCe9HeV5oG1CxIgJvsAv83MTT4oQkAdiaa0RuuVmzg+rGyfmoiAL2UDZoQrPIIgMdycK6HIQzqfaOR35EqNYYi1E5HtZh54qyoihu+DwARBWTs+6PMZ17IRmRsoXpIDIMQxlqs7DPUQ4+N2GKbsBJCztTooeebAh1rdK5jjpWFIqBQltWtwFL2orIoWo2fvpDvcM1nBDy+RPgdnW6ME7fw/c2jzvFtEQ0ue3/r14qGvZPwRCLKuTi75WNA2+63XVydRq5nfN00PZtuskPiLUqMeuaR3IpMIpDCr1FmWej68EU08LBO0EYzonwxWGEH+fRKwp4wDGarpK9KxJlYM/+cm8QnnxC1mVtCXL9waQB8pcVg26ffGi8vsfvF9IuffYFi5+I90x9vjnlJFrl5PwSGoBNYvnTPYOz3gXCj3eYOGQGM56RLEvEhX1fWpKlMys1VBJiIi5LoWun6cHuZLoUM6HgYSzZKO5Fa2Kw+vorcBQ5RavR6weUuGaXfLpmjTqcTeV6tzCe6DD7Pn1+tXoLaF2KBLVe75SUF9ozHSxYG9cxJkL3fl+T7pV/m3VzJlE8j0GwMQm9Umn4Hvt0yDjJUgExjKeKi+Y8BsNL9nyY/XIoB/ebH0+g34GEeTjNnONNBRwo4EVfLieyEzCGvUmCn54+CVGaccZM81wuQIwWy28k646IA4GBDc2E/GP0CO8A26suInV+E7otUdhmI3veXMTmWzWMLtMnko8DxEAuiOSgNgArEcb/viQm2BN1PWQordbM5TD15bvKwqHfFS8/f5ua7m1xw4kEkY4RjYAqV44MbNbuhANBPNH0PLYQJ9W0Je46gqb4PJ9BKDcpeXfqiVjVTatluv0onwA7oNcEEIL5sugNkZGfuv4T/eEFQ/46K6jzbNwU0YSzBE6qFBSJDEgYLy6BZMEbwfTGC4OoAZeyJsejmkGhBSpaLt8m7KkAiGvZUwVAE4YnOLdEEHkfyUVDuSuM6RjVQEyjp4gPtVyET6cfS30AKCC+SRhkvgXn8G9CKF80M9IPNNtHX6AQMCpgQv0gYwVR7ptDfcm+R6n97e+V6M5f5BxLjrkgNEfCqSAFQs0tH8r4UHnEC1whgazjWEwA+B8UJOUdMdc6WVV68nCrH8rWeCbF3CjZKJNJ4oSNfCc4gJOAh8PS2Whsr9LSIADxqqT0TUwnOZkUlyj+ZP0IdGF+Gn89T6IfJLnr+Cp0AKEBMdJfL6WUBAGWcJ6+n/fLy8lxcT9+vZ361iAhlBljydGLt8hZMqDzUgHry8Vmb4mF6HAD7fp8bzmupGSHPZDrVA9lsTS2angiAGF+xLi93OTio5oBbfXpTllFa+xbUP1765aWkoKiF48t8Jmb50oQtRMnal0CBUsxedIplOa/m8u31hWeOc7fruvyP/1/7frnd4SNxYAIBmlE8e31sB+WjYBsmN2JAb5KkMh3AOl0fUPSybzUHj2an56Pr2//XMCL7SDuGIadUI9AO65d2Ig9AUergAklrCu6XfWg/6hpy6UcdPj7ysz2/mAg3iegieUkQrvSQUB3ZCv3pywIEEM2p1s/cARd3eMcr8fz0iBDLEJOOOnwKC3XO8PuFDjSEW3671+NWvbyOociH5dYQTrvtBzZ3P1VWBZrGG7aZTrP9ZR4+SoB6AV/eH86z+SflG3pZHTvx/P2Pf28eMJmcMQzodMLSQtRGMSwY6mvz0Hs9bE3N5eoKQx83IrEH2q1uVz+bfjjFQJxdMEcRVhjD4oW0RP9wCrBrz6+TDc576+M3xzS7KHCrttIbiDxjWpRe8G5f9eo/DjmrEftFw9HWA282rVqruGz4nM0GT9vnhg36laFigIVMuTosPBBfuJQN9TVZfk7tsGY7hTZxYt7I4rwp3seeruGwV1y8kk9PRTQoO4PDn8VmWqj5YLTeTKaLVMNorKOJzBb6E/4JHTm7FfhBwNd3H/qYTxHKjWbTMUkOucqw3685uM4GgUKh8tBSgCsIxkWFqltnJLXVlGQfjyX4TAhuzBY4n9EJ/NEyoGU/vjBrXUlq+WADFIvPsBK7hiI/KSTQU/X0Ji3q4RM6PM+zkFb6gybWzvizHmaeXY3hOP2Np7uh+ezMGWzOm555Yaya/X6F5i9dtZrFb7m9x+KJ8F7udlFcfHzG0aBSyUKMGQeyk+jLq8QqQYgXX/inRStuhzZe6o/7RDDNJFFDJRJJIAp7lZ9tsnO10384BdjdYuVKKX2YAFRVkTYzo3CQpzg00/ty7i/N0++RCcOLcLYSY/bP+2MDcMBqHTFgki8zUls6iRVzQ7fFW+jrS534Wr7OHqxhOXgevyXn5Xi8ko8PIv6Fn4Rrk8JDvdFO47OXjf8sOgYjVzlI32+3ztU0JqY9WJSz6yNSQP1PGgFSAaK7ICHIwyJQoxaI7aaxxk1xvWGDtRzr6fe6ntdxLvJ5uuQajLoGl7CmB1xvkvc6k3PY7ivtUmc0fg7xRVCm02x29F5190GwEz8f1cZVatTDhi5wM4bCrmd/+vmr9BV/FVN7riIG5DzF7mOljUh5AMhirP7nYIDqt9RwLzXaPuS0rhTIigC4diieou73+sLTd+th0GSvVv1FAeD7vSfG8LSZq92+1Og+WNxg7GXl907Wfvg5s6BCZq8GgYKApZKCYH8c0K/PpmOZS7YcAqDftyzr05+33iYDNPl+dI5u2LRafDvKgZ3Gl8aGtHyihpJo/c9VgE+vPP/tygxTFkcBMNekYqlWWIOPydsLAt8U/CM5r1ervyoAGraYYIv9q//oylCcN4xSjOGMJBx8PfyHn3rLjgYVBv62KjXkqMJ+u2ueyts4YiYtzYA+ThFWWQ1wbsBiT1QNcD5rWQ8tnKramBqZkjBSDM/LqSUJysl/ah5YA/u2nOapVhms69aHo34NvyKz6ZKdJo+fgz9oWv3RaBQq7f2i568RwHhZlBpdfR8yOs5esoW3LP6f45xD79NJwJ/HZcIKZCLoeaYXpSDQITBgHOzQBdje52sAedTxmWwePKVFIWnkURK+0MiuDKWxrDdMpqs/xhPodwV/1qCOmdpifdDHssGPTd+XKW0q+aPV3XJqeq9Qbqcd+kXvv8wp94WmGi09caeJehsFm0NK75Tr/3rmcsjyiIybntQ0bfXB0OSBFSpV1DENPTHn8wHAq++0Wm0z+kBhJuxUOQ4QG1MIjOUhuC7HzLMU+jMAQeHAl1p0MacD6nC4SJ0W9kBa4+ntH1q69bTA6LboalwkxX9JAKBOSaFZwconQOER35c+R+sg1BjGM5qBzXJlcZ4+WaDdbpvOnX4Pe1j9n+d2lZ1fnx979Ap6Yz99BNhKL3wv8034Dp4CAPmTTtDqgbEb78pNCFkLT168P3II1LscAClT0ukUBvM02h1kAJP+MzPufX4cyrEdNAWrVJORq43LuHbnXw9DFZpdCiryNKkfOyduLLcWi1GKD/+MY5u8P+gXl3kt9d9hEk5m7g6Htb5OaFylAqkGBJ+vAbyu59SsRrPOieIo7VBdMvlioAWmhSywy7JSAfVk8mfAQTUSABCARcaWG2VbGu7DpWsmUZ5IpT8blNBvNkJyPwPQYhZ6g+R5ShSgU+WxNZuh9P107OuFDlSw23aLHFArrwH02UyykCmB+e/5uE2vo0gKAkYEQyaYVIkt5xZzgAZBGXQcczjZmhNSW0gDqVMdhQTbWxxlP/cXyhgLvwxrf6ACHEKBRAwMaMVGXR/IbXBv4FsNmo/h6aKo/SDW2ZVRvxJ4jtUw7xSJoPmLAqDlVTvhgK1RCz+5UAUWObbT5Ek2i3qA15sUVA8JSqvaQHPYa6pL7NfbbfM8OPTNnysioNo0JaCD7ZQ8B9AD73S7ZBK1k/Tw9g0+seUX5WmHopOZOONllOcpBYnegToC5gJzA5DiPi/ifL/ROIIGROs/gRBtU2/JC/L7lo1QYJ0OxhISI168QCiw4As7tcbvvOqlk6K+CgGwXXZgLIIVAb5fsV0UvqwzHqrdsH/bD8MsuUspoD4KYBtgojgvpkPfAyDTuHoRkQJ+cw6o1eQGiRTWwcG/yGScSDsQoXA7MXyaoes0vtSljRzcASY94DaK8kAbSQpTOvt+v2XbX+rj2uyqcN1egYuNDJZViPbDBACYSRMY4Eq1394CvCXRLDns/WYZHQFBmpL+NflxR4OR536tO9rttkek8o70I1v7hbbH86+ySOYAPksO6rd+XuBFJIEoGrOTUCoAJnm0d42gjOUMhH9zFYAdMKjLKe/8YQCgZraUM8giV/p3OUIRaah/qRvasmkLAlNkG7zJk9kUeCRbmj5VZF8sADA9VTHIMSDAiubtQtNlh6RxoC8Qhn9zFeA8IIYnuurRBshEANa8GayFoYvGIjBa/2vd0P7A95udYtLyKvjHcr8xCGUV6NhfLGFJ54RWUSwnbEmZqceCEx8SKHDTxY55tiAF/M5pEHKYOwoA0BaHHelilgBUmUSq/sNBVSMf94vd0VHfA5QFZEBQLPgas5nBpDKsqoQcBIyMvlYAVDi0OoGpBZMYVBJ7aRnbHWIc2bfEs+34t/KFbRLAYrsaH8XiWpKWUknW4oedaUBz0/pyb1SHAOBuomISFfzTPNG8SiWL2ch9rROr0ew4BjglHwIgKYvtmlSw+MFgajefrSPGgb+vAhAOCNg9ior5IelmDfpDz/+xqwabKVybeenXuqFBQRpihT1NCioYxfVSDI3X56E7bP8ypMKVl8YPI5oWH5wDO8KtCYD4mCa4o+hOf2sVUG+BA8JZR9JNh8BJSSIs9fyZnhk0n+v6X6wGgDb6/JqIMrCM9qxQkHjrlUlcjxh/fbkikKFQC+F76M5P2nTjKpwdvnaUXSmIdqBPv28WQAvwust3RhH7oA1kPjHV+d/jMGXty2zF9v0vlgAacHZelyxQAKlNDR88EhKcWDaOlI9us/qlPi7D4RYnKXVgK3B0dAlmMT9i0WIvST7jl1e/TTysUYP4NI9YAhjum9S1JYjCAiCV1xJdlsdIG5pui/f/K9QAzJ5ZQzBkD3B0eR0nhsjIClvkRMND2yFDuQBDBPWjqUWgVkGNLzETYiZctdSiskMJFQF5zPx9bvhzglzrCcB+hQKVZS/e71KDoCAZw7nI1shBi+RnzAGBMK5XElOhx/5ipV+/0aHAGwAZhjOmj472yxHcDr9YMdCQ3nEduEUmAqwvNhRssE6p6RSg60sWmWG3kfkP6oHfVQW0W0+gbhA+kCl0Ia+fREYTR4YOXdcLHsKvdeswdAv6IQEg85hxNBF65cjTLZVRK/WgdCAcgwm6BeDvxpfToknl3UsZvqjeQsJocygrEP2mjUBNnsCggAT5WKGnrNyPhoPYAZJRAHsx6H+xACCfYzTY99QA8Pwh1qar4wBYC4i7kuyGKx9gR29/v/+1fgoPNGozBIW32EptgIoLQuOBBmImh9n279kCUHcwklAAMPgF/70U8D/iA7gQfVi4tb5YAIQsoEEhSDpaz3+WrY4DAL49FxkVU5ZAy1klgS8WANglO9VOMGIEtyr4jVMF7SFzZPni/gZkSM19kQUzp5DuYkoDFRtL5jh5RVVXGgqDlve1jk90BToO5EO52cDENwngKADWawkS8fcJcvwGRmLIX18rAGqBKAsj6bHBVIRvU9igHGwGp78DICxJ+LUkNlSEzoF+IcKx25APEHLsjRodseCcL9ZMEwBOC9xN93k8M6JQKxlIHfAYNhvGAlPkm0DZU8BYAgrYX+0I8EGL4pmKLZnIGLR+6fTYAyeNo98AEO4jB7FmJ7k20geUTlQDMjYsaFOkfzC4jvUVA0DCLbtZqurZjH8O6mdIGKJbA23bPbtuPfiSAVCttuHUec5IxnQL0XGSYwlM+rBfrxpTQw8GP4jM0O7FZqUamSLGowEA6X80QKYPstvXunW2bQKA9nW33atE7QUivykHYcyXiuMG6rsbVpQCvl4ANEGw2AAapMo6jrfSvzii5PNIxs+19q+WhH1e4omapUb6BAggCCVkzEWYcKuyaPCxbO23G19spQKjOwweFLuGuB7/oGYB3Vr8fOpafKl6rnAhjv3VGsGOA2bJcWrdboAE0VJdOEPswyIwQ0zxFxvKMASCsyJUYiRxFQm6zugHpahN+Qz8h1pbjo1fbAFQbdpkzwfRBg3dWzz8IxeBWFA2+O2RNEG7AwXAF8OyCYQaVAGt2x6WqJhTTtSAHxWBgmP+6jOg/fA8XhnxpmIEkSINgUcqExT0O1j+h+BlxXP49FIVy25BpAHJqyUvYN12w7r29ES/td2sKACKBsroEx/KlhAB6JRmGZmsBzRX2PUbTAJbNnhyxwLoL0Kxr6/asK/9uu02m6q+77Xg1XhwcsDfoCBxEMWb+XL1i8tAQUF3jCEOkaAwgxGqePKqwW334PywImWQ9EBq+X0kYK8OgGbVwkOyacnR4pQh01xE9m0uKOsIv2goot7nCYwU7bSUljI3vEiRTEx18fnBRoAz2Q7ozaEpTc6qOFr/2hQgPQDJlxzKfQECH78+94a33aRDIWr063UCgfQtX1YFgHV1AFQGbZYqMpA4IcUPuHpqIE0MM0eqGG4SAAORoUmMfTNd7NcLTvnnA4DNoAxxKcEP2sB8m2N2+WsXApUWU+DVoQV3uprM1AGg9XTTRerA0MhFKXOcdl/ezK3rA0DBxIoiYJD+sSg7HheRbLlABbwKzOp1oWreIACAGPX9fpf2GK4PwyXaEesWrHL4Ka5+GBSvDiJ6s8D0ePxry0DqaArpyWEATLGxerSh2jRvK/URGiKpAytTLB5xdRtX3zqLz+cZG+n4Q6IVhayUgsGz0QaGVlMB4Duff1PbkoVqGOnChmFF241bBICNWJlx6JhFuwN5uURc7OWvNBNpAAWcsfQ70vRdzBBNkMLFTce/EuhQ1hS3U6Qdv2FfHwCW5YZ2p+oTAB97msYxTQ0BEEcyCw6kXNZndPDpn6JS8bEwrmo21pSGqXgntwDJdJxRSBnwtjiyJpQWy4RZ5i8rA2sP0AGlwJ4eClSsEPK3m4F9M86/vCHr1ABSkxAekjcHGpf6smtHM36D4wN0nXZBJ/TXI+mcZQnrwBo9YBEAzg1SdSDFQwKAF18/Q7PRuMV4gTrCafiPr7gafv+BsuVOKWz165bCtQf5Ym+j3REOTCrOFi+sfasdsDJNXYpOomdDmG/B2AitzwVA17aaHJu4Wnz8/OG4I8BuAE2wMm3HvlUAsByH9w+ye0QnY9WajcYtxkuqKBq4dLwBDskPA2DBTvbXlYF1lyGAgu5ghhIBAu15ge11bsb5R8Gn8lAHxuVJrk3CwUM7+FwA9IVOVuF8og1MUeOZaJmCCBSPvW3vqdufFyyBeoREWQtYL9Tvijn/bzBfYBDQbQfAW8bjQzwAKE22c0gH/qIAkCZYpibw4BzNAQHUuoynqrdD/4VwfD2jmmZU2lBn9EJoZs3rA6DdZhUgG8ETihsshyexNttAmhgatgdsA5qff1AoFhWKNeiMSwYu7PtmonUDhIsNf9yzn14P+lrGsoA0d2YU0P5lkjCycTkYpGeL3XPPRt1CwMsbLW7olR4ehnt5NjQ+n2GZ2EHzEwEA999yQgaByUnJlUQ0AXWBT02JyvQFCvj8g0K2/C1516sbum6NWaB9gwBwGvBb6ZKGz7tF9t1GAlJGFE3W4+dfoyHebrEHYmWO+CsUFaRBN9lyETE4cQItgM5ob4zwCuI7qC+5tt2UXozh5LdajVpAGYkuAwj4Vm//8BEZSjVj6iKc0Kgh7lGpXHe/6r5NFyEgC6PgKa865CpZkciZCkchXh3kjPk72225hErFAvDFLVJa4V2HLcy4kCvtuZUBSsKNWqvtVxgNViRJYZSz0FExQsLtltSHGntg4qkeqSH/OisUxG2LKQp00WlsAhiaCEYS4a8ZA7NNBfexoViOZrNoAihgSQv42PUJAMc6q73Rz9Xmf1JmMDIcqtAJhoY0VyTmhY76sxGIl+7cKhfNwLc/P1RglNB6fEXHCEUrlr7pLEemXxaHyQK7hsPKkJLWt91+tVPtD24A6+/Lv3w3hjWnTFBo1rqt0JcwAdtd8gEcGhMAKnlJcW29HN8CwDrV10pQyG9LPGBrjEmMsexUAUAY/BrNIEGBVmg+Z1qaEQCkgLlggOxOmJ2fQwFzOu8KbMizqLvThViDRb0/6iMV3nsyDx8iNIIIGUQzLZm6nx8wUDMhC6HZKSXSZJayRo1Yoxm/Hrr/xQE4SIMA32lj/IXEzA1wfF1XUmq7FSBKXB4KgwyCoEUAoEshlVj0afpmTSAdU0v6hNZ+93V6+8VvS/c0QNn6ZTeB2CR8OMcbiswKgPEvcRKxuIMSqWD6DxEAYTDQ4IAoe11QSlRtdnnX1JQKL++87xvtLVvRgCpO0Aismjnz5Z+wJIxnUhlZZVMZ9RAjN4CFA1KhB1zNVOnN2PwhAb2TknGy/MEoLDNjzSZB531+sMHz75rAo81EbxggnUwyk30m6NZQhhoNpEanvZekaeV41ZecmdVo/ExpHCkTcm4wqnSNWLfU8HWyEQY4jKuU/SVmQj349KsoRhgo2xSRJoEyDxHmRgCNwivfchHY9TbWbly+7LeaGpI4w3fFfPpYFrLy1gKjR4fLWPPZlbxz49OCrE3wgDyHDepltEp68MuE9yYTo/XYXX4KPSjocCB7n+e11hGoCoyB1UY+RZu1frRttonfVayxFECZQldLBZDqVRvMT2hO059EgAmAIKiMBrQ2MB03U3ZZlDZSR89oBX5FH1CrmSI6mSoAtsx/QING4GfI4JrYQr7xWuUzvjBEiWXA6drBeAH8WOu914Ots13LTnWDN3K0HKd8C/m2j4IbqPHVUflij71JtzJ1j83MJ5tujSI7OsZHfk0L7l7QaTFrb37+GzsSrGQHlczmhQOWkU/d4EqOuvbyXdO01pZWOHjKUCL0XI7/7RCwT7WBJFzJm8mfDI22SZTPIuNEO4U5GC+f7fov6AHepqsdICTezYUCAA8FbQGaKmDpmzqlemCgcuoVMn6Lao93A3DB3iuDuwGydG3Uho3RnjjwccxUBmzJLURbQIVSwGzjrYiVpr40ZoTKA3J0O5Q53s6Wz/XAYQN1g/02MD6G2ZQBUR4l7+bU8jEgzy0UgOO9qPWDUVKVSBnAJU1BHw50i/+bSQ1z0egfN2gEdmxnpnmWrDdGQCxdZfkvoAnWpAy/RqXGBEAUrVdbVICf6r5D7U4GqFWrtVIVVqcwS9GZv3/zSfty0DTv/d5InNbMiA9TYLYH/VvgSx2LPLzk3V9AYBcheLWVjJHcY1R3HPnFMk196Q14FAP/Blu7praantAbeSof8bn8xAtZgiyXhSTru7f3DtGt1f1wVBmFNbJe8FDUAScCwDKyy2ofmG+mlLbz1TQWOktLrdXidfgregA07E2xiYU5PwyOf6KCV9yuQE+atZRv+IKAzscdvjf6u+ks2+YTiQsCyN7p9RDKUIp4Ux0AjM76QOFvAC8KqcXlCpjKwWYuFVNhv4Zum+Lz9Y0f5YAjQhUgIckbBAALQDpQgNy4GGUbWUivC+fgVD+tsalMChvpfXPQa/WlGExx/FC0gCePAGsvNEz65UdD4CImABaLDOV+vnp2+z6AAHgzHia5AgAkCp4W6zfMPEFaYKzA4rs0ADj//X44fD/z58a1kXPL2KdiyEBnnu4N4zfruXYMQ93CGwRA1ROMFigohZKyJAWsJj703kEDAei3bPZ9uI3RkSwiHXtQ//wgyG1ZljaB4aOMVaTxJGNUY1Grp58Jo57JU4cVy25/HNAccoVFM3jiYnK2LxKcVl87zpXe/SxGtWVFi8NM+OXWAdCyn4vCP1P1N0WgdLpl6Gyjbd1C4brd7f4kWSPCFjKd3I/4cAUVNH+zieUqwzpJAGNS/2ax0REQKUti0CSLLioFq38LRP3jC17O3HhjwkAYTEH+gDQZek1I9yhGHHJst0w33cC6BcAhtBl20umGkvniXY/2gFRjqYbUk548ErDysExE9mZgaIKg9uAUrmLWKYCwXehZN6yKT5fBJCDBIjVRAOjHzCa3thJiDPiaSBOcAmrFc6PkmGwxdA9tkDNkAE2CfE2DafSlDBW2TddXM1K9qLYP3Pe0vzQuQoacszARIK0mDJ1J0JIaZWCyW06w1dUBAKK20W/b164A27YGze1KPzAjDBlIkXAWBMA6kfOHehKEweTzuyUXp4tZRmmDBSYpwAfN8/n+s28z7q4hlTcUL32Fgi4A9E1mjHPXWS5O2kYnk1ymUX8zdenb+8CwRaJnQF5rSJscrXqcRTQq6stbghagX7fMBMnv8miyNEeuZS6Ghprc+fTWO+EaVfTum/smNopoUmzf4NGFKv+bTuN9iAXqQVL7GP/ZlsR40WSSzn7x8BO5hv9E/TqDoQc9Z8mbKpw5SBoxTd3rA8C3GDWiGE8BmyOvsxwDZppNCyELV3BdPnxHIPvtBKkdcNY7AoAQfXuqA3K/Jcm9xdSe8llkqvX6Z7aaxH5WTI0lYYlQqBAlDcwKxLhUX2LMRRrNIgswNAJt8DyOku1mcqwVcFuisGPxDh0YsMbbdBm/PuHSyfyCjQ4ODfonR4LnoLh8+h/j/wkYq1dU+/ivRVle4om8mbOjUTc71ogZMFBbpj9XBoDVQqPIdTFiUZ1EAEznywV5F4+NVF+e5kDIz+aIQ4BviejhjF50K3DQ+KU3anqtm3oZUYWsczg1UZ6XusPL9broDh7lNAvlzgdREhqLXRxQgmKM3tYajfWiSM8Mmo4khKPX22JD2+7LLjoyf16NhZ8MWpSAGu3qcY8Yn+nUhr7Ci2XVvqd9CjBI2ZtST+SZTgcGm5Fw5nX43BowXK2x2WoxoGRiKjBolFHATAEwbthobpkwiP5hyUukORrp9+luMll8My2ONIJmw3VTlYMhKF7uGjOOUpPl3NhJS3V1fxywQ0TdVhhjHjlpLWjYZnsgtDlmh4j2YTO2ig4D4MY00TolwEEA5BKHGCfPtRDag2OZ59+uKwhsM9GuBt8fPpVJPtPYA3PuvDQAYO6vsMxbSrEtdDQ6rAdXws0ZMgvX1az6pF/snqhdJxEfZInCxutTy9O8FQk20FrymtROgHYUlfOp9NglFOHcVOheaUiTVBWCpTYw2lmoToKn8N4cMCfgyYc1mmkmAIXLDFWi1gdUMQxPV4few6Abnxu1m8oCvR58+cUs362W46dBx2Em7WuxwyiAZ49Fi0zBevud7s4oGa0oUGZxnJebI0+RmZmzoBXMUP0wX7ndula4rVp1AGExe5CTWDRV+Y+S1naTpAuKPIao8v8M2+ILoB2oHpf+iSqX0zTRkuPGAmcUa89jDWun5QFAJzc31qFYMhsDxvepcbcNv6xo/xUDZDl8cSqDGpotTNQO3690+nJL0bgGd+hQFtoQqV8RBPNsOHxhW45cHNmdJv1i0eox3gWooKGXOj0Bics9EOeJccCJcw2Y6J+lNRq6neb1ATDg74ErXWOo/ygDCtAWbdVhhiPIZ3XtMBwMRVDeeROaIs2pVLaMuWgEWoObqsYOAu/xNd6ipRGV3weNRpDeoyWW+/lMPujvmYCupqaJWkNKHK6sy/ojMXaTwwoL4bvpy7B+sxRQA1B92CvTr9DRvDwivKvZDkY9eEIBfey+73R3NLczI2NOGOjJM/+gzS/7wXcrOc5iNfGIzRRAMJhVCCI41zILnH6fLozy6zVfSBVGY0YcgDeaAWn92vLhWvoYxTUlHjOZ7HYIHS6XBMByLYZQ+7b6Hh0wtdo1JKURkGlKsIiNMnyqbSXvkAQZv0+NK6ORXJj2ERAYvPsiO7yTN5WONaoQB19+w0+x3D13QYLYIG67ODV133e6Owb62nbJBF0qNhM9fA1Bz6gBVlrWsy9/RmuSFQM0aB6Pc/X818YfqNM01RfTtlS3MqXYl5YdVnLIGYqmJ+0oRhWD5+WEGTpjKb2jy9Vs/Ny7KdWFbk4KX6yjk7LbMJfbMgY8ujQ15DNJHJJJKRPyb1Nj+oEAxhNKkmbOQe9y8IoCc49uGQBaBKRH83IYoU8PHM+cpd0ugL4hDx+7dX1SWcVqwg2whwnn1ozATS2wLisCdjsyHy3g46jmNFqcdyCfWteO5EEeDWQNoEmfpMxm8rJnUr5ixEQR3XYgf/D2A9dXn6VhAMygROoRuuOwRB9vGgCww2RsH23TJC4NgLXJoFwLg1pCznSjp08lFTM32+2YkyNwz2TI7w/sTkNlrswkvt9f1raLl+7NUCF4BL8deoOsZRaMTQ0BAI0eS3Z/ZDy7OYZmgljudky3plMJFiAmlBnuVZKUFz95TvTMNQPkh6K0rFDsWIP+taaMlly+tC1jcsXeDan1jFu5e5GlcIP0Gfp4gIEXY2pFOnh6ZZfCNn1D6TJPVtvxc+uWkyAH27mOYadGWbkfsNmTqHSS/BKvkM6DaLfbb5SjWfZGHeNT5qB70UEBD7TDkWjocjnZ3rARBAuwyw7OAD5YzEEdOAE2y4ykrGCgRBuzxl9vY23b5MTA59bMo/A5m54VAHPBgJgBupIa5y8KXmAj35ARF7Gq6JDB9mLE+wp0WucSx2oiMTvBmEMY1rY4YB5lQL89gNhiXPAQPiUAGAvtMlJAk17E1vR1cD0nTdoEkgWoIvDWQddhTnbMsr3vT/yTAKCzIx3x/LeMi+cGJKGlVcwtMpuSIT8Gx5crAHuDdePqUDBonU0WtwsAucTv0gNfyGiZLajUA09Ab635K33BE0n6O9BJ4NJW86suZehEK8ZuGPBe0ubKdSC03yPgMlqdpQBQD7jdkoEYlLB5iISXG3RErGo6h7Bh8CkMa5P3WlpSnLvnFgHgAnkKrw2AwaDbAV4unYsqCspOFWS9JNaLpfDJAPj4Qp0Vh0bQkmgdosgzcrQpd+jCWZmoj518PwJyBsPz25lK1y3VgNFRAMwEnfNasjylJ5WSdU976R1LAmrobX5VAIA3zxnSuRaej01qy0BYo2tp+gDVLGFBX8ZIGeHDvmNVosSFAAS/zIjIO5QShdsg7jDHl84rmkWEb0hFdljnq7jXB4DXxH7ec0JkyJlsVUkBk+S6t0PsBa3OADQbTw6w+GxKUEDtM3enujjMAPmWfcLs5VYBYMAg6cHRFVEps06jVacLVAAIn9glAsabKS6iy3x23c9Ip5NJpKnSr4Xt7tDDOtMLik2TdYW0Lq5FQ60B4P0yBKJPWu+mRswokOCi5x4xbQYgFVSkpxI/Y9lJEgCS6nkVfsDu9RQB7WsYj4MyZe5sg+Pme+TzOI7jS28OMjbCMkTZbsxLMvQ7JgD8Zt1HfUYBME0OxUIiAsC7WQCwCVofZIBsnjMqq1necB8AVsBJKuvuucCpDF2vDACAmuDMW4MRku30f6PA03DxWwDYl4lrEwCFOvB8pXYqzTeRiEzaqrT79e5BBhA8u+aZYe3aPB2q7cQInwQBiJerAwDIFhSQkVaOvowpK8ImzhffAiC7KADWuTa9O3lydQMRK7QMRpQNKXSCd34QUwqA6Hby8WyCkmPsdEIAPA4sZ+j6aqWIACuoBNqsZ3Bu1smVWQ7WjgQa4FAyBuR+sffywRxpy/wzgNTJt6+p2h6IRFQEAIY26jACvN/Bmnbdw6HRqO3x+V+Wm+3cPJ5MZiLyPqUK4MC48gjo8+4TAAzsMau0sCNvGrXSIsYM/OiiAGCbMTea7ENjycdPoRKcbnBAoB91l5nB1dwIFyaTyMmRICH92uR1WATAwGrJcK8p9L2YcDkd6/UBgNwxlDcmGy6bQLfXC0cAIewHBcClvFoxylUCKgDWM+NsMpnA/mZJ5CoADo+AhrRhm4HmXcyC4v0bmgkY4hsf52vnvw2pp7a7Ap9YIn81q5gt5JymufkO6UUpgEXVTM//eaiXgl0n3axrAqDfrT0fDRjxwaHuuVEAVNCFAG90+PWpkl66A0YA4IBEu1QSaLVA8HCMbvIoujYAkuUzQsMkNbcdeBouPYWUT2y/HoLg0gBgg+qqB2QFm+BkH6GszowRrZam/IOPDUH6ajhdw+EgdUb7N3RNCmiLscfU4LoAQOKs6/b4MYQ+Atwh9AxVAN+i+A4XBUAiKNMKKP4QjFkbgoUWQxDnHOaY3QcWgofCPVlMANxIK8RiDDRbH35W7apfXL8p5RWjfWjQqS1I/KKr/mBsd1Gn88oTh2TkwBiUuyPzLkAxXal8XpwB+oEZAs3mqyhnuhst1jI0C5vGFCg8Liv7rLM8d6S90VskdHKRAiIx3yTwd+0+ggNgKIvSlyFaMVpuWV5HHdtuXqSACwNgJiIBWBXlMGJYksYEQAf2kQtm97BI48eF+jK+DTDQqhV7zIMAWFCIdIMmo7biMm2642rhIVOeeHFdG5irvQUD5Ilvxp17eXx+pSscDl2Dkr0sABiReYW/KcopJJeNkOBdp2Wb2cWxH0Sr1a5BWSikt5hnJ6ai4v/xX/B+9TvXBQA/CIUx2C6ydqctgCvjJy0nV7tofvERkEgfmhgmsgUMawh+aeN4XUWcxRZk72AbuBQBfnajAPBrLxTHh1ZlMN5lsOVQhKhJY2SnK4AJ1Rf+FQjIdZ3u4u2JaB7wNgLV6fH8ZfJpDB2lEXhhALCj5LyNRJhdQ8yabmaoWXkezDQGcxIDPxAbYC+gqeFoNERyYbdX3gIWsEF1jxIr9DpXccPl+AqqqwUxhMUCEQZu1h1az7vxNQEA4lOb7BYf1BEEs6lxxkDjbpcJw9PRug4XtDzDTvYWs8BabfiSbOL5wXBHvG02Kg2xWNWl99H0rEgVlbWE8Fe0AhgzsNOandHtTqdMjrFF365jnhBJU3xZhwJABzBH5rPOAcAGAj9ZKt0G4GLrJ/uu4uNwQIahQ8WdATCQmxULlRmda6djkJRKWYdngNgHfpMU7ToSw5Yv10a4kMXi9ckBMVQ+jGrKZqiu8fVA7Ne+Vow1wWK0s2EH8PIofKOY8F2HZ4XZUj5NsvyMu5PhysNWYD5NN9JkH8r4XnxJ42yjbFalXg6aj8cZQAjxOHoJardBhKM/l68Oo1UBwPHPJzjspZp2i9g0ohiLhRaAxuey5LWfaA07kfnhQj0g3n4smD3kHJ55+VodGWSAEGwJH8sr1O3aUlk5BdeRbIJvVEh4ztCBJttVNmEVuGKjyoHeKRU0BmH5lqK5msAezIEogx0IzlGNlQKwpe/JX+z9RjgUF9mrBkK2QzlD/0krWLXqrjckLiMtHCDalAWA5upkMBYBwMkTyaUAwh9Yh4obAjZZTDyXhza+04koIjcJAOMRM5tkpQHAT0cxVW3I6XqWkiX42HFWugPWR10DGt2u5uyBR7AMNDvRARBWqXH8kRAdgDiHbAgQjcRHFZRHcErF0SqqUr3fhpkv5vRcPufG0QDVubInKWO2KcAgMXYyTLmlGNJvOWftHgAhd92KIx1PY/lOBTEc2nzooToBN6xRgQDq1PJWi74oLQUIS44dCWNDnZqxAegxUWw5/o8B0LYEDD2E7MRGMOQmw2D5hAKVWpcHgCB8HmB+TG7x32AFJ7Dytrz3WwgIvtim45eupmZs8EZ9HQAjMr4XdFBDA2b0/BhqhEdEiI/cPOFJXIwLpM3NqJRsHoEFXkFjwVjBFJjl8BJNtDGPWS5VqG82dF09uvd6uQSBZI8amolJHNAhb/Ghn0K86kOpgfAz9Lwasw3PGgkYMk+oq5dpaQCACAMaApkGpPjby3AkAK7dbP4nAEIFQHZAck/0VgEJuMEqkFVjKpBC/kMANP4TAH0ZxnSahq+YaJqa7FbnBMCGANhs6Lpboz5NDSbeSpkBx0ElrOpVejKVwNCVyIzNdqXrtusnnoNef1UCflNgbygsU3Cm8wXlExF0xmEO5B7Rja28pSVUYkRKOkH/nABwW03IMeibsxrV59XJP0QIhsbGrzy9EElt6amFmpjGZi6RlRaBkBmFDdnAIzKuvIHAwJ3/BEDwYwBMIUHNl7cYBtcKdcD0uGD9KABs6URUQIU3pWa/RBVDmkWli8EsAiwo9zEBASToOhoU7wsqAvYIDXI1Uaz1lQTcAgIhIYWPAXsVhqOMEZQJWuRyMKZJDMqAUSD1RacxarvlwA1LohsLDoHNBuBLxGyqYwXlSnS+8EuB1efzFcW/y0N5dskAQpyF4bPWEAMDoOEMUN5bJ+VHAHxiIdUx6TAzkmaHCudQMeEwAA6r9PkSGkZ0C5Kw9GHFOD7KVvHqowBgedsvegEBhJJtlifT8pkgalCcVnhdLMnRpE8d9DoxOxoAjXiRX16G8iMG2vVCXzDqs6CvUVB9PP0ZCDXNCVChBaOa20gyBWzFmqkYE5MzlAbZPyCFkbFbFY4NJIkUQ4LSI6Db1ViuS8EY1olVphdIzeFUD82UgZRH0jJtbd1pSrVUGNvZNgMAXcqVkS80pJVIxYi4+B02GQP/wyPgIABm8yUibrvoJgHw9DZRABy1pMoACvmjAADG6atHo1CRSW+0kSFnUo4FV7kSacfRDgkAyv0n1l1oq9R9OrCuCQZrpHWzbmyo3RqF8Kh+wiQWfArdFgjll/HCGEJOgaiu3p4q2lqd4WZEhckZnYhqvQbcMIMC2Q7LAwBcHDeA4O2Z199jfOQFeuisgpzuEGwi+aDX1Z+zJPTNF86m5V2yYGoU4IkZYvXBLbAE6h78FCcCAP2LLAfjfIsAYBAM0uBoEjiP10UG8I4CgPkkY1MKtXbQ7MthXJ3ItDwFiNG6W7Hk7octnNK97ovEwUaDkd+QvMozkjKkhV5POguaDXcwkmhUTonnmK0O5bhqOSMFKIwyZD+UArtnBMADACCSzThVAEx3KVxVpjjhOUpUYsepBaJkgTDXcAkHHvoQWl+IoQ4RyRcSegYkGuhQma2WB0Cemz+lDQCjd6YVAYnxII+dCoDFkjnmen4D94iaK+5pfGwSMM80CPohAAQNkAYgWhEOevZP0l5JJ5NzAoCnlFHjipHrU0GYzr8L2KDDXQPC5Qy7gI9dbqdpB4CMDTsfL+gq5jP4o76UoacTcpAUFGUKjfonh0P5ERD4ODRLTwLdZZRD2atqhVQqVilDKFhRKlZJAD2PxRgqMyqGUNGhfbHNOGOomYC4PTwuRpTbLCnHAbHlk14m9RHzS0cYZv9gNXEiAKhhdvPp9hYmYnb3ZQxY8igAYlME/hgAuIYS+FWQ/PwvCPQKith0xgg4jwwlmxKvKwIc2VITdBIqc0DNBiS2NsD5lYSqBMtgMGx+zBeq7wNA8B7OH5qQXKbQzIBGI2bVZ+jYQHThjOH8iARRp/1KcOV+tPYBcDIOzMbKPORHggBmIxYVrjpCPrPVHbYei1kGGJUOedwzQP5olZbfm2y+3AnJPNLOD0IYmfGDLuCDAFhC4d7cQCeiLsQxYOkjalfO+9rVIuAoAwzowBm1IYpghSzCGeYuV1vmV/DCRPvNTsQCxOYJWLzXR04OrRcpxEMzRXvs6wBoMxZqdCAek5ifaqFrbmXbD6u1vuj9TXHkGUX3JU/BAMCXJ4etIdA2Abq4pg80XEMr9BjRlkuOVXy2NkHbDAMWGYzGaI7yZq0a9keO5R7WX3KFazGRQIQiUMU6KKbWRd6X9im1SocH8zLs9vZtgatPXGH3bKlRRnY/OzEbY4CyWUAQmuXCWHMIAY6SGg/iG8wTD6O/5dRtLYSOB0GMYNnJLuafFww0TcBEfJbj4nTH0IZIPJFSfenYaSuwRPcHaEoubl4yPcWD0Yv29sL9OdDYLdZoL2b2wRlqYoJzwQkeivvMrIWsAPOnMSh2UX0VpV6H/yfWf+8FCzhKbcIv2WqYw8vIML4cVYasPMo+4sKxDZCWF/QmGtQqD9SrunsNx2/7pobwkC2PyrM7NI0qj0lHGN9wEMr2Rka/zyZmgZw9FLIvmnYaHsr8RBUIG1QKhmwBIErN12oAqtWwdWIJoajkC74e3t+YkyujAh7fIABEOpE53GEEJAv2Nj8JAFfKcaGmqihJ4DGer42e9SmwowkAYcEOW4qeWaQ/eiPKdzuomuFwYDOWBymk4GBJ3BZ5jC2rQY3LjcmSHoQftgI67XU8n8pOF5oPKxTUv2nMzlCbkHh1q6EDbEnrAzYMgMv4DZJIAJsUHuRRADhInA/60mvsms/UHXU9xn5qY9kEdwdSRaMX1O/QgtgFrqlBQgMWMkYZZ/5xGziVGg81CLoKMTwFCkASTfghW70mi7t9ABxhwvYB8Ol9ICYBb2BNNsdmgWQABmunA8ATsZMzUUwYkug0XvKQT8wExNiCuK0sffB0WObDNtQ0HUhdx7aFpqQ3ZDDQQhOF3EKZaPld0CNDpyFEEnIOPPs26k6EX6DpJXKD2ThDgJAEMKwEMm48Q9AYPREmeo6r9CVVaTSrEXXTYqJTJYUc0cUcmZsF8qUdmhaVQY/TZQ0QqHSlLABVPhqYqQAQ57DGD2GQjSFfy32ChhKfQIUyGTGkcOnZbrUBcNiQnXBkIQAkyME6eHmUVlMTAMuXsPZpozBqwAR8SXyI31/MzWrFOlEdO/K37TfVxI1nqFexkEGf9WNWLPM2CfWLDnDwciEwxPKkODqrajA5WGkG8ZGq8bDVDrxovdJEzEu+nEJ0YVwMVAqTdaA35nZQgDLDNGoT7MvENXO90hoAKhpsHlaPDAPiVTzLkS1cpZoj0tmhbXsYAZRfKk7pVTiVeOvb1AJ0wXxADoEu1OkRonhqChgOQp8KHgIj/qgAGEhEfPrxqlSLdGllMsBiGczHR26FwdepAOj6MF1VVGQ/BgDacZ+2DggFNmO7vEuPAmCT6X10Tm1laQZFGjeOBkLkAH+Ct/JxuG+2S9bB1BThoSpwUEUU5x0NwDhV1TQshMBtYyen3sA1d9aluJc+HbtxMGl6yQkAScMvYyM2MGW1+4bgaOjZZlV1htgAaEFkzT31sQmD+AyQO7OAl54cBNAdOwKl2OSE0BxWz4+a/IPRGDGIAEr8ZLoYt0gMNEwMxygvaqZsR5ssGGhTNY9OAsBj6bFls0msBpAf+aQfR2BDb+w7vKdHoEATAPkNAgBOQII7MBr7B8cV50uu5vikhhu8XOaikFZcddTzRQoCLl+fDoDNRIpjjerhPE6uwcz/TAbVaIb33es4yFLqgGdVaF47sz5i7hOoSfaknCMKFmkXNVvK5/kEaVigvXSWYPsJgHK5kXYo3RVSwMgMM7cQYdnJp29PLQLA7Tb2uoUPeiFbTQZOLXP6u2o8tcCQunVQrLOH2gk8uVBcQSHa/sO7ADR6WoGGWsn6hFIAEoqQA2FWY8qpoTKzFT75xwEAMJwSxNN7mh45+oIgB557gwB4SfAklsr2YQAsiMwegKQTRZWwYqx1yKZqBYxHB/pfm/zjnxYIjrjG4WGTzly1AzdzIFlZKabxtmtV7MhigTtNZTAKi4FRS+MdKdIVAcAAJpS/JfBuZJ9QtOfRNatdEwC2Vy49LhEmsjWkp7ZIRcDw0DrBGwsqpBlTHuyhHyqh19wvfphSEJdoZ4slUzVFwbP5naHEVEXkPpCA55lJlSZZn5gDxAtQt1DrFwYCFLZNG3QCy4JMXFUiHc+7w/MEKRQCgD3LS/DZQWD3Jd7ST4Hs+P74kmgjnR1acPtjkwD8chl+YorTqkl9JSp0ITcnKME0xFRZ1g+uuz3Pp5J0h8HD474dQEXZkv7+i05FmkMlgVfNhvHmrUAhIwBEVm6Jf6Vd2I6sRRnkGrUJ2hIxxq1yUxt1E1aN7Y6eEa/SchxNFzvmVIiVuN19AIRmahz2zCcYjehHuxr7PfrU680OKICuKf6HA+phnwk+EfDNBILBAWeZsPYnTkW0oaStAPCO4eEQ91zS3KnTi0TJjgtOS3Ks4samCfXwxWdnwSKFbLdy2jmEhLG9R8v7EVed8OMAYN3BDa85WIlU1AqsxHWPT5Oh15rVW4fniePxVEnFmKSONFLiVYe64/odlRXMg5D/IDhkmKHZG0wJX6isvpoiX/LsqajmOgVfnwbSqmR+To44Q23CN7MiQEBds8+INizWVlMjXBZWm632N2s7/qfXX5KTIXm/ifCwttihhbU3H6wo/rXa5A1VnfrdBsZiItkEsCg1ilM6CQTAbDbWIhx6pC8hG/eUbjTk4H7jB2YQJzY7xE2++ax9kOZA2220nBMAhxkgm6VK2qcyQFOrEKaBnRoYZk0phWk6wReSegBOZ5yuh5qgUp4T/NVHzi30zIv22GEnEFS1VKOl5r52zKqgSALUWAoASsHQ7xJxYtKSBBdLJGGFHxkYE9ojKPBP/JhoreuoU2kYABojXcF4hbZewUZg4O4hJQ+18EGfiuLfeP8AZQ1DQRecquNVesWnIig8PrJn01t+f/5N8huoEUB8JwKA9LXcxTORgD1EuCzpDQME+hj9Lm5en8c0PbRFLgIApaHPBkCdr7zZ8vbSjxwoai8jljdPmF+57okAoD1zgYlaQHpAw7xOpjtlZHRxobj/sCICIb0GDNQPDgOgoIRSu7dbDaqovlsctSPhwyirmwHTtECkG7MdeHlsdajAB5rIyiEWEbvJDLjpmhnQAy0YipEaFNt2pV8eACBbW/UBM1a9pW/GjjfF92sHLMGj7WSYP6igLuEU8119BAKgziqQte+zRj7m9efDopwFwakVMC7sY4C993/ACkB9mwPqYPXRMgjpiOlM9i/aAIFFwXEW+1wC4ETN0uhDcmC9GB++YHTtTMEgB30+APjKOUXg5hARhEYBRjXPw4blluroII1QlWECdnOY5qQzDYWPAkAT+5R1y2DgeKcMON3+qFinaAjIqtirSv5LvQHzQ6uoBIBijuSqzZRovFiOETMHEC4Zi/BaU1tLcwwyMT+wJOZfTZ9PSkPTvxN0i/ku4m9kJFEzAIB0euoECjxYT3/YOTEoHwSOcHMfTsfRAdD6wkAAcEwqBbA0pD5Bs7U5bAMliBBJGOezmCANAuPsxwDQuS0it3/MsDxBj7D0TN4m8K4Fbp4UmvaHX2pDja2C4sSYTlYEQgSEKvoNWLAjZGjQNffehXu5f+PCgDmRmoSlrBpXNNPLQg/GvVZnbEiNgbo0mgG0gqiHjjoC+Xoy9lFvwmYgUE2iQXG1jwWSmEXPZirgdm35wX0cWH2jf3FM6deD/3aPWRSKJgekuBzBBBuH9cPLODvOANP5zQIgyhEdO6pXc0CnQlk+1MqdwpyOVvnkUtQOl8ajJ053x1zzTa6WonGagSf/dSJAi0ANBXi1mDOBtyH7wuwXkLgAjTaJEk+ymZIm3WkGxDNjVOJdy+wL2ewt4UEZY0ZpCwRCebD4MQ8ZkqbfD2QIo5U1SAZG1T1T/Au0EqCaOjhpYWQo/esfA6CoCUS9jCZSM+yE5QGAlILdENXgEHxFyEZG8OyzASCjkGgDIOQoAFBbwtXrjeM1OMMnhu18C9g6K3/5ozDinB8hTBMNFZ6HcDBPDBVoy6s4ibfqjFfM+K/CE6cDcNQOBE1Rbqs+75N571i9gknPZ8B6Uzk/SLn8WrNepjojhgH4GmSQ+ZJFASsCn0QgGoi+LEeqYiC+wF4DrNVxiqGgGE0dyZD1T3Sa7epe02H+YQDMEmpOvhkcoLLTS8ugrquV7eJw2ZblBACjt5sEAAQPBUBy2KeirT6hwA4bQflBWqeH6UC9JwJmeaSu77Cg1FQpI68TKCcCoNUiAiynBrBGkBtywNAl86oDgLPhqvxraOuq7UCvZ5w6UYQbL+MtoAVAmp1rjecUAAI3brc4DCx3qVysfLCJxSaCYNC0k9qT4h8QGD2rYz4dG6NQe0n3VOvOqEKaDt3n3fyjAJBEjUigtH9B5wxRdOQHVGbnh9GEdRxyV7y5n0UFVmqSUY6nPwYAYwrtb87IACJ3NJnsS39lBkhPJJDj2jfaSLzXbp5aLHS1A/DF+BFKeP+OweMU4FIYso7mryoHijIRj3hKTZlvAIiSYYR3rQFgrSn+NT3FNpaCabRSCih20Tr4a/Tn7KDY+esQwB+wWE8MRhBDRECVePbHCYAGgwCoHVP6s3fpMNZumgC3+SJWOS1Zh0nIU5qAAT0EhEgigHuNccRnNAJqFUlsyEghmx/Rw2FzIUQnzLNV2gWIx1MAhHaIxmu0mhwOLWBt7AS77Jz6Sm2hzftGKj8UaqzAi7laD6Pf4lpiYhkiwdCcEK8zCSxDppENMMXD9QIffcWWeCK5nGwmyzGNwHDPVDRgZTbVXlsKkCr+3eJzBXJRQ1QiUEb4EMOBe3bTaDocUfrnhXig5leJJsDSSQbsUB4AWoqDLhB36DAAsmWGKlqUfBIVWAQAblto5hwFAPshgDbDcm9FaS8QAFRxvDrjtZYryTE0xKBLmBqd/hH7CGJQedvIvnEsemYHwKz9UcQR4zkvAD47AbM6Am/NEkB6rwxmhaG9WuBFUkVuv035gvQxA8Ex40A95BbHgJlHiLaASFKnU0z+FRnaIngqZ5wOAlEf1wBtG6jYKHyQn+R/x2LSpZBcPmPWllVevmAoo8nHkkndYQDk6Doyckmnn0MFkgFeigBYHw5yxbYlAHhu5WqqyNqzCA0Ej+i9gA7Yint9yIjJsIjkrA5OszYkiAHblxE6hAB2faFVDNp7Q2fE7A8JTqjELvj7Bu8iCRsNHvpMSRiM5K1wtfeowtYeqM9jDJTxI6fQMwg7uF1Df/Qk5PLAabK1hgJaTP4ZSMoDvkU9aNOdnoCgtgGLSsn+SNNhvhcOk0KlphsgpB2rVi5ORSdKU4IOwubQ/rIIAHCYs8+hAvcBMJv8EAAThiyzLZBD9qOl7xFT3VbAS4xK4gubQemBH/kmJSyWBGs7BS/Sdh49TDGvLF8mhdLbKTp/X4pfzqCYDrYcBgGo2cxUY2hw88gA3QMIcq3CjzzHwPyQ29/AxKKSBMwYzRjmTTL2U9ZxRFaudCWSKX1DakZ5hRqsKutKUZFOBIAHorL6+GMAxCoE8JTUdINsB3zUOkMSGfAlverkOABYJCYmAN4+GQBDwIswzY79nmJQ4lMwkxJds/VuGsmVE02vJT4L06+CJr+MFxjFHuHLklyQO4r5xqkAENmT6GiqoGDKrLGrW0BFKLR91WBPNQ2Bh0DBloJS8QZkxtfYFqK002mJ71NtWv45em/+3rRX02MkxYRsE80YlhB7bV4oOWPA9TB1x5Dqn+KPz4ILGTymRgfOEvS4phEIPkVFtcxgi8L1QNQDJpeuaWwmwK5mhc1KpfzTtrC7IJVMp/Pt5jCaKAlnyFzFn+OHKgCWsMzSCHz0YQCAWoa3zvvA+pXlv2X8vcr4U6YVGEv/+LAPiJL09fnBKM1doMZn45NihjHDoVnBBKKODwM5dE52jAAWiXZxaE4jKwFQwDKLRcc/Q/PV/7a1gfDJko/3eih7XomHrthauSPXSBgYrhdYv5rEjJ6GVmifn1mgTyEgLNbtQQBsNLlBKZFYalyiQl64BSRHAfD9fF0+/pIAQNWFBLPTm8fdhaoisdVyvCV8Hc7odXwIXqHoNV/msgBoNIOaQY73hMUa0glYFFZS4AJNk2TMgRjKg6VAUqRqy2CrzvTdO6Mh8P1vW5sWUwRqDALg8WUCzHYxW41VWYa1ZgAD0jOlZ6vY+3Yv2Dc0GyYAfKkqHmLBMf6dbWVn4V7SqhZqqLLb+RUB8KAAmCkADuE8CoAY7RIRxIBpOe4+YZZ8WJieRpEZdYzdDwGAMyYr5IsCgH7AbIOf1IR3hChUO7YTzywRlEY4LTpQUHojWayFMrOkJDwrvRRrW5nhhH3gWyy0jUqvAoDFNQ2ar21kR7WHOMtD8IsXCdkLR9EnAMZHAYAcs1GBCvuX+SLLEWMtifjbB8BDpYeaCQGw/E8AJNLfJFw9jWkFtyjHWuBuJLmPt+SYEiUxtpYjUZcLXJpq6v79jjp/ye9AKRv0C/OvVHpQ4EDMCcEJ3Qe5yzkeGmHdM6THv7sTBM2uCF+G7v+ypKcmAIzYKJMelk5B0ygZPj91q9XB4CId80GdshYdrHF+sGNHCEo+AHKCueRFYAcN/4ann/6iAEgiYxN6FAAirPOezTRroQDoqhBsNstbVt+4HCJid6gkGTMHanntC9t1uDjSSLRMBibZsy9nOLhcs73FtIIDgBcDLjFivy60MiAhI1OWOWc+f4bw1A2uwGRm8q9WEGAACFFJB1J4jCoFS+1pCCbLGl0YAEAEKnV85L6LemAXiqiKZEDti1QJOzpJVsy+P0bbfPoIMAHwYwYQm0NY8ZmgXANoa4DxbKdZXq+QVMORod1l36WyUYd7lPmBdZEaeL8voCdswoIuCoQUdapXtWr4UxlBqOfXZ9MrDoUd8lQQIl5wXgLg+QdaQtI/qMRTkU8dKKWelczlHU+udmYeRaXZcS70tyUA1LyBOTwIgJwvjZg9XeZluqR2yPYTP6n1h758n88ArJkEBiAANofjKmR9NAoyarqjhgLAPSMA4LYSALQCcxNO+x8+pmCX9v1lATAAgO8IFzjcz2Crcq3hZJpstqnIgNToxr/yuccqoto01JEzTtci/4c1TmlGi7UiwYjf9zKeiWmOX6JmwKNGsRPoDWn6af8umTV5JgBsp/U0PpT12RYFoJhe53+t+kDm52hxbeKPIHcEwCdlgkwALEwA5IfUMJR3FQCKWXbwtPlnBACEP366kS+AEL45+wDICQCh5waXWXUqoVer0vKmuzTPmQQAF0YnkwwV1KUzmHss3tIQBDcZwy2/t8Xw1ZJdt1ewenvtUJOGp1dGTDjMqr9Axqj4wpwtkNflTXNpACDvyTLgwOhrypDhyTMBMLhEEJeTLlukPJ5fFgDzySJFyOkgAKSjuZDjPStBSS+IusikvrT/BSwOIq7B4PRt940ohvE9BGoCoN+8JPUh+cpoiXvP1rzAhz/ixzOLMaCHTdmTMJ/cQatFryjdf0/Y8MpZfXojtFsCFxa0vq6hIjw+q8OI2WZQBTwWZJCuELty7ulcGgBYGTgPT+ODADDwJa9u6K0XBAD3crWdkT8+ZJl8NgAMOTyZmgBYHHZukBYQ9pK4D9JOsBYsGX2VKyn2Kdt4Xryeu++8SFYBJgAqFwWAh1yST5ev7AN02ohy05hs6U+XRdJ29cjfp8ZDwGJNaUec8filft3iVSyKC88xyCCtn8AHzhKAZi+FEMRoZIUshEeQUS5yGi8CoOtU3gOgOA9f1WD20cqvXnCeMIYgE6NlxZLtVwXAHHhNdCwAjnIKPlyMAzlypaOnTiAsT1wW45iqTFgMVyCWiQeT4ZQAEKTfvrALkI47fvXNCmSgTpU7QfG/W2+wBXkyNK0mXVyd2YNY6swKxdnCeAK7GMPRbtf9w/OkUDm02OCG7LirXhFRQE2roEC7nlGnIGNzK+h/35RUag20OsI6vh10lxfZzEI+QhDbMW6MqbjgWyQV0cntwV6qMIBonmWKCTBOcFnmKjNG6/H6CGJe+JFwLW5wBOQq9k4JmqGmC/AWyQMvvOTkUgQgkoNUJjtLTGhDYR/C/tWq/KOKL2Xo3RJevUpphkMPAEjakL27hktshNsIAZq3Qng8tI5wuswxQk0BGf2TWtThqfhHKFhgX7HPwZ8ggDphlzkRj8kV2evKNbPVaOL3aYWImUNAl5YicEn6qaHLPMluNfwzcHZ9qZsjqYkhNbj6/0wACjuK3S5d7G5QA/wsADYb9CtsQH/2RY9PiO4E9RD8XCYrMYMxV7k6AGTLEaAnmUCHhhJMSnqSSAs539UiwJW0kIR7e4J4CeXTgoR0NLiEeEAuMcKEonuHhSzl0EDQXdQpBgNNA1/4FqStyJzW8M3q4fUB0CDKCAAQ8pRSIgFJG79PALTOCQD4a/12KzCaoydEJhQAXLPPBkCvLAC2S9FEjQHrJV28PjoH9hg/l6gIgObVAcBMrWvIljOqE8KpZ3R5+JLQhGAVGZ3momzD3gg03qANXdSy24cTCmScbfUJqFVXm+bP4sxnQB9w+0Tk8EeEA98DA8KJcUuQ+eRnMkDgKwOAjlmvhIkC4wQGBIwbAeCX3z5BTuVwgo5J9jOJqc92AUwC8XFQDXAqANZLKYZxV+1L6iAgESpfBbbFpPNlaALgam8udgw2t2Iq4B5wWs1tcICxcYarNo1SO+5vxt76+RHlQcE1GQy47iEZnS2uVJ085grFgMcdhgL5PUueGlCI15EGFP0r0IiJ/K3ZM4SVTwVAKMVY5ulU15oAgzEfPQBvOCcDIKioAECQdSxDz+yDI6A4FpKb7AJ+FgCwJkGwPPKSXDQL0UadEeZiKv5Kss8A1wYAMMwOA/EMi+U1WkMvrwZSD1PMRrVO5eCI9z4I37s6Wg7wBfbhVLhaZbTDqUpYFnxfVOqlQeUoe5BHOsb78fH19dXoxiRKASfFKs8PALVY2y2HoNYZckaD4iydtPKGGi2cdiAgwHqbnToAMll2z8ef3QZqGSTL8zw9IWfDUoAledC/aBbC9GygHdsMT9+UOQDZ/xMZYKDnzEKkcJ4tJKR8fIMp32o8Qth5rO9a0vB+NYICqH9LSexosSD5PccofUqYSHWlFfikKek8gGSAdab4oQ6cgjiSw7VPEv9sEfi6FPk0kgqUoD2QF1274ZcHABUoVEQhgVbrE4xroPfiB0Zvn18HaxfwkwBg9kYGo3q+yFeHVCcVwIkBiX4yABjz01FF29VOzrOtvcjgALHKwJGyBBBcz6lTYnMaKDgekCEOjxiD8Ixg4YR7zLdEffyKL41v59EovhEAZirwqNo1xkhkLmpsEHw+AMZ4wRkSsG9rVu2aBGCVrkIBnoVaAwJRyU4FwJoAEDL283iAnwYAePGlAPPD8CLoZZ+xnGTT0XHJGAV/KgDQFaYHhL+1FBmU6qy5x4vtlVqMZVtY/Ms3VRGYBd9119otqDysqk3kqNqDhuzsFarlYiDtUnEBvY4n8TDe2uVZpIjSAGCjkggCBrGsbXSuwsY5Psmd6ggk4qNwAOkpF+YVQ5bYBMCnYOGuCYDsZAAo1FgMSr/hkntQbzGlAU4mx/FPB4BnXH8lSSpFwCGKCoV6zKMASI9Bl1FeW0socbdZ77zPhkeHX4EXsFgquUERKHSWcE1RelATWbg/ubKdlWgEVCGthMLmp+cA63SMtrTmDEBMbDkdSZ+gdCTmO41Auy+MpLITEux02Js4XoK3rX2OGfQeAJsTh81UHBEOgUf7IhhDh368MpK164QjoNf+VABIKCRiOxHtnnlbBQHCdVZ7nGczXgWpLfxQMR329ydE93B8T5/f6BUS1WQCo/UKkmigPb/p/83kl6dvhL8UAMh3vwxvEABbs1mgQGXBWJGfWV9yp6cC4NuvSzOosGVJ56cDAFzMePVZdjD8JTHW4sWJAMAEFa/1mEFGb4STUxDUJMhWqq/fbNbQTBv1hWfTOlgDG+uiRtJ0y8a4FrgHAGspQysv9zkfB34b0p6RFkJYpu9XQGs7RsSrWfM6hmWsLTHuG2B5cOEAaG6gfU/oicHoEHr5CSxgoENAmONiJ9AQG35UVF6oXqpzt/ssOC1jGHJJADQ9bG3w/H4aTyI5AdfaoefUGgyn4fnA9jwhvUaiakIGFifZ0meEZJ2c6M5iBQAaAbsbBMAb1FhYACeOADkyJ2IOiLePaC6NjA1PvhTcBYAEUEyfypwUA6GyoyzsXFT6+5qII0TmaqQgKthKFMNvb0sg+jjP2YZAbHcdGRGzuJXckhDdb0ZQABcx+QgFOv3fXh+R82QpKV1i8r5NG6Dm0bz+hGbt/S18fDWAOMoNSCquFpwCEF8Suk0Jx2H/QwDIB8CIG5UT7WVI0anKK5SWEWDVm5wNT2iN5oh68SGpsD6tDyBENFKfpwIg2+jOr6Rn82RTy0CHAhpwxmbYlnUC+Zgqi1NQ8vq+dVEAVAQwQTC87bSEMqOhEp7i+200wG1tiflOMiIWdbhKbz/oSKbzeS/iI7k5t0gJBItvk/PJxK6Yx/KYKgaIw0OcrlnArqbGwwVusiMEgX0p5azVD+1R/elNGHB4JmhclcOASFPvIe/wIcCosU05JTNFAKA2Gq1vEQCyt5ou8lN6RlPthbczOTOzGK5JJLpTrZVnAE9C2xVTZ1O66WFehAo00C34oixP5fW4GqfsJYcHD6pu3NoMosOTkAsHgLh8e0qHaQeg4I6+cUx41E8+6h9hja21qKeUk0Vd4Grp/D12ZUaD/bOGQf6Qn4Hazb2IgMwr0pZsbddQ3eGteDIzLf2BQYr0iXhKZ8ceGpPu6SRdnQoA/AaF272FPsA+AD5WtQQnwEGDpp0G5FA8mwajc2YAWOZ8VnLuWo6WsZcMEpwWJLyuhrqi8LNQQcLlcLzLCxzYxVqPd19TfZg7js576Qzx6he/YxUDwlBVNXLk5AQP0L9ntJ8KLVLRPZ0jCTx5v0LhhntGixng5H6GAulhLg/1LA2ocO8pdU4ACAIzQMcULpwINkskmJNsfSIDoDS5YVe/mX/WOM6IRDGqiRfZCV3bRS6c/xpz2UgDTUn11s+YkEjcjI2+JTfd3vOTC2vkMjCkCQBbepToJI8Xs+3k9fFouodkS1NBMCzaAbp5JFfDlnEIp36DnFX0iuYllyhdW8U/slyAh7pDiVOb36nq35wjUylJEePGgAo5/M/AaqMQ1bmkIfD1Mku99kmmyDAfpXrfap0Bp8CRSzwnpHCXesEBkp7Q3oPMl8v/dnMTlTCm9ZT6J3Rt0SZC9QVwyGxmPBZxDQz9cjE2/JtloOSYZe6w29Y+0btklIBRcV/sO6iBL0ssnmQMODp8UyUbN/Ahbg6LCTD7O7sKIlFv+tDvwuwdGXvXAinA5ti3pPCsITASD11pzqhs7OjgOMTosANA6TmZQRUicSDiUe+fAzc/Vnhv+3L/Is76gdVqMZhudL1zoEq2mViS8iaLneyW1ydMuRbZjkVAtL6JUCTiAMn8lL8VnFkCYBKxldzK+Q2SBMr8o3q5z27DNjL/KGygr4Xw3oUBwDpHChqdgYZAUCogbAy6h5kY4RiNV0Xt6O0B3KNR05z4BnsrrHBHYCHt/FntWdooIX/aESagsKxmWIBQGP2EdRQAFZSAGV/scmPl5TXkWnFR7AIIBdAqI/NQxBO8wFCbcUtJYEDm0ErWDvAN72H4b1tUtk8FAOq+c1aNr5+Wih2+TGg3kfv+ONdEdAh4w7HTpfHUjqTrnCFt1Cgsnh35PMCCZgjiOKd1Ak9p4+Ch1qnpdkSgNN6ApXQP2w87hA7IGwx92N8X8xIUM+thORBLaFT/Ijyx1CdgoVdlWS4WUWs/LuxqQSxLiKM9VkWqZ+NoLK9TQkcA5YsCoCPxLzbQlUEgJ4RQgvdO1y4NAOXLZlNU1Uk8xk5+BRlg8vGbKdT+NCMAPi0W/eC+TKKfBIDo/Qv0Hhg97ebFXJsAaNtnPEC/sHppkpeByDU1DLzkIEWJnDwaANdc7jbqykcOtlBHXZNt6TE7fbm4mAN9WJh5CIKMDqiRexJ8tCvVOQel+aGZ/L8X/2HzgT8V/iDVY+RiPdWBiVnjiRdC53sRr5VqToKjA8xGJBgDa8Euv2X8IVsVE996Nh9LCGUpy+VTAYBBA83Zp+Xi67UiA2TzEwFgjN+RvJxSKZAEaAW46eUELNk7F2ZPFsM4GgelxeCyXkoBoHkqg4hUekXaMR9W602GJrLuBjweyGZG6xy0fR59hIDZRBhX0seucabzm2r7KUb4lcKXDIlhAf4ZEqBNcSj2A7MB7VqGz9uJ4j2UEnD/IiW6KgNGt+vIZq/K4SKhMac/OMOfGr66aDVLNMvkJpDRCG4/NOfOFQD0iOsbBAB+ATnEEBSs81Pi9ijASpFA9p+pcVlExYPtCy+OdBJOMWR9q7J3e+MktJuNVv2iOUCbrghcZFvqGGttAR0/PBbUCCwTAFLTDhUEpuhXy8kMjglBONL77pv2D4d4GP8Do/L7YkYH9QAdZA0N8CGxjp5vWJc4mCPhwzgSl5NmI7yog7Ukhe3yzNuYHDeaOtzpaPonjgu1CNQz0tnwBCPDxM1AwMHpKwA+ntBDkUUuHvPgTwcAnkE7cQBp+MuMjrV7mppmECCOg80zn755EW32kqvVBoICrusJl2pxAR2JNjQ7J0DIpJimcIFSdx9Wm0zTXRluy9fVUyHAzp+qoGlQlnr9QWdYJx5JC0UMm/0NmO5ZIefIp+g0f9GPieA6J4wlh8bQMy3sbjZFZKnMbxS0scGu3SADPI8Rrx6TVcoCoFgaAZmlkBL9oy2HTDf8RXeGhBjgBCdq7BYnYwD8EAVP0NNw1EBJRfoUxeHOzH8kb29IqcyL/K5hEcFvChEGfTHeJN1er30idlkADDT01hpL8+Ca14Tu4PyiHxPhHRGajOkIH+vJCK0to/m5AfDUqH3ePJwAWJ4TAGsp0yzEFqN6bjIhQdyr27V/VQC06KRl67Iyrm4SEHJPyXMPJEMLxCtsGS5xl6WQwF8oOwSe2Q29DIXHCA0avIdXpeOeZJJK3KXvyMkYwSPg/KC5rOa1m+zSi88J8TnUIWP0cJOFlBbPCoBojbzxbZxDFQCbrNTomrVApsWgjC7gZMu+q+95v+rV8DVEEJ5gvdYM6IEmwmu1TwSADyCcfT5GjoXHT3ckaT+YxUYP1lMscEIYsR8yrVNYELonBPpp+ygDRyH21IkwaNDdftVJ5xutsSb1jtUE1yxDdCru6IwAYBOU3SIARA3ZzaLdKUDIURGAIDhkFOGQ6Lhk69uvX63SWBoAFP19V6UYIs7o6gboNHROjCCxXIHrKWSQxm9G6V0d4KM8/kT8M9wBY/3aw4CMHXBQ0aDJPsVw1CS3ZZTEI0yUXafb+WWlDt0BVYoZGdGuLCnsEBKcxWVvY4TCNYTj6Bbm0SiREwAIApT7wFOdzHfyg0gKwwx4ddcCJ88Q8wK0iUwT/a5YtXT7NsbBJwT64duQ09vMHnneA7P+4ZE7cDEbGIq1jOD3fu9rS8eEmTsK1f6JaHJFM7ea8iZiIfP6yLLolwUAqQglDMYdak4RwMnh00WzRdmjiGQfnUh75dMBACpwN0vSU9vAY7ta6UBTC+aZ1K5D8zL9qiIwFFabQmyJLxhIfzbsvtaqJ4ikjvQqjVZYY+R0TTFI/a4by5BIaqtaFwAIwVnU1noXUI51AvMp6SjxC1F5kQ8GlgzdTjv8RZUOmxLEdkW/Z2jNu7WRCmJ0YvpzHAA8jnz9WdOwog3YxUlGAJSlHakcJRwD8Vw6GuTl/ginxV91Z2wk1yU8KWFda+hShrNkO0GqggTSNwGg/htNw2EBAAWMK8wXg8jC4RFtxpal8k/C1I1TNP02wYGBLDieRl8avbxlNf9X/ZgsM3BFlFop2lpm55rIULj8OM4XbOmyxfPnSwD2gWPea4mFlh4BQNEX0mnHEkQsfTIqs9dfFQBhIHmkOQ6WOPZ5lSqE2fBExdEW3Ba8Jek07CLkKxNqKXzJ3dW2vOFeRgTuSFssMPB6UAVPFfagvwTqIxE0REiMVtLMvgzOeMFPyQTDCo1cMRINefH852npcSwQL3Pi9AYB0C4CYDaPymvAjdwu48SsB2lWqKlGwRGa9YZXLRgJCAAY8anSsTlu6JVGJ41MNWhztH6GzmGJB+gPtSV+lttYYTcDY2w0YC7PWA792aovo5sTAWBZVSMi2BZCFHrr66NzLUno51fdKBc0G0NT/lFaLSWEv0nPDYD8FgFQq8iFLZ3neWkAYA+8ZloAJ22KoNpaczIwV5LNd4V1Z6QOOpudhuqxq2u/dxlHdF8FzpvJGLBpg0EBmHGKoAqKtlKx+b4IM/UDH/y1wVWbmcDjflWMsx+tX61pjKhBqnCgfPwh622zmScFtVtaCsUgEQCbIEUwMI1D+8qfjdl28b2ZLUv7grl2CAqo0FJgtQd/As+K3WZxCpvzA0pjLZObpxsEAN6hBMByXjoIOl5GpJuZliVC+2nrK/xmXzfWatqt9rVEcGHB90K+jtuQLigncCW49nw1WHANhgbhlYwUq40wEcAQJIVUY8qb9voAkOg29aojaki/EowqDZkjCLA8Ratzl55//+fm9Z/PXrqfLQEJgAbkILrP7JIAkGshYi3TpdDX2qo3xcakEuvz9nEU+8G1z/+bkK8jezAdwL3RlaMGikGRRPgCw+F1pxC0YSjDU5F7KULp1W2nefXcg5OJc6elakWroqZkx8OOkAljlG+yrLwGO1wHqx0jAKzPB8CDDTVgtkkuDABo31SE04ng4j0A9ga/xzsiPwX/DFXRUiFf9jYwChgCd68OAGwmkXvraQ1wZSs60irpzTg8ITHBEWPbVxvUNPXeF83KSJhhD0SrK3NiUV7SeJrMLwkAqgBgUi/BDQJAwOAZPnHr/JJPIMrCBsEeCgGSgMBYzGCsUFvivnF6v/7pmwSALRfHL4iMVvfa80RrePa9sn4LrhUmYBo1ZB0l27sOpU1DyAbrygOpsDhGzVSnJSi1APA31V8C3irNp5OLAgCEDji56CYBoG3ABPfM1QUpiANrKkQKpWAWLZUEDAZP1r5tY+Ptfe75SxZG+hKwCgOAFde+criKQmXzgiufGZsaHEx8cXxfHkXckmAqO5CrO37jjoVWAYpFaC4p+8thhcXONI5Pea+fSMEZmtnzzyJC95cPKgwXhtUF3z+VPbBaQc2Fo/H4zcAwNIo3fCD/2jRZPP8HSuOQIQy0hydsxKxrtZrqgHPJ4STt2nVfQRwi49ewFJIs6CDd5HY71wUAltLmrjQ1p2IiKR+KN+lHrHYcpHNxfS9JwJnElz5JDX+/rJosadJLAiBb5/rUFOlRjFlkhBEyywH09wz8ya4M+p8JgEYNuJ/2gDBShdG8cg5vTAQgAZ0jIHvSzwzYEFNaibyNIJb6UFWuDQA1EcpG5kVRi/q2w7IXBRX+ngjdNbs0AJY32ASYAIAeZuwhLqhBNgs2gxjaQxnY5vxTukO7qWe8nTnr2tcHgKm9mI+xvlka4AGSeaNrT3ACIOzX6b+uDAA4Ihz6QpMDDBmKTdwXLfnqAPDEc+FcUevHDhbhWwJgh/6G9BRnl2QAUGPU4S/D2i0ygMghOFAtL2lDBErP8sWM2mU9x9AIrqqR1+xKdpEIuB4/YUYwrS49IAcLQNK661tXDxWkGypG/pWDXKsJYI96nXJkbFDJVUq4q20qVfk7aCYMNZt6G0uHd8LeN1YpRRdwURGA/czk07axP2BCLskArKMiJgcMrXY71Io2i5kMLZaavjOzFQTy2qevC/G/LjtKEJm2+NuNq62Bmfq6YEcd71pAl9MEN4zBA2JHr0/sGWQjeX0AYG1ltSVG87qDkA/zBIztTvrE8uyZX9QFkLD5AjcLAJFD0os+gDApHAQb9GOQEcpzwjdHE65g5ctd4ro20AFKK3Z9aOO6Se8F7LiCLdiVT49qhM+h8duVX6ElPztafzkhLbWTwmaw378yAJAqdKpdGr+3t91iFtP8aQIfpbTScPPTi14/BIiZBN9iEFyMgh6ek1U2mX/2yiho1BKG8pO/7o5Do0NLwh0hXEKJw2KPiHDdxh+6CAAmdg+wR5lKk48A+/+ITb8gAAB9VLXfjJbRgZ/KdRcv3Cp78WoPtwqA8W4+/XQAwN/IEnHxmtcuz6iTAH6EjsMiniGwK6LmHwwAdW2W9TBqQygx6pTUEldXlE2K26b2y7uLpv4nAiCf7+KbDIL3s0CKgOTzAcBwEl+sRwk1XlspM0Ia9av0gABOqAWkmGF7f+rpY+0KwT2ocPpLdOYJfDDSL1fPOKhmULzdZennAyCX1+PzrQLgAfpNMv38p5Kfz2r8LJfHKzs3f+DJtZVMuZJdNO7qban1/6kAoCDpC22OyoU8UV+6okRdGwB1hr++ZNMWm0/faSruPLnRGMgEQOt5OV3fIACmK2SW/Wr12tadgoujMnSeTAJAy1fIgmbzzwUAM9saKSCQyoVSQNW37SvXHPSToFxdo5/7+QBYZ7cMgDpdd3LZMujDAIjSVPipTuNaEK3j+XBKweHIYBMAr1gzbtP6c0dA2zX4UVpTpOqkmj5yruVCwV9kLOG1YRtMs88HwPxWY6D3ScBylX2+BliZ4Z3nXhsAkLXbViCC5EvX6mL6QAB4zh8LAIPZA21OEgrFFya7EQDtKzGOfUzlXccnBUxvkQGiWzWBCgCfnef60wGw2UR0y54YXdfub2qAJAPd6qc+XTemMAyF7T8cAPR9TbiwmgfKQOvKIwAXdl8yFcYL/PP1dnqzOWBxBvCpPn8ErNckgLakJF33urskvpZ029FpBT0DPFN37pfx8s7QKXKk2+j70v0MwQcKaR5c6SIggVW33ax6ZNsbJNvJDU8AUwS8bj8dAACFmZhD2A8aV+LmcN02Ii+0kh4Ibug7VZha7T8XAE0ApwYLiBONh70ss4Dq1RrioZZTHY0VP50Cot3s5eF2z/+hbslBVJRjFIjzy8bSseaYwojtUkq3WqghkPWTbZ9ldEMqJwKgY/zHn1uBfJNs27KsP3gAGE0bo+9vNy1fksWkgBOTQO2cDNy4ecIekQDoN+wH40zCKiCRzl+SXZcLYAVFL40bBoCUYrCGmRrVkezCANiwzJpKtxgSVw/dbrhOP5PD/lkA+H5HKtloeV2baH9ZMdAIxFXWdCI40TIqACAc/RQQGYYPodV6RvoaECZzkytnQtkyv2ETqCsEE5DJM3G1mKWXBsCaCTBE6jW4maHP/ga5Bufkrtewvk6pJtohGDwSLYVAaH2pAECxDJoRItOIUzc+Rn3zM0E7/LkjTAjcKeS8Bc+13eAodu1QkFXp8KYBUKs8veIdRXER86EuGVTkm2IIjGV8oSaM9op9av1WoL6lH/hxBAAqDcizPfSVva+VAfqIjDdHI9mM+SeERcRPK2SxfvJ1HogBW+LX602GWc/qygywil5uHACD3stms0ojsJ67NL8sACCLLbUGwLpR43vVTM2fBIDTEj7y4wwhr1QKCVbCrS8WACEKyaiWPuNQcULTSIYgA5HU7J+Og8gBxlMxmy+RWoiu3LvecgpQZAAOJlTgoonxe70sAOQRu5rHEnIxWn4D2/vZEeA45rD84KpB4JKcC6i5evi1AkDan0i5DIaPwxMaBQiooveFJtpPFQF13BozITzQdunV4/f4FtIg/2EH7AzYlwDYXLSXogKcL3dSVWyBvkFja3AyAzT2+m7BCcnAsF9DzYVWoN3/WiUAJD4CAMXAwQneYw0J3ZFkJQjtsn2xjf75DhFuXBDjK9cCcIJu+/wfapYEUVbyKIjSi2iCuSTr8JwAN4mjjAZeVutUAJhNCo5tuBB+/Pudhyckyb9gAEArb3aGTsFD/nhmANxTGvHNM7yhmXXi+DAD2Bdf1wfedAy4TwEy5yUkoShlFx0BuQxn8C9hSOLAuWV/izviiXvgyH0D9WQk+Bsfc8LDHpgyOEZf7PkTAEO3CSCIudCHH60uEboQY1pE5co/uwSwF2sQldOrMkAW0wPc+mrTnCBQv6aiyy85AuI5mjazdSYt+S61UhvBppOoYI1UWi66Et2PZ8XIEA9d7YOrdvtrBYCQaai54wd0IjZthGkemRQ3rfLRdb8v/VPGJ9G1KJxfEACGIZbLqPLCAIhltIinGyWg1K5ATLmn6HxGQJrn/4hQd6P2IRB/gOYII8CO1z7NG9hrKxz9+8+oBvaJP1urXSLmZAZY2lif0CgQ3PcRlXK/HMI2kPQIWXOZRNeeAF7t5gFgYcyARlk2mYJSvSQAkItZrDZoKYWmPlKnd2IWDEmv5cCSlGxftdqSirpjtdzD2zyQsBsS87VQevBNbZb7sI0C1kSQNPBwkgRBZQQFhX6bE7fVRNQHZwBWB8g/eiPx00P9zTTuqMogEOm1FXf8WcmDhcyp2oj5d91KtSPy1wgGEeyYIHgIjbWrKPzMofhTbCL5UphXUeDhMGB4r6jHeIcMdKxI+N0+XkVDeSO5RG+pM0DDzIImUgPPLzltE3FC51vmwKunm5cAqAZDE59HYwbUlwXAYj0hc8ggvRQGxJgYSRyVQC+PCPcyXWNkeDgVlMgE9z90ggEeH/CMAAjj5wGjivMVb1DUFZqGts2ukN/tGGMq/WOnW/y7P+L3UBPRZfQdYXdKXtAvpL8a2lLhHcFR49oV0bSCEf6hAyusW6IgyN6B/x6hE3BgxBNnvrRGjQYl3o9wBPj0rnVAPeCXxF70WPIJNdhtVvrlLIS2xEsns2x3yhbwFCMbj9/5FkD4jThh/yUIwVaDJJZdNglci1dmIFzlPAuUfPraiLNZH4pCUjtW/tIZgcSLDyzAxfSFv+l/uHvxd7fPE276ZkVPHdHDQQp1QOkD8kd7+sOoBFohBYb+ras6g78oy1x8hETLpzrl9W7bUpMcDhFm5I9KOojUAOYPFSILd/FRJdR/+v3iIwz1dfCVICbbdftwhqVc1wQC2+1K5lNGcw5L31a5q5RsiVLgE9mFAbBm8r6Jps+/IAFwCKDIgDHAnJbukgCQppnxERiVFj/orPQtBcBS5jNhVTr67eMA4PJhTj49//eSCgHxgRnlR79r/oSHQiySUHKRwimk+Cf+enp8MBpycESgaLcKmynzu+aPPkrbn+eOFxLlyfuvv//3T4+P/CJCKFiOyP4rOIKxczw4NYgDfck8v6Fo6Z+BhgqssP8MOZDd60UBAOYWIcl8MX76JQHQZiG0mk7XlwVAtl7AFofG1fVH5bCogV+zG93nZGasGAiAYz81+XRaA7Hn4E+9fb/wd+JBhL5uf7s7VAAc/T68RH7padhAHY7HZn4L0jr066V+C4XIlhwZWy2nY2PmYL66ft98XdTuvLCCPmjPkPaKX+WrKQr5WvybfvVZRGWsSAaH2qjY4HSMR2ZXkKotWyzNisottXAlARZCGbieXxgAm0mSbF/Dh19xqQ9gT4lbwUUBkMnHVj3AGWwQ+cF6jsRpJ0JYGr+BtnsYAAABJaFSqXGkrtardL1aLbAqenoc1h54+DYGxK5+/Bo7g/kWZnKOdKGUa4fuwwPTeqv6YIQXxgy1GWomRtvcUbHQZArRaloq6B7AnCBuo6ff42sFnOUdkzveJEz7gtsbLhLVh4emJJwULJKrfOzDUyJ3HxpXSdEaczLj9IzltALAO4c71mywWASIfRkOM2F2sJUsw0tY+zUR0H3Z4UOxTS46AjbTfI2ERtc+wxGGPgqKNOJ76EsxOEQC2h8cdgFtuyWFgLarppoIiBhNrdbMmLB2d+kNXUn88rw4pQXRSzfS19nmhkQi8ydPHiKkGN7k5VoM9ny75mTGWrQphig9WgX3Ike28xK1UKkgOzlZD4n7s4xns8XrY0828kDSi//n9cTn08eliRmER5L19ATtEW6VIrPPTAAwwypHMnBouGbutr1oDoQu3FYB8PprTgAzC8Kvar2JLwqAeDLfggZHoTE4Q3CBl0r18ipPZAXuP7jhIcyat98vlkWOY9zC0KHBrwbvYQRfSa+jgV5jHrJChDsYI61LGpWcfIgMBFbfst/gaUp/QcGT7UWMLMWFVUHLCpeLtlIESaVrg0CTDPWAdkM6OdvtZrWjPA3lOMyjbtIZNGhATAgACDUOOYfmIQwFqB4sgZiyhXwtpKBd6qpowxHrPsgbaDO5NAAkJvjc/TXP/6FeEV5R/kAXLaYwuIMPhujNGcWPTYtty5s3W0Sygu16R74Nvq99GmN1OjSaRVlWYmQxeXsKgwbHbdUnAOgcA8l9It8135gAYA3lokvRCBAFoi+3JQ0lnVDEl7eo706XBWNV3mKh7JyeCm9xSsqwge9R0wppN59eZ5rNjXnVHzkBlBaMubgJBp0ET0N+Qkn8eIcM9FC2U3QAUZ5t9Tn4kOXTqVrN8gKJkJ6yBTx13C7QdU+i51+UABgFIBmIU2R8EXcJLMB299LrtMoVtZH+UjGGP3ua0DxSWCExeAT+st4vH6OXtxn78jUK6uMn1V9N0mtfOt6McXjRXJl8C8O0LSxM8HnueHKzYmDD+xs+oBI55iCYAVkrlMzUEo66xevf7VCw4+w3Mu6U4BMARWbGq2FpCsNHjEWKHtOV9JEU3QgtBtj2wZyHw6pe68iUCIHfXUpIs8ewyjHxFR9rOX4+jEGTi7DgG37cGeLVtV8UANoJ41WGUeClAYCkulMuodls6uFg7s7GId1b0XYOa0fMounameK12wOx6NYoBeJsrXKBJN9BsYVEw5cYGYvw5Rb8QoK1/etjO+iIjeIZSF7H6BSNjA4PcnpjKPjSNO21eKHfX38mQCRiOnL2UrbUg10qwPFygiPfbjemQ3hVH6hkAIwTN1cOCRgBwJ18TDIOugD8ATuqRhBMSuPkZTiCQF4aAEwOqyLArlYXBQDqrCS87c1IwR9UgfUe4GCEiPNLSlMkBt9AA59BmvMbaPaOAgZO8VzmKBRvjHEDdOXQz9VUD38u20gLhKEyQMTzB//KlBE8nlyfvFAypH6FRB9KSNYEwGIiJIpfZ1LboMyXHDQMI30NicYnGyauRtNUNiJUh/KNwEGMJ8kBX2vZ+uA2ICUJ9qNwgGZTlFIMxsnSNIQmHdT6Kj1d44bMsLelglJSdogZ8PyF71lk6UyHWmgHpRaRHCUMFsEY7y7DA+XShktXT/X6rwqAh8oD1exsk11EUZgtdm+mynLKmwACIKySMbOMgcM6NdOAgIO9w7xfprTfb5JFZ73c7dZK8qrYHtm1HVw06Trj9bvrWDaQQQj5yjr8DBiGV5UExktg1Ol0tjINvTrGgabGR3t7x8YhRuId450EGLng33IAgXUZF0OIocbEtZYgj2z9OxiVI0KH1qvcSJcUZ5w1u90r48lyaXkbtUlyEY1gtF5fFgBsXlkE/roAwEPsFZOmy+aTsw01YPXMALCLAEjX0Ft5wWVEGsAC1Ty9jZj7cQBEeKTjjrWVANXh9Wqut+XW4JjXyEliukR1Twd+8PZRX3ZsOfFgPJdvZtjx8XzpCSnyHa2GDgc2nAgjlQfq+UE4LgmAtS7NEsbjJSeIFMcZFfZJHHSUzC/4Em3X62MuNo62syjazOBF9FzPKq2GFQC+IRtG20sCAPQ1hJBfVwIqAGooBfBKXRYAa/gAQXiGNbDFoqQIAFYaUjpMJurgXO1ThKd0W0cBMMbUHDlibMtfjwNgHwYkKyoQBcCQZl4BcNSAaZOIf6ycf7ab7QynC/xfnhgXsLthABAeqgdWvaGKfaYPxSRREyTSD1V3REWwyzQ1lOOYBJ5pHNGOGmjTwPyIAmAq+xZQsZECwD43ABzjiXlJsl3t4vX6lw0Bvo2DpV92UXMqZ+chJ2M5iseXonhoobiUbba7aDJlgqSlgOOIUT4YHCgL2RZt0nyqAEhZNDy+HwE9XcUpgKEYbQKTQqjELPgc+S8efgYN6QLHUM3Wa/gO82W2eHuU0VFTO6GjiR2FY0cLX4KDifCjGQKTaN52U6ODKatWzRM4PNqMk/X8yQBu6GgawfAINyXUntL09fGcAGi05VpsiwR9yRGQrZaT9ewXloDv4+DV5qJRcKI+vOs3zgiAQZ+pizgokpiLkxiZVFkC1VRcWf0j8R0FwNIEwBRrkkdP7sBe6GlVHOpyZOYxmaXoEs0mL125xf8YAI6zN5gHgqmp+3JMP/gou3E7MOL/B8eF7/W6Dkgk+D+MtAH+VUITBwoCbJrZkC+2Mi9xYT43jN1DhcLVl2zEfLZNFSMpVl8EwDkKIm2HAPCZdl8UAHNK3s3q6eGXBoBGAbv4QmkoYQH8pnNWADTbLgpgkWxnmGuu2T+PRSex5OfkH1QRNoOSZZrkCCmKcsqKX+2CtGjltwH7yli7LujZcLJ8GVJFGC1n60htQoY8ELIJFeKEoz3djp882d2ybvCtw4nOaMi+r+XU+2jU6HsQBX5D7mLaBYyn0F4ZKjHvZHzQqun54wlflUsl59Aih+EBPQqzF25EeIZJOoinAGX94UtyETAcJtGtGWEfi4VEl4jWxbECoO3zbp+BhWsSADAQIjRms+12K04p1oyPo5HcOawDQpHN+wFAaY1+IU3AEAcfiQX0iykR2oH1vrpv9WwKgF4Y0Eb8QCRvOn2dAn3xMIiiBM7LTDUAFwnAP5KPBKP1apxlGGjzMQAaePIpk+G0JkfjFeIX25lcRD3mmRL9lHuyayZAqX6I7Rq114XOs0Z5AMCB5WtIC++iAEhUAobtX/r8YYj0LhMLmcZ0P4+hrTVYeQBUqctrBABTfg5vI5c4T0wEcLJaB+Agm9EcSTVNo4lePN9zA9hX/QKZx+Pvh2ZdKFka5gC9LnsZKdUfzSJQZvQ0NJLuNPjLBan87elhJA3pNpvhQzHLUZ0DWQY4OMZWDDTMdVAHYlbEEIg8D18ikpU43oU1YyhFAHjqMaMkVcG4WstDhwihMDgnE1Zxix2p3rqkCMSm5eZ8kI8NRC75WPEUXZghUxqvfVYAsNB7YeCKAxkZDcdidXIUeS4vrH2ADVEAZIs5mXtCihiO2BlWHdcyYK8GFNuwLlUb5HbJouyiAXNYmgMcAjIp1RxsOQgAhhuMHhkZ0nbS/Vk1uRwdab42UX/YstKQtbSpMQqOH/Nf6GDsLkwTyVk10qaiinQQ+wbpvVP7z5cUCYxp00wBYArJMwKAHnVUFRfnkgBIV8+/tgQsOkGKZhMA3//20wCYYO7tnhcAoTAgbpcAKB7HUhaULOGIgB5nsr0H0zDtDSUXD1GZE2AyZ9RbCYcO7mTVwJFoGPmGg+QtUp8+WdEaKQDUpVsHjSRrIzI1RV2f8SbfbSU0DZrPXbdT1THvH84BkG1AKjF6U7/fqj1UKAFClZykCVezpHiLYzbb4zbcD7Ti6soOpKAoR+N5t+dTIfhOrmIUWB4AA+SCwgH98EUBkCx+4RrgoBPscrjSoWeas2alykEAArF2DNuo+VnnZADPpfZBIH89m8KMBPJBpS94SC8Q3MKW4ZBTe9AQd5kv8jwD8iGPyl63Yslji+UxK0O3p9+PNhnnepppoOgOKg/YmB66VZENAv+hZhL1KkeYnzqQd7zXc2vg/5gD1g8GQVRkY8bFr8XYryc3LjRCHwQRow940wCxC54ZBCMT60YHUKKe/waRZGSywUUzB9jERQCUj8QlJsEOAl/EXV4qBRHFOXNT2XWuNjfmhJ9aCkNdZMa6FlO0XEM8nm2E17Apnc6YA2AqiOjmbnJojZdFTFFfFQGeGCXNTvdHRJheTKYwjiPYrgylHv/z+09mRuAdbpZIJPZwj/I6Ao89KWEQaK3DAGBiaNaAxQiggIQ9mc+hKRT/SUutCsDiZliHJWr8PvLsELO9SaZLYE5huT4SwCb2ml1kWZZxqRTELmbPYAJgjTZo++HXX+iG7hiG5sT1tFzFOp5tFffEdOOMAOAcRypxNz2iRUdZxNv3zIqGHY7OiI9An5rG0zz3+1AD3Mf//gmeltxhDwIAu5jh44f40ceeWyi/fJ8EdkgUvOSYU1Zavafn/bj5pdgFsbWm5OfUpndra5NHjHIujA+hU0UAoG4X2mcGgOsTAHm5JmhMLcycIWcINPwNJ0ABDFpiYTCbQPo4IwBWRQA0LwmAeXroQEUdPRG30GNPavnU7QbrfXAVOO2R2veGhkEPD+7wALvNYS8U+A+Ghf7Ib7eOv053aDDeLc6RYxp3tQOEpOdq2KAxcfd989QbYl/D2DgAPNIVuLzP1qFjzn+BB/4bAL2zA6DtIRm4PMOvVX5SnF/AwZ8ffkcC4PBjcpIC2JhiY14+FFy8B4B1Tg3ghNJIOg4ACr1JLEAV7bzeM23fD69wP/0TqVTmXVoKh+rY36+RAXWDGgsOWSZAxwgIcD9B5/0PGicwSEX+jzz+QH7DUFDEGegaHoimEtDdfa2h9QssmWuAB0JhgqgLx+l2mx3ieRQAahSDsJxwVgRAiz1CuWDcgt3sNBG4iT1g7bc8f4ZBoLF49hCYy+0Ms8X6/ADwqw3JLv+gjKEGnR9QOcDqDl2RuTrmbfbfCUVVBoFBW/s3WjMN4cFmtGrfrr0lH7TUI7xWV6otvgBETfPHeM6qDNqOsTM44nnXNBwUHlFfnTWvICcigzhClwAXsZgAIuygkfWgMHxCGC0+5PYSAFNNNS0JAZUsg0wAhA7u6Muo1CYeNhCqLSsWU8/270kAshNmwomTMc1TeQbYKAPYZwVA294HwFF7iWNGalxz1GmrodRr6PK6v19wRht6/0ObMazB8LQZ9Nvf/4BnkDr8iWM/FyYLmg1U6frc7xc1Brgj4zd/uKDTdLBvGEQ66NstWYSaTUJHYORQUde3ALLboQAAUSpp7CORt2wzTQmAWr2cr/o9AMZROfGKgnya8vxfe7XflAGKFCBHkzMywDxXADTOC4B2YAJglyUHt246A/lrTHTmigDh/fS8hSHXX2qaLL2vA2A5TaPDMyisCfUK6yH2sWOBut0WV6x1KMTBR5JkDxlF0cL/APH55iTgnD4aXDIXqDJLZJ9kwkKB0zffkoYRw786skehvn8QdAUw4LPy5I57+HRBANCol9MCLgsATRpnwJ5+WwXwTTwawBVM8fysALDPKgKl/aoAwCn9COq2ABykPodJiuCaTSYlvv0NH2qJDUj/J25fyzVSXJIaO/gDAIFYzRnn8dYxp1sIjvbRnxXtM1Cs1g9fVeYTBB7nD7EAOqUpmyE4SoNiKogqREPMIpZ42gzsxloQsoc6LAKjyATA04PvnxcA7bOOgHlOAEwXLDx+WwVgUgBztlQ78HW5gKw5AujOz5gDFAHAqPmotoyWUEviSbTMZ8L+CHbR91vO92fWkma4nrmku8XQdlSpt48jxFbddqTR5wvxwVGBVa///c8ySCzK9KOEZTldT1/VFia9CmCAcCCBGLl4VwcDYBYDANf4R/BxwOaw+4+gcRu5JSgArPOKQBMA+RkBAFcDj7Dnxm8MAKWA9XYqDOp5AQDr4gxvNgXAQAFwRD7j26AxAiY7heuVauQKM7vrGqwmmpLGSxzNYKsJ7ce2a6ao4+nC9LOLv2w16Er0XutQmyaUoIDGuWT7lvli+ktPtGUX+PPD4WybCX1bPZ7T1oyAx1hrKYOYjKPjRElI5R9IpsVWaMTJkZaOMGEmAM7YBezbwODxjC4gziIkmFaT31gB7KuA8Yq3cl1+BDCJhZfRb7jlsu5t3VICYDw/HIAljIU0cVhrnbKI5UJbp/Xqq+oGJMza9uBh2YWEs3jk7wHA49QSwaQB+0h6XG7vZjJrfw+A7/7UP5AWLeFA+qQXu+AnmL/T99WtapPlU5tSkON/Sb0S0bOuE2wfDqVUEuaZ6yXbRs8v5YahooQDYQdNzGWSldUAOeOmzfp3VgDvKWDMym5buqxgSPX2jBlK85wAQFshYNUwzk8xD3i7FpEKAa+jg0BAUafzxyxjFFVtsZSk72jIRuMI5MeJj87NWi4JgHJ2sAmARsc6LwAAgsSz31oBPBTs27dkjqt1VhoAUPNa/tkBgBLNeJydCIBIQOndkmOgG7B0GenYrVWbf04cUEw2gKVMAwJRSgAyg2TMTqg3bDMTAP55AeB3LIMnKWXepSkA9eeH3x0A2Inu2J+u5ucEAFPYZuuM8ncfAGBCTwQAh4OWUDoGvKFRW3Dbf04yLsTfAQBDWAs61Z54CNsNdNTpidyVL8AoP9W6/cGZR8BZAZAANsGIY1j7zQFgaGLTabmWbRqpBsDw9QxImA3t3tfe9ZQUpYoB9IbIBAadQyVOJfAHNQMdIcPEE69o+QPuK58ytTjxoDJ49cvnVrffv20AQE/43RVAAQwhBZyhHA/pBkM9AuAMfTxbpwS9zy470VyYzcciWxVJoFeMhK51/r3B82cyDGcBQSKG/yBZAf+tIRyfOAJQ2CUAXKd/ZhHo1M6xDkmQYNMa8OG3X/ITXZ0hFRChDjEc+J0zAqBmU2P3oMSdmi8tFmsgfhNghgBtGAu2YXdZf0453mnhGMjkAp7xDnEu4EeCMKXzUwEA4OR5aJ/VBThwJFrP4+iMDJBjxvnwBwIAJykGVckZ0uWQw0fOuQHgKgAWeXZq8r3WKQseAaQlSWCIc0Dnj50A7AexQTbYP/hy2llumMxGJxRTGXATAD3kDcvtg2wJEbrPZ7BDJ9F4+gcqgG8D4eiMMyp57aG7cVYAWLYh4p8KAJznFgv11JEG4EBNhAULw9ofC4CRZ5q/DDkf8jsoVG0uTwXAmgB46TXO0ElQAAwcgSNLB0GzHQuG9p94/kKGMBA+IwAgxICgNCosZbxo9BsIgPxkAMQwLLQZhHQuvbI4MThd/w8FAPAurX7Aey4mWo6hV8TccnpKMxmCAAHgO6U6gQw1CQCqoaTcMmaTjn8DFPhECmj3XrdKAT+bBjItiiGGwOsoB8O9Z4CTARBPI91lFsQ6bMkCcyqB516toNvtZ/j7gaBdqM/bjc84Qb3P/BoH0sVG6Navt+1Qvf8rPDb2VRBZJFdFrX+CzaUASKaXBEBd1LCPA0A3PCtkZFe/Bwp8qgoALc/Rt8rQ2zoha5uh9AAcftgdlLODGw+OKJGkjfzUXcRbHY4V9srpmmUb1losBzgHXDF/NI1HCQ5Np9AYimp7w6y/ca2zpG3+W11SBGoa0zerj0pJRfOHrv0gxQBoX4CTqQDmYrRTkp2i80U5HEEoCm55DYBYsePqTsw+zgD5OiPjQGhO4LNGz2H94U9dYPhlcQegenoyAObTBYDO7pCCvfSW1zzJJMfRqQD44EXgGywVAo6AGfSEDWGFjKWvJe8hqPrW1QHAf1sRAqQiZRnHCMY1my3XgM2kVknDOuYomlGblp7VKSRRchYUhdIugPkyxBCv9fS2OBUAQOGX21kM8n3yS3SBzx8GAOBjFg3/Kj5xXIFZxy5sCNGhPAAkJA7iVAGwuUSLFEM6yD81pyM9Z6MR5Rh8Zr/um+X+tZMi0QyFLkD3o2lr7StQOvhPgs0xuG+kARjEx+cEQJSdHQDaBoIJZuW+OXFTFwvq4HwhmMwv1gMorQNbRsvK6MHuPr4JwIcBw9bcfnkAoEgupej8sgAAM5btjD4Del7AQhnMO44/eL9859pBgVaKDS2IQX32LWH/iCt2UKyRtfdd8iMb5s5Zsnmsg1kGJSJKV84ghrh2ny57e8I5dDIVZkan4OQlqD38yctoILIV3JxkMqdoPpKmwjP0AQiA0RUBIP7XamVqAb6Ho42+cL2+AfC1W0hPXhkAgL3AGHmuiMCSiGg2QIMiJi02CfJUPPgoKzq1MxQTVAOYACgXTOWoce0BDKlTiYUAQKYFARnubK39RwOgzSGQxIKmnqAJUrWJdFsZ1csDoBbWRdUFB35RACSiRQHBUC3waKTbIVYJAQJMvODxXhkASgCuLM44RoQxgHMs0A90oB2Yj5QkHOdIRtHqnuPtk2/QiZCi7BmpBxs65BInqxP9lVDS2WQ+y8fP7p9NAIWG+GKxQ0b3RACAHJswAh/VygMAnBe7IDEPLwoAxKSkwYJmXGzEmvqy7airAPRUDA4G/tU1QKOGQJ1QgmFdAMCu0Sl/U+k/Yy2ZzhbyaOSbT+dnBoC882pnSOa2wjbLtvUJ07BlsjWM0+QlfPjjVx2mGDBICNIf/9hZNJ1pGNzqlMNhSbUcKat0eVEAiNY50RqW9hACJxLfNXNiGylnt9UffGZQJCChj9EItd9DIRO2A7HGTG+JvuRCL74yQHKOo/c6Qu3iuVZqGFFDH6SNDiJ68dkpQqAZPZNP6rU/HgBaClENI514YnjL24JERP+sAPD3ARBfIkYqULzAYmQBbnPhANBDNUhGjZJvLG+8T5vZ01Wq6AsbrhEIe9MPumDin4ogPc3jYth5XqLCyyVjb9Mp3V6ikh9Cv9rNTjXDMIFQnlqOnx/aD18gBVC37TArSU51LDHKCk+W65xxBPjiw10aADmTIbS4zYtJNKSzRAXhI9JCI6nDnfDyPCsALBFK5GMnGjjy3Rla2VO+2QrN9Gnx4GM2olH5zD7PI6GodwRA6UDMaw4CFi2Z3Lo/vqnr5XSBkGqvVvsCAfCgofX2m4/IDy4n6PDGoLmfH0TbKg2A4FsAXCJEpvEwWEwRipL5bAFsULAxOYG0WqjC+lJ8vejRm1O6DuCQ/UW7uzcoGe/AqWTzHQWAGNl0N3JFVxOo8WRpAGSoRZ8ZAJ0OGmFPbwz8Pube5uwekLn+oyOgI9UYDgGmgeatzRBcAxZz6Bq23NHXvYied0YGkFWKfursIluiVCxleuZcQk/QSKQvlCz3XH+EfDvSbZdz9xl2LRr8wANqioXcf2hJPxhZcVJLaoBqSfHQ81QW2mrT46LVKQ+AaCpNjZeHoFl6Etp9r/e8xDhwuzkcqQGQ5pIqIWjM+fjZaz98jUvjoF2GiHjGtV5vDutBVMJwmpqikOe55QibQV8rZr1gl0TAIYQ8BjRitnKUBbt9DNAbymggbJyhztFQACASUwVw2tsrAXLuS+RnnefxtVaesvTDCTCZvNTKeQFh3Uebeoc5wWJx2E9l+wBIwUxNoj89AjqcCNuyOl3o7WCTt9kc4nkIAGaBG6PoXpp5gUEoAyyuDgDmAWslIjTfIiM2yAzCBAE2H2JylrNTIBq5mFxbSAAYZeAd47aluaj2EXxJ0+sDQDzOF7e8HQ4bo5b0gSDExIcUuXRfcuLbNUMj/+HLBIDpBBLNp7WmlwNDdkhdyfEOfsMr4ZwAqDztA2B+bQBAI1aHTKPG3jCWTNgKdX8hCNkRNEt7cDZISA4OjG8ElQSgLMQ3kJydy54kzter6wNgKkDzy/CM1UQQSimaXuNoyhxFhUz5hhscR1+jA3i/+hLl0l1Xc8Tny48MTRcLyblWStMvBZusctj3ZtclgLkkZqd67zUWSlUM8MS2xuRjSF4/w7QPoQcIhqORfIDGIM/4eThTtghVTShtsgud3I4DwBwBvXKhSHbPYAHwXF0dKwx8D4BN9DKs1b5QAEg4aMybvtWCanb4lmT6xDPc459afvnNJwAQIt2cRASV74VgrMvTIltxiORbSHpGx/vRrYQdM8k/YwHQZpWsPYLOAHDZGa/9ertdzCN2P5uL3FJ+CAC0D9ne1svnUgEnQCzK35HKUFKEAD/kOv3lkrDXHAJMA7crox12FADcNSCzrIRL3z7EPhUA66vvsgBZKtNRpkK7eRKxrpOAWA/lH/J6XYuB0iPArhsGoLa/8hCVSYT4t8omOl8us3E6DAB0042tb63cQlcD8ew/AUD9F8uHMUbS9pdLwl4FEKQQLIBa6dHckvdnEQFd7Ielfolu7WlMH7GYX1ltF5gxSKRkgolpBOkDsZ1pSvChLS5w2c03UtGW/ElQAnBaZvUjvK8YHwTA9BMBEC02CoB2aQDYsotBlH91RJMmAGg/qQrkDBd+rQPAYENgdS73AZAdTcCWaHBK1N8Ny02j8A2mj5/F13ZbOwlXKA6W48L5U8ZzIEWg9qLkT3d3TgDgXkjLALBA4kNdIyUovdfJQnpVydVHwG6ziPA4bJUGgOSr4XsZ6crDI2C6YNtBeTP+LYKQV6CDEGiHuAU87KBQ2iBestL+EiPIsiqwaSkAZtv14toAMNDcfKaFgDn5m1L8ka6TOPwNqbw1zvCvRfBFbmUVhEGa8gV0i46Q2X92bWoiAJbLDY0SANlSD+UGQwBuQRodbZlpjRlyxpmcte2v9/z3veAUd5T4EBuymRmLXipgYt/eD1rr9VNHgAJgvb3InNSgEb+1DRlzKHI/L78xjJc6O0CxNmgEfMPCcnggf07mRJYUP5AXFvm7E7aoBgQA3cn54Rv4MZ9fMLFUAOSLiABwRyfwcLJNs7k1qoQRX1C6OSiGcCxb55pyj7/UBOC/+LAoWW62h48HAjMjFLQ9nru0Yg7gKvwwPrwHdRs2TDJLz3GnVYfMVAa4ARVGauoziqR0u9if/ACFA5SfJPvLI7X3iMNy91IiwDZboAZbwH4oKIjMvI38sLGJxm44V8dLi7FgIMy3ZT9YXrVyBEAfQirw+QQkSAJ30jwchU0xTROpsB6OATLBobNos/tKI8D/8AQQSCTS5/+h9ulFiRkHV6u8kzJaPMG3p5BI4l16ThHIi8gC2HTmG83nQKaC0dmNzcmvV/8zjID/zof9oOUWS6GVJOD4zlt0MtMo460EnZWeEQCE6TSWf/CpAGhbVXkNoxKOK5V2GvnxEaClxzr6gzyAc8hikFniaPlfbDC3QGgYD0ckzHjdEwEQAIQDX3xGALB1IAvw0sO6nGMdhSoTqATz8odGtS+84fNvtCQkFobDXlERyskgyfW92USJonKGmhfCmpI+l63MqbNngJqZ3x4yBRyb+RMpYH4kB7WLN9GXmwD8x198vV1+GAAZZaDl4aUgPa1TihtsluMoXZwFs9XgPzdzP3HkhT0VEsRIhlkAeG7KA0aPpIqCHJKzRiB+x2Qo1jdequvgc5TWAiof9wEQ2CcgiLBNUJrsah82mcw28sM5DgAgBZPfowj+CXCIcez9+CaQAjB5R1Kl7ZwQyKOT2KETe84kENzgeisYgPFk28wNCMS1zM7HCAjfVgmgyfOXKujQ83p7ZNg6NiNnqIHbbSmEbZ1N4Q7NFQCW/fEpI6sZwMfga/T8ZyT8I73EOTeGAqBbq33hAKgJIUgF+3EWJAUMPHb+GCOecAzB6EUBMCsPgA012IzRiDKw6foEBaRml6QjzwoZ8FvWAKIGsauSMGwHmIAU41/lOLoQEG16ThGYguJljxCP8VA8EQDAAPyOpKESU1iKZXjUB4KtjF7Dh6/8/GUqRQI7MS3LsH6pdZzBwGt+XAjbKiIEHzkjAPAU2yj7a95vjJ815kMr1sh4GsnIWz5/lOfqRoy2Ghi1+la7mA3sRFRl/FxeAxAAHFQRL8HwRAaAQNsfoDX7vJziMLcR+uxIbpqoiMdP1td+/vulQHxiSgM30mIe2Kn6J9i49pN8KVmblO7c8m2uEpCBn5n2M+6tVmX5i1ZwQQ3sN2579fdEI4FEpTGJj6xQonI5X0sV8swAED/Y/lgiTZLWgwHuzAvjS5zOjwMA4nH0tQuAb0SB1+WJsg1UtIQ4qyc2omIGmgCYlAdAokVtNBYKHLceo/YvzdhuAf3q9/v9254AyISG+ydPG4OUAbyTYlNANUBnmJ0RAPDIM9Qy+h8HAC0AFtnDFxAMuv5TV4Jr+BuefyEk/GFGRPolMdCwwQnFbMd5MErRBEApIigpdj0AP2sUTnLr7WuA15dpi7kqN04A7UJGVkxB7QiYK2IO6BjrUACjq/isAKCMPxUADJ84vyDcT1ifCv0jI5CDvWq+/mIYkJ+ARCkEIxrfbD4/4ozvUmOc5nVH79wI8DkV64MAmOYmADAFy/47UNqjDHaGAoKurzxFrUIJVm5fQPrkIWCdo/9wjBH8CY2YnqLG48HFnCFxW98J1cPaQOYFjrunCgINz/PvmeCHjw6TJ8mYHAIIOAwA+5sqddPygaLSBkdjJLAErZqK8vLdoG/GIvHvCAAjHpRBF6M+Xq2O7L8WMAS6Xd9lJNiQ5HazcojRQVD8eQysPzF8G9CFBt5piBf8D7xnRmAJhQ00o1j1IdRqyeqjUXfcQjVaA99zsJ/ccTj48mccoPi714HwrROac+YLNs1f+g7gxXGpY6BRx+VXhuJKA+NktjbkhChWF5dKNw4A+SbXNJy0PgMVDJ7gCBrFgKlIV7hPdCQ6ACV8tdzzDZQBYrnnUlXH86+DAj8jAgC0LDeshSazQ40TaSUCDnwMA89tGlFnz6kfBQDW8WNaO9W/1LyLQg+ISsjAvlmERvFc09GxKfuxd2pbZ4ivn+7tuVrYSfoKAC2KTgfAzzOJ/501ppG0qhNtKjKc5YWTNmBixpuoyEDo4znaB8tne1+vWFDZ/BAoqEDUhyuPqb7gNPodrrA37AUp5paL7WIyOSpj2dWsx2/P9RF+m5TpA1T4jwRkbbQRx9OZDkyhurVrIYgmQpmuNnEhDUbPb+w724B82sbazbavLesDzgvMwEEKGFFx6weN+AsuIAdKA8WIMNd4KBIqaTXWkDjWWcYqRxlgehwAxdpJ393R+KIn7tkhzzrP1uASp2zH/qbnr0KQw3y3RRs1OQ6ANSU+h+BIRguU63bXs/zDdxLDbIXMWjI4UtwRsDvXqs+wP7N0WZT9Kr/E2fSLjH9dAOAx15cBUbWv6XHhJmBdm1CqVabEBjuylN1pIi/ilZLgNzDxtwB4OqApGUN7W1bFciRxJTeeJAcS7LkANkhLrP6y589iUBJyW4NhPDAATMQUwzsNlz1EHCBcd91GcKgSVsMzUNt94btX5u4Z+bVUjA/gvgXfywsZyYbfHv+1Ez9c4v1ujwhEQYCLeqCo7a65anKPw1Rk3xQgdSrfgCSZaVahAKCtzxUASfz2dICMUgBgWqCLn4m0KaOJQ5mpNN1F2W+0BLzdJeOHJR//oJ9LlwDrZuBDEfj0QV35Uns/LNdrQYtVABVArgCIDNlztdpNQEjPFssC3tsd+XJqI/sHQU1+D1c3dl2EBMjbdBJyjGF+CJX8akGp0WjQloYMfP2iGshmwH+y7ZaNTpTmCFxyrGWMjH4MAJ4/jQWwA/ypX5ZxGk1mh3iaSSIN8j8jBvzZgZAigGn5IV5vir/ZdgatHW90ObT/oPWNXQjLQOrGGHjvRKAQLVsjA+81q74uR6VB7ZrhvNFqtq1r135IP4XdJ5YIQ6Z7Ev0lCdjXjg/crjmTsLwZhEU1sKQizAyUmP+PnkS2RvsMN5GxHJQOeGi0PsRypY878RsiuKloxIfyN9gz8/wf/r4AqCkCGJXnB6OMHSvc7QwH1cdAHj6sBY6gQT5w6Aklf5xL94f0txG8Fyb8uBj3tgTQsaxCvsnIf5AA/GtFwALL4/kvl3Ik5TQILBMAV2oJNGH9m1ExE92O1zKzgbedtOPldTNXa6MAyOWeMDwMAMKQ3TXKU65w9QbUfIgEBRiy0/NvP/x9V63SJacd1ACAxncJ65MJkD34mjrIqQNbh97BPQJAPGNc51VFmW3/rhj40Sb7cu8U1depDfoUbcbc6eoAGI30/OdY0Dz3cCIbIAV5fQDQULY1hZaDPbMJGkOzKRClcCpdS0zeOf+3mxRZn4MAqCgPIUY46kJBWE5JEGvpjR4EwHL5tz7/IgIOh8KxYNURGX0JRhx4WMdry2n3PwGwi2d7nmec6ORX2S+RLi3iBobr7eGo4tj7CYp1pVZ0X+9civ2tjMiGuP81nOuPgLYBHrdartPsjwb0dNhImU0BFSE5LF0yBcQ1JouAxfT8QwCiWQGBOGSvRLqfbY5QQPMcBMDf+vz3vjKRUXjNDCZiFqufi9aSDHEH2K0oAOzvcixwg00GEBsb5dV5Urz8rHhCyw9qjmc8gMmzcoqSc+fA2AReNLWxivkr7AtZvFJjJsJq94b1wARA375STcQyWAQUicIGTkKO/Kx9EwNvOwnXpFkqGGGamgB4711kP8soJARj8sYEFPGv6SQ2+Ln981/8nef/9xwg88t4lsMP0xOlFFJlD4VTI2HPYfYhGbeOhH4xbR31RYpG/XAqek8B7ubkByYFnLdSUZXG5EyFQ7O5F3K8dBDUpuSX6Gvg4soHxlfPJdmMFQEO4mItQF+ij4AJvngmxGQTG0oTAI6ae4H8sC0vUISRWgFIprNIXXDfNbtfcdC6IqKoAIxmc+kNx1MefgyZjgaAyensL37/9z7TL28MhNkLYKb3rR6kPZL3G6K7FURYgFuJktsIgro6Ycal5MLdHtzNgOyWSz23BVwA0znIHi872bxo5L7OFI8hTDCnAmYRTAkelo3gBl5EdR++YzEb4GBby26b+sdX6ddUAChRECWIzs8X3/vlBFF8AgCz1L/9+Rc54I08a1COh6TxsZYCDaV2pXFtcWmjJYsgiE1i1N6Gg5B5v+fcFtxHIYkBdVfY++WuCABGNuMXFCzCfgWFtoHV0KDSu4EfYYsxx3cwcQJLkjnY66MfFjQFVEhBgVne0EwAD7BfUzFqN5vl+K9//soBXc0DxKpMD1m885UiILRZpoXFac4kTccyGwQj+dkjOfrMCVs3xfY19coF5vmveP7zIgBwp30TZWdkddSSCfvR9m4QeXswMXoP+9nAZoaW5WPLLiTNaTtHlaDTQ2cvOzQaniTEAza50T/w/E0vQATgpXXQ3WQMyFPlAD9ohm2peVLfNzjhARMVhO5Wv0FANLl5/k3BfTUhr8JQz3+tUWMuui1AjWQK464bdJoBuUj93KB5iwBAZxQiVMfpIpe+5xRQbwgYO6AOgCJFyA2NKMrsWAqCbnkz+yee/z4HpMdU54UZeWggFDq03x4RwC0PWCKq7G+1tBpRt0chdVt8N941uMAr/+9YTsVZbDIAqZnmVMbkgaYB3kADh87nA6CmspBZH7MhaRbWukZ06qmJJ1jfFBujgaf3f72Zz46MpqdQ5Ccv3l8DADhjJoiw1eZQPzRVjFMRY78gfX/Ju/Own1T213XDhLwLhL1r3/QI8EeBZzy+2boYF8JYym/a37FtZipsPo1n7AZ86wYHjt0WQs2AiQfkHimNPz9acpyBCEZ+k+nQWLKTh/PfJMsgV7x0/4n3v1ARM5uhAzfIxUZSfuqJHh1WqUwEuCGALIca9/KvXbkziCnRFrzrpgHgknLfCnt38/y1dKboZu2OiMXzo/n2nvn+1m38hfdg4lAU01FIVdupaI5toCjdwnB8vT1ym4uEHuT9/1eeP1ejxQ96oB2WaOZNY2CGwkM7qDoSktRSvCpgP0Ruc9v6ELNvGwBU5Lxy48iISxuKcVI4PWXQbuQ58MiCgSZB+PIb4Iq/gYnbRrya/Wcd6odvi8Pgqzvgw/DqMyE4DABsEcc8/9rDP3QZSenoUO1ivYJVozUPGv/1oKqXjnqpCf8KqABAPepklBps+6bOwMxlGLlIxQTRvnd4ucTNNKRM16uxcSKsBOAFMZ24RQD092BiIMsKbTmeDxgDeNWgP9T8l+cfCQR3SATfjVEB/Zfef10SgKPtyt4DgNefKlBJQKyePveGZSB/jbhjSr/VJmWAqsBrdz0160dQJwWFVEymsy1AM7m8CX4fvYcAGmcsoBeKABZDgWOgJtZnWeXMAegDq5aF9VRLWsi+39IKkBloKNuhhbZFU92NhXAwuVjP4H+fuv/W+29YgzV+3rEEJCax1G4N0k8/uU7ebgihh9eOpSz8Dp2bOAh+w/leCdLa+3zwtwb1VyMchMbqByVL6SzB6DXXPg1g/0EA4FgoV+oRslIyG2HATyHKx+l/ilamjwHmoMAdo4XXRoy2Y2rRaMbkmzM/iTX+AlCY7oBFiwH+rz1/ropev0jgzghR90xASbBeM3KAPL8QY2EcbEuosdViLfT57AvkwDj98U8j9jNNSf28jvMSDcrtVjTjYWjVVMDTCTgtpnX9G3SEiui6do5okAehkSJdbQSALTDPKBDx/zO0Bv42/N/5SNF2sRiQjFeReNNUSSBhKPg0DMxEkKlQ2NZp+ek7Lm/HLhHQ0NyNFxnEBYu5tNx9YizgaS8cBXKdUh5wbvFxmsbGUuS/UPhBOY4vzWjM8MAM9zuDPhCvdy//6vMnAmpQX+XwlU7N859ICi+VA5JW8n3dobaWfeJI3WDkQwGGQDXYcydA7UdvHKv5ciGHKSZENCcPMI5Uv4WN4BYB0DAQJlUVzUBCtJKa4Qak78+fGjRCgCie/MPPn0LA0rCX03fGhlyl+GShCSGHwk5JwJMzG+9dv+LfRtiHqa6tvsITb4Od7KI8AJJkAZJTvLPHB0s8cyMv+PlWxCpoxQK2dJT+cdlayHcwNQeAXLHBfqSYAPT+4eevxQDNAIUADi/pKpqq+NUULqEnlBF4i7kvRUC7Xi7qXH7HaSxADOLCGQih95YY1+lS7SHURljbr6eJ2gGto3hx7RtMox27ovGizMyM5XC2kO/Yqnj+mWCwi3Qua52H2sO/fGFzqFJwixrkaqfKhyCYiw0P+s14vnFcywT4FuRu3rWqSi/j8Y08B/T8c/ydqEvwZY4M/8yVZkcNB4HPAxG6gD+DkbEcRn54lcl6YL1//4kA1MY2wKWt9r/9/M1IiFJwOTPMv52hfqEGAPoP5znZ/qn6QqPVukENMGhK79MIPo9XZt9zjpIHGO5cCh3b7a4IgcDxPh+MD0ZhqPg0O6JrvIMrAERQ53+mQzDjFXj5+voft6GNMY19G2P2JYE1UWjzGaMBmuDZQrvgR6YBnc4NXjmXUOqJrCU9MaMnM1+X2z3QmIPL4xjYou1sWKgcTGHtBm2pN9SnGSNuI/if9AWZQCr7s/2F8Kzp3//D8+cYEAYeKbxCfpvGZ65jYLOQgAAWLzoI3M+fut47V4+dP5wspAQZ9mw25QqkYLOZyexkdLPhnxQCva7/+YTkDs2ngei3Fk8Ajy1zIMXyoYlW6etz+E+Xf8cRoKngUmZ/c1DALOVZDmfS/NhxKhS1QMvEQK3hF5PcYpb7/T2sfwQG9d8NXxuq/i2DyIVZuN6bC8MvK9fzg5bCRzItCol5tS2wqY98nNBunKU++oE+gW3UhgUMBBiPuKCE5UB9yIYMLQgpydP9W7Xaw//NVamBg1vmM4EfJfOIH5aENCNh4eJ3nX+muc1mGxEGRzbAHY2Hig2dIGR9dWhts23XuLgpWRDGyVonNSqMb3qFpCdQ3LUmv5JaRm2/XH7Q+PSk5jmJ28fHiQtuAn60zG8YUvcH5jtaVUEZ9e192Uvqs9iimYvyxOdlni3cV63NfsN3Wfvq8eMYYCZgRtt4JncFPKABf65e/+nu/+N+EAAoYhCylqYJXGfIQOzdxoSKjwsesGhz7NHFAZXYu1VwN7UskqS7rWEt5zO3WMAhqB38XWpRbSPXwMuPogRXfq3/yPtoCLdIE5JDV18eRFntAUaa2MnKNk1xe9GlqdvFyx8y6g3turUXlWpUyP0mF0VpofsBYzg1AcBQVFVwDC/Bf6g9/H9dtQb9IGoQxiFOLCBVae8qwJk2ooUGECSLQDu0QqSNG95sinZhW0Eh58Bb55ohMv8OwJCrW5Cydt9Av5+/wAuk473/hDjAGBNrTqzCvuMVl1Y+hcLEu5wc6DNSxh4KiJGCiN4GgTAtsEhzUQanjCcQ0v+/Sv/fuwEUcUh/KtATWoDZN2CsPECzdG/72KuRTRFRD20gA+R6c9M7nhHtFGzP7jc4KTqFxkJtD8JnyRoZdX9zo7NPRwBMBSKy+Dx7qTAPV1lOoeI1H9jm45gQEBI0CDVA6pp3n3oXcoycY4vPgSveOhX7eScKBLZmz8OH/8PHb9CiLY3EqYd4+bUj2n3PupOibjMxADdw2HoAR9VljzKQhgNJ1qhqyBqci4FPYFVa3d67yS88nFQiwrEB/d4kANgf770ICAJA60N0rizz+IViCCRVZ3QeQokVVwlvWpD900cuJCmCW/62ZLxiD54ZRaHd63P9//T5CyOgsaDsFCeGDfadOiT7r3RVaMMsXwUVLm563+B1dSLICKLVbultxBNM1Atut3n3l9o362Ch7YtvlAFMiCL6w+xqJxvKF4UlnrS9oaBsvj5MQEnQbrstkr75MIXp7G5euDxRhmaF60OqFehOADR8EXbjl39z938BfdQMxjeyZt4eUIeY21Ik0SPFEk7lFhavHre8p5tuLp46d1r3mkcvf7elWqtYys1GqOsb6PfzAZDLk3xTqHbB2dvtJFH7LQ4QLNPVKz7PcxGIakBJ8ZJ9RiguKWoR8/x3lKZGASWOQaL/n1X/HwiKkQTUrCOuFx+KgW8yIxEliSAKhGksWeBXJYNvl/6NFMtFo6b5esS0dyJi5TrXP+yf/y0CQMnISNZM5Uso1Rf9CuDNN/OZXg8+j66lrLT5HPKb49MgjaV4NBY3BSAyzrQJg4/28FB7+P++OAa6z3CCZTl6oLiMfbAZxkylESO65DQuXEHNTacgk6ureSBGRESdnsQkjGmwfLY3MnIxb12SzD8dAFnhCqKvbfTKChQh6l3bjfTiJ5xTvPE7E7FkLJ5zLilrI3lYrHtUjhYBIOU/zgM+7etz8ND+f3/+5hh40FxwHB3ZDCRyR0AtCNnoAj3C88ylFyP7VJV4xTMgHlba35inr27CDFoijdrib6DfGzSCSRFHWluZbyQXd/MrhlY2jQuH8UiH/Tzaa1kTC1ujFZaYFdP8ewDQAUJHfaz9n6f/gyQwLPgRBxq7cSKdWAZn5HSZp6RCjRi1UCM9xyhdG7uNXEMWrJPivNBjWm8k0MYgj7mSbngURbcIAGOKLlf0qSAsWl9vJQGrsEyNqyy5gF8gJWRm1scRIUGEXGsemb0hGBsXHYACICa2dfrf3/6DhtDINZhbxx0jgSKUwZ1Vgk3YmxbIqah4F/d12UYLVV353kJO+Apyb57lWTFxueEVS/V3rYGlNP8AFG+MikdR2usXzIfJ83w/dlSSQt/f+E1vmHivzN47jlbZIkMlS6Pf+/M/ngtqR2zAYZESZREJm/xqF+EvcUnoF6QHS6hi6ofmL9OEmMV/eD/9/5MEAMpS3qW884AjEYXlSCV5Zuvs7w0AytYC/6xalen2Do+LJdi33v31/2hDaAm4vd7S8CWbQiiYg3y9Wv+1zz/XlmteSB6b1Z96ifE9+/+kHRBzcwNabBFr4sJgQOdr/tcGgBlloh2+m9OUajE9IfsP79n/J+3AgxDToLEQjJVvVprmi7/2+Wt8gLVwopkglDjNNVEguL/+P/egJwRkwMIdg7ypG3jCg+7vKAKxlJtmev6rLQebyf731798Mqi5EJxZAYf/7gCQCIG6xoWGmBIiuz/+80oBEwJawC2yeZL8zW1gZLCIzI5f1frds/+Z54D1IAzdkgDYpNH8L752eEtvJ0b3zjUlzv06lz/0IPmEHf7J0btZ/Hfb+K9e/L9/RBHgV5uptn7hw33uf2EWqDxIQQH5HqCU0nQ2Trpm6cJY5csVBmbYo1kfLM+toJ7yNTV7bJ396H3U7tn/ip6wJzRtjnCClm5aAmmjgooCbXX8tQKg2PNp3bfQsaVwWGCOsVHy9+5v//VZwBwEO5ZwU737TAVEKlRb/cXGQ+tiGalFoVkEkwcAkO3P/nvp/5laQNzepVnCMh6W+05hKLnKv9jUf8MGOFvI1lSCPyw0xkx972//LSZDYKulIb0VZ0iiXqncB7Kv1vHT6gFcwuUuEgspj/X2d+9zn9vUAm1pKuxYEej+RsmtYD43LQIVApF8Qpn9iuwBy/n+9t/uIHiAX4OrNqVAZDBZ0RcbD5DwpzNhfTX1icRre7i//TeOAdE95aMo/Q4Q41/rDBC5Dd4/UFSYftr43Z/+LzgJuob0ZyhDXw0mAmtEYgea+T2j83N//L+oK9RJ8DqW4OiXw/6g+bkcm7ZPqqj3x/VrDgLSgGsU35aS1Tmxhd9Pi2/fJxbfMP9x7puLzbyT3cDTUC//vfL7xW2hMeV8xYpcXJFYNBtDI6AJA3+dpwWHYyoy10KsrE9CSmT8vDBkAzUg81hEH8k7FcSEAo2+S5b7uu/+8v+egtAqeNfLzZZHPM+Fwc4MjFAzgqWmBXFuODkMaJP8eii4yGV8fciGhtZnGEpG29cQfxKzqUDgTAe/lr33k/93pQHdaBMD6IDs0u3GkLSEJTeMMURBoBKIqmNe2qvf/cXinVuUb8X8kMRUQTzKDFENcQsZzUjS6EFCuPcn8ztjgHKg1n0sxECg5YG9goglmZEZTK3FJjOMMgQC8s0mv7q1W0m3SM8cbP8iL9zgswVMcTb9O62nePrD7r3l/1MOBPr7o6HiC0AkAg7bmI1O/n0Cn0uU/tqWcS0hVyTMSPak/UJrgGcOZV2A5cgk/kfr4Z76/3Rr+ODKo9mIcezWeyOQ1DQJefKZsbF55DElwCZLVVYaUmg83xb9nkSs2qr57w//T58FxRMYGn0YtALIzejxCFGeFyP6yZUBwA4azum6ECpJDCUYJfEVIgC8+WHx6t9bvq8SBY0iExidGBWCGVbtW2lFpFrTXhcB5HvKvFSeYmJ9w+rRm49ikb4nr/793f9yZSFXtygKXsda0NIeoPq7yS5GEhZ2QvsTRPpAC978F+Rg7Pub/7X7w7oeUGufCl6NVg+TnOJMz8+QjPzO8MbfljGTXvuxBGDQJ3KLgu/+5n/xIGgXqcCqDU0yeDGVgYjnu6IczKITl5ESp6ekwdMQgYQvfTJ0oDxkKYu0f3/z/5pUUDQIDy2sogsJOR0L40ir5Om0QPD+eCEOvRrvNZ8KGbjH4rw3X69+f/P/xmRQKf4R5d5hoeFWiMp9dOm3JDv32Osi8fv+Rdr31/6vTwbm2K79+MtGZNJcrR/+k0qRQdr1+v2t/9eOhZpeaB5s5eiBV+rmUmdXXPe79X8TEPfnfb/u1/26X/frft2v+3W/7tf9ul/3637dr/t1v+7X/bpf9+t+3a/7db/u1/26X/frft2v+3W/7tf9ul/3637dr/t1v+7X/bpf9+t+3a/7db/u1/26X/frft2vv+n6H0yMpZoulMh4AAAAAElFTkSuQmCC", "/fav-64.png": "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" };
var APP_NAME = "\u6D2A\u82F1\u5925\u4F34 \u00D7 \u4EBA\u6613\u7CFB\u7D71";
var MANIFEST = JSON.stringify({
  name: APP_NAME,
  short_name: APP_NAME,
  start_url: "/",
  scope: "/",
  display: "standalone",
  background_color: "#ffffff",
  theme_color: "#e8b931",
  icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" }]
});
var WINDOW_MIN = 15;
var TZ_OFFSET = 8 * 36e5;
var COOKIE = "ck_dev";
var schemaReady = false;
async function ensureSchema(env) {
  if (schemaReady)
    return;
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS sites (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, lat REAL NOT NULL, lng REAL NOT NULL,
      radius INTEGER NOT NULL DEFAULT 200, active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS employees (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL UNIQUE, site_id INTEGER,
      active INTEGER NOT NULL DEFAULT 1, reg_code TEXT NOT NULL, device_hash TEXT, bound_at TEXT, bound_ua TEXT, consent_at TEXT, created_at TEXT NOT NULL)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS shifts (code TEXT PRIMARY KEY, name TEXT NOT NULL, start TEXT NOT NULL, end TEXT NOT NULL)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS schedule (emp_id INTEGER NOT NULL, date TEXT NOT NULL, shift_code TEXT NOT NULL, site_id INTEGER,
      PRIMARY KEY (emp_id, date))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS pings (id INTEGER PRIMARY KEY AUTOINCREMENT, emp_id INTEGER NOT NULL, ms INTEGER NOT NULL,
      lat REAL, lng REAL, acc REAL, err TEXT, ip TEXT, ua TEXT)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS files (name TEXT PRIMARY KEY, data TEXT NOT NULL, mime TEXT NOT NULL, size INTEGER NOT NULL, version TEXT, updated_at TEXT NOT NULL)`),
    env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_pings_emp_ms ON pings(emp_id, ms)`),
    env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_schedule_date ON schedule(date)`),
    env.DB.prepare(`CREATE UNIQUE INDEX IF NOT EXISTS idx_emp_device ON employees(device_hash)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS devices (id INTEGER PRIMARY KEY AUTOINCREMENT, emp_id INTEGER NOT NULL, device_hash TEXT NOT NULL UNIQUE, ua TEXT, bound_at TEXT NOT NULL)`),
    env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_devices_emp ON devices(emp_id)`),
    env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_pings_ms ON pings(ms)`),
    // 依日期查定位紀錄用，避免整張表掃描
    // NUEIP 部門 → 工地對照（每天由排程同步）；mode：site 有工地、roam 機動不比對、none 尚無座標
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS dept_map (dept_id TEXT PRIMARY KEY, dept_name TEXT NOT NULL, code TEXT, site_id INTEGER, mode TEXT NOT NULL DEFAULT 'site')`),
    // 補卡／請假申請
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS requests (id INTEGER PRIMARY KEY AUTOINCREMENT, emp_id INTEGER NOT NULL, kind TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending', date TEXT NOT NULL, date_to TEXT, io TEXT, time TEXT, time_to TEXT, leave_type TEXT, reason TEXT,
      lat REAL, lng REAL, acc REAL, created_ms INTEGER NOT NULL, decided_ms INTEGER, decided_by TEXT, note TEXT)`),
    env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_requests_emp ON requests(emp_id, date)`),
    env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_requests_status ON requests(status)`),
    // 假別（由排程從 NUEIP 同步；sort 小的排前面，-1 隱藏）
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS leave_types (id TEXT PRIMARY KEY, name TEXT NOT NULL, sort INTEGER NOT NULL DEFAULT 50)`),
    // 人事名冊（每天由排程從 NUEIP 複製一份；只留出勤需要的欄位，不存電話、Email、身分證）
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS staff (uid TEXT PRIMARY KEY, emp_no TEXT NOT NULL, name TEXT NOT NULL, dept_id TEXT, dept_name TEXT, title TEXT,
      arrive TEXT, active INTEGER NOT NULL DEFAULT 1, synced_ms INTEGER)`),
    env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_staff_name ON staff(name)`),
    env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_staff_no ON staff(emp_no COLLATE NOCASE)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS idv (name TEXT NOT NULL, h TEXT NOT NULL, PRIMARY KEY (name, h))`),
    // 身分證（只存雜湊）
    env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_idv_h ON idv(h)`),
    // 主管・幹部・內勤「報班」：自己填事由與地點，按下時記經緯度，跟申報地點交叉比對
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS reports (id INTEGER PRIMARY KEY AUTOINCREMENT, emp_id INTEGER NOT NULL, ms INTEGER NOT NULL, type TEXT NOT NULL, place TEXT NOT NULL, note TEXT,
      lat REAL, lng REAL, acc REAL, place_lat REAL, place_lng REAL, gps_site TEXT, gps_addr TEXT, dist INTEGER, verdict TEXT, verdict_text TEXT)`),
    env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_reports_ms ON reports(ms)`),
    // 名單上沒有的人自己綁定時填的基本資料（部門、職稱、手機、Email、案場）
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS settings (k TEXT PRIMARY KEY, v TEXT)`),
    // 申請的詢問與回覆（主管／管理員問：在哪裡、為什麼補卡；員工回覆）
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS al_settle (id INTEGER PRIMARY KEY AUTOINCREMENT, emp_id INTEGER NOT NULL, emp_no TEXT, name TEXT, period_start TEXT NOT NULL, period_end TEXT NOT NULL,
      entitled REAL, used REAL, unused REAL, action TEXT NOT NULL, days REAL NOT NULL, carry_start TEXT, carry_end TEXT, note TEXT, by TEXT, ms INTEGER NOT NULL, UNIQUE (emp_id, period_start))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS att_review (emp_id INTEGER NOT NULL, date TEXT NOT NULL, kind TEXT NOT NULL, minutes INTEGER, amount INTEGER, status TEXT NOT NULL, note TEXT, by TEXT, ms INTEGER NOT NULL, PRIMARY KEY (emp_id, date, kind))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS req_msgs (id INTEGER PRIMARY KEY AUTOINCREMENT, req_id INTEGER NOT NULL, ms INTEGER NOT NULL, who TEXT NOT NULL, name TEXT, text TEXT NOT NULL)`),
    env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_req_msgs ON req_msgs(req_id)`),
    // 人易（NUEIP）每日出勤：由排程從人易抓當天有打卡的人寫入（nueip_in/out）；admin_* 與 status 由幹部稽核排程填
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS nueip_diff (date TEXT NOT NULL, emp_no TEXT NOT NULL, name TEXT, admin_in TEXT, admin_out TEXT, nueip_in TEXT, nueip_out TEXT, nueip_method TEXT, status TEXT, exported_ms INTEGER, checked_ms INTEGER, PRIMARY KEY (date, emp_no))`),
    // 系統設定（例：Google 雲端硬碟上傳網址）
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS profile_log (id INTEGER PRIMARY KEY AUTOINCREMENT, emp_id INTEGER NOT NULL, ms INTEGER NOT NULL, data TEXT NOT NULL)`),
    // 每次填寫都留底
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS profiles (emp_id INTEGER PRIMARY KEY, dept TEXT, title TEXT, phone TEXT, email TEXT, site TEXT, updated_ms INTEGER NOT NULL)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS bind_fail (ip TEXT PRIMARY KEY, n INTEGER NOT NULL, until INTEGER NOT NULL)`),
    // 操作紀錄（只新增，不提供刪改）
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS audit (id INTEGER PRIMARY KEY AUTOINCREMENT, ms INTEGER NOT NULL, actor TEXT NOT NULL, action TEXT NOT NULL, detail TEXT)`),
    // 舊版單一綁定搬到 devices
    env.DB.prepare(`INSERT OR IGNORE INTO devices (emp_id, device_hash, ua, bound_at) SELECT id, device_hash, bound_ua, bound_at FROM employees WHERE device_hash IS NOT NULL`)
  ]);
  try {
    await env.DB.prepare("ALTER TABLE employees ADD COLUMN max_devices INTEGER NOT NULL DEFAULT 2").run();
  } catch (e) {
  }
  try {
    await env.DB.prepare("ALTER TABLE requests ADD COLUMN balance_min INTEGER").run();
  } catch (e) {
  }
  try {
    await env.DB.prepare("ALTER TABLE employees ADD COLUMN emp_no TEXT").run();
  } catch (e) {
  }
  try {
    await env.DB.prepare("ALTER TABLE employees ADD COLUMN auto_ping TEXT").run();
  } catch (e) {
  }
  try {
    await env.DB.prepare("ALTER TABLE employees ADD COLUMN locate_req INTEGER").run();
  } catch (e) {
  }
  try {
    await env.DB.prepare("ALTER TABLE employees ADD COLUMN roam INTEGER NOT NULL DEFAULT 0").run();
  } catch (e) {
  }
  try {
    await env.DB.prepare("ALTER TABLE employees ADD COLUMN nueip_uid TEXT").run();
  } catch (e) {
  }
  try {
    await env.DB.prepare("ALTER TABLE employees ADD COLUMN nueip_dept TEXT").run();
  } catch (e) {
  }
  try {
    await env.DB.prepare("ALTER TABLE dept_map ADD COLUMN leader_uid TEXT").run();
  } catch (e) {
  }
  try {
    await env.DB.prepare("ALTER TABLE employees ADD COLUMN viewer INTEGER NOT NULL DEFAULT 0").run();
  } catch (e) {
  }
  for (const c of ["pay_type TEXT", "pay_amount INTEGER", "labor_ins INTEGER", "health_ins INTEGER", "address TEXT", "hire_date TEXT", "al_used REAL", "truthful_ms INTEGER", "gdrive_ms INTEGER"])
    try {
      await env.DB.prepare("ALTER TABLE profiles ADD COLUMN " + c).run();
    } catch (e) {
    }
  try {
    await env.DB.prepare("ALTER TABLE employees ADD COLUMN supervisor INTEGER").run();
  } catch (e) {
  }
  try {
    await env.DB.prepare("ALTER TABLE employees ADD COLUMN need_profile INTEGER NOT NULL DEFAULT 0").run();
  } catch (e) {
  }
  try {
    await env.DB.prepare("ALTER TABLE idv ADD COLUMN full INTEGER NOT NULL DEFAULT 0").run();
  } catch (e) {
  }
  try {
    await env.DB.prepare("ALTER TABLE idv ADD COLUMN src TEXT").run();
  } catch (e) {
  }
  try {
    await env.DB.prepare("ALTER TABLE pings ADD COLUMN kind TEXT").run();
  } catch (e) {
  }
  try {
    await env.DB.prepare("ALTER TABLE requests ADD COLUMN place_lat REAL").run();
  } catch (e) {
  }
  try {
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS vacant_shift (id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT NOT NULL, site TEXT NOT NULL, shift_code TEXT NOT NULL, note TEXT, created_ms INTEGER, UNIQUE (date, site, shift_code))").run();
  } catch (e) {
  }
  try {
    await env.DB.prepare("ALTER TABLE requests ADD COLUMN place_lng REAL").run();
  } catch (e) {
  }
  for (const c of ["gender TEXT", "age INTEGER", "work_type TEXT", "country TEXT", "military TEXT", "marriage TEXT", "identity TEXT", "email TEXT", "status TEXT"])
    try {
      await env.DB.prepare("ALTER TABLE staff ADD COLUMN " + c).run();
    } catch (e) {
    }
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_emp_nueip ON employees(nueip_uid)").run();
  schemaReady = true;
}
__name(ensureSchema, "ensureSchema");
var SEC = { "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer", "Permissions-Policy": "geolocation=(self)", "X-Frame-Options": "DENY" };
var html = /* @__PURE__ */ __name((b) => new Response(b, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", ...SEC } }), "html");
var json = /* @__PURE__ */ __name((d, s = 200, extra = {}) => new Response(JSON.stringify(d), { status: s, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...SEC, ...extra } }), "json");
var isNum = /* @__PURE__ */ __name((v) => typeof v === "number" && Number.isFinite(v), "isNum");
var DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
var TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
function twDate(ms) {
  return new Date(ms + TZ_OFFSET).toISOString().slice(0, 10);
}
__name(twDate, "twDate");
function twClock(ms) {
  return new Date(ms + TZ_OFFSET).toISOString().slice(11, 16);
}
__name(twClock, "twClock");
function twMs(date, hhmm) {
  const [y, m, d] = date.split("-").map(Number);
  const [h, mi] = hhmm.split(":").map(Number);
  return Date.UTC(y, m - 1, d, h, mi) - TZ_OFFSET;
}
__name(twMs, "twMs");
function addDays(date, n) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}
__name(addDays, "addDays");
function distanceM(a, b, c, d) {
  const R = 6371e3, r = Math.PI / 180, x = Math.sin((c - a) * r / 2), y = Math.sin((d - b) * r / 2);
  return 2 * R * Math.asin(Math.sqrt(x * x + Math.cos(a * r) * Math.cos(c * r) * y * y));
}
__name(distanceM, "distanceM");
async function sha256(s) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(sha256, "sha256");
function randHex(n) {
  const a = new Uint8Array(n);
  crypto.getRandomValues(a);
  return [...a].map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(randHex, "randHex");
function regCode() {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return String(1e5 + a[0] % 9e5);
}
__name(regCode, "regCode");
function safeEq(a, b) {
  const x = new TextEncoder().encode(a), y = new TextEncoder().encode(b);
  let d = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++)
    d |= (x[i] || 0) ^ (y[i] || 0);
  return d === 0;
}
__name(safeEq, "safeEq");
async function body(req) {
  try {
    return await req.json();
  } catch {
    return null;
  }
}
__name(body, "body");
function shiftSpan(date, shift) {
  const start = twMs(date, shift.start);
  let end = twMs(date, shift.end);
  if (end <= start)
    end += 864e5;
  return { start, end };
}
__name(shiftSpan, "shiftSpan");
function parseAuto(str) {
  const m = String(str || "").trim().match(/^([1-7](?:-[1-7])?|[1-7]{1,7})\s+(.+)$/);
  if (!m)
    return null;
  const days = /* @__PURE__ */ new Set();
  if (/^[1-7]-[1-7]$/.test(m[1])) {
    const [a, b] = m[1].split("-").map(Number);
    for (let d = a; d <= b; d++)
      days.add(d);
  } else
    for (const c of m[1])
      days.add(Number(c));
  const times = m[2].split(/[,，、\s]+/).filter(Boolean).map((t) => t.replace(/^(\d):/, "0$1:"));
  if (!times.length || times.length > 8 || !times.every((t) => TIME_RE.test(t)))
    return null;
  return { days, times: [...new Set(times)].sort() };
}
__name(parseAuto, "parseAuto");
function inWorkWindow(str, nowMs) {
  const a = parseAuto(str);
  if (!a)
    return false;
  const d = twDate(nowMs), wd = new Date(twMs(d, "12:00") + TZ_OFFSET).getUTCDay() || 7;
  if (!a.days.has(wd))
    return false;
  return nowMs >= twMs(d, a.times[0]) && nowMs <= twMs(d, a.times[a.times.length - 1]);
}
__name(inWorkWindow, "inWorkWindow");
function autoChecks(str, nowMs) {
  const a = parseAuto(str);
  if (!a)
    return [];
  const out = [], today = twDate(nowMs);
  for (const d of [today, addDays(today, 1), addDays(today, 2)]) {
    const wd = new Date(twMs(d, "12:00") + TZ_OFFSET).getUTCDay() || 7;
    if (!a.days.has(wd))
      continue;
    for (const t of a.times) {
      const ms = twMs(d, t);
      if (ms > nowMs)
        out.push(ms);
    }
  }
  return out.slice(0, 6);
}
__name(autoChecks, "autoChecks");
var SHIFT_MODE = "\u73ED\u8868";
var NO_TRACK = "\u4E0D\u8FFD\u8E64";
var MOBILE_RE = /機動/;
async function trackState(env, emp, now) {
  const base = await trackBase(env, emp, now);
  const d = twDate(now);
  const outs = (await env.DB.prepare("SELECT date, time, time_to FROM requests WHERE emp_id = ? AND kind = 'out' AND status IN ('pending', 'approved') AND date IN (?, ?)").bind(emp.id, d, addDays(d, 1)).all()).results;
  if (!outs.length)
    return base;
  const all = base.all.slice(), extra = [];
  let inOut = false;
  for (const o of outs) {
    const a = twMs(o.date, o.time), b = twMs(o.date, o.time_to), mid = Math.round((a + b) / 2);
    for (const t of [Math.min(a + 15 * 6e4, mid), mid, Math.max(b - 15 * 6e4, mid)]) {
      extra.push(t);
      all.push(t);
    }
    if (now >= a && now <= b)
      inOut = true;
  }
  const checks = [...new Set(base.checks.concat(extra.filter((t) => t > now)))].sort((x, y) => x - y).slice(0, 8);
  return { inWin: base.inWin || inOut, checks, all: all.sort((x, y) => x - y) };
}
__name(trackState, "trackState");
async function trackBase(env, emp, now) {
  if (emp.auto_ping !== SHIFT_MODE)
    return { inWin: inWorkWindow(emp.auto_ping, now), checks: autoChecks(emp.auto_ping, now), all: [] };
  const sh = await shiftsAround(env, emp.id, now), all = [];
  for (const x of sh) {
    const len = x.end - x.start;
    for (const t of [x.start + 30 * 6e4, x.start + len / 2, x.end - 30 * 6e4])
      all.push(Math.round(t));
  }
  all.sort((a, b) => a - b);
  return { inWin: sh.some((x) => now >= x.start - 15 * 6e4 && now <= x.end + 15 * 6e4), checks: all.filter((t) => t > now).slice(0, 6), all };
}
__name(trackBase, "trackBase");
async function applyTrackRules(DB) {
  await DB.prepare(`UPDATE employees SET roam = 1,
      auto_ping = CASE WHEN (SELECT title FROM staff WHERE uid = employees.nueip_uid) LIKE '%\u6A5F\u52D5%' THEN '\u73ED\u8868' ELSE '1-5 09:00,12:00,18:00' END
    WHERE auto_ping IS NULL AND active = 1 AND nueip_uid IN (SELECT uid FROM staff WHERE active = 1 AND (title LIKE '%\u6A5F\u52D5%' OR title LIKE '%\u7D93\u7406%' OR title LIKE '%\u5354\u7406%' OR title LIKE '%\u8944\u7406%' OR title LIKE '%\u7763\u5C0E%' OR title LIKE '%\u526F\u7406%'))`).run();
}
__name(applyTrackRules, "applyTrackRules");
async function apiShouldReport(req, env) {
  const txt = /* @__PURE__ */ __name((v) => new Response(v, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } }), "txt");
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active)
    return txt("0");
  const now = Date.now();
  const last = await env.DB.prepare("SELECT MAX(ms) AS ms FROM pings WHERE emp_id = ?").bind(emp.id).first();
  const lastMs = last && last.ms || 0;
  if (emp.auto_ping === SHIFT_MODE) {
    const st = await trackState(env, emp, now);
    for (const ms of st.all)
      if (ms <= now + 5 * 6e4 && ms > now - 65 * 6e4 && lastMs < ms - 5 * 6e4)
        return txt("1");
    if (st.inWin && emp.locate_req && now - emp.locate_req < 90 * 6e4 && lastMs < emp.locate_req)
      return txt("1");
    return txt("0");
  }
  const a = parseAuto(emp.auto_ping);
  if (!a)
    return txt("0");
  const d = twDate(now);
  const wd = new Date(twMs(d, "12:00") + TZ_OFFSET).getUTCDay() || 7;
  if (!a.days.has(wd))
    return txt("0");
  for (const t of a.times) {
    const ms = twMs(d, t);
    if (ms <= now + 5 * 6e4 && ms > now - 65 * 6e4 && lastMs < ms - 5 * 6e4)
      return txt("1");
  }
  if (inWorkWindow(emp.auto_ping, now) && emp.locate_req && now - emp.locate_req < 90 * 6e4 && lastMs < emp.locate_req)
    return txt("1");
  return txt("0");
}
__name(apiShouldReport, "apiShouldReport");
function deviceToken(req) {
  const c = req.headers.get("Cookie") || "";
  const m = c.match(new RegExp("(?:^|;\\s*)" + COOKIE + "=([0-9a-f]{64})"));
  if (m)
    return m[1];
  const h = req.headers.get("X-Device") || "";
  return /^[0-9a-f]{64}$/.test(h) ? h : null;
}
__name(deviceToken, "deviceToken");
async function currentEmployee(req, env) {
  const t = deviceToken(req);
  if (!t)
    return null;
  return env.DB.prepare("SELECT e.id, e.name, e.site_id, e.active, e.auto_ping, e.locate_req, e.roam, e.nueip_uid, e.nueip_dept, e.emp_no, e.viewer, e.need_profile, e.supervisor FROM devices d JOIN employees e ON e.id = d.emp_id WHERE d.device_hash = ?").bind(await sha256(t)).first();
}
__name(currentEmployee, "currentEmployee");
var cookieHeader = /* @__PURE__ */ __name((t) => `${COOKIE}=${t}; Path=/; Max-Age=315360000; HttpOnly; Secure; SameSite=Lax`, "cookieHeader");
async function shiftsAround(env, empId, nowMs) {
  const today = twDate(nowMs), dates = [addDays(today, -1), today, addDays(today, 1)];
  const { results } = await env.DB.prepare(
    `SELECT s.date, s.site_id, sh.code, sh.name, sh.start, sh.end FROM schedule s JOIN shifts sh ON sh.code = s.shift_code
     WHERE s.emp_id = ? AND s.date IN (?, ?, ?) ORDER BY s.date`
  ).bind(empId, ...dates).all();
  return results.map((r) => ({ ...r, ...shiftSpan(r.date, r) }));
}
__name(shiftsAround, "shiftsAround");
var KIND_NAME = { punch: "\u88DC\u5361", leave: "\u8ACB\u5047", out: "\u5916\u51FA", ot: "\u52A0\u73ED" };
var STATUS_NAME = { pending: "\u5F85\u6838\u51C6", approved: "\u5DF2\u6838\u51C6", rejected: "\u5DF2\u9000\u56DE", cancelled: "\u5DF2\u53D6\u6D88" };
async function audit(env, actor, action, detail) {
  try {
    await env.DB.prepare("INSERT INTO audit (ms, actor, action, detail) VALUES (?, ?, ?, ?)").bind(Date.now(), String(actor).slice(0, 60), String(action).slice(0, 60), detail == null ? null : String(detail).slice(0, 1e3)).run();
  } catch (e) {
  }
}
__name(audit, "audit");
function reqText(r) {
  if (r.kind === "out")
    return r.date + " " + r.time + "\u2013" + (r.time_to || "") + " \u5916\u51FA\u5230 " + (r.leave_type || "");
  if (r.kind === "punch")
    return r.date + " " + (r.io === "out" ? "\u4E0B\u73ED" : "\u4E0A\u73ED") + " " + r.time;
  if (r.kind === "ot")
    return r.date + " " + r.time + "\u2013" + (r.time_to || "") + (r.time_to && r.time_to <= r.time ? "\uFF08\u9694\u5929\uFF09" : "") + " \u52A0\u73ED";
  const d = r.date === r.date_to || !r.date_to ? r.date : r.date + "\uFF5E" + r.date_to;
  return (r.leave_type || "\u8ACB\u5047") + " " + d + (r.time ? " " + r.time + "\u2013" + (r.time_to || "") : " \u5168\u5929");
}
__name(reqText, "reqText");
var SUP_NOTICE_FROM = "2026-12-01";
var NUEIP_CMP_FROM = "2026-12-01";
async function nueipImports(env, since) {
  const m = /* @__PURE__ */ new Map();
  try {
    for (const a of (await env.DB.prepare("SELECT ms, substr(detail, 1, 10) AS d FROM audit WHERE action = '\u532F\u5165\u4EBA\u6613\u51FA\u52E4\uFF08\u5168\u9AD4\u6709\u6253\u5361\u4EBA\u54E1\uFF09' AND ms >= ?").bind(twMs(since, "00:00")).all()).results)
      if (!m.has(a.d) || m.get(a.d) < a.ms)
        m.set(a.d, a.ms);
  } catch (e) {
  }
  return m;
}
__name(nueipImports, "nueipImports");
async function nueipPunches(env, from, to) {
  const m = /* @__PURE__ */ new Map();
  try {
    for (const x of (await env.DB.prepare("SELECT date, UPPER(emp_no) AS no, nueip_in, nueip_out FROM nueip_diff WHERE date BETWEEN ? AND ?").bind(from, to).all()).results)
      m.set(x.date + "|" + x.no, x);
  } catch (e) {
  }
  return m;
}
__name(nueipPunches, "nueipPunches");
async function empSiblings(env) {
  const rows = (await env.DB.prepare("SELECT id, name, UPPER(TRIM(emp_no)) AS no FROM employees WHERE emp_no IS NOT NULL AND TRIM(emp_no) <> ''").all()).results;
  const g = /* @__PURE__ */ new Map();
  for (const r of rows) {
    if (!g.has(r.no))
      g.set(r.no, []);
    g.get(r.no).push(r);
  }
  const m = /* @__PURE__ */ new Map();
  for (const l of g.values()) {
    const v = { ids: l.map((x) => x.id), names: l.map((x) => baseName(x.name)) };
    for (const x of l)
      m.set(x.id, v);
  }
  return m;
}
__name(empSiblings, "empSiblings");
async function rollCalls(env, from, to) {
  const m = /* @__PURE__ */ new Map();
  try {
    for (const r of (await env.DB.prepare("SELECT text, source FROM line_outbox WHERE status = 'sent' AND source LIKE '%\u51FA\u52E4\u63D0\u9192%' AND substr(source, -16, 10) BETWEEN ? AND ?").bind(from, to).all()).results) {
      const k = /(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2})/.exec(r.source || "");
      if (!k)
        continue;
      const t = String(r.text), i = t.indexOf("\uFF1A"), j = t.indexOf("\u3002", i);
      if (i < 0)
        continue;
      for (const n of t.slice(i + 1, j > i ? j : void 0).split(/[、,，]/)) {
        const nm = baseName(n.trim());
        if (nm)
          m.set(k[1] + "|" + nm, k[2]);
      }
    }
  } catch (e) {
  }
  return m;
}
__name(rollCalls, "rollCalls");
function punchCounts(p, sites) {
  return p.lat != null && (!!p.r || !!matchSite(sites, p.lat, p.lng).at);
}
__name(punchCounts, "punchCounts");
function repCounts(r, sites) {
  if (r.verdict === "approved")
    return true;
  if (r.verdict === "rejected")
    return false;
  if (r.gps_site)
    return true;
  return r.lat != null && !(r.acc > 1e3) && !!matchSite(sites, r.lat, r.lng).at;
}
__name(repCounts, "repCounts");
function nueipMs(date, t) {
  const m = /^(\d{2}):(\d{2})/.exec(t || "");
  if (!m)
    return null;
  return twMs(date, m[1] + ":" + m[2]) + (/\(\+1\)/.test(t) ? 864e5 : 0);
}
__name(nueipMs, "nueipMs");
async function supNoticeCalc(env, why) {
  const DB = env.DB, P = await attParams(env), now = Date.now(), today = twDate(now);
  const sf = (await DB.prepare("SELECT v FROM settings WHERE k = 'sup_notice_from'").first() || {}).v || SUP_NOTICE_FROM;
  let from = addDays(today, -13);
  if (from < sf)
    from = sf;
  if (today < from)
    return { n: 0 };
  const rows = (await DB.prepare(`SELECT s.emp_id, s.date, sh.start, sh.end, e.name, e.emp_no, e.nueip_uid, e.supervisor, e.viewer,
      EXISTS (SELECT 1 FROM devices d WHERE d.emp_id = e.id) AS app FROM schedule s
      JOIN shifts sh ON sh.code = s.shift_code JOIN employees e ON e.id = s.emp_id
      WHERE s.date BETWEEN ? AND ? AND e.active = 1`).bind(from, today).all()).results;
  const imp = await nueipImports(env, addDays(from, -1));
  const em = await employmentMap(env), want = /* @__PURE__ */ new Map();
  const A = twMs(addDays(from, -1), "00:00"), Bm = twMs(addDays(today, 1), "23:59");
  const by = /* @__PURE__ */ __name((list, k) => {
    const m = /* @__PURE__ */ new Map();
    for (const x of list) {
      const key = x[k];
      if (!m.has(key))
        m.set(key, []);
      m.get(key).push(x);
    }
    return m;
  }, "by");
  const leaves = by((await DB.prepare("SELECT emp_id, date, COALESCE(date_to, date) AS date_to, time, time_to FROM requests WHERE kind = 'leave' AND status = 'approved' AND date <= ? AND COALESCE(date_to, date) >= ?").bind(today, from).all()).results, "emp_id");
  const sitesP = await activeSites(env);
  const pins = by((await DB.prepare("SELECT p.emp_id, p.ms, p.lat, p.lng, (e.roam OR e.auto_ping) AS r FROM pings p JOIN employees e ON e.id = p.emp_id WHERE p.kind = 'in' AND p.lat IS NOT NULL AND p.ms BETWEEN ? AND ?").bind(A, Bm).all()).results.filter((x) => punchCounts(x, sitesP)), "emp_id");
  const fixes = by((await DB.prepare("SELECT emp_id, date, time FROM requests WHERE ((kind = 'punch' AND io = 'in') OR kind = 'out') AND status IN ('approved', 'pending') AND date BETWEEN ? AND ?").bind(addDays(from, -1), addDays(today, 1)).all()).results, "emp_id");
  const sib = await empSiblings(env), sl = /* @__PURE__ */ __name((m, id) => (sib.get(id) || { ids: [id] }).ids.flatMap((x) => m.get(x) || []), "sl");
  const roll = await rollCalls(env, from, today);
  let nd = [];
  try {
    nd = (await DB.prepare("SELECT date, UPPER(emp_no) AS no, nueip_in FROM nueip_diff WHERE date BETWEEN ? AND ? AND nueip_in IS NOT NULL").bind(from, today).all()).results;
  } catch (x) {
    nd = [];
  }
  const ndMap = new Map(nd.map((x) => [x.date + "|" + x.no, x.nueip_in]));
  const sitesR = await activeSites(env);
  const reps = by((await DB.prepare("SELECT emp_id, ms, lat, lng, acc, gps_site, verdict FROM reports WHERE ms BETWEEN ? AND ?").bind(A, Bm).all()).results.filter((x) => repCounts(x, sitesR)), "emp_id");
  const staff = new Map((await DB.prepare("SELECT uid, title, dept_name FROM staff").all()).results.map((x) => [x.uid, x]));
  const leaders = new Set((await DB.prepare("SELECT leader_uid FROM dept_map WHERE leader_uid IS NOT NULL").all()).results.map((x) => x.leader_uid));
  const pfs = new Map((await DB.prepare("SELECT emp_id, title, dept FROM profiles").all()).results.map((x) => [x.emp_id, x]));
  const isSup = /* @__PURE__ */ __name((r) => {
    if (r.supervisor === 0)
      return false;
    if (r.supervisor === 1)
      return true;
    const s = staff.get(r.nueip_uid) || {}, pf = pfs.get(r.emp_id) || {};
    return SUP_TITLE_RE.test(s.title || "") || leaders.has(r.nueip_uid) || SUP_DEPT_RE.test(s.dept_name || "") || SUP_TITLE_RE.test(pf.title || "") || SUP_DEPT_RE.test(pf.dept || "") || !!r.viewer;
  }, "isSup");
  for (const r of rows) {
    if (resignedOn(em, r.emp_id, r.date))
      continue;
    const lv = sl(leaves, r.emp_id).filter((l) => l.date <= r.date && l.date_to >= r.date).sort((x, y) => (x.time ? 1 : 0) - (y.time ? 1 : 0))[0];
    if (lv && !lv.time)
      continue;
    let T = r.start;
    if (lv && lv.time && lv.time <= T && lv.time_to > T)
      T = lv.time_to;
    const t0 = twMs(r.date, T);
    if (now < t0 + P.grace * 6e4)
      continue;
    const a = t0 - 3 * 36e5, b = t0 + 12 * 36e5;
    const ins = sl(pins, r.emp_id).map((x) => x.ms).concat(sl(fixes, r.emp_id).map((x) => twMs(x.date, x.time)));
    let pin = ins.filter((ms) => ms >= a && ms <= b).sort((x, y) => x - y)[0];
    const nv = r.emp_no ? ndMap.get(r.date + "|" + String(r.emp_no).toUpperCase()) : null;
    if (pin == null && nv) {
      const nm = nueipMs(r.date, nv);
      if (nm != null && nm >= a && nm <= b)
        pin = nm;
    }
    const onTime = pin != null && Math.round((pin - t0) / 6e4) <= P.grace;
    if (!onTime && !(r.emp_no ? (imp.get(r.date) || 0) >= t0 + P.after * 6e4 : r.app))
      continue;
    const sup = true;
    const who = r.name + ((staff.get(r.nueip_uid) || {}).dept_name ? "\uFF08" + staff.get(r.nueip_uid).dept_name + "\uFF09" : "");
    const okRep = sl(reps, r.emp_id).filter((x) => x.ms >= a && x.ms <= b).map((x) => x.ms).sort((x, y) => x - y)[0];
    const pm = pin != null ? Math.round((pin - t0) / 6e4) : null, rm = okRep != null ? Math.round((okRep - t0) / 6e4) : null;
    const repOk = sup && rm != null && rm <= P.report;
    const rolled = (sib.get(r.emp_id) || { names: [baseName(r.name)] }).names.some((n) => {
      const t = roll.get(r.date + "|" + n);
      return t && t < "12:00";
    });
    if (rolled && (pin != null && pm <= P.after || rm != null && rm <= P.after))
      continue;
    if (pin != null) {
      if (pm <= P.grace || repOk && pm <= P.after)
        continue;
      want.set(r.emp_id + "|" + r.date + "|late", { emp_id: r.emp_id, date: r.date, kind: "late", minutes: pm, text: who + " " + r.date.slice(5) + " \u4E0A\u73ED " + T + "\uFF0C\u4E0A\u73ED\u5361 " + twClock(pin) + "\uFF0C\u9072\u5230 " + pm + " \u5206" + (repOk ? "\uFF08\u6709\u5831\u73ED\u4F46\u8D85\u904E " + P.after + " \u5206\u624D\u6253\u5361\uFF09" : "") });
    } else {
      if (okRep != null && sup)
        continue;
      if (now < t0 + P.after * 6e4)
        continue;
      want.set(r.emp_id + "|" + r.date + "|noin", { emp_id: r.emp_id, date: r.date, kind: "noin", minutes: null, text: who + " " + r.date.slice(5) + " \u4E0A\u73ED " + T + "\uFF0C" + (r.app ? "\u6C92\u6709\u4E0A\u73ED\u5361\uFF08\u5F85\u78BA\u8A8D\uFF09" : "\u4EBA\u6613\u67E5\u7121\u4E0A\u73ED\u5361\uFF08\u5F85\u78BA\u8A8D\uFF09") });
    }
  }
  const have = (await DB.prepare("SELECT id, emp_id, date, kind FROM sup_notice WHERE date BETWEEN ? AND ?").bind(from, today).all()).results;
  const del = have.filter((h) => !want.has(h.emp_id + "|" + h.date + "|" + h.kind));
  const st = [...want.values()].map((w) => DB.prepare("INSERT INTO sup_notice (emp_id, date, kind, minutes, text, created_ms) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(emp_id, date, kind) DO UPDATE SET minutes = excluded.minutes, text = excluded.text").bind(w.emp_id, w.date, w.kind, w.minutes, w.text, now));
  del.forEach((h) => st.push(DB.prepare("DELETE FROM sup_notice WHERE id = ?").bind(h.id)));
  for (let i = 0; i < st.length; i += 100)
    await DB.batch(st.slice(i, i + 100));
  await DB.prepare("INSERT INTO settings (k, v) VALUES ('sup_notice_ms', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(String(now)).run();
  if (why !== "app")
    await audit(env, "\u7CFB\u7D71\u6392\u7A0B", "\u91CD\u7B97\u90E8\u5C6C\u51FA\u52E4\u6D88\u606F", from + "\uFF5E" + today + "\uFF1A\u9072\u5230 " + [...want.values()].filter((w) => w.kind === "late").length + "\u3001\u7121\u4E0A\u73ED\u5361 " + [...want.values()].filter((w) => w.kind === "noin").length + "\uFF0C\u522A\u9664\u4E0D\u6210\u7ACB " + del.length + " \u7B46");
  return { n: want.size, del: del.length };
}
__name(supNoticeCalc, "supNoticeCalc");
async function supFeed(env, me) {
  const DB = env.DB, today = twDate(Date.now());
  const sf = (await DB.prepare("SELECT v FROM settings WHERE k = 'sup_notice_from'").first() || {}).v || SUP_NOTICE_FROM;
  let from = today; /* 只顯示今天（陳虹村反映太多，陳軒朋 12/04）；待核准的申請保留到處理完 */
  if (from < sf)
    from = sf;
  const last = Number((await DB.prepare("SELECT v FROM settings WHERE k = 'sup_notice_ms'").first() || {}).v || 0);
  if (Date.now() - last > 10 * 6e4)
    await supNoticeCalc(env, "app").catch(() => {
    });
  const notes = (await DB.prepare("SELECT n.emp_id, n.date, n.kind, n.minutes, n.text FROM sup_notice n WHERE n.date BETWEEN ? AND ? ORDER BY n.date DESC").bind(from, today).all()).results;
  const reqs = (await DB.prepare(`SELECT ${REQ_COLS} FROM requests r JOIN employees e ON e.id = r.emp_id WHERE r.kind IN ('leave', 'punch') AND r.emp_id <> ? AND (r.date >= ? OR r.created_ms >= ? OR r.status = 'pending') ORDER BY r.id DESC LIMIT 300`).bind(me.id, from, twMs(from, "00:00")).all()).results;
  const mineSet = await myApprovees(env, me), mine = /* @__PURE__ */ __name(async (id) => mineSet.has(id), "mine");
  const out = { notices: [], reqs: [] };
  for (const n of notes)
    if (await mine(n.emp_id))
      out.notices.push({ date: n.date, kind: n.kind, kindName: n.kind === "late" ? "\u9072\u5230" : "\u7121\u4E0A\u73ED\u5361\uFF08\u5F85\u78BA\u8A8D\uFF09", minutes: n.minutes, text: n.text });
  for (const r of reqs)
    if (await mine(r.emp_id))
      out.reqs.push({ date: r.date, name: r.name, kindName: KIND_NAME[r.kind], text: reqText(r), statusName: STATUS_NAME[r.status], status: r.status });
  out.show = mineSet.size > 0;
  if (mineSet.size) {
    /* 今日部屬出勤（陳軒朋 12/04）：打卡都算；請假含待核准 */
    try {
      const ids = JSON.stringify([...mineSet]), t0 = twMs(today, "00:00");
      const nm = new Map((await DB.prepare("SELECT id, name FROM employees WHERE id IN (SELECT value FROM json_each(?))").bind(ids).all()).results.map((x) => [x.id, x.name]));
      const pin = new Set((await DB.prepare("SELECT DISTINCT emp_id FROM pings WHERE kind = 'in' AND ms >= ? AND emp_id IN (SELECT value FROM json_each(?))").bind(t0, ids).all()).results.map((x) => x.emp_id));
      const lv = new Set((await DB.prepare("SELECT DISTINCT emp_id FROM requests WHERE kind = 'leave' AND status IN ('approved', 'pending') AND date <= ? AND COALESCE(date_to, date) >= ? AND emp_id IN (SELECT value FROM json_each(?))").bind(today, today, ids).all()).results.map((x) => x.emp_id));
      const sch = (await DB.prepare("SELECT emp_id FROM schedule WHERE date = ? AND emp_id IN (SELECT value FROM json_each(?))").bind(today, ids).all()).results.map((x) => x.emp_id);
      const miss = sch.filter((i) => !pin.has(i) && !lv.has(i)).map((i) => nm.get(i) || "");
      out.today = { date: today, total: mineSet.size, punched: pin.size, leave: [...lv].map((i) => nm.get(i) || ""), miss };
    } catch (x) {
      out.today = null;
    }
  }
  if (!out.show) {
    const lead = me.nueip_uid ? await DB.prepare("SELECT 1 FROM dept_map WHERE leader_uid = ? UNION SELECT 1 FROM approver_override WHERE approver_uid = ? LIMIT 1").bind(me.nueip_uid, me.nueip_uid).first().catch(() => null) : null;
    out.show = !!lead;
  }
  return out;
}
__name(supFeed, "supFeed");
/* 簽核群組（陳軒朋 12/04）：同一部的最大主管與幹部，都能簽這個部底下所有案場人員的申請。
   設定放在 settings 的 sign_groups：[{ name, signers: [幹部 nueip_uid], depts: [案場部門 dept_id] }] */
/* 今日／本週考勤 PDF（陳軒朋 12/04）：查核權限（viewer）看全公司；主管・幹部看自己可核准的部屬。
   App 內 WebView 不能下載檔案，所以先拿一次性連結，再用瀏覽器開 /att-pdf/<token> 產生 PDF。 */
async function attScope(env, emp) {
  if (emp.viewer) return { all: true, label: "全公司" };
  const set = await myApprovees(env, emp);
  if (!set.size) return null;
  let label = "我的部屬";
  for (const g of await signGroups(env)) if ((g.signers || []).includes(emp.nueip_uid)) { label = String(g.name || label).replace(/（.*$/, ""); break; }
  return { all: false, ids: set, label };
}
__name(attScope, "attScope");
async function attSheet(env, emp, range) {
  const sc = await attScope(env, emp);
  if (!sc) return { error: "沒有查看考勤的權限" };
  const DB = env.DB, to = twDate(Date.now());
  let from = to;
  if (range === "week") { const d = new Date(to + "T12:00:00Z"); from = addDays(to, -((d.getUTCDay() + 6) % 7)); }
  const emps = (await DB.prepare("SELECT e.id, e.name, e.emp_no, m.dept_name FROM employees e LEFT JOIN dept_map m ON m.dept_id = e.nueip_dept WHERE e.active = 1").all()).results.filter((e) => sc.all || sc.ids.has(e.id));
  const dNo = new Map(emps.filter((e) => e.emp_no).map((e) => [String(e.emp_no).toUpperCase(), e.dept_name])), dNm = new Map(emps.map((e) => [e.name, e.dept_name]));
  const deptOf = (no, name, fb) => (no && dNo.get(String(no).toUpperCase())) || dNm.get(name) || fb || "（未設部門）";
  const noSet = new Set(emps.filter((e) => e.emp_no).map((e) => String(e.emp_no).toUpperCase())), nmSet = new Set(emps.map((e) => e.name));
  const inScope = (no, name) => sc.all || (no ? noSet.has(String(no).toUpperCase()) : nmSet.has(name));
  const ids = JSON.stringify(emps.map((e) => e.id)), nm = new Map(emps.map((e) => [e.id, e]));
  const dates = [];
  for (let d = from; d <= to; d = addDays(d, 1)) dates.push(d);
  const xs = await Promise.all(dates.map((d) => exceptionsData(env, d))); /* 一週各天同時算，縮短等待 */
  const days = [];
  for (let k = 0; k < dates.length; k++) {
    const d = dates[k], x = xs[k];
    const punched = (x.punched || []).filter((p) => inScope(p.empNo, p.name)).map((p) => ({ name: p.name, empNo: p.empNo || "", dept: deptOf(p.empNo, p.name, p.dept), in: p.in ? p.in.time + (p.in.at ? " " + p.in.at : "") : p.nueip && p.nueip.in ? p.nueip.in + "（人易）" : "", out: p.out ? p.out.time : p.nueip && p.nueip.out ? p.nueip.out + "（人易）" : "" }));
    const items = (x.items || []).filter((i) => i.date === d && inScope(i.empNo, i.name)).map((i) => ({ name: i.name, empNo: i.empNo || "", dept: deptOf(i.empNo, i.name, i.site), what: i.what, shift: (i.start || "") + (i.end ? "-" + i.end : ""), site: i.site || "" }));
    const lv = (await DB.prepare("SELECT emp_id, leave_type, status, time, time_to FROM requests WHERE kind = 'leave' AND status IN ('approved', 'pending') AND date <= ? AND COALESCE(date_to, date) >= ? AND emp_id IN (SELECT value FROM json_each(?))").bind(d, d, ids).all()).results;
    const leaves = lv.map((l) => { const e = nm.get(l.emp_id) || {}; return { name: e.name || "", empNo: e.emp_no || "", dept: e.dept_name || "（未設部門）", type: l.leave_type || "請假", time: l.time ? l.time + (l.time_to ? "-" + l.time_to : "") : "全天", status: l.status === "approved" ? "已核准" : "待核准" }; });
    days.push({ date: d, punched, items, leaves });
  }
  await audit(env, emp.name + "（考勤報表）", "產生考勤 PDF", from + "～" + to + "／" + sc.label);
  return { title: (range === "week" ? "本週" : "今日") + "考勤", scope: sc.label, from, to, total: emps.length, by: emp.name, at: twDate(Date.now()) + " " + twClock(Date.now()), days };
}
__name(attSheet, "attSheet");
async function apiAttLink(req, env, url) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active) return json({ error: "這支手機尚未綁定" }, 401);
  if (!await attScope(env, emp)) return json({ error: "沒有查看考勤的權限" }, 403);
  const range = url.searchParams.get("range") === "week" ? "week" : "day";
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS att_link (token TEXT PRIMARY KEY, emp_id INTEGER NOT NULL, range TEXT NOT NULL, exp_ms INTEGER NOT NULL)").run();
  await env.DB.prepare("DELETE FROM att_link WHERE exp_ms < ?").bind(Date.now()).run();
  const b = new Uint8Array(18); crypto.getRandomValues(b);
  const token = btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  await env.DB.prepare("INSERT INTO att_link (token, emp_id, range, exp_ms) VALUES (?, ?, ?, ?)").bind(token, emp.id, range, Date.now() + 15 * 6e4).run();
  return json({ url: url.origin + "/att-pdf/" + token });
}
__name(apiAttLink, "apiAttLink");
async function apiAttData(env, token) {
  let l = null;
  try { l = await env.DB.prepare("SELECT emp_id, range FROM att_link WHERE token = ? AND exp_ms >= ?").bind(token, Date.now()).first(); } catch (x) { l = null; }
  if (!l) return json({ error: "連結已過期，請回 App 重新按一次" }, 403);
  const emp = await env.DB.prepare("SELECT id, name, emp_no, nueip_uid, viewer, active FROM employees WHERE id = ?").bind(l.emp_id).first();
  if (!emp || !emp.active) return json({ error: "帳號已停用" }, 403);
  const r = await attSheet(env, emp, l.range);
  return json(r, r.error ? 403 : 200);
}
__name(apiAttData, "apiAttData");
var ATT_PDF_HTML = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>考勤報表</title>
<style>body{margin:0;background:#fff;color:#000;font-family:-apple-system,"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif}#bar{position:sticky;top:0;background:#fff;padding:12px 16px;border-bottom:1px solid #000;display:flex;gap:10px;align-items:center;flex-wrap:wrap}button{font:inherit;font-size:16px;padding:10px 16px;border:1px solid #000;border-radius:6px;background:#fff;color:#000}#msg{font-size:14px}#rep{padding:16px;max-width:900px;margin:0 auto;font-size:13px;overflow-x:auto}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:16px 0 6px}h3{font-size:13px;margin:10px 0 4px}table{width:100%;border-collapse:collapse}th{font-weight:700}th,td{border:1px solid #000;padding:4px 6px;text-align:left;color:#000;background:#fff}</style></head><body>
<div id="bar"><button id="xl" disabled>下載 Excel</button><button id="wd" disabled>下載 Word</button><span id="msg">產生中…</span></div><div id="rep"></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
<script>
var tk = location.pathname.split('/').pop(), D = null, base = '';
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function tbl(head, rows) { return '<table><tr>' + head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; }
var HD = ['姓名', '員編', '狀態', '上班／時間', '下班', '備註'];
function byDept(x) {
  var g = {}, add = function (d, k, row) { d = d || '（未設部門）'; if (!g[d]) g[d] = { dept: d, p: 0, l: 0, i: 0, rows: [] }; g[d][k]++; g[d].rows.push(row); };
  x.items.forEach(function (r) { add(r.dept, 'i', [r.name, r.empNo, r.what, r.shift, '', r.site ? '案場：' + r.site : '']); });
  x.leaves.forEach(function (r) { add(r.dept, 'l', [r.name, r.empNo, '請假', r.time, '', r.type + '（' + r.status + '）']); });
  x.punched.forEach(function (r) { add(r.dept, 'p', [r.name, r.empNo, '已打卡', r.in, r.out, '']); });
  return Object.keys(g).sort(function (a, b) { return a.localeCompare(b, 'zh-Hant'); }).map(function (k) { return g[k]; });
}
function dsum(g) { return '已打卡 ' + g.p + '・請假 ' + g.l + '・需注意 ' + g.i; }
function sum(x) { return '已打卡 ' + x.punched.length + ' 人・請假 ' + x.leaves.length + ' 人・需注意 ' + x.items.length + ' 筆'; }
function head() { return '洪英物業集團　' + D.title + '（' + D.scope + '）'; }
function sub() { return (D.from === D.to ? D.from : D.from + ' ～ ' + D.to) + '　範圍 ' + D.total + ' 人　製表：' + D.by + '　' + D.at; }
function bodyHtml() {
  var h = '<h1>' + esc(head()) + '</h1><div>' + esc(sub()) + '</div>';
  D.days.forEach(function (x) { h += '<h2>' + esc(x.date) + '　' + esc(sum(x)) + '</h2>'; var gs = byDept(x); if (!gs.length) h += '<div>沒有資料</div>'; gs.forEach(function (g) { h += '<h3>' + esc(g.dept) + '　' + esc(dsum(g)) + '</h3>' + tbl(HD, g.rows); }); });
  return h;
}
function xlsx() {
  var wb = XLSX.utils.book_new();
  var s1 = [[head()], [sub()], [], ['日期', '部門', '已打卡', '請假', '需注意']];
  D.days.forEach(function (x) { byDept(x).forEach(function (g) { s1.push([x.date, g.dept, g.p, g.l, g.i]); }); s1.push([x.date, '合計', x.punched.length, x.leaves.length, x.items.length]); });
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(s1), '摘要');
  var rows = [['日期', '部門'].concat(HD)];
  D.days.forEach(function (x) { byDept(x).forEach(function (g) { g.rows.forEach(function (r) { rows.push([x.date, g.dept].concat(r)); }); }); });
  var ws = XLSX.utils.aoa_to_sheet(rows); ws['!cols'] = [{ wch: 12 }, { wch: 20 }, { wch: 10 }, { wch: 10 }, { wch: 12 }, { wch: 24 }, { wch: 10 }, { wch: 20 }];
  XLSX.utils.book_append_sheet(wb, ws, '明細');
  XLSX.writeFile(wb, base + '.xlsx');
}
function word() {
  var doc = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>body{font-family:"Microsoft JhengHei";color:#000}table{border-collapse:collapse;width:100%}th,td{border:1px solid #000;padding:3px 5px;font-size:10pt}h1{font-size:16pt}h2{font-size:12pt}h3{font-size:10pt}</style></head><body>' + bodyHtml() + '</body></html>';
  var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿', doc], { type: 'application/msword' })); a.download = base + '.doc'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
}
document.getElementById('xl').onclick = xlsx;
document.getElementById('wd').onclick = word;
fetch('/api/att-pdf-data?tk=' + encodeURIComponent(tk)).then(function (r) { return r.json(); }).then(function (d) {
  if (d.error) { document.getElementById('msg').textContent = d.error; return; }
  D = d; base = '洪英物業集團_' + d.title + '_' + d.scope + '_' + d.from + (d.from === d.to ? '' : '_' + d.to);
  document.getElementById('rep').innerHTML = bodyHtml();
  document.getElementById('xl').disabled = false; document.getElementById('wd').disabled = false;
  document.getElementById('msg').textContent = '請選擇要下載的格式';
}).catch(function () { document.getElementById('msg').textContent = '載入失敗，請重新整理'; });
</script></body></html>`;
async function signGroups(env) {
  try {
    const r = await env.DB.prepare("SELECT v FROM settings WHERE k = 'sign_groups'").first();
    const g = r && r.v ? JSON.parse(r.v) : [];
    return Array.isArray(g) ? g : [];
  } catch (x) {
    return [];
  }
}
__name(signGroups, "signGroups");
/* 打卡在哪就算哪（陳軒朋 12/04）：近 30 天最後一次上班打卡的案場 → 對應的部門；沒有打卡紀錄才用人易部門 */
async function punchDepts(env, empId) {
  const DB = env.DB, out = /* @__PURE__ */ new Map(), since = Date.now() - 30 * 864e5;
  try {
    const rows = (await DB.prepare(`SELECT emp_id, lat, lng, MAX(ms) AS ms FROM pings WHERE kind = 'in' AND lat IS NOT NULL AND ms >= ?${empId ? " AND emp_id = ?" : ""} GROUP BY emp_id`).bind(...empId ? [since, empId] : [since]).all()).results;
    if (!rows.length)
      return out;
    const sites = await activeSites(env);
    const sd = /* @__PURE__ */ new Map();
    for (const x of (await DB.prepare("SELECT site_id, dept_id FROM dept_map WHERE site_id IS NOT NULL").all()).results)
      if (!sd.has(x.site_id))
        sd.set(x.site_id, x.dept_id);
    for (const r of rows) {
      let best = null;
      for (const st of sites) {
        const d = distanceM(st.lat, st.lng, r.lat, r.lng);
        if (d <= st.radius && (!best || d < best.d))
          best = { id: st.id, d };
      }
      if (best && sd.has(best.id))
        out.set(r.emp_id, sd.get(best.id));
    }
  } catch (x) {
  }
  return out;
}
__name(punchDepts, "punchDepts");
async function approverInfo(env, empId, date) {
  const DB = env.DB, d = date || twDate(Date.now());
  const e = await DB.prepare("SELECT id, name, nueip_dept FROM employees WHERE id = ?").bind(empId).first();
  if (!e)
    return { mode: "none", approvers: [], deputies: [], away: false, allowed: /* @__PURE__ */ new Set() };
  let ov = null;
  try {
    ov = await DB.prepare("SELECT approver_uid, note FROM approver_override WHERE emp_id = ?").bind(empId).first();
  } catch (x) {
    ov = null;
  }
  if (ov && ov.approver_uid === "ADMIN_ONLY")
    return { mode: "admin", note: ov.note, approvers: [], deputies: [], away: false, allowed: /* @__PURE__ */ new Set() };
  const uids = ov ? [ov.approver_uid] : e.nueip_dept ? (await DB.prepare("SELECT leader_uid FROM dept_map WHERE dept_id = ? AND leader_uid IS NOT NULL").bind(e.nueip_dept).all()).results.map((x) => x.leader_uid) : [];
  const who = /* @__PURE__ */ __name(async (uid) => {
    const s = await DB.prepare("SELECT s.name, (SELECT id FROM employees WHERE nueip_uid = s.uid AND active = 1 LIMIT 1) AS emp_id FROM staff s WHERE s.uid = ?").bind(uid).first();
    return { uid, name: s ? s.name : uid, emp_id: s ? s.emp_id : null };
  }, "who");
  const approvers = [];
  for (const u of uids)
    approvers.push(await who(u));
  let deps = [];
  try {
    deps = e.nueip_dept ? (await DB.prepare("SELECT uid FROM dept_deputy WHERE dept_id = ? AND start <= ? AND (end IS NULL OR end = '' OR end >= ?)").bind(e.nueip_dept, d, d).all()).results.map((x) => x.uid) : [];
  } catch (x) {
    deps = [];
  }
  const deputies = [];
  for (const u of deps)
    deputies.push(await who(u));
  let away = false;
  for (const a of approvers)
    if (a.emp_id && await DB.prepare("SELECT 1 FROM requests WHERE emp_id = ? AND kind = 'leave' AND status IN ('approved', 'pending') AND date <= ? AND COALESCE(date_to, date) >= ? LIMIT 1").bind(a.emp_id, d, d).first())
      away = true;
  const allowed = new Set(approvers.map((a) => a.uid));
  if (away)
    deputies.forEach((x) => allowed.add(x.uid));
  const gd = (await punchDepts(env, e.id)).get(e.id) || e.nueip_dept;
  if (gd && !(ov && ov.approver_uid === "ADMIN_ONLY")) {
    for (const g of await signGroups(env))
      if ((g.depts || []).includes(gd))
        (g.signers || []).forEach((u) => allowed.add(u));
  }
  return { mode: ov ? "override" : "leader", note: ov ? ov.note : null, approvers, deputies, away, allowed };
}
__name(approverInfo, "approverInfo");
async function officeStaff(env, emp) {
  const st = emp.nueip_uid ? await env.DB.prepare("SELECT dept_name FROM staff WHERE uid = ?").bind(emp.nueip_uid).first() : null;
  return /內勤|總管理處|財務|稽核|行政|人資|董事長|營運長|品保|綜管/.test(st && st.dept_name || "");
}
__name(officeStaff, "officeStaff");
async function deputyCard(env, me) {
  const DB = env.DB, today = twDate(Date.now()), ai = await approverInfo(env, me.id);
  const names = /* @__PURE__ */ __name((l) => l.map((x) => x.name).join("\u3001"), "names");
  const route = ai.mode === "admin" ? "\u4F60\u7684\u7533\u8ACB\u53EA\u7531\u7BA1\u7406\u5F8C\u53F0\u5BE9\u6838" : ai.approvers.length ? "\u4F60\u7684\u7533\u8ACB\u9001\u7D66\uFF1A" + names(ai.approvers) + (ai.mode === "override" ? "\uFF08\u6307\u5B9A\uFF09" : "\uFF08\u90E8\u9580\u4E3B\u7BA1\uFF09") : "\u76EE\u524D\u6C92\u6709\u5C0D\u61C9\u7684\u5BE9\u6838\u4EBA\uFF0C\u7531\u7BA1\u7406\u5F8C\u53F0\u5BE9\u6838";
  const backup = ai.mode === "admin" ? "" : ai.deputies.length ? "\u4ED6\u8ACB\u5047\u6642\u6539\u7531\uFF1A" + names(ai.deputies) + (ai.away ? "\uFF08\u4ECA\u5929\u4E3B\u7BA1\u8ACB\u5047\uFF0C\u4EE3\u7406\u4E2D\uFF09" : "") : ai.approvers.length ? "\u4ED6\u8ACB\u5047\u6642\uFF1A\u9084\u6C92\u8A2D\u4EE3\u7406\u4EBA\uFF08\u7531\u7BA1\u7406\u5F8C\u53F0\u5BE9\u6838\uFF09" : "";
  let depts = [];
  if (me.nueip_uid) {
    depts = (await DB.prepare("SELECT dept_id, dept_name FROM dept_map WHERE leader_uid = ? ORDER BY dept_name").bind(me.nueip_uid).all()).results;
    for (const d of depts) {
      let ds = [];
      try {
        ds = (await DB.prepare("SELECT x.uid, s.name, x.start, x.end FROM dept_deputy x LEFT JOIN staff s ON s.uid = x.uid WHERE x.dept_id = ? AND (x.end IS NULL OR x.end = '' OR x.end >= ?)").bind(d.dept_id, today).all()).results;
      } catch (e) {
        ds = [];
      }
      d.deputies = ds.map((x) => (x.name || x.uid) + (x.start > today ? "\uFF08" + x.start + " \u8D77\uFF09" : ""));
    }
  }
  let chain = null;
  try {
    const c = JSON.parse((await DB.prepare("SELECT v FROM settings WHERE k = 'role_chain_\u5EAB\u623F'").first() || {}).v || "null");
    const i = c && me.emp_no ? c.chain.findIndex((x) => String(x).toUpperCase() === String(me.emp_no).toUpperCase()) : -1;
    if (i >= 0)
      chain = { role: "\u5EAB\u623F", order: i + 1, names: c.names, rule: c.rule, status: c.status || "\u5C1A\u672A\u555F\u7528" };
  } catch (e) {
    chain = null;
  }
  return { route, backup, depts, chain };
}
__name(deputyCard, "deputyCard");
async function apiSetDeputy(req, env) {
  const me = await currentEmployee(req, env);
  if (!me || !me.active)
    return json({ error: "\u8ACB\u5148\u7D81\u5B9A" }, 401);
  const b = await body(req) || {}, name = String(b.name || "").replace(/\s+/g, "");
  if (!me.nueip_uid)
    return json({ error: "\u4F60\u7684\u5E33\u865F\u9084\u6C92\u5C0D\u4E0A\u4EBA\u6613\uFF0C\u7121\u6CD5\u8A2D\u5B9A" }, 403);
  const d = await env.DB.prepare("SELECT dept_id, dept_name FROM dept_map WHERE dept_id = ? AND leader_uid = ?").bind(b.dept_id || "", me.nueip_uid).first();
  if (!d)
    return json({ error: "\u53EA\u80FD\u8A2D\u5B9A\u4F60\u81EA\u5DF1\u662F\u4E3B\u7BA1\u7684\u90E8\u9580" }, 403);
  if (name.length < 2)
    return json({ error: "\u8ACB\u8F38\u5165\u4EE3\u7406\u4EBA\u59D3\u540D" }, 400);
  const today = twDate(Date.now());
  const cur = await env.DB.prepare("SELECT 1 FROM dept_deputy WHERE dept_id = ? AND (end IS NULL OR end = '' OR end >= ?)").bind(d.dept_id, today).first();
  if (cur)
    return json({ error: "\u9019\u500B\u90E8\u9580\u5DF2\u7D93\u6709\u4EE3\u7406\u4EBA\uFF0C\u8981\u66F4\u63DB\u8ACB\u806F\u7D61\u7BA1\u7406\u54E1" }, 409);
  const st = (await env.DB.prepare("SELECT uid, name FROM staff WHERE name = ? AND active = 1").bind(name).all()).results;
  if (!st.length)
    return json({ error: "\u4EBA\u6613\u540D\u518A\u627E\u4E0D\u5230\u5728\u8077\u7684\u300C" + name + "\u300D" }, 404);
  if (st.length > 1)
    return json({ error: "\u300C" + name + "\u300D\u6709\u540C\u540D " + st.length + " \u4F4D\uFF0C\u8ACB\u806F\u7D61\u7BA1\u7406\u54E1\u8A2D\u5B9A" }, 409);
  if (st[0].uid === me.nueip_uid)
    return json({ error: "\u4EE3\u7406\u4EBA\u4E0D\u80FD\u662F\u81EA\u5DF1" }, 400);
  await env.DB.prepare("INSERT INTO dept_deputy (dept_id, uid, start, end) VALUES (?, ?, ?, NULL) ON CONFLICT(dept_id, uid) DO UPDATE SET start = excluded.start, end = NULL").bind(d.dept_id, st[0].uid, today).run();
  await audit(env, me.name, "\u8A2D\u5B9A\u90E8\u9580\u4EE3\u7406\u4EBA", d.dept_name + "\uFF5C\u4EE3\u7406\u4EBA\uFF1A" + st[0].name + "\uFF5C" + today + " \u8D77");
  return json({ ok: true });
}
__name(apiSetDeputy, "apiSetDeputy");
async function myApprovees(env, me) {
  const DB = env.DB, out = /* @__PURE__ */ new Set(), d = twDate(Date.now());
  if (!me || !me.nueip_uid)
    return out;
  let ovs = [];
  try {
    ovs = (await DB.prepare("SELECT emp_id, approver_uid FROM approver_override").all()).results;
  } catch (e) {
    ovs = [];
  }
  const ov = new Map(ovs.map((x) => [x.emp_id, x.approver_uid]));
  const led = new Set((await DB.prepare("SELECT dept_id FROM dept_map WHERE leader_uid = ?").bind(me.nueip_uid).all()).results.map((x) => x.dept_id));
  let dep = [];
  try {
    dep = (await DB.prepare("SELECT dept_id FROM dept_deputy WHERE uid = ? AND start <= ? AND (end IS NULL OR end = '' OR end >= ?)").bind(me.nueip_uid, d, d).all()).results.map((x) => x.dept_id);
  } catch (e) {
    dep = [];
  }
  for (const [emp, uid] of ov)
    if (uid === me.nueip_uid)
      out.add(emp);
  const gDepts = [];
  for (const g of await signGroups(env))
    if ((g.signers || []).includes(me.nueip_uid))
      gDepts.push(...(g.depts || []));
  if (gDepts.length) {
    const gs = new Set(gDepts), pd = await punchDepts(env);
    for (const x of (await DB.prepare("SELECT id, nueip_dept FROM employees WHERE active = 1").all()).results)
      if (gs.has(pd.get(x.id) || x.nueip_dept) && ov.get(x.id) !== "ADMIN_ONLY")
        out.add(x.id);
  }
  const depts = [.../* @__PURE__ */ new Set([...led, ...dep])];
  if (!depts.length) {
    out.delete(me.id);
    return out;
  }
  const emps = (await DB.prepare(`SELECT id, nueip_dept FROM employees WHERE nueip_dept IN (${depts.map(() => "?").join(",")})`).bind(...depts).all()).results;
  const leaders = new Map((await DB.prepare(`SELECT dept_id, leader_uid FROM dept_map WHERE dept_id IN (${depts.map(() => "?").join(",")})`).bind(...depts).all()).results.map((x) => [x.dept_id, x.leader_uid]));
  const awayCache = /* @__PURE__ */ new Map(), away = /* @__PURE__ */ __name(async (uid) => {
    if (!uid || uid === "ADMIN_ONLY")
      return false;
    if (!awayCache.has(uid))
      awayCache.set(uid, !!await DB.prepare("SELECT 1 FROM requests r JOIN employees e ON e.id = r.emp_id WHERE e.nueip_uid = ? AND r.kind = 'leave' AND r.status IN ('approved', 'pending') AND r.date <= ? AND COALESCE(r.date_to, r.date) >= ? LIMIT 1").bind(uid, d, d).first());
    return awayCache.get(uid);
  }, "away");
  const depSet = new Set(dep);
  for (const e of emps) {
    const appr = ov.has(e.id) ? ov.get(e.id) : leaders.get(e.nueip_dept);
    if (appr === "ADMIN_ONLY")
      continue;
    if (appr === me.nueip_uid)
      out.add(e.id);
    else if (depSet.has(e.nueip_dept) && await away(appr))
      out.add(e.id);
  }
  out.delete(me.id);
  return out;
}
__name(myApprovees, "myApprovees");
async function canApprove(env, approver, requestEmpId) {
  if (!approver || !approver.nueip_uid || approver.id === requestEmpId)
    return false;
  return (await approverInfo(env, requestEmpId)).allowed.has(approver.nueip_uid);
}
__name(canApprove, "canApprove");
var REQ_COLS = "r.id, r.emp_id, e.name, e.emp_no, r.kind, r.status, r.date, r.date_to, r.io, r.time, r.time_to, r.leave_type, r.reason, r.lat, r.lng, r.acc, r.created_ms, r.decided_ms, r.decided_by, r.note, r.place_lat, r.place_lng, r.balance_min";
async function decorate(env, rows) {
  if (!rows.length)
    return rows;
  const sites = await activeSites(env), out = [], msgs = /* @__PURE__ */ new Map();
  const ids = rows.map((r) => r.id);
  for (let i = 0; i < ids.length; i += 90) {
    const part = ids.slice(i, i + 90);
    for (const m of (await env.DB.prepare(`SELECT req_id, ms, who, name, text FROM req_msgs WHERE req_id IN (${part.map(() => "?").join(",")}) ORDER BY ms`).bind(...part).all()).results)
      (msgs.get(m.req_id) || msgs.set(m.req_id, []).get(m.req_id)).push({ at: twDate(m.ms).slice(5) + " " + twClock(m.ms), who: m.who, name: m.name, text: m.text });
  }
  for (const r of rows) {
    const m = r.lat != null ? matchSite(sites, r.lat, r.lng) : null;
    const ms = msgs.get(r.id) || [];
    out.push({
      ...r,
      msgs: ms,
      waiting: ms.length > 0 && ms[ms.length - 1].who !== "emp",
      text: reqText(r),
      kindName: KIND_NAME[r.kind],
      statusName: STATUS_NAME[r.status],
      at: m && m.at ? m.at.name : null,
      check: r.kind === "out" ? await outCheck(env, sites, r) : null,
      lv: r.kind === "leave" && (r.status === "pending" || r.status === "approved") ? await leaveInfo(env, r) : null,
      created: twDate(r.created_ms) + " " + twClock(r.created_ms),
      decided: r.decided_ms ? twDate(r.decided_ms) + " " + twClock(r.decided_ms) : null
    });
  }
  return out;
}
__name(decorate, "decorate");
async function geocodePlace(env, place) {
  const key = siteKey(place);
  const site = key ? (await activeSites(env)).find((x) => siteKey(x.name) && (siteKey(x.name).includes(key) || key.includes(siteKey(x.name)))) : null;
  if (site)
    return { lat: site.lat, lng: site.lng, site: site.name };
  try {
    const r = await Promise.race([fetch(
      "https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=tw&accept-language=zh-TW&q=" + encodeURIComponent(place),
      { headers: { "User-Agent": "hys-attendance/1.0 (clockin.aa22156921.workers.dev)" } }
    ), new Promise((ok) => setTimeout(() => ok(null), 5e3))]);
    if (!r || !r.ok)
      return null;
    const j = await r.json();
    return j && j[0] ? { lat: Number(j[0].lat), lng: Number(j[0].lon) } : null;
  } catch (e) {
    return null;
  }
}
__name(geocodePlace, "geocodePlace");
async function geocodeAddr(addr) {
  const a = String(addr || "").replace(/\s/g, "").replace(/臺/g, "\u53F0");
  const tries = [[a, "\u9580\u724C"]];
  const cut = /* @__PURE__ */ __name((re, lv) => {
    const m = a.match(re);
    if (m && m[1] !== tries[tries.length - 1][0])
      tries.push([m[1], lv]);
  }, "cut");
  cut(/^(.*?弄)/, "\u5F04");
  cut(/^(.*?巷)/, "\u5DF7");
  cut(/^(.*?(?:段|路|街|大道))/, "\u8DEF\u6BB5");
  for (const [q, lv] of tries) {
    try {
      const r = await Promise.race([fetch(
        "https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=tw&accept-language=zh-TW&q=" + encodeURIComponent(q),
        { headers: { "User-Agent": "hys-attendance/1.0 (clockin.aa22156921.workers.dev)" } }
      ), new Promise((ok) => setTimeout(() => ok(null), 6e3))]);
      if (r && r.ok) {
        const j = await r.json();
        if (j && j[0])
          return { lat: Number(j[0].lat), lng: Number(j[0].lon), level: lv, q };
      }
    } catch (e) {
    }
  }
  return null;
}
__name(geocodeAddr, "geocodeAddr");
async function processSiteQueue(env) {
  const DB = env.DB, row = await DB.prepare("SELECT v FROM settings WHERE k = 'site_geo_queue'").first();
  const q = row ? JSON.parse(row.v || "[]") : [];
  if (!q.length)
    return;
  const left = [];
  for (const it of q) {
    const g = await geocodeAddr(it.addr);
    if (!g) {
      left.push({ ...it, fail: (it.fail || 0) + 1 });
      continue;
    }
    const r = g.level === "\u9580\u724C" ? 150 : g.level === "\u5F04" ? 250 : 400;
    await DB.prepare("INSERT INTO sites (name, lat, lng, radius, created_at) VALUES (?, ?, ?, ?, ?)").bind(it.name, g.lat, g.lng, r, (/* @__PURE__ */ new Date()).toISOString()).run();
    await audit(env, "AI\u81EA\u52D5\u4E0A\u50B3", "\u4F9D\u5730\u5740\u65B0\u589E\u5DE5\u5730", it.name + "\uFF5C" + it.addr + "\uFF5C\u5B9A\u4F4D\u5230" + g.level + "\uFF08" + g.lat.toFixed(6) + ", " + g.lng.toFixed(6) + "\uFF09\uFF0C\u7BC4\u570D " + r + "m\uFF0C\u8ACB\u5728\u5730\u5716\u78BA\u8A8D");
  }
  await DB.prepare("INSERT INTO settings (k, v) VALUES ('site_geo_queue', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(JSON.stringify(left.filter((x) => x.fail < 5))).run();
}
__name(processSiteQueue, "processSiteQueue");
var siteKey = /* @__PURE__ */ __name((n) => String(n || "").replace(/社區|大樓|大廈|管理委員會|公寓|\s/g, ""), "siteKey");
async function outCheck(env, sites, r) {
  const a = twMs(r.date, r.time), b = twMs(r.date, r.time_to || r.time), now = Date.now();
  if (now < a)
    return { level: "wait", text: "\u5C1A\u672A\u958B\u59CB" };
  const { results } = await env.DB.prepare("SELECT ms, lat, lng FROM pings WHERE emp_id = ? AND ms BETWEEN ? AND ? AND lat IS NOT NULL ORDER BY ms").bind(r.emp_id, a - 15 * 6e4, b + 15 * 6e4).all();
  if (!results.length)
    return { level: now > b ? "bad" : "wait", text: now > b ? "\u5916\u51FA\u671F\u9593\u6C92\u6709\u4EFB\u4F55\u5B9A\u4F4D\u7D00\u9304" : "\u5916\u51FA\u4E2D\uFF0C\u9084\u6C92\u6709\u5B9A\u4F4D" };
  if (r.place_lat != null) {
    const near = results.map((p) => ({ t: twClock(p.ms), d: Math.round(distanceM(r.place_lat, r.place_lng, p.lat, p.lng)) }));
    const hit = near.find((x) => x.d <= 500);
    if (hit)
      return { level: "ok", text: "\u6709\u5230 " + r.leave_type + "\uFF08" + hit.t + "\uFF0C" + hit.d + " \u516C\u5C3A\u5167\uFF09" };
    const best = near.reduce((m, x) => x.d < m.d ? x : m, near[0]);
    return { level: "bad", text: "\u5916\u51FA\u671F\u9593\u6C92\u6709\u5230 " + r.leave_type + "\uFF08\u6700\u8FD1\u4E00\u6B21 " + best.t + " \u8DDD\u96E2 " + (best.d >= 1e3 ? (best.d / 1e3).toFixed(1) + " \u516C\u91CC" : best.d + " \u516C\u5C3A") + "\uFF09" };
  }
  const key = siteKey(r.leave_type), target = key ? sites.find((x) => siteKey(x.name) && (siteKey(x.name).includes(key) || key.includes(siteKey(x.name)))) : null;
  const where = results.map((p) => {
    const m = matchSite(sites, p.lat, p.lng);
    return { t: twClock(p.ms), at: m.at ? m.at.name : null };
  });
  const summary = where.map((w) => w.t + " " + (w.at || "\u975E\u6848\u5834")).join("\u3001");
  if (target) {
    const hit = where.find((w) => w.at === target.name);
    return hit ? { level: "ok", text: "\u6709\u5230 " + target.name + "\uFF08" + hit.t + "\uFF09" } : { level: "bad", text: "\u7533\u5831\u5230 " + target.name + "\uFF0C\u4F46\u5B9A\u4F4D\u4E0D\u5728\u8A72\u8655\uFF1A" + summary };
  }
  return { level: "info", text: "\u5B9A\u4F4D\uFF1A" + summary };
}
__name(outCheck, "outCheck");
var LEAVE_LAW = [
  { re: /特休|特別休假/, key: "\u7279\u4F11", pay: 1, bal: true, law: "\u52DE\u57FA\u6CD5\xA738\uFF0C\u5929\u6578\u4F9D\u5E74\u8CC7" },
  { re: /補休|調休/, key: "\u88DC\u4F11", pay: 1, bal: true, law: "\u52DE\u57FA\u6CD5\xA732-1\uFF0C\u52A0\u73ED\u63DB\u88DC\u4F11" },
  { re: /家庭照顧/, key: "\u5BB6\u5EAD\u7167\u9867\u5047", pay: 0, days: 7, law: "\u6027\u5E73\u6CD5\xA720\uFF0C\u4E00\u5E74 7 \u5929\uFF0C\u4F75\u5165\u4E8B\u5047\u8A08\u7B97" },
  { re: /事假/, key: "\u4E8B\u5047", pay: 0, days: 14, law: "\u52DE\u5DE5\u8ACB\u5047\u898F\u5247\xA77\uFF0C\u4E00\u5E74 14 \u5929\uFF0C\u4E0D\u7D66\u85AA" },
  { re: /生理/, key: "\u751F\u7406\u5047", pay: 0.5, month: 1, law: "\u6027\u5E73\u6CD5\xA714\uFF0C\u6BCF\u6708 1 \u5929\uFF0C\u534A\u85AA\uFF1B\u4E00\u5E74\u524D 3 \u5929\u4E0D\u4F75\u5165\u75C5\u5047" },
  { re: /公傷/, key: "\u516C\u50B7\u75C5\u5047", pay: 1, law: "\u52DE\u57FA\u6CD5\xA759\uFF0C\u4F9D\u5BE6\u969B\u9700\u8981\uFF0C\u5DE5\u8CC7\u7167\u7D66" },
  { re: /病假/, key: "\u75C5\u5047", pay: 0.5, days: 30, law: "\u52DE\u5DE5\u8ACB\u5047\u898F\u5247\xA74\uFF0C\u672A\u4F4F\u9662\u4E00\u5E74 30 \u5929\uFF0C30 \u5929\u5167\u534A\u85AA" },
  { re: /婚/, key: "\u5A5A\u5047", pay: 1, days: 8, law: "\u52DE\u5DE5\u8ACB\u5047\u898F\u5247\xA72\uFF0C8 \u5929\uFF0C\u5DE5\u8CC7\u7167\u7D66" },
  { re: /喪/, key: "\u55AA\u5047", pay: 1, days: 8, law: "\u52DE\u5DE5\u8ACB\u5047\u898F\u5247\xA73\uFF0C\u4F9D\u89AA\u5C6C 3\uFF0F6\uFF0F8 \u5929\uFF0C\u5DE5\u8CC7\u7167\u7D66" },
  { re: /產檢/, key: "\u7522\u6AA2\u5047", pay: 1, days: 7, law: "\u6027\u5E73\u6CD5\xA715\uFF0C7 \u5929\uFF0C\u5DE5\u8CC7\u7167\u7D66" },
  { re: /陪產/, key: "\u966A\u7522\u6AA2\u53CA\u966A\u7522\u5047", pay: 1, days: 7, law: "\u6027\u5E73\u6CD5\xA715\uFF0C7 \u5929\uFF0C\u5DE5\u8CC7\u7167\u7D66" },
  { re: /產假/, key: "\u7522\u5047", pay: 1, days: 56, law: "\u52DE\u57FA\u6CD5\xA750\uFF0C8 \u9031\uFF1B\u4EFB\u8077\u672A\u6EFF 6 \u500B\u6708\u534A\u85AA" },
  { re: /公假/, key: "\u516C\u5047", pay: 1, law: "\u52DE\u5DE5\u8ACB\u5047\u898F\u5247\xA78\uFF0C\u4F9D\u5BE6\u969B\u9700\u8981\uFF0C\u5DE5\u8CC7\u7167\u7D66" }
];
var LEAVE_HOLIDAYS = /* @__PURE__ */ new Set([
  "2026-01-01",
  "2026-02-15",
  "2026-02-16",
  "2026-02-17",
  "2026-02-18",
  "2026-02-19",
  "2026-02-20",
  "2026-02-27",
  "2026-02-28",
  "2026-04-03",
  "2026-04-04",
  "2026-04-05",
  "2026-04-06",
  "2026-05-01",
  "2026-06-19",
  "2026-09-25",
  "2026-09-28",
  "2026-10-09",
  "2026-10-10",
  "2026-10-25",
  "2026-10-26",
  "2026-12-25",
  "2027-01-01",
  "2027-02-04",
  "2027-02-05",
  "2027-02-08",
  "2027-02-09",
  "2027-02-10",
  "2027-03-01",
  "2027-04-05",
  "2027-04-06",
  "2027-04-30",
  "2027-06-09",
  "2027-09-15",
  "2027-09-28",
  "2027-10-11",
  "2027-10-25",
  "2027-12-24",
  "2027-12-31"
]);
async function isGuard(env, empId) {
  const t = await env.DB.prepare("SELECT (SELECT title FROM profiles WHERE emp_id = ?1) AS a, (SELECT s.title FROM employees e JOIN staff s ON s.uid = e.nueip_uid WHERE e.id = ?1) AS b").bind(empId).first() || {};
  return /保全/.test((t.a || "") + " " + (t.b || ""));
}
__name(isGuard, "isGuard");
function leaveLaw(type) {
  return LEAVE_LAW.find((x) => x.re.test(String(type || ""))) || null;
}
__name(leaveLaw, "leaveLaw");
var hm = /* @__PURE__ */ __name((t) => {
  const [h, m] = String(t).split(":").map(Number);
  return h * 60 + m;
}, "hm");
var overlap = /* @__PURE__ */ __name((a1, a2, b1, b2) => Math.max(0, Math.min(a2, b2) - Math.max(a1, b1)), "overlap");
async function leaveMinutes(env, r) {
  const to = r.date_to || r.date;
  const sch = (await env.DB.prepare("SELECT s.date, sh.start, sh.end FROM schedule s JOIN shifts sh ON sh.code = s.shift_code WHERE s.emp_id = ? AND s.date BETWEEN ? AND ?").bind(r.emp_id, r.date, to).all()).results;
  const byDate = Object.fromEntries(sch.map((x) => [x.date, x]));
  const useSched = sch.length > 0, days = [], guard = await isGuard(env, r.emp_id), dayLen = guard ? 600 : 480;
  for (let d = r.date; d <= to; d = addDays(d, 1)) {
    let m = 0;
    if (useSched) {
      const s = byDate[d];
      if (!s)
        continue;
      const a = hm(s.start);
      let b = hm(s.end);
      if (b <= a)
        b += 1440;
      if (r.time) {
        const t1 = hm(r.time);
        let t2 = hm(r.time_to);
        if (t2 <= t1)
          t2 += 1440;
        m = Math.min(dayLen, overlap(a, b, t1, t2) + overlap(a, b, t1 + 1440, t2 + 1440));
      } else
        m = dayLen;
    } else {
      const wd = (/* @__PURE__ */ new Date(d + "T00:00:00Z")).getUTCDay();
      if (wd === 0 || wd === 6 || LEAVE_HOLIDAYS.has(d))
        continue;
      m = r.time ? overlap(540, 1080, hm(r.time), hm(r.time_to)) - overlap(720, 780, hm(r.time), hm(r.time_to)) : 480;
    }
    if (m > 0)
      days.push({ d, m, full: useSched ? dayLen : 480 });
  }
  return {
    min: days.reduce((t, x) => t + x.m, 0),
    days: days.length,
    dayEq: Math.round(days.reduce((t, x) => t + Math.min(1, x.m / x.full), 0) * 100) / 100,
    basis: useSched ? guard ? "\u4F9D\u73ED\u8868\uFF0C\u4FDD\u5168\u4E00\u5929 10 \u5C0F\u6642" : "\u4F9D\u73ED\u8868\uFF0C\u4E00\u5929 8 \u5C0F\u6642" : "\u7121\u73ED\u8868\uFF0C\u4F9D 09:00\u201318:00\uFF08\u4E00\u5929 8 \u5C0F\u6642\uFF09"
  };
}
__name(leaveMinutes, "leaveMinutes");
async function hasOwnAL(env, empId) {
  if (!empId)
    return false;
  const pf = await env.DB.prepare("SELECT hire_date FROM profiles WHERE emp_id = ?").bind(empId).first();
  return !!(pf && DATE_RE.test(pf.hire_date || ""));
}
__name(hasOwnAL, "hasOwnAL");
async function leaveBalRow(env, empNo, key, date, empId) {
  if (!empNo)
    return null;
  if (key === "\u7279\u4F11" && await hasOwnAL(env, empId))
    return null;
  return await env.DB.prepare(`SELECT rowid AS rid, leave_type, year, period_start, period_end, grant_min, used_min, remain_min FROM leave_balance
      WHERE UPPER(emp_no) = UPPER(?) AND leave_type LIKE ? AND (period_start IS NULL OR period_start <= ?) AND (period_end IS NULL OR period_end >= ?)
      ORDER BY period_end DESC LIMIT 1`).bind(empNo, key + "%", date, date).first();
}
__name(leaveBalRow, "leaveBalRow");
function addMonths(date, n) {
  const [y, m, d] = date.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1 + n, 1));
  const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
  t.setUTCDate(Math.min(d, last));
  return t.toISOString().slice(0, 10);
}
__name(addMonths, "addMonths");
function alPeriod(hire, date) {
  if (!DATE_RE.test(hire || "") || date < hire)
    return null;
  const half = addMonths(hire, 6), one = addMonths(hire, 12);
  if (date < half)
    return { start: hire, end: addDays(half, -1), days: 0, label: "\u672A\u6EFF 6 \u500B\u6708" };
  if (date < one)
    return { start: half, end: addDays(one, -1), days: 3, label: "\u6EFF 6 \u500B\u6708" };
  let n = 1;
  while (addMonths(hire, 12 * (n + 1)) <= date)
    n++;
  const days = n < 2 ? 7 : n < 3 ? 10 : n < 5 ? 14 : n < 10 ? 15 : Math.min(30, 15 + (n - 9));
  return { start: addMonths(hire, 12 * n), end: addDays(addMonths(hire, 12 * (n + 1)), -1), days, label: "\u6EFF " + n + " \u5E74" };
}
__name(alPeriod, "alPeriod");
async function profileAL(env, empId, date, exceptId) {
  const pf = await env.DB.prepare("SELECT hire_date, al_used, updated_ms FROM profiles WHERE emp_id = ?").bind(empId).first();
  if (!pf)
    return null;
  const p = alPeriod(pf.hire_date, date);
  if (!p)
    return null;
  const filled = pf.updated_ms ? twDate(pf.updated_ms) : null;
  const selfIn = filled && filled >= p.start && filled <= p.end;
  const self = selfIn ? Number(pf.al_used) || 0 : 0, since = selfIn ? filled : p.start;
  let sys = 0;
  for (const r of (await env.DB.prepare(`SELECT id, emp_id, date, date_to, time, time_to FROM requests WHERE emp_id = ? AND kind = 'leave' AND status = 'approved' AND id <> ? AND leave_type LIKE '%\u7279%' AND date BETWEEN ? AND ?`).bind(empId, exceptId || 0, since, p.end).all()).results)
    sys += (await leaveMinutes(env, r)).dayEq;
  sys = Math.round(sys * 100) / 100;
  const defer = Number((await env.DB.prepare("SELECT SUM(days) AS d FROM al_settle WHERE emp_id = ? AND action = 'defer' AND carry_start = ?").bind(empId, p.start).first() || {}).d) || 0;
  return { hire: pf.hire_date, entitled: p.days, start: p.start, end: p.end, period: p.start + "\uFF5E" + p.end, label: p.label, filled, self, selfIn, sys, defer, remain: Math.round((p.days + defer - self - sys) * 100) / 100 };
}
__name(profileAL, "profileAL");
async function alDue(env) {
  const today = twDate(Date.now()), out = [];
  const rows = (await env.DB.prepare(`SELECT e.id, e.name, e.emp_no, pf.hire_date, pf.updated_ms FROM employees e JOIN profiles pf ON pf.emp_id = e.id WHERE e.active = 1 AND pf.hire_date IS NOT NULL`).all()).results;
  for (const r of rows) {
    const cur = alPeriod(r.hire_date, today);
    if (!cur)
      continue;
    const prev = alPeriod(r.hire_date, addDays(cur.start, -1));
    if (!prev || !prev.days)
      continue;
    const filled = r.updated_ms ? twDate(r.updated_ms) : null;
    if (!filled || filled > prev.end)
      continue;
    if (await env.DB.prepare("SELECT 1 FROM al_settle WHERE emp_id = ? AND period_start = ?").bind(r.id, prev.start).first())
      continue;
    const a = await profileAL(env, r.id, prev.end, 0);
    if (!a || a.remain <= 0)
      continue;
    out.push({ emp_id: r.id, name: r.name, emp_no: r.emp_no, hire: r.hire_date, period_start: prev.start, period_end: prev.end, entitled: a.entitled + a.defer, used: Math.round((a.self + a.sys) * 100) / 100, unused: a.remain, defer: a.defer, canDefer: a.defer === 0, next: cur.start + "\uFF5E" + cur.end });
  }
  return out;
}
__name(alDue, "alDue");
var dd = /* @__PURE__ */ __name((n) => Math.round(n * 100) / 100 + " \u5929", "dd");
var balTxt = /* @__PURE__ */ __name((key, min, guard) => key === "\u7279\u4F11" ? Math.round(min / 480 * 100) / 100 + " \u5929" : hrs(min), "balTxt");
var hrs = /* @__PURE__ */ __name((m) => {
  const h = Math.round(m / 6) / 10;
  return (h % 1 ? h.toFixed(1) : String(h)) + " \u5C0F\u6642";
}, "hrs");
async function leaveInfo(env, r) {
  const law = leaveLaw(r.leave_type), e = await env.DB.prepare("SELECT emp_no FROM employees WHERE id = ?").bind(r.emp_id).first() || {};
  const mins = await leaveMinutes(env, r);
  if (r.status === "approved" && r.balance_min != null && !(law && law.bal)) {
    mins.min = r.balance_min;
    mins.basis = "\u6838\u51C6\u6642\u8A08\u5165";
  }
  const lines = [], warn = [];
  lines.push("\u8A08\u5165 " + hrs(mins.min) + "\uFF08" + mins.basis + "\uFF09");
  if (!law) {
    lines.push("\u5047\u5225\u300C" + r.leave_type + "\u300D\u4E0D\u5728\u52DE\u57FA\u6CD5\u5047\u5225\u8868\uFF0C\u8ACB\u4EBA\u5DE5\u78BA\u8A8D");
    return { min: mins.min, text: lines.join("\uFF5C"), warn: true };
  }
  lines.push(law.pay === 1 ? "\u5DE5\u8CC7\u7167\u7D66" : law.pay === 0 ? "\u4E0D\u7D66\u85AA" : "\u534A\u85AA");
  if (law.bal) {
    const row = await leaveBalRow(env, e.emp_no, law.key, r.date, r.emp_id);
    if (r.status === "approved") {
      if (row)
        lines.push(r.balance_min > 0 ? "\u5DF2\u6263\uFF0C" + law.key + "\u5269 " + balTxt(law.key, row.remain_min ?? 0, await isGuard(env, r.emp_id)) : "\u6838\u51C6\u6642\u7121\u9918\u984D\u8CC7\u6599\uFF0C\u672A\u6263");
      else if (law.key === "\u7279\u4F11" && r.balance_min > 0) {
        const a = await profileAL(env, r.emp_id, r.date, 0);
        lines.push("\u5DF2\u8A08\u5165\u7279\u4F11\uFF08" + dd(mins.dayEq) + "\uFF09" + (a ? "\uFF0C\u4F9D\u4EBA\u54E1\u8CC7\u6599\u8868\u5269 " + dd(a.remain) : ""));
      } else
        lines.push("\u6838\u51C6\u6642\u7121\u9918\u984D\u8CC7\u6599\uFF0C\u672A\u6263");
    } else if (!row && law.key === "\u7279\u4F11") {
      const a = await profileAL(env, r.emp_id, r.date, r.id);
      if (!a) {
        lines.push("\u4EBA\u54E1\u8CC7\u6599\u8868\u9084\u6C92\u6709\u5230\u8077\u65E5\uFF0C\u7121\u6CD5\u7B97\u7279\u4F11\u9918\u984D");
        warn.push(1);
      } else {
        const left = a.remain - mins.dayEq;
        lines.push("\u7279\u4F11\uFF08\u52DE\u57FA\u6CD5\xA738 \u9031\u5E74\u5236\uFF09\uFF1A\u5230\u8077 " + a.hire + "\uFF0C" + a.label + "\uFF0C\u672C\u5E74\u5EA6 " + a.period + " \u6CD5\u5B9A " + a.entitled + " \u5929\uFF0C" + (a.selfIn ? "\u8CC7\u6599\u8868\u81EA\u586B\u5DF2\u4F11 " + dd(a.self) + "\uFF0C" : "") + (a.defer ? "\u4E0A\u5E74\u5EA6\u905E\u5EF6 " + dd(a.defer) + "\uFF0C" : "") + "\u7CFB\u7D71\u5DF2\u6838\u51C6 " + dd(a.sys) + "\uFF0C\u672C\u6B21 " + dd(mins.dayEq) + "\uFF0C\u6838\u51C6\u5F8C\u5269 " + dd(left));
        if (left < 0) {
          lines.push("\u26A0 \u7279\u4F11\u4E0D\u8DB3");
          warn.push(1);
        }
      }
    } else if (!row) {
      lines.push("\u7121" + law.key + "\u9918\u984D\u8CC7\u6599\uFF0C\u6838\u51C6\u5F8C\u4E0D\u6263");
      warn.push(1);
    } else {
      const g = await isGuard(env, r.emp_id), left = (row.remain_min ?? 0) - mins.min;
      lines.push(law.key + "\u9918\u984D " + balTxt(law.key, row.remain_min ?? 0, g) + "\uFF0C\u672C\u6B21 " + (law.key === "\u7279\u4F11" ? dd(mins.dayEq) : hrs(mins.min)) + "\uFF0C\u6838\u51C6\u5F8C\u5269 " + balTxt(law.key, left, g));
      if (left < 0) {
        lines.push("\u26A0 \u9918\u984D\u4E0D\u8DB3");
        warn.push(1);
      }
    }
  } else if (law.days || law.month) {
    const y = r.date.slice(0, 4), mo = r.date.slice(0, 7);
    const used = (await env.DB.prepare(`SELECT leave_type, date, COALESCE(balance_min, 0) AS m FROM requests WHERE emp_id = ? AND kind = 'leave' AND status = 'approved' AND id <> ? AND substr(date, 1, 4) = ?`).bind(r.emp_id, r.id || 0, y).all()).results.filter((x) => {
      const l = leaveLaw(x.leave_type);
      return l && (l.key === law.key || law.key === "\u4E8B\u5047" && l.key === "\u5BB6\u5EAD\u7167\u9867\u5047");
    });
    const sum = /* @__PURE__ */ __name((list) => list.reduce((t, x) => t + x.m, 0), "sum");
    if (law.month) {
      const um = sum(used.filter((x) => x.date.slice(0, 7) === mo));
      lines.push("\u672C\u6708\u5DF2\u8ACB " + hrs(um) + "\uFF08\u6BCF\u6708 1 \u5929\uFF09");
      if (um > 0 && r.status !== "approved") {
        lines.push("\u26A0 \u672C\u6708\u5DF2\u8ACB\u904E");
        warn.push(1);
      }
    } else
      lines.push("\u4ECA\u5E74" + (law.key === "\u4E8B\u5047" ? "\u4E8B\u5047\uFF08\u542B\u5BB6\u5EAD\u7167\u9867\u5047\uFF09" : "") + "\u5DF2\u8ACB " + hrs(sum(used)) + "\uFF08\u6CD5\u5B9A " + law.days + " \u5929\uFF09");
  }
  lines.push(law.law);
  return { min: mins.min, text: lines.join("\uFF5C"), warn: warn.length > 0 };
}
__name(leaveInfo, "leaveInfo");
async function leaveApply(env, r) {
  const law = leaveLaw(r.leave_type), { min } = await leaveMinutes(env, r);
  const e = await env.DB.prepare("SELECT emp_no, name FROM employees WHERE id = ?").bind(r.emp_id).first() || {};
  let counted = min, note = "\u8A08\u5165 " + hrs(min);
  if (law && law.bal) {
    const row = await leaveBalRow(env, e.emp_no, law.key, r.date, r.emp_id);
    if (row && min > 0) {
      await env.DB.prepare("UPDATE leave_balance SET used_min = COALESCE(used_min, 0) + ?, remain_min = CASE WHEN remain_min IS NULL THEN NULL ELSE remain_min - ? END WHERE rowid = ?").bind(min, min, row.rid).run();
      const g = await isGuard(env, r.emp_id);
      note = "\u6263 " + row.leave_type + " " + balTxt(law.key, min, g) + "\uFF08" + (row.period_start || "") + "\uFF5E" + (row.period_end || "") + "\uFF09\uFF0C\u5269 " + balTxt(law.key, (row.remain_min ?? 0) - min, g);
    } else if (law.key === "\u7279\u4F11" && min > 0 && await profileAL(env, r.emp_id, r.date, r.id)) {
      const a = await profileAL(env, r.emp_id, r.date, r.id), { dayEq } = await leaveMinutes(env, r);
      note = "\u7279\u4F11\u4F9D\u4EBA\u54E1\u8CC7\u6599\u8868\u8A08\u5165 " + dd(dayEq) + "\uFF0C\u5269 " + dd(a.remain - dayEq);
    } else {
      counted = 0;
      note = "\u7121" + law.key + "\u9918\u984D\u8CC7\u6599\uFF0C\u672A\u6263\uFF08\u8A08 " + hrs(min) + "\uFF09";
    }
  }
  await env.DB.prepare("UPDATE requests SET balance_min = ? WHERE id = ?").bind(counted, r.id).run();
  await audit(env, "\u7CFB\u7D71\u81EA\u52D5\u8A08\u7B97", "\u8ACB\u5047\u8A08\u5165", (e.name || "") + "\uFF5C" + reqText(r) + "\uFF5C" + note);
}
__name(leaveApply, "leaveApply");
async function leaveRefund(env, r, actor) {
  const law = leaveLaw(r.leave_type), e = await env.DB.prepare("SELECT emp_no, name FROM employees WHERE id = ?").bind(r.emp_id).first() || {};
  let note = "";
  if (law && law.bal && r.balance_min > 0) {
    const row = await leaveBalRow(env, e.emp_no, law.key, r.date, r.emp_id);
    if (row) {
      await env.DB.prepare("UPDATE leave_balance SET used_min = MAX(COALESCE(used_min, 0) - ?, 0), remain_min = CASE WHEN remain_min IS NULL THEN NULL ELSE remain_min + ? END WHERE rowid = ?").bind(r.balance_min, r.balance_min, row.rid).run();
      note = "\uFF5C\u9000\u56DE " + row.leave_type + " " + balTxt(law.key, r.balance_min, await isGuard(env, r.emp_id));
    } else
      note = law.key === "\u7279\u4F11" ? "\uFF5C\u7279\u4F11\u4F9D\u4EBA\u54E1\u8CC7\u6599\u8868\u8A08\u7B97\uFF0C\u64A4\u92B7\u5F8C\u81EA\u52D5\u56DE\u88DC" : "\uFF5C\u627E\u4E0D\u5230\u539F\u9918\u984D\u671F\u9593\uFF0C\u672A\u9000\u56DE " + hrs(r.balance_min) + "\uFF0C\u8ACB\u4EBA\u5DE5\u8655\u7406";
  }
  await audit(env, actor, "\u64A4\u92B7\u8ACB\u5047", (e.name || "") + "\uFF5C" + reqText(r) + note);
  return note;
}
__name(leaveRefund, "leaveRefund");
async function leaveTypeFor(env, emp, type) {
  const base = type.replace(/[（(]保全[)）]$/, "");
  const t = await env.DB.prepare("SELECT (SELECT title FROM profiles WHERE emp_id = ?) AS a, (SELECT title FROM staff WHERE uid = ?) AS b").bind(emp.id, emp.nueip_uid || "").first() || {};
  if (!/保全/.test((t.a || "") + (t.b || "")))
    return base;
  const g = await env.DB.prepare("SELECT name FROM leave_types WHERE name IN (?, ?)").bind(base + "(\u4FDD\u5168)", base + "\uFF08\u4FDD\u5168\uFF09").first();
  return g ? g.name : base;
}
__name(leaveTypeFor, "leaveTypeFor");
async function apiLeaveHint(req, env, url) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active)
    return json({ error: "\u8ACB\u5148\u7D81\u5B9A" }, 401);
  const q = url.searchParams, type = String(q.get("type") || ""), from = q.get("from") || "", to = q.get("to") || from;
  if (!DATE_RE.test(from) || !DATE_RE.test(to) || to < from)
    return json({ text: "" });
  const r = { id: 0, emp_id: emp.id, status: "pending", date: from, date_to: to, time: q.get("allDay") === "1" ? null : q.get("time"), time_to: q.get("allDay") === "1" ? null : q.get("time_to"), leave_type: type };
  if (r.time && !(TIME_RE.test(r.time) && TIME_RE.test(r.time_to || "")))
    return json({ text: "" });
  const law = leaveLaw(type), m = await leaveMinutes(env, r), parts = ["\u9019\u6B21\u8A08 " + m.dayEq + " \u5929"];
  let warn = false;
  if (!law)
    return json({ text: parts[0] });
  if (law.key === "\u7279\u4F11") {
    const row = await leaveBalRow(env, emp.emp_no, "\u7279\u4F11", from, emp.id);
    if (row) {
      const g = await isGuard(env, emp.id), left = (row.remain_min ?? 0) - m.min;
      parts.push("\u7279\u4F11\u5269 " + balTxt("\u7279\u4F11", row.remain_min ?? 0, g) + "\uFF0C\u8ACB\u5B8C\u5269 " + balTxt("\u7279\u4F11", left, g));
      warn = left < 0;
    } else {
      const a = await profileAL(env, emp.id, from, 0);
      if (a) {
        const left = Math.round((a.remain - m.dayEq) * 100) / 100;
        parts.push("\u7279\u4F11\u5269 " + dd(a.remain) + "\uFF0C\u8ACB\u5B8C\u5269 " + dd(left));
        warn = left < 0;
      } else
        parts.push("\u9084\u6C92\u6709\u7279\u4F11\u8CC7\u6599\uFF0C\u8ACB\u6D3D\u7BA1\u7406\u8655");
    }
  } else if (law.days || law.month) {
    let u = 0;
    for (const x of (await env.DB.prepare(`SELECT id, emp_id, date, date_to, time, time_to, leave_type FROM requests WHERE emp_id = ? AND kind = 'leave' AND status = 'approved' AND substr(date, 1, ?) = ?`).bind(emp.id, law.month ? 7 : 4, law.month ? from.slice(0, 7) : from.slice(0, 4)).all()).results) {
      const l = leaveLaw(x.leave_type);
      if (l && (l.key === law.key || law.key === "\u4E8B\u5047" && l.key === "\u5BB6\u5EAD\u7167\u9867\u5047"))
        u += (await leaveMinutes(env, x)).dayEq;
    }
    u = Math.round(u * 100) / 100;
    const lim = law.month || law.days;
    parts.push((law.month ? "\u672C\u6708" : "\u4ECA\u5E74") + "\u5DF2\u8ACB " + u + " \u5929\uFF0F\u6CD5\u5B9A " + lim + " \u5929");
    warn = u + m.dayEq > lim;
  }
  parts.push(law.pay === 1 ? "\u5DE5\u8CC7\u7167\u7D66" : law.pay === 0 ? "\u4E0D\u7D66\u85AA" : "\u534A\u85AA");
  return json({ text: parts.join("\uFF5C"), warn });
}
__name(apiLeaveHint, "apiLeaveHint");
var ATT_DEF = { grace: 30, report: 45, after: 60, outRep: 120, lateOut: 60, absentFrom: "2026-12-01" };
async function attParams(env) {
  const r = await env.DB.prepare("SELECT v FROM settings WHERE k = 'att_rule'").first();
  try {
    return { ...ATT_DEF, ...r ? JSON.parse(r.v) : {} };
  } catch (e) {
    return { ...ATT_DEF };
  }
}
__name(attParams, "attParams");
async function monthlyPay(env, emp) {
  const ps = await env.DB.prepare("SELECT base, daily, period FROM pay_struct WHERE name = ? ORDER BY period DESC LIMIT 1").bind(baseName(emp.name)).first();
  if (ps && ps.base)
    return { month: ps.base, src: "\u85AA\u8CC7\u7D50\u69CB " + ps.period + " \u6708\u85AA" };
  if (ps && ps.daily)
    return { month: ps.daily * 30, src: "\u85AA\u8CC7\u7D50\u69CB " + ps.period + " \u65E5\u85AA \xD7 30" };
  const pp = emp.emp_no ? await env.DB.prepare("SELECT pay_type, base, daily, hourly FROM pay_profile WHERE UPPER(emp_no) = UPPER(?)").bind(emp.emp_no).first() : null;
  if (pp) {
    if (pp.pay_type === "\u65E5\u85AA" && pp.daily)
      return { month: pp.daily * 30, src: "\u85AA\u8CC7\u6A94\u65E5\u85AA \xD7 30" };
    if (pp.pay_type === "\u6642\u85AA" && pp.hourly)
      return { month: pp.hourly * 8 * 30, src: "\u85AA\u8CC7\u6A94\u6642\u85AA \xD7 8 \xD7 30" };
    if (pp.base)
      return { month: pp.base, src: "\u85AA\u8CC7\u6A94\u6708\u85AA" };
  }
  return null;
}
__name(monthlyPay, "monthlyPay");
function otPayOf(perHour, mins, dayType) {
  const h = mins / 60, seg = /* @__PURE__ */ __name((a, b) => Math.max(0, Math.min(h, b) - a), "seg");
  if (dayType === "holiday")
    return perHour * h * 2;
  if (dayType === "rest")
    return perHour * (seg(0, 2) * 4 / 3 + seg(2, 8) * 5 / 3 + seg(8, 12) * 8 / 3);
  return perHour * (seg(0, 2) * 4 / 3 + seg(2, 12) * 5 / 3);
}
__name(otPayOf, "otPayOf");
async function attMonth(env, month, scope) {
  const DB = env.DB, P = await attParams(env), from = month + "-01";
  const last = addDays(addDays(from, 32).slice(0, 8) + "01", -1), yest = addDays(twDate(Date.now()), -1), to = last < yest ? last : yest;
  if (to < from)
    return { params: P, rows: [], people: [] };
  const emps = (await DB.prepare("SELECT id, name, emp_no, nueip_uid, supervisor, viewer, active, created_at FROM employees WHERE active = 1 OR EXISTS (SELECT 1 FROM pings p WHERE p.emp_id = employees.id AND p.ms BETWEEN ? AND ?) ORDER BY name").bind(twMs(from, "00:00"), twMs(to, "23:59")).all()).results;
  const monthEnd = addDays(addDays(from, 32).slice(0, 8) + "01", -1);
  const schedLive = (await DB.prepare("SELECT COUNT(*) AS n FROM schedule WHERE date BETWEEN ? AND ?").bind(from, monthEnd).first()).n > 0;
  const noSched = [];
  const em = await employmentMap(env);
  const reviews = new Map((await DB.prepare("SELECT * FROM att_review WHERE date BETWEEN ? AND ?").bind(from, to).all()).results.map((r) => [r.emp_id + "|" + r.date + "|" + r.kind, r]));
  const nAll = await nueipPunches(env, addDays(from, -1), to), impM = await nueipImports(env, addDays(from, -1));
  const sib = await empSiblings(env), roll = await rollCalls(env, from, to), doneNo = /* @__PURE__ */ new Set(), sitesA = await activeSites(env);
  emps.sort((a, b) => (b.nueip_uid ? 1 : 0) - (a.nueip_uid ? 1 : 0) || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  const rows = [], people = [];
  for (const e of emps) {
    const no = e.emp_no ? String(e.emp_no).trim().toUpperCase() : "";
    if (no) {
      if (doneNo.has(no))
        continue;
      doneNo.add(no);
    }
    const G = sib.get(e.id) || { ids: [e.id], names: [baseName(e.name)] }, idsJ = JSON.stringify(G.ids);
    const sup = await supReason(DB, e);
    const sched = (await DB.prepare("SELECT s.date, sh.start, sh.end FROM schedule s JOIN shifts sh ON sh.code = s.shift_code WHERE s.emp_id IN (SELECT value FROM json_each(?)) AND s.date BETWEEN ? AND ? GROUP BY s.date").bind(idsJ, from, to).all()).results;
    if (!sup && schedLive && e.active === 1) {
      const any = await DB.prepare("SELECT 1 FROM schedule WHERE emp_id = ? AND date BETWEEN ? AND ? LIMIT 1").bind(e.id, from, monthEnd).first();
      if (!any) {
        const st = await DB.prepare("SELECT s.title, s.dept_name FROM staff s WHERE s.uid = ?").bind(e.nueip_uid || "").first() || {};
        const lp = await DB.prepare("SELECT MAX(ms) AS ms FROM pings WHERE emp_id = ?").bind(e.id).first();
        noSched.push({ id: e.id, name: e.name, emp_no: e.emp_no, title: st.title || "", dept: st.dept_name || "", last: lp && lp.ms ? twDate(lp.ms) : "" });
      }
    }
    if (scope === "sup" && !sup)
      continue;
    if (!sup && !sched.length)
      continue;
    const first = await DB.prepare("SELECT MIN(ms) AS ms FROM pings WHERE emp_id IN (SELECT value FROM json_each(?))").bind(idsJ).first();
    const bound = await DB.prepare("SELECT MIN(bound_at) AS b FROM devices WHERE emp_id IN (SELECT value FROM json_each(?))").bind(idsJ).first();
    let start = first && first.ms ? twDate(first.ms) : bound && bound.b ? String(bound.b).slice(0, 10) : null;
    if (!start && no && sched.length && to >= NUEIP_CMP_FROM)
      start = NUEIP_CMP_FROM > from ? NUEIP_CMP_FROM : from;
    if (!start || start > to)
      continue;
    if (start < from)
      start = from;
    const days = sched.length ? sched.filter((s) => s.date >= start).map((s) => ({ date: s.date, T: s.start, E: s.end, basis: "\u73ED\u8868" })) : (() => {
      const out = [];
      for (let d = start; d <= to; d = addDays(d, 1)) {
        const wd = (/* @__PURE__ */ new Date(d + "T00:00:00Z")).getUTCDay();
        if (wd && wd !== 6 && !LEAVE_HOLIDAYS.has(d))
          out.push({ date: d, T: "09:00", E: "18:00", basis: "\u7121\u73ED\u8868\uFF0C\u5E79\u90E8 09:00\u201318:00" });
      }
      return out;
    })();
    for (let i = days.length - 1; i >= 0; i--)
      if (resignedOn(em, e.id, days[i].date))
        days.splice(i, 1);
    if (e.emp_no) {
      for (let i = days.length - 1; i >= 0; i--)
        if (days[i].date >= NUEIP_CMP_FROM && !((impM.get(days[i].date) || 0) >= twMs(addDays(days[i].date, 1), "00:00")))
          days.splice(i, 1);
    }
    if (!days.length)
      continue;
    const aMs = twMs(days[0].date, "00:00") - 6 * 36e5, bMs = twMs(addDays(days[days.length - 1].date, 1), "23:59");
    const ins = (await DB.prepare("SELECT p.ms, p.lat, p.lng, (e.roam OR e.auto_ping) AS r FROM pings p JOIN employees e ON e.id = p.emp_id WHERE p.emp_id IN (SELECT value FROM json_each(?)) AND p.kind = 'in' AND p.lat IS NOT NULL AND p.ms BETWEEN ? AND ?").bind(idsJ, aMs, bMs).all()).results.filter((x) => punchCounts(x, sitesA)).map((x) => ({ ms: x.ms, src: "\u6253\u5361" }));
    const outs = (await DB.prepare("SELECT p.ms, p.lat, p.lng, (e.roam OR e.auto_ping) AS r FROM pings p JOIN employees e ON e.id = p.emp_id WHERE p.emp_id IN (SELECT value FROM json_each(?)) AND p.kind = 'out' AND p.lat IS NOT NULL AND p.ms BETWEEN ? AND ?").bind(idsJ, aMs, bMs + 12 * 36e5).all()).results.filter((x) => punchCounts(x, sitesA)).map((x) => x.ms);
    for (const x of (await DB.prepare("SELECT kind, io, status, date, time, time_to, created_ms FROM requests WHERE emp_id IN (SELECT value FROM json_each(?)) AND kind IN ('punch', 'out') AND status IN ('approved', 'pending') AND date BETWEEN ? AND ?").bind(idsJ, addDays(from, -1), addDays(to, 1)).all()).results) {
      const tag = (x.kind === "out" ? "\u5916\u51FA" : "\u88DC\u5361") + (x.status === "pending" ? "\u5F85\u5BE9" : "");
      if (x.kind === "out") {
        if (x.time)
          ins.push({ ms: twMs(x.date, x.time), src: tag });
        if (x.time_to)
          outs.push(twMs(x.date, x.time_to) + (x.time && x.time_to < x.time ? 864e5 : 0));
      } else if (x.io === "in")
        ins.push({ ms: twMs(x.date, x.time), src: tag, cms: x.created_ms || null });
      else
        outs.push(twMs(x.date, x.time));
    }
    const nIns = [], nOuts = [], nTxt = /* @__PURE__ */ new Map();
    if (no)
      for (const d of days) {
        const x = nAll.get(d.date + "|" + no);
        if (!x)
          continue;
        const a = nueipMs(d.date, x.nueip_in), z = nueipMs(d.date, x.nueip_out);
        if (a != null)
          nIns.push({ ms: a, src: "\u4EBA\u6613" });
        if (z != null)
          nOuts.push(z);
        nTxt.set(d.date, (x.nueip_in || "\u2014") + "\u2013" + (x.nueip_out || "\u2014"));
      }
    const pg = (await DB.prepare("SELECT ms, lat, lng FROM pings WHERE emp_id IN (SELECT value FROM json_each(?)) AND lat IS NOT NULL AND ms BETWEEN ? AND ?").bind(idsJ, aMs, bMs).all()).results;
    const repAll = (await DB.prepare("SELECT ms, lat, lng, acc, gps_site, gps_addr, place, verdict FROM reports WHERE emp_id IN (SELECT value FROM json_each(?)) AND ms BETWEEN ? AND ?").bind(idsJ, aMs, bMs + 12 * 36e5).all()).results;
    const repRows = repAll.filter((x) => repCounts(x, sitesA)), repWait = repAll.filter((x) => x.verdict !== "rejected" && !repCounts(x, sitesA));
    const reps = repRows.map((x) => x.ms), repAt = new Map(repAll.map((x) => [x.ms, x]));
    const repWhere = /* @__PURE__ */ __name((ms) => {
      const x = repAt.get(ms) || {};
      return x.lat == null ? "\u6C92\u6709\u5B9A\u4F4D" : (x.gps_site || x.gps_addr || Number(x.lat).toFixed(4) + "," + Number(x.lng || 0).toFixed(4)) + (x.acc ? "\uFF08\u8AA4\u5DEE " + Math.round(x.acc) + "m\uFF09" : "");
    }, "repWhere");
    const repValid = /* @__PURE__ */ __name((ms) => repAt.has(ms), "repValid");
    const leaves = (await DB.prepare("SELECT date, date_to, time, time_to, leave_type FROM requests WHERE emp_id IN (SELECT value FROM json_each(?)) AND kind = 'leave' AND status = 'approved' AND date <= ? AND date_to >= ?").bind(idsJ, to, from).all()).results;
    const pay = await monthlyPay(env, e), perHour = pay ? pay.month / 30 / 8 : null, guard = await isGuard(env, e.id);
    const ots = (await DB.prepare("SELECT date, time, time_to FROM requests WHERE emp_id IN (SELECT value FROM json_each(?)) AND kind = 'ot' AND status = 'approved' AND date BETWEEN ? AND ?").bind(idsJ, from, to).all()).results;
    let otMin = 0, otPay = 0;
    for (const x of ots) {
      const mm = (hm(x.time_to) - hm(x.time) + 1440) % 1440, wd = (/* @__PURE__ */ new Date(x.date + "T00:00:00Z")).getUTCDay();
      const dt = !guard && (LEAVE_HOLIDAYS.has(x.date) || wd === 0) ? "holiday" : "rest";
      otMin += mm;
      if (perHour)
        otPay += otPayOf(perHour, mm, dt);
    }
    otPay = Math.round(otPay);
    let leaveDed = 0;
    const leaveNote = [];
    for (const l of (await DB.prepare("SELECT id, emp_id, date, date_to, time, time_to, leave_type FROM requests WHERE emp_id IN (SELECT value FROM json_each(?)) AND kind = 'leave' AND status = 'approved' AND date <= ? AND COALESCE(date_to, date) >= ?").bind(idsJ, to, from).all()).results) {
      const law = leaveLaw(l.leave_type);
      if (!law || law.pay === 1)
        continue;
      const clip = { ...l, date: l.date < from ? from : l.date, date_to: (l.date_to || l.date) > to ? to : l.date_to || l.date };
      const de = (await leaveMinutes(env, clip)).dayEq;
      if (!de)
        continue;
      leaveNote.push(law.key + " " + de + " \u5929" + (law.pay === 0 ? "\uFF08\u4E0D\u7D66\u85AA\uFF09" : "\uFF08\u534A\u85AA\uFF09"));
      if (pay)
        leaveDed += pay.month / 30 * de * (1 - law.pay);
    }
    leaveDed = Math.round(leaveDed);
    const perMin = pay ? pay.month / 30 / 8 / 60 : null;
    const sum = { emp_id: e.id, name: e.name, emp_no: e.emp_no, why: sup || "\u6709\u73ED\u8868", pay: pay ? pay.month : null, paySrc: pay ? pay.src : "\u5F85\u8A2D\u5B9A\u6708\u85AA", days: days.length, ok: 0, late: 0, lateMin: 0, absent: 0, noout: 0, early: 0, earlyMin: 0, confEarlyMin: 0, info: 0, otMin, otPay: pay ? otPay : null, leaveDed: pay ? leaveDed : null, leaveNote: leaveNote.join("\u3001"), confLateMin: 0, confAbsent: 0, confAmt: 0, pending: 0 };
    for (const d of days) {
      const lv = leaves.find((l) => l.date <= d.date && (l.date_to || l.date) >= d.date);
      let T = d.T, note = "";
      if (lv && !lv.time) {
        sum.ok++;
        continue;
      }
      if (lv && lv.time && lv.time <= T && lv.time_to > T) {
        T = lv.time_to;
        note = "\u8ACB" + lv.leave_type + " \u5230 " + T + "\uFF1B";
      }
      const t0 = twMs(d.date, T), win = /* @__PURE__ */ __name((ms) => ms >= t0 - 3 * 36e5 && ms <= t0 + 12 * 36e5, "win");
      const evid = (() => {
        const lim = t0 + P.grace * 6e4;
        const n = nIns.find((x) => win(x.ms) && x.ms <= lim);
        if (n)
          return "\u4EBA\u6613 " + twClock(n.ms);
        for (const g of pg)
          if (g.ms >= t0 - 3 * 36e5 && g.ms <= lim) {
            const m = matchSite(sitesA, g.lat, g.lng);
            if (m.at)
              return "App \u5B9A\u4F4D " + twClock(g.ms) + "\uFF08" + m.at.name + "\uFF09";
          }
        const r2 = reps.find((ms) => win(ms) && ms <= t0 + P.report * 6e4);
        if (r2 != null)
          return "\u5831\u73ED " + twClock(r2);
        return null;
      })();
      const pendNoEv = !evid && ins.find((x) => x.src === "\u88DC\u5361\u5F85\u5BE9" && win(x.ms));
      const insUse = evid ? ins : ins.filter((x) => x.src !== "\u88DC\u5361\u5F85\u5BE9");
      const pin = insUse.filter((x) => win(x.ms)).sort((a, b) => a.ms - b.ms)[0] || nIns.filter((x) => win(x.ms)).sort((a, b) => a.ms - b.ms)[0] || null;
      const repAny = reps.filter(win).sort((a, b) => a - b)[0] || null;
      const repW = repWait.filter((x) => win(x.ms)).map((x) => twClock(x.ms));
      if (repW.length)
        note += "\u5831\u73ED " + repW.join("\u3001") + " \u4E0D\u5728\u6848\u5834\uFF0C\u5F85\u7BA1\u7406\u8655\u5BE9\u6838\uFF08\u6838\u51C6\u5F8C\u91CD\u7B97\uFF09\uFF1B";
      const rep = reps.filter((ms) => win(ms) && repValid(ms)).sort((a, b) => a - b)[0] || null;
      const pm = pin ? Math.round((pin.ms - t0) / 6e4) : null, rm = rep != null ? Math.round((rep - t0) / 6e4) : null;
      const canRep = true;
      const repOk = canRep && rm != null && rm <= P.report;
      const rollAt = G.names.map((n) => roll.get(d.date + "|" + n)).find((t) => t && t < "12:00") || null;
      const fixAt = [pin && pm <= P.after ? pin.ms : null, rep != null && rm <= P.after ? rep : null].filter((x) => x != null).sort((a, b) => a - b)[0];
      const outAny = outs.concat(nOuts).some((ms) => ms > t0 && ms <= t0 + 16 * 36e5);
      const supFix = sup && insUse.find((x) => /^補卡/.test(x.src) && win(x.ms) && x.cms && x.cms <= twMs(d.date, "12:30") && (x.src === "\u88DC\u5361" || evid));
      const supNueip = sup && nIns.find((x) => win(x.ms) && Math.round((x.ms - t0) / 6e4) <= P.grace);
      let diffNote = null, kind = null, mark = "", minutes = null, verdict, missIn = pin && /^補卡/.test(pin.src) ? "\u4EE5\u88DC\u5361 " + twClock(pin.ms) + " \u4EE3\u66FF" : null;
      if (pin && pm <= P.grace) {
        verdict = "\u6B63\u5E38";
      } else if (pin && !supFix && supNueip && !/^補卡/.test(pin.src)) {
        verdict = "\u6B63\u5E38";
        diffNote = "\u6253\u5361\u7CFB\u7D71\u4E0A\u73ED " + twClock(pin.ms) + "\uFF0C\u4EBA\u6613 " + twClock(supNueip.ms) + " \u5DF2\u5230";
      } else if (pin && (supFix || supNueip)) {
        verdict = "\u6B63\u5E38";
        missIn = supFix ? "\u4E2D\u5348\u524D\u88DC\u5361 " + twClock(supFix.ms) + "\uFF08" + twClock(supFix.cms) + " \u9001\u51FA" + (evid ? "\uFF1B\u8B49\u64DA\uFF1A" + evid : "\uFF1B\u4E3B\u7BA1\u5DF2\u6838\u51C6") + "\uFF09" : "\u4EBA\u6613 " + twClock(supNueip.ms) + " \u5DF2\u5230";
        note += "\u5E79\u90E8" + missIn + "\uFF0C\u4E0D\u7B97\u9072\u5230";
      } else if (pin && repOk && pm <= P.after) {
        verdict = "\u6B63\u5E38";
        note += "\u5831\u73ED\uFF0B\u5EF6\u5F8C\u6253\u5361";
      } else if (rollAt && fixAt != null) {
        verdict = "\u6B63\u5E38";
        note += "\u9EDE\u540D\u5F8C " + twClock(fixAt) + " \u88DC\u4E0A";
      } else if (pin && !repOk) {
        verdict = "\u9072\u5230";
        kind = "late";
        minutes = pm;
        mark = "\u9072\u5230\uFF5C\u6263\u85AA\u7531\u51FA\u7D0D\u7D44\u6C7A\u5B9A";
      } else if (pin && repOk) {
        verdict = "\u9072\u5230";
        kind = "late";
        minutes = pm;
        mark = "\u5F85\u78BA\u8A8D\uFF5C\u6263\u85AA\u7531\u51FA\u7D0D\u7D44\u6C7A\u5B9A";
      } else if (!pin && (rep == null || !canRep) && d.date < P.absentFrom) {
        verdict = "\u6B63\u5E38";
        note += "\u904E\u6E21\u671F\uFF08" + P.absentFrom + " \u524D\uFF09\u4E0D\u5224\u66E0\u8077";
      } else if (!pin && pendNoEv) {
        verdict = "\u88DC\u5361\u5F85\u5BE9";
        kind = "info";
        mark = "\u5F85\u4E3B\u7BA1\u6838\u51C6\u88DC\u5361\uFF0C\u6838\u51C6\u5F8C\u91CD\u7B97\uFF08\u67E5\u7121\u65E9\u4E0A\u5230\u7684\u8B49\u64DA\uFF09";
        note += "\u88DC\u5361 " + twClock(pendNoEv.ms);
      } else if (!pin && rep == null && outAny) {
        verdict = "\u7F3A\u4E0A\u73ED\u5361";
        kind = "info";
        mark = "\u5F85\u78BA\u8A8D\uFF08\u6709\u4E0B\u73ED\u5361\uFF0C\u4E0D\u6263\u6B3E\uFF09";
        note += "\u7576\u5929\u6709\u4E0B\u73ED\u7D00\u9304\uFF0C\u6C92\u6709\u4E0A\u73ED\u5361\u4E5F\u6C92\u6709\u5831\u73ED";
      } else if (!pin && (rep == null || !canRep)) {
        verdict = "\u66E0\u8077";
        kind = "absent";
        mark = "\u5F85\u78BA\u8A8D\uFF5C\u6263\u85AA\u7531\u51FA\u7D0D\u7D44\u6C7A\u5B9A";
        note += "\u6253\u5361\u7CFB\u7D71\u8207\u4EBA\u6613\u90FD\u67E5\u7121\u7D00\u9304";
      } else if (rm <= P.report) {
        verdict = "\u6709\u5831\u73ED\u7121\u4E0A\u73ED\u5361";
        note += "\u7B2C\u4E00\u7B46\u5831\u73ED " + twClock(rep) + "\uFF0C\u8996\u70BA\u51FA\u52E4\uFF0C\u4E0D\u6263";
      } else {
        verdict = "\u9072\u5230";
        kind = "late";
        minutes = rm;
        mark = "\u5F85\u78BA\u8A8D\uFF5C\u6263\u85AA\u7531\u51FA\u7D0D\u7D44\u6C7A\u5B9A";
        note += "\u6C92\u6709\u4E0A\u73ED\u5361\uFF0C\u4EE5\u7B2C\u4E00\u7B46\u5831\u73ED " + twClock(rep) + " \u5224\u5B9A";
      }
      if (repAny != null && repAny !== rep && canRep)
        note += (note ? "\uFF1B" : "") + "\u6709\u6C92\u5B9A\u4F4D\u7684\u5831\u73ED " + twClock(repAny) + "\uFF0C\u4E0D\u63A1\u8A08";
      const base = { emp_id: e.id, name: e.name, emp_no: e.emp_no, date: d.date, T, basis: d.basis, punch: pin ? twClock(pin.ms) + (pin.src !== "\u6253\u5361" ? "\uFF08" + pin.src + "\uFF09" : "") : null, report: rep != null ? twClock(rep) + "\uFF20" + repWhere(rep) : null, nueip: nTxt.get(d.date) || null };
      const push = /* @__PURE__ */ __name((o) => {
        const rv = o.kind && o.kind !== "info" ? reviews.get(e.id + "|" + d.date + "|" + o.kind) : null;
        if (o.kind === "late") {
          sum.late++;
          sum.lateMin += o.minutes;
        } else if (o.kind === "early") {
          sum.early++;
          sum.earlyMin += o.minutes;
        } else if (o.kind === "absent")
          sum.absent++;
        else if (o.kind === "noout")
          sum.noout++;
        else
          sum.info++;
        if (rv && rv.status === "confirmed" && ["late", "early", "absent"].includes(o.kind)) {
          if (o.kind === "late")
            sum.confLateMin += o.minutes;
          else if (o.kind === "early")
            sum.confEarlyMin += o.minutes;
          else
            sum.confAbsent++;
          sum.confAmt += o.amount || 0;
        }
        if (o.kind && o.kind !== "info" && !rv)
          sum.pending++;
        rows.push({ ...base, ...o, kind: o.kind === "info" ? null : o.kind, status: rv ? rv.status : o.kind && o.kind !== "info" ? "pending" : null, rnote: rv ? rv.note : null, by: rv ? rv.by : null });
      }, "push");
      let dayOk = verdict === "\u6B63\u5E38";
      if (dayOk && diffNote)
        push({ verdict: "\u5169\u908A\u6642\u9593\u4E0D\u540C", kind: "info", minutes: null, mark: "\u5E79\u90E8\u4EBA\u6613\u6E96\u6642\u5230\uFF0C\u4E0D\u7B97\u9072\u5230\uFF08\u53EA\u8A18\u9304\uFF09", note: diffNote, amount: null });
      if (dayOk && missIn)
        push({ verdict: "\u7F3A\u4E0A\u73ED\u5361", kind: "info", minutes: null, mark: "\u53EA\u8A18\u9304\u7F3A\u5361\uFF0C\u4E0D\u7B97\u9072\u5230\u3001\u4E0D\u6263", note: missIn, amount: null });
      if (!dayOk)
        push({ verdict, kind: kind || "info", minutes, mark, note, amount: kind === "late" && perMin ? Math.round(perMin * minutes) : kind === "absent" && pay ? Math.round(pay.month / 30) : null });
      if (pin && (!lv || !lv.time || lv.time_to < d.E)) {
        let e0 = twMs(d.date, d.E);
        if (d.E <= d.T)
          e0 += 864e5;
        let outList = outs.filter((ms) => ms > pin.ms && ms <= e0 + 6 * 36e5);
        if (!outList.length)
          outList = nOuts.filter((ms) => ms > pin.ms && ms <= e0 + 6 * 36e5);
        const pout = outList.length > 0;
        const lastOut = pout ? Math.max(...outList) : null;
        if (pout && lastOut < e0) {
          const lr = !canRep ? null : reps.filter((ms) => ms > pin.ms && ms <= e0 + 6 * 36e5).sort((a, b) => b - a)[0];
          if (lr != null && lr >= e0 - P.outRep * 6e4 && repValid(lr))
            push({ verdict: "\u5831\u73ED\u62B5\u65E9\u9000", kind: "info", minutes: null, mark: "\u4E0D\u6263\uFF0C\u8ACB\u770B\u5730\u9EDE\u662F\u5426\u5408\u7406", note: "\u4E0B\u73ED\u5361 " + twClock(lastOut) + "\uFF0C" + twClock(lr) + " \u5831\u73ED @ " + repWhere(lr), amount: null });
          else {
            const em2 = Math.round((e0 - lastOut) / 6e4);
            dayOk = false;
            push({ verdict: "\u65E9\u9000", kind: "info", minutes: em2, mark: "\u65E9\u9000\uFF5C\u53EA\u8A18\u9304\uFF0C\u4E0D\u6263\uFF0812/01 \u898F\u5247\uFF09", note: "\u4E0B\u73ED\u5361 " + twClock(lastOut) + "\uFF0C\u4E0B\u73ED\u6642\u9593 " + d.E, amount: null });
          }
        }
        if (!pout) {
          const lastRep = !canRep ? null : reps.filter((ms) => ms > pin.ms && ms <= e0 + 6 * 36e5).sort((a, b) => b - a)[0];
          if (lastRep != null && lastRep >= e0 - P.outRep * 6e4 && repValid(lastRep))
            push({ verdict: "\u5831\u73ED\u4EE3\u66FF\u4E0B\u73ED\u5361", kind: "info", minutes: null, mark: "\u4E0D\u6263\uFF0C\u8ACB\u770B\u5730\u9EDE\u662F\u5426\u5408\u7406", note: twClock(lastRep) + " \u5831\u73ED @ " + repWhere(lastRep), amount: null });
          else {
            dayOk = false;
            push({
              verdict: "\u7F3A\u4E0B\u73ED\u5361",
              kind: "noout",
              minutes: null,
              mark: "\u5F85\u78BA\u8A8D\uFF08\u4E0D\u6263\u6B3E\uFF09",
              amount: null,
              note: !canRep ? "\u6C92\u6709\u4E0B\u73ED\u5361" : lastRep == null ? "\u6C92\u6709\u4E0B\u73ED\u5361\u4E5F\u6C92\u6709\u5831\u73ED" : !repValid(lastRep) ? "\u6700\u5F8C\u5831\u73ED " + twClock(lastRep) + " \u6C92\u6709\u5B9A\u4F4D\u6216\u8AA4\u5DEE\u592A\u5927\uFF0C\u4E0D\u80FD\u4EE3\u66FF\u4E0B\u73ED\u5361" : "\u6700\u5F8C\u5831\u73ED " + twClock(lastRep) + "\uFF0C\u65E9\u65BC " + twClock(e0 - P.outRep * 6e4)
            });
          }
        }
      }
      if (dayOk)
        sum.ok++;
    }
    people.push(sum);
  }
  return { params: P, from, to, rows, people, schedLive, noSched };
}
__name(attMonth, "attMonth");
async function decide(env, id, ok, note, actor) {
  const r = await env.DB.prepare("SELECT * FROM requests WHERE id = ?").bind(id).first();
  if (!r)
    return { error: "\u627E\u4E0D\u5230\u9019\u5F35\u7533\u8ACB", code: 404 };
  if (r.status !== "pending")
    return { error: "\u9019\u5F35\u7533\u8ACB\u5DF2\u7D93" + STATUS_NAME[r.status], code: 409 };
  const st = ok ? "approved" : "rejected", now = Date.now();
  await env.DB.prepare("UPDATE requests SET status = ?, decided_ms = ?, decided_by = ?, note = ? WHERE id = ? AND status = ?").bind(st, now, String(actor).slice(0, 60), note ? String(note).slice(0, 200) : null, id, "pending").run();
  const e = await env.DB.prepare("SELECT name FROM employees WHERE id = ?").bind(r.emp_id).first();
  if (ok && r.kind === "leave")
    await leaveApply(env, r);
  await audit(env, actor, (ok ? "\u6838\u51C6" : "\u9000\u56DE") + KIND_NAME[r.kind], (e ? e.name : "") + "\uFF5C" + reqText(r) + (note ? "\uFF5C" + note : ""));
  return { ok: true };
}
__name(decide, "decide");
var SCREEN_ACTOR = "\u7CFB\u7D71\u81EA\u52D5\u5BE9\u6838";
var SCREEN_PROMPT = `\u4F60\u662F\u4FDD\u5168\u7269\u696D\u516C\u53F8\u51FA\u52E4\u7CFB\u7D71\u7684\u300C\u88DC\u5361\u7406\u7531\u300D\u5BE9\u6838\u52A9\u624B\u3002\u53EA\u56DE\u4E00\u500B JSON\uFF1A{"verdict":"ok|absurd|abusive","reply":"\u7D66\u54E1\u5DE5\u770B\u7684\u8A71"}
- ok\uFF1A\u4EFB\u4F55\u8AAA\u5F97\u901A\u7684\u7406\u7531\u90FD\u7B97\uFF08\u5FD8\u4E86\u6253\u5361\u3001\u624B\u6A5F\u6C92\u96FB\u3001\u6C92\u7DB2\u8DEF\u3001\u5B9A\u4F4D\u5931\u6557\u3001App \u6253\u4E0D\u958B\u3001\u81E8\u6642\u652F\u63F4\u5176\u4ED6\u6848\u5834\u3001\u4E3B\u7BA1\u4EA4\u8FA6\u3001\u8EAB\u9AD4\u4E0D\u9069\u7B49\uFF09\u3002\u62FF\u4E0D\u6E96\u5C31\u9078 ok\uFF0C\u4EA4\u7D66\u4E3B\u7BA1\u5224\u65B7\u3002reply \u7559\u7A7A\u3002
- absurd\uFF1A\u660E\u986F\u4E0D\u53EF\u80FD\u662F\u771F\u7684\u3001\u6216\u8DDF\u51FA\u52E4\u7121\u95DC\uFF08\u4F8B\u5982\u88AB\u5916\u661F\u4EBA\u6293\u8D70\u3001\u4E82\u6253\u7684\u5B57\u3001\u53EA\u6709\u7B26\u865F\u6216\u8868\u60C5\u3001\u958B\u73A9\u7B11\uFF09\u3002reply \u5BA2\u6C23\u4F46\u660E\u78BA\uFF1A\u8AAA\u660E\u9019\u500B\u7406\u7531\u7121\u6CD5\u4F5C\u70BA\u88DC\u5361\u4F9D\u64DA\uFF0C\u8ACB\u9644\u4E0A\u5BE6\u969B\u539F\u56E0\u91CD\u65B0\u7533\u8ACB\u3002
- abusive\uFF1A\u8FB1\u7F75\u3001\u5632\u8AF7\u3001\u6311\u91C1\u3001\u5A01\u8105\u4E3B\u7BA1\u6216\u516C\u53F8\u3002reply \u51B7\u975C\u3001\u5C08\u696D\u3001\u4E0D\u5E36\u60C5\u7DD2\uFF1A\u7533\u8ACB\u5DF2\u9000\u56DE\u3001\u5167\u5BB9\u5DF2\u7559\u5B58\u7D00\u9304\uFF0C\u8ACB\u9075\u5B88\u516C\u53F8\u5DE5\u4F5C\u898F\u5247\u8207\u8077\u5834\u79AE\u5100\uFF1B\u82E5\u5167\u5BB9\u662F\u8FB1\u7F75\u6216\u5A01\u8105\u7279\u5B9A\u7684\u4EBA\uFF0C\u53EF\u63D0\u9192\u6B64\u985E\u8A00\u8AD6\u53EF\u80FD\u6D89\u53CA\u6CD5\u5F8B\u8CAC\u4EFB\uFF0C\u4F46\u4E0D\u8981\u6050\u5687\u3001\u4E0D\u8981\u65B7\u5B9A\u4ED6\u72AF\u7F6A\u3002
reply \u7528\u7E41\u9AD4\u4E2D\u6587\uFF0C60 \u5B57\u4EE5\u5167\uFF0C\u4E0D\u8981\u52A0\u5F15\u865F\u4EE5\u5916\u7684\u7B26\u865F\u3002`;
var OUT_PROMPT = `\u4F60\u662F\u4FDD\u5168\u7269\u696D\u516C\u53F8\u51FA\u52E4\u7CFB\u7D71\u7684\u300C\u5916\u51FA\u7533\u5831\u300D\u5BE9\u6838\u52A9\u624B\u3002\u7533\u5831\u4EBA\u662F\u4FDD\u5168\u6216\u7269\u696D\u54E1\u5DE5\uFF08\u542B\u52E4\u52D9\u4E3B\u7BA1\u3001\u7763\u5C0E\u3001\u6A5F\u52D5\uFF09\uFF0C\u4E0A\u73ED\u6642\u9593\u96E2\u958B\u5D17\u4F4D\u5916\u51FA\u8981\u5148\u7533\u5831\u3002\u53EA\u56DE\u4E00\u500B JSON\uFF1A{"verdict":"ok|absurd|abusive","reply":"\u7D66\u7533\u5831\u4EBA\u770B\u7684\u8A71"}
- ok\uFF1A\u548C\u5DE5\u4F5C\u6709\u95DC\u3001\u8AAA\u5F97\u901A\u5C31\u7B97\uFF08\u5DE1\u67E5\u6848\u5834\u3001\u62DC\u8A2A\u7BA1\u59D4\u6703\u6216\u5BA2\u6236\u3001\u8655\u7406\u5BA2\u8A34\u3001\u652F\u63F4\u5176\u4ED6\u6848\u5834\u3001\u9001\u516C\u6587\u3001\u5230\u9280\u884C\uFF0F\u516C\u6240\uFF0F\u90F5\u5C40\u8FA6\u516C\u53F8\u4E8B\u52D9\u3001\u63A1\u8CFC\u5DE5\u4F5C\u7528\u54C1\u3001\u958B\u6703\u3001\u6559\u80B2\u8A13\u7DF4\u3001\u7DAD\u4FEE\u6703\u52D8\uFF09\u3002\u6642\u9593\u9577\u5EA6\u5927\u81F4\u5408\u7406\u5373\u53EF\u3002\u62FF\u4E0D\u6E96\u5C31\u9078 ok \u4EA4\u7D66\u4E3B\u7BA1\u3002reply \u7559\u7A7A\u3002
- absurd\uFF1A\u7406\u7531\u4E0D\u5408\u908F\u8F2F\u6216\u660E\u986F\u662F\u79C1\u4E8B\uFF08\u4F8B\u5982\u4E0A\u73ED\u6642\u9593\u53BB\u901B\u8857\u3001\u770B\u96FB\u5F71\u3001\u63A5\u5C0F\u5B69\u3001\u8FA6\u79C1\u4EBA\u4E8B\u60C5\u537B\u7533\u5831\u516C\u51FA\u3001\u4E8B\u7531\u8207\u5730\u9EDE\u5B8C\u5168\u5C0D\u4E0D\u4E0A\u3001\u6642\u9593\u9577\u5F97\u4E0D\u5408\u7406\u4F8B\u5982\u5DE1\u4E00\u500B\u6848\u5834\u8981 8 \u5C0F\u6642\uFF09\u3002reply \u5BA2\u6C23\u4F46\u660E\u78BA\uFF1A\u6307\u51FA\u54EA\u88E1\u5C0D\u4E0D\u4E0A\uFF1B\u79C1\u4E8B\u8ACB\u6539\u8ACB\u5047\u3002\u4E0D\u8981\u6545\u610F\u5201\u96E3\u3002
- abusive\uFF1A\u8FB1\u7F75\u3001\u5632\u8AF7\u3001\u6311\u91C1\u3002reply \u51B7\u975C\u5C08\u696D\uFF1A\u7533\u5831\u5DF2\u9000\u56DE\u3001\u5167\u5BB9\u5DF2\u7559\u5B58\u7D00\u9304\uFF0C\u8ACB\u9075\u5B88\u5DE5\u4F5C\u898F\u5247\u8207\u8077\u5834\u79AE\u5100\uFF1B\u82E5\u8FB1\u7F75\u6216\u5A01\u8105\u7279\u5B9A\u7684\u4EBA\uFF0C\u53EF\u63D0\u9192\u53EF\u80FD\u6D89\u53CA\u6CD5\u5F8B\u8CAC\u4EFB\uFF0C\u4F46\u4E0D\u8981\u6050\u5687\u3001\u4E0D\u8981\u65B7\u5B9A\u72AF\u7F6A\u3002
reply \u7528\u7E41\u9AD4\u4E2D\u6587\uFF0C60 \u5B57\u4EE5\u5167\u3002`;
async function screenReason(env, text, kind, ctxText) {
  const t = String(text || "").trim();
  if (!t)
    return null;
  const part = t.includes("\uFF1A") ? t.slice(t.indexOf("\uFF1A") + 1).trim() : t;
  if (part && (!/[一-鿿A-Za-z]/.test(part) || /^(.)\1{3,}$/.test(part)))
    return { verdict: "absurd", reply: kind === "out" ? "\u5916\u51FA\u8AAA\u660E\u770B\u4E0D\u51FA\u4E8B\u7531\uFF0C\u8ACB\u5BEB\u6E05\u695A\u5BE6\u969B\u539F\u56E0\u5F8C\u91CD\u65B0\u7533\u5831\u3002" : "\u88DC\u5361\u8AAA\u660E\u770B\u4E0D\u51FA\u539F\u56E0\uFF0C\u8ACB\u5BEB\u6E05\u695A\u5BE6\u969B\u72C0\u6CC1\u5F8C\u91CD\u65B0\u7533\u8ACB\u3002" };
  if (!env.AI)
    return null;
  try {
    const run = env.AI.run(env.SCREEN_MODEL || "@cf/meta/llama-3.3-70b-instruct-fp8-fast", {
      messages: [{ role: "system", content: kind === "out" ? OUT_PROMPT : SCREEN_PROMPT }, { role: "user", content: (kind === "out" ? "\u5916\u51FA\u7533\u5831\uFF1A" + (ctxText || "") + "\n\u4E8B\u7531\uFF1A" : "\u54E1\u5DE5\u586B\u7684\u88DC\u5361\u8AAA\u660E\uFF1A") + t.slice(0, 300) }],
      max_tokens: 200,
      temperature: 0
    });
    const out = await Promise.race([run, new Promise((r) => setTimeout(() => r(null), 8e3))]);
    const raw = !out ? "" : typeof out === "string" ? out : typeof out.response === "string" ? out.response : out.response ? JSON.stringify(out.response) : out.choices && out.choices[0] ? out.choices[0].message.content : "";
    const m = String(raw).match(/\{[\s\S]*\}/);
    if (!m)
      return null;
    const j = JSON.parse(m[0]);
    if (!["ok", "absurd", "abusive"].includes(j.verdict))
      return null;
    return { verdict: j.verdict, reply: String(j.reply || "").slice(0, 120) };
  } catch (e) {
    return null;
  }
}
__name(screenReason, "screenReason");
async function apiMy(req, env) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active)
    return json({ error: "\u8ACB\u5148\u7D81\u5B9A" }, 401);
  const DB = env.DB;
  const mine = (await DB.prepare(`SELECT ${REQ_COLS} FROM requests r JOIN employees e ON e.id = r.emp_id WHERE r.emp_id = ? ORDER BY r.id DESC LIMIT 20`).bind(emp.id).all()).results;
  let approvals = [];
  if (emp.nueip_uid) {
    const pend = (await DB.prepare(`SELECT ${REQ_COLS} FROM requests r JOIN employees e ON e.id = r.emp_id WHERE r.status = 'pending' AND r.emp_id <> ? ORDER BY r.id LIMIT 300`).bind(emp.id).all()).results;
    const mineSet = await myApprovees(env, emp);
    for (const r of pend)
      if (mineSet.has(r.emp_id) && approvals.length < 50)
        approvals.push(r);
  }
  const types = [...new Set((await DB.prepare("SELECT name FROM leave_types WHERE sort >= 0 ORDER BY sort, name").all()).results.map((x) => x.name.replace(/[（(]保全[)）]$/, "")))];
  const today = twDate(Date.now());
  const sched = (await DB.prepare(`SELECT s.date, sh.name, sh.start, sh.end FROM schedule s JOIN shifts sh ON sh.code = s.shift_code
    WHERE s.emp_id = ? AND s.date BETWEEN ? AND ? ORDER BY s.date`).bind(emp.id, addDays(today, -7), today).all()).results;
  return json({
    mine: await decorate(env, mine),
    approvals: await decorate(env, approvals),
    sup: emp.nueip_uid ? await supFeed(env, emp) : null,
    deputy: await officeStaff(env, emp) ? await deputyCard(env, emp).catch(() => null) : null,
    sites: (await activeSites(env)).map((x) => x.name),
    leaveTypes: types.length ? types : ["\u7279\u4F11", "\u4E8B\u5047", "\u75C5\u5047", "\u751F\u7406\u5047", "\u5BB6\u5EAD\u7167\u9867\u5047", "\u516C\u5047", "\u5A5A\u5047", "\u55AA\u5047", "\u88DC\u4F11/\u8ABF\u4F11"],
    recent: sched,
    today
  });
}
__name(apiMy, "apiMy");
async function apiRequest(req, env) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active)
    return json({ error: "\u8ACB\u5148\u7D81\u5B9A" }, 401);
  if (await profileMissing(env, emp))
    return NEED_PF();
  const b = await body(req);
  if (!b)
    return json({ error: "\u8CC7\u6599\u683C\u5F0F\u932F\u8AA4" }, 400);
  const today = twDate(Date.now()), DB = env.DB;
  const reason = String(b.reason || "").trim().slice(0, 200);
  const loc = isNum(b.lat) && isNum(b.lng) ? [b.lat, b.lng, isNum(b.acc) ? b.acc : null] : [null, null, null];
  if (b.kind === "punch") {
    if (!DATE_RE.test(b.date || "") || b.date > today || b.date < addDays(today, -7))
      return json({ error: "\u88DC\u5361\u53EA\u80FD\u88DC\u6700\u8FD1 7 \u5929" }, 400);
    if (b.io !== "in" && b.io !== "out")
      return json({ error: "\u8ACB\u9078\u4E0A\u73ED\u6216\u4E0B\u73ED" }, 400);
    if (!TIME_RE.test(b.time || ""))
      return json({ error: "\u8ACB\u9078\u6642\u9593" }, 400);
    if (b.date === today && twMs(today, b.time) > Date.now() + 5 * 6e4)
      return json({ error: "\u4E0D\u80FD\u88DC\u672A\u4F86\u7684\u6642\u9593" }, 400);
    if (!reason)
      return json({ error: "\u8ACB\u9078\u64C7\u88DC\u5361\u539F\u56E0" }, 400);
    const sh = await DB.prepare("SELECT sh.start, sh.end FROM schedule s JOIN shifts sh ON sh.code = s.shift_code WHERE s.emp_id = ? AND s.date = ?").bind(emp.id, b.date).first();
    if (sh) {
      const sp = shiftSpan(b.date, sh);
      let t = twMs(b.date, b.time);
      if (b.io === "in") {
        if (t < sp.start - 12 * 36e5)
          t += 864e5;
        if (t >= sp.end)
          return json({ error: "\u9019\u5929\u7684\u73ED\u662F " + sh.start + "\u2013" + sh.end + "\uFF0C\u4E0A\u73ED\u6642\u9593\u4E0D\u80FD\u665A\u65BC\u4E0B\u73ED\u6642\u9593\uFF1B\u662F\u4E0D\u662F\u8981\u88DC\u300C\u4E0B\u73ED\u300D\uFF1F" }, 400);
      } else {
        if (t < sp.start && sh.end <= sh.start)
          t += 864e5;
        if (t <= sp.start)
          return json({ error: "\u9019\u5929\u7684\u73ED\u662F " + sh.start + "\u2013" + sh.end + "\uFF0C\u4E0B\u73ED\u6642\u9593\u8981\u665A\u65BC\u4E0A\u73ED\u6642\u9593" }, 400);
        if (t > Date.now() + 5 * 6e4)
          return json({ error: "\u4E0D\u80FD\u88DC\u672A\u4F86\u7684\u6642\u9593" }, 400);
      }
    }
    const dup = await DB.prepare(`SELECT id FROM requests WHERE emp_id = ? AND kind = 'punch' AND date = ? AND io = ? AND status IN ('pending','approved')`).bind(emp.id, b.date, b.io).first();
    if (dup)
      return json({ error: "\u9019\u5929\u7684" + (b.io === "in" ? "\u4E0A\u73ED" : "\u4E0B\u73ED") + "\u5DF2\u7D93\u7533\u8ACB\u904E\u4E86" }, 409);
    await DB.prepare(`INSERT INTO requests (emp_id, kind, date, io, time, reason, lat, lng, acc, created_ms) VALUES (?, 'punch', ?, ?, ?, ?, ?, ?, ?, ?)`).bind(emp.id, b.date, b.io, b.time, reason, ...loc, Date.now()).run();
    const note = String(reason).includes("\uFF1A") ? String(reason).slice(String(reason).indexOf("\uFF1A") + 1) : /^(忘記打卡|手機沒電|沒有網路|定位失敗|臨時支援其他案場|其他)$/.test(reason) ? "" : reason;
    const sc = await screenReason(env, note, "punch");
    if (sc && sc.verdict !== "ok") {
      const last = await DB.prepare("SELECT id FROM requests WHERE emp_id = ? ORDER BY id DESC LIMIT 1").bind(emp.id).first();
      const msg = (sc.verdict === "abusive" ? "\u3010\u4E0D\u7576\u8A00\u8A9E\u3011" : "\u3010\u7406\u7531\u4E0D\u6210\u7ACB\u3011") + (sc.reply || (sc.verdict === "abusive" ? "\u7533\u8ACB\u5167\u5BB9\u542B\u4E0D\u7576\u8A00\u8A9E\uFF0C\u5DF2\u9000\u56DE\u4E26\u7559\u5B58\u7D00\u9304\uFF0C\u8ACB\u9075\u5B88\u516C\u53F8\u5DE5\u4F5C\u898F\u5247\u3002" : "\u9019\u500B\u7406\u7531\u7121\u6CD5\u4F5C\u70BA\u88DC\u5361\u4F9D\u64DA\uFF0C\u8ACB\u9644\u4E0A\u5BE6\u969B\u539F\u56E0\u91CD\u65B0\u7533\u8ACB\u3002"));
      await decide(env, last.id, false, msg, SCREEN_ACTOR);
      return json({ ok: true, rejected: true, message: msg });
    }
  } else if (b.kind === "leave") {
    const to = b.date_to || b.date;
    if (!DATE_RE.test(b.date || "") || !DATE_RE.test(to) || to < b.date)
      return json({ error: "\u8ACB\u9078\u6B63\u78BA\u7684\u65E5\u671F" }, 400);
    if (b.date < addDays(today, -30) || to > addDays(today, 180))
      return json({ error: "\u65E5\u671F\u8D85\u51FA\u53EF\u7533\u8ACB\u7BC4\u570D" }, 400);
    if ((twMs(to, "00:00") - twMs(b.date, "00:00")) / 864e5 > 60)
      return json({ error: "\u4E00\u6B21\u6700\u591A\u7533\u8ACB 60 \u5929" }, 400);
    let type = String(b.leave_type || "").trim().slice(0, 30);
    if (!type)
      return json({ error: "\u8ACB\u9078\u5047\u5225" }, 400);
    if (/特休|特別休假/.test(type) && !b.allDay)
      return json({ error: "\u7279\u4F11\u4EE5\u5929\u70BA\u55AE\u4F4D\uFF0C\u8ACB\u9078\u6574\u5929" }, 400);
    type = await leaveTypeFor(env, emp, type);
    let t1 = null, t2 = null;
    if (!b.allDay) {
      if (!TIME_RE.test(b.time || "") || !TIME_RE.test(b.time_to || "") || b.time_to <= b.time)
        return json({ error: "\u8ACB\u9078\u6B63\u78BA\u7684\u8ACB\u5047\u6642\u6BB5" }, 400);
      t1 = b.time;
      t2 = b.time_to;
    }
    await DB.prepare(`INSERT INTO requests (emp_id, kind, date, date_to, time, time_to, leave_type, reason, lat, lng, acc, created_ms) VALUES (?, 'leave', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).bind(emp.id, b.date, to, t1, t2, type, reason || null, ...loc, Date.now()).run();
  } else if (b.kind === "out") {
    if (!DATE_RE.test(b.date || "") || b.date < addDays(today, -1) || b.date > addDays(today, 7))
      return json({ error: "\u5916\u51FA\u7533\u5831\u53EA\u80FD\u586B\u6628\u5929\u5230 7 \u5929\u5167" }, 400);
    if (!TIME_RE.test(b.time || "") || !TIME_RE.test(b.time_to || "") || b.time_to <= b.time)
      return json({ error: "\u8ACB\u9078\u6B63\u78BA\u7684\u5916\u51FA\u6642\u6BB5" }, 400);
    const place = String(b.place || "").trim().slice(0, 40);
    if (place.length < 2)
      return json({ error: "\u8ACB\u586B\u8981\u53BB\u54EA\u88E1" }, 400);
    if (!reason)
      return json({ error: "\u8ACB\u9078\u5916\u51FA\u4E8B\u7531" }, 400);
    if (!reason.includes("\uFF1A") || reason.slice(reason.indexOf("\uFF1A") + 1).trim().length < 4)
      return json({ error: "\u8ACB\u586B\u5BEB\u8AAA\u660E\uFF08\u53BB\u505A\u4EC0\u9EBC\u3001\u627E\u8AB0\uFF09\uFF0C\u6C92\u6709\u8AAA\u660E\u4E0D\u4E88\u901A\u904E" }, 400);
    const geo = await geocodePlace(env, place);
    await DB.prepare(`INSERT INTO requests (emp_id, kind, date, time, time_to, leave_type, reason, lat, lng, acc, created_ms, place_lat, place_lng) VALUES (?, 'out', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).bind(emp.id, b.date, b.time, b.time_to, place, reason, isNum(b.lat) ? b.lat : null, isNum(b.lng) ? b.lng : null, isNum(b.acc) ? b.acc : null, Date.now(), geo ? geo.lat : null, geo ? geo.lng : null).run();
    const sc = await screenReason(env, reason, "out", b.date + " " + b.time + "\u2013" + b.time_to + "\uFF0C\u5730\u9EDE\uFF1A" + place + "\uFF0C\u8077\u7A31\uFF1A" + ((await DB.prepare("SELECT title FROM staff WHERE uid = ?").bind(emp.nueip_uid || "").first() || {}).title || "\u672A\u77E5"));
    if (sc && sc.verdict !== "ok") {
      const last = await DB.prepare("SELECT id FROM requests WHERE emp_id = ? ORDER BY id DESC LIMIT 1").bind(emp.id).first();
      const msg = (sc.verdict === "abusive" ? "\u3010\u4E0D\u7576\u8A00\u8A9E\u3011" : "\u3010\u4E8B\u7531\u4E0D\u6210\u7ACB\u3011") + (sc.reply || "\u5916\u51FA\u4E8B\u7531\u8207\u5DE5\u4F5C\u7121\u95DC\u6216\u5C0D\u4E0D\u4E0A\uFF0C\u79C1\u4EBA\u4E8B\u52D9\u8ACB\u6539\u8ACB\u5047\u3002");
      await decide(env, last.id, false, msg, SCREEN_ACTOR);
      return json({ ok: true, rejected: true, message: msg });
    }
  } else if (b.kind === "ot") {
    if (!DATE_RE.test(b.date || "") || b.date < addDays(today, -3) || b.date > addDays(today, 14))
      return json({ error: "\u52A0\u73ED\u65E5\u671F\u53EA\u80FD\u586B 3 \u5929\u524D\u5230 14 \u5929\u5167" }, 400);
    if (!TIME_RE.test(b.time || "") || !TIME_RE.test(b.time_to || "") || b.time_to === b.time)
      return json({ error: "\u8ACB\u9078\u6B63\u78BA\u7684\u52A0\u73ED\u6642\u6BB5" }, 400);
    const mins = (hm(b.time_to) - hm(b.time) + 1440) % 1440;
    if (mins > 12 * 60)
      return json({ error: "\u4E00\u6B21\u6700\u591A\u7533\u8ACB 12 \u5C0F\u6642" }, 400);
    if (!reason || reason.length < 2)
      return json({ error: "\u8ACB\u586B\u52A0\u73ED\u539F\u56E0" }, 400);
    const anySched = await DB.prepare("SELECT 1 FROM schedule WHERE emp_id = ? AND date BETWEEN ? AND ? LIMIT 1").bind(emp.id, addDays(b.date, -14), addDays(b.date, 14)).first();
    const wdo = (/* @__PURE__ */ new Date(b.date + "T00:00:00Z")).getUTCDay();
    const offDay = anySched ? !await DB.prepare("SELECT 1 FROM schedule WHERE emp_id = ? AND date = ?").bind(emp.id, b.date).first() : wdo === 0 || wdo === 6 || LEAVE_HOLIDAYS.has(b.date);
    if (!offDay)
      return json({ error: "\u52A0\u73ED\u53EA\u9650\u4F11\u5047\u65E5\u652F\u63F4\uFF08" + b.date + " \u662F\u4F60\u7684\u4E0A\u73ED\u65E5\uFF09\u3002\u4E0A\u73ED\u65E5\u4E0D\u80FD\u7533\u8ACB\u52A0\u73ED\u3002" }, 400);
    await DB.prepare(`INSERT INTO requests (emp_id, kind, date, time, time_to, reason, lat, lng, acc, created_ms) VALUES (?, 'ot', ?, ?, ?, ?, ?, ?, ?, ?)`).bind(emp.id, b.date, b.time, b.time_to, reason, ...loc, Date.now()).run();
  } else
    return json({ error: "\u4E0D\u652F\u63F4\u7684\u7533\u8ACB" }, 400);
  await audit(env, emp.name, "\u9001\u51FA" + KIND_NAME[b.kind], b.kind === "punch" ? b.date + " " + (b.io === "in" ? "\u4E0A\u73ED" : "\u4E0B\u73ED") + " " + b.time : b.kind === "ot" ? b.date + " " + b.time + "\u2013" + b.time_to + " \u52A0\u73ED" : b.leave_type + " " + b.date + "\uFF5E" + (b.date_to || b.date));
  return json({ ok: true });
}
__name(apiRequest, "apiRequest");
async function apiRequestCancel(req, env) {
  const emp = await currentEmployee(req, env);
  if (!emp)
    return json({ error: "\u8ACB\u5148\u7D81\u5B9A" }, 401);
  const b = await body(req) || {};
  const r = await env.DB.prepare(`UPDATE requests SET status = 'cancelled', decided_ms = ? WHERE id = ? AND emp_id = ? AND status = 'pending'`).bind(Date.now(), b.id, emp.id).run();
  if (!r.meta.changes)
    return json({ error: "\u9019\u5F35\u7533\u8ACB\u4E0D\u80FD\u53D6\u6D88\u4E86" }, 409);
  await audit(env, emp.name, "\u53D6\u6D88\u7533\u8ACB", "#" + b.id);
  return json({ ok: true });
}
__name(apiRequestCancel, "apiRequestCancel");
async function bossAL(env) {
  const DB = env.DB, today = twDate(Date.now()), soon = addDays(today, 60);
  const rows = (await DB.prepare(`SELECT lb.emp_no, lb.period_start, lb.period_end, lb.remain_min, s.name, s.title, s.dept_name, e.id AS emp_id, pf.title AS pf_title
    FROM leave_balance lb JOIN staff s ON UPPER(s.emp_no) = UPPER(lb.emp_no) AND s.active = 1
    LEFT JOIN employees e ON e.nueip_uid = s.uid LEFT JOIN profiles pf ON pf.emp_id = e.id
    WHERE lb.leave_type LIKE '%\u7279%' AND COALESCE(lb.remain_min, 0) > 0
      AND NOT EXISTS (SELECT 1 FROM al_settle a WHERE a.emp_id = e.id AND a.period_start = lb.period_start)
    ORDER BY lb.period_end, s.name`).all()).results;
  const ps = /* @__PURE__ */ new Map(), pp = /* @__PURE__ */ new Map();
  for (const r of (await DB.prepare("SELECT name, base, daily, period FROM pay_struct ORDER BY period").all().catch(() => ({ results: [] }))).results)
    ps.set(r.name, r);
  for (const r of (await DB.prepare("SELECT emp_no, pay_type, base, daily, hourly FROM pay_profile").all().catch(() => ({ results: [] }))).results)
    pp.set(String(r.emp_no || "").toUpperCase(), r);
  const month = (name, no) => {
    const a = ps.get(baseName(name));
    if (a && a.base) return [a.base, a.period + " \u6708\u85AA"];
    if (a && a.daily) return [a.daily * 30, a.period + " \u65E5\u85AA\xD730"];
    const b = pp.get(String(no || "").toUpperCase());
    if (b) {
      if (b.pay_type === "\u65E5\u85AA" && b.daily) return [b.daily * 30, "\u65E5\u85AA\xD730"];
      if (b.pay_type === "\u6642\u85AA" && b.hourly) return [b.hourly * 240, "\u6642\u85AA\xD78\xD730"];
      if (b.base) return [b.base, "\u6708\u85AA"];
    }
    return [null, ""];
  };
  const ex = new Set(String((await DB.prepare("SELECT v FROM settings WHERE k = 'al_exclude'").first().catch(() => null) || {}).v || "").toUpperCase().split(/[\s,，、]+/).filter(Boolean));
  const out = [], seen = /* @__PURE__ */ new Set(), skipped = /* @__PURE__ */ new Set();
  for (const r of rows) {
    const k = String(r.emp_no).toUpperCase() + "|" + r.period_start;
    if (ex.has(String(r.emp_no).toUpperCase())) { skipped.add(r.name); continue; }
    if (seen.has(k)) continue;
    seen.add(k);
    const days = Math.round(r.remain_min / 480 * 100) / 100;
    const [m, src] = month(r.name, r.emp_no), daily = m ? Math.round(m / 30) : null;
    const left = Math.round((Date.parse(r.period_end) - Date.parse(today)) / 864e5);
    out.push({ name: r.name, emp_no: r.emp_no, dept: r.dept_name || "", title: r.pf_title || r.title || "", from: r.period_start, to: r.period_end, days, daily, paySrc: src, amount: daily ? Math.round(daily * days) : null,
      status: r.period_end < today ? "ended" : r.period_end <= soon ? "soon" : "ok", left });
  }
  const sum = (f) => { const L = out.filter(f); return { n: L.length, days: Math.round(L.reduce((t, x) => t + x.days, 0) * 10) / 10, amt: L.reduce((t, x) => t + (x.amount || 0), 0) }; };
  return { today, rows: out, summary: { ended: sum((x) => x.status === "ended"), soon: sum((x) => x.status === "soon"), all: sum(() => true), noPay: out.filter((x) => !x.daily).length, excluded: [...skipped] } };
}
__name(bossAL, "bossAL");
async function apiBoss(req, env, url) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active || !emp.viewer)
    return json({ error: "\u6C92\u6709\u8003\u52E4\u67E5\u6838\u6B0A\u9650" }, 403);
  const DB = env.DB;
  if (req.method === "POST") {
    const b = await body(req);
    if (!b)
      return json({ error: "\u8CC7\u6599\u683C\u5F0F\u932F\u8AA4" }, 400);
    const e = await DB.prepare("SELECT id, name, auto_ping FROM employees WHERE id = ?").bind(b.id).first();
    if (!e)
      return json({ error: "\u627E\u4E0D\u5230\u9019\u500B\u4EBA" }, 404);
    if (!(await trackState(env, e, Date.now())).inWin)
      return json({ error: "\u4ED6\u73FE\u5728\u4E0D\u662F\u4E0A\u73ED\u6642\u6BB5\uFF0C\u4E0D\u80FD\u8981\u6C42\u5B9A\u4F4D" }, 400);
    await DB.prepare("UPDATE employees SET locate_req = ? WHERE id = ?").bind(Date.now(), e.id).run();
    await audit(env, emp.name + "\uFF08\u8003\u52E4\u67E5\u6838\uFF09", "\u8981\u6C42\u7ACB\u5373\u5B9A\u4F4D", e.name);
    return json({ ok: true });
  }
  if (url.searchParams.get("al") === "1")
    return json(await bossAL(env));
  const date = DATE_RE.test(url.searchParams.get("date") || "") ? url.searchParams.get("date") : twDate(Date.now());
  const x = await exceptionsData(env, date);
  if (url.searchParams.get("peek") === "1")
    return json({ date, peek: true, need: x.items.filter((i) => i.date === date).length, wait: x.summary.cmpWait || 0, reports: (x.reports || []).length, scheduled: x.summary.scheduled, arrived: x.summary.arrived });
  const sites = await activeSites(env), now = Date.now();
  const { results } = await DB.prepare(`SELECT e.id, e.name, e.emp_no, e.auto_ping, s.title, s.dept_name,
      (SELECT COUNT(*) FROM devices d WHERE d.emp_id = e.id AND (d.ua LIKE '%ClockinApp%' OR d.ua = 'iPhone \u6377\u5F91')) AS app
    FROM employees e LEFT JOIN staff s ON s.uid = e.nueip_uid WHERE e.active = 1 AND e.auto_ping IS NOT NULL AND e.auto_ping <> '\u4E0D\u8FFD\u8E64' ORDER BY s.dept_name, e.name`).all();
  const tracked = [];
  for (const e of results) {
    const p = await DB.prepare("SELECT ms, lat, lng FROM pings WHERE emp_id = ? AND lat IS NOT NULL ORDER BY ms DESC LIMIT 1").bind(e.id).first();
    const m = p ? matchSite(sites, p.lat, p.lng) : null;
    tracked.push({
      id: e.id,
      name: e.name,
      emp_no: e.emp_no,
      title: e.title,
      dept: e.dept_name,
      app: e.app > 0,
      can_locate: (await trackState(env, e, now)).inWin,
      last: p ? { when: twClock(p.ms) + (twDate(p.ms) === twDate(now) ? "" : "\uFF08" + twDate(p.ms).slice(5) + "\uFF09"), at: m && m.at ? m.at.name : m && m.nearest ? "\u8FD1 " + m.nearest.name + " " + m.nearest.dist + "m" : "", lat: p.lat, lng: p.lng } : null
    });
  }
  await audit(env, emp.name + "\uFF08\u8003\u52E4\u67E5\u6838\uFF09", "\u67E5\u770B\u8003\u52E4\u67E5\u6838", date);
  const reports = (x.reports || []).map((r) => ({ time: r.time, name: r.name, empNo: r.emp_no || "", dept: r.dept_name || "", title: r.title || "", type: r.type, place: r.place || "", note: r.note || "", gps: (r.verdict_text || "") + (r.verdict === "approved" ? "" : r.verdict === "rejected" ? "" : r.counts ? "" : "\uFF5C\u5F85\u7BA1\u7406\u8655\u5F8C\u53F0\u5BE9\u6838"), lat: r.lat, lng: r.lng }));
  const punched = (x.punched || []).map((p) => ({ name: p.name, empNo: p.empNo, dept: p.dept, title: p.title, in: p.in, out: p.out, nueip: p.nueip || null, src: p.src }));
  const sched = (await DB.prepare(`SELECT s.emp_id, s.shift_code, sh.start, sh.end, e.name, e.emp_no, e.nueip_uid, COALESCE(st.name, se.name) AS site,
      (SELECT COUNT(*) FROM devices d WHERE d.emp_id = e.id) AS dev FROM schedule s JOIN employees e ON e.id = s.emp_id LEFT JOIN shifts sh ON sh.code = s.shift_code
      LEFT JOIN sites st ON st.id = s.site_id LEFT JOIN sites se ON se.id = e.site_id WHERE s.date = ? AND e.active = 1 ORDER BY site, e.name`).bind(date).all()).results;
  const schedIssues = [];
  for (const r of sched) {
    const why = [];
    if (!r.dev)
      why.push("\u6C92\u6709\u7D81\u5B9A\u624B\u6A5F\uFF08\u9084\u6C92\u7528\u6253\u5361\u7CFB\u7D71\uFF09");
    if (!r.emp_no)
      why.push("\u6C92\u6709\u54E1\u7DE8");
    if (!r.nueip_uid)
      why.push("\u4EBA\u6613\u67E5\u7121\u6B64\u4EBA");
    if (!r.site)
      why.push("\u73ED\u8868\u6C92\u6307\u5B9A\u6848\u5834");
    if (!r.start)
      why.push("\u73ED\u5225\u4EE3\u78BC " + r.shift_code + " \u7CFB\u7D71\u6C92\u6709");
    if (why.length)
      schedIssues.push({ name: r.name, empNo: r.emp_no || "", site: r.site || "", shift: r.start ? r.start + "\u2013" + r.end : r.shift_code, why: why.join("\u3001") });
  }
  try {
    for (const v of (await DB.prepare("SELECT v.site, v.shift_code, v.note, sh.start, sh.end FROM vacant_shift v LEFT JOIN shifts sh ON sh.code = v.shift_code WHERE v.date = ? ORDER BY v.site").bind(date).all()).results)
      schedIssues.push({ name: "\uFF08\u6C92\u6392\u4EBA\uFF09", empNo: "", site: v.site, shift: v.start ? v.start + "\u2013" + v.end : v.shift_code, why: "\u7A7A\u73ED\uFF1A\u73ED\u8868\u4E0A\u6709\u73ED\u3001\u6C92\u5BEB\u4EBA\u540D" + (v.note ? "\uFF08" + v.note + "\uFF09" : "") });
  } catch (e) {
  }
  return json({ date, summary: x.summary, items: x.items, tracked, reports, punched, schedIssues, schedCount: sched.length });
}
__name(apiBoss, "apiBoss");
var MSG_ADMIN_NOS = ["Q103", "Q070"];
var MSG_SQL = "CREATE TABLE IF NOT EXISTS emp_msg (id INTEGER PRIMARY KEY AUTOINCREMENT, ms INTEGER NOT NULL, emp_id INTEGER NOT NULL, body TEXT NOT NULL, to_names TEXT, reply TEXT, reply_ms INTEGER, reply_by TEXT)";
var msgKey = /* @__PURE__ */ __name((e) => String(e.emp_no || "").trim().toUpperCase() || "#" + e.id, "msgKey");
async function msgSend(DB, ids, title, text, by) {
  ids = (Array.isArray(ids) ? ids : []).map(Number).filter(Boolean).slice(0, 500);
  text = String(text || "").trim().slice(0, 1e3);
  title = String(title || "").trim().slice(0, 60) || "\u7BA1\u7406\u8655\u8A0A\u606F";
  if (!ids.length || !text)
    return { error: "\u8ACB\u9078\u6536\u4EF6\u4EBA\u4E26\u8F38\u5165\u5167\u5BB9" };
  const es = (await DB.prepare("SELECT id, name, emp_no FROM employees WHERE id IN (SELECT value FROM json_each(?))").bind(JSON.stringify(ids)).all()).results;
  if (!es.length)
    return { error: "\u627E\u4E0D\u5230\u6536\u4EF6\u4EBA" };
  await DB.prepare("INSERT INTO admin_notices (ms, title, body, to_emp_nos, source, read_json) VALUES (?, ?, ?, ?, ?, '{}')").bind(Date.now(), title, text + (by ? "\n\u2014\u2014 " + by : ""), [...new Set(es.map(msgKey))].join(","), "\u5F8C\u53F0\u8A0A\u606F\uFF5C" + es.map((e) => e.name).join("\u3001").slice(0, 200)).run();
  return { ok: true, n: es.length };
}
__name(msgSend, "msgSend");
async function msgList(DB) {
  await DB.prepare(MSG_SQL).run();
  try {
    await DB.prepare("ALTER TABLE emp_msg ADD COLUMN diag TEXT").run();
  } catch (e) {
  }
  const rows = (await DB.prepare(`SELECT m.id, m.ms, m.body, m.diag, m.to_names, m.reply, m.reply_ms, m.reply_by, e.name, e.emp_no, (SELECT name FROM sites WHERE id = e.site_id) AS site
    FROM emp_msg m JOIN employees e ON e.id = m.emp_id WHERE m.ms >= ? ORDER BY (m.reply IS NULL) DESC, m.ms DESC LIMIT 200`).bind(Date.now() - 60 * 864e5).all()).results;
  return rows.map((r) => ({ ...r, when: twDate(r.ms).slice(5) + " " + twClock(r.ms), replyWhen: r.reply_ms ? twDate(r.reply_ms).slice(5) + " " + twClock(r.reply_ms) : "" }));
}
__name(msgList, "msgList");
async function msgReply(DB, id, text, by) {
  await DB.prepare(MSG_SQL).run();
  const m = await DB.prepare("SELECT m.id, m.body, e.id AS eid, e.name, e.emp_no FROM emp_msg m JOIN employees e ON e.id = m.emp_id WHERE m.id = ?").bind(id).first();
  text = String(text || "").trim().slice(0, 1e3);
  if (!m || !text)
    return { error: "\u8ACB\u8F38\u5165\u56DE\u8986\u5167\u5BB9" };
  await DB.prepare("UPDATE emp_msg SET reply = ?, reply_ms = ?, reply_by = ? WHERE id = ?").bind(text, Date.now(), by, m.id).run();
  await DB.prepare("INSERT INTO admin_notices (ms, title, body, to_emp_nos, source, read_json) VALUES (?, ?, ?, ?, ?, '{}')").bind(Date.now(), "\u7BA1\u7406\u8655\u56DE\u8986", "\u60A8\u53CD\u6620\u7684\uFF1A\u300C" + m.body.slice(0, 80) + "\u300D\n\u56DE\u8986\uFF1A" + text + "\n\u2014\u2014 " + by, msgKey({ id: m.eid, emp_no: m.emp_no }), "\u54E1\u5DE5\u53CD\u6620\u56DE\u8986#" + m.id).run();
  return { ok: true };
}
__name(msgReply, "msgReply");
var isMsgAdmin = /* @__PURE__ */ __name((emp) => MSG_ADMIN_NOS.includes(String(emp.emp_no || "").trim().toUpperCase()), "isMsgAdmin");
async function apiMsg(req, env, url) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active)
    return json({ error: "\u8ACB\u5148\u7D81\u5B9A" }, 401);
  const DB = env.DB;
  await DB.prepare(MSG_SQL).run();
  const sub = url ? url.pathname.replace("/api/msg", "") : "";
  if (sub) {
    if (!isMsgAdmin(emp))
      return json({ error: "\u6C92\u6709\u6B0A\u9650" }, 403);
    if (sub === "/people")
      return json({ people: (await DB.prepare("SELECT e.id, e.name, e.emp_no, e.site_id, (SELECT name FROM sites WHERE id = e.site_id) AS site FROM employees e WHERE e.active = 1 ORDER BY e.name").all()).results });
    if (sub === "/inbox")
      return json({ rows: await msgList(DB) });
    const b = await body(req) || {};
    if (sub === "/send" && req.method === "POST") {
      const r = await msgSend(DB, b.ids, b.title, b.body, emp.name);
      if (r.ok)
        await audit(env, emp.name, "\u767C\u8A0A\u606F", r.n + " \u4EBA\uFF5C" + String(b.body || "").slice(0, 200));
      return json(r, r.error ? 400 : 200);
    }
    if (sub === "/reply" && req.method === "POST") {
      const r = await msgReply(DB, b.id, b.body, emp.name);
      if (r.ok)
        await audit(env, emp.name, "\u56DE\u8986\u54E1\u5DE5\u53CD\u6620", String(b.body || "").slice(0, 200));
      return json(r, r.error ? 400 : 200);
    }
    return json({ error: "Not found" }, 404);
  }
  if (req.method === "POST") {
    const b = await body(req) || {}, text = String(b.body || "").trim().slice(0, 1e3);
    if (!text)
      return json({ error: "\u8ACB\u8F38\u5165\u5167\u5BB9" }, 400);
    const ai = await approverInfo(env, emp.id).catch(() => ({ approvers: [] }));
    const sups = [];
    for (const a of ai.approvers || [])
      if (a.emp_id && a.emp_id !== emp.id) {
        const x = await DB.prepare("SELECT id, name, emp_no FROM employees WHERE id = ?").bind(a.emp_id).first();
        if (x)
          sups.push(x);
      }
    const toNames = ["\u8CC7\u8A0A\u90E8"].concat(sups.map((x) => x.name)).join("\u3001");
    const pg = (await DB.prepare("SELECT ms, kind, lat, lng, acc, err, ua FROM pings WHERE emp_id = ? ORDER BY ms DESC LIMIT 5").bind(emp.id).all()).results;
    const ss = await activeSites(env);
    const ua = (pg.find((x) => x.ua) || {}).ua || req.headers.get("User-Agent") || "";
    const dev = /iPhone|iPad/.test(ua) ? "iPhone" + (/CriOS/.test(ua) ? "\uFF0FChrome" : /Line\//.test(ua) ? "\uFF0FLINE \u5167\u5EFA" : "\uFF0FSafari") : /Android/.test(ua) ? "Android" + (/Line\//.test(ua) ? "\uFF0FLINE \u5167\u5EFA" : /wv\)/.test(ua) ? "\uFF0FApp" : "\uFF0FChrome") : ua.slice(0, 40);
    const KN = { in: "\u4E0A\u73ED", out: "\u4E0B\u73ED", check: "\u7C3D\u5230" };
    const lines = pg.map((x) => twDate(x.ms).slice(5) + " " + twClock(x.ms) + " " + (KN[x.kind] || "\u958B\u555F") + " " + (x.lat == null ? "\u6C92\u5B9A\u4F4D" + (x.err ? "(" + x.err + ")" : "") : ((matchSite(ss, x.lat, x.lng).at || {}).name || "\u4E0D\u5728\u6848\u5834") + (x.acc ? " \xB1" + Math.round(x.acc) + "m" : "")));
    const rq = (await DB.prepare("SELECT kind, io, time, status FROM requests WHERE emp_id = ? AND date = ?").bind(emp.id, twDate(Date.now())).all()).results.map((x) => (x.kind === "punch" ? "\u88DC\u5361" + (x.io === "in" ? "\u4E0A\u73ED" : "\u4E0B\u73ED") : x.kind) + " " + (x.time || "") + " " + (STATUS_NAME[x.status] || x.status));
    const diag = "\u624B\u6A5F\uFF1A" + dev + "\n\u6700\u8FD1\u7D00\u9304\uFF1A" + (lines.join("\uFF1B") || "\u7121") + (rq.length ? "\n\u4ECA\u5929\u7533\u8ACB\uFF1A" + rq.join("\uFF1B") : "");
    try {
      await DB.prepare("ALTER TABLE emp_msg ADD COLUMN diag TEXT").run();
    } catch (e) {
    }
    const r = await DB.prepare("INSERT INTO emp_msg (ms, emp_id, body, to_names, diag) VALUES (?, ?, ?, ?, ?)").bind(Date.now(), emp.id, text, toNames, diag).run();
    const site = emp.site_id ? await DB.prepare("SELECT name FROM sites WHERE id = ?").bind(emp.site_id).first() : null;
    const who = emp.name + (emp.emp_no ? " " + emp.emp_no : "") + (site ? "\uFF08" + site.name + "\uFF09" : "");
    const keys = new Set(MSG_ADMIN_NOS.concat(sups.map(msgKey)));
    keys.delete(msgKey(emp));
    if (keys.size)
      await DB.prepare("INSERT INTO admin_notices (ms, title, body, to_emp_nos, source, read_json) VALUES (?, ?, ?, ?, ?, '{}')").bind(Date.now(), "\u6545\u969C\u53CD\u6620\uFF1A" + emp.name, who + "\uFF1A" + text + "\n" + diag + "\n\uFF08\u5F8C\u53F0\u300C\u8A0A\u606F\uFF0F\u54E1\u5DE5\u53CD\u6620\u300D\u53EF\u56DE\u8986\uFF09", [...keys].join(","), "\u54E1\u5DE5\u53CD\u6620#" + r.meta.last_row_id).run();
    await audit(env, emp.name, "\u6545\u969C\u53CD\u6620", text.slice(0, 200) + "\uFF5C" + diag.slice(0, 300));
    return json({ ok: true, to: toNames });
  }
  const rows = (await DB.prepare("SELECT id, ms, body, to_names, reply, reply_ms, reply_by FROM emp_msg WHERE emp_id = ? ORDER BY ms DESC LIMIT 20").bind(emp.id).all()).results;
  return json({ admin: isMsgAdmin(emp), items: rows.map((r) => ({ id: r.id, when: twDate(r.ms).slice(5) + " " + twClock(r.ms), body: r.body, to: r.to_names, reply: r.reply, replyWhen: r.reply_ms ? twDate(r.reply_ms).slice(5) + " " + twClock(r.reply_ms) : null })) });
}
__name(apiMsg, "apiMsg");
async function apiNotices(req, env) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active)
    return json({ error: "\u6C92\u6709\u6B0A\u9650" }, 403);
  const no = String(emp.emp_no || "").trim().toUpperCase() || "#" + emp.id, keys = [no, "#" + emp.id];
  const mine = /* @__PURE__ */ __name((r) => String(r.to_emp_nos || "").split(/[,，\s]+/).map((x) => x.trim().toUpperCase()).some((x) => keys.includes(x)), "mine");
  if (req.method === "POST") {
    const b = await body(req) || {}, r = await env.DB.prepare("SELECT id, to_emp_nos, read_json FROM admin_notices WHERE id = ?").bind(Number(b.id) || 0).first();
    if (!r || !mine(r))
      return json({ error: "\u627E\u4E0D\u5230\u9019\u5247\u901A\u77E5" }, 404);
    let rd = {};
    try {
      rd = JSON.parse(r.read_json || "{}") || {};
    } catch (e) {
      rd = {};
    }
    if (!rd[no]) {
      rd[no] = Date.now();
      await env.DB.prepare("UPDATE admin_notices SET read_json = ? WHERE id = ?").bind(JSON.stringify(rd), r.id).run();
    }
    return json({ ok: true });
  }
  const rows = (await env.DB.prepare("SELECT id, ms, title, body, to_emp_nos, source, read_json FROM admin_notices WHERE ms >= ? ORDER BY ms DESC LIMIT 100").bind(Date.now() - 30 * 864e5).all()).results.filter(mine).filter((r) => r.ms >= Date.now() - 864e5 || !String(r.read_json || "").includes('"' + no + '"'));
  /* 有待我核准時，通知最上面放一則（陳軒朋 12/04），點了跳到「待我核准」 */
  const top = [];
  if (emp.nueip_uid) {
    try {
      const pend = (await env.DB.prepare("SELECT emp_id FROM requests WHERE status = 'pending' AND emp_id <> ? LIMIT 300").bind(emp.id).all()).results;
      if (pend.length) {
        const ms = await myApprovees(env, emp), n = pend.filter((r) => ms.has(r.emp_id)).length;
        if (n) top.push({ id: "appr", when: "現在", title: "待我核准 " + n + " 筆", body: "點這裡到「待我核准」處理（請假、補卡）。", read: false, go: "appr" });
      }
    } catch (x) {
    }
  }
  return json({ items: top.concat(rows.map((r) => {
    let rd = {};
    try {
      rd = JSON.parse(r.read_json || "{}") || {};
    } catch (e) {
      rd = {};
    }
    return { id: r.id, when: twDate(r.ms).slice(5) + " " + twClock(r.ms), title: r.title, body: r.body, read: !!rd[no] };
  })) });
}
__name(apiNotices, "apiNotices");
async function apiMyAttendance(req, env, url) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active)
    return json({ error: "\u8ACB\u5148\u7D81\u5B9A" }, 401);
  return json(await attendanceFor(env, emp, url.searchParams.get("month")));
}
__name(apiMyAttendance, "apiMyAttendance");
async function attendanceFor(env, emp, m) {
  const DB = env.DB, today = twDate(Date.now());
  const month = /^\d{4}-\d{2}$/.test(m || "") ? m : today.slice(0, 7);
  const from = month + "-01", last = new Date(Date.UTC(+month.slice(0, 4), +month.slice(5, 7), 0)).getUTCDate(), to = month + "-" + String(last).padStart(2, "0");
  const d0 = Date.parse(from + "T00:00:00Z") - TZ_OFFSET, d1 = Date.parse(to + "T00:00:00Z") - TZ_OFFSET + 864e5;
  const sites = await activeSites(env), days = {};
  const day = /* @__PURE__ */ __name((d) => days[d] ||= { date: d, shift: "", in: null, out: null, checks: [], reports: [], outs: [], leave: "", fix: [] }, "day");
  for (const p of (await DB.prepare("SELECT ms, kind, lat, lng FROM pings WHERE emp_id = ? AND ms >= ? AND ms < ? AND kind IN ('in', 'out', 'check') ORDER BY ms").bind(emp.id, d0, d1).all()).results) {
    const x = day(twDate(p.ms)), at = p.lat != null ? (matchSite(sites, p.lat, p.lng).at || {}).name || "\u4E0D\u5728\u6848\u5834" : "\u6C92\u6709\u5B9A\u4F4D\uFF08\u4E0D\u7B97\u51FA\u52E4\uFF09";
    if (p.kind === "in" && (!x.in || x.in.nl && p.lat != null))
      x.in = { time: twClock(p.ms), at, nl: p.lat == null };
    else if (p.kind === "out")
      x.out = { time: twClock(p.ms), at };
    else if (p.kind === "check")
      x.checks.push({ time: twClock(p.ms), at });
  }
  for (const s of (await DB.prepare("SELECT s.date, sh.name, sh.start, sh.end FROM schedule s JOIN shifts sh ON sh.code = s.shift_code WHERE s.emp_id = ? AND s.date BETWEEN ? AND ?").bind(emp.id, from, to).all()).results)
    day(s.date).shift = s.name + " " + s.start + "\u2013" + s.end;
  for (const r of (await DB.prepare("SELECT kind, status, date, date_to, io, time, time_to, leave_type FROM requests WHERE emp_id = ? AND status IN ('approved', 'pending') AND kind IN ('leave', 'punch', 'out') AND date <= ? AND COALESCE(date_to, date) >= ?").bind(emp.id, to, from).all()).results) {
    if (r.kind === "out") {
      day(r.date).outs.push(r.time + "\u2013" + r.time_to + " " + (r.leave_type || "") + (r.status === "pending" ? "\uFF08\u5F85\u6838\u51C6\uFF09" : ""));
      continue;
    }
    if (r.kind === "punch") {
      day(r.date).fix.push((r.io === "in" ? "\u88DC\u4E0A\u73ED " : "\u88DC\u4E0B\u73ED ") + r.time + (r.status === "pending" ? "\uFF08\u5F85\u6838\u51C6\uFF09" : ""));
      continue;
    }
    for (let d = r.date < from ? from : r.date; d <= (r.date_to || r.date) && d <= to; d = addDays(d, 1))
      day(d).leave = r.leave_type + (r.time ? " " + r.time + "\u2013" + r.time_to : "") + (r.status === "pending" ? "\uFF08\u5F85\u6838\u51C6\uFF09" : "");
  }
  for (const r of (await DB.prepare("SELECT ms, place, gps_site, gps_addr, lat FROM reports WHERE emp_id = ? AND ms >= ? AND ms < ? ORDER BY ms").bind(emp.id, d0, d1).all()).results)
    day(twDate(r.ms)).reports.push({ time: twClock(r.ms), place: r.place || "", at: r.gps_site || r.gps_addr || (r.lat != null ? "\u6709\u5B9A\u4F4D" : "\u6C92\u6709\u5B9A\u4F4D") });
  const list = Object.values(days).filter((x) => x.date <= today).sort((a, b) => a.date < b.date ? 1 : -1);
  return { month, name: emp.name, days: list, summary: { punchDays: list.filter((x) => x.in || x.out).length, leaveDays: list.filter((x) => x.leave).length } };
}
__name(attendanceFor, "attendanceFor");
async function apiMyBalance(req, env) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active)
    return json({ error: "\u8ACB\u5148\u7D81\u5B9A" }, 401);
  if (!emp.emp_no)
    return json({ rows: [], noEmpNo: true });
  const today = twDate(Date.now());
  const rows = (await env.DB.prepare("SELECT leave_type, year, period_start, period_end, grant_min, used_min, remain_min, expire_date FROM leave_balance WHERE UPPER(emp_no) = UPPER(?) ORDER BY leave_type, period_end DESC").bind(emp.emp_no).all()).results;
  const pick = /* @__PURE__ */ new Map(), own = await hasOwnAL(env, emp.id);
  for (const r of rows) {
    if (own && /特/.test(r.leave_type))
      continue;
    const cur = !r.period_end || r.period_end >= today;
    const k = r.leave_type;
    if (!pick.has(k) || cur && !pick.get(k).cur)
      pick.set(k, { ...r, cur });
  }
  const pend = (await env.DB.prepare("SELECT leave_type, COUNT(*) AS n FROM requests WHERE emp_id = ? AND kind = 'leave' AND status = 'pending' GROUP BY leave_type").bind(emp.id).all()).results;
  const gd = await isGuard(env, emp.id);
  const out = [...pick.values()].map((r) => /特/.test(r.leave_type) ? { type: r.leave_type, from: r.period_start, to: r.period_end, current: r.cur, remainText: "\u5269 " + balTxt("\u7279\u4F11", r.remain_min != null ? r.remain_min : (r.grant_min || 0) - (r.used_min || 0), gd), sub: "\u7D66\u5047 " + balTxt("\u7279\u4F11", r.grant_min || 0, gd) + (r.used_min ? "\uFF0C\u5DF2\u7528 " + balTxt("\u7279\u4F11", r.used_min, gd) : "") } : { type: r.leave_type, from: r.period_start, to: r.period_end, expire: r.expire_date, grant: r.grant_min, used: r.used_min, remain: r.remain_min != null ? r.remain_min : (r.grant_min || 0) - (r.used_min || 0), current: r.cur });
  if (!out.some((r) => /特/.test(r.type) && r.current)) {
    const a = await profileAL(env, emp.id, today, 0);
    if (a)
      out.unshift({ type: "\u7279\u4F11", current: true, from: a.period.split("\uFF5E")[0], to: a.period.split("\uFF5E")[1], remainText: "\u5269 " + dd(a.remain), sub: "\u4F9D\u52DE\u57FA\u6CD5\xA738\uFF1A\u5230\u8077 " + a.hire + "\uFF08" + a.label + "\uFF09\uFF0C\u672C\u5E74\u5EA6\u6CD5\u5B9A " + a.entitled + " \u5929" + (a.defer ? "\uFF0B\u4E0A\u5E74\u5EA6\u905E\u5EF6 " + dd(a.defer) : "") + (a.selfIn ? "\uFF1B\u8CC7\u6599\u8868\u586B\u5DF2\u4F11 " + dd(a.self) : "") + "\uFF1B\u7CFB\u7D71\u6838\u51C6 " + dd(a.sys) + "\u3002\u5E74\u5EA6\u7D50\u675F\u6C92\u4F11\u5B8C\u7684\uFF0C\u4F9D\u52DE\u57FA\u6CD5\u905E\u5EF6\u5230\u4E0B\u4E00\u5E74\u5EA6\u6216\u6298\u767C\u4EE3\u91D1" });
  }
  const y = today.slice(0, 4), used = {};
  for (const r of (await env.DB.prepare(`SELECT id, emp_id, date, date_to, time, time_to, leave_type FROM requests WHERE emp_id = ? AND kind = 'leave' AND status = 'approved' AND substr(date, 1, 4) = ?`).bind(emp.id, y).all()).results) {
    const l = leaveLaw(r.leave_type);
    if (!l || l.bal)
      continue;
    used[l.key] = (used[l.key] || 0) + (await leaveMinutes(env, r)).dayEq;
  }
  const SHORT = { \u4E8B\u5047: "\u4E00\u5E74 14 \u5929\uFF0C\u4E0D\u7D66\u85AA\uFF08\u542B\u5BB6\u5EAD\u7167\u9867\u5047 7 \u5929\uFF09", \u75C5\u5047: "\u672A\u4F4F\u9662\u4E00\u5E74 30 \u5929\uFF0C\u534A\u85AA", \u5BB6\u5EAD\u7167\u9867\u5047: "\u4E00\u5E74 7 \u5929\uFF0C\u4F75\u5165\u4E8B\u5047\uFF0C\u4E0D\u7D66\u85AA", \u751F\u7406\u5047: "\u6BCF\u6708 1 \u5929\uFF0C\u534A\u85AA", \u5A5A\u5047: "8 \u5929\uFF0C\u5DE5\u8CC7\u7167\u7D66", \u55AA\u5047: "\u4F9D\u89AA\u5C6C 3\uFF0F6\uFF0F8 \u5929\uFF0C\u5DE5\u8CC7\u7167\u7D66", \u7522\u6AA2\u5047: "7 \u5929\uFF0C\u5DE5\u8CC7\u7167\u7D66", \u966A\u7522\u6AA2\u53CA\u966A\u7522\u5047: "7 \u5929\uFF0C\u5DE5\u8CC7\u7167\u7D66", \u7522\u5047: "8 \u9031", \u516C\u50B7\u75C5\u5047: "\u4F9D\u5BE6\u969B\u9700\u8981\uFF0C\u5DE5\u8CC7\u7167\u7D66", \u516C\u5047: "\u4F9D\u5BE6\u969B\u9700\u8981\uFF0C\u5DE5\u8CC7\u7167\u7D66" };
  const law = [];
  for (const l of LEAVE_LAW) {
    if (l.bal || !(l.key in used) && l.key !== "\u75C5\u5047" && l.key !== "\u4E8B\u5047")
      continue;
    const u = Math.round((used[l.key] || 0) * 100) / 100;
    law.push({ type: l.key, used: u, limit: l.days || null, text: "\u4ECA\u5E74\u5DF2\u8ACB " + u + " \u5929" + (l.days ? "\uFF0F\u6CD5\u5B9A " + l.days + " \u5929" : ""), sub: SHORT[l.key] || "" });
  }
  const recs = [];
  for (const r of (await env.DB.prepare(`SELECT id, emp_id, status, date, date_to, time, time_to, leave_type, reason, note FROM requests WHERE emp_id = ? AND kind = 'leave' AND (substr(date, 1, 4) = ? OR status = 'pending') ORDER BY date DESC, id DESC LIMIT 100`).bind(emp.id, y).all()).results) {
    const m = await leaveMinutes(env, r);
    recs.push({ type: r.leave_type, date: r.date, to: r.date_to || r.date, time: r.time ? r.time + "\u2013" + r.time_to : "\u6574\u5929", days: m.dayEq, status: STATUS_NAME[r.status] || r.status, st: r.status, reason: r.reason || "", note: r.note || "" });
  }
  return json({ rows: out, law, records: recs, pending: pend });
}
__name(apiMyBalance, "apiMyBalance");
async function apiMyPayslips(req, env) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active)
    return json({ error: "\u8ACB\u5148\u7D81\u5B9A" }, 401);
  if (!emp.emp_no)
    return json({ rows: [], noEmpNo: true });
  const d = await payslipData(env, emp);
  return json(d);
}
async function payslipData(env, emp) {
  const rows = (await env.DB.prepare(`SELECT period, name, site, work_days, sched_days, late_min, early_min, absent_days, leave_json, base, allow, ot_pay, leave_deduct, other_deduct, labor, health, pension_self, gross, net, manual_json, confirmed_ms
    FROM payroll_draft WHERE UPPER(emp_no) = UPPER(?) AND confirmed_ms IS NOT NULL ORDER BY period DESC LIMIT 24`).bind(emp.emp_no).all()).results;
  const nm = baseName(emp.name), dept = (await env.DB.prepare("SELECT dept_name FROM staff WHERE uid = ?").bind(emp.nueip_uid || "").first() || {}).dept_name || "";
  const have = new Set(rows.map((r) => r.period)), hist = [];
  const ps = (await env.DB.prepare("SELECT period, dept, title, status, base, daily, duty, full_att, perf, other, days, net, grade FROM pay_struct WHERE name = ? ORDER BY period DESC").bind(nm).all()).results;
  const byP = {};
  for (const r of ps)
    (byP[r.period] ||= []).push(r);
  for (const [period, list] of Object.entries(byP)) {
    if (have.has(period))
      continue;
    const pick = list.length === 1 ? list[0] : list.find((x) => x.dept && dept && (dept.includes(x.dept) || x.dept.includes(dept)));
    if (pick)
      hist.push({ ...pick, period, src: "struct" });
  }
  hist.sort((a, b) => b.period.localeCompare(a.period));
  return { rows: rows.map((r) => ({ ...r, confirmed: twDate(r.confirmed_ms) })), hist };
}
__name(payslipData, "payslipData");
__name(apiMyPayslips, "apiMyPayslips");
async function apiRequestMsg(req, env) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active)
    return json({ error: "\u8ACB\u5148\u7D81\u5B9A" }, 401);
  const b = await body(req) || {}, text = String(b.text || "").trim().slice(0, 300);
  if (!text)
    return json({ error: "\u8ACB\u8F38\u5165\u5167\u5BB9" }, 400);
  const r = await env.DB.prepare("SELECT id, emp_id FROM requests WHERE id = ?").bind(b.id).first();
  if (!r)
    return json({ error: "\u627E\u4E0D\u5230\u9019\u5F35\u7533\u8ACB" }, 404);
  const who = r.emp_id === emp.id ? "emp" : await canApprove(env, emp, r.emp_id) ? "boss" : null;
  if (!who)
    return json({ error: "\u4F60\u4E0D\u80FD\u5728\u9019\u5F35\u7533\u8ACB\u7559\u8A00" }, 403);
  await env.DB.prepare("INSERT INTO req_msgs (req_id, ms, who, name, text) VALUES (?, ?, ?, ?, ?)").bind(r.id, Date.now(), who, emp.name, text).run();
  await audit(env, emp.name, who === "emp" ? "\u56DE\u8986\u7533\u8ACB\u8A62\u554F" : "\u8A62\u554F\u7533\u8ACB", "#" + r.id + "\uFF1A" + text.slice(0, 100));
  return json({ ok: true });
}
__name(apiRequestMsg, "apiRequestMsg");
async function apiApprove(req, env) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active)
    return json({ error: "\u8ACB\u5148\u7D81\u5B9A" }, 401);
  const b = await body(req) || {};
  const r = await env.DB.prepare("SELECT emp_id FROM requests WHERE id = ?").bind(b.id).first();
  if (!r)
    return json({ error: "\u627E\u4E0D\u5230\u9019\u5F35\u7533\u8ACB" }, 404);
  if (!await canApprove(env, emp, r.emp_id))
    return json({ error: "\u4F60\u4E0D\u662F\u9019\u4F4D\u540C\u4EC1\u7684\u4E3B\u7BA1" }, 403);
  const out = await decide(env, b.id, !!b.ok, b.note, emp.name);
  return json(out, out.code || 200);
}
__name(apiApprove, "apiApprove");
async function apiMe(req, env) {
  const now = Date.now();
  const emp = await currentEmployee(req, env);
  if (!emp)
    return json({ bound: false, now });
  if (!emp.active)
    return json({ bound: false, disabled: true, now });
  if (await profileMissing(env, emp))
    return json({ bound: true, needProfile: true, name: emp.name, now, form: await profileForm(env, emp) });
  const shifts = emp.roam || emp.auto_ping ? await shiftsAround(env, emp.id, now) : [];
  const upcoming = shifts.filter((s) => s.end + WINDOW_MIN * 6e4 >= now).slice(0, 2).map((s) => ({ date: s.date, name: s.name, start: s.start, end: s.end }));
  const track = await trackState(env, emp, now);
  const poll = track.inWin;
  let locate = false;
  if (poll && emp.locate_req && now - emp.locate_req < 30 * 6e4) {
    const last = await env.DB.prepare("SELECT MAX(ms) AS ms FROM pings WHERE emp_id = ?").bind(emp.id).first();
    locate = !(last && last.ms >= emp.locate_req);
  }
  if (!emp.nueip_uid) {
    const r = (await env.DB.prepare("SELECT uid, emp_no, dept_id FROM staff WHERE name = ? AND active = 1").bind(emp.name).all()).results;
    if (r.length === 1) {
      await env.DB.prepare("UPDATE employees SET nueip_uid = ?, emp_no = COALESCE(emp_no, ?), nueip_dept = COALESCE(nueip_dept, ?) WHERE id = ?").bind(r[0].uid, r[0].emp_no, r[0].dept_id, emp.id).run();
      emp.emp_no = emp.emp_no || r[0].emp_no;
      await applyTrackRules(env.DB);
    }
  }
  const sup = await supReason(env.DB, emp);
  return json({
    bound: true,
    name: emp.name,
    empNo: emp.emp_no || "",
    canOut: true,
    viewer: !!emp.viewer,
    canReport: !!sup, isSup: !!sup,
    sites: (await activeSites(env)).map((s) => s.name),
    reports: sup ? (await env.DB.prepare("SELECT ms, type, place, gps_site, gps_addr, lat, lng FROM reports WHERE emp_id = ? AND ms >= ? ORDER BY ms DESC").bind(emp.id, Date.parse(twDate(now) + "T00:00:00Z") - TZ_OFFSET).all()).results.map((r) => ({ time: twClock(r.ms), type: r.type, place: r.place, at: r.gps_site || r.gps_addr || (r.lat != null ? r.lat.toFixed(5) + ", " + r.lng.toFixed(5) : "\u6C92\u6709\u5B9A\u4F4D") })) : void 0,
    now,
    windowMin: WINDOW_MIN,
    upcoming,
    checks: track.checks,
    poll,
    locate
  });
}
__name(apiMe, "apiMe");
var NOT_SITE_RE = /^[一二三四]?(處|部)|人員|機動|幹部|內勤|總管理|總公司|董事長|總經理|營運長|財務|品保|稽核|綜管|協理|^.?$/;
function siteNorm(s) {
  let t = String(s || "").toLowerCase().replace(/[\s()（）]/g, "");
  for (let k = 0; k < 3; k++)
    t = t.replace(/(管理委員會|股份有限公司|公寓大廈|商業大廈|商業大樓|社區|大廈|大樓|工地|[a-z]?[區棟])$/, "");
  return t;
}
__name(siteNorm, "siteNorm");
function siteLike(a, b) {
  if (!a || !b)
    return false;
  if (a === b)
    return true;
  const [s, l] = a.length <= b.length ? [a, b] : [b, a];
  if (s.length < 3)
    return false;
  if (l.includes(s))
    return true;
  let j = 0;
  for (const ch of l)
    if (ch === s[j])
      j++;
  if (j === s.length)
    return true;
  if (s.length === l.length) {
    let d = 0;
    for (let k = 0; k < s.length; k++)
      if (s[k] !== l[k])
        d++;
    return d <= 1;
  }
  return false;
}
__name(siteLike, "siteLike");
async function siteGaps(env) {
  const DB = env.DB;
  const sites = (await DB.prepare("SELECT name FROM sites WHERE active = 1").all()).results.map((s) => siteNorm(s.name));
  const ign = new Set(JSON.parse((await DB.prepare("SELECT v FROM settings WHERE k = 'site_ignore'").first() || {}).v || "[]"));
  const seen = JSON.parse((await DB.prepare("SELECT v FROM settings WHERE k = 'site_gaps_seen'").first() || {}).v || "{}");
  const cand = {};
  const add = /* @__PURE__ */ __name((name, src, n) => {
    name = String(name || "").trim();
    if (!name || NOT_SITE_RE.test(name) || ign.has(name))
      return;
    const k = siteNorm(name);
    if (!k || sites.some((s) => siteLike(s, k)))
      return;
    const c = cand[k] || (cand[k] = { name, src: [], n: 0 });
    if (!c.src.includes(src))
      c.src.push(src);
    c.n += n;
  }, "add");
  for (const r of (await DB.prepare("SELECT dept_name, COUNT(*) AS n FROM staff WHERE active = 1 AND dept_name IS NOT NULL GROUP BY dept_name").all()).results)
    add(r.dept_name, "\u4EBA\u6613\u90E8\u9580", r.n);
  for (const r of (await DB.prepare("SELECT site FROM profiles WHERE site IS NOT NULL AND site <> ''").all()).results)
    for (const part of String(r.site).split(/[、，,／\/;；\n]+/))
      add(part, "\u4EBA\u54E1\u8CC7\u6599", 1);
  const today = twDate(Date.now());
  const list = Object.values(cand).map((c) => ({ ...c, first: seen[c.name] || today })).sort((a, b) => b.first.localeCompare(a.first) || b.n - a.n);
  return list;
}
__name(siteGaps, "siteGaps");
async function mergeRoster(DB) {
  const r = await DB.prepare(`UPDATE employees SET
      nueip_uid = (SELECT uid FROM staff WHERE staff.name = employees.name AND active = 1),
      emp_no = COALESCE(emp_no, (SELECT emp_no FROM staff WHERE staff.name = employees.name AND active = 1)),
      nueip_dept = COALESCE(nueip_dept, (SELECT dept_id FROM staff WHERE staff.name = employees.name AND active = 1))
    WHERE nueip_uid IS NULL AND (SELECT COUNT(*) FROM staff WHERE staff.name = employees.name AND active = 1) = 1`).run();
  await applyTrackRules(DB);
  return r.meta ? r.meta.changes : 0;
}
__name(mergeRoster, "mergeRoster");
var idHash = /* @__PURE__ */ __name((env, id5) => sha256((env.ID_SALT || env.ADMIN_KEY || "clockin") + "|id5|" + id5), "idHash");
var idHashFull = /* @__PURE__ */ __name((env, id) => sha256((env.ID_SALT || env.ADMIN_KEY || "clockin") + "|id10|" + id), "idHashFull");
var ID_LETTER = "ABCDEFGHJKLMNPQRSTUVXYWZIO";
var normId = /* @__PURE__ */ __name((s) => String(s || "").toUpperCase().replace(/[\s-]+/g, ""), "normId");
function validId(s) {
  if (!/^[A-Z][12890ABCD]\d{8}$/.test(s))
    return false;
  const v = ID_LETTER.indexOf(s[0]) + 10;
  const d2 = /\d/.test(s[1]) ? +s[1] : (ID_LETTER.indexOf(s[1]) + 10) % 10;
  let sum = Math.floor(v / 10) + v % 10 * 9 + d2 * 8;
  for (let i = 2; i < 9; i++)
    sum += +s[i] * (9 - i);
  return (sum + +s[9]) % 10 === 0;
}
__name(validId, "validId");
var oneOff = /* @__PURE__ */ __name((a, b) => {
  if (a.length !== b.length || a === b)
    return false;
  let d = 0;
  for (let i = 0; i < a.length; i++)
    if (a[i] !== b[i])
      d++;
  return d === 1;
}, "oneOff");
async function matchId(env, name, id) {
  const DB = env.DB, hf = await idHashFull(env, id), h5 = await idHash(env, id.slice(-5));
  const rows = (await DB.prepare("SELECT h, full FROM idv WHERE name = ?").bind(name).all()).results;
  if (!rows.length)
    return { none: true, hf, h5 };
  const fulls = rows.filter((r) => r.full);
  if (fulls.length)
    return { match: fulls.some((r) => r.h === hf), hf, h5 };
  if (rows.some((r) => r.h === h5)) {
    await DB.prepare("INSERT OR IGNORE INTO idv (name, h, src, full) VALUES (?, ?, 'upgrade', 1)").bind(name, hf).run();
    return { match: true, hf, h5 };
  }
  return { match: false, hf, h5 };
}
__name(matchId, "matchId");
async function employmentMap(env) {
  const out = /* @__PURE__ */ new Map();
  let rows = [];
  try {
    rows = (await env.DB.prepare(`SELECT e.id AS emp_id, x.status, x.since, x.updated_ms FROM employees e JOIN emp_employment x
      ON x.emp_id = e.id OR (x.emp_id IS NULL AND x.name = e.name AND (x.emp_no = '' OR UPPER(x.emp_no) = UPPER(COALESCE(e.emp_no, ''))))
      ORDER BY x.updated_ms`).all()).results;
  } catch (e) {
    return out;
  }
  for (const r of rows)
    out.set(r.emp_id, { status: r.status, since: r.since || "" });
  return out;
}
__name(employmentMap, "employmentMap");
var resignedOn = /* @__PURE__ */ __name((em, empId, date) => {
  const x = em.get(empId);
  return !!(x && x.status === "\u96E2\u8077" && x.since && x.since < date);
}, "resignedOn");
async function processLineQueue(env) {
  const DB = env.DB;
  try {
    await DB.prepare("CREATE TABLE IF NOT EXISTS hr_line_queue (id INTEGER PRIMARY KEY AUTOINCREMENT, ms INTEGER NOT NULL, kind TEXT NOT NULL, name TEXT, id_no TEXT, emp_no TEXT, line_log_id INTEGER, sender TEXT, raw TEXT, status TEXT NOT NULL DEFAULT 'pending', result TEXT, emp_id INTEGER, done_ms INTEGER)").run();
  } catch (e) {
    return;
  }
  const rows = (await DB.prepare("SELECT * FROM hr_line_queue WHERE status = 'pending' ORDER BY id LIMIT 50").all()).results;
  for (const q of rows) {
    const id = normId(q.id_no), mask = id ? id.slice(0, 2) + "*****" + id.slice(7) : "";
    let status = "done", result = "", empId = null;
    const name = String(q.name || "").replace(/\s+/g, "");
    if (!validId(id)) {
      status = "check";
      result = "\u8EAB\u5206\u8B49\u5B57\u865F\u6AA2\u67E5\u78BC\u4E0D\u5C0D\uFF0C\u5F85\u78BA\u8A8D";
    } else {
      const hf = await idHashFull(env, id);
      const known = (await DB.prepare("SELECT DISTINCT name FROM idv WHERE h = ?").bind(hf).all()).results.map((x) => x.name);
      if (q.kind === "quit") {
        const nm = known[0] || name;
        const es = (await DB.prepare("SELECT id, name, active FROM employees WHERE name = ? OR name LIKE ? || '(%'").bind(nm, nm).all()).results;
        const act = es.filter((e) => e.active);
        if (!known.length) {
          status = "check";
          result = "\u7CFB\u7D71\u6C92\u6709\u9019\u500B\u8EAB\u5206\u8B49\uFF08" + (name || "?") + "\uFF09\uFF0C\u672A\u505C\u7528\uFF0C\u5F85\u78BA\u8A8D";
        } else if (es.length) {
          empId = (act[0] || es[0]).id;
          result = "\u9000\u4FDD\uFF1A" + nm + "\uFF08\u8EAB\u5206\u8B49\u6BD4\u5C0D\u672C\u4EBA\uFF09\uFF1B\u5E33\u865F\u4E0D\u505C\u7528\uFF0C\u5728\u8077\u72C0\u614B\u4EE5\u52A0\u9000\u4FDD\u7D00\u9304\uFF08emp_employment\uFF09\u70BA\u6E96";
        } else {
          status = "check";
          result = nm + " \u6C92\u6709\u6253\u5361\u5E33\u865F\uFF0C\u5F85\u78BA\u8A8D";
        }
      } else if (q.kind === "add") {
        if (!name || name.length < 2) {
          status = "check";
          result = "\u6293\u4E0D\u5230\u59D3\u540D\uFF0C\u5F85\u78BA\u8A8D";
        } else if (known.length && !known.includes(name)) {
          status = "check";
          result = "\u9019\u500B\u8EAB\u5206\u8B49\u5DF2\u767B\u8A18\u70BA\u300C" + known.join("\u3001") + "\u300D\uFF0C\u548C\u8A0A\u606F\u59D3\u540D\u300C" + name + "\u300D\u4E0D\u540C\uFF0C\u5F85\u78BA\u8A8D";
        } else if (!known.length && await DB.prepare("SELECT 1 FROM idv WHERE name = ? AND full = 1 AND h <> ?").bind(name, hf).first()) {
          status = "check";
          result = "\u7CFB\u7D71\u5DF2\u6709\u540C\u540D\u300C" + name + "\u300D\u4F46\u8EAB\u5206\u8B49\u4E0D\u540C\uFF08\u540C\u540D\u4E0D\u540C\u4EBA\uFF09\uFF0C\u672A\u5EFA\u6A94\uFF0C\u5F85\u78BA\u8A8D";
        } else {
          await DB.prepare("INSERT OR IGNORE INTO idv (name, h, src, full) VALUES (?, ?, 'line\u52A0\u4FDD', 1)").bind(name, hf).run();
          let e = await DB.prepare("SELECT id, name, active, emp_no FROM employees WHERE name = ?").bind(name).first();
          if (e && !e.active) {
            await DB.prepare("UPDATE employees SET active = 1 WHERE id = ?").bind(e.id).run();
            result = "\u56DE\u4EFB\uFF1A\u91CD\u65B0\u555F\u7528 " + e.name;
          } else if (e)
            result = e.name + " \u5DF2\u6709\u5E33\u865F\uFF0C\u5DF2\u88DC\u767B\u8EAB\u5206\u8B49";
          else {
            await DB.prepare("INSERT OR IGNORE INTO employees (name, reg_code, created_at, emp_no, need_profile) VALUES (?, ?, ?, ?, 1)").bind(name, regCode(), (/* @__PURE__ */ new Date()).toISOString(), q.emp_no || null).run();
            e = await DB.prepare("SELECT id, name, emp_no FROM employees WHERE name = ?").bind(name).first();
            result = "\u9810\u5148\u5EFA\u6A94\uFF1A" + name + (q.emp_no ? " " + q.emp_no : "") + "\uFF0C\u672C\u4EBA\u7528\u59D3\u540D\uFF0B\u8EAB\u5206\u8B49\u76F4\u63A5\u767B\u5165\uFF0C\u767B\u5165\u5F8C\u586B\u4EBA\u54E1\u8CC7\u6599\u8868";
          }
          if (e && q.emp_no && !e.emp_no)
            await DB.prepare("UPDATE employees SET emp_no = ? WHERE id = ? AND emp_no IS NULL").bind(q.emp_no, e.id).run();
          empId = e ? e.id : null;
        }
      } else {
        status = "check";
        result = "\u770B\u4E0D\u51FA\u662F\u52A0\u4FDD\u9084\u662F\u9000\u4FDD\uFF08" + (name || "?") + "\uFF09\uFF0C\u5F85\u78BA\u8A8D";
      }
    }
    await DB.prepare("UPDATE hr_line_queue SET id_no = ?, status = ?, result = ?, emp_id = ?, done_ms = ? WHERE id = ?").bind(mask, status, result, empId, Date.now(), q.id).run();
    await audit(env, "AI\u81EA\u52D5\u4E0A\u50B3", q.kind === "quit" ? "LINE\u9000\u4FDD\u7FA4\u7D44\u8655\u7406" : q.kind === "add" ? "LINE\u52A0\u4FDD\u7FA4\u7D44\u8655\u7406" : "LINE\u52A0\u9000\u4FDD\u5F85\u78BA\u8A8D", (name || "?") + " " + mask + (q.emp_no ? " " + q.emp_no : "") + "\uFF5C" + result);
  }
}
__name(processLineQueue, "processLineQueue");
async function checkId(env, name, idRaw, ip) {
  const DB = env.DB, now = Date.now();
  const f = await DB.prepare("SELECT n, until FROM bind_fail WHERE ip = ?").bind(ip).first();
  if (f && f.until > now)
    return { error: "\u8F38\u5165\u932F\u8AA4\u592A\u591A\u6B21\uFF0C\u8ACB " + Math.ceil((f.until - now) / 6e4) + " \u5206\u9418\u5F8C\u518D\u8A66", status: 429 };
  const fail = /* @__PURE__ */ __name(async (msg) => {
    const n = (f && f.until <= now && f.until > 0 ? 0 : f ? f.n : 0) + 1;
    await DB.prepare("INSERT INTO bind_fail (ip, n, until) VALUES (?, ?, ?) ON CONFLICT(ip) DO UPDATE SET n = excluded.n, until = excluded.until").bind(ip, n >= 5 ? 0 : n, n >= 5 ? now + 30 * 6e4 : 0).run();
    return { error: msg + (n >= 5 ? "\uFF08\u5DF2\u9396\u5B9A 30 \u5206\u9418\uFF09" : "\uFF08\u9084\u53EF\u518D\u8A66 " + (5 - n) + " \u6B21\uFF09"), status: 400 };
  }, "fail");
  const id = normId(idRaw);
  if (!validId(id))
    return { error: "\u8ACB\u8F38\u5165\u6B63\u78BA\u7684\u5B8C\u6574\u8EAB\u5206\u8B49\u5B57\u865F\uFF08\u4F8B\uFF1AA123456789\uFF09", status: 400, needId: true };
  const m = await matchId(env, name, id);
  const same = /* @__PURE__ */ __name(async () => {
    const ns = (await DB.prepare("SELECT DISTINCT name FROM idv WHERE h = ? AND name <> ?").bind(m.hf, name).all()).results.map((x) => x.name);
    if (!ns.length)
      return null;
    const es = (await DB.prepare(`SELECT name, active, nueip_uid FROM employees WHERE name IN (${ns.map(() => "?").join(",")})`).bind(...ns).all()).results;
    const pick = es.find((e) => e.active && e.nueip_uid) || es.find((e) => e.active) || (ns.length === 1 ? { name: ns[0] } : null);
    return pick ? { name: pick.name, ok: true, fixed: true, alias: name } : null;
  }, "same");
  if (!m.none) {
    if (m.match)
      return { name, ok: true };
    const s = await same();
    return s || fail("\u59D3\u540D\u8207\u8EAB\u5206\u8B49\u5B57\u865F\u5C0D\u4E0D\u4E0A");
  }
  {
    const s = await same();
    if (s)
      return s;
  }
  const near = (await DB.prepare("SELECT DISTINCT name FROM idv WHERE h = ? OR h = ?").bind(m.hf, m.h5).all()).results.filter((x) => oneOff(x.name, name));
  if (near.length === 1 && (await matchId(env, near[0].name, id)).match)
    return { name: near[0].name, ok: true, fixed: true };
  await DB.prepare("INSERT OR IGNORE INTO idv (name, h, src, full) VALUES (?, ?, 'self', 1)").bind(name, m.hf).run();
  return { name, ok: true, created: true };
}
__name(checkId, "checkId");
var SUP_TITLE_RE = /副總|經理|協理|襄理|督導|副理|幹部|主任|主管|處長|總經理|營運長|技術長|管理長/;
var SUP_DEPT_RE = /幹部|內勤|後勤|總管理處|財務|稽核|行政|人資|董事長/;
async function supReason(DB, emp) {
  if (emp.supervisor === 0)
    return null;
  if (emp.supervisor === 1)
    return "\u5F8C\u53F0\u52A0\u5165";
  const st = emp.nueip_uid ? await DB.prepare("SELECT title, dept_name FROM staff WHERE uid = ?").bind(emp.nueip_uid).first() : null;
  if (st && SUP_TITLE_RE.test(st.title || ""))
    return "\u8077\u7A31\uFF1A" + st.title;
  const lead = emp.nueip_uid ? await DB.prepare("SELECT COUNT(*) AS n FROM dept_map WHERE leader_uid = ?").bind(emp.nueip_uid).first() : null;
  if (lead && lead.n)
    return "NUEIP \u90E8\u9580\u4E3B\u7BA1\uFF08" + lead.n + " \u500B\u90E8\u9580\uFF09";
  if (st && SUP_DEPT_RE.test(st.dept_name || ""))
    return "\u90E8\u9580\uFF1A" + st.dept_name;
  const pf = await DB.prepare("SELECT title, dept FROM profiles WHERE emp_id = ?").bind(emp.id).first();
  if (pf && (SUP_TITLE_RE.test(pf.title || "") || SUP_DEPT_RE.test(pf.dept || "")))
    return "\u81EA\u586B\uFF1A" + (pf.dept || "") + " " + (pf.title || "");
  if (emp.viewer)
    return "\u8003\u52E4\u67E5\u6838\u5E33\u865F";
  return null;
}
__name(supReason, "supReason");
async function reverseAddr(lat, lng) {
  try {
    const r = await Promise.race([fetch(
      "https://nominatim.openstreetmap.org/reverse?format=json&zoom=18&accept-language=zh-TW&lat=" + lat + "&lon=" + lng,
      { headers: { "User-Agent": "hys-attendance/1.0 (clockin.aa22156921.workers.dev)" } }
    ), new Promise((ok) => setTimeout(() => ok(null), 5e3))]);
    if (!r || !r.ok)
      return null;
    const j = await r.json(), a = j && j.address;
    if (!a)
      return j && j.display_name ? String(j.display_name).slice(0, 120) : null;
    const name = j.name || a.building || a.amenity || a.shop || a.office || "";
    const addr = [a.city || a.county || a.state, a.town || a.suburb || a.city_district || a.district, a.road, a.house_number && (/號$/.test(a.house_number) ? a.house_number : a.house_number + "\u865F")].filter(Boolean).join("");
    return (addr + (name && !addr.includes(name) ? "\uFF08" + name + "\uFF09" : "")).slice(0, 120) || null;
  } catch (e) {
    return null;
  }
}
__name(reverseAddr, "reverseAddr");
async function apiReport(req, env) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active)
    return json({ error: "\u9019\u652F\u624B\u6A5F\u9084\u6C92\u7D81\u5B9A" }, 401);
  if (await profileMissing(env, emp))
    return NEED_PF();
  if (!await supReason(env.DB, emp))
    return json({ error: "\u4F60\u7684\u8077\u52D9\u6C92\u6709\u958B\u653E\u5831\u73ED\uFF0C\u8ACB\u806F\u7D61\u7BA1\u7406\u54E1" }, 403);
  const b = await body(req);
  if (!b)
    return json({ error: "\u8CC7\u6599\u683C\u5F0F\u932F\u8AA4" }, 400);
  const type = String(b.type || "").trim().slice(0, 20) || "\u5831\u73ED", place = String(b.place || "").trim().replace(/\s+/g, " ").slice(0, 60), note = String(b.note || "").trim().slice(0, 200);
  const hasPos = isNum(b.lat) && isNum(b.lng);
  const DB = env.DB, now = Date.now(), sites = await activeSites(env);
  const m = hasPos ? matchSite(sites, b.lat, b.lng) : { at: null }, gpsSite = m.at ? m.at.name : null;
  const geo = null, addr = hasPos ? await reverseAddr(b.lat, b.lng) : null;
  const okSite = gpsSite && !(isNum(b.acc) && b.acc > 1e3);
  const dist = null, verdict = okSite ? "ok" : "check";
  const vt = (hasPos ? "GPS\uFF1A" + (gpsSite || addr || b.lat.toFixed(5) + ", " + b.lng.toFixed(5)) + (isNum(b.acc) ? "\uFF08\u8AA4\u5DEE\u7D04 " + Math.round(b.acc) + " \u516C\u5C3A\uFF09" : "") : "\u6C92\u6709\u5B9A\u4F4D\uFF08\u624B\u6A5F\u672A\u958B\u5B9A\u4F4D\uFF09") + (okSite ? "" : "\uFF5C\u4E0D\u5728\u6848\u5834\uFF0C\u5F85\u7BA1\u7406\u8655\u5BE9\u6838");
  await DB.prepare(`INSERT INTO reports (emp_id, ms, type, place, note, lat, lng, acc, place_lat, place_lng, gps_site, gps_addr, dist, verdict, verdict_text) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).bind(emp.id, now, type, place, note, hasPos ? b.lat : null, hasPos ? b.lng : null, isNum(b.acc) ? b.acc : null, geo ? geo.lat : null, geo ? geo.lng : null, gpsSite, addr, dist, verdict, vt).run();
  if (hasPos)
    await DB.prepare("INSERT INTO pings (emp_id, ms, lat, lng, acc, kind, ip, ua) VALUES (?, ?, ?, ?, ?, 'check', ?, ?)").bind(emp.id, now, b.lat, b.lng, isNum(b.acc) ? b.acc : null, req.headers.get("CF-Connecting-IP") || null, (req.headers.get("User-Agent") || "").slice(0, 200)).run();
  await audit(env, emp.name, "\u5831\u73ED", type + "\uFF0F" + place + "\uFF0F" + vt);
  return json({ ok: true, time: twClock(now), at: !hasPos ? "\u6C92\u6709\u5B9A\u4F4D" : gpsSite || addr || b.lat.toFixed(5) + ", " + b.lng.toFixed(5) });
}
__name(apiReport, "apiReport");
async function reportsOn(env, date) {
  const d0 = Date.parse(date + "T00:00:00Z") - TZ_OFFSET, sitesO = await activeSites(env);
  return (await env.DB.prepare(`SELECT r.*, e.name, e.emp_no, s.title, s.dept_name FROM reports r JOIN employees e ON e.id = r.emp_id LEFT JOIN staff s ON s.uid = e.nueip_uid
    WHERE r.ms >= ? AND r.ms < ? ORDER BY r.ms DESC`).bind(d0, d0 + 864e5).all()).results.map((r) => ({ ...r, time: twClock(r.ms), counts: repCounts(r, sitesO) }));
}
__name(reportsOn, "reportsOn");
function annualLeaveDays(hire, today) {
  if (!DATE_RE.test(hire || ""))
    return null;
  const [y1, m1, d1] = hire.split("-").map(Number), [y2, m2, d2] = today.split("-").map(Number);
  const months = (y2 - y1) * 12 + (m2 - m1) - (d2 < d1 ? 1 : 0);
  if (months < 6)
    return 0;
  if (months < 12)
    return 3;
  const y = Math.floor(months / 12);
  return y < 2 ? 7 : y < 3 ? 10 : y < 5 ? 14 : y < 10 ? 15 : Math.min(30, 15 + (y - 9));
}
__name(annualLeaveDays, "annualLeaveDays");
var normTxt = /* @__PURE__ */ __name((s) => String(s || "").replace(/[\s（）()、，,]/g, "").replace(/臺/g, "\u53F0"), "normTxt");
function profileDiffs(r, sys) {
  const d = [], near = /* @__PURE__ */ __name((a, b) => {
    a = normTxt(a);
    b = normTxt(b);
    return !a || !b || a === b || a.includes(b) || b.includes(a);
  }, "near");
  if (!near(r.dept, sys.dept))
    d.push("\u90E8\u9580\uFF1A\u586B\u300C" + r.dept + "\u300D\uFF0C\u540D\u518A\u300C" + sys.dept + "\u300D");
  if (!near(r.title, sys.title))
    d.push("\u8077\u7A31\uFF1A\u586B\u300C" + r.title + "\u300D\uFF0C\u540D\u518A\u300C" + sys.title + "\u300D");
  if (r.hire_date && sys.hire && r.hire_date !== sys.hire.slice(0, 10))
    d.push("\u5165\u8077\u65E5\uFF1A\u586B " + r.hire_date + "\uFF0C\u540D\u518A " + sys.hire.slice(0, 10));
  if (r.email && sys.email && r.email.toLowerCase() !== sys.email.toLowerCase())
    d.push("Email\uFF1A\u586B " + r.email + "\uFF0C\u540D\u518A " + sys.email);
  if (r.pay_amount && sys.pay && Math.abs(r.pay_amount - sys.pay) > 1)
    d.push("\u85AA\u8CC7\uFF1A\u586B " + r.pay_amount + "\uFF0C\u85AA\u8CC7\u6A94 " + Math.round(sys.pay));
  if (r.pay_type && sys.payType && r.pay_type !== sys.payType)
    d.push("\u85AA\u8CC7\u65B9\u5F0F\uFF1A\u586B" + r.pay_type + "\uFF0C\u85AA\u8CC7\u6A94" + sys.payType);
  if (r.labor_ins && sys.labor && Math.abs(r.labor_ins - sys.labor) > 1)
    d.push("\u52DE\u4FDD\uFF1A\u586B " + r.labor_ins + "\uFF0C\u7CFB\u7D71 " + Math.round(sys.labor));
  if (r.health_ins && sys.health && Math.abs(r.health_ins - sys.health) > 1)
    d.push("\u5065\u4FDD\uFF1A\u586B " + r.health_ins + "\uFF0C\u7CFB\u7D71 " + Math.round(sys.health));
  if (r.al_used != null && sys.alUsed != null && Math.abs(r.al_used - sys.alUsed) >= 0.5)
    d.push("\u5DF2\u4F11\u7279\u4F11\uFF1A\u586B " + r.al_used + " \u5929\uFF0C\u7CFB\u7D71\u6838\u51C6 " + sys.alUsed + " \u5929");
  return d;
}
__name(profileDiffs, "profileDiffs");
async function profileMissing(env, emp) {
  try {
    if ((await env.DB.prepare("SELECT pf_skip FROM employees WHERE id = ?").bind(emp.id).first() || {}).pf_skip)
      return false;
  } catch (e) {
  }
  if (emp.need_profile || !await env.DB.prepare("SELECT 1 FROM profiles WHERE emp_id = ?").bind(emp.id).first())
    return true;
  return !await env.DB.prepare("SELECT 1 FROM idv WHERE name = ? AND full = 1").bind(baseName(emp.name)).first();
}
__name(profileMissing, "profileMissing");
var NEED_PF = /* @__PURE__ */ __name(() => json({ error: "\u8ACB\u5148\u586B\u5B8C\u4EBA\u54E1\u8CC7\u6599\u624D\u80FD\u6253\u5361", needProfile: true }, 428), "NEED_PF");
var baseName = /* @__PURE__ */ __name((n) => String(n || "").replace(/\(.*\)$/, ""), "baseName");
var PROFILE_FIELDS = { dept: 40, title: 30, phone: 20, email: 80, site: 40, address: 120 };
async function profileForm(env, emp) {
  const DB = env.DB;
  const p = await DB.prepare("SELECT dept, title, phone, email, site, address, hire_date, al_used, pay_type, pay_amount, labor_ins, health_ins FROM profiles WHERE emp_id = ?").bind(emp.id).first() || {};
  const st = emp.nueip_uid ? await DB.prepare("SELECT dept_name, title, email, arrive FROM staff WHERE uid = ?").bind(emp.nueip_uid).first() || {} : {};
  const hs = emp.site_id ? await DB.prepare("SELECT name FROM sites WHERE id = ?").bind(emp.site_id).first() : null;
  const sites = (await DB.prepare("SELECT name FROM sites WHERE active = 1 ORDER BY name").all()).results.map((r) => r.name);
  const depts = (await DB.prepare("SELECT DISTINCT dept_name AS n FROM staff WHERE active = 1 AND dept_name IS NOT NULL AND dept_name <> '' ORDER BY dept_name").all()).results.map((r) => r.n);
  const needId = !await DB.prepare("SELECT 1 FROM idv WHERE name = ? AND full = 1").bind(baseName(emp.name)).first();
  return {
    needId,
    dept: p.dept || st.dept_name || "",
    title: p.title || st.title || "",
    phone: p.phone || "",
    email: p.email || st.email || "",
    site: p.site || hs && hs.name || "",
    address: p.address || "",
    hireDate: p.hire_date || (DATE_RE.test(st.arrive || "") ? st.arrive : ""),
    alUsed: p.al_used == null ? "" : p.al_used,
    payType: p.pay_type || "",
    payAmount: p.pay_amount || "",
    laborIns: p.labor_ins || "",
    healthIns: p.health_ins || "",
    sites,
    depts
  };
}
__name(profileForm, "profileForm");
/* 員編規則（陳軒朋 11/30 訂，與人事資料後台共用號碼）：職務決定字首，新號從 600 起、各字首各自往下編。
   號碼計數放在人事資料後台的 hr-database.no_seq（綁定 NOS），兩邊不會撞號；另外也比對打卡系統與人易名冊已用的最大號。 */
var NO_RULES = [
  ["ccx", /秘書|財秘|行秘/], ["cct", /總幹事|社區經理/], ["w", /機動/], ["t", /夜班|安管/],
  ["q", /總公司|內勤|協理|幹部|經理|襄理|行政|督導|會計|人資|助理|專員|主任|處長|副總/], ["x", /日班|保全|管理員|特勤|警衛|門禁/]
];
function noPrefix(title) { for (const r of NO_RULES) if (r[1].test(String(title || ""))) return r[0]; return ""; }
__name(noPrefix, "noPrefix");
async function allocEmpNo(env, p) {
  let hi = 599;
  if (env.NOS) { try { const r = await env.NOS.prepare("SELECT last FROM no_seq WHERE prefix = ?").bind(p).first(); if (r) hi = Math.max(hi, +r.last || 0); } catch (x) { } }
  for (const q of ["SELECT emp_no AS n FROM employees WHERE lower(emp_no) LIKE ?", "SELECT emp_no AS n FROM staff WHERE lower(emp_no) LIKE ?"]) {
    try { for (const r of (await env.DB.prepare(q).bind(p + "%").all()).results) { const m = String(r.n || "").toLowerCase().match(/^([a-z]+)(\d+)$/); if (m && m[1] === p && +m[2] < 5000) hi = Math.max(hi, +m[2]); } } catch (x) { }
  }
  const n = hi + 1;
  if (env.NOS) { try { await env.NOS.prepare("INSERT INTO no_seq (prefix, last, updated_at) VALUES (?, ?, ?) ON CONFLICT(prefix) DO UPDATE SET last = MAX(last, excluded.last), updated_at = excluded.updated_at").bind(p, n, twDate(Date.now()) + " 打卡系統自動出編").run(); } catch (x) { } }
  return p + n;
}
__name(allocEmpNo, "allocEmpNo");
/* 沒有員編、姓名完整、職稱對得到規則 → 直接給號；回傳新員編或 "" */
async function autoEmpNo(env, empId, title, by) {
  const e = await env.DB.prepare("SELECT id, name, emp_no FROM employees WHERE id = ?").bind(empId).first();
  if (!e || String(e.emp_no || "").trim() || /測試|○|\(\d\)$/.test(e.name || "")) return "";
  const p = noPrefix(title);
  if (!p) return "";
  const no = await allocEmpNo(env, p);
  const r = await env.DB.prepare("UPDATE employees SET emp_no = ? WHERE id = ? AND (emp_no IS NULL OR emp_no = '')").bind(no, e.id).run();
  if (!r.meta || !r.meta.changes) return "";
  await audit(env, by || "系統自動出編", "自動出編", e.name + "：" + no + "（職稱「" + title + "」→ " + p + "）");
  return no;
}
__name(autoEmpNo, "autoEmpNo");
async function apiProfile(req, env) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active)
    return json({ error: "\u9019\u652F\u624B\u6A5F\u9084\u6C92\u7D81\u5B9A" }, 401);
  const b = await body(req);
  if (!b)
    return json({ error: "\u8CC7\u6599\u683C\u5F0F\u932F\u8AA4" }, 400);
  const v = {};
  for (const [k, n] of Object.entries(PROFILE_FIELDS))
    v[k] = String(b[k] == null ? "" : b[k]).trim().replace(/\s+/g, " ").slice(0, n);
  v.phone = v.phone.replace(/[^\d+#-]/g, "");
  const miss = [];
  if (!v.title)
    miss.push("\u8077\u4F4D");
  if (!v.site && !v.dept)
    miss.push("\u6848\u5834\u6216\u90E8\u8655");
  if (miss.length)
    return json({ error: "\u8ACB\u586B\u5BEB\uFF1A" + miss.join("\u3001") }, 400);
  const hire = String(b.hireDate || ""), al = b.alUsed === "" || b.alUsed == null ? NaN : Number(b.alUsed);
  if (hire && (!DATE_RE.test(hire) || hire < "1960-01-01" || hire > twDate(Date.now() + 31 * 864e5)))
    return json({ error: "\u8ACB\u586B\u6B63\u78BA\u7684\u5165\u8077\u65E5" }, 400);
  if (b.alUsed !== "" && b.alUsed != null && (!Number.isFinite(al) || al < 0 || al > 60 || Math.round(al * 2) !== al * 2))
    return json({ error: "\u8ACB\u586B\u672C\u5E74\u5EA6\u5DF2\u4F11\u7279\u4F11\u5929\u6578\uFF08\u6C92\u4F11\u904E\u586B 0\uFF0C\u53EF\u586B\u534A\u5929\u5982 1.5\uFF09" }, 400);
  if (false)
    return json({ error: "\u8ACB\u52FE\u9078\u300C\u4EE5\u4E0A\u8CC7\u6599\u7686\u771F\u5BE6\u586B\u5BEB\u300D" }, 400);
  if (v.address && v.address.length < 6)
    return json({ error: "\u901A\u8A0A\u5730\u5740\u8ACB\u586B\u5B8C\u6574\uFF08\u7E23\u5E02\u3001\u8DEF\u540D\u3001\u9580\u724C\uFF09" }, 400);
  if (v.phone && !/^(09\d{8}|\+?\d[\d#-]{6,18})$/.test(v.phone))
    return json({ error: "\u624B\u6A5F\u865F\u78BC\u683C\u5F0F\u4E0D\u5C0D\uFF08\u4F8B\uFF1A0912345678\uFF09" }, 400);
  if (v.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email))
    return json({ error: "Email \u683C\u5F0F\u4E0D\u5C0D" }, 400);
  const payType = ["\u6708\u85AA", "\u65E5\u85AA", "\u6642\u85AA"].includes(b.payType) ? b.payType : null;
  const money = /* @__PURE__ */ __name((x, max) => {
    if (x == null || x === "")
      return null;
    const n = Math.round(Number(String(x).replace(/[,，\s元]/g, "")));
    return Number.isFinite(n) && n > 0 && n <= max ? n : NaN;
  }, "money");
  const pay = money(b.payAmount, 1e6), lab = money(b.laborIns, 2e5), hea = money(b.healthIns, 5e5);
  if ([pay, lab, hea].some((n) => Number.isNaN(n)))
    return json({ error: "\u91D1\u984D\u8ACB\u586B\u6578\u5B57\uFF08\u4E0D\u77E5\u9053\u53EF\u4EE5\u7A7A\u767D\uFF09" }, 400);
  const DB = env.DB, now = Date.now();
  const nm = baseName(emp.name), idNo = normId(b.idNo);
  const hasFull = await DB.prepare("SELECT 1 FROM idv WHERE name = ? AND full = 1").bind(nm).first();
  const listed = hasFull ? [1] : [];
  if (!hasFull) {
    if (!validId(idNo))
      return json({ error: "\u8ACB\u586B\u6B63\u78BA\u7684\u5B8C\u6574\u8EAB\u5206\u8B49\u5B57\u865F\uFF08\u4F8B\uFF1AA123456789\uFF09" }, 400);
    const m = await matchId(env, nm, idNo);
    if (m.match === false)
      return json({ error: "\u8EAB\u5206\u8B49\u5B57\u865F\u8DDF\u4E4B\u524D\u767B\u8A18\u7684\u5C0D\u4E0D\u4E0A\uFF0C\u8ACB\u78BA\u8A8D\u6216\u806F\u7D61\u7BA1\u7406\u54E1" }, 400);
    if (m.none)
      await DB.prepare("INSERT OR IGNORE INTO idv (name, h, src, full) VALUES (?, ?, 'self', 1)").bind(nm, m.hf).run();
  }
  await DB.prepare("INSERT INTO profile_log (emp_id, ms, data) VALUES (?, ?, ?)").bind(emp.id, now, JSON.stringify({ ...v, hire, al, truthful: true, payType, pay, lab, hea, idSaved: !listed.length })).run();
  await DB.prepare(`INSERT INTO profiles (emp_id, dept, title, phone, email, site, address, hire_date, al_used, truthful_ms, pay_type, pay_amount, labor_ins, health_ins, updated_ms) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(emp_id) DO UPDATE SET dept = excluded.dept, title = excluded.title, phone = excluded.phone, email = excluded.email, site = excluded.site, address = excluded.address, hire_date = excluded.hire_date, al_used = excluded.al_used, truthful_ms = excluded.truthful_ms,
      pay_type = excluded.pay_type, pay_amount = excluded.pay_amount, labor_ins = excluded.labor_ins, health_ins = excluded.health_ins, updated_ms = excluded.updated_ms`).bind(emp.id, v.dept, v.title, v.phone, v.email || null, v.site, v.address, hire || null, Number.isFinite(al) ? al : null, now, payType, pay, lab, hea, now).run();
  const s = await DB.prepare("SELECT id FROM sites WHERE name = ? AND active = 1").bind(v.site).first();
  await DB.prepare("UPDATE employees SET need_profile = 0, site_id = COALESCE(site_id, ?) WHERE id = ?").bind(s ? s.id : null, emp.id).run();
  await audit(env, emp.name, "\u586B\u5BEB\u57FA\u672C\u8CC7\u6599", v.dept + "\uFF0F" + v.title + "\uFF0F" + v.site);
  const newNo = String(emp.emp_no || "").trim() ? "" : await autoEmpNo(env, emp.id, v.title, emp.name + "（填寫基本資料）");
  if (newNo)
    await DB.prepare("INSERT INTO admin_notices (ms, title, body, to_emp_nos, source, read_json) VALUES (?, ?, ?, ?, ?, '{}')").bind(now, "自動出編：" + emp.name + " " + newNo, emp.name + "　" + v.dept + "／" + v.title + "／" + v.site + "\n已依員編規則給號 " + newNo + "；NUEIP 尚未建帳號，請到人易建立。\n若此人其實已有人易員編（例如名字打錯字），請在後台改回原員編。", "Q103", "自動出編#" + emp.id).run();
  if (!newNo && !String(emp.emp_no || "").trim()) {
    const dup = await DB.prepare("SELECT 1 FROM admin_notices WHERE source = ? LIMIT 1").bind("\u65B0\u4EBA\u767B\u9304#" + emp.id).first();
    if (!dup)
      await DB.prepare("INSERT INTO admin_notices (ms, title, body, to_emp_nos, source, read_json) VALUES (?, ?, ?, ?, ?, '{}')").bind(now, "\u65B0\u4EBA\u767B\u9304\uFF1A" + emp.name, emp.name + "\u3000" + v.dept + "\uFF0F" + v.title + "\uFF0F" + v.site + "\n\u624B\u6A5F " + v.phone + (hire ? "\u3000\u5230\u8077 " + hire : "") + "\n\u4EBA\u6613\u67E5\u7121\u6B64\u4EBA\u3001\u5C1A\u7121\u54E1\u7DE8\uFF0C\u8ACB\u5B89\u6392\u5EFA\u6A94\u8207\u7D66\u865F\u3002", "Q103", "\u65B0\u4EBA\u767B\u9304#" + emp.id).run();
  }
  return json({ ok: true });
}
__name(apiProfile, "apiProfile");
async function apiLogout(req, env) {
  const t = deviceToken(req), emp = await currentEmployee(req, env);
  if (t)
    await env.DB.prepare("DELETE FROM devices WHERE device_hash = ?").bind(await sha256(t)).run();
  if (emp)
    await audit(env, emp.name, "\u54E1\u5DE5\u767B\u51FA", (req.headers.get("User-Agent") || "").slice(0, 120));
  return json({ ok: true }, 200, { "Set-Cookie": COOKIE + "=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax" });
}
__name(apiLogout, "apiLogout");
async function apiRegister(req, env) {
  const b = await body(req);
  if (!b)
    return json({ error: "\u8CC7\u6599\u683C\u5F0F\u932F\u8AA4" }, 400);
  if (b.consent !== true)
    return json({ error: "\u9700\u8981\u5148\u540C\u610F\u51FA\u52E4\u5B9A\u4F4D\u8AAA\u660E" }, 400);
  const existing = await currentEmployee(req, env);
  if (existing)
    return json({ error: "\u9019\u652F\u624B\u6A5F\u5DF2\u7D93\u7D81\u5B9A\u300C" + existing.name + "\u300D" }, 409);
  let name = String(b.name || "").replace(/\s+/g, "").slice(0, 30);
  const no = String(b.empNo || "").replace(/\s+/g, "").slice(0, 20);
  if (name.length < 2)
    return json({ error: "\u8ACB\u8F38\u5165\u4F60\u7684\u5B8C\u6574\u59D3\u540D" }, 400);
  const chk = await checkId(env, name, b.idNo || b.id5 || "", req.headers.get("CF-Connecting-IP") || "");
  if (chk.error)
    return json({ error: chk.error, needId: !!chk.needId }, chk.status || 400);
  if (chk.fixed)
    name = chk.name;
  const now = (/* @__PURE__ */ new Date()).toISOString(), token = randHex(32), hash = await sha256(token), ua = (req.headers.get("User-Agent") || "").slice(0, 300);
  const DB = env.DB;
  const roster = (await DB.prepare("SELECT uid, emp_no, name, dept_id FROM staff WHERE name = ? AND active = 1").bind(name).all()).results;
  let st = roster.length === 1 ? roster[0] : no ? roster.find((r) => r.emp_no.toUpperCase() === no.toUpperCase()) || null : null;
  const SEL = "SELECT id, name, nueip_uid, active, max_devices, (SELECT COUNT(*) FROM devices WHERE emp_id = employees.id) AS n FROM employees WHERE ";
  let emp = st ? await DB.prepare(SEL + "nueip_uid = ?").bind(st.uid).first() : null;
  if (!emp) {
    const byName = await DB.prepare(SEL + "name = ?").bind(name).first();
    const other = byName && (st && byName.nueip_uid && byName.nueip_uid !== st.uid || !st && roster.length > 1 && byName.n > 0);
    if (byName && !other)
      emp = byName;
  }
  if (emp && !emp.active) {
    const alt = await DB.prepare(SEL + "active = 1 AND emp_no IS NOT NULL AND emp_no <> '' AND UPPER(emp_no) = (SELECT UPPER(emp_no) FROM employees WHERE id = ?) ORDER BY (nueip_uid IS NULL), id LIMIT 1").bind(emp.id).first();
    if (alt)
      emp = alt;
    else
      return json({ error: "\u300C" + emp.name + "\u300D\u5DF2\u505C\u7528\uFF0C\u8ACB\u806F\u7D61\u7BA1\u7406\u54E1" }, 403);
  }
  if (emp)
    emp.max_devices = Math.max(emp.max_devices || 0, 3);
  if (emp && emp.n >= emp.max_devices) {
    if (!(chk.ok && !chk.created))
      return json({ error: "\u300C" + emp.name + "\u300D\u5DF2\u7D81\u5B9A " + emp.n + " \u53F0\u88DD\u7F6E\uFF0C\u8ACB\u806F\u7D61\u7BA1\u7406\u54E1" }, 409);
    const old = await DB.prepare("SELECT id, ua, bound_at FROM devices WHERE emp_id = ? ORDER BY bound_at, id LIMIT 1").bind(emp.id).first();
    if (old) {
      await DB.prepare("DELETE FROM devices WHERE id = ?").bind(old.id).run();
      await audit(env, emp.name, "\u66F4\u63DB\u88DD\u7F6E", "\u5DF2\u9054\u4E0A\u9650 " + emp.max_devices + " \u53F0\uFF0C\u8EAB\u5206\u8B49\u9A57\u8B49\u901A\u904E\uFF0C\u81EA\u52D5\u89E3\u9664\u6700\u820A\u7684\u7D81\u5B9A\uFF08" + String(old.bound_at || "").slice(0, 16) + "\uFF0C" + String(old.ua || "").slice(0, 80) + "\uFF09");
    }
  }
  if (!emp) {
    let store = name;
    for (let i = 2; await DB.prepare("SELECT id FROM employees WHERE name = ?").bind(store).first(); i++)
      store = name + "(" + (st && i === 2 ? st.emp_no : i) + ")";
    await DB.prepare("INSERT OR IGNORE INTO employees (name, reg_code, created_at) VALUES (?, ?, ?)").bind(store, regCode(), now).run();
    emp = await DB.prepare(SEL + "name = ?").bind(store).first();
  }
  await DB.prepare("INSERT INTO devices (emp_id, device_hash, ua, bound_at) VALUES (?, ?, ?, ?)").bind(emp.id, hash, ua, now).run();
  await DB.prepare("UPDATE employees SET bound_at = COALESCE(bound_at, ?), bound_ua = COALESCE(bound_ua, ?), consent_at = COALESCE(consent_at, ?) WHERE id = ?").bind(now, ua, now, emp.id).run();
  if (st && !emp.nueip_uid)
    await DB.prepare("UPDATE employees SET emp_no = ?, nueip_uid = ?, nueip_dept = COALESCE(?, nueip_dept) WHERE id = ?").bind(st.emp_no, st.uid, st.dept_id, emp.id).run();
  await applyTrackRules(DB);
  if (chk.created) {
    const has = await DB.prepare("SELECT 1 FROM profiles WHERE emp_id = ?").bind(emp.id).first();
    if (!has)
      await DB.prepare("UPDATE employees SET need_profile = 1 WHERE id = ?").bind(emp.id).run();
    await audit(env, emp.name, "\u81EA\u884C\u767B\u9304\u7D81\u5B9A", "\u540D\u55AE\u4E0A\u6C92\u6709\uFF0C\u5DF2\u8A18\u9304\u8EAB\u5206\u8B49\u5B57\u865F\uFF08\u96DC\u6E4A\uFF09");
  } else if (chk.ok)
    await audit(env, emp.name, "\u8EAB\u5206\u8B49\u9A57\u8B49\u7D81\u5B9A", chk.alias ? "\u4EE5\u300C" + chk.alias + "\u300D\u767B\u5165\uFF0C\u8EAB\u5206\u8B49\u76F8\u540C\uFF0C\u8996\u70BA\u540C\u4E00\u4EBA" : chk.fixed ? "\u59D3\u540D\u81EA\u52D5\u66F4\u6B63\u70BA " + chk.name : "");
  return json({ ok: true, name: emp.name, token }, 200, { "Set-Cookie": cookieHeader(token) });
}
__name(apiRegister, "apiRegister");
function matchSite(sites, lat, lng) {
  if (lat == null || lng == null || !sites.length)
    return { at: null, nearest: null };
  let best = null, nearest = null;
  for (const s of sites) {
    const d = distanceM(s.lat, s.lng, lat, lng);
    if (!nearest || d < nearest.d)
      nearest = { s, d };
    if (d <= s.radius && (!best || d < best.d))
      best = { s, d };
  }
  return {
    at: best ? { name: best.s.name, dist: Math.round(best.d) } : null,
    nearest: nearest ? { name: nearest.s.name, dist: Math.round(nearest.d) } : null
  };
}
__name(matchSite, "matchSite");
var activeSites = /* @__PURE__ */ __name(async (env) => (await env.DB.prepare("SELECT id, name, lat, lng, radius FROM sites WHERE active = 1").all()).results, "activeSites");
async function lastPunch(env, emp, sites, now) {
  const from = twMs(twDate(now), "00:00");
  const roam = !!(emp.roam || emp.auto_ping);
  const { results } = await env.DB.prepare("SELECT ms, lat, lng, kind FROM pings WHERE emp_id = ? AND ms >= ? AND kind IN ('in','out','check') AND lat IS NOT NULL ORDER BY ms DESC LIMIT 10").bind(emp.id, from).all();
  const r = results.find((x) => roam || matchSite(sites, x.lat, x.lng).at);
  if (!r)
    return null;
  const m = matchSite(sites, r.lat, r.lng);
  return { t: twClock(r.ms), kind: r.kind, located: true, site: m.at ? m.at.name : null, roam };
}
__name(lastPunch, "lastPunch");
async function apiPing(req, env) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active)
    return json({ error: "\u9019\u652F\u624B\u6A5F\u5C1A\u672A\u7D81\u5B9A" }, 401);
  if (await profileMissing(env, emp))
    return NEED_PF();
  const b = await body(req);
  if (!b)
    return json({ error: "\u8CC7\u6599\u683C\u5F0F\u932F\u8AA4" }, 400);
  const now = Date.now();
  const ok = isNum(b.lat) && isNum(b.lng) && Math.abs(b.lat) <= 90 && Math.abs(b.lng) <= 180;
  const err = ok ? null : String(b.err || "no_location").slice(0, 40);
  let kind = b.kind === "in" || b.kind === "out" || b.kind === "check" ? b.kind : null;
  if (kind === "check" && !await supReason(env.DB, emp))
    return json({ error: "\u4F60\u7684\u8077\u52D9\u6C92\u6709\u958B\u653E\u7C3D\u5230\uFF0C\u8ACB\u7528\u4E0A\u73ED\uFF0F\u4E0B\u73ED\u6253\u5361" }, 403);
  if (false && !kind && ok && !(emp.roam || emp.auto_ping)) { // 自動定位只當定位，不自動記上班
    const W0 = WINDOW_MIN * 6e4, sh = (await shiftsAround(env, emp.id, now)).find((x) => now >= x.start - W0 && now < x.end - W0);
    if (sh) {
      const ss = await activeSites(env), sid = sh.site_id || emp.site_id, as = sid ? ss.find((x) => x.id === sid) : null;
      const here = as ? distanceM(as.lat, as.lng, b.lat, b.lng) <= as.radius : !!matchSite(ss, b.lat, b.lng).at;
      const had = here && await env.DB.prepare("SELECT 1 FROM pings WHERE emp_id = ? AND kind = 'in' AND lat IS NOT NULL AND ms >= ?").bind(emp.id, sh.start - W0).first();
      if (here && !had)
        kind = "in";
    }
  }
  if (kind === "out" && b.kind === "out") {
    const P = await attParams(env), sh = (await shiftsAround(env, emp.id, now)).filter((x) => x.start <= now && now - x.end < 16 * 36e5).sort((a, c) => c.start - a.start)[0];
    let endMs = sh ? sh.end : null, sDate = sh ? sh.date : null;
    if (!sh && await supReason(env.DB, emp)) {
      const td = twDate(now), wd = (/* @__PURE__ */ new Date(td + "T00:00:00Z")).getUTCDay();
      if (wd && wd !== 6 && !LEAVE_HOLIDAYS.has(td) && now >= twMs(td, "09:00")) {
        endMs = twMs(td, "18:00");
        sDate = td;
      }
    }
    if (endMs) {
      let until = endMs + P.lateOut * 6e4;
      for (const x of (await env.DB.prepare("SELECT date, time, time_to FROM requests WHERE emp_id = ? AND kind = 'ot' AND status = 'approved' AND date IN (?, ?)").bind(emp.id, sDate, addDays(sDate, 1)).all()).results) {
        let oe = twMs(x.date, x.time_to);
        if (x.time_to <= x.time)
          oe += 864e5;
        until = Math.max(until, oe + 30 * 6e4);
      }
      if (now > until) {
        await audit(env, emp.name, "\u4E0B\u73ED\u904E\u665A\u88AB\u64CB", twClock(now) + "\uFF08\u4E0B\u73ED\u6642\u9593 " + twClock(endMs) + "\uFF0C\u8D85\u904E " + Math.round((now - endMs) / 6e4) + " \u5206\uFF09");
        return json({ ok: false, lateOut: true, now, error: "\u5DF2\u8D85\u904E\u4E0B\u73ED\u6642\u9593 " + twClock(endMs) + " \u592A\u4E45\uFF08" + Math.round((now - endMs) / 6e4) + " \u5206\u9418\uFF09\uFF0C\u4E0D\u80FD\u76F4\u63A5\u6309\u4E0B\u73ED\u3002\u8ACB\u6309\u300C\u88DC\u5361\u300D\u7533\u8ACB\u4E0B\u73ED\u6642\u9593\u4E26\u5BEB\u539F\u56E0\uFF1B\u6709\u52A0\u73ED\u8ACB\u5148\u7533\u8ACB\u52A0\u73ED\u3002" });
      }
    }
  }
  if ((b.kind === "in" || b.kind === "out") && !(emp.roam || emp.auto_ping)) {
    if (!ok) {
      await audit(env, emp.name, "\u6C92\u6709\u5B9A\u4F4D\u6253\u5361\u88AB\u64CB", twClock(now) + "\uFF08" + (b.kind === "in" ? "\u4E0A\u73ED" : "\u4E0B\u73ED") + "\uFF0C" + err + "\uFF09");
      return json({ ok: false, noSite: true, now, located: false, error: "\u6C92\u6709\u5B9A\u4F4D\uFF0C\u9019\u6B21\u6C92\u6709\u8A18\u9304\u3002\u8ACB\u6253\u958B\u5B9A\u4F4D\u5230\u6848\u5834\u518D\u6253\u4E00\u6B21\uFF0C\u6216\u6309\u300C\u88DC\u5361\u300D\u3002" });
    }
    const mm = matchSite(await activeSites(env), b.lat, b.lng);
    if (!mm.at) {
      await audit(env, emp.name, "\u7121\u5C0D\u61C9\u6848\u5834\u6253\u5361\u88AB\u64CB", twClock(now) + "\uFF08" + (b.kind === "in" ? "\u4E0A\u73ED" : "\u4E0B\u73ED") + (mm.nearest ? "\uFF0C\u6700\u8FD1\uFF1A" + mm.nearest.name : "") + "\uFF09");
      return json({ ok: false, noSite: true, now, located: true, nearest: mm.nearest, error: "\u9019\u88E1\u6C92\u6709\u5C0D\u61C9\u7684\u6848\u5834\uFF0C\u9019\u6B21\u6C92\u6709\u8A18\u9304\u3002\u8ACB\u5230\u6848\u5834\u518D\u6253\uFF0C\u6216\u6309\u300C\u88DC\u5361\u300D\u3002" });
    }
  }
  if (b.kind === "in") {
    const lk = await env.DB.prepare("SELECT ms, kind FROM pings WHERE emp_id = ? AND kind IN ('in', 'out') AND ms >= ? ORDER BY ms DESC LIMIT 1").bind(emp.id, twMs(twDate(now), "00:00")).first();
    if (lk && lk.kind === "in")
      return json({ ok: false, dupIn: true, now, error: "\u4ECA\u5929 " + twClock(lk.ms) + " \u5DF2\u7D93\u6253\u904E\u4E0A\u73ED\uFF0C\u9019\u6B21\u4E0D\u8A18\u9304\u3002\u8981\u5148\u6253\u4E0B\u73ED\uFF0C\u624D\u80FD\u518D\u6253\u4E0A\u73ED\u3002" });
  }
  const last = await env.DB.prepare("SELECT id, ms, lat FROM pings WHERE emp_id = ? ORDER BY ms DESC LIMIT 1").bind(emp.id).first();
  if (kind && last && now - last.ms < 2e4) {
    if (ok)
      await env.DB.prepare("UPDATE pings SET kind = ?, ms = ?, lat = ?, lng = ?, acc = ?, err = NULL WHERE id = ?").bind(kind, now, b.lat, b.lng, isNum(b.acc) ? b.acc : null, last.id).run();
    else
      await env.DB.prepare("UPDATE pings SET kind = ? WHERE id = ?").bind(kind, last.id).run();
  } else if (!(last && now - last.ms < 2e4)) {
    const vals = [
      ok ? b.lat : null,
      ok ? b.lng : null,
      ok && isNum(b.acc) ? b.acc : null,
      err,
      req.headers.get("CF-Connecting-IP") || "",
      (req.headers.get("User-Agent") || "").slice(0, 300)
    ];
    let mid = null;
    if (!kind && !(emp.roam || emp.auto_ping)) {
      const today = (await env.DB.prepare("SELECT id, ms, lat, lng, kind FROM pings WHERE emp_id = ? AND ms >= ? AND lat IS NOT NULL ORDER BY ms").bind(emp.id, twMs(twDate(now), "00:00")).all()).results;
      if (!ok && today.length)
        mid = "skip";
      else if (ok && today.length >= 2) {
        const ss = await activeSites(env);
        const place = /* @__PURE__ */ __name((lat, lng) => {
          const m2 = matchSite(ss, lat, lng);
          return m2.at ? "site:" + m2.at.id : null;
        }, "place");
        const same = /* @__PURE__ */ __name((x, y) => {
          const px = place(x.lat, x.lng), py = place(y.lat, y.lng);
          return px || py ? px === py : distanceM(x.lat, x.lng, y.lat, y.lng) <= 150;
        }, "same");
        const L = today[today.length - 1], P = today[today.length - 2], cur = { lat: b.lat, lng: b.lng };
        if (!L.kind && same(cur, L) && same(L, P))
          mid = L.id;
      }
    }
    if (mid === "skip") {
    } else if (mid)
      await env.DB.prepare("UPDATE pings SET ms = ?, lat = ?, lng = ?, acc = ?, err = ?, ip = ?, ua = ? WHERE id = ?").bind(now, ...vals, mid).run();
    else
      await env.DB.prepare("INSERT INTO pings (emp_id, ms, lat, lng, acc, err, ip, ua, kind) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(emp.id, now, ...vals, kind).run();
  }
  const sites = await activeSites(env);
  const m = ok ? matchSite(sites, b.lat, b.lng) : { at: null, nearest: null };
  const W = WINDOW_MIN * 6e4, shifts = emp.roam || emp.auto_ping ? await shiftsAround(env, emp.id, now) : [];
  let hit = null;
  for (const s of shifts) {
    if (Math.abs(now - s.start) <= W) {
      hit = { kind: "in", s };
      break;
    }
    if (Math.abs(now - s.end) <= W) {
      hit = { kind: "out", s };
      break;
    }
  }
  let site = null, distance = null, inRange = null;
  if (hit && (emp.roam || emp.auto_ping)) {
    site = m.at ? m.at.name : "\u5916\u52E4";
    distance = m.at ? m.at.dist : null;
    inRange = ok ? true : null;
  } else if (hit) {
    const sid = hit.s.site_id || emp.site_id;
    const assigned = sid ? sites.find((x) => x.id === sid) : null;
    if (assigned) {
      site = assigned.name;
      if (ok) {
        distance = Math.round(distanceM(assigned.lat, assigned.lng, b.lat, b.lng));
        inRange = distance <= assigned.radius;
      }
    } else if (ok) {
      site = m.at ? m.at.name : null;
      distance = m.at ? m.at.dist : null;
      inRange = !!m.at;
    }
  }
  return json({
    ok: true,
    now,
    located: ok,
    at: m.at,
    nearest: m.nearest,
    kind,
    hit: hit ? { kind: hit.kind, shift: hit.s.name, start: hit.s.start, end: hit.s.end } : null,
    site,
    distance,
    inRange,
    last: await lastPunch(env, emp, sites, now)
  });
}
__name(apiPing, "apiPing");
async function apiClearToday(req, env) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active)
    return json({ error: "\u9019\u652F\u624B\u6A5F\u5C1A\u672A\u7D81\u5B9A" }, 401);
  const now = Date.now(), from = twMs(twDate(now), "00:00");
  const rows = (await env.DB.prepare("SELECT id, ms, kind FROM pings WHERE emp_id = ? AND kind IN ('in', 'out') AND ms >= ? ORDER BY ms").bind(emp.id, from).all()).results;
  if (!rows.length)
    return json({ ok: true, now, cleared: 0 });
  await env.DB.prepare("DELETE FROM pings WHERE emp_id = ? AND kind IN ('in', 'out') AND ms >= ?").bind(emp.id, from).run();
  await audit(env, emp.name, "\u6E05\u9664\u4ECA\u5929\u6253\u5361", rows.map((r) => (r.kind === "in" ? "\u4E0A\u73ED " : "\u4E0B\u73ED ") + twClock(r.ms)).join("\u3001"));
  return json({ ok: true, now, cleared: rows.length });
}
__name(apiClearToday, "apiClearToday");
async function buildReport(env, from, to, opt = {}) {
  const { results: rows } = await env.DB.prepare(
    `SELECT s.emp_id, s.date, s.site_id AS s_site, e.name, e.emp_no, e.site_id AS e_site, e.roam, e.auto_ping, sh.code, sh.name AS shift, sh.start, sh.end
     FROM schedule s JOIN employees e ON e.id = s.emp_id JOIN shifts sh ON sh.code = s.shift_code
     WHERE s.date BETWEEN ? AND ? ORDER BY s.date, sh.start, e.name`
  ).bind(from, to).all();
  {
    const em = await employmentMap(env);
    for (let i = rows.length - 1; i >= 0; i--)
      if (resignedOn(em, rows[i].emp_id, rows[i].date))
        rows.splice(i, 1);
  }
  const sites = await activeSites(env);
  const siteMap = Object.fromEntries(sites.map((s) => [s.id, s]));
  const W = WINDOW_MIN * 6e4;
  const minMs = twMs(from, "00:00") - 864e5, maxMs = twMs(to, "23:59") + 2 * 864e5;
  const { results: pings } = await env.DB.prepare(`SELECT p.emp_id, e.name, e.emp_no, e.roam, e.auto_ping, p.ms, p.lat, p.lng, p.acc, p.ip, p.kind FROM pings p JOIN employees e ON e.id = p.emp_id
     WHERE p.ms BETWEEN ? AND ? AND p.lat IS NOT NULL AND p.kind IN ('in', 'out') ORDER BY p.ms`).bind(minMs, maxMs).all();
  const byEmp = {};
  for (const p of pings)
    (byEmp[p.emp_id] ||= []).push(p);
  const { results: fixes } = await env.DB.prepare(`SELECT emp_id, kind, status, date, io, time, time_to, decided_by FROM requests WHERE ${opt.strict ? "kind = 'punch' AND status = 'approved'" : "kind IN ('punch', 'out') AND status IN ('approved', 'pending')"} AND date BETWEEN ? AND ?`).bind(addDays(from, -1), to).all();
  for (const f of fixes) {
    const w = { emp_id: f.emp_id, ms: 0, manual: true, date: f.date, by: f.decided_by, pend: f.status === "pending", what: f.kind === "out" ? "\u5916\u51FA" : "\u88DC\u5361" };
    if (f.kind === "out") {
      if (f.time)
        (byEmp[f.emp_id] ||= []).push({ ...w, io: "in", time: f.time });
      if (f.time_to)
        (byEmp[f.emp_id] ||= []).push({ ...w, io: "out", time: f.time_to });
    } else
      (byEmp[f.emp_id] ||= []).push({ ...w, io: f.io, time: f.time });
  }
  const sib = await empSiblings(env), sids = /* @__PURE__ */ __name((id) => (sib.get(id) || { ids: [id] }).ids, "sids");
  const { results: leaves } = await env.DB.prepare(`SELECT emp_id, date, date_to, time, time_to, leave_type FROM requests WHERE kind = 'leave' AND status = 'approved' AND date <= ? AND date_to >= ?`).bind(to, from).all();
  const now = Date.now();
  const nmap = opt.nueip ? await nueipPunches(env, addDays(from, -1), to) : /* @__PURE__ */ new Map(), imp = opt.nueip ? await nueipImports(env, addDays(from, -1)) : /* @__PURE__ */ new Map();
  const report = rows.map((r) => {
    const { start, end } = shiftSpan(r.date, r);
    const roam = !!(r.roam || r.auto_ping);
    const site = roam ? null : siteMap[r.s_site || r.e_site] || null;
    const all = sids(r.emp_id).flatMap((id) => byEmp[id] || []);
    const inSite = /* @__PURE__ */ __name((p) => site && distanceM(site.lat, site.lng, p.lat, p.lng) <= site.radius || !!matchSite(sites, p.lat, p.lng).at, "inSite");
    const ps = all.filter((p) => !p.manual && (roam || p.kind !== "check" && inSite(p)));
    const fixIn = all.find((p) => p.manual && p.io === "in" && p.date === r.date);
    const fixOut = all.find((p) => p.manual && p.io === "out" && p.date === r.date);
    const leave = leaves.find((l) => sids(r.emp_id).includes(l.emp_id) && l.date <= r.date && l.date_to >= r.date);
    const pack = /* @__PURE__ */ __name((p) => {
      if (!p)
        return null;
      if (p.nueip)
        return { time: twClock(p.ms), ms: p.ms, lat: null, lng: null, acc: null, dist: null, inRange: true, at: "\u4EBA\u6613\u6253\u5361", nueip: true };
      if (p.manual)
        return { time: p.time, ms: p.ms, lat: null, lng: null, acc: null, dist: null, inRange: true, at: (p.what || "\u88DC\u5361") + (p.pend ? "\uFF08\u5F85\u5BE9\uFF09" : "\uFF08" + (p.by || "\u4E3B\u7BA1") + "\u6838\u51C6\uFF09"), manual: true };
      const m = matchSite(sites, p.lat, p.lng);
      const dist = site ? Math.round(distanceM(site.lat, site.lng, p.lat, p.lng)) : m.at ? m.at.dist : null;
      return {
        time: twClock(p.ms),
        ms: p.ms,
        lat: p.lat,
        lng: p.lng,
        acc: p.acc != null ? Math.round(p.acc) : null,
        dist,
        inRange: roam ? true : site ? dist <= site.radius : !!m.at,
        at: m.at ? m.at.name : null
      };
    }, "pack");
    let inStatus, inP = ps.find((p) => p.ms >= start - W && p.ms <= start + W);
    if (inP)
      inStatus = "ok";
    else {
      inP = ps.find((p) => p.ms > start + W && p.ms < end - W);
      if (inP)
        inStatus = "late";
      else
        inStatus = now < start + W ? "pending" : "missing";
    }
    const outCands = ps.filter((p) => p.ms >= end - W && p.ms <= end + W);
    let outStatus, outP = outCands[outCands.length - 1];
    if (outP)
      outStatus = "ok";
    else
      outStatus = now < end + W ? "pending" : "missing";
    if (fixIn && (inStatus === "missing" || inStatus === "late" || inStatus === "pending")) {
      fixIn.ms = twMs(r.date, fixIn.time);
      if (fixIn.ms < start - 12 * 36e5)
        fixIn.ms += 864e5;
      inP = fixIn;
      inStatus = fixIn.ms <= start + W ? "ok" : "late";
    }
    if (fixOut && (outStatus === "missing" || outStatus === "pending")) {
      fixOut.ms = twMs(r.date, fixOut.time);
      if (fixOut.ms < start)
        fixOut.ms += 864e5;
      outP = fixOut;
      outStatus = "ok";
    }
    let cmpWait = false, nueipTxt = null;
    if (opt.nueip) {
      const nx = r.emp_no ? nmap.get(r.date + "|" + String(r.emp_no).toUpperCase()) : null;
      const nIn = nx ? nueipMs(r.date, nx.nueip_in) : null, nOut = nx ? nueipMs(r.date, nx.nueip_out) : null;
      nueipTxt = nx ? (nx.nueip_in || "\u2014") + "\u2013" + (nx.nueip_out || "\u2014") : null;
      if (nIn != null && (inStatus === "missing" || inStatus === "pending")) {
        if (nIn >= start - W && nIn <= start + W) {
          inP = { ms: nIn, nueip: true };
          inStatus = "ok";
        } else if (nIn > start + W && nIn < end - W) {
          inP = { ms: nIn, nueip: true };
          inStatus = "late";
        }
      }
      if (nOut != null && (outStatus === "missing" || outStatus === "pending") && nOut >= end - W && nOut <= end + W) {
        outP = { ms: nOut, nueip: true };
        outStatus = "ok";
      }
      const done = /* @__PURE__ */ __name((dl) => !r.emp_no || r.date < NUEIP_CMP_FROM || (imp.get(r.date) || 0) >= dl, "done");
      if ((inStatus === "missing" || inStatus === "late") && !done(start + W)) {
        inStatus = "pending";
        cmpWait = true;
      }
      if (outStatus === "missing" && !done(end + W)) {
        outStatus = "pending";
        cmpWait = true;
      }
    }
    const fullLeave = leave && !leave.time;
    if (fullLeave) {
      if (!inP)
        inStatus = "leave";
      if (!outP)
        outStatus = "leave";
    }
    const inPack = pack(inP), outPack = pack(outP);
    if (inPack && inStatus === "late")
      inPack.lateMin = Math.round((inP.ms - start) / 6e4);
    return {
      date: r.date,
      name: r.name,
      empNo: r.emp_no || "",
      shift: r.shift,
      code: r.code,
      start: r.start,
      end: r.end,
      site: roam ? "\u5916\u52E4\uFF08\u4E0D\u6BD4\u5C0D\u6848\u5834\uFF09" : site ? site.name : "\uFF08\u73ED\u8868\u672A\u6307\u5B9A\uFF09",
      roam,
      inStatus,
      in: inPack,
      outStatus,
      out: outPack,
      cmpWait,
      nueip: nueipTxt,
      leave: leave ? leave.leave_type + (leave.time ? " " + leave.time + "\u2013" + leave.time_to : "") : null
    };
  });
  const spans = {};
  for (const r of rows)
    (spans[r.emp_id] ||= []).push(shiftSpan(r.date, r));
  const day = {};
  for (const p of pings) {
    if (p.roam || p.auto_ping)
      continue;
    if ((spans[p.emp_id] || []).some((x) => p.ms >= x.start - W && p.ms <= x.end + W))
      continue;
    const d = twDate(p.ms);
    if (d < from || d > to)
      continue;
    const k = p.emp_id + "|" + d;
    (day[k] ||= { emp_id: p.emp_id, date: d, name: p.name, empNo: p.emp_no || "", ps: [] }).ps.push(p);
  }
  for (const f of fixes) {
    if (f.date < from || f.date > to)
      continue;
    if (rows.some((r) => r.emp_id === f.emp_id && r.date === f.date))
      continue;
    const any = byEmp[f.emp_id] && byEmp[f.emp_id].find((p) => !p.manual);
    if (any && (any.roam || any.auto_ping))
      continue;
    const k = f.emp_id + "|" + f.date;
    if (!day[k]) {
      const e = await env.DB.prepare("SELECT name, emp_no, roam, auto_ping FROM employees WHERE id = ?").bind(f.emp_id).first();
      if (!e || e.roam || e.auto_ping)
        continue;
      day[k] = { emp_id: f.emp_id, date: f.date, name: e.name, empNo: e.emp_no || "", ps: [] };
    }
  }
  const packFree = /* @__PURE__ */ __name((p) => {
    if (!p)
      return null;
    if (p.manual)
      return { time: p.time, ms: p.ms, lat: null, lng: null, acc: null, dist: null, inRange: true, at: "\u88DC\u5361\uFF08" + (p.by || "\u4E3B\u7BA1") + "\u6838\u51C6\uFF09", manual: true };
    const m = matchSite(sites, p.lat, p.lng);
    return {
      time: twClock(p.ms),
      ms: p.ms,
      lat: p.lat,
      lng: p.lng,
      acc: p.acc != null ? Math.round(p.acc) : null,
      dist: m.at ? m.at.dist : null,
      inRange: !!m.at,
      at: m.at ? m.at.name : null,
      btn: p.kind || null
    };
  }, "packFree");
  for (const x of Object.values(day)) {
    const fixIn = fixes.find((f) => f.emp_id === x.emp_id && f.date === x.date && f.io === "in");
    const fixOut = fixes.find((f) => f.emp_id === x.emp_id && f.date === x.date && f.io === "out");
    const atSite = /* @__PURE__ */ __name((p) => !!matchSite(sites, p.lat, p.lng).at, "atSite");
    const pin = x.ps.find((p) => p.kind === "in" && atSite(p)), pout = x.ps.filter((p) => p.kind === "out" && atSite(p)).pop();
    let inP = pin || null;
    let outP = pout || null;
    if (!inP && fixIn) {
      fixIn.ms = twMs(x.date, fixIn.time);
      inP = fixIn;
    }
    if (!outP && fixOut) {
      fixOut.ms = twMs(x.date, fixOut.time);
      outP = fixOut;
    }
    if (!inP && !outP)
      continue;
    const inPack = packFree(inP), outPack = packFree(outP);
    const site = inPack && !inPack.manual && inPack.at || outPack && !outPack.manual && outPack.at || "\uFF08\u7121\u5C0D\u61C9\u6848\u5834\uFF09";
    const leave = leaves.find((l) => l.emp_id === x.emp_id && l.date <= x.date && l.date_to >= x.date);
    report.push({
      date: x.date,
      name: x.name,
      empNo: x.empNo,
      shift: "\u4F9D\u5B9A\u4F4D",
      code: "",
      start: inPack ? inPack.time : "",
      end: outPack ? outPack.time : "",
      site,
      roam: false,
      free: true,
      inStatus: inPack ? "ok" : "pending",
      in: inPack,
      outStatus: outPack ? "ok" : "pending",
      out: outPack,
      leave: leave ? leave.leave_type + (leave.time ? " " + leave.time + "\u2013" + leave.time_to : "") : null
    });
  }
  report.sort((a, b) => (a.date + (a.start || "") + a.name).localeCompare(b.date + (b.start || "") + b.name));
  const scheduled = new Set(rows.map((r) => r.emp_id + "|" + r.date));
  const extra = {};
  for (const p of pings) {
    if (!(p.roam || p.auto_ping))
      continue;
    const d = twDate(p.ms);
    if (d < from || d > to || scheduled.has(p.emp_id + "|" + d))
      continue;
    const k = p.emp_id + "|" + d;
    extra[k] ||= { date: d, name: p.name, first: p, last: p, count: 0 };
    extra[k].last = p;
    extra[k].count++;
  }
  const unscheduled = Object.values(extra).map((x) => {
    const m = matchSite(sites, x.first.lat, x.first.lng);
    return {
      date: x.date,
      name: x.name,
      count: x.count,
      first: twClock(x.first.ms),
      last: twClock(x.last.ms),
      lat: x.first.lat,
      lng: x.first.lng,
      at: m.at ? m.at.name : null,
      dist: m.at ? m.at.dist : null
    };
  }).sort((a, b) => (a.date + a.name).localeCompare(b.date + b.name));
  return { report, unscheduled };
}
__name(buildReport, "buildReport");
async function apiAdmin(req, env, url) {
  if (!env.ADMIN_KEY)
    return json({ error: "\u5C1A\u672A\u8A2D\u5B9A ADMIN_KEY" }, 500);
  if (!safeEq(req.headers.get("X-Admin-Key") || "", env.ADMIN_KEY))
    return json({ error: "\u672A\u6388\u6B0A" }, 401);
  const p = url.pathname.replace("/api/admin", ""), M = req.method, DB = env.DB;
  const b = M === "POST" ? await body(req) : null;
  if (M === "POST" && !b)
    return json({ error: "\u8CC7\u6599\u683C\u5F0F\u932F\u8AA4" }, 400);
  const res = await adminRoutes(req, env, url, p, M, DB, b);
  if (M === "POST" && res.status < 400 && p !== "/requests/decide") {
    const d = { ...b };
    delete d.data;
    const who = d.id ? await DB.prepare("SELECT name FROM employees WHERE id = ?").bind(d.id).first().catch(() => null) : null;
    await audit(env, "\u7BA1\u7406\u54E1", ADMIN_ACTION[p] || p, (who && p.startsWith("/employees") ? who.name + "\uFF5C" : "") + JSON.stringify(d).slice(0, 600));
  }
  return res;
}
__name(apiAdmin, "apiAdmin");
var ADMIN_ACTION = {
  "/sites": "\u4FEE\u6539\u5DE5\u5730",
  "/sites/bulk": "\u6279\u6B21\u532F\u5165\u5DE5\u5730",
  "/sites/delete": "\u522A\u9664\u5DE5\u5730",
  "/employees": "\u65B0\u589E\u54E1\u5DE5",
  "/staff/merge": "\u540D\u518A\u5C0D\u61C9\u54E1\u5DE5",
  "/employees/update": "\u4FEE\u6539\u54E1\u5DE5",
  "/employees/unbind": "\u89E3\u9664\u7D81\u5B9A",
  "/employees/empno": "\u4FEE\u6539\u54E1\u7DE8",
  "/employees/auto": "\u4FEE\u6539\u5B9A\u6642\u5B9A\u4F4D",
  "/employees/roam": "\u4FEE\u6539\u5916\u52E4",
  "/employees/viewer": "\u4FEE\u6539\u4E3B\u7BA1\u67E5\u8A62",
  "/employees/message": "\u50B3\u8A0A\u606F\u7D66\u54E1\u5DE5",
  "/msgs/reply": "\u56DE\u8986\u54E1\u5DE5\u53CD\u6620",
  "/msgs/send": "\u767C\u8A0A\u606F",
  "/employees/supervisor": "\u4FEE\u6539\u5831\u73ED\u540D\u55AE",
  "/requests/ask": "\u8A62\u554F\u7533\u8ACB\u4EBA",
  "/reports/review": "\u5BE9\u6838\u5831\u73ED",
  "/gdrive": "\u8A2D\u5B9A Google \u96F2\u7AEF\u786C\u789F",
  "/gdrive/upload": "\u4EBA\u54E1\u8CC7\u6599\u8868\u4E0A\u50B3\u96F2\u7AEF",
  "/employees/locate": "\u8981\u6C42\u7ACB\u5373\u5B9A\u4F4D",
  "/employees/shortcut": "\u7522\u751F\u6377\u5F91\u4EE3\u78BC",
  "/idv": "\u532F\u5165\u8EAB\u5206\u8B49\u540D\u55AE",
  "/shifts": "\u4FEE\u6539\u73ED\u5225",
  "/paycalc/add": "\u6838\u7B97\u540D\u518A\u52A0\u5165\u4EBA\u54E1",
  "/paycalc/remove": "\u6838\u7B97\u540D\u518A\u79FB\u9664\u4EBA\u54E1",
  "/paycalc/days": "\u4FEE\u6539\u6838\u7B97\u65E5\u6578",
  "/paycalc/sync_att": "\u5F9E\u6253\u5361\u5E36\u5165\u51FA\u52E4",
  "/payrules/save": "\u5132\u5B58\u6838\u7B97\u898F\u5247",
  "/payrules/delete": "\u522A\u9664\u6838\u7B97\u898F\u5247",
  "/payrules/assign": "\u6307\u5B9A\u6838\u7B97\u898F\u5247",
  "/payrules/assign_bulk": "\u6279\u6B21\u6307\u5B9A\u6838\u7B97\u898F\u5247",
  "/schedule": "\u532F\u5165\u73ED\u8868",
  "/apk": "\u4E0A\u67B6 App"
};
async function exceptionsData(env, date) {
  const DB = env.DB;
  const { report } = await buildReport(env, addDays(date, -1), date, { nueip: true });
  const items = [];
  for (const r of report) {
    const add = /* @__PURE__ */ __name((level, what) => items.push({ level, what, date: r.date, name: r.name, empNo: r.empNo, shift: r.shift, start: r.start, end: r.end, site: r.site, leave: r.leave }), "add");
    if (r.inStatus === "missing" && r.outStatus === "missing")
      add("red", "\u672A\u5230\u73ED");
    else {
      if (r.inStatus === "missing")
        add("red", "\u4E0A\u73ED\u672A\u6253\u5361");
      if (r.inStatus === "late")
        add("amber", "\u9072\u5230 " + (r.in && r.in.lateMin || "") + " \u5206");
      if (r.in && r.in.inRange === false)
        add("amber", "\u4E0A\u73ED\u4E0D\u5728\u6848\u5834\uFF08" + (r.in.at || "\u7121\u5C0D\u61C9\u5730\u9EDE") + "\uFF09");
      if (r.outStatus === "missing")
        add("amber", "\u4E0B\u73ED\u672A\u6253\u5361");
      if (r.out && r.out.inRange === false)
        add("amber", "\u4E0B\u73ED\u4E0D\u5728\u6848\u5834\uFF08" + (r.out.at || "\u7121\u5C0D\u61C9\u5730\u9EDE") + "\uFF09");
    }
  }
  try {
    for (const v of (await DB.prepare("SELECT v.date, v.site, v.shift_code, v.note, sh.start, sh.end FROM vacant_shift v LEFT JOIN shifts sh ON sh.code = v.shift_code WHERE v.date BETWEEN ? AND ? ORDER BY v.date, sh.start").bind(addDays(date, -1), date).all()).results)
      items.push({ level: "red", what: "\u7A7A\u73ED\uFF08\u73ED\u8868\u6C92\u6392\u4EBA\uFF09", date: v.date, name: "\uFF08\u7A7A\u73ED\uFF09", empNo: "", shift: v.shift_code, start: v.start, end: v.end, site: v.site + (v.note ? "\uFF5C" + v.note : "") });
  } catch (e) {
  }
  const pend = (await DB.prepare(`SELECT ${REQ_COLS} FROM requests r JOIN employees e ON e.id = r.emp_id WHERE r.status = 'pending' ORDER BY r.id`).all()).results;
  const outs = (await DB.prepare(`SELECT ${REQ_COLS} FROM requests r JOIN employees e ON e.id = r.emp_id WHERE r.kind = 'out' AND r.status IN ('pending', 'approved') AND r.date BETWEEN ? AND ?`).bind(addDays(date, -1), date).all()).results;
  for (const o of await decorate(env, outs))
    if (o.check && o.check.level === "bad")
      items.push({ level: "red", what: "\u5916\u51FA\u4E0D\u7B26\uFF1A" + o.check.text, date: o.date, name: o.name, empNo: o.emp_no, shift: "\u5916\u51FA " + o.time + "\u2013" + o.time_to, site: o.leave_type });
  const unmatched = (await DB.prepare("SELECT name FROM employees WHERE active = 1 AND nueip_uid IS NULL AND EXISTS (SELECT 1 FROM devices WHERE emp_id = employees.id)").all()).results.map((x) => x.name);
  const roster = unmatched.length ? (await DB.prepare("SELECT name, emp_no, dept_name FROM staff WHERE active = 1 AND uid NOT IN (SELECT nueip_uid FROM employees WHERE nueip_uid IS NOT NULL)").all()).results : [];
  const noNo = unmatched.map((n) => {
    const base = baseName(n), hit = roster.filter((s) => oneOff(s.name, base));
    return hit.length ? n + "\uFF08\u540D\u518A\u53EF\u80FD\u662F\uFF1A" + hit.map((s) => s.name + " " + s.emp_no + (s.dept_name ? " " + s.dept_name : "")).join("\u3001") + "\uFF09" : n;
  });
  const noSite = (await DB.prepare(`SELECT dept_name FROM dept_map WHERE mode = 'none' ORDER BY dept_name`).all()).results.map((x) => x.dept_name);
  const sched = report.filter((r) => r.date === date).length, arrived = report.filter((r) => r.date === date && (r.inStatus === "ok" || r.inStatus === "late")).length;
  const dupNo = (await DB.prepare("SELECT UPPER(emp_no) AS no, GROUP_CONCAT(name, '\u3001') AS names FROM employees WHERE active = 1 AND emp_no IS NOT NULL AND emp_no <> '' GROUP BY UPPER(emp_no) HAVING COUNT(*) > 1").all()).results.map((x) => x.no + "\uFF08" + x.names + "\uFF09");
  const sameName = (await DB.prepare("SELECT e.name, GROUP_CONCAT(s.emp_no, '\u3001') AS nos FROM employees e JOIN staff s ON s.name = e.name AND s.active = 1 WHERE e.active = 1 AND e.nueip_uid IS NULL GROUP BY e.id HAVING COUNT(*) > 1").all()).results.map((x) => x.name + "\uFF08\u540D\u518A\u6709 " + x.nos + "\uFF09");
  const d0 = Date.parse(date + "T00:00:00Z") - TZ_OFFSET, sites = await activeSites(env);
  const pk = (await DB.prepare(`SELECT p.emp_id, p.ms, p.kind, p.lat, p.lng, e.name, e.emp_no, s.title, s.dept_name FROM pings p JOIN employees e ON e.id = p.emp_id
      LEFT JOIN staff s ON s.uid = e.nueip_uid WHERE p.ms >= ? AND p.ms < ? AND p.kind IN ('in', 'out') ORDER BY p.ms`).bind(d0, d0 + 864e5).all()).results;
  const pm = /* @__PURE__ */ new Map();
  for (const r of pk) {
    const x = pm.get(r.emp_id) || { name: r.name, empNo: r.emp_no || "", title: r.title || "", dept: r.dept_name || "", in: null, out: null };
    const at = r.lat != null ? (matchSite(sites, r.lat, r.lng).at || {}).name || "\u4E0D\u5728\u6848\u5834" : "\u6C92\u6709\u5B9A\u4F4D\uFF08\u4E0D\u7B97\u51FA\u52E4\uFF09";
    if (r.kind === "in" && (!x.in || x.in.nl && r.lat != null))
      x.in = { time: twClock(r.ms), at, nl: r.lat == null };
    if (r.kind === "out")
      x.out = { time: twClock(r.ms), at };
    pm.set(r.emp_id, x);
  }
  const byNo = new Map([...pm.values()].filter((x) => x.empNo).map((x) => [x.empNo.toUpperCase(), x]));
  const nd = (await DB.prepare(`SELECT d.emp_no, d.name, d.nueip_in, d.nueip_out, s.title, s.dept_name FROM nueip_diff d LEFT JOIN staff s ON UPPER(s.emp_no) = UPPER(d.emp_no) AND s.active = 1
      WHERE d.date = ? AND (d.nueip_in IS NOT NULL OR d.nueip_out IS NOT NULL)`).bind(date).all()).results;
  for (const r of nd) {
    const k = String(r.emp_no).toUpperCase();
    let x = byNo.get(k);
    if (!x) {
      x = { name: r.name || "", empNo: r.emp_no, title: r.title || "", dept: r.dept_name || "", in: null, out: null };
      byNo.set(k, x);
      pm.set("n:" + k, x);
    }
    x.nueip = { in: r.nueip_in || "", out: r.nueip_out || "" };
  }
  const hmMin = /* @__PURE__ */ __name((t) => {
    const m = /(\d{1,2}):(\d{2})/.exec(t || "");
    return m ? +m[1] * 60 + +m[2] : null;
  }, "hmMin");
  for (const x of pm.values()) {
    const a = x.in || x.out, n = x.nueip && (x.nueip.in || x.nueip.out);
    x.src = a && n ? "\u5169\u908A\u90FD\u6709" : n ? "\u53EA\u6709\u4EBA\u6613" : "\u53EA\u6709\u6253\u5361\u7CFB\u7D71";
    if (a && n && x.in && x.nueip.in) {
      const d = Math.abs(hmMin(x.in.time) - hmMin(x.nueip.in));
      x.src = d <= 10 ? "\u4E00\u81F4" : "\u4E0A\u73ED\u6642\u9593\u5DEE " + d + " \u5206";
    }
  }
  const first = /* @__PURE__ */ __name((x) => x.in && x.in.time || x.nueip && x.nueip.in || x.out && x.out.time || x.nueip && x.nueip.out || "99", "first");
  const punched = [...pm.values()].sort((a, b) => first(a) < first(b) ? -1 : 1);
  const reports = await reportsOn(env, date);
  return { date, items, punched, reports, pending: await decorate(env, pend), noEmpNo: noNo, dupNo, sameName, noSiteDepts: noSite, summary: { scheduled: sched, arrived, punched: punched.length, cmpWait: report.filter((r) => r.date === date && r.cmpWait).length } };
}
__name(exceptionsData, "exceptionsData");
async function newAccounts(env, days) {
  const DB = env.DB, since = new Date(Date.now() - days * 864e5).toISOString();
  const roster = (await DB.prepare("SELECT uid, name, emp_no, dept_name, title, arrive FROM staff WHERE active = 1").all()).results;
  const used = new Set((await DB.prepare("SELECT nueip_uid FROM employees WHERE nueip_uid IS NOT NULL").all()).results.map((r) => r.nueip_uid));
  const apps = (await DB.prepare(`SELECT e.id, e.name, e.emp_no, e.nueip_uid, e.created_at, (SELECT MIN(bound_at) FROM devices d WHERE d.emp_id = e.id) AS bound_at, s.dept_name, s.title
    FROM employees e LEFT JOIN staff s ON s.uid = e.nueip_uid WHERE e.active = 1 AND (e.created_at >= ? OR EXISTS (SELECT 1 FROM devices d WHERE d.emp_id = e.id AND d.bound_at >= ?)) ORDER BY e.created_at DESC`).bind(since, since).all()).results.map((e) => {
    const base = baseName(e.name), near = e.nueip_uid ? [] : roster.filter((s) => !used.has(s.uid) && (s.name === base || oneOff(s.name, base)));
    return {
      id: e.id,
      name: e.name,
      empNo: e.emp_no || "",
      dept: e.dept_name || "",
      title: e.title || "",
      at: (e.bound_at || e.created_at || "").slice(0, 16).replace("T", " "),
      status: e.nueip_uid ? "ok" : near.length ? "near" : "none",
      hint: near.map((s) => s.name + " " + s.emp_no + (s.dept_name ? " " + s.dept_name : "")).join("\u3001")
    };
  });
  const cut = twDate(Date.now() - 45 * 864e5);
  const bound = new Set((await DB.prepare("SELECT e.nueip_uid FROM employees e WHERE e.nueip_uid IS NOT NULL AND EXISTS (SELECT 1 FROM devices d WHERE d.emp_id = e.id)").all()).results.map((r) => r.nueip_uid));
  const hires = roster.filter((s) => s.arrive && s.arrive.slice(0, 10) >= cut && !bound.has(s.uid)).sort((a, b) => a.arrive < b.arrive ? 1 : -1).map((s) => ({ name: s.name, empNo: s.emp_no, dept: s.dept_name || "", title: s.title || "", arrive: s.arrive.slice(0, 10) }));
  const since7 = twDate(Date.now() - 7 * 864e5);
  const nu = (await DB.prepare(`SELECT d.emp_no, MAX(d.name) AS name, COUNT(*) AS n, MAX(d.date) AS last, s.dept_name, s.title FROM nueip_diff d
      LEFT JOIN staff s ON UPPER(s.emp_no) = UPPER(d.emp_no) AND s.active = 1
      WHERE d.date >= ? AND (d.nueip_in IS NOT NULL OR d.nueip_out IS NOT NULL)
        AND NOT EXISTS (SELECT 1 FROM employees e WHERE UPPER(e.emp_no) = UPPER(d.emp_no) AND e.active = 1 AND EXISTS (SELECT 1 FROM devices v WHERE v.emp_id = e.id))
      GROUP BY UPPER(d.emp_no) ORDER BY s.dept_name, name`).bind(since7).all()).results.map((r) => ({ name: r.name, empNo: r.emp_no, dept: r.dept_name || "", title: r.title || "", days: r.n, last: r.last }));
  return { days, apps, hires, nueipOnly: nu };
}
__name(newAccounts, "newAccounts");
async function adminRoutes(req, env, url, p, M, DB, b) {
  if (p === "/emp-attendance" && M === "GET") {
    const e = await DB.prepare("SELECT id, name FROM employees WHERE id = ?").bind(Number(url.searchParams.get("id")) || 0).first();
    if (!e)
      return json({ error: "\u627E\u4E0D\u5230\u9019\u500B\u4EBA" }, 404);
    return json(await attendanceFor(env, e, url.searchParams.get("month")));
  }
  if (p === "/new-accounts" && M === "GET")
    return json(await newAccounts(env, Math.min(31, Number(url.searchParams.get("days")) || 7)));
  if (p === "/labor-pack" && M === "GET") {
    const month = /^\d{4}-\d{2}$/.test(url.searchParams.get("month") || "") ? url.searchParams.get("month") : twDate(Date.now()).slice(0, 7);
    const from = month + "-01", last = new Date(Date.UTC(+month.slice(0, 4), +month.slice(5, 7), 0)).getUTCDate(), to = month + "-" + String(last).padStart(2, "0");
    const r = await buildReport(env, from, to, { strict: true });
    const q = /* @__PURE__ */ __name((kind) => DB.prepare(`SELECT ${REQ_COLS} FROM requests r JOIN employees e ON e.id = r.emp_id WHERE r.kind = ? AND r.status = 'approved'
      AND r.date <= ? AND COALESCE(r.date_to, r.date) >= ? ORDER BY r.date, e.name`).bind(kind, to, from).all(), "q");
    const [lv, fx, ot] = await Promise.all([q("leave"), q("punch"), q("out")]);
    const d0 = Date.parse(from + "T00:00:00Z") - TZ_OFFSET, d1 = Date.parse(to + "T00:00:00Z") - TZ_OFFSET + 864e5;
    const reps = (await DB.prepare(`SELECT r.*, e.name, e.emp_no FROM reports r JOIN employees e ON e.id = r.emp_id WHERE r.ms >= ? AND r.ms < ? ORDER BY r.ms`).bind(d0, d1).all()).results.map((x) => ({ ...x, date: twDate(x.ms), time: twClock(x.ms) }));
    if (url.searchParams.get("log") === "1")
      await audit(env, "\u7BA1\u7406\u54E1", "\u532F\u51FA\u52DE\u6AA2\u8CC7\u6599", month);
    return json({ month, from, to, at: twDate(Date.now()) + " " + twClock(Date.now()), report: r.report, leaves: await decorate(env, lv.results), fixes: await decorate(env, fx.results), outs: await decorate(env, ot.results), reports: reps });
  }
  if (p === "/gdrive" && M === "GET") {
    const g = Object.fromEntries((await DB.prepare("SELECT k, v FROM settings WHERE k IN ('gdrive_url', 'gdrive_token')").all()).results.map((r) => [r.k, r.v]));
    return json({ url: g.gdrive_url || "", token: g.gdrive_token || "" });
  }
  if (p === "/gdrive" && M === "POST") {
    const u = String(b.url || "").trim();
    if (u && !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u))
      return json({ error: "\u7DB2\u5740\u683C\u5F0F\u4E0D\u5C0D\uFF0C\u61C9\u8A72\u662F https://script.google.com/macros/s/\u2026\u2026/exec" }, 400);
    let tok = (await DB.prepare("SELECT v FROM settings WHERE k = 'gdrive_token'").first() || {}).v;
    if (!tok || b.newToken)
      tok = randHex(16);
    await DB.batch([
      DB.prepare("INSERT INTO settings (k, v) VALUES ('gdrive_url', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(u),
      DB.prepare("INSERT INTO settings (k, v) VALUES ('gdrive_token', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(tok)
    ]);
    return json({ ok: true, url: u, token: tok });
  }
  if (p === "/gdrive/upload" && M === "POST") {
    const g = Object.fromEntries((await DB.prepare("SELECT k, v FROM settings WHERE k IN ('gdrive_url', 'gdrive_token')").all()).results.map((r) => [r.k, r.v]));
    if (!g.gdrive_url)
      return json({ error: "\u9084\u6C92\u8A2D\u5B9A Google \u96F2\u7AEF\u786C\u789F" }, 400);
    const name = String(b.name || "").replace(/[\\/:*?"<>|]/g, "_").slice(0, 120), path = String(b.path || "").split("/").map((x) => x.replace(/[\\:*?"<>|]/g, "_").trim()).filter(Boolean).join("/").slice(0, 200);
    if (!name || typeof b.b64 !== "string" || b.b64.length > 6e6)
      return json({ error: "\u6A94\u6848\u4E0D\u6B63\u78BA" }, 400);
    let out = null;
    try {
      const r = await fetch(g.gdrive_url, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ token: g.gdrive_token, path, name, b64: b.b64 }), redirect: "follow" });
      out = await r.json().catch(() => null);
    } catch (e) {
      return json({ error: "\u9023\u4E0D\u5230 Google\uFF08" + (e.message || e) + "\uFF09" }, 502);
    }
    if (!out || !out.ok)
      return json({ error: "Google \u7AEF\u56DE\u8986\u5931\u6557\uFF1A" + (out && out.error || "\u8ACB\u78BA\u8A8D Apps Script \u5DF2\u90E8\u7F72\u70BA\u300C\u4EFB\u4F55\u4EBA\u300D\u53EF\u5B58\u53D6") }, 502);
    if (Number(b.empId))
      await DB.prepare("UPDATE profiles SET gdrive_ms = ? WHERE emp_id = ?").bind(Date.now(), Number(b.empId)).run();
    return json({ ok: true, url: out.url || "" });
  }
  if (p === "/profiles/history" && M === "GET") {
    const id = Number(url.searchParams.get("id")) || 0;
    const rows = (await DB.prepare("SELECT ms, data FROM profile_log WHERE emp_id = ? ORDER BY ms DESC").bind(id).all()).results.map((r) => {
      let d = {};
      try {
        d = JSON.parse(r.data);
      } catch (e) {
      }
      return { ms: r.ms, at: twDate(r.ms) + " " + twClock(r.ms), ...d };
    });
    await audit(env, "\u7BA1\u7406\u54E1", "\u67E5\u770B\u4EBA\u54E1\u8CC7\u6599\u8868", "#" + id);
    return json({ rows });
  }
  if (p === "/profiles" && M === "GET") {
    const rows = (await DB.prepare(`SELECT e.id, e.name, e.emp_no, s.title AS st_title, s.dept_name AS st_dept, s.arrive AS st_arrive, s.email AS st_email, pf.dept, pf.title, pf.site, pf.phone, pf.email, pf.address, pf.hire_date, pf.al_used, pf.gdrive_ms, pf.pay_type, pf.pay_amount, pf.labor_ins, pf.health_ins, pf.updated_ms,
        (SELECT COUNT(*) FROM devices d WHERE d.emp_id = e.id) AS dev, (SELECT COUNT(*) FROM profile_log l WHERE l.emp_id = e.id) AS times
      FROM employees e LEFT JOIN profiles pf ON pf.emp_id = e.id LEFT JOIN staff s ON s.uid = e.nueip_uid WHERE e.active = 1 ORDER BY pf.updated_ms IS NULL, pf.updated_ms DESC, e.name`).all()).results;
    const ids = new Set((await DB.prepare("SELECT DISTINCT name FROM idv WHERE full = 1").all()).results.map((r) => r.name));
    const ps = /* @__PURE__ */ new Map(), pp = /* @__PURE__ */ new Map(), al = /* @__PURE__ */ new Map(), year = twDate(Date.now()).slice(0, 4);
    for (const r of (await DB.prepare("SELECT name, period, base, daily, grade FROM pay_struct ORDER BY period").all().catch(() => ({ results: [] }))).results)
      ps.set(r.name, r);
    for (const r of (await DB.prepare("SELECT emp_no, pay_type, base, daily, hourly, labor_salary, health_salary FROM pay_profile").all().catch(() => ({ results: [] }))).results)
      pp.set(String(r.emp_no).toUpperCase(), r);
    for (const r of (await DB.prepare(`SELECT emp_id, date, date_to, time, time_to FROM requests WHERE kind = 'leave' AND status = 'approved' AND leave_type LIKE '%\u7279%' AND date >= ? AND date <= ?`).bind(year + "-01-01", year + "-12-31").all()).results) {
      const d = r.time && r.time_to ? Math.min(1, (twMs("2000-01-01", r.time_to) - twMs("2000-01-01", r.time)) / 36e5 / 8) : (twMs(r.date_to || r.date, "00:00") - twMs(r.date, "00:00")) / 864e5 + 1;
      al.set(r.emp_id, (al.get(r.emp_id) || 0) + d);
    }
    const out = await Promise.all(rows.map(async (r) => {
      const s = ps.get(baseName(r.name)), q = r.emp_no ? pp.get(String(r.emp_no).toUpperCase()) : null;
      const sys = {
        dept: r.st_dept || s && s.dept || "",
        title: r.st_title || "",
        hire: r.st_arrive || "",
        email: r.st_email || "",
        pay: q ? q.pay_type === "\u65E5\u85AA" ? q.daily : q.pay_type === "\u6642\u85AA" ? q.hourly : q.base : s ? s.base || s.daily : null,
        payType: q ? q.pay_type : null,
        labor: q && q.labor_salary || s && s.grade || null,
        health: q && q.health_salary || null,
        alUsed: al.has(r.id) ? Math.round(al.get(r.id) * 10) / 10 : null
      };
      const hire = r.hire_date || sys.hire;
      const alEntitled = hire ? annualLeaveDays(hire, twDate(Date.now())) : null;
      const alp = r.updated_ms ? await profileAL(env, r.id, twDate(Date.now()), 0) : null;
      return {
        ...r,
        hasId: ids.has(baseName(r.name)),
        updated: r.updated_ms ? twDate(r.updated_ms) + " " + twClock(r.updated_ms) : "",
        sys,
        alEntitled,
        alLeft: alp ? alp.remain : alEntitled != null && (r.al_used != null || sys.alUsed != null) ? alEntitled - Math.max(r.al_used || 0, sys.alUsed || 0) : null,
        alPeriod: alp ? alp.period : null,
        diffs: r.updated_ms ? profileDiffs(r, sys) : []
      };
    }));
    return json({ rows: out });
  }
  if (p === "/supervisors" && M === "GET") {
    const es = (await DB.prepare(`SELECT e.id, e.name, e.emp_no, e.nueip_uid, e.viewer, e.supervisor, s.title, s.dept_name,
        (SELECT COUNT(*) FROM devices d WHERE d.emp_id = e.id) AS dev FROM employees e LEFT JOIN staff s ON s.uid = e.nueip_uid WHERE e.active = 1 ORDER BY s.dept_name, e.name`).all()).results;
    const list = [], off = [];
    for (const e of es) {
      const why = await supReason(DB, e);
      if (why)
        list.push({ id: e.id, name: e.name, empNo: e.emp_no || "", title: e.title || "", dept: e.dept_name || "", why, bound: e.dev > 0 });
      else if (e.supervisor === 0)
        off.push({ id: e.id, name: e.name });
    }
    return json({ list, off });
  }
  if (p === "/employees/supervisor" && M === "POST") {
    const v = b.v === 1 || b.v === 0 ? b.v : null;
    const e = await DB.prepare("SELECT name FROM employees WHERE id = ? OR name = ?").bind(Number(b.id) || 0, String(b.name || "")).first();
    if (!e)
      return json({ error: "\u627E\u4E0D\u5230\u9019\u500B\u4EBA\uFF08\u8981\u5148\u5728\u54E1\u5DE5\u540D\u55AE\u88E1\uFF09" }, 404);
    await DB.prepare("UPDATE employees SET supervisor = ? WHERE name = ?").bind(v, e.name).run();
    return json({ ok: true, name: e.name });
  }
  if (p === "/exceptions" && M === "GET") {
    const date = DATE_RE.test(url.searchParams.get("date") || "") ? url.searchParams.get("date") : twDate(Date.now());
    return json(await exceptionsData(env, date));
  }
  if (p === "/requests" && M === "GET") {
    const st = url.searchParams.get("status") || "pending";
    const rows = (await DB.prepare(`SELECT ${REQ_COLS} FROM requests r JOIN employees e ON e.id = r.emp_id WHERE (? = 'all' OR r.status = ?) ORDER BY r.id DESC LIMIT 300`).bind(st, st).all()).results;
    return json({ requests: await decorate(env, rows) });
  }
  if (p === "/requests/reopen" && M === "POST") {
    const r = await DB.prepare("UPDATE requests SET status = 'pending', decided_ms = NULL, decided_by = NULL, note = NULL WHERE id = ? AND status = 'rejected' AND decided_by = ?").bind(b.id, SCREEN_ACTOR).run();
    return r.meta.changes ? json({ ok: true }) : json({ error: "\u53EA\u6709\u7CFB\u7D71\u81EA\u52D5\u9000\u56DE\u7684\u7533\u8ACB\u53EF\u4EE5\u6539\u56DE\u5F85\u5BE9" }, 409);
  }
  if (p === "/reports/review" && M === "POST") {
    const r = await DB.prepare("SELECT r.id, r.ms, r.type, r.place, e.name FROM reports r JOIN employees e ON e.id = r.emp_id WHERE r.id = ?").bind(Number(b.id) || 0).first();
    if (!r)
      return json({ error: "\u627E\u4E0D\u5230\u9019\u7B46\u5831\u73ED" }, 404);
    const v = b.ok ? "approved" : "rejected", who = String(b.by || "\u7BA1\u7406\u8655").slice(0, 30);
    await DB.prepare("UPDATE reports SET verdict = ?, verdict_text = COALESCE(verdict_text, '') || ? WHERE id = ?").bind(v, "\uFF5C" + (b.ok ? "\u7BA1\u7406\u8655\u6838\u51C6" : "\u7BA1\u7406\u8655\u4E0D\u63A1\u8A08") + "\uFF08" + twDate(Date.now()).slice(5) + " " + twClock(Date.now()) + "\uFF09", r.id).run();
    await audit(env, "\u7BA1\u7406\u54E1", b.ok ? "\u6838\u51C6\u5831\u73ED" : "\u4E0D\u63A1\u8A08\u5831\u73ED", r.name + " " + twDate(r.ms) + " " + twClock(r.ms) + " " + r.type + (r.place ? "\uFF0F" + r.place : ""));
    return json({ ok: true });
  }
  if (p === "/requests/ask" && M === "POST") {
    const text = String(b.text || "").trim().slice(0, 300);
    if (!text)
      return json({ error: "\u8ACB\u8F38\u5165\u8981\u554F\u7684\u5167\u5BB9" }, 400);
    const r = await DB.prepare("SELECT id FROM requests WHERE id = ?").bind(b.id).first();
    if (!r)
      return json({ error: "\u627E\u4E0D\u5230\u9019\u5F35\u7533\u8ACB" }, 404);
    await DB.prepare("INSERT INTO req_msgs (req_id, ms, who, name, text) VALUES (?, ?, 'admin', '\u7BA1\u7406\u54E1', ?)").bind(r.id, Date.now(), text).run();
    return json({ ok: true });
  }
  if (p === "/requests/revoke" && M === "POST") {
    const r = await DB.prepare("SELECT * FROM requests WHERE id = ?").bind(b.id).first();
    if (!r || r.kind !== "leave" || r.status !== "approved")
      return json({ error: "\u53EA\u80FD\u64A4\u92B7\u5DF2\u6838\u51C6\u7684\u8ACB\u5047" }, 400);
    await DB.prepare("UPDATE requests SET status = 'cancelled', decided_ms = ?, decided_by = ?, note = ? WHERE id = ? AND status = 'approved'").bind(Date.now(), "\u7BA1\u7406\u54E1\u64A4\u92B7", String(b.note || "\u7BA1\u7406\u54E1\u64A4\u92B7").slice(0, 200), r.id).run();
    const note = await leaveRefund(env, r, "\u7BA1\u7406\u54E1");
    return json({ ok: true, note });
  }
  if (p === "/requests/decide" && M === "POST") {
    const out = await decide(env, b.id, !!b.ok, b.note, "\u7BA1\u7406\u54E1");
    return json(out, out.code || 200);
  }
  if (p === "/paycalc" && M === "GET") {
    const periods = (await DB.prepare("SELECT DISTINCT period FROM pay_calc_member ORDER BY period DESC").all()).results.map((r) => r.period);
    const want = url.searchParams.get("period");
    const period = periods.includes(want) ? want : periods[0] || null;
    const rows = period ? (await DB.prepare(`SELECT name, dept, title, status, base, daily, duty, full_att, perf, other, days, src_period, sched_days, att_days, leave_days, leave_json, att_ms
      FROM pay_calc_member WHERE period = ? ORDER BY dept, name`).bind(period).all()).results : [];
    return json({ periods, period, rows });
  }
  if (p === "/paycalc/add" && M === "POST") {
    const period = String(b.period || ""), name = String(b.name || "").trim().slice(0, 30);
    if (!/^\d{4}-\d{2}$/.test(period) || !name)
      return json({ error: "\u6708\u4EFD\u6216\u59D3\u540D\u4E0D\u6B63\u78BA" }, 400);
    const src = await DB.prepare("SELECT * FROM pay_struct WHERE name = ? ORDER BY period DESC LIMIT 1").bind(name).first();
    const dept = src ? src.dept || "" : "";
    if (await DB.prepare("SELECT 1 FROM pay_calc_member WHERE period = ? AND name = ? AND dept = ?").bind(period, name, dept).first())
      return json({ error: name + " \u5DF2\u7D93\u5728\u540D\u518A\u88E1" }, 400);
    await DB.prepare(`INSERT INTO pay_calc_member (period, name, dept, title, status, base, daily, duty, full_att, perf, other, days, src_period, added_ms)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?)`).bind(
      period,
      name,
      dept,
      src ? src.title : null,
      src ? src.status : "\u624B\u52D5\u52A0\u5165",
      src ? src.base : null,
      src ? src.daily : null,
      src ? src.duty : null,
      src ? src.full_att : null,
      src ? src.perf : null,
      src ? src.other : null,
      src ? src.period : null,
      Date.now()
    ).run();
    return json({ ok: true, found: !!src });
  }
  if (p === "/paycalc/sync_att" && M === "POST") {
    const period = String(b.period || "");
    if (!/^\d{4}-\d{2}$/.test(period))
      return json({ error: "\u6708\u4EFD\u4E0D\u6B63\u78BA" }, 400);
    const r = await DB.prepare(`UPDATE pay_calc_member SET sched_days = a.s, att_days = a.a, leave_days = a.l, leave_json = a.j, att_ms = ?
      FROM (SELECT e.name, coalesce(m.s, 0) AS s, coalesce(m.a, 0) + coalesce(u.days, 0) AS a, coalesce(m.l, 0) AS l, m.j AS j FROM employees e
        LEFT JOIN (SELECT emp_id, sum(sched_days) AS s, sum(ok_days + partial_days) AS a, sum(leave_days) AS l, max(leave_json) AS j FROM att_monthly WHERE period = ? GROUP BY emp_id) m ON m.emp_id = e.id
        LEFT JOIN att_unsched u ON u.emp_id = e.id AND u.period = ?
        WHERE m.emp_id IS NOT NULL OR u.emp_id IS NOT NULL) AS a
      WHERE pay_calc_member.period = ? AND pay_calc_member.name = a.name`).bind(Date.now(), period, period, period).run();
    return json({ ok: true, n: r.meta ? r.meta.changes : 0 });
  }
  if (p === "/paycalc/remove" && M === "POST") {
    await DB.prepare("DELETE FROM pay_calc_member WHERE period = ? AND name = ? AND dept = ?").bind(String(b.period || ""), String(b.name || ""), String(b.dept || "")).run();
    return json({ ok: true });
  }
  if (p === "/paycalc/days" && M === "POST") {
    const d = b.days == null || b.days === "" ? null : Number(b.days);
    if (d != null && (isNaN(d) || d < 0 || d > 31))
      return json({ error: "\u4E0A\u73ED\u65E5\u6578\u8981\u5728 0\uFF5E31" }, 400);
    await DB.prepare("UPDATE pay_calc_member SET days = ? WHERE period = ? AND name = ? AND dept = ?").bind(d, String(b.period || ""), String(b.name || ""), String(b.dept || "")).run();
    return json({ ok: true });
  }
  if (p === "/payrules" && M === "GET") {
    const rules = (await DB.prepare("SELECT id, name, kind, params FROM pay_rule_def ORDER BY id").all()).results;
    const assigns = (await DB.prepare("SELECT name, dept, rule_id FROM pay_rule_assign").all()).results;
    return json({ rules, assigns });
  }
  if (p === "/payrules/save" && M === "POST") {
    const name = String(b.name || "").trim().slice(0, 40), kind = String(b.kind || "");
    if (!name || !["guard", "prop", "combo", "pt", "g841"].includes(kind))
      return json({ error: "\u898F\u5247\u540D\u7A31\u6216\u985E\u578B\u4E0D\u6B63\u78BA" }, 400);
    const params = JSON.stringify(b.params && typeof b.params === "object" ? b.params : {});
    if (params.length > 4e3)
      return json({ error: "\u8A2D\u5B9A\u592A\u9577" }, 400);
    if (b.id)
      await DB.prepare("UPDATE pay_rule_def SET name = ?, kind = ?, params = ?, updated_ms = ? WHERE id = ?").bind(name, kind, params, Date.now(), Number(b.id)).run();
    else
      await DB.prepare("INSERT INTO pay_rule_def (name, kind, params, updated_ms) VALUES (?, ?, ?, ?)").bind(name, kind, params, Date.now()).run();
    return json({ ok: true });
  }
  if (p === "/payrules/delete" && M === "POST") {
    const id = Number(b.id);
    await DB.batch([DB.prepare("DELETE FROM pay_rule_assign WHERE rule_id = ?").bind(id), DB.prepare("DELETE FROM pay_rule_def WHERE id = ?").bind(id)]);
    return json({ ok: true });
  }
  if ((p === "/payrules/assign" || p === "/payrules/assign_bulk") && M === "POST") {
    const people = p === "/payrules/assign" ? [{ name: b.name, dept: b.dept }] : Array.isArray(b.people) ? b.people.slice(0, 2e3) : [];
    const rid = b.rule_id ? Number(b.rule_id) : null;
    if (rid && !await DB.prepare("SELECT 1 FROM pay_rule_def WHERE id = ?").bind(rid).first())
      return json({ error: "\u627E\u4E0D\u5230\u9019\u689D\u898F\u5247" }, 400);
    const st = people.filter((x) => x && x.name).map((x) => rid ? DB.prepare("INSERT INTO pay_rule_assign (name, dept, rule_id, updated_ms) VALUES (?, ?, ?, ?) ON CONFLICT(name, dept) DO UPDATE SET rule_id = excluded.rule_id, updated_ms = excluded.updated_ms").bind(String(x.name), String(x.dept || ""), rid, Date.now()) : DB.prepare("DELETE FROM pay_rule_assign WHERE name = ? AND dept = ?").bind(String(x.name), String(x.dept || "")));
    for (let i = 0; i < st.length; i += 100)
      await DB.batch(st.slice(i, i + 100));
    return json({ ok: true, n: st.length });
  }
  if (p === "/paystruct" && M === "GET") {
    const periods = (await DB.prepare("SELECT DISTINCT period FROM pay_struct ORDER BY period DESC").all().catch(() => ({ results: [] }))).results.map((r) => r.period);
    const want = url.searchParams.get("period");
    const period = periods.includes(want) ? want : periods[0] || null;
    const rows = period ? (await DB.prepare(`SELECT name, dept, title, status, base, daily, duty, full_att, perf, other, days, net, grade, note
      FROM pay_struct WHERE period = ? ORDER BY dept, name`).bind(period).all()).results : [];
    const names = (await DB.prepare("SELECT DISTINCT name FROM pay_struct ORDER BY name").all()).results.map((r) => r.name);
    return json({ periods, period, rows, names });
  }
  if (p === "/staff" && M === "GET") {
    const { results } = await DB.prepare(`SELECT s.uid, s.emp_no, s.name, s.dept_name, s.title, s.arrive, s.active, s.synced_ms, e.id AS emp_id,
      (SELECT COUNT(*) FROM devices WHERE emp_id = e.id) AS devices FROM staff s LEFT JOIN employees e ON e.nueip_uid = s.uid
      WHERE s.active = 1 ORDER BY s.dept_name, s.name`).all();
    const synced = results.reduce((m, r) => Math.max(m, r.synced_ms || 0), 0);
    const unmatched = (await DB.prepare("SELECT id, name, emp_no, bound_at FROM employees WHERE active = 1 AND nueip_uid IS NULL AND EXISTS (SELECT 1 FROM devices WHERE emp_id = employees.id) ORDER BY bound_at DESC").all()).results;
    const dupNo = (await DB.prepare("SELECT UPPER(emp_no) AS no, GROUP_CONCAT(name, '\u3001') AS names FROM employees WHERE active = 1 AND emp_no IS NOT NULL AND emp_no <> '' GROUP BY UPPER(emp_no) HAVING COUNT(*) > 1").all()).results;
    let hrOn = false, hrOnly = [];
    if (env.HR) {
      try {
        const hr = (await env.HR.prepare(`SELECT e.id, e.name, e.status, e.dept_name, e.title, e.hire_date, e.created_at,
            (SELECT COUNT(*) FROM files f WHERE f.employee_id = e.id) AS files FROM employees e ORDER BY e.id DESC`).all()).results;
        const byName = {};
        for (const h of hr)
          if (!byName[h.name])
            byName[h.name] = h;
        const names = new Set(results.map((r) => r.name));
        const done = hr.filter((h) => h.status !== "imported" && names.has(h.name)).map((h) => h.id);
        if (done.length) {
          await env.HR.prepare(`UPDATE employees SET status = 'imported', updated_by = '\u6D2A\u82F1\u7CFB\u7D71', updated_at = ? WHERE id IN (SELECT value FROM json_each(?))`).bind((/* @__PURE__ */ new Date()).toISOString(), JSON.stringify(done)).run();
          for (const h of hr)
            if (done.includes(h.id))
              h.status = "imported";
          await audit(env, "\u7CFB\u7D71", "\u4EBA\u4E8B\u5EFA\u6A94\u6A19\u8A18\u5DF2\u5165\u4EBA\u6613", done.length + " \u7B46");
        }
        for (const r of results) {
          const h = byName[r.name];
          if (h)
            r.hr = { status: h.status, files: h.files };
        }
        hrOnly = hr.filter((h) => !names.has(h.name)).map((h) => ({ name: h.name, status: h.status, dept_name: h.dept_name, title: h.title, hire_date: h.hire_date, created: (h.created_at || "").slice(0, 10), files: h.files }));
        hrOn = true;
      } catch (e) {
        hrOn = false;
      }
    }
    return json({ staff: results, unmatched, dupNo, hrOn, hrOnly, synced: synced ? twDate(synced) + " " + twClock(synced) : null });
  }
  if (p === "/idv" && M === "GET")
    return json({ count: (await DB.prepare("SELECT COUNT(*) AS n FROM idv").first()).n });
  if (p === "/idv" && M === "POST") {
    const rows = Array.isArray(b.rows) ? b.rows.slice(0, 5e3) : [];
    const st = [], bad = [];
    for (const r of rows) {
      const n = String(r[0] || "").replace(/\s+/g, "").slice(0, 30), full = normId(r[1]), d = full.replace(/\D+/g, "").slice(-5);
      if (full.length === 10 && validId(full)) {
        if (n.length < 2)
          continue;
        st.push(DB.prepare("INSERT OR IGNORE INTO idv (name, h, full) VALUES (?, ?, 1)").bind(n, await idHashFull(env, full)));
        continue;
      }
      if (n.length < 2 || !/^\d{5}$/.test(d)) {
        if (n)
          bad.push(n);
        continue;
      }
      st.push(DB.prepare("INSERT OR IGNORE INTO idv (name, h) VALUES (?, ?)").bind(n, await idHash(env, d)));
    }
    if (!st.length)
      return json({ error: "\u6C92\u6709\u53EF\u532F\u5165\u7684\u8CC7\u6599\uFF0C\u8ACB\u78BA\u8A8D\u6709\u300C\u59D3\u540D\u300D\u548C\u300C\u8EAB\u5206\u8B49\u5F8C5\u78BC\u300D\u5169\u6B04" }, 400);
    await DB.prepare("DELETE FROM idv WHERE src IS NULL OR src <> 'self'").run();
    const off = [...new Set(rows.map((r) => String(r[0] || "").replace(/\s+/g, "").slice(0, 30)).filter((n) => n.length >= 2))];
    for (let i = 0; i < off.length; i += 100)
      await DB.batch(off.slice(i, i + 100).map((n) => DB.prepare("DELETE FROM idv WHERE name = ? AND src = 'self'").bind(n)));
    for (let i = 0; i < st.length; i += 100)
      await DB.batch(st.slice(i, i + 100));
    return json({ ok: true, saved: st.length, bad });
  }
  if (p === "/staff/merge" && M === "POST")
    return json({ ok: true, merged: await mergeRoster(DB) });
  if (p === "/staff/to-nueip" && M === "GET") {
    const names = new Set((await DB.prepare("SELECT name FROM staff WHERE active = 1").all()).results.map((r) => r.name));
    const rows = [], seen = /* @__PURE__ */ new Set();
    const G = { M: "\u7537", F: "\u5973", male: "\u7537", female: "\u5973" };
    if (env.HR) {
      try {
        const hr = (await env.HR.prepare(`SELECT e.*, d.code AS dept_code FROM employees e LEFT JOIN departments d ON d.id = e.dept_id WHERE e.status <> 'imported' ORDER BY e.id`).all()).results;
        for (const h of hr) {
          if (names.has(h.name) || seen.has(h.name))
            continue;
          seen.add(h.name);
          rows.push({
            "\u4F86\u6E90": "\u4EBA\u4E8B\u5EFA\u6A94",
            "\u54E1\u5DE5\u7DE8\u865F": "",
            "\u59D3\u540D": h.name,
            "\u6027\u5225": G[h.gender] || h.gender || "",
            "\u8EAB\u5206\u8B49\u5B57\u865F": h.id_no || "",
            "\u51FA\u751F\u65E5\u671F": h.birth_date || "",
            "\u5230\u8077\u65E5": h.hire_date || "",
            "\u90E8\u9580": h.dept_name || "",
            "\u90E8\u9580\u4EE3\u865F": h.dept_code || "",
            "\u8077\u7A31": h.title || "",
            "\u624B\u6A5F": h.mobile || "",
            "\u5E02\u8A71": h.phone || "",
            "Email": h.email || "",
            "\u6236\u7C4D\u5730\u5740": h.address_reg || "",
            "\u901A\u8A0A\u5730\u5740": h.address_mail || "",
            "\u7DCA\u6025\u806F\u7D61\u4EBA": h.emergency_name || "",
            "\u7DCA\u6025\u806F\u7D61\u4EBA\u95DC\u4FC2": h.emergency_relation || "",
            "\u7DCA\u6025\u806F\u7D61\u4EBA\u96FB\u8A71": h.emergency_phone || "",
            "\u5EFA\u6A94\u72C0\u614B": { pending: "\u5F85\u6838\u5C0D", confirmed: "\u5DF2\u78BA\u8A8D" }[h.status] || h.status,
            "\u5099\u8A3B": h.note || ""
          });
        }
      } catch (e) {
      }
    }
    const own = (await DB.prepare(`SELECT e.name, e.emp_no, e.created_at, s.name AS site, pf.dept AS pf_dept, pf.title AS pf_title, pf.phone AS pf_phone, pf.email AS pf_email, pf.site AS pf_site, pf.address AS pf_addr, pf.hire_date AS pf_hire, pf.al_used AS pf_al, pf.pay_type AS pf_pt, pf.pay_amount AS pf_pa, pf.labor_ins AS pf_li, pf.health_ins AS pf_hi
      FROM employees e LEFT JOIN sites s ON s.id = e.site_id LEFT JOIN profiles pf ON pf.emp_id = e.id
      WHERE e.active = 1 AND e.nueip_uid IS NULL AND e.viewer = 0 ORDER BY e.id`).all()).results;
    for (const e of own) {
      const nm = e.name.replace(/\(.*\)$/, "");
      if (names.has(nm) || seen.has(nm))
        continue;
      seen.add(nm);
      rows.push({
        "\u4F86\u6E90": "\u6D2A\u82F1\u7CFB\u7D71\u5F8C\u53F0",
        "\u54E1\u5DE5\u7DE8\u865F": e.emp_no || "",
        "\u59D3\u540D": nm,
        "\u6027\u5225": "",
        "\u8EAB\u5206\u8B49\u5B57\u865F": "",
        "\u51FA\u751F\u65E5\u671F": "",
        "\u5230\u8077\u65E5": e.pf_hire || (e.created_at || "").slice(0, 10),
        "\u90E8\u9580": e.pf_dept || e.site || "",
        "\u90E8\u9580\u4EE3\u865F": "",
        "\u8077\u7A31": e.pf_title || "",
        "\u624B\u6A5F": e.pf_phone || "",
        "\u5E02\u8A71": "",
        "Email": e.pf_email || "",
        "\u6236\u7C4D\u5730\u5740": "",
        "\u901A\u8A0A\u5730\u5740": e.pf_addr || "",
        "\u7DCA\u6025\u806F\u7D61\u4EBA": "",
        "\u7DCA\u6025\u806F\u7D61\u4EBA\u95DC\u4FC2": "",
        "\u7DCA\u6025\u806F\u7D61\u4EBA\u96FB\u8A71": "",
        "\u5EFA\u6A94\u72C0\u614B": e.pf_phone ? "\u54E1\u5DE5\u81EA\u884C\u767B\u9304\uFF08\u8ACB\u4EBA\u8CC7\u6838\u5C0D\uFF09" : "\u53EA\u6709\u5F8C\u53F0\u5E33\u865F\uFF08\u8ACB\u5148\u5230\u4EBA\u4E8B\u5EFA\u6A94\u88DC\u8CC7\u6599\uFF09",
        "\u5099\u8A3B": [
          e.pf_site && "\u81EA\u586B\u6848\u5834\uFF1A" + e.pf_site,
          (e.pf_pt || e.pf_pa) && "\u81EA\u586B\u85AA\u8CC7\uFF1A" + (e.pf_pt || "") + (e.pf_pa ? " " + e.pf_pa + " \u5143" : ""),
          e.pf_li && "\u52DE\u4FDD\u6295\u4FDD " + e.pf_li,
          e.pf_hi && "\u5065\u4FDD\u6295\u4FDD " + e.pf_hi,
          e.pf_al != null && "\u672C\u5E74\u5EA6\u5DF2\u4F11\u7279\u4F11 " + e.pf_al + " \u5929"
        ].filter(Boolean).join("\uFF1B")
      });
    }
    if (url.searchParams.get("log") === "1")
      await audit(env, "\u7BA1\u7406\u54E1", "\u532F\u51FA\u4EBA\u6613\u65B0\u589E\u54E1\u5DE5\u6A94", rows.length + " \u4EBA\uFF1A" + rows.map((r) => r["\u59D3\u540D"]).join("\u3001").slice(0, 300));
    return json({ rows, at: twDate(Date.now()), hrOn: !!env.HR });
  }
  if (p === "/staff/export" && M === "GET") {
    const today = twDate(Date.now()), mFrom = today.slice(0, 7) + "-01", mTo = today.slice(0, 7) + "-31";
    const { results } = await DB.prepare(`SELECT s.emp_no, s.name, s.dept_name, s.title, s.arrive, s.status, s.gender, s.age, s.work_type, s.country, s.military, s.marriage, s.identity, s.email,
        e.id AS emp_id, e.name AS sys_name, e.active AS sys_active, e.bound_at, e.consent_at, e.auto_ping, e.roam, e.viewer, e.created_at,
        (SELECT name FROM sites WHERE id = e.site_id) AS home_site,
        (SELECT COUNT(*) FROM devices WHERE emp_id = e.id) AS devices,
        (SELECT h.shift_code || '\uFF5C' || COALESCE(t.name, '') FROM schedule h LEFT JOIN sites t ON t.id = h.site_id WHERE h.emp_id = e.id AND h.date = ?1) AS today_shift,
        (SELECT COUNT(*) FROM schedule WHERE emp_id = e.id AND date BETWEEN ?2 AND ?3) AS month_days,
        (SELECT shift_code FROM schedule WHERE emp_id = e.id AND date BETWEEN ?2 AND ?3 GROUP BY shift_code ORDER BY COUNT(*) DESC LIMIT 1) AS main_shift,
        (SELECT t.name FROM schedule h JOIN sites t ON t.id = h.site_id WHERE h.emp_id = e.id AND h.date BETWEEN ?2 AND ?3 GROUP BY h.site_id ORDER BY COUNT(*) DESC LIMIT 1) AS main_site,
        (SELECT MAX(ms) FROM pings WHERE emp_id = e.id AND err IS NULL) AS last_ms,
        (SELECT COUNT(*) FROM requests WHERE emp_id = e.id AND date BETWEEN ?2 AND ?3) AS month_req
      FROM staff s LEFT JOIN employees e ON e.nueip_uid = s.uid WHERE s.active = 1 ORDER BY s.dept_name, s.emp_no`).bind(today, mFrom, mTo).all();
    const days = /* @__PURE__ */ __name((d) => {
      if (!d)
        return "";
      const t = Date.parse(d.slice(0, 10));
      return isNaN(t) ? "" : Math.floor((Date.parse(today) - t) / 864e5);
    }, "days");
    const ping = /* @__PURE__ */ __name((v) => v === "\u4E0D\u8FFD\u8E64" ? "\u4E0D\u8FFD\u8E64" : v === "\u73ED\u8868" ? "\u4F9D\u73ED\u8868" : v ? "\u5B9A\u6642 " + v : "", "ping");
    const rows = results.map((r) => ({
      "\u54E1\u7DE8": r.emp_no,
      "\u59D3\u540D": r.name,
      "\u90E8\u9580\uFF0F\u6848\u5834": r.dept_name || "",
      "\u8077\u7A31": r.title || "",
      "\u5230\u8077\u65E5": r.arrive || "",
      "\u5E74\u8CC7\uFF08\u5929\uFF09": days(r.arrive),
      "\u5728\u8077\u72C0\u614B": r.status || "\u5728\u8077",
      "\u6027\u5225": r.gender || "",
      "\u5E74\u9F61": r.age == null ? "" : r.age,
      "\u5DE5\u4F5C\u578B\u614B": r.work_type || "",
      "\u570B\u7C4D": r.country || "",
      "\u5175\u5F79": r.military || "",
      "\u5A5A\u59FB": r.marriage || "",
      "\u8EAB\u5206": r.identity || "",
      "Email": r.email || "",
      "\u7CFB\u7D71\u5E33\u865F": r.emp_id ? r.sys_active ? "\u5DF2\u5EFA\u7ACB" : "\u5DF2\u505C\u7528" : "\u672A\u5EFA\u7ACB",
      "\u7CFB\u7D71\u986F\u793A\u540D\u7A31": r.sys_name || "",
      "\u7D81\u5B9A\u88DD\u7F6E\u6578": r.devices || 0,
      "\u7D81\u5B9A\u6642\u9593": (r.bound_at || "").slice(0, 10),
      "\u540C\u610F\u5B9A\u4F4D": (r.consent_at || "").slice(0, 10),
      "\u9810\u8A2D\u6848\u5834": r.home_site || "",
      "\u5916\u52E4": r.roam ? "\u662F" : "",
      "\u8003\u52E4\u67E5\u6838\u5E33\u865F": r.viewer ? "\u662F" : "",
      "\u4F4D\u7F6E\u8FFD\u8E64": ping(r.auto_ping),
      "\u4ECA\u65E5\u73ED\u5225": r.today_shift || "",
      "\u672C\u6708\u6392\u73ED\u5929\u6578": r.month_days || 0,
      "\u672C\u6708\u4E3B\u8981\u73ED\u5225": r.main_shift || "",
      "\u672C\u6708\u4E3B\u8981\u6848\u5834": r.main_site || "",
      "\u6700\u8FD1\u6253\u5361\uFF0F\u5B9A\u4F4D": r.last_ms ? twDate(r.last_ms) + " " + twClock(r.last_ms) : "",
      "\u672C\u6708\u7533\u8ACB\u4EF6\u6578": r.month_req || 0
    }));
    await audit(env, "\u7BA1\u7406\u54E1", "\u532F\u51FA\u4EBA\u54E1\u6E05\u518A", rows.length + " \u4EBA\uFF0C" + Object.keys(rows[0] || {}).length + " \u6B04");
    return json({ rows, at: today });
  }
  if (p === "/audit" && M === "GET") {
    const { results } = await DB.prepare("SELECT ms, actor, action, detail FROM audit ORDER BY id DESC LIMIT 500").all();
    return json({ audit: results.map((a) => ({ ...a, when: twDate(a.ms) + " " + twClock(a.ms) })) });
  }
  if (p === "/sites" && M === "GET")
    await processSiteQueue(env).catch(() => {
    });
  if (p === "/sites" && M === "GET")
    return json({ sites: (await DB.prepare("SELECT id, name, lat, lng, radius FROM sites WHERE active = 1 ORDER BY id").all()).results });
  if (p === "/sites" && M === "POST") {
    const name = String(b.name || "").trim().slice(0, 60), radius = Math.round(Number(b.radius));
    if (!name)
      return json({ error: "\u8ACB\u8F38\u5165\u5DE5\u5730\u540D\u7A31" }, 400);
    if (!isNum(b.lat) || !isNum(b.lng) || Math.abs(b.lat) > 90 || Math.abs(b.lng) > 180)
      return json({ error: "\u5EA7\u6A19\u4E0D\u6B63\u78BA" }, 400);
    if (!(radius >= 20 && radius <= 5e3))
      return json({ error: "\u7BC4\u570D\u8ACB\u8A2D 20\uFF5E5000 \u516C\u5C3A" }, 400);
    if (b.id)
      await DB.prepare("UPDATE sites SET name = ?, lat = ?, lng = ?, radius = ? WHERE id = ?").bind(name, b.lat, b.lng, radius, b.id).run();
    else
      await DB.prepare("INSERT INTO sites (name, lat, lng, radius, created_at) VALUES (?, ?, ?, ?, ?)").bind(name, b.lat, b.lng, radius, (/* @__PURE__ */ new Date()).toISOString()).run();
    return json({ ok: true });
  }
  if (p === "/sites/bulk" && M === "POST") {
    const list = Array.isArray(b.sites) ? b.sites : [];
    if (!list.length || list.length > 500)
      return json({ error: "\u4E00\u6B21 1\uFF5E500 \u7B46" }, 400);
    const bad = [];
    const clean = list.map((s, i) => ({ name: String(s.name || "").trim().slice(0, 60), lat: s.lat, lng: s.lng, radius: Math.round(Number(s.radius) || 200), i })).filter((s) => {
      const ok = s.name && isNum(s.lat) && isNum(s.lng) && Math.abs(s.lat) <= 90 && Math.abs(s.lng) <= 180 && s.radius >= 20 && s.radius <= 5e3;
      if (!ok)
        bad.push(s.i + 1);
      return ok;
    });
    if (bad.length)
      return json({ error: "\u7B2C " + bad.join("\u3001") + " \u7B46\u8CC7\u6599\u4E0D\u6B63\u78BA\uFF0C\u6C92\u6709\u532F\u5165" }, 400);
    const existing = Object.fromEntries((await DB.prepare("SELECT id, name FROM sites WHERE active = 1").all()).results.map((s) => [s.name, s.id]));
    const now = (/* @__PURE__ */ new Date()).toISOString();
    let added = 0, updated = 0;
    const stmts = clean.map((s) => {
      if (existing[s.name]) {
        updated++;
        return DB.prepare("UPDATE sites SET lat = ?, lng = ?, radius = ? WHERE id = ?").bind(s.lat, s.lng, s.radius, existing[s.name]);
      }
      added++;
      return DB.prepare("INSERT INTO sites (name, lat, lng, radius, created_at) VALUES (?, ?, ?, ?, ?)").bind(s.name, s.lat, s.lng, s.radius, now);
    });
    for (let i = 0; i < stmts.length; i += 100)
      await DB.batch(stmts.slice(i, i + 100));
    return json({ ok: true, added, updated });
  }
  if (p === "/sites/geocode" && M === "POST") {
    const g = await geocodeAddr(b.addr);
    return g ? json(g) : json({ error: "\u67E5\u4E0D\u5230\u9019\u500B\u5730\u5740\uFF0C\u8ACB\u6539\u7528 Google \u5730\u5716\u8907\u88FD\u7D93\u7DEF\u5EA6" }, 404);
  }
  if (p === "/att-month" && M === "GET") {
    const month = /^\d{4}-\d{2}$/.test(url.searchParams.get("month") || "") ? url.searchParams.get("month") : twDate(Date.now()).slice(0, 7);
    return json({ month, ...await attMonth(env, month, url.searchParams.get("scope") === "all" ? "all" : "sup") });
  }
  if (p === "/att-rule" && M === "POST") {
    const v = { absentFrom: DATE_RE.test(b.absentFrom || "") ? b.absentFrom : ATT_DEF.absentFrom };
    for (const k of ["grace", "report", "after", "outRep", "lateOut"]) {
      const n = Math.round(Number(b[k]));
      if (!(n >= 0 && n <= 240))
        return json({ error: "\u5206\u9418\u6578\u8ACB\u586B 0\uFF5E240" }, 400);
      v[k] = n;
    }
    if (!(v.grace <= v.after && v.report <= v.after))
      return json({ error: "\u5831\u73ED\u5F8C\u6253\u5361\u671F\u9650\u8981\u5927\u65BC\u7B49\u65BC\u53E6\u5916\u5169\u500B" }, 400);
    await DB.prepare("INSERT INTO settings (k, v) VALUES ('att_rule', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(JSON.stringify(v)).run();
    await audit(env, "\u7BA1\u7406\u54E1", "\u4FEE\u6539\u9072\u5230\u5224\u5B9A\u53C3\u6578", JSON.stringify(v));
    return json({ ok: true });
  }
  if (p === "/att-review" && M === "POST") {
    if (!DATE_RE.test(b.date || "") || !["late", "absent", "noout", "early"].includes(b.kind) || !["confirmed", "waived", "pending"].includes(b.status))
      return json({ error: "\u8CC7\u6599\u4E0D\u6B63\u78BA" }, 400);
    const m = await attMonth(env, b.date.slice(0, 7), "all");
    const row = m.rows.find((x) => x.emp_id === b.emp_id && x.date === b.date && x.kind === b.kind);
    if (!row)
      return json({ error: "\u9019\u7B46\u5DF2\u4E0D\u662F\u7570\u5E38\uFF0C\u8ACB\u91CD\u65B0\u6574\u7406" }, 409);
    const locked = await DB.prepare("SELECT 1 FROM payroll_draft WHERE period = ? AND UPPER(emp_no) = UPPER(?) AND confirmed_ms IS NOT NULL").bind(b.date.slice(0, 7), row.emp_no || "").first();
    if (locked)
      return json({ error: "\u9019\u500B\u6708\u85AA\u8CC7\u5DF2\u78BA\u8A8D\u9396\u5B9A\uFF0C\u4E0D\u80FD\u518D\u6539" }, 409);
    if (b.status === "pending")
      await DB.prepare("DELETE FROM att_review WHERE emp_id = ? AND date = ? AND kind = ?").bind(b.emp_id, b.date, b.kind).run();
    else
      await DB.prepare("INSERT INTO att_review (emp_id, date, kind, minutes, amount, status, note, by, ms) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(emp_id, date, kind) DO UPDATE SET minutes = excluded.minutes, amount = excluded.amount, status = excluded.status, note = excluded.note, by = excluded.by, ms = excluded.ms").bind(b.emp_id, b.date, b.kind, row.minutes, row.amount, b.status, String(b.note || "").slice(0, 200) || null, "\u7BA1\u7406\u54E1", Date.now()).run();
    await audit(env, "\u7BA1\u7406\u54E1", b.status === "confirmed" ? "\u78BA\u8A8D\u51FA\u52E4\u7570\u5E38" : b.status === "waived" ? "\u51FA\u52E4\u4E0D\u7B97\u7570\u5E38" : "\u51FA\u52E4\u7570\u5E38\u6539\u56DE\u5F85\u78BA\u8A8D", row.name + "\uFF5C" + row.date + "\uFF5C" + row.verdict + (row.minutes ? " " + row.minutes + " \u5206" : "") + (b.note ? "\uFF5C" + b.note : ""));
    return json({ ok: true });
  }
  /* 試算到今日（陳軒朋 12/04）：內勤＝月薪÷當月天數×已過天數；保全＝月薪(預設 38,200)÷20×出勤班數，超過 20 班的部分按個人約定日額（沒設就同一班價） */
  if (p === "/pay-today" && M === "GET") {
    const today = twDate(Date.now()), month = today.slice(0, 7), day = +today.slice(8, 10);
    const dim = new Date(Date.UTC(+month.slice(0, 4), +month.slice(5, 7), 0)).getUTCDate(), t0 = twMs(month + "-01", "00:00");
    const rates = JSON.parse((await DB.prepare("SELECT v FROM settings WHERE k = 'guard_day_rate'").first() || {}).v || "{}");
    const emps0 = (await DB.prepare("SELECT e.id, e.name, e.emp_no, e.nueip_dept, p.pay_type, p.pay_amount, p.title FROM employees e LEFT JOIN profiles p ON p.emp_id = e.id WHERE e.active = 1").all()).results;
    /* 部門前面加上所屬部（綜管一／二／三部），案場看打卡地點，沒打卡用人易部門 */
    const dn = new Map((await DB.prepare("SELECT dept_id, dept_name FROM dept_map").all()).results.map((x) => [x.dept_id, x.dept_name]));
    const gOf = new Map();
    for (const g of await signGroups(env)) for (const d of g.depts || []) gOf.set(d, String(g.name || "").replace(/（.*$/, ""));
    const pdm = await punchDepts(env);
    const emps = emps0.map((e) => { const d = pdm.get(e.id) || e.nueip_dept; return { ...e, dept_name: dn.get(d) || dn.get(e.nueip_dept) || "", bu: gOf.get(d) || gOf.get(e.nueip_dept) || "" }; });
    const days = new Map(), add = (k, d) => { if (!days.has(k)) days.set(k, new Set()); days.get(k).add(d); };
    for (const r of (await DB.prepare("SELECT emp_id, ms FROM pings WHERE kind = 'in' AND ms >= ?").bind(t0).all()).results) add("#" + r.emp_id, twDate(r.ms));
    for (const r of (await DB.prepare("SELECT UPPER(emp_no) AS no, date FROM nueip_diff WHERE date BETWEEN ? AND ? AND nueip_in IS NOT NULL AND nueip_in <> ''").bind(month + "-01", today).all()).results) add(r.no, r.date);
    const pb = new Map();
    for (const r of (await DB.prepare("SELECT UPPER(emp_no) AS no, base FROM payroll_draft WHERE base > 0 ORDER BY period").all()).results) pb.set(r.no, r.base);
    const rows = [];
    for (const e of emps) {
      const no = String(e.emp_no || "").toUpperCase(), set = new Set([...(days.get("#" + e.id) || []), ...(no && days.get(no) || [])]);
      const office = e.pay_type === "月薪" || /內勤|幹部|協理|總公司|財務|稽核|管理|董事|營運長|技術長|^綜管/.test(e.dept_name || ""); /* 幹部、內勤按月薪比例 */
      if (office) {
        const amt = +e.pay_amount || 0;
        rows.push({ name: e.name, empNo: e.emp_no || "", bu: e.bu, dept: e.dept_name || "", kind: "內勤", base: amt, baseSrc: amt ? "人事資料" : "未填月薪", n: day, over: 0, rate: null, pay: Math.round(amt / dim * day), how: amt ? amt + "÷" + dim + "×" + day : "" });
      } else {
        if (!set.size) continue;
        /* 本薪：人事資料 → 最近一期薪資草稿 → 預設 38,200。20 班內每班 38,200÷20；超過 20 班的約定日額＝(本薪−38,200)÷4（陳軒朋 12/04），可逐人改 */
        const base = +e.pay_amount || pb.get(no) || 38200, src = e.pay_amount ? "人事資料" : pb.get(no) ? "薪資草稿" : "預設";
        const per = Math.min(base, 38200) / 20, n = set.size, over = Math.max(0, n - 20), rate = +(rates[no] || 0) || Math.round(base > 38200 ? (base - 38200) / 4 : per);
        rows.push({ name: e.name, empNo: e.emp_no || "", bu: e.bu, dept: e.dept_name || "", kind: "保全", base, baseSrc: src, n, over, rate, rateSet: !!rates[no], pay: Math.round(Math.min(n, 20) * per + over * rate), how: Math.min(base, 38200) + "÷20×" + Math.min(n, 20) + (over ? "＋" + over + "×" + rate + (rates[no] ? "（自訂日額）" : base > 38200 ? "（(" + base + "−38200)÷4）" : "") : "") });
      }
    }
    rows.sort((a, b) => a.kind.localeCompare(b.kind) || String(a.bu || "～").localeCompare(String(b.bu || "～")) || String(a.dept).localeCompare(String(b.dept)) || a.name.localeCompare(b.name));
    return json({ month, today, day, dim, rows, total: rows.reduce((t, r) => t + r.pay, 0) });
  }
  if (p === "/pay-today/rate" && M === "POST") {
    const no = String(b.emp_no || "").trim().toUpperCase(), v = Math.round(+b.rate || 0);
    if (!no) return json({ error: "沒有員編，不能設定日額" }, 400);
    const rates = JSON.parse((await DB.prepare("SELECT v FROM settings WHERE k = 'guard_day_rate'").first() || {}).v || "{}");
    if (v > 0) rates[no] = v; else delete rates[no];
    await DB.prepare("INSERT INTO settings (k, v) VALUES ('guard_day_rate', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(JSON.stringify(rates)).run();
    return json({ ok: true });
  }
  if (p === "/att-to-payroll" && M === "POST") {
    const month = String(b.month || "");
    if (!/^\d{4}-\d{2}$/.test(month))
      return json({ error: "\u6708\u4EFD\u4E0D\u6B63\u78BA" }, 400);
    const m = await attMonth(env, month, b.scope === "all" ? "all" : "sup"), now = Date.now(), done = [], skip = [];
    for (const s of m.people) {
      if (!s.emp_no) {
        skip.push(s.name + "\uFF08\u6C92\u6709\u54E1\u7DE8\uFF09");
        continue;
      }
      const cur = await DB.prepare("SELECT other_deduct, manual_json, flags, confirmed_ms FROM payroll_draft WHERE period = ? AND UPPER(emp_no) = UPPER(?)").bind(month, s.emp_no).first();
      if (cur && cur.confirmed_ms) {
        skip.push(s.name + "\uFF08\u85AA\u8CC7\u5DF2\u78BA\u8A8D\u9396\u5B9A\uFF09");
        continue;
      }
      let man = {};
      try {
        man = cur && cur.manual_json ? JSON.parse(cur.manual_json) : {};
      } catch (e) {
        man = {};
      }
      const prevAtt = man.att ? man.att.amount || 0 : 0;
      man.att = { late_min: s.confLateMin, early_min: s.confEarlyMin, absent_days: s.confAbsent, ot_pay: s.otPay, leave_deduct: s.leaveDed, amount: s.confAmt, pay: s.pay, pay_src: s.paySrc, rule: m.params, at: now, by: "\u7CFB\u7D71\u81EA\u52D5\u8A08\u7B97\uFF08\u4F9D\u7BA1\u7406\u54E1\u78BA\u8A8D\uFF09" };
      const base = cur ? (cur.other_deduct || 0) - prevAtt : 0;
      const flag = "\u51FA\u52E4\u6708\u7D50\uFF1A\u78BA\u8A8D\u9072\u5230 " + s.confLateMin + " \u5206\u3001\u65E9\u9000 " + s.confEarlyMin + " \u5206\u3001\u66E0\u8077 " + s.confAbsent + " \u5929\uFF0C\u6263 " + s.confAmt + " \u5143\uFF08" + s.paySrc + "\xF730\xF78\xF760\xD7\u5206\u9418\uFF09" + (s.pending ? "\uFF1B\u9084\u6709 " + s.pending + " \u7B46\u5F85\u78BA\u8A8D\u672A\u8A08" : "");
      const flags = ((cur && cur.flags ? cur.flags.replace(/；?出勤月結：[^；]*(；還有 \d+ 筆待確認未計)?/g, "") : "") + "\uFF1B" + flag).replace(/^；/, "");
      const flags2 = flags.replace(/；?(加班|請假扣薪)：[^；]*/g, "") + (s.otMin ? "\uFF1B\u52A0\u73ED\uFF1A\u6838\u51C6 " + Math.round(s.otMin / 6) / 10 + " \u5C0F\u6642\uFF0C\u52A0\u73ED\u8CBB " + (s.otPay != null ? s.otPay + " \u5143\uFF08\u52DE\u57FA\u6CD5\xA724\uFF09" : "\u5F85\u8A2D\u5B9A\u6708\u85AA") : "") + (s.leaveNote ? "\uFF1B\u8ACB\u5047\u6263\u85AA\uFF1A" + s.leaveNote + (s.leaveDed != null ? "\uFF0C\u6263 " + s.leaveDed + " \u5143" : "") : "");
      if (cur)
        await DB.prepare("UPDATE payroll_draft SET late_min = ?, early_min = ?, absent_days = ?, ot_min = ?, ot_pay = ?, leave_deduct = ?, other_deduct = ?, manual_json = ?, flags = ?, calc_ms = ? WHERE period = ? AND UPPER(emp_no) = UPPER(?)").bind(s.confLateMin, s.confEarlyMin, s.confAbsent, s.otMin, s.otPay, s.leaveDed, Math.max(0, base) + s.confAmt, JSON.stringify(man), flags2.replace(/^；/, ""), now, month, s.emp_no).run();
      else
        await DB.prepare("INSERT INTO payroll_draft (period, emp_no, name, late_min, early_min, absent_days, ot_min, ot_pay, leave_deduct, other_deduct, manual_json, flags, calc_ms) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(month, s.emp_no, s.name, s.confLateMin, s.confEarlyMin, s.confAbsent, s.otMin, s.otPay, s.leaveDed, s.confAmt, JSON.stringify(man), flags2.replace(/^；/, ""), now).run();
      done.push(s.name);
    }
    await audit(env, "\u7CFB\u7D71\u81EA\u52D5\u8A08\u7B97", "\u51FA\u52E4\u6708\u7D50\u5BEB\u5165\u85AA\u8CC7\u8A66\u7B97", month + "\uFF5C\u5BEB\u5165 " + done.length + " \u4EBA" + (skip.length ? "\uFF5C\u7565\u904E\uFF1A" + skip.join("\u3001") : ""));
    return json({ ok: true, done: done.length, skip });
  }
  if (p === "/ins-events" && M === "GET") {
    const q = url.searchParams, from = DATE_RE.test(q.get("from") || "") ? q.get("from") : "2000-01-01", to = DATE_RE.test(q.get("to") || "") ? q.get("to") : "2999-12-31";
    const kind = ["\u52A0\u4FDD", "\u9000\u4FDD"].includes(q.get("kind")) ? q.get("kind") : null, site = String(q.get("site") || "").trim();
    let rows = [];
    try {
      rows = (await DB.prepare(`SELECT i.id, i.kind, i.eff_date, i.name, i.site, i.title, i.emp_no, i.emp_id, i.source, i.actor, i.note, i.created_ms,
        (SELECT status FROM emp_employment x WHERE x.emp_id = i.emp_id OR (x.name = i.name AND (x.emp_no = COALESCE(i.emp_no, '') OR x.emp_no = '')) ORDER BY updated_ms DESC LIMIT 1) AS cur
        FROM ins_events i WHERE COALESCE(i.eff_date, '') BETWEEN ? AND ? AND (? IS NULL OR i.kind = ?) AND (? = '' OR COALESCE(i.site, '') LIKE '%' || ? || '%')
        ORDER BY i.eff_date DESC, i.id DESC LIMIT 2000`).bind(from, to, kind, kind, site, site).all()).results;
    } catch (e) {
      rows = [];
    }
    const sites = [...new Set(rows.map((r) => r.site).filter(Boolean))].sort();
    return json({ rows: rows.map((r) => ({ ...r, created: r.created_ms ? twDate(r.created_ms) + " " + twClock(r.created_ms) : "" })), sites });
  }
  if (p === "/al-settle" && M === "GET") {
    const done = (await DB.prepare("SELECT * FROM al_settle ORDER BY ms DESC LIMIT 1000").all()).results.map((x) => ({ ...x, at: twDate(x.ms) + " " + twClock(x.ms) }));
    return json({ due: await alDue(env), done });
  }
  if (p === "/al-settle" && M === "POST") {
    const due = (await alDue(env)).find((x) => x.emp_id === b.emp_id && x.period_start === b.period_start);
    if (!due)
      return json({ error: "\u9019\u500B\u5E74\u5EA6\u5DF2\u7D50\u7B97\u6216\u4E0D\u9700\u8981\u7D50\u7B97" }, 409);
    const act = b.action === "defer" ? "defer" : b.action === "pay" ? "pay" : null;
    if (!act)
      return json({ error: "\u8ACB\u9078\u905E\u5EF6\u6216\u6298\u767C\u4EE3\u91D1" }, 400);
    if (act === "defer" && !due.canDefer)
      return json({ error: "\u9019\u4E00\u5E74\u5EA6\u542B\u4E0A\u5E74\u5EA6\u905E\u5EF6\u7684\u5929\u6578\uFF0C\u4F9D\u52DE\u57FA\u6CD5\xA738 \u7B2C 4 \u9805\uFF0C\u905E\u5EF6\u5F8C\u4ECD\u672A\u4F11\u5B8C\u61C9\u6298\u767C\u5DE5\u8CC7\uFF0C\u4E0D\u80FD\u518D\u905E\u5EF6" }, 400);
    const [cs, ce] = due.next.split("\uFF5E");
    await DB.prepare("INSERT INTO al_settle (emp_id, emp_no, name, period_start, period_end, entitled, used, unused, action, days, carry_start, carry_end, note, by, ms) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(due.emp_id, due.emp_no || null, due.name, due.period_start, due.period_end, due.entitled, due.used, due.unused, act, due.unused, act === "defer" ? cs : null, act === "defer" ? ce : null, String(b.note || "").slice(0, 200) || null, "\u7BA1\u7406\u54E1", Date.now()).run();
    await audit(env, "\u7BA1\u7406\u54E1", "\u7279\u4F11\u5E74\u5EA6\u7D50\u7B97", due.name + "\uFF5C" + due.period_start + "\uFF5E" + due.period_end + "\uFF5C\u672A\u4F11 " + due.unused + " \u5929\uFF5C" + (act === "defer" ? "\u905E\u5EF6\u5230 " + due.next : "\u6298\u767C\u4EE3\u91D1"));
    return json({ ok: true });
  }
  if (p === "/sites/gaps" && M === "GET")
    return json({ gaps: await siteGaps(env) });
  if (p === "/sites/ignore" && M === "POST") {
    const name = String(b.name || "").trim();
    if (!name)
      return json({ error: "\u7F3A\u540D\u7A31" }, 400);
    const ign = new Set(JSON.parse((await DB.prepare("SELECT v FROM settings WHERE k = 'site_ignore'").first() || {}).v || "[]"));
    ign.add(name);
    await DB.prepare("INSERT INTO settings (k, v) VALUES ('site_ignore', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(JSON.stringify([...ign])).run();
    return json({ ok: true });
  }
  if (p === "/sites/delete" && M === "POST") {
    await DB.prepare("UPDATE sites SET active = 0 WHERE id = ?").bind(b.id).run();
    return json({ ok: true });
  }
  if (p === "/employees" && M === "GET") {
    const emMap = await employmentMap(env);
    const { results } = await DB.prepare(`SELECT e.id, e.name, e.emp_no, e.viewer, e.nueip_uid, (SELECT title FROM staff WHERE uid = e.nueip_uid) AS title, (SELECT dept_name FROM staff WHERE uid = e.nueip_uid) AS dept_name, e.auto_ping, e.roam, e.site_id, s.name AS site, e.active, e.created_at, e.bound_at, e.consent_at, e.max_devices,
      (SELECT COUNT(*) FROM devices WHERE emp_id = e.id) AS devices,
      (SELECT GROUP_CONCAT(ua, '||') FROM devices WHERE emp_id = e.id) AS uas,
      (SELECT MAX(ms) FROM pings WHERE emp_id = e.id) AS last_ms FROM employees e LEFT JOIN sites s ON s.id = e.site_id ORDER BY e.active DESC, e.name`).all();
    const kind = /* @__PURE__ */ __name((ua) => /ClockinApp/.test(ua) ? "\u5B89\u5353App" : /iPhone|iPad/.test(ua) ? "iPhone" : /Android/.test(ua) ? "\u5B89\u5353" : /Windows|Macintosh|Linux/.test(ua) ? "\u96FB\u8166" : "\u5176\u4ED6", "kind");
    return json({ employees: results.map((e) => ({
      ...e,
      bound: e.devices > 0,
      self: e.devices > 0 && e.created_at === e.consent_at,
      deviceKinds: e.uas ? e.uas.split("||").map(kind) : [],
      uas: void 0,
      last: e.last_ms ? twDate(e.last_ms) + " " + twClock(e.last_ms) : null,
      emp_status: emMap.get(e.id) ? emMap.get(e.id).status : null,
      emp_since: emMap.get(e.id) ? emMap.get(e.id).since : null
    })) });
  }
  if (p === "/employees" && M === "POST") {
    const names = (Array.isArray(b.names) ? b.names : []).map((n) => String(n).trim().slice(0, 30)).filter(Boolean);
    if (!names.length)
      return json({ error: "\u8ACB\u8F38\u5165\u59D3\u540D" }, 400);
    const now = (/* @__PURE__ */ new Date()).toISOString(), site = b.site_id || null;
    await DB.batch(names.map((n) => DB.prepare("INSERT OR IGNORE INTO employees (name, site_id, reg_code, created_at) VALUES (?, ?, ?, ?)").bind(n, site, regCode(), now)));
    await mergeRoster(DB);
    return json({ ok: true });
  }
  if (p === "/employees/update" && M === "POST") {
    const max = [1, 2, 3, 20].includes(Number(b.max_devices)) ? Number(b.max_devices) : null;
    await DB.prepare("UPDATE employees SET site_id = ?, active = ?, max_devices = COALESCE(?, max_devices) WHERE id = ?").bind(b.site_id || null, b.active ? 1 : 0, max, b.id).run();
    return json({ ok: true });
  }
  if (p === "/employees/deactivate" && M === "POST") {
    const e = await DB.prepare("SELECT name FROM employees WHERE id = ? AND active = 1").bind(b.id).first();
    if (!e)
      return json({ error: "\u627E\u4E0D\u5230\u6216\u5DF2\u505C\u7528" }, 404);
    await DB.prepare("UPDATE employees SET active = 0 WHERE id = ?").bind(b.id).run();
    await audit(env, "\u7BA1\u7406\u54E1", "\u505C\u7528\u54E1\u5DE5\uFF08\u5224\u5B9A\u4E0D\u5728\u8077\uFF09", e.name + "\uFF5C" + String(b.note || "").slice(0, 100));
    return json({ ok: true });
  }
  if (p === "/employees/empno" && M === "POST") {
    const no = String(b.emp_no || "").trim().slice(0, 30);
    if (no && !/^[A-Za-z0-9_-]+$/.test(no))
      return json({ error: "\u54E1\u5DE5\u7DE8\u865F\u53EA\u80FD\u662F\u82F1\u6578\u5B57" }, 400);
    await DB.prepare("UPDATE employees SET emp_no = ? WHERE id = ?").bind(no || null, b.id).run();
    const st = no ? await DB.prepare("SELECT uid, dept_id, name FROM staff WHERE emp_no = ? COLLATE NOCASE AND active = 1").bind(no).first() : null;
    if (st)
      await DB.prepare("UPDATE employees SET nueip_uid = ?, nueip_dept = COALESCE(?, nueip_dept) WHERE id = ?").bind(st.uid, st.dept_id, b.id).run();
    return json({ ok: true, matched: st ? st.name : null });
  }
  if (p === "/employees/viewer" && M === "POST") {
    await DB.prepare("UPDATE employees SET viewer = ?, roam = CASE WHEN ? = 1 THEN 1 ELSE roam END WHERE id = ?").bind(b.viewer ? 1 : 0, b.viewer ? 1 : 0, b.id).run();
    return json({ ok: true });
  }
  if (p === "/msgs" && M === "GET")
    return json({ rows: await msgList(DB) });
  if (p === "/msgs/send" && M === "POST") {
    const r = await msgSend(DB, b.ids, b.title, b.body, "\u7BA1\u7406\u8655");
    return json(r, r.error ? 400 : 200);
  }
  if (p === "/msgs/reply" && M === "POST") {
    const r = await msgReply(DB, b.id, b.body, "\u7BA1\u7406\u8655");
    return json(r, r.error ? 400 : 200);
  }
  if (p === "/employees/message" && M === "POST") {
    const e = await DB.prepare("SELECT id, name, emp_no FROM employees WHERE id = ?").bind(b.id).first();
    const text = String(b.body || "").trim().slice(0, 1e3), title = String(b.title || "").trim().slice(0, 60) || "\u7BA1\u7406\u8655\u8A0A\u606F";
    if (!e || !text)
      return json({ error: "\u8ACB\u8F38\u5165\u8A0A\u606F\u5167\u5BB9" }, 400);
    const to = String(e.emp_no || "").trim().toUpperCase() || "#" + e.id;
    await DB.prepare("INSERT INTO admin_notices (ms, title, body, to_emp_nos, source, read_json) VALUES (?, ?, ?, ?, ?, '{}')").bind(Date.now(), title, text, to, "\u5F8C\u53F0\u8A0A\u606F\uFF5C" + e.name).run();
    return json({ ok: true });
  }
  if (p === "/employees/roam" && M === "POST") {
    await DB.prepare("UPDATE employees SET roam = ? WHERE id = ?").bind(b.roam ? 1 : 0, b.id).run();
    return json({ ok: true });
  }
  if (p === "/employees/auto" && M === "POST") {
    const v = String(b.auto_ping || "").trim().replace(/\s+/g, " ").slice(0, 80);
    if (v && v !== SHIFT_MODE && v !== NO_TRACK && !parseAuto(v))
      return json({ error: "\u683C\u5F0F\u50CF\u9019\u6A23\uFF1A1-5 09:00,12:00,18:00\uFF1B\u586B\u300C\u73ED\u8868\u300D\u4F9D\u6392\u73ED\u8FFD\u8E64\uFF1B\u586B\u300C\u4E0D\u8FFD\u8E64\u300D\u53EA\u5728\u5916\u51FA\u7533\u5831\u6642\u6BB5\u5B9A\u4F4D" }, 400);
    await DB.prepare("UPDATE employees SET auto_ping = ? WHERE id = ?").bind(v || null, b.id).run();
    return json({ ok: true });
  }
  if (p === "/employees/locate" && M === "POST") {
    const e = await DB.prepare("SELECT id, auto_ping FROM employees WHERE id = ?").bind(b.id).first();
    if (!e)
      return json({ error: "\u627E\u4E0D\u5230\u9019\u500B\u4EBA" }, 404);
    if (!(await trackState(env, e, Date.now())).inWin)
      return json({ error: !e.auto_ping ? "\u4ED6\u6C92\u6709\u958B\u555F\u5B9A\u4F4D\u8FFD\u8E64\uFF0C\u4E5F\u4E0D\u5728\u5916\u51FA\u7533\u5831\u6642\u6BB5" : e.auto_ping === SHIFT_MODE ? "\u4ED6\u73FE\u5728\u6C92\u6709\u6392\u73ED\uFF0C\u4E0D\u80FD\u8981\u6C42\u5B9A\u4F4D" : "\u73FE\u5728\u4E0D\u662F\u4ED6\u7684\u4E0A\u73ED\u6642\u6BB5\uFF08" + e.auto_ping + "\uFF09\uFF0C\u4E0D\u80FD\u8981\u6C42\u5B9A\u4F4D" }, 400);
    const now = Date.now();
    await DB.prepare("UPDATE employees SET locate_req = ? WHERE id = ?").bind(now, b.id).run();
    return json({ ok: true, at: now });
  }
  if (p === "/employees/shortcut" && M === "POST") {
    const e = await DB.prepare("SELECT id FROM employees WHERE id = ?").bind(b.id).first();
    if (!e)
      return json({ error: "\u627E\u4E0D\u5230\u9019\u500B\u4EBA" }, 404);
    const token = randHex(32);
    await DB.batch([
      DB.prepare("DELETE FROM devices WHERE emp_id = ? AND ua = 'iPhone \u6377\u5F91'").bind(b.id),
      DB.prepare("INSERT INTO devices (emp_id, device_hash, ua, bound_at) VALUES (?, ?, 'iPhone \u6377\u5F91', ?)").bind(b.id, await sha256(token), (/* @__PURE__ */ new Date()).toISOString())
    ]);
    return json({ ok: true, token, url: url.origin + "/api/ping" });
  }
  if (p === "/employees/unbind" && M === "POST") {
    await DB.batch([
      DB.prepare("DELETE FROM devices WHERE emp_id = ?").bind(b.id),
      DB.prepare("UPDATE employees SET device_hash = NULL, bound_at = NULL, bound_ua = NULL WHERE id = ?").bind(b.id)
    ]);
    return json({ ok: true });
  }
  if (p === "/shifts" && M === "GET")
    return json({ shifts: (await DB.prepare("SELECT code, name, start, end FROM shifts ORDER BY start").all()).results });
  if (p === "/shifts" && M === "POST") {
    const code = String(b.code || "").trim().slice(0, 10), name = String(b.name || code).trim().slice(0, 20);
    if (!code)
      return json({ error: "\u8ACB\u8F38\u5165\u73ED\u5225\u4EE3\u865F" }, 400);
    if (!TIME_RE.test(b.start || "") || !TIME_RE.test(b.end || ""))
      return json({ error: "\u6642\u9593\u683C\u5F0F\u8981\u50CF 08:00" }, 400);
    await DB.prepare("INSERT INTO shifts (code, name, start, end) VALUES (?, ?, ?, ?) ON CONFLICT(code) DO UPDATE SET name = excluded.name, start = excluded.start, end = excluded.end").bind(code, name, b.start, b.end).run();
    return json({ ok: true });
  }
  if (p === "/shifts/delete" && M === "POST") {
    await DB.prepare("DELETE FROM shifts WHERE code = ?").bind(b.code).run();
    return json({ ok: true });
  }
  if (p === "/schedule" && M === "GET") {
    const month = url.searchParams.get("month") || "";
    if (!/^\d{4}-\d{2}$/.test(month))
      return json({ error: "\u6708\u4EFD\u683C\u5F0F\u932F\u8AA4" }, 400);
    const { results } = await DB.prepare("SELECT emp_id, date, shift_code, site_id FROM schedule WHERE date LIKE ?").bind(month + "-%").all();
    return json({ schedule: results });
  }
  if (p === "/schedule" && M === "POST") {
    const entries = Array.isArray(b.entries) ? b.entries : [];
    if (!entries.length)
      return json({ error: "\u6C92\u6709\u73ED\u8868\u8CC7\u6599" }, 400);
    if (entries.length > 5e3)
      return json({ error: "\u4E00\u6B21\u6700\u591A 5000 \u7B46" }, 400);
    const shifts = new Set((await DB.prepare("SELECT code FROM shifts").all()).results.map((s) => s.code));
    const sites = Object.fromEntries((await DB.prepare("SELECT id, name FROM sites WHERE active = 1").all()).results.map((s) => [s.name, s.id]));
    let emps = Object.fromEntries((await DB.prepare("SELECT id, name FROM employees").all()).results.map((e) => [e.name, e.id]));
    const missing = [...new Set(entries.filter((e) => e.name && !emps[e.name]).map((e) => String(e.name).trim().slice(0, 30)))];
    if (missing.length && b.createMissing) {
      const now = (/* @__PURE__ */ new Date()).toISOString();
      await DB.batch(missing.map((n) => DB.prepare("INSERT OR IGNORE INTO employees (name, reg_code, created_at) VALUES (?, ?, ?)").bind(n, regCode(), now)));
      emps = Object.fromEntries((await DB.prepare("SELECT id, name FROM employees").all()).results.map((e) => [e.name, e.id]));
    }
    const stmts = [], problems = [], resigned = /* @__PURE__ */ new Set(), em = await employmentMap(env);
    for (const e of entries) {
      const empId = e.emp_id || emps[e.name];
      if (!empId) {
        problems.push(`\u627E\u4E0D\u5230\u54E1\u5DE5\u300C${e.name}\u300D`);
        continue;
      }
      if (!DATE_RE.test(e.date || "")) {
        problems.push(`\u65E5\u671F\u932F\u8AA4\uFF1A${e.date}`);
        continue;
      }
      if (String(e.code || "").trim() && resignedOn(em, empId, e.date)) {
        resigned.add((e.name || empId) + "\uFF08" + em.get(empId).since + " \u96E2\u8077\uFF09");
        continue;
      }
      const code = String(e.code || "").trim();
      if (!code) {
        stmts.push(DB.prepare("DELETE FROM schedule WHERE emp_id = ? AND date = ?").bind(empId, e.date));
        continue;
      }
      if (!shifts.has(code)) {
        problems.push(`${e.name || empId} ${e.date}\uFF1A\u6C92\u6709\u300C${code}\u300D\u9019\u500B\u73ED\u5225`);
        continue;
      }
      const siteId = e.site ? sites[e.site] : null;
      if (e.site && !siteId) {
        problems.push(`${e.name || empId} ${e.date}\uFF1A\u6C92\u6709\u300C${e.site}\u300D\u9019\u500B\u5DE5\u5730`);
        continue;
      }
      stmts.push(DB.prepare("INSERT INTO schedule (emp_id, date, shift_code, site_id) VALUES (?, ?, ?, ?) ON CONFLICT(emp_id, date) DO UPDATE SET shift_code = excluded.shift_code, site_id = excluded.site_id").bind(empId, e.date, code, siteId));
    }
    if (problems.length && !b.force)
      return json({ error: "\u73ED\u8868\u6709\u554F\u984C\uFF0C\u6C92\u6709\u532F\u5165", problems: [...new Set(problems)].slice(0, 50) }, 400);
    for (let i = 0; i < stmts.length; i += 100)
      await DB.batch(stmts.slice(i, i + 100));
    return json({ ok: true, saved: stmts.length, created: b.createMissing ? missing : [], resigned: [...resigned] });
  }
  if (p === "/report" && M === "GET") {
    const today = twDate(Date.now());
    const from = DATE_RE.test(url.searchParams.get("from") || "") ? url.searchParams.get("from") : today;
    const to = DATE_RE.test(url.searchParams.get("to") || "") ? url.searchParams.get("to") : from;
    if (to < from || twMs(to, "00:00") - twMs(from, "00:00") > 62 * 864e5)
      return json({ error: "\u65E5\u671F\u5340\u9593\u6700\u591A\u5169\u500B\u6708" }, 400);
    const r = await buildReport(env, from, to, { nueip: true });
    return json({ report: r.report, unscheduled: r.unscheduled, now: Date.now() });
  }
  if (p === "/nueip-forms" && M === "GET") {
    const from = DATE_RE.test(url.searchParams.get("date") || "") ? url.searchParams.get("date") : twDate(Date.now());
    const to = DATE_RE.test(url.searchParams.get("to") || "") ? url.searchParams.get("to") : from;
    const rows = (await DB.prepare(`SELECT ${REQ_COLS} FROM requests r JOIN employees e ON e.id = r.emp_id WHERE r.kind IN ('leave', 'out') AND r.status = 'approved'
      AND r.date <= ? AND COALESCE(r.date_to, r.date) >= ? ORDER BY r.date, e.name`).bind(to, from).all()).results;
    return json({ rows: await decorate(env, rows) });
  }
  if (p === "/nueip" && M === "GET") {
    const date = DATE_RE.test(url.searchParams.get("date") || "") ? url.searchParams.get("date") : addDays(twDate(Date.now()), -1);
    const fmt = (url.searchParams.get("fmt") || "{no},{date},{time}").slice(0, 200);
    const dfmt = (url.searchParams.get("dfmt") || "yyyy/MM/dd").slice(0, 20);
    const all = url.searchParams.get("all") === "1";
    const io = { in: url.searchParams.get("in") || "\u4E0A\u73ED", out: url.searchParams.get("out") || "\u4E0B\u73ED" };
    const nl = url.searchParams.get("crlf") === "0" ? "\n" : "\r\n";
    const to = DATE_RE.test(url.searchParams.get("to") || "") && url.searchParams.get("to") >= date && url.searchParams.get("to") <= addDays(date, 31) ? url.searchParams.get("to") : date;
    const { report } = await buildReport(env, date, to, { strict: true });
    const lines = [], skipped = [];
    const fd = /* @__PURE__ */ __name((ms) => {
      const t = new Date(ms + TZ_OFFSET).toISOString();
      return dfmt.replace("yyyy", t.slice(0, 4)).replace("MM", t.slice(5, 7)).replace("dd", t.slice(8, 10));
    }, "fd");
    const ft = /* @__PURE__ */ __name((ms) => new Date(ms + TZ_OFFSET).toISOString().slice(11, 16), "ft");
    for (const r of report) {
      for (const [k, st, pk] of [["in", r.inStatus, r.in], ["out", r.outStatus, r.out]]) {
        if (!pk || st !== "ok" && st !== "late")
          continue;
        if (!r.empNo) {
          skipped.push(r.name + "\uFF08\u6C92\u6709\u54E1\u5DE5\u7DE8\u865F\uFF09");
          continue;
        }
        if (!all && !pk.inRange) {
          skipped.push(r.name + " " + io[k] + "\uFF08\u4E0D\u5728\u6848\u5834\u7BC4\u570D\uFF09");
          continue;
        }
        lines.push(fmt.replace(/\{no\}/g, r.empNo).replace(/\{name\}/g, r.name).replace(/\{date\}/g, fd(pk.ms)).replace(/\{time\}/g, ft(pk.ms)).replace(/\{sec\}/g, new Date(pk.ms + TZ_OFFSET).toISOString().slice(11, 19)).replace(/\{io\}/g, io[k]).replace(/\{site\}/g, r.roam ? pk.at || "\u5916\u52E4" : r.site));
      }
    }
    return new Response(lines.join(nl) + (lines.length ? nl : ""), { headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Count": String(lines.length),
      "X-Skipped": encodeURIComponent([...new Set(skipped)].join("\u3001")).slice(0, 4e3),
      ...SEC
    } });
  }
  if (p === "/apk" && M === "GET") {
    const f = await DB.prepare("SELECT size, version, updated_at FROM files WHERE name = ?").bind("app.apk").first();
    const best = await latestApk(env);
    return json({ apk: f || null, latest: best.version, source: best.source });
  }
  if (p === "/apk" && M === "POST") {
    const data = String(b.data || ""), version = String(b.version || "").slice(0, 30);
    if (!/^[A-Za-z0-9+/=]+$/.test(data) || data.length < 1e3)
      return json({ error: "APK \u6A94\u6848\u4E0D\u6B63\u78BA" }, 400);
    if (data.length > 18e5)
      return json({ error: "APK \u592A\u5927\uFF08\u4E0A\u9650\u7D04 1.3MB\uFF09" }, 400);
    if (!data.startsWith("UEsDB"))
      return json({ error: "\u9019\u4E0D\u662F APK \u6A94" }, 400);
    await DB.prepare("INSERT INTO files (name, data, mime, size, version, updated_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(name) DO UPDATE SET data = excluded.data, size = excluded.size, version = excluded.version, updated_at = excluded.updated_at").bind("app.apk", data, "application/vnd.android.package-archive", Math.floor(data.length * 3 / 4), version || null, (/* @__PURE__ */ new Date()).toISOString()).run();
    return json({ ok: true });
  }
  if (p === "/app-staff" && M === "GET") {
    const { results } = await DB.prepare(`SELECT e.id, e.name, e.emp_no, e.nueip_uid, (SELECT title FROM staff WHERE uid = e.nueip_uid) AS title, (SELECT dept_name FROM staff WHERE uid = e.nueip_uid) AS dept_name, e.auto_ping, e.active, e.locate_req,
        (SELECT MAX(d.bound_at) FROM devices d WHERE d.emp_id = e.id AND (d.ua LIKE '%ClockinApp%' OR d.ua = 'iPhone \u6377\u5F91')) AS app_since,
        (SELECT COUNT(*) FROM devices d WHERE d.emp_id = e.id AND d.ua LIKE '%ClockinApp%') AS has_app,
        (SELECT d.ua FROM devices d WHERE d.emp_id = e.id AND d.ua LIKE '%ClockinApp%' ORDER BY d.bound_at DESC LIMIT 1) AS app_ua
      FROM employees e WHERE EXISTS (SELECT 1 FROM devices d WHERE d.emp_id = e.id AND (d.ua LIKE '%ClockinApp%' OR d.ua = 'iPhone \u6377\u5F91')) ORDER BY e.name`).all();
    const sites = await activeSites(env), out = [];
    for (const e of results) {
      const last = await DB.prepare("SELECT ms, lat, lng, acc, err FROM pings WHERE emp_id = ? ORDER BY ms DESC LIMIT 1").bind(e.id).first();
      const lastOk = await DB.prepare("SELECT ms, lat, lng, acc FROM pings WHERE emp_id = ? AND lat IS NOT NULL ORDER BY ms DESC LIMIT 1").bind(e.id).first();
      const m = lastOk ? matchSite(sites, lastOk.lat, lastOk.lng) : { at: null, nearest: null };
      const lp = await DB.prepare("SELECT ua FROM (SELECT ua, ms FROM pings WHERE emp_id = ? ORDER BY ms DESC LIMIT 50) WHERE ua LIKE '%ClockinApp%' ORDER BY ms DESC LIMIT 1").bind(e.id).first();
      const ver = (String(lp && lp.ua || e.app_ua || "").match(/ClockinApp\/([\d.]+)/) || [])[1] || "";
      out.push({
        id: e.id,
        name: e.name,
        emp_no: e.emp_no,
        auto_ping: e.auto_ping,
        active: e.active,
        app_version: ver,
        has_app: !!e.has_app,
        can_locate: (await trackState(env, e, Date.now())).inWin,
        locate_req: e.locate_req,
        waiting: !!(e.locate_req && Date.now() - e.locate_req < (e.has_app ? 30 : 90) * 6e4 && !(last && last.ms >= e.locate_req)),
        app_since: e.app_since,
        last: last ? { when: twDate(last.ms) + " " + twClock(last.ms), ms: last.ms, err: last.err } : null,
        loc: lastOk ? { when: twDate(lastOk.ms) + " " + twClock(lastOk.ms), ms: lastOk.ms, lat: lastOk.lat, lng: lastOk.lng, acc: lastOk.acc, at: m.at, nearest: m.nearest } : null
      });
    }
    return json({ staff: out, now: Date.now() });
  }
  if (p === "/tracked" && M === "GET") {
    const { results } = await DB.prepare(`SELECT s.emp_no, s.name, s.title, s.dept_name, e.id AS emp_id, e.auto_ping,
        (SELECT COUNT(*) FROM devices d WHERE d.emp_id = e.id AND (d.ua LIKE '%ClockinApp%' OR d.ua = 'iPhone \u6377\u5F91')) AS app,
        (SELECT COUNT(*) FROM devices d WHERE d.emp_id = e.id) AS dev,
        (SELECT ms FROM pings WHERE emp_id = e.id AND lat IS NOT NULL ORDER BY ms DESC LIMIT 1) AS last_ms
      FROM staff s LEFT JOIN employees e ON e.nueip_uid = s.uid
      WHERE s.active = 1 AND (s.title LIKE '%\u6A5F\u52D5%' OR s.title LIKE '%\u7D93\u7406%' OR s.title LIKE '%\u5354\u7406%' OR s.title LIKE '%\u8944\u7406%' OR s.title LIKE '%\u7763\u5C0E%' OR s.title LIKE '%\u526F\u7406%')
      ORDER BY (s.title LIKE '%\u6A5F\u52D5%'), s.dept_name, s.name`).all();
    return json({ list: results.map((r) => ({ ...r, kind: MOBILE_RE.test(r.title) ? "\u6A5F\u52D5" : "\u5E79\u90E8", last: r.last_ms ? twDate(r.last_ms) + " " + twClock(r.last_ms) : null })) });
  }
  if (p === "/pings" && M === "GET") {
    const date = DATE_RE.test(url.searchParams.get("date") || "") ? url.searchParams.get("date") : twDate(Date.now());
    const emp = Number(url.searchParams.get("emp")) || 0;
    const { results } = await DB.prepare(`SELECT p.ms, e.name, p.lat, p.lng, p.acc, p.err, p.ip FROM pings p JOIN employees e ON e.id = p.emp_id
      WHERE ${emp ? "p.emp_id = ? AND " : ""}(p.kind IS NOT NULL OR e.roam = 1 OR COALESCE(e.auto_ping, '') <> '') AND p.ms BETWEEN ? AND ? ORDER BY p.ms DESC LIMIT 2000`).bind(...emp ? [emp] : [], twMs(date, "00:00"), twMs(date, "00:00") + 864e5 - 1).all();
    const sites = await activeSites(env);
    return json({ pings: results.map((r) => {
      const m = matchSite(sites, r.lat, r.lng);
      return { ...r, time: twClock(r.ms), at: m.at, nearest: m.nearest };
    }) });
  }
  return json({ error: "Not found" }, 404);
}
__name(adminRoutes, "adminRoutes");
var GH_DIST = "https://raw.githubusercontent.com/aa22156921-star/clockin-app/dist/";
function verNum(v) {
  return String(v || "").replace(/[^0-9.]/g, "").split(".").map((x) => Number(x) || 0);
}
__name(verNum, "verNum");
function verNewer(a, b) {
  const x = verNum(a), y = verNum(b);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    if ((x[i] || 0) !== (y[i] || 0))
      return (x[i] || 0) > (y[i] || 0);
  }
  return false;
}
__name(verNewer, "verNewer");
async function latestApk(env) {
  const f = await env.DB.prepare("SELECT version FROM files WHERE name = ?").bind("app.apk").first();
  let gh = "";
  try {
    const r = await fetch(GH_DIST + "VERSION", { cf: { cacheTtl: 300, cacheEverything: true } });
    if (r.ok)
      gh = (await r.text()).trim();
  } catch (e) {
  }
  if (/^v?\d+\.\d+\.\d+$/.test(gh) && verNewer(gh, f && f.version))
    return { version: gh, source: "github" };
  return { version: f && f.version || "", source: "db" };
}
__name(latestApk, "latestApk");
async function serveApk(env) {
  const best = await latestApk(env);
  if (best.source === "github") {
    try {
      const r = await fetch(GH_DIST + "clockin.apk", { cf: { cacheTtl: 300, cacheEverything: true } });
      if (r.ok)
        return new Response(r.body, { headers: {
          "Content-Type": "application/vnd.android.package-archive",
          "Content-Disposition": `attachment; filename="hongying-clockin-${best.version}.apk"`,
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff"
        } });
    } catch (e) {
    }
  }
  const f = await env.DB.prepare("SELECT data, size, version FROM files WHERE name = ?").bind("app.apk").first();
  if (!f)
    return new Response("\u5B89\u5353 App \u9084\u6C92\u4E0A\u67B6\uFF0C\u8ACB\u5148\u7528\u7DB2\u9801\u7248\u6253\u5361\u3002", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  const bin = Uint8Array.from(atob(f.data), (c) => c.charCodeAt(0));
  return new Response(bin, { headers: {
    "Content-Type": "application/vnd.android.package-archive",
    "Content-Disposition": `attachment; filename="hongying-clockin-${f.version || "app"}.apk"`,
    "Content-Length": String(bin.length),
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  } });
}
__name(serveApk, "serveApk");
var worker_default = {
  // 每天台灣時間 06:00：名冊姓名唯一的自動對上員編，並把新增帳號對齊結果記入操作紀錄
  async scheduled(event, env, ctx) {
    if (!env.DB)
      return;
    await ensureSchema(env);
    await processLineQueue(env).catch(() => {
    });
    if (event && event.cron && event.cron !== "0 22 * * *")
      return;
    await supNoticeCalc(env, "cron").catch((e) => audit(env, "\u7CFB\u7D71\u6392\u7A0B", "\u91CD\u7B97\u90E8\u5C6C\u51FA\u52E4\u6D88\u606F\u5931\u6557", String(e && e.message || e)));
    const merged = await mergeRoster(env.DB);
    const r = await newAccounts(env, 1);
    await processSiteQueue(env).catch(() => {
    });
    const due = await alDue(env).catch(() => []);
    if (due.length)
      await audit(env, "\u7CFB\u7D71\u6392\u7A0B", "\u7279\u4F11\u5E74\u5EA6\u5230\u671F\u5F85\u7D50\u7B97", due.map((x) => x.name + "\uFF08" + x.period_end + " \u5230\u671F\uFF0C\u672A\u4F11 " + x.unused + " \u5929\uFF09").join("\u3001"));
    const gaps = await siteGaps(env), today = twDate(Date.now());
    const seen = JSON.parse((await env.DB.prepare("SELECT v FROM settings WHERE k = 'site_gaps_seen'").first() || {}).v || "{}");
    const fresh = gaps.filter((g) => !seen[g.name]);
    gaps.forEach((g) => {
      seen[g.name] = seen[g.name] || today;
    });
    await env.DB.prepare("INSERT INTO settings (k, v) VALUES ('site_gaps_seen', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(JSON.stringify(seen)).run();
    if (fresh.length)
      await audit(env, "\u7CFB\u7D71\u6392\u7A0B", "\u767C\u73FE\u6C92\u6709\u5EA7\u6A19\u7684\u6848\u5834", fresh.map((g) => g.name + "\uFF08" + g.src.join("\u3001") + "\uFF09").join("\u3001"));
    await audit(env, "\u7CFB\u7D71\u6392\u7A0B", "\u6BCF\u65E5\u65B0\u589E\u5E33\u865F\u5C0D\u9F4A", "\u81EA\u52D5\u5C0D\u4E0A " + merged + " \u4EBA\uFF1B\u8FD1\u4E00\u5929\u65B0\u5E33\u865F " + r.apps.length + " \u4EBA\uFF08\u672A\u5C0D\u4E0A " + r.apps.filter((x) => x.status !== "ok").length + "\uFF09\uFF1B\u4EBA\u6613\u65B0\u9032\u672A\u7D81\u5B9A " + r.hires.length + " \u4EBA");
  },
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!env.DB)
      return new Response("\u5C1A\u672A\u7D81\u5B9A D1 \u8CC7\u6599\u5EAB\uFF08\u8B8A\u6578\u540D\u7A31\u9700\u70BA DB\uFF09\uFF0C\u8A2D\u5B9A\u5F8C\u8981\u91CD\u65B0\u90E8\u7F72\u4E00\u6B21\u3002", { status: 500, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    try {
      await ensureSchema(env);
      const p = url.pathname, M = req.method;
      if (p === "/" && (M === "GET" || M === "HEAD"))
        return html(EMPLOYEE_HTML);
      if (p === "/admin" && M === "GET")
        return html(ADMIN_HTML);
      if (ICONS[p] && M === "GET")
        return new Response(Uint8Array.from(atob(ICONS[p]), (c) => c.charCodeAt(0)), { headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=86400" } });
      if (p === "/manifest.json" && M === "GET")
        return new Response(MANIFEST, { headers: { "Content-Type": "application/manifest+json; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
      if (p === "/app.apk" && (M === "GET" || M === "HEAD"))
        return serveApk(env);
      if (p === "/android" && M === "GET")
        return html(ANDROID_HTML);
      if (p === "/join" && M === "GET")
        return html(JOIN_HTML);
      if (p === "/api/me" && M === "GET")
        return apiMe(req, env);
      if (p === "/api/should-report" && M === "GET")
        return apiShouldReport(req, env);
      if (p === "/api/app-version" && M === "GET") {
        const best = await latestApk(env);
        return json({ version: best.version, source: best.source });
      }
      if (p === "/api/register" && M === "POST")
        return apiRegister(req, env);
      if (p === "/api/logout" && M === "POST")
        return apiLogout(req, env);
      if (p === "/api/profile" && M === "POST")
        return apiProfile(req, env);
      if (p === "/api/report" && M === "POST")
        return apiReport(req, env);
      if (p === "/api/request/msg" && M === "POST")
        return apiRequestMsg(req, env);
      if (p === "/api/my-attendance" && M === "GET")
        return apiMyAttendance(req, env, url);
      if (p === "/api/my-balance" && M === "GET")
        return apiMyBalance(req, env);
      if (p === "/api/my-payslips" && M === "GET")
        return apiMyPayslips(req, env);
      if (p === "/api/ping" && M === "POST")
        return apiPing(req, env);
      if (p === "/api/clear-today" && M === "POST")
        return apiClearToday(req, env);
      if (p === "/api/my" && M === "GET")
        return apiMy(req, env);
      if (p === "/api/request" && M === "POST")
        return apiRequest(req, env);
      if (p === "/api/leave-hint" && M === "GET")
        return apiLeaveHint(req, env, url);
      if (p === "/api/request/cancel" && M === "POST")
        return apiRequestCancel(req, env);
      if (p === "/api/approve" && M === "POST")
        return apiApprove(req, env);
      if (p === "/api/deputy" && M === "POST")
        return apiSetDeputy(req, env);
      if (p === "/api/att-pdf-link" && M === "POST")
        return apiAttLink(req, env, url);
      if (p === "/api/att-pdf-data" && M === "GET")
        return apiAttData(env, url.searchParams.get("tk") || "");
      if (p.startsWith("/att-pdf/") && M === "GET")
        return new Response(ATT_PDF_HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "referrer-policy": "no-referrer" } });
      if (p === "/api/boss")
        return apiBoss(req, env, url);
      if (p === "/api/notices")
        return apiNotices(req, env);
      if (p === "/api/msg" || p.startsWith("/api/msg/"))
        return apiMsg(req, env, url);
      if (p.startsWith("/api/admin/"))
        return apiAdmin(req, env, url);
      return json({ error: "Not found" }, 404);
    } catch (e) {
      return json({ error: "\u4F3A\u670D\u5668\u932F\u8AA4\uFF1A" + (e && e.message ? e.message : e) }, 500);
    }
  }
};
export {
  worker_default as default
};
//# sourceMappingURL=_worker.js.map
// ===== HYS 打卡鐘 2026-12-02 v25（合併：功能頁更新公告＋主管下載同仁薪資單＋考勤查核特休・代金）／v22（名稱改回「洪英夥伴 × 人易系統」、圖示改回洪英 logo，首頁改回原本功能頁、左上角切換打卡鐘／功能頁；打卡鐘在 /clock，已打卡再按會在上方飄出半透明「已打卡」，一進來就是拉近的、點卡鐘縮小／再點放大，打卡成功後卡紙鎖住，要換另一個上下班鈕才進得去，拉近後點卡鐘本體回整個畫面、拿掉「退後一點」、打卡紙拿掉返回圖示，打完卡 5 分鐘內不能再打、打卡紙點任何地方回桌面、長按 0.7 秒開打卡紙、打卡紙今天那列可清除當天打卡，返回食指改回原本長度，點兩下或長按 1.25 秒卡片開打卡紙、打卡紙中間拖曳回桌面／邊緣或四角翻頁、拿掉翻頁與縮放提示、兩指縮小超過 130% 回桌面、兩指放大時可同時移動（最大 150%），桌上卡機放大 1.2%，桌子下半截切掉、下方說明先隱藏、主畫面名稱 HYS 打卡鐘＋卡機圖示、點卡片自動打卡後開打卡紙、返回桌面小卡＋戳手、放大縮小鈕，印表機＝仿手機列印畫面，左上列印直接下載打卡紙，大哥大審核含管理員與定位，舊頁在 /classic）=====
var HYS_CLOCK_HTML = `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no">
<meta name="theme-color" content="#0B0D14">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="洪英夥伴 × 人易系統">
<meta name="application-name" content="洪英夥伴 × 人易系統">
<link rel="icon" href="/fav-64.png">
<link rel="apple-touch-icon" href="/icon-180.png">
<link rel="manifest" href="/manifest.json">
<title>洪英夥伴 × 人易系統</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;700&family=DotGothic16&family=Playfair+Display:ital,wght@1,600&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC&text=%E8%BF%94%E5%9B%9E%E7%BF%BB%E9%A0%81&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;height:100%;background:#07080C;overflow:hidden;font-family:'Noto Sans TC',-apple-system,"PingFang TC","Microsoft JhengHei",sans-serif;color:#2A2A2A}
button{font-family:inherit}
#stage{position:absolute;left:50%;top:50%;width:390px;height:844px;overflow:hidden;transform-origin:0 0;background:#0B1022}
.abs{position:absolute}
.dot{font-family:'DotGothic16',monospace}
#world{position:absolute;left:0;right:0;top:117px;bottom:-117px;transform-origin:205px 605px;transition:transform .8s cubic-bezier(.3,.7,.2,1)}
body.night .dayonly{display:none} body.day .nightonly{display:none}
.neon{position:absolute;padding:4px 3px;border:1.5px solid;border-radius:4px;font-size:12px;font-weight:700;letter-spacing:2px}
@keyframes goR{from{transform:translateX(-40px)}to{transform:translateX(430px)}}
@keyframes goL{from{transform:translateX(430px)}to{transform:translateX(-40px)}}
@keyframes step{0%,100%{transform:translateY(0)}50%{transform:translateY(-1px)}}
@keyframes pop{from{transform:translateY(-220px) scale(.45);opacity:0}to{transform:none;opacity:1}}
@keyframes fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.pop{animation:pop .45s cubic-bezier(.2,.8,.2,1)}
.fade{animation:fade .25s ease-out}
#card{all:unset;cursor:grab;touch-action:none;width:156px;height:282px;margin-top:8px;background:#fff;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.25);display:flex;flex-direction:column;overflow:hidden;
 -webkit-mask:radial-gradient(circle 7px at 50% 100%,transparent 6.5px,#000 7px);mask:radial-gradient(circle 7px at 50% 100%,transparent 6.5px,#000 7px)}
.mrow{display:grid;grid-template-columns:12px repeat(6,minmax(0,1fr));height:9px;align-items:center;border-bottom:1px solid #CBE5F3}
.mrow span{font-size:7px;line-height:8px;text-align:center}
.modes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.mode{min-height:52px;border-radius:10px;border:1px solid #CFC9BC;background:#F9F7F1;color:#2A2A2A;font-size:17px;font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer}
.mode i{width:8px;height:8px;border-radius:50%;background:#CFC9BC}
.mode.on{background:#2A2A2A;color:#F9F7F1}.mode.on i{background:#F2A33A}
.ui{position:absolute;z-index:5}
.pill{font-family:inherit;min-height:44px;display:flex;align-items:center;justify-content:center;border-radius:10px;border:1px solid rgba(237,233,224,.35);background:rgba(20,16,12,.6);color:#EDE9E0;font-size:14px;font-weight:700;text-decoration:none}
.ov{position:absolute;inset:0;z-index:10;display:none}
#ps{display:none}
@media print{@page{size:A4 landscape;margin:7mm 10mm}html,body{background:#fff!important;overflow:visible!important;height:auto!important}body>*:not(#ps){display:none!important}#ps{display:flex!important}}
.face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:#fff;border-radius:6px;overflow:hidden;display:flex;flex-direction:column}
.grid8{display:grid;grid-template-columns:30px repeat(6,minmax(0,1fr)) 34px;text-align:center;padding:0 4px}
.brow{all:unset;box-sizing:border-box;width:100%;cursor:pointer;display:grid;grid-template-columns:30px repeat(6,minmax(0,1fr)) 34px;align-items:center;text-align:center;padding:0 4px}
.brow span{font-size:12px}.brow .clr{display:block;margin:1px auto 0;width:33px;font-size:10px;letter-spacing:-.5px;white-space:nowrap;line-height:12px;border-radius:6px;background:#D7322B;color:#fff;font-family:inherit}.brow .clr.arm{background:#8E1B16}.brow .t{font-family:'DotGothic16',monospace;color:#23262B}
.btn{min-height:48px;border-radius:24px;font-size:16px;font-weight:700;cursor:pointer}
.key{min-height:44px;border-radius:12px;border:none;background:#262626;color:#F2F2F2;box-shadow:inset 0 -3px 0 #000;font-family:'DotGothic16',monospace;font-size:18px;cursor:pointer;}
@keyframes chev{0%{opacity:.15}35%{opacity:.9}70%,100%{opacity:.15}}
#swipeHint{position:absolute;left:6px;top:72%;margin-top:-44px;width:112px;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:0;padding:12px 10px 6px;border-radius:22px;background:none;pointer-events:none;z-index:3;opacity:.5;transition:opacity .6s}
#swipeHint b{display:block;width:30px;height:30px;border-top:7px solid #F6C83A;border-right:7px solid #F6C83A;border-radius:3px;transform:rotate(45deg);margin-right:-4px;animation:chev 1.2s infinite}
#pinchHint{position:absolute;left:43%;top:52%;margin:-85px 0 0 -85px;width:170px;height:170px;justify-content:center;padding:0;border-radius:22px;background:transparent;display:flex;flex-direction:column;align-items:center;pointer-events:none;z-index:3;opacity:.5;transition:opacity .6s}
#pinchHint b{position:absolute;width:26px;height:26px;border-top:7px solid #F6C83A;border-right:7px solid #F6C83A;border-radius:3px;animation:chev 1.8s infinite}
@keyframes pz{from{transform:scale(.86)}to{transform:scale(1.1)}}
#pinchHint em,#swipeHint em{display:block;width:100%;margin-top:8px;text-align:center;font-style:normal;color:#fff;font-family:'PMingLiU','新細明體','MingLiU','Noto Serif TC','Songti TC',serif;font-weight:400;font-size:12px;line-height:15px;text-shadow:0 0 1px #333,0 0 2px rgba(0,0,0,.75),0 1px 3px rgba(0,0,0,.6)}
#swipeHint b:nth-child(2){animation-delay:.2s}#swipeHint b:nth-child(3){animation-delay:.4s}
@keyframes cyc5{0%{opacity:0}8%,50%{opacity:.5}58%,100%{opacity:0}}
@keyframes cyc8{0%{opacity:0}8%,50%{opacity:.8}58%,100%{opacity:0}}
@keyframes cyc1{0%{opacity:0}8%,50%{opacity:1}58%,100%{opacity:0}}
#swipeHint,#pinchHint{animation:cyc5 10s ease-in-out infinite}
#bBackT{animation:cyc8 10s ease-in-out infinite}
#bBack{animation:cyc1 10s ease-in-out infinite}
@keyframes poke{0%,100%{transform:translateX(0)}45%,55%{transform:translateX(-41px)}}
@keyframes rip{0%,44%{transform:scale(.2);opacity:0}48%{opacity:.4}80%,100%{transform:scale(1.25);opacity:0}}
#bBack{position:absolute;z-index:5;right:38px;top:300px;width:110px;height:60px;border:none;background:transparent;cursor:pointer;padding:0}
#bBackT{position:absolute;z-index:6;opacity:.8;right:46px;top:294px;width:56px;border:none;background:transparent;padding:0;cursor:pointer;color:#fff;font-family:'PMingLiU','新細明體','MingLiU','Noto Serif TC','Songti TC',serif;font-weight:400;font-size:16px;line-height:19px;letter-spacing:0;text-align:center;white-space:nowrap;text-shadow:0 0 1px #333,0 0 2px rgba(0,0,0,.75),0 1px 3px rgba(0,0,0,.6)}
#bBack i{position:absolute;left:-41px;top:10px;width:40px;height:40px;border-radius:50%;border:1.5px solid rgba(255,255,255,.95);box-shadow:0 0 3px rgba(0,0,0,.16),inset 0 0 3px rgba(0,0,0,.10);background:transparent;pointer-events:none;opacity:0;animation:wave 6s linear infinite}
#bBack i:nth-child(1){animation-delay:1.4s}#bBack i:nth-child(2){animation-delay:2.9s}#bBack i:nth-child(3){animation-delay:4.4s}#bBack i:nth-child(4){animation-delay:5.9s}
@keyframes wave{0%{transform:scale(.15);opacity:.85}100%{transform:scale(2);opacity:0}}
#bBackT,#bBack,#bHand{display:none!important}
@keyframes doneFloat{0%{opacity:0;transform:translateY(10px)}20%{opacity:.7;transform:translateY(0)}75%{opacity:.7;transform:translateY(-6px)}100%{opacity:0;transform:translateY(-14px)}}
#done.on{display:block!important;animation:doneFloat .8s ease-out forwards}
#bHand{position:absolute;z-index:6;right:40px;top:315px;line-height:0;pointer-events:none;animation:poke 3s linear infinite,cyc1 10s ease-in-out infinite}
.zb{position:relative;z-index:5;flex:none;width:40px;height:40px;padding:0;border-radius:50%;font-size:22px!important;line-height:1;border:1px solid rgba(247,245,239,.6);background:transparent;color:#F7F5EF;font-size:14px;font-weight:700;cursor:pointer}
.zb:disabled{opacity:.35;cursor:default}
.fin{width:100%;font-size:18px;padding:10px 8px;border:none;border-bottom:1.5px solid #8CC6E6;background:transparent;color:#23262B;font-family:inherit;outline:none}
</style>
</head>
<body class="night">
<div id="ps" style="gap:20mm;justify-content:center;align-items:flex-start;font-family:'Noto Sans TC',sans-serif;color:#23262B"></div>
<div id="stage">
 <div id="world">
  <div class="abs" id="sky" style="left:0;right:0;top:-117px;height:517px"></div>
  <div id="city"></div>
  <div id="neons"></div>
  <div class="abs" id="side" style="left:0;right:0;top:400px;height:12px"></div>
  <div class="abs" id="road" style="left:0;right:0;top:412px;height:58px"></div>
  <div class="abs" style="left:0;right:0;top:440px;height:2px;background:repeating-linear-gradient(90deg,#6B6A62 0 18px,transparent 18px 34px)"></div>
  <div id="lamps"></div>
  <div id="traffic"></div>
  <div id="walkers"></div>
  <div class="abs mull" style="left:128px;top:-117px;width:5px;height:587px"></div>
  <div class="abs mull" style="left:258px;top:-117px;width:5px;height:587px"></div>
  <div class="abs mull" style="left:0;right:0;top:118px;height:4px"></div>
  <div class="abs mull" style="left:0;right:0;top:466px;height:12px"></div>
  <div class="abs" id="floor" style="left:0;right:0;top:478px;height:120px"></div>
  <div class="abs nightonly" style="left:-40px;top:548px;width:420px;height:110px;border-radius:50%;background:radial-gradient(ellipse at 30% 50%,rgba(255,190,110,.32),transparent 70%)"></div>
  <div class="abs" id="desk" style="left:0;right:0;top:598px;height:12px;border-top:1px solid"></div>
  <div class="abs" id="front" style="left:0;right:0;top:610px;bottom:0"></div>
  <div class="abs" style="left:130px;top:610px;bottom:0;width:1px;background:rgba(0,0,0,.25)"></div>
  <div class="abs" style="left:260px;top:610px;bottom:0;width:1px;background:rgba(0,0,0,.25)"></div>
  <!-- printer: print my punch card (behind the lamp) -->
  <button id="copier" aria-label="印表機：列印我的打卡紙（下載 Word 檔）" class="abs" style="left:0;top:560px;width:62px;height:86px;padding:0;border:none;background:transparent;cursor:pointer">
   <span class="abs" style="left:2px;top:4px;width:56px;height:7px;border-radius:4px 4px 0 0;background:#2A2B2E;box-shadow:inset 0 1px 0 #4A4C52"></span>
   <span class="abs" style="left:2px;top:11px;width:56px;height:27px;border-radius:0 0 4px 4px;background:#1C1D20;box-shadow:inset 0 1px 0 #34363B,0 3px 6px rgba(0,0,0,.5)"></span>
   <span class="abs" style="left:9px;top:14px;width:42px;height:8px;border-radius:1px;background:#0E0F11"></span>
   <span class="abs" style="left:4px;top:4px;padding:0 3px;height:7px;line-height:7px;border-radius:1px;background:#E9E6DC;color:#1C1D20;font-size:6px;font-weight:700">列印</span>
   <span class="abs" style="left:12px;top:16px;width:4px;height:4px;border-radius:2px;border:1px solid #6FE07F;box-sizing:border-box"></span>
   <span class="abs" style="left:20px;top:17.5px;width:12px;height:1px;background:#5C5F66"></span>
   <span class="abs" style="left:36px;top:17px;width:3px;height:3px;border-radius:2px;background:#5C5F66"></span>
   <span class="abs" style="left:42px;top:17px;width:3px;height:3px;border-radius:2px;background:#5C5F66"></span>
   <span class="abs" style="left:14px;top:26px;width:32px;height:5px;background:#08090A"></span>
   <span class="abs" style="left:17px;top:32px;width:26px;height:4px;border-radius:0 0 1px 1px;background:#26272B"></span>
   <span class="abs" style="left:2px;top:54px;width:56px;height:28px;background:#F4DC6B;color:#4A3A10;font-size:9.5px;line-height:12px;text-align:center;padding-top:2px;box-sizing:border-box;transform:rotate(-2deg);box-shadow:0 1px 3px rgba(0,0,0,.35)"><b>列印</b><br>打卡紙</span>
  </button>
  <!-- banker lamp -->
  <div class="abs nightonly" style="left:6px;top:520px;width:150px;height:90px;background:radial-gradient(ellipse at 50% 0%,rgba(255,205,130,.28),transparent 70%)"></div>
  <div class="abs" style="left:62px;top:526px;width:4px;height:66px;background:#B08A4A"></div>
  <div class="abs" style="left:40px;top:590px;width:48px;height:9px;border-radius:5px 5px 2px 2px;background:#9C7740"></div>
  <div class="abs" style="left:28px;top:506px;width:72px;height:24px;border-radius:36px 36px 4px 4px;background:#1F5B3C;box-shadow:inset 0 3px 0 rgba(255,255,255,.18)"></div>
  <div class="abs nightonly" style="left:30px;top:528px;width:68px;height:3px;background:#FFE1A8;box-shadow:0 2px 10px rgba(255,214,150,.9)"></div>
  <!-- phone lying on desk -->
  <div class="abs nightonly" style="left:82px;top:588px;width:50px;height:18px;border-radius:50%;background:radial-gradient(ellipse,rgba(170,205,255,.35),transparent 70%)"></div>
  <div class="abs" style="left:94px;top:592px;width:27px;height:6px;border-radius:2px;background:#111317;box-shadow:inset 0 1px 0 #3A4150"></div>
  <div class="abs nightonly" style="left:96px;top:592px;width:23px;height:2px;border-radius:1px;background:#9DC1FF"></div>
  <!-- logbook -->
  <div class="abs" style="left:312px;top:587px;width:48px;height:11px;border-radius:2px;background:#7E2A26;box-shadow:0 -2px 0 #E9E4D8 inset"></div>
  <!-- night: mug + fried chicken -->
  <div class="nightonly">
   <div class="abs" style="left:290px;top:572px;width:16px;height:26px;border-radius:3px 3px 5px 5px;background:#D8D4CB"></div>
   <div class="abs" style="left:303px;top:578px;width:8px;height:11px;border-radius:0 7px 7px 0;border:3px solid #D8D4CB;border-left:none"></div>
   <div class="abs" style="left:318px;top:556px;width:34px;height:32px">
    <span class="abs" style="left:13px;top:0;width:2px;height:16px;background:#D9B985;transform:rotate(-14deg)"></span>
    <span class="abs" style="left:20px;top:2px;width:2px;height:14px;background:#D9B985;transform:rotate(10deg)"></span>
    <span class="abs" style="left:4px;top:8px;width:8px;height:6px;border-radius:3px;background:#C9822F"></span>
    <span class="abs" style="left:11px;top:7px;width:9px;height:7px;border-radius:4px;background:#B66D22"></span>
    <span class="abs" style="left:19px;top:8px;width:9px;height:6px;border-radius:3px;background:#D3913C"></span>
    <span class="abs" style="left:6px;top:9px;width:3px;height:2px;background:#3E7A2E"></span>
    <span class="abs" style="left:0;top:12px;width:34px;height:20px;border-radius:2px 2px 3px 3px;background:#C79A5F;clip-path:polygon(0 0,100% 0,94% 100%,6% 100%)"></span>
    <span class="abs" style="left:7px;top:17px;width:6px;height:4px;border-radius:50%;background:rgba(120,70,20,.35)"></span>
    <span class="abs" style="left:20px;top:22px;width:5px;height:4px;border-radius:50%;background:rgba(120,70,20,.3)"></span>
   </div>
  </div>
  <!-- day: latte -->
  <div class="abs dayonly" style="left:288px;top:556px;width:22px;height:42px">
   <span class="abs" style="left:0;top:0;width:22px;height:6px;border-radius:3px 3px 1px 1px;background:#F4F2EE;box-shadow:inset 0 -1px 0 #CFCAC0"></span>
   <span class="abs" style="left:1px;top:6px;width:20px;height:36px;background:#FBFAF7;clip-path:polygon(0 0,100% 0,88% 100%,12% 100%)"></span>
   <span class="abs" style="left:2px;top:16px;width:18px;height:13px;background:#9A6A43;clip-path:polygon(0 0,100% 0,95% 100%,5% 100%)"></span>
  </div>

  <!-- the clock, built at full size and scaled down -->
  <div class="abs" style="left:123px;top:200px;width:270px;transform-origin:0 0;transform:scale(.6072);display:flex;flex-direction:column;align-items:center">
   <div style="width:190px;height:298px;overflow:hidden;display:flex;justify-content:center">
    <button id="card" aria-label="我的攷勤卡：往下滑打卡，點一下打開">
     <span style="display:block;height:12px;background:#2E9BD6"></span>
     <span style="display:flex;gap:10px;padding:6px 10px 3px;font-size:11px;color:#1F7FB8;font-weight:700"><span>NO.</span><span style="font-weight:400">姓名</span><span id="cName" style="color:#23262B"></span></span>
     <span style="display:block;border-top:1px solid #8CC6E6;margin:0 8px"></span>
     <span style="display:block;text-align:center;padding:6px 0 1px;font-size:18px;letter-spacing:6px;color:#1F7FB8;font-weight:700">攷勤表</span>
     <span id="cMonth" style="display:block;text-align:center;font-size:10px;color:#1F7FB8"></span>
     <span style="display:block;border-top:1px solid #8CC6E6;margin:8px 8px 0"></span>
     <span id="miniRows" style="display:block;flex:1;margin:0 6px;padding-top:2px"></span>
     <span style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:0 6px;height:26px;border-top:1px solid #8CC6E6;font-size:6px;color:#1F7FB8">
      <span style="border-right:1px solid #CBE5F3"></span><span style="border-right:1px solid #CBE5F3;text-align:center;padding-top:2px">長</span><span style="border-right:1px solid #CBE5F3;text-align:center;padding-top:2px">覆核</span><span style="text-align:center;padding-top:2px">管理</span>
     </span>
     <span style="display:block;height:14px;padding:0 8px;font-size:6px;line-height:12px;color:#1F7FB8;text-align:right">HYS 特勤保全</span>
    </button>
   </div>
   <div id="clockBody" style="position:relative;width:270px;background:#ECE3CF;border-radius:26px 26px 18px 18px;box-shadow:0 22px 26px rgba(0,0,0,.45),inset 0 -3px 0 rgba(0,0,0,.08);padding:12px 14px 16px;display:flex;flex-direction:column;gap:10px;margin-top:-2px">
    <div style="height:12px;border-radius:6px;background:#3A3833;box-shadow:inset 0 2px 3px rgba(0,0,0,.6)"></div>
    <div class="modes"><button class="mode" data-k="in"><i></i>上班</button><button class="mode" data-k="out"><i></i>下班</button></div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:0 4px">
     <div><div style="font-family:'Playfair Display',Georgia,serif;font-style:italic;font-weight:600;font-size:28px;line-height:1">HYS</div><div style="font-size:10px;letter-spacing:2px;color:#5C5952">特勤保全 打卡鐘</div></div>
     <div style="width:22px;height:22px;border-radius:50%;border:2px solid #BDB7A9;background:#E4E0D6;display:flex;align-items:center;justify-content:center"><span style="width:3px;height:10px;background:#8E897D;border-radius:2px"></span></div>
    </div>
    <div id="face" role="img" style="position:relative;width:230px;height:168px;align-self:center;background:#17181A;border-radius:36px;box-shadow:inset 0 0 0 6px #2B2C2F,inset 0 6px 18px rgba(0,0,0,.7)">
     <span id="hh" class="abs" style="left:112px;top:40px;width:6px;height:44px;border-radius:3px;background:#F4F4F4;transform-origin:50% 100%"></span>
     <span id="mh" class="abs" style="left:113px;top:18px;width:4px;height:66px;border-radius:2px;background:#F4F4F4;transform-origin:50% 100%"></span>
     <span id="sh" class="abs" style="left:114px;top:14px;width:2px;height:70px;background:#D9D9D9;transform-origin:50% 100%"></span>
     <span class="abs" style="left:110px;top:79px;width:10px;height:10px;border-radius:50%;background:#F4F4F4"></span>
    </div>
    <div id="dig" class="dot" style="text-align:center;font-size:17px;letter-spacing:2px"></div>
   </div>
  </div>
  <button id="zin" aria-label="靠近打卡鐘" class="abs" style="left:124px;top:384px;width:162px;height:216px;background:transparent;border:none;cursor:zoom-in"></button>
  <!-- brick phone -->
  <button id="brick" aria-label="大哥大：報備老闆、請特休、生病請假、薪水、補卡、加班、主管審核" class="abs" style="left:356px;top:500px;width:34px;height:100px;padding:0;border:none;background:transparent;cursor:pointer">
   <span class="abs" style="left:4px;top:0;width:2px;height:34px;border-radius:1px;background:#151515;transform:rotate(-8deg);transform-origin:bottom"></span>
   <span class="abs" style="left:2px;top:30px;width:24px;height:68px;border-radius:5px 5px 4px 4px;background:#141414;box-shadow:0 4px 6px rgba(0,0,0,.5),inset 1px 0 0 #333"></span>
   <span class="abs" style="left:8px;top:33px;width:12px;height:5px;border-radius:2px;background:radial-gradient(circle,#444 0.8px,transparent 1px) 0 0/2px 2px,#222"></span>
   <span class="abs" style="left:7px;top:41px;width:14px;height:9px;border-radius:1px;background:#9FB28A"></span>
   <span class="abs" style="left:6px;top:53px;width:16px;height:22px;background:repeating-linear-gradient(90deg,#2B2B2B 0 4px,transparent 4px 6px),repeating-linear-gradient(#141414 0 2px,transparent 2px 5px)"></span>
   <span class="abs" style="left:-24px;top:70px;width:50px;height:50px;background:#F4DC6B;color:#4A3A10;font-size:5.4px;line-height:6.9px;padding:3px 3px;text-align:left;transform:rotate(-5deg);box-shadow:0 1px 3px rgba(0,0,0,.35)"><b style="font-size:6px">☎ 拿起來打</b><br>1.報備老闆<br>2.請特休<br>3.生病,請假<br>4.薪水 5.補卡<br>6.加班</span>
  </button>
 </div>
 <div class="abs" id="tint" style="inset:0;pointer-events:none"></div>
 <div class="abs" style="inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(255,240,220,.035) 0 1px,transparent 1px 3px)"></div>
 <div class="abs" id="vig" style="inset:0;pointer-events:none"></div>

 <div class="ui" id="top" style="left:0;right:0;top:0;padding:20px 20px 0;display:flex;justify-content:space-between;align-items:center">
  <div style="display:flex;align-items:center;gap:10px"><a id="toMain" href="/" aria-label="切換到原本的功能頁" style="display:flex;align-items:center;gap:4px;min-height:34px;padding:0 10px;border-radius:17px;border:1px solid rgba(237,233,224,.45);background:rgba(11,16,34,.55);color:#EDE9E0;font-size:13px;font-weight:700;text-decoration:none"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EDE9E0" stroke-width="2.4" stroke-linecap="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>功能頁</a><div id="date" style="font-size:16px;font-weight:700"></div></div>
  <button id="zout" style="display:none;min-height:44px;padding:0 16px;border-radius:22px;border:1px solid rgba(237,233,224,.5);background:rgba(11,16,34,.6);color:#EDE9E0;font-size:14px;font-weight:700">退後一點</button>
  <div id="who" style="font-size:13px;color:#CFCAC0"></div>
 </div>
 <div class="ui" style="display:none;left:0;right:0;bottom:34px;flex-direction:column;align-items:center;gap:4px;color:#E8E4DA;text-align:center">
  <div id="h1" style="font-size:16px;font-weight:700"></div>
  <div id="h2" style="font-size:13px;color:#BDB6A8"></div>
 </div>
 <div class="ui" id="done" aria-live="polite" style="display:none;z-index:13;pointer-events:none;right:18px;top:20px;text-align:right;color:#fff;font-family:'PMingLiU','新細明體','MingLiU','Noto Serif TC','Songti TC',serif;font-weight:400;font-size:26px;letter-spacing:6px;text-shadow:0 0 2px rgba(0,0,0,.6),0 2px 10px rgba(0,0,0,.5)">已打卡</div>
 <div class="ui fade" id="toast" style="display:none;z-index:12;pointer-events:none;left:20px;right:20px;bottom:20px;background:#F1EEE6;color:#23262B;border-radius:14px;padding:14px 16px;font-size:15px;box-shadow:0 10px 24px rgba(0,0,0,.3)"></div>

 <!-- big card -->
 <div class="ov" id="big" style="background:rgba(22,22,24,.82);flex-direction:column;align-items:center;padding-top:56px;gap:8px;overflow:hidden">
    <button id="bBackT">返回</button><button id="bBack" aria-label="返回桌面"><i></i><i></i><i></i><i></i></button><span id="bHand" aria-hidden="true"><svg width="60" height="46" viewBox="0 0 48 36" style="opacity:.25"><rect x="21" y="7" width="24" height="25" rx="9" fill="#FFE8A6" stroke="#D2AC55" stroke-width="1.6"/><rect x="15" y="25.5" width="13" height="6" rx="3" fill="#FFE8A6" stroke="#D2AC55" stroke-width="1.6"/><rect x="14" y="20" width="14" height="6" rx="3" fill="#FFE8A6" stroke="#D2AC55" stroke-width="1.6"/><rect x="14" y="14.5" width="14" height="6" rx="3" fill="#FFE8A6" stroke="#D2AC55" stroke-width="1.6"/><rect x="2" y="8" width="27" height="7.5" rx="3.75" fill="#FFE8A6" stroke="#D2AC55" stroke-width="1.6"/><ellipse cx="31" cy="7" rx="7.5" ry="4" transform="rotate(-18 31 7)" fill="#FFE8A6" stroke="#D2AC55" stroke-width="1.6"/></svg></span>
  <div class="pop" id="bigBox" style="width:336px;height:622px;perspective:1400px;position:relative;z-index:2;touch-action:none">
   <div id="pinchHint" aria-hidden="true" hidden style="display:none!important"><b style="left:89.0px;top:55.0px;transform:rotate(0deg);animation-delay:0.0s"></b><b style="left:55.0px;top:89.0px;transform:rotate(180deg);animation-delay:0.0s"></b><b style="left:104.5px;top:39.5px;transform:rotate(0deg);animation-delay:0.3s"></b><b style="left:39.5px;top:104.5px;transform:rotate(180deg);animation-delay:0.3s"></b><b style="left:120.1px;top:23.9px;transform:rotate(0deg);animation-delay:0.6s"></b><b style="left:23.9px;top:120.1px;transform:rotate(180deg);animation-delay:0.6s"></b></div>
   <div id="swipeHint" aria-hidden="true" hidden style="display:none!important"><b></b><b></b><b></b><em>翻頁</em></div>
   <div id="flip" style="position:relative;width:100%;height:100%;touch-action:none;cursor:grab;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.3,.7,.2,1)">
    <div class="face" style="color:#1F7FB8">
     <div style="height:14px;background:#2E9BD6"></div>
     <div style="display:flex;gap:14px;padding:8px 12px;font-size:13px;border-bottom:1px solid #8CC6E6"><b>NO.</b><span id="bNo" style="color:#23262B"></span><span>姓名</span><span id="bName" style="color:#23262B;font-weight:700"></span></div>
     <div style="text-align:center;padding:8px 0 0;font-size:26px;letter-spacing:12px;font-weight:700">攷勤表</div>
     <div id="bMonth" style="text-align:right;padding:0 16px 8px;font-size:13px;border-bottom:1px solid #8CC6E6"></div>
     <div class="grid8 hdr" style="font-size:11px;border-bottom:1px solid #8CC6E6"></div>
     <div id="rowsF"></div>
     <div style="margin-top:auto;display:flex;justify-content:flex-end;gap:22px;padding:8px 14px;font-size:11px;border-top:1px solid #8CC6E6"><span>長</span><span>覆核</span><span>管理</span><span style="color:#23262B;font-weight:700">HYS 特勤保全</span></div>
     <span class="shade abs" style="inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(0,0,0,.35),rgba(255,255,255,.15) 60%,rgba(0,0,0,.2));opacity:0"></span>
    </div>
    <div class="face" style="transform:rotateY(180deg);color:#D9542B">
     <div style="height:14px;background:#EC6A3C"></div>
     <div id="sum" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));font-size:12px;border-bottom:1px solid #F0A98E"></div>
     <div class="grid8 hdr" style="font-size:11px;border-bottom:1px solid #F0A98E"></div>
     <div id="rowsB"></div>
     <div style="margin-top:auto;padding:8px 14px;font-size:11px;border-top:1px solid #F0A98E">備註<div style="margin-top:4px;font-size:10px;color:#8A4A34">※ 打卡時會記錄所在位置，只用於出勤管理。</div></div>
     <span class="shade abs" style="inset:0;pointer-events:none;background:linear-gradient(270deg,rgba(0,0,0,.35),rgba(255,255,255,.15) 60%,rgba(0,0,0,.2));opacity:0"></span>
    </div>
   </div>
  </div>
  <div id="detail" style="width:336px;min-height:40px;background:#F7F5EF;border-radius:10px;padding:9px 12px;font-size:13px;color:#23262B;white-space:pre-line"></div>
  <div style="display:flex;gap:10px"><button class="btn" id="bFlip" style="min-width:150px;border:none;background:#F7F5EF;color:#23262B">翻面</button><button class="btn" id="bClose" style="min-width:150px;border:1px solid #F7F5EF;background:transparent;color:#F7F5EF">收回卡片</button></div>
 </div>

 <!-- looks like the phone's print screen -->
 <div class="ov" id="prtOv" style="background:#2B2722;flex-direction:column;color:#EDE8DF">
  <div style="padding:26px 18px 0;display:flex;align-items:center;gap:12px">
   <button id="prtGo" aria-label="列印：下載打卡紙" style="display:flex;align-items:center;gap:12px;background:none;border:none;color:#EDE8DF;cursor:pointer;padding:0;min-height:44px">
    <span style="width:30px;height:30px;border-radius:6px;background:#B98A1E;color:#2B2722;font-size:10px;font-weight:900;display:flex;align-items:center;justify-content:center">列印</span>
    <span style="font-size:22px">列印</span>
   </button>
   <span style="margin-left:auto;width:0;height:0;border-left:7px solid transparent;border-right:7px solid transparent;border-top:8px solid #CFC8BC"></span>
  </div>
  <div style="padding:12px 18px 0;display:flex;gap:22px;font-size:16px;color:#A39C91"><span>份數：<b style="color:#EDE8DF;font-weight:400;margin-left:8px">1</b></span><span>紙張尺寸：<b style="color:#EDE8DF;font-weight:400;margin-left:8px">ISO A4</b></span></div>
  <div style="text-align:center;color:#CFC8BC;font-size:16px;line-height:24px">⌄</div>
  <div style="position:relative;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center">
   <button id="prtDl" aria-label="下載打卡紙" style="position:absolute;right:18px;top:-30px;width:56px;height:56px;border-radius:50%;border:none;background:#F6D77A;color:#7A5A10;font-size:11px;font-weight:900;cursor:pointer;box-shadow:0 4px 10px rgba(0,0,0,.4)">⬇<br>列印</button>
   <div style="width:330px;background:#fff;box-shadow:0 6px 16px rgba(0,0,0,.5)">
    <div style="width:330px;height:233px;overflow:hidden;position:relative"><div id="prtPrev" style="position:absolute;left:0;top:0;transform-origin:0 0"></div></div>
   </div>
   <div style="width:330px;height:34px;background:#9E9993;display:flex;align-items:center;justify-content:center;position:relative;color:#fff;font-size:16px">1 / 1<span style="position:absolute;right:10px;width:22px;height:22px;border-radius:50%;background:#F6D77A;color:#7A5A10;font-size:13px;display:flex;align-items:center;justify-content:center">✓</span></div>
   <div id="prtMsg" style="min-height:20px;margin-top:14px;font-size:14px;color:#CFC8BC"></div>
  </div>
  <div style="display:flex;justify-content:center;padding:0 0 22px"><button id="prtX" class="btn" style="min-width:140px;border:1px solid #6B655C;background:transparent;color:#EDE8DF">返回</button></div>
 </div>

 <!-- blank card: new colleague -->
 <div class="ov" id="reg" style="background:rgba(22,22,24,.82);align-items:center;justify-content:center">
  <div class="pop" style="width:330px;background:#fff;border-radius:6px;overflow:hidden;color:#1F7FB8">
   <div style="height:14px;background:#2E9BD6"></div>
   <div style="text-align:center;padding:14px 0 4px;font-size:26px;letter-spacing:12px;font-weight:700">攷勤表</div>
   <div style="text-align:center;font-size:13px;color:#5C6E7A">這是一張新的卡，請寫上你的名字</div>
   <div style="padding:14px 22px;display:flex;flex-direction:column;gap:14px">
    <label style="font-size:13px">姓名<input id="rName" class="fin" autocomplete="name" maxlength="30"></label>
    <label style="font-size:13px">案場／部門<input id="rPlace" class="fin" maxlength="40" placeholder="例：○○社區、一處"></label>
    <div style="font-size:12px;color:#8A4A34;line-height:1.6">※ 打卡時會記錄所在位置，只用於出勤管理。</div>
    <div id="rMsg" style="min-height:20px;font-size:14px;color:#B42318"></div>
    <button class="btn" id="rGo" style="border:none;background:#23262B;color:#F7F5EF">寫好了</button>
    <button class="btn" id="rX" style="display:none;border:1px solid #CFC9BC;background:#fff;color:#23262B">先不要</button>
   </div>
  </div>
 </div>

 <!-- salary envelope -->
 <div class="ov" id="env" style="background:rgba(22,22,24,.82);align-items:center;justify-content:center">
  <div class="pop" style="width:320px;background:#EFE6D2;border-radius:4px;box-shadow:0 18px 40px rgba(0,0,0,.5);overflow:hidden;color:#3B2F22">
   <div style="height:70px;background:linear-gradient(160deg,#E4D8BE 50%,#D9CBAC 50%);position:relative"><span style="position:absolute;right:18px;top:14px;border:2px solid #A63A32;color:#A63A32;font-size:13px;font-weight:700;padding:2px 8px;transform:rotate(-6deg)">限本人拆閱</span></div>
   <div style="padding:16px 22px 20px;display:flex;flex-direction:column;gap:12px">
    <div style="font-size:20px;font-weight:700;letter-spacing:4px">薪資單</div>
    <div style="font-size:13px;line-height:1.6">像銀行寄來的信一樣，拆開前請寫上你的身分證字號，確認是你本人。</div>
    <input id="eId" class="fin" maxlength="10" autocapitalize="characters" placeholder="A123456789" style="border-bottom-color:#A88B5E">
    <div id="eMsg" style="min-height:20px;font-size:14px;color:#B42318"></div>
    <button class="btn" id="eGo" style="border:none;background:#3B2F22;color:#F7F0E2">拆開</button>
    <button class="btn" id="eX" style="border:1px solid #A88B5E;background:transparent;color:#3B2F22">先不要</button>
   </div>
  </div>
 </div>

 <!-- brick phone -->
 <div class="ov" id="ph" style="background:rgba(10,8,6,.84);align-items:flex-start;justify-content:center;padding-top:14px">
  <div class="pop" style="position:relative;width:230px;padding-top:96px">
   <span class="abs" style="left:24px;top:0;width:7px;height:120px;border-radius:4px;background:linear-gradient(90deg,#0d0d0d,#2a2a2a,#0d0d0d);transform:rotate(-6deg);transform-origin:bottom"></span>
   <span class="abs" style="left:23px;top:-4px;width:9px;height:9px;border-radius:50%;background:#1a1a1a"></span>
   <div style="position:relative;width:230px;border-radius:30px 30px 22px 22px;background:linear-gradient(90deg,#0b0b0b,#1c1c1c 40%,#121212);box-shadow:inset 2px 0 0 #333,0 24px 44px rgba(0,0,0,.7);padding:16px 16px 18px;display:flex;flex-direction:column;gap:12px">
    <div style="align-self:center;width:84px;height:30px;border-radius:10px;background:radial-gradient(circle,#4a4a4a 1.3px,transparent 1.6px) 0 0/6px 6px,#1e1e1e;box-shadow:inset 0 2px 4px rgba(0,0,0,.8)"></div>
    <div id="lcd" class="dot" style="height:150px;border-radius:4px;background:#9FB28A;box-shadow:inset 0 0 0 4px #2a2a2a,inset 0 0 0 6px #7E8F6C,inset 0 4px 10px rgba(0,0,0,.25);padding:12px 14px;font-size:15px;line-height:21px;color:#1E2A1A;white-space:pre-line"></div>
    <div style="text-align:center;font-size:10px;letter-spacing:5px;color:#8C8C8C">HYS</div>
    <input id="pSay" class="dot" maxlength="60" placeholder="說說你現在在哪…" style="display:none;flex:none;height:44px;border:none;border-radius:4px;background:#B5C6A0;box-shadow:inset 0 0 0 2px #7E8F6C;padding:0 10px;font-size:15px;color:#1E2A1A;outline:none">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><button class="btn" id="pCall" style="min-height:44px;border:none;background:#2E2E2E;color:#7FD18E;box-shadow:inset 0 -3px 0 #000">通話</button><button class="btn" id="pEnd" style="min-height:44px;border:none;background:#2E2E2E;color:#F08A80;box-shadow:inset 0 -3px 0 #000">結束</button></div>
    <div id="keys" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px"></div>
   </div>
  </div>
 </div>
</div>

<script>
(function () {
  var $ = function (id) { return document.getElementById(id); };
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === '') localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function api(path, opt) {
    opt = opt || {}; opt.credentials = 'same-origin';
    opt.headers = Object.assign({ 'Content-Type': 'application/json' }, opt.headers || {});
    var t = ls('ck_dev'); if (t) opt.headers['X-Device'] = t;
    return fetch(path, opt).then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { d._status = r.status; return d; }); });
  }
  function getPos() {
    return new Promise(function (res) {
      if (!navigator.geolocation) return res({ err: 'unsupported' });
      navigator.geolocation.getCurrentPosition(function (p) { res({ lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy }); },
        function (e) { res({ err: e.code === 1 ? 'denied' : e.code === 3 ? 'timeout' : 'unavailable' }); },
        { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
    });
  }
  var skew = 0, me = null, att = null, zoom = 1, mode = null, picked = null;
  function now() { return Date.now() + skew; }
  function tw(ms) { var t = new Date(ms + 8 * 3600e3); return t; }
  function pad(n) { return String(n).padStart(2, '0'); }
  function twDate(ms) { var t = tw(ms); return t.getUTCFullYear() + '-' + pad(t.getUTCMonth() + 1) + '-' + pad(t.getUTCDate()); }

  // ---- fit the 390x844 scene to the screen ----
  var S = 1;
  function fit() { S = Math.min(innerWidth / 390, innerHeight / 844); var st = $('stage'); st.style.transform = 'scale(' + S + ') translate(-50%,-50%)'; st.style.left = '50%'; st.style.top = '50%'; st.style.transform = 'translate(-50%,-50%) scale(' + S + ')'; st.style.transformOrigin = '50% 50%'; }
  addEventListener('resize', fit); fit();

  // ---- scene ----
  var isDay = null;
  function scene() {
    var h = tw(now()).getUTCHours(), d = h >= 6 && h < 18;
    if (d === isDay) return; isDay = d;
    document.body.className = d ? 'day' : 'night';
    var T = d ? { sky: 'linear-gradient(#7FB6DD,#B9D8EC 70%,#DCE9EE)', side: '#B7B1A6', road: '#4B4E55', mull: '#3B3E44', floor: 'linear-gradient(#8C8174,#6F655A)', desk: '#8A6A4C', edge: '#A88563', front: '#5E4634', tint: 'rgba(255,190,120,.06)', vig: 'rgba(40,25,10,.28)', top: '#1F2328' }
      : { sky: 'linear-gradient(#090D1C,#141A36 60%,#2A2442)', side: '#23242B', road: '#0E0F13', mull: '#08080A', floor: 'linear-gradient(#1C1814,#120F0C)', desk: '#5A4532', edge: '#7A5E45', front: '#2E2219', tint: 'rgba(255,150,70,.07)', vig: 'rgba(8,5,2,.55)', top: '#EDE9E0' };
    $('sky').style.background = T.sky; $('side').style.background = T.side; $('road').style.background = T.road; $('floor').style.background = T.floor;
    $('desk').style.background = T.desk; $('desk').style.borderColor = T.edge; $('front').style.background = T.front;
    $('tint').style.background = T.tint; $('vig').style.background = 'radial-gradient(ellipse 260px 460px at 50% 52%,transparent 55%,' + T.vig + ' 100%)';
    $('top').style.color = T.top;
    [].forEach.call(document.querySelectorAll('.mull'), function (e) { e.style.background = T.mull; });
    // buildings
    var DC = ['#9AA6B2', '#8794A2', '#A9B2BB', '#7F8C9A', '#B3B9BF', '#8A97A4', '#A2ABB4'];
    var B = [[-8, 68, 236, '#121830'], [56, 52, 306, '#0E1428'], [104, 82, 206, '#141B33'], [182, 62, 338, '#0D1326'], [240, 92, 254, '#121830'], [328, 46, 294, '#0E1428'], [370, 50, 214, '#141B33']];
    var seed = 7, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }, html = '';
    B.forEach(function (b, i) {
      var w = '';
      for (var yy = 14; yy < b[2] - 10; yy += 15) for (var xx = 7; xx < b[1] - 8; xx += 11) { var v = rnd();
        if (d) w += '<span class="abs" style="left:' + xx + 'px;top:' + yy + 'px;width:5px;height:7px;background:' + (v < .5 ? '#D7E4EE' : '#6F7C89') + ';opacity:.7"></span>';
        else if (v < .3) w += '<span class="abs" style="left:' + xx + 'px;top:' + yy + 'px;width:5px;height:7px;background:' + (v < .22 ? '#F3CF85' : '#BCD3FF') + ';opacity:' + (.55 + rnd() * .4).toFixed(2) + '"></span>'; }
      html += '<div class="abs" style="left:' + b[0] + 'px;top:' + (400 - b[2]) + 'px;width:' + b[1] + 'px;height:' + b[2] + 'px;background:' + (d ? DC[i] : b[3]) + '">' + w + '</div>';
    });
    $('city').innerHTML = html;
    var N = [[14, 236, '24H', '#FF4FA3', '#B8325F', 0], [196, 120, '牙科診所', '#3FE0FF', '#1F6E96', 1], [112, 262, '咖啡', '#FFB547', '#A8661C', 0], [296, 196, '旅店', '#FF5A6E', '#A3303E', 1], [338, 300, '藥局', '#5CFF8A', '#2D8A4C', 1]];
    $('neons').innerHTML = N.map(function (n) { var c = d ? n[4] : n[3];
      return '<div class="neon" style="left:' + n[0] + 'px;top:' + n[1] + 'px;writing-mode:' + (n[5] ? 'vertical-rl' : 'horizontal-tb') + ';border-color:' + c + ';color:' + c + ';' + (d ? 'background:#EDEAE3' : 'text-shadow:0 0 6px ' + c + ',0 0 14px ' + c + ';box-shadow:0 0 10px ' + c + ',inset 0 0 6px ' + c) + '">' + n[2] + '</div>'; }).join('');
    $('lamps').innerHTML = [60, 196, 336].map(function (x) { return '<div class="abs" style="left:' + x + 'px;top:338px;width:2px;height:74px;background:#34363E"></div>' + (d ? '' : '<div class="abs" style="left:' + (x - 16) + 'px;top:322px;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle,rgba(255,214,140,.95) 0 3px,rgba(255,190,110,.35) 5px,transparent 17px)"></div>'); }).join('');
    var go = function (dir, dur, del) { return (dir > 0 ? 'goR ' : 'goL ') + dur + 's linear -' + del + 's infinite'; };
    var cars = d ? [[418, 30, 11, '#C8473B', go(1, 7, 1)], [418, 28, 11, '#E9E6DF', go(1, 8, 5)], [445, 30, 11, '#3E6FA8', go(-1, 6.5, 2)], [445, 14, 9, '#2B2B2B', go(-1, 5, 4)], [418, 14, 9, '#E3B53B', go(1, 5.5, 3)]]
      : [[426, 26, 3, '#FF5A4E', go(1, 8, 2)], [452, 24, 3, '#FFF3D1', go(-1, 7, 5)], [426, 18, 3, '#FF5A4E', go(1, 11, 7)]];
    $('traffic').innerHTML = cars.map(function (k) { return '<div class="abs" style="left:0;top:' + k[0] + 'px;width:' + k[1] + 'px;height:' + k[2] + 'px;border-radius:3px;background:' + k[3] + ';' + (d ? '' : 'box-shadow:0 0 8px ' + k[3] + ';') + 'animation:' + k[4] + '"></div>'; }).join('');
    var P = d ? [[1, 26, 2, '#C9553F', 22], [-1, 30, 9, '#2F4F7F', 24], [1, 34, 17, '#E1C15A', 21], [-1, 24, 4, '#5C7A4A', 23], [1, 29, 21, '#3A3A3A', 24], [-1, 36, 14, '#D98AA0', 20], [1, 31, 27, '#6B8FB8', 22]] : [[1, 40, 6, '#3A3F4A', 23], [-1, 46, 20, '#4A3A35', 22]];
    $('walkers').innerHTML = P.map(function (p) { var hh = p[4];
      return '<div class="abs" style="left:0;top:' + (410 - hh) + 'px;width:10px;height:' + hh + 'px;animation:' + go(p[0], p[1], p[2]) + '"><div style="position:relative;width:10px;height:100%;animation:step .5s ease-in-out infinite">' +
        '<span class="abs" style="left:2px;top:0;width:6px;height:6px;border-radius:50%;background:' + (d ? '#E2B896' : '#8A7262') + '"></span>' +
        '<span class="abs" style="left:0;top:7px;width:10px;height:' + Math.round(hh * .5) + 'px;border-radius:4px 4px 2px 2px;background:' + p[3] + '"></span>' +
        '<span class="abs" style="left:2px;bottom:0;width:6px;height:' + Math.round(hh * .3) + 'px;background:' + (d ? '#3B3F48' : '#1E2026') + '"></span></div></div>'; }).join('');
  }

  // ---- clock face ----
  (function () { var f = $('face'), h = '', cx = 115, cy = 84;
    for (var k = 0; k < 60; k++) { var a = k * Math.PI / 30, s = k % 5 ? 2 : 4; h += '<span class="abs" style="left:' + Math.round(cx + 99 * Math.sin(a) - s / 2) + 'px;top:' + Math.round(cy - 72 * Math.cos(a) - s / 2) + 'px;width:' + s + 'px;height:' + s + 'px;border-radius:50%;background:#E9E9E9"></span>'; }
    for (var n = 1; n <= 12; n++) { var b = n * Math.PI / 6; h += '<span class="abs" style="left:' + Math.round(cx + 80 * Math.sin(b)) + 'px;top:' + Math.round(cy - 57 * Math.cos(b)) + 'px;width:26px;height:22px;margin:-11px 0 0 -13px;text-align:center;font:700 19px/22px Arial,Helvetica,sans-serif;color:#F4F4F4">' + n + '</span>'; }
    f.insertAdjacentHTML('afterbegin', h); })();
  var WK = '日一二三四五六';
  function tick() {
    var t = tw(now()), h = t.getUTCHours(), m = t.getUTCMinutes(), s = t.getUTCSeconds();
    $('hh').style.transform = 'rotate(' + ((h % 12 + m / 60) * 30) + 'deg)';
    $('mh').style.transform = 'rotate(' + ((m + s / 60) * 6) + 'deg)';
    $('sh').style.transform = 'rotate(' + (s * 6) + 'deg)';
    $('dig').textContent = pad(h) + ':' + pad(m) + ':' + pad(s);
    $('face').setAttribute('aria-label', '現在時間 ' + pad(h) + ':' + pad(m));
    $('date').textContent = (t.getUTCMonth() + 1) + '月' + t.getUTCDate() + '日　星期' + WK[t.getUTCDay()];
    scene();
  }
  setInterval(tick, 1000);

  // ---- attendance on the card ----
  function rowsData(from, to) {
    var t = tw(now()), y = t.getUTCFullYear(), mo = t.getUTCMonth() + 1, today = t.getUTCDate(), dim = new Date(Date.UTC(y, mo, 0)).getUTCDate(), out = [];
    var map = {}; ((att && att.days) || []).forEach(function (x) { map[+x.date.slice(8)] = x; });
    for (var i = from; i <= to; i++) {
      var x = map[i] || {}, red = function (p) { return p && (p.nl || p.at === '不在案場' || /沒有定位/.test(p.at || '')); };
      var fx = function (k) { var f = (x.fix || []).filter(function (s) { return s.indexOf(k) === 0 && s.indexOf('待核准') < 0; }).map(function (s) { return s.slice(k.length).trim().slice(0, 5); }); return f.length ? { time: k === '補上班' ? f.sort()[0] : f.sort()[f.length - 1] } : null; };
      x = Object.assign({}, x); if (!x.in) x.in = fx('補上班'); if (!x.out) x.out = fx('補下班'); /* 已核准的補卡也填進考勤表 */
      var cells = [[x.in && x.in.time, red(x.in)], [x.out && x.out.time, red(x.out)], [null], [null], [null], [null]];
      var sub = '';
      if (x.in && x.out) { var a = +x.in.time.slice(0, 2) * 60 + +x.in.time.slice(3, 5), b = +x.out.time.slice(0, 2) * 60 + +x.out.time.slice(3, 5); var dd = b - a; if (dd < 0) dd += 1440; sub = (Math.round(dd / 6) / 10).toString(); }
      if (x.leave && !x.in) cells[2] = ['假', false];
      out.push({ day: i <= dim ? i : '', cells: cells, sub: sub, today: i === today, x: x, valid: i <= dim });
    }
    return out;
  }
  function miniRows() {
    $('miniRows').innerHTML = rowsData(1, 15).map(function (r) {
      return '<span class="mrow" style="background:' + (r.today ? '#FFF3B8' : 'transparent') + '"><span style="color:#1F7FB8">' + r.day + '</span>' +
        r.cells.map(function (c) { return '<span class="dot" style="color:' + (c[1] ? '#D7322B' : '#23262B') + '">' + (c[0] || '') + '</span>'; }).join('') + '</span>';
    }).join('');
    var t = tw(now()); $('cMonth').textContent = t.getUTCFullYear() + ' 年　' + (t.getUTCMonth() + 1) + ' 月份';
  }
  function loadAtt() {
    if (!me) { miniRows(); return Promise.resolve(); }
    var t = tw(now()); var m = t.getUTCFullYear() + '-' + pad(t.getUTCMonth() + 1);
    return api('/api/my-attendance?month=' + m).then(function (d) { if (!d.error) att = d; miniRows(); autoMode(); });
  }
  function todayRec() { var d = twDate(now()); return ((att && att.days) || []).filter(function (x) { return x.date === d; })[0] || {}; }
  // the kind punched last today; the card stays out until the other button is pressed
  function lockKind() { var v = ls('ck_lastKind') || '', d = twDate(now()); if (v.slice(0, 10) === d) return v.slice(11) || null; var r = todayRec(); return r.out ? 'out' : r.in ? 'in' : null; }
  function locked() { var L = lockKind(); return !!L && (picked || 'in') === L; }
  function autoMode() { if (mode) return; setMode(lockKind() || 'in', true); }
  function setMode(k, auto) { if (!auto) mode = k; [].forEach.call(document.querySelectorAll('.mode'), function (b) { b.classList.toggle('on', b.getAttribute('data-k') === k); }); picked = k; }
  [].forEach.call(document.querySelectorAll('.mode'), function (b) { b.onclick = function () { setMode(b.getAttribute('data-k')); }; });

  // ---- sound ----
  var AC = null;
  function ac() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {} return AC; }
  function beep() { var a = ac(); if (!a) return; var t0 = a.currentTime; [0, .15].forEach(function (o) { var os = a.createOscillator(), g = a.createGain(); os.type = 'square'; os.frequency.value = 2100; g.gain.setValueAtTime(.06, t0 + o); g.gain.setValueAtTime(0, t0 + o + .08); os.connect(g); g.connect(a.destination); os.start(t0 + o); os.stop(t0 + o + .09); }); }
  function clunk() { var a = ac(); if (!a) return; var len = Math.floor(a.sampleRate * .07), buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); var s = a.createBufferSource(), g = a.createGain(); g.gain.value = .5; s.buffer = buf; s.connect(g); g.connect(a.destination); s.start(); try { navigator.vibrate && navigator.vibrate([25, 50, 40]); } catch (e) {} }
  function buzz() { var a = ac(); if (!a) return; var os = a.createOscillator(), g = a.createGain(); os.type = 'sawtooth'; os.frequency.value = 180; g.gain.value = .05; os.connect(g); g.connect(a.destination); os.start(); os.stop(a.currentTime + .35); }

  var toastT = null;
  function toast(msg, ms) { var t = $('toast'); t.textContent = msg; t.style.display = 'block'; t.classList.remove('fade'); void t.offsetWidth; t.classList.add('fade'); clearTimeout(toastT); toastT = setTimeout(function () { t.style.display = 'none'; }, ms || 3600); }

  // ---- card: drag to punch, tap to open ----
  var card = $('card'), sy = null, dragY = 0, moved = false, busy = false;
  function setCard(y, anim) { dragY = y; card.style.transition = anim ? 'transform .35s cubic-bezier(.3,.7,.2,1)' : 'none'; card.style.transform = 'translateY(' + y + 'px)'; }
  var holdT = null, held = false;
  card.addEventListener('pointerdown', function (e) { if (busy) return; ac(); sy = e.clientY; moved = false; held = false; clearTimeout(holdT); holdT = setTimeout(function () { if (sy != null && !moved) { held = true; sy = null; if (tapT) { clearTimeout(tapT); tapT = null; } setCard(0, true); openCard(); } }, 700); try { card.setPointerCapture(e.pointerId); } catch (x) {} });
  card.addEventListener('pointermove', function (e) { if (sy == null) return; var dy = Math.max(0, Math.min(locked() ? 16 : 300, (e.clientY - sy) / (S * .6072 * zoom))); if (dy > 6) moved = true; if (moved) setCard(dy, false); });
  var tapT = null;
  function up() { clearTimeout(holdT); if (held) { held = false; sy = null; return; } if (sy == null) return; sy = null;
    if (!moved) { if (tapT) { clearTimeout(tapT); tapT = null; setCard(0, true); openCard(); } else tapT = setTimeout(function () { tapT = null; punch(); }, 320); return; }
    if (dragY > 110 || (locked() && dragY >= 14)) punch(); else setCard(0, true); }
  card.addEventListener('pointerup', up); card.addEventListener('pointercancel', function () { clearTimeout(holdT); sy = null; setCard(0, true); });

  function punch() {
    if (!me) { setCard(0, true); return openReg(); }
    if (locked()) { setCard(0, true); var dn = $('done'); dn.classList.remove('on'); void dn.offsetWidth; dn.classList.add('on'); clearTimeout(dn._t); dn._t = setTimeout(function () { dn.classList.remove('on'); }, 850); openCard(); return; } /* 已打卡：點卡片直接打開攷勤表，攷勤表點任一處回來 */
    var lp = +(ls('ck_lastPunch') || 0), left = lp + 300000 - now();
    if (lp && left > 0) { setCard(0, true); buzz(); var lm = Math.floor(left / 60000), lsec = Math.ceil((left % 60000) / 1000); if (lsec === 60) { lm++; lsec = 0; }
      return toast('剛剛打過卡了，' + (lm ? lm + ' 分' : '') + (lsec ? ' ' + lsec + ' 秒' : '') + '後才能再打', 4200); }
    busy = true; setCard(298, true); beep();
    var kind = picked || 'in', label = kind === 'in' ? '上班' : '下班';
    getPos().then(function (p) { p.kind = kind; return api('/api/ping', { method: 'POST', body: JSON.stringify(p) }); }).then(function (d) {
      busy = false; setCard(0, true);
      if (typeof d.now === 'number') skew = d.now - Date.now();
      if (d._status === 401) { ls('ck_dev', ''); me = null; boot(); buzz(); return toast('這張卡還沒有主人，請先寫上名字'); }
      if (d.lateOut) { buzz(); return toast((d.error || '下班卡請改用補卡') + '（右下角「補卡」）', 6000); }
      if (!d.ok) { buzz(); return toast(d.error || '沒有印上去，請再滑一次', 5000); }
      clunk(); ls('ck_lastPunch', String(d.now || now())); ls('ck_lastKind', twDate(d.now || now()) + ':' + kind);
      var t = tw(d.now || now());
      toast('已印在 ' + (t.getUTCMonth() + 1) + '/' + t.getUTCDate() + '「' + label + '」' + pad(t.getUTCHours()) + ':' + pad(t.getUTCMinutes()) + (d.located === false ? '　（沒有定位，請打開定位）' : ''), 4200);
      mode = null; loadAtt().then(function () { setTimeout(openCard, 380); }, function () { setTimeout(openCard, 380); });
    }).catch(function () { busy = false; setCard(0, true); buzz(); toast('網路不穩，沒有印上去，請再滑一次', 5000); });
  }

  // ---- zoom ----
  function setZoom(z) { zoom = z; $('world').style.transform = 'scale(' + z + ')'; $('zin').style.display = z > 1 ? 'none' : ''; $('zout').style.display = 'none'; $('who').style.display = z > 1 ? 'none' : ''; hints(); }
  $('zin').onclick = function () { setZoom(1.67); };
  $('zout').onclick = function () { setZoom(1); };
  // opens zoomed in; tapping the clock body (not the 上班／下班 buttons) zooms out to the whole desk, tapping the clock again zooms back in
  $('clockBody').addEventListener('click', function (e) { if (zoom > 1 && !(e.target.closest && e.target.closest('.mode'))) setZoom(1); });
  function hints() {
    if (!me) { $('h1').textContent = '這張卡還沒有名字'; $('h2').textContent = '點一下卡片，寫上你的名字'; return; }
    $('h1').textContent = zoom > 1 ? '把卡片往下滑進打卡鐘' : '點打卡鐘，靠近一點';
    $('h2').textContent = zoom > 1 ? '點一下卡片，看這個月的攷勤表' : '也可以直接往下滑卡片打卡';
  }

  // ---- big card ----
  var rot = 0, fdrag = 0, fx = null, fmoved = false, sel = null, flipEl = $('flip');
  var HDR = '<span style="grid-row:span 2;align-self:center">日期</span><span style="grid-column:span 2;border-left:1px solid;padding-top:3px">上　午</span><span style="grid-column:span 2;border-left:1px solid;padding-top:3px">下　午</span><span style="grid-column:span 2;border-left:1px solid;padding-top:3px">加　班</span><span style="grid-row:span 2;align-self:center;border-left:1px solid">小計</span><span style="border-left:1px solid;padding:2px 0 3px">上班</span><span>下班</span><span style="border-left:1px solid;padding:2px 0 3px">上班</span><span>下班</span><span style="border-left:1px solid;padding:2px 0 3px">上班</span><span>下班</span>';
  [].forEach.call(document.querySelectorAll('.hdr'), function (h) { h.innerHTML = HDR; });
  function drawBig() {
    var t = tw(now()), today = t.getUTCDate();
    var row = function (r, h, line, acc) {
      return '<button class="brow" data-d="' + (r.valid ? r.day : '') + '" style="height:' + h + 'px;border-bottom:1px solid ' + line + ';background:' + (r.today ? '#FFF3B8' : r.day === sel ? acc : 'transparent') + '"><span>' + r.day + '</span>' +
        r.cells.map(function (c) { return '<span class="t" style="color:' + (c[1] ? '#D7322B' : '#23262B') + '">' + (c[0] || '') + '</span>'; }).join('') + '<span class="t">' + r.sub + (r.today ? '<span class="clr' + (clrArm > Date.now() ? ' arm' : '') + '" role="button" aria-label="清除今天的打卡紀錄">' + (clrArm > Date.now() ? '確定？' : '清除') + '</span>' : '') + '</span></button>';
    };
    $('rowsF').innerHTML = rowsData(1, 15).map(function (r) { return row(r, 27, '#CBE5F3', '#E6F3FB'); }).join('');
    $('rowsB').innerHTML = rowsData(16, 31).map(function (r) { return row(r, 25, '#F8DDD2', '#FDEBE3'); }).join('');
    [].forEach.call(document.querySelectorAll('.brow'), function (b) { b.onclick = function () { var d = +b.getAttribute('data-d'); if (d) { sel = d; drawBig(); } }; });
    [].forEach.call(document.querySelectorAll('.brow .clr'), function (c) { c.onclick = function (e) { e.stopPropagation(); clearToday(); }; });
    var s = (att && att.summary) || {};
    $('sum').innerHTML = [['出勤天數', s.punchDays != null ? s.punchDays : '—'], ['請假天數', s.leaveDays || '—'], ['遲到早退次數', '—'], ['曠職時數', '—'], ['平常加班時數', '—'], ['特殊加班時數', '—']].map(function (x) {
      return '<div style="display:flex;justify-content:space-between;padding:6px 12px;border-top:1px solid #F6CDBE"><span>' + x[0] + '</span><span class="dot" style="color:#23262B">' + x[1] + '</span></div>'; }).join('');
    $('bName').textContent = me ? me.name : ''; $('bNo').textContent = me ? (me.empNo || '') : '';
    $('bMonth').textContent = t.getUTCFullYear() + ' 年　　' + (t.getUTCMonth() + 1) + ' 月份';
    var day = sel || today, x = (rowsData(day, day)[0] || {}).x || {};
    var lines = [(t.getUTCMonth() + 1) + '/' + day];
    lines.push('上班 ' + (x.in ? x.in.time + '　' + x.in.at : '—') + '　下班 ' + (x.out ? x.out.time + '　' + x.out.at : '—'));
    if (x.leave) lines.push('請假：' + x.leave);
    if (x.fix && x.fix.length) lines.push('補卡：' + x.fix.join('、'));
    $('detail').textContent = lines.join('\\n');
  }
  // 清除 on today's row: tap once to arm, tap again within 3 s to delete today's 上班／下班 punches
  var clrArm = 0, clrT = null;
  function clearToday() {
    if (clrArm <= Date.now()) { clrArm = Date.now() + 3000; drawBig(); clearTimeout(clrT); clrT = setTimeout(function () { clrArm = 0; if ($('big').style.display !== 'none') drawBig(); }, 3050); return; }
    clrArm = 0; clearTimeout(clrT);
    api('/api/clear-today', { method: 'POST', body: '{}' }).then(function (d) {
      if (!d.ok) { buzz(); drawBig(); return toast(d.error || '沒有清除成功，請再試一次', 5000); }
      ls('ck_lastPunch', ''); ls('ck_lastKind', twDate(now()) + ':'); mode = null;
      toast(d.cleared ? '今天的打卡紀錄已清除' : '今天沒有打卡紀錄', 3600);
      loadAtt().then(drawBig, drawBig);
    }).catch(function () { buzz(); drawBig(); toast('網路不穩，沒有清除，請再試一次', 5000); });
  }
  function setFlip(anim) { flipEl.style.transition = anim ? 'transform .6s cubic-bezier(.3,.7,.2,1)' : 'none'; var a = rot + fdrag; flipEl.style.transform = 'rotateY(' + a + 'deg)'; var sh = Math.abs(Math.sin(a * Math.PI / 180)).toFixed(2); [].forEach.call(document.querySelectorAll('.shade'), function (e) { e.style.opacity = sh; }); }
  function openCard() {
    if (!me) return openReg();
    var day = tw(now()).getUTCDate(); sel = day; rot = day > 15 ? 180 : 0; fdrag = 0; setFlip(false);
    bigArmed = false; bz = 1; bzx = 0; bzy = 0; applyBz(); showSwipe(); $('top').style.visibility = 'hidden';
    drawBig(); var b = $('big'); b.style.display = 'flex'; b.firstElementChild.classList.remove('pop'); void b.offsetWidth; b.firstElementChild.classList.add('pop');
  }
  $('bClose').onclick = function () { $('big').style.display = 'none'; $('top').style.visibility = ''; };
  var piT = null;
  function restartCyc() { ['swipeHint', 'pinchHint', 'bHand', 'bBackT', 'bBack'].forEach(function (id) { var e = $(id); e.style.animation = 'none'; void e.offsetWidth; e.style.animation = ''; }); }
  function showPinch() {  }
  function hidePinch() {}
  function showSwipe() { showPinch();  restartCyc(); }
  function showSwipeOnly() {  showPinch(); restartCyc(); }
  function hideSwipe() {}
  $('bBack').onclick = $('bBackT').onclick = function () { $('big').style.display = 'none'; $('top').style.visibility = ''; setZoom(1.67); };
  // zoom the punch card with buttons (never below 100%), drag to look around when zoomed
  var bz = 1, bzx = 0, bzy = 0, bpan = null, bbox = $('bigBox');
  function applyBz() {
    var mx = Math.max(0, 336 * (bz - 1) / 2), my = Math.max(0, 622 * (bz - 1) / 2);
    bzx = Math.max(-mx, Math.min(mx, bzx)); bzy = Math.max(-my, Math.min(my, bzy));
    bbox.style.transition = 'transform .25s ease-out';
    bbox.style.transform = bz !== 1 ? 'translate(' + bzx + 'px,' + bzy + 'px) scale(' + bz + ')' : '';
    // pinching smaller than 100% lets the desk show through behind the card
    var bg = bz < 1 ? Math.max(0, (bz - BZ_OUT) / (1 - BZ_OUT)) : 1;
    $('big').style.background = 'rgba(22,22,24,' + (.82 * bg).toFixed(3) + ')';
    [].forEach.call($('big').querySelectorAll(':scope > :not(#bigBox)'), function (el) { el.style.opacity = bz < 1 ? bg.toFixed(3) : ''; });
    var zin = bz !== 1;
    $('bBack').style.display = $('bBackT').style.display = $('bHand').style.display = zin ? 'none' : '';
    if (zin && !bbox._zin) { $('swipeHint').style.display = 'none'; $('pinchHint').style.display = 'none'; }
    if (!zin && bbox._zin) showSwipeOnly();
    bbox._zin = zin;
  }
  var BZ_OUT = 1 / 1.3; // pinched in more than 130% → back to the desk
  var bpts = {}, bpin = null;
  function bmid() { var k = Object.keys(bpts), a = bpts[k[0]], b = bpts[k[1]]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }
  function bdist() { var k = Object.keys(bpts); if (k.length < 2) return 0; var a = bpts[k[0]], b = bpts[k[1]]; return Math.hypot(a.x - b.x, a.y - b.y); }
  bbox.addEventListener('pointerdown', function (e) {
    if (!Object.keys(bpts).length) bbox._moved = false; /* 新的一次觸碰：放大後點一下也能回桌面 */
    bpts[e.pointerId] = { x: e.clientX, y: e.clientY };
    if (Object.keys(bpts).length === 2) { var m0 = bmid(); bpin = { d: bdist() || 1, z: bz, mx: m0.x, my: m0.y, zx: bzx, zy: bzy }; bpan = null; fx = null; fdrag = 0; setFlip(true); hidePinch(); return; }
    if (bz <= 1) return; bpan = { x: e.clientX, y: e.clientY, zx: bzx, zy: bzy, m: false };
  }, true);
  bbox.addEventListener('pointermove', function (e) {
    if (!bpts[e.pointerId]) return; bpts[e.pointerId] = { x: e.clientX, y: e.clientY };
    if (bpin && Object.keys(bpts).length >= 2) { bz = Math.max(.4, Math.min(1.5, bpin.z * bdist() / bpin.d)); var m1 = bmid(); bzx = bpin.zx + (m1.x - bpin.mx) / S; bzy = bpin.zy + (m1.y - bpin.my) / S; if (bz <= 1) { bzx = 0; bzy = 0; } applyBz(); bbox.style.transition = 'none'; bbox._moved = true; e.stopPropagation(); }
  }, true);
  function bpEnd(e) { delete bpts[e.pointerId]; if (Object.keys(bpts).length < 2) bpin = null;
    if (Object.keys(bpts).length) return;
    /* 縮小放開後不關閉，回到 100% 卡片；要回桌面點一下即可 */
    if (bz < 1.05) { bz = 1; bzx = 0; bzy = 0; applyBz(); } }
  bbox.addEventListener('pointerup', bpEnd, true); bbox.addEventListener('pointercancel', bpEnd, true);
  bbox.addEventListener('pointermove', function (e) { if (!bpan || bpin) return; var dx = (e.clientX - bpan.x) / S, dy = (e.clientY - bpan.y) / S; if (Math.abs(dx) + Math.abs(dy) > 6) bpan.m = true; bzx = bpan.zx + dx; bzy = bpan.zy + dy; applyBz(); bbox.style.transition = 'none'; }, true);
  bbox.addEventListener('pointerup', function () { if (bpan && bpan.m) bbox._moved = true; bpan = null; }, true);
  bbox.addEventListener('pointercancel', function () { bpan = null; }, true);
  bbox.addEventListener('click', function (e) { if (bbox._moved) { bbox._moved = false; e.stopPropagation(); e.preventDefault(); } }, true);
  $('bFlip').onclick = function () { hideSwipe(); rot += 180; fdrag = 0; setFlip(true); };
  // one tap anywhere on the punch-card screen goes back to the desk (翻面 still flips; drags, flips and pinches don't count)
  var bigArmed = false;
  $('big').addEventListener('pointerdown', function () { bigArmed = true; }, true);
  $('big').addEventListener('click', function (e) { if (!bigArmed) return; bigArmed = false; if (e.target.closest && e.target.closest('#bFlip, .clr')) return;
    $('big').style.display = 'none'; $('top').style.visibility = ''; bz = 1; bzx = 0; bzy = 0; applyBz(); setZoom(1.67); });
  // flip only when the drag starts near the card's left/right edge; from the middle, the drag carries the card back to the desk
  var fmode = null, fy = null;
  flipEl.addEventListener('pointerdown', function (e) { if (bz > 1 || bpin) return; var r = flipEl.getBoundingClientRect(), rx = (e.clientX - r.left) / r.width, ry = (e.clientY - r.top) / r.height;
    fmode = (rx < .16 || rx > .84 || ((rx < .32 || rx > .68) && (ry < .12 || ry > .88))) ? 'flip' : 'drag'; fx = e.clientX; fy = e.clientY; fmoved = false; flipEl._pid = e.pointerId; });
  flipEl.addEventListener('pointermove', function (e) { if (fx == null || bpin) return; var dx = (e.clientX - fx) / S, dy = (e.clientY - fy) / S;
    if (!fmoved && Math.hypot(dx, dy) > 8) { fmoved = true; try { flipEl.setPointerCapture(flipEl._pid); } catch (x) {} }
    if (!fmoved) return;
    if (fmode === 'flip') { fdrag = Math.max(-180, Math.min(180, dx * .75)); setFlip(false); return; }
    ['bBackT', 'bHand', 'bBack'].forEach(function (id) { $(id).style.visibility = 'hidden'; });
    var d = Math.hypot(dx, dy), k = Math.min(1, d / 220);
    bbox.style.transition = 'none'; bbox.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + (1 - .25 * k).toFixed(3) + ')';
    $('big').style.background = 'rgba(22,22,24,' + (.82 * (1 - k)).toFixed(3) + ')';
    [].forEach.call($('big').querySelectorAll(':scope > :not(#bigBox)'), function (el) { el.style.opacity = (1 - k).toFixed(3); }); });
  function fup(e) { if (fx == null) return; var dx = e && e.clientX != null ? (e.clientX - fx) / S : 0, dy = e && e.clientY != null ? (e.clientY - fy) / S : 0; fx = null; if (!fmoved) return; bbox._moved = true;
    if (fmode === 'drag') { ['bBackT', 'bHand', 'bBack'].forEach(function (id) { $(id).style.visibility = ''; });
      if (Math.hypot(dx, dy) > 110) { bbox.style.transition = 'transform .25s ease-in'; bbox.style.transform = 'translate(' + (dx * 2.2) + 'px,' + (dy * 2.2) + 'px) scale(.3)';
        setTimeout(function () { $('big').style.display = 'none'; $('top').style.visibility = ''; bz = 1; bzx = 0; bzy = 0; applyBz(); setZoom(1.67); }, 250); }
      else { bz = 1; bzx = 0; bzy = 0; applyBz(); }
      return; }
    hideSwipe(); var turn = Math.abs(fdrag) > 60 ? (fdrag > 0 ? 180 : -180) : 0; fdrag = 0; rot += turn; setFlip(true); }
  flipEl.addEventListener('pointerup', fup); flipEl.addEventListener('pointercancel', fup);

  // ---- copier: print my punch card ----
  function psRows(from, to, line, head, h) {
    var c = function (v, color, extra) { return '<td style="border:1px solid ' + line + ';text-align:center;padding:0;color:' + color + ';' + (extra || '') + '">' + (v == null ? '' : v) + '</td>'; };
    return '<tr style="height:5mm">' + c('日期', head, 'font-size:7pt') + '<td colspan="2" style="border:1px solid ' + line + ';text-align:center;font-size:7pt;color:' + head + '">上　午</td><td colspan="2" style="border:1px solid ' + line + ';text-align:center;font-size:7pt;color:' + head + '">下　午</td><td colspan="2" style="border:1px solid ' + line + ';text-align:center;font-size:7pt;color:' + head + '">加　班</td>' + c('小計', head, 'font-size:7pt') + '</tr>' +
      '<tr style="height:5mm">' + c('', head) + [1, 2, 3].map(function () { return c('上班', head, 'font-size:6pt') + c('下班', head, 'font-size:6pt'); }).join('') + c('', head) + '</tr>' +
      rowsData(from, to).map(function (r) {
        return '<tr style="height:' + h + 'mm">' + c(r.day, head, 'font-size:8pt') + r.cells.map(function (x) { return c(x[0] || '', x[1] ? '#D7322B' : '#23262B', 'font-size:7.5pt'); }).join('') + c(r.sub, '#23262B', 'font-size:7.5pt') + '</tr>';
      }).join('');
  }
  function printCard(onlyBuild) {
    if (!me) return openReg();
    var go = function () {
      var t = tw(now()), s = (att && att.summary) || {}, mon = t.getUTCFullYear() + ' 年　' + (t.getUTCMonth() + 1) + ' 月份';
      var cols = '<colgroup><col style="width:9mm">' + '<col style="width:10.5mm">'.repeat(6) + '<col style="width:13mm"></colgroup>';
      var tbl = function (line, body) { return '<table style="width:85mm;height:190mm;border-collapse:collapse;table-layout:fixed;border:1.5px solid ' + line + ';background:#fff;font-family:inherit">' + cols + body + '</table>'; };
      var full = function (inner, h, line, extra) { return '<tr style="height:' + h + 'mm"><td colspan="8" style="border:1px solid ' + line + ';padding:0 2mm;' + (extra || '') + '">' + inner + '</td></tr>'; };
      var front = tbl('#8CC6E6',
        full('', 4, '#8CC6E6', 'background:#2E9BD6') +
        full('<b style="color:#1F7FB8">NO.</b>　' + (me.empNo || '') + '　　<span style="color:#1F7FB8">姓名</span>　<b>' + me.name + '</b>', 7, '#8CC6E6', 'font-size:8pt') +
        full('攷勤表', 12, '#8CC6E6', 'text-align:center;font-size:20pt;font-weight:700;letter-spacing:6mm;color:#1F7FB8') +
        full(mon, 6, '#8CC6E6', 'text-align:right;font-size:8pt;color:#1F7FB8') +
        psRows(1, 15, '#8CC6E6', '#1F7FB8', 9.4) +
        full('<span style="color:#1F7FB8">長　　　覆核　　　管理　　　</span><b>HYS 特勤保全</b>', 10, '#8CC6E6', 'text-align:right;font-size:7.5pt'));
      var half = function (a2, v, line) { return '<td colspan="4" style="border:1px solid ' + line + ';padding:0 2mm;font-size:7.5pt;color:#D9542B">' + a2 + '　<b style="color:#23262B">' + (v == null ? '' : v) + '</b></td>'; };
      var back = tbl('#F0A98E',
        full('', 4, '#F0A98E', 'background:#EC6A3C') +
        '<tr style="height:7mm">' + half('出勤天數', s.punchDays, '#F0A98E') + half('請假天數', s.leaveDays || '', '#F0A98E') + '</tr>' +
        '<tr style="height:7mm">' + half('遲到早退次數', '', '#F0A98E') + half('曠職時數', '', '#F0A98E') + '</tr>' +
        '<tr style="height:7mm">' + half('平常加班時數', '', '#F0A98E') + half('特殊加班時數', '', '#F0A98E') + '</tr>' +
        psRows(16, 31, '#F0A98E', '#D9542B', 8.6) +
        full('<div style="color:#D9542B">備註</div><div style="color:#8A4A34;font-size:6.5pt">※ 打卡時會記錄所在位置，只用於出勤管理。<br>紅字＝不在案場或沒有定位。</div>', 17.4, '#F0A98E', 'vertical-align:top;font-size:7.5pt;padding-top:1mm'));
      $('ps').innerHTML = front + back; if (onlyBuild) return front + back;
      var oldTitle = document.title; document.title = '打卡紙-' + me.name + '-' + t.getUTCFullYear() + '-' + pad(t.getUTCMonth() + 1); var back2 = function () { document.title = oldTitle; window.removeEventListener('afterprint', back2); }; window.addEventListener('afterprint', back2); setTimeout(back2, 60000);
      clunk(); setTimeout(function () { try { window.print(); } catch (e) { toast('這支手機不能列印，請用電腦打開再按印表機', 5000); } }, 300);
    };
    if (onlyBuild) return go();
    if (att) go(); else loadAtt().then(go);
  }
  // ---- .docx (landscape A4) built in the browser ----
  var CRC = null;
  function crc32(u8) { if (!CRC) { CRC = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRC[n] = c >>> 0; } } var x = 0xFFFFFFFF; for (var i = 0; i < u8.length; i++) x = CRC[(x ^ u8[i]) & 255] ^ (x >>> 8); return (x ^ 0xFFFFFFFF) >>> 0; }
  function zipStore(files) {
    var enc = new TextEncoder(), parts = [], cent = [], off = 0;
    var le = function (v, n) { var a = []; for (var i = 0; i < n; i++) { a.push(v & 255); v = v >>> 8; } return a; };
    files.forEach(function (f) {
      var name = enc.encode(f[0]), data = enc.encode(f[1]), crc = crc32(data);
      var head = [80, 75, 3, 4].concat(le(20, 2), le(2048, 2), le(0, 2), le(0, 2), le(33, 2), le(crc, 4), le(data.length, 4), le(data.length, 4), le(name.length, 2), le(0, 2));
      parts.push(new Uint8Array(head), name, data);
      cent.push(new Uint8Array([80, 75, 1, 2].concat(le(20, 2), le(20, 2), le(2048, 2), le(0, 2), le(0, 2), le(33, 2), le(crc, 4), le(data.length, 4), le(data.length, 4), le(name.length, 2), le(0, 2), le(0, 2), le(0, 2), le(0, 2), le(0, 4), le(off, 4))), name);
      off += head.length + name.length + data.length;
    });
    var csize = cent.reduce(function (t, x) { return t + x.length; }, 0);
    var end = new Uint8Array([80, 75, 5, 6].concat(le(0, 2), le(0, 2), le(files.length, 2), le(files.length, 2), le(csize, 4), le(off, 4), le(0, 2)));
    return new Blob(parts.concat(cent, [end]), { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  }
  function xe(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function wr(text, o) { o = o || {}; return '<w:r><w:rPr><w:rFonts w:ascii="Microsoft JhengHei" w:hAnsi="Microsoft JhengHei" w:eastAsia="Microsoft JhengHei"/>' + (o.b ? '<w:b/>' : '') + '<w:color w:val="' + (o.c || '23262B') + '"/><w:sz w:val="' + (o.sz || 18) + '"/>' + (o.sp ? '<w:spacing w:val="' + o.sp + '"/>' : '') + '</w:rPr><w:t xml:space="preserve">' + xe(text) + '</w:t></w:r>'; }
  function wp(runs, jc) { return '<w:p><w:pPr><w:spacing w:before="0" w:after="0"/>' + (jc ? '<w:jc w:val="' + jc + '"/>' : '') + '</w:pPr>' + runs + '</w:p>'; }
  function wc(w, inner, o) { o = o || {}; return '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/>' + (o.span ? '<w:gridSpan w:val="' + o.span + '"/>' : '') + (o.vm ? '<w:vMerge' + (o.vm === 'r' ? ' w:val="restart"' : '') + '/>' : '') + (o.fill ? '<w:shd w:val="clear" w:color="auto" w:fill="' + o.fill + '"/>' : '') + (o.nb ? '<w:tcBorders><w:top w:val="nil"/><w:left w:val="nil"/><w:bottom w:val="nil"/><w:right w:val="nil"/><w:insideH w:val="nil"/><w:insideV w:val="nil"/></w:tcBorders>' : '') + '<w:tcMar><w:top w:w="0" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/></w:tcMar><w:vAlign w:val="' + (o.va || 'center') + '"/></w:tcPr>' + (inner || wp('')) + '</w:tc>'; }
  function wrow(h, cells) { return '<w:tr><w:trPr><w:trHeight w:val="' + h + '" w:hRule="exact"/></w:trPr>' + cells + '</w:tr>'; }
  function wtbl(cols, line, rows) { var bd = function (k) { return '<w:' + k + ' w:val="single" w:sz="' + (line ? 6 : 0) + '" w:color="' + (line || 'FFFFFF') + '"/>'; }; return '<w:tbl><w:tblPr><w:tblW w:w="' + cols.reduce(function (t, x) { return t + x; }, 0) + '" w:type="dxa"/><w:jc w:val="center"/><w:tblLayout w:type="fixed"/><w:tblBorders>' + (line ? bd('top') + bd('left') + bd('bottom') + bd('right') + bd('insideH') + bd('insideV') : '<w:top w:val="nil"/><w:left w:val="nil"/><w:bottom w:val="nil"/><w:right w:val="nil"/><w:insideH w:val="nil"/><w:insideV w:val="nil"/>') + '</w:tblBorders><w:tblCellMar><w:left w:w="60" w:type="dxa"/><w:right w:w="60" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>' + cols.map(function (c) { return '<w:gridCol w:w="' + c + '"/>'; }).join('') + '</w:tblGrid>' + rows + '</w:tbl>'; }
  function wordCard() {
    var t = tw(now()), s = (att && att.summary) || {}, mon = t.getUTCFullYear() + ' 年　' + (t.getUTCMonth() + 1) + ' 月份';
    var fn = '打卡紙-' + me.name + '-' + t.getUTCFullYear() + '-' + pad(t.getUTCMonth() + 1) + '.docx';
    var mm = function (v) { return Math.round(v * 56.693); };
    var C = [mm(9), mm(10.5), mm(10.5), mm(10.5), mm(10.5), mm(10.5), mm(10.5)];
    C.push(mm(85) - C.reduce(function (t2, x) { return t2 + x; }, 0));
    var W = mm(85);
    var all = function (inner, o) { return wc(W, inner, Object.assign({ span: 8 }, o || {})); };
    var head2 = function (head) {
      return wrow(mm(5), wc(C[0], wp(wr('日期', { c: head, sz: 14 }), 'center'), { vm: 'r' }) + ['上　午', '下　午', '加　班'].map(function (k) { return wc(C[1] * 2, wp(wr(k, { c: head, sz: 14 }), 'center'), { span: 2 }); }).join('') + wc(C[7], wp(wr('小計', { c: head, sz: 14 }), 'center'), { vm: 'r' })) +
        wrow(mm(5), wc(C[0], '', { vm: 'c' }) + [1, 2, 3].map(function () { return wc(C[1], wp(wr('上班', { c: head, sz: 12 }), 'center')) + wc(C[1], wp(wr('下班', { c: head, sz: 12 }), 'center')); }).join('') + wc(C[7], '', { vm: 'c' }));
    };
    var dayRows = function (from, to, head, h) {
      return rowsData(from, to).map(function (r) {
        return wrow(h, wc(C[0], wp(wr(r.day, { c: head, sz: 16 }), 'center')) +
          r.cells.map(function (c, i) { return wc(C[i + 1], wp(wr(c[0] || '', { c: c[1] ? 'D7322B' : '23262B', sz: 15 }), 'center')); }).join('') +
          wc(C[7], wp(wr(r.sub, { sz: 15 }), 'center')));
      }).join('');
    };
    var front = wtbl(C, '8CC6E6',
      wrow(mm(4), all('', { fill: '2E9BD6' })) +
      wrow(mm(7), all(wp(wr('NO.　', { c: '1F7FB8', b: true, sz: 16 }) + wr(me.empNo || '', { sz: 16 }) + wr('　　姓名　', { c: '1F7FB8', sz: 16 }) + wr(me.name, { b: true, sz: 16 })))) +
      wrow(mm(12), all(wp(wr('攷勤表', { c: '1F7FB8', b: true, sz: 40, sp: 160 }), 'center'))) +
      wrow(mm(6), all(wp(wr(mon, { c: '1F7FB8', sz: 16 }), 'right'))) +
      head2('1F7FB8') + dayRows(1, 15, '1F7FB8', mm(9.4)) +
      wrow(mm(10), all(wp(wr('長　　　覆核　　　管理　　　', { c: '1F7FB8', sz: 15 }) + wr('HYS 特勤保全', { b: true, sz: 15 }), 'right'))));
    var half = function (a, v) { return wc(C[0] + C[1] * 3, wp(wr(a + '　', { c: 'D9542B', sz: 15 }) + wr(v == null ? '' : v, { b: true, sz: 15 })), { span: 4 }); };
    var lastHalf = function (a, v) { return wc(W - C[0] - C[1] * 3, wp(wr(a + '　', { c: 'D9542B', sz: 15 }) + wr(v == null ? '' : v, { b: true, sz: 15 })), { span: 4 }); };
    var back = wtbl(C, 'F0A98E',
      wrow(mm(4), all('', { fill: 'EC6A3C' })) +
      wrow(mm(7), half('出勤天數', s.punchDays) + lastHalf('請假天數', s.leaveDays || '')) +
      wrow(mm(7), half('遲到早退次數', '') + lastHalf('曠職時數', '')) +
      wrow(mm(7), half('平常加班時數', '') + lastHalf('特殊加班時數', '')) +
      head2('D9542B') + dayRows(16, 31, 'D9542B', mm(8.6)) +
      wrow(mm(17.4), all(wp(wr('備註', { c: 'D9542B', sz: 15 })) + wp(wr('※ 打卡時會記錄所在位置，只用於出勤管理。', { c: '8A4A34', sz: 13 })) + wp(wr('紅字＝不在案場或沒有定位。', { c: '8A4A34', sz: 13 })), { va: 'top' })));
    var tiny = '<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/></w:pPr></w:p>';
    var page = wtbl([W, mm(20), W], null, '<w:tr>' + wc(W, front + tiny, { va: 'top', nb: true }) + wc(mm(20), tiny, { nb: true }) + wc(W, back + tiny, { va: 'top', nb: true }) + '</w:tr>');
    var doc = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + page +
      tiny + '<w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:top="' + mm(7) + '" w:right="' + mm(10) + '" w:bottom="' + mm(3) + '" w:left="' + mm(10) + '" w:header="0" w:footer="0" w:gutter="0"/></w:sectPr></w:body></w:document>';
    var blob = zipStore([
      ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'],
      ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
      ['word/document.xml', doc]
    ]);
    try {
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fn; document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
      clunk(); toast('已下載：' + fn, 4000);
    } catch (e) { toast('這支手機不能下載，請用電腦打開再按印表機', 5000); }
  }
  function dlCard() { if (!me) return openReg(); if (att) wordCard(); else loadAtt().then(wordCard); }
  function openPrt() {
    if (!me) return openReg();
    var show = function () {
      var html = printCard(true) || '';
      $('prtPrev').innerHTML = '<div style="width:297mm;height:210mm;box-sizing:border-box;padding-top:7mm;display:flex;gap:20mm;justify-content:center;align-items:flex-start;background:#fff;color:#23262B">' + html + '</div>';
      $('prtPrev').style.transform = 'scale(' + (330 / 1123) + ')';
      $('prtMsg').textContent = ''; $('prtOv').style.display = 'flex';
    };
    if (att) show(); else loadAtt().then(show);
  }
  function prtDownload() { dlCard(); $('prtMsg').textContent = '已下載打卡紙（橫式 A4，正反兩面）'; }
  $('copier').onclick = openPrt;
  $('prtGo').onclick = prtDownload;
  $('prtDl').onclick = prtDownload;
  $('prtX').onclick = function () { $('prtOv').style.display = 'none'; };

  // ---- new card ----
  function openReg() { $('rMsg').textContent = ''; $('reg').style.display = 'flex'; }
  $('rX').onclick = function () { $('reg').style.display = 'none'; };
  $('rGo').onclick = function () {
    var name = $('rName').value.replace(/\\s+/g, ''), place = $('rPlace').value.trim();
    if (name.length < 2) return ($('rMsg').textContent = '請寫上你的完整姓名');
    if (place.length < 2) return ($('rMsg').textContent = '請寫上你的案場或部門');
    $('rGo').disabled = true; $('rMsg').style.color = '#1F7FB8'; $('rMsg').textContent = '寫上去中…';
    getPos().then(function () { return api('/api/card-register', { method: 'POST', body: JSON.stringify({ name: name, place: place, consent: true }) }); }).then(function (d) {
      $('rGo').disabled = false; $('rMsg').style.color = '#B42318';
      if (!d.ok) return ($('rMsg').textContent = d.error || '沒有寫上去，請再試一次');
      ls('ck_dev', d.token); ls('ck_consent', '1'); $('reg').style.display = 'none'; boot();
    }).catch(function () { $('rGo').disabled = false; $('rMsg').style.color = '#B42318'; $('rMsg').textContent = '網路不穩，請再按一次'; });
  };
  var OLD = location.pathname === '/' ? '/classic' : '/?view=main';
  function goProfile() { location.href = OLD; }
  function openPay() {
    if (!me) return openReg();
    api('/api/id-status').then(function (d) { if (d.verified) location.href = '/pay'; else { $('eMsg').textContent = ''; $('eId').value = ''; $('env').style.display = 'flex'; } });
  }
  $('eX').onclick = function () { $('env').style.display = 'none'; };
  $('eGo').onclick = function () {
    var id = $('eId').value.toUpperCase().replace(/[\\s-]+/g, '');
    if (!/^[A-Z][0-9A-D]\\d{8}$/.test(id)) return ($('eMsg').textContent = '請寫完整身分證字號（例：A123456789）');
    $('eGo').disabled = true; $('eMsg').textContent = '';
    api('/api/verify-id', { method: 'POST', body: JSON.stringify({ idNo: id }) }).then(function (d) {
      $('eGo').disabled = false;
      if (!d.ok) return ($('eMsg').textContent = d.error || '對不上，請再確認一次');
      location.href = '/pay';
    }).catch(function () { $('eGo').disabled = false; $('eMsg').textContent = '網路不穩，請再按一次'; });
  };

  // ---- brick phone ----
  var st = 'menu', al = null, kind = null, dig = '', ndays = 1, presult = '', ppos = null, ptypes = null, tt = '', otWhy = '', otPlace = '';
  function otDate() { return dig.length === 4 && dateOf() ? dateOf() : new Date(Date.UTC(tnow().getUTCFullYear(), tnow().getUTCMonth(), tnow().getUTCDate())); }
  var SAY = { ask: '說說你現在在哪…', vm: '案場／姓名／職位／什麼事', ot0: '為什麼加班…', otp: '在哪裡加班…', apno: '退回原因（可不寫）' };
  var apv = null, api_i = 0, apBack = false;
  function apItem() { return apv && apv.items[api_i]; }
  function apMd(d) { return d ? (+d.slice(5, 7)) + '/' + (+d.slice(8, 10)) : ''; }
  function apWhat(x) { if (x.kind === 'leave') return (x.type || '請假') + ' ' + apMd(x.date) + (x.dateTo && x.dateTo !== x.date ? '～' + apMd(x.dateTo) : '') + (x.time ? '\\n' + x.time + '～' + x.timeTo : ' 全天'); if (x.kind === 'ot') return '加班 ' + apMd(x.date) + '\\n' + x.time + '～' + x.timeTo; if (x.kind === 'punch') return '補卡 ' + apMd(x.date) + '\\n' + (x.io === 'out' ? '下班 ' : '上班 ') + x.time; return (x.kindName || '') + ' ' + apMd(x.date) + '\\n' + x.time + (x.timeTo ? '～' + x.timeTo : '') + (x.type ? ' ' + x.type : ''); }
  function apLoad() { return api('/api/hys-approvals').then(function (d) { apv = d && d.sup ? d : null; if (apv && api_i >= apv.items.length) api_i = 0; if (st === 'menu' || st === 'apl') drawLcd(); }).catch(function () {}); }
  var SUB = { 1: ['生病（病假）', /病假/, '病假'], 2: ['請假（事假）', /事假/, '事假'], 3: ['家裡有事', /事假/, '事假'] };
  function tnow() { return new Date(now() + 8 * 3600e3); }
  function dateOf() { if (dig.length < 4) return null; var m = +dig.slice(0, 2), d = +dig.slice(2, 4), t = tnow(), y = t.getUTCFullYear(); if (m < 1 || m > 12 || d < 1 || d > 31) return null; if (m < t.getUTCMonth()) y++; var x = new Date(Date.UTC(y, m - 1, d)); if (x.getUTCMonth() !== m - 1) return null; return x; }
  function ymd(x) { return x.toISOString().slice(0, 10); }
  function md(x) { return (x.getUTCMonth() + 1) + '/' + x.getUTCDate(); }
  function label() { return kind === 'al' ? '特休' : SUB[kind][0]; }
  function lcd() {
    var mm = (dig + '____').slice(0, 4);
    switch (st) {
      case 'menu': return '1. 報備老闆\\n2. 請特休\\n3. 生病、請假\\n4. 薪水\\n5. 補卡\\n6. 加班' + (apv ? '\\n7. 審核' + (apv.items.length ? '（' + apv.items.length + ' 件）' : '（沒有）') : '');
      case 'apl': var x = apItem(); if (!x) return '> 審核\\n目前沒有要批准的\\n\\n按 * 回上頁'; return '審核 ' + (api_i + 1) + '/' + apv.items.length + '　' + x.name + '\\n' + apWhat(x) + '\\n' + (x.loc ? x.loc + '\\n' : '') + (x.reason ? x.reason.slice(0, 10) : '（沒寫原因）') + '\\n1 核准 3 退回 # 下件';
      case 'apok': var y = apItem(); return '核准？\\n' + y.name + '\\n' + apWhat(y) + '\\n按「通話」確定\\n# 取消';
      case 'apno': var z = apItem(); return '退回？\\n' + z.name + '\\n' + apWhat(z) + '\\n按「通話」確定\\n# 取消';
      case 'vm': return '嘟——　嘟——\\n目前無人接聽\\n請在嗶聲後留言：\\n案場／姓名／職位\\n什麼事';
      case 'ot0': return '老闆：辛苦了。\\n為什麼加班？';
      case 'otd': var t = tnow(); return '老闆：哪一天？\\n' + (dig ? (dig + '____').slice(0, 2) + '月' + (dig + '____').slice(2, 4) + '日' : '今天 ' + (t.getUTCMonth() + 1) + '/' + t.getUTCDate()) + '\\n\\n數字鍵改日期\\n按「通話」下一步';
      case 'ott': var q = (tt + '________').slice(0, 8); return '老闆：幾點到幾點？\\n' + q.slice(0, 2) + ':' + q.slice(2, 4) + ' ～ ' + q.slice(4, 6) + ':' + q.slice(6, 8) + '\\n\\n用數字鍵輸入\\n# 刪一格';
      case 'otp': return '老闆：在哪裡？\\n（案場或地點）';
      case 'otok': return '> 加班\\n' + md(otDate()) + '　' + tt.slice(0, 2) + ':' + tt.slice(2, 4) + '～' + tt.slice(4, 6) + ':' + tt.slice(6, 8) + '\\n' + otPlace + '\\n' + otWhy.slice(0, 10) + '\\n按「通話」送出';
      case 'r5': return '> 報備老闆\\n在外面勤務\\n打給老闆報備位置\\n\\n按「通話」撥出';
      case 'ring': return '撥號中…\\n嘟——　嘟——';
      case 'ask': return '報備失敗\\n沒對應案場\\n\\n老闆：\\n你現在在哪裡上班？';
      case 'al': return '> 請特休\\n' + (al == null ? '查詢中…' : al) + '\\n\\n按「通話」寫日期\\n按 * 回上頁';
      case 'sub': return '> 生病、請假\\n1 生病（病假）\\n2 請假（事假）\\n3 家裡有事\\n按 * 回上頁';
      case 'date': return '> ' + label() + '\\n從哪天？\\n' + mm.slice(0, 2) + '月' + mm.slice(2) + '日\\n用數字鍵輸入\\n# 刪一格　* 回上頁';
      case 'days': return '> ' + label() + '\\n' + md(dateOf()) + ' 起\\n放幾天？ ' + ndays + ' 天\\n按 1～9 改天數\\n按「通話」下一步';
      case 'ok?': var a = dateOf(), b = new Date(a.getTime() + (ndays - 1) * 864e5); return '> ' + label() + '\\n' + md(a) + (ndays > 1 ? '～' + md(b) : '') + '\\n共 ' + ndays + ' 天\\n\\n按「通話」送出';
      case 'busy': return '撥號中…';
      default: return presult;
    }
  }
  function drawLcd() { var big = (st === 'menu' && apv) || st === 'apl' || st === 'apok' || st === 'apno'; $('lcd').style.fontSize = big ? '13px' : ''; $('lcd').style.lineHeight = big ? '18px' : ''; $('lcd').textContent = lcd(); var s = SAY[st]; $('pSay').style.display = s ? '' : 'none'; if (s) $('pSay').placeholder = s; }
  function say(next) { var v = $('pSay').value.trim(); if (v.length < 2) { $('pSay').focus(); return null; } $('pSay').value = ''; return v; }
  function ring() { var a = ac(); if (!a) return; [0, 1.2].forEach(function (o) { [440, 480].forEach(function (f) { var os = a.createOscillator(), g = a.createGain(); os.frequency.value = f; g.gain.setValueAtTime(.03, a.currentTime + o); g.gain.setValueAtTime(0, a.currentTime + o + .8); os.connect(g); g.connect(a.destination); os.start(a.currentTime + o); os.stop(a.currentTime + o + .85); }); }); }
  function beepKey() { var a = ac(); if (!a) return; var os = a.createOscillator(), g = a.createGain(); os.frequency.value = 1400; g.gain.value = .04; os.connect(g); g.connect(a.destination); os.start(); os.stop(a.currentTime + .06); }
  function hangUp(ms) { setTimeout(function () { $('ph').style.display = 'none'; }, ms); }
  function done(txt, ok) { presult = txt; st = 'done'; drawLcd(); if (ok) { clunk(); hangUp(2600); } }
  $('keys').innerHTML = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map(function (k) { return '<button class="key" data-k="' + k + '">' + k + '</button>'; }).join('');
  [].forEach.call(document.querySelectorAll('.key'), function (b) { b.onclick = function () {
    var k = b.getAttribute('data-k'); beepKey();
    if (k === '*') { st = 'menu'; kind = null; dig = ''; ndays = 1; tt = ''; $('pSay').value = ''; return drawLcd(); }
    if (st === 'menu') {
      if (k === '1') st = 'r5';
      else if (k === '2') { kind = 'al'; st = 'al'; if (al == null) api('/api/my-balance').then(function (d) { var r = (d.rows || []).filter(function (x) { return /特/.test(x.type) && x.current; })[0]; al = r ? r.remainText : (d.noEmpNo ? '還沒對上員工編號' : '查不到特休資料'); if (st === 'al') drawLcd(); }); }
      else if (k === '3') st = 'sub';
      else if (k === '4') { $('ph').style.display = 'none'; return openPay(); }
      else if (k === '5') { st = 'vm'; ring(); setTimeout(beepKey, 2300); setTimeout(function () { $('pSay').focus(); }, 50); }
      else if (k === '6') { st = 'ot0'; dig = ''; tt = ''; setTimeout(function () { $('pSay').focus(); }, 50); }
      else if (k === '7' && apv) { st = 'apl'; api_i = 0; apLoad(); }
    }
    else if (st === 'apl' && apItem()) { if (k === '1') st = 'apok'; else if (k === '3') { st = 'apno'; $('pSay').value = ''; setTimeout(function () { $('pSay').focus(); }, 50); } else if (k === '#') api_i = (api_i + 1) % apv.items.length; }
    else if ((st === 'apok' || st === 'apno') && k === '#') { st = 'apl'; $('pSay').value = ''; }
    else if (st === 'done' && k === '#' && apBack) { st = 'apl'; apBack = false; } else if (st === 'sub' && SUB[k]) { kind = k; dig = ''; st = 'date'; }
    else if (st === 'date') { if (k === '#') dig = dig.slice(0, -1); else if (/\\d/.test(k) && dig.length < 4) dig += k; if (dig.length === 4 && dateOf()) { st = 'days'; ndays = 1; } }
    else if (st === 'days' && /[1-9]/.test(k)) ndays = +k;
    else if (st === 'otd') { if (k === '#') dig = dig.slice(0, -1); else if (/\\d/.test(k) && dig.length < 4) dig += k; }
    else if (st === 'ott') { if (k === '#') tt = tt.slice(0, -1); else if (/\\d/.test(k) && tt.length < 8) tt += k; }
    else if (st === 'days' && k === '#') { dig = dig.slice(0, -1); st = 'date'; }
    drawLcd(); }; });
  $('brick').onclick = function () {
    if (!me) return openReg();
    st = 'menu'; kind = null; dig = ''; ndays = 1; $('pSay').value = ''; drawLcd(); $('ph').style.display = 'flex'; apLoad();
    if (!ptypes) api('/api/my').then(function (d) { ptypes = d.leaveTypes || []; });
  };
  $('pEnd').onclick = function () { $('ph').style.display = 'none'; };
  $('pSay').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); $('pCall').click(); } });
  $('pCall').onclick = function () {
    if (st === 'ask') {
      var said = $('pSay').value.trim(); if (said.length < 2) { $('pSay').focus(); return; }
      st = 'busy'; drawLcd();
      return api('/api/hys-report', { method: 'POST', body: JSON.stringify(Object.assign({ place: said }, ppos || {})) }).then(function (r) {
        if (r.ok) done('老闆：好，收到。\\n你在「' + said + '」\\n' + (r.time || '') + '\\n\\n── 通話結束 ──', true); else done('沒有送出\\n' + (r.error || '') + '\\n按 * 回上頁');
      }).catch(function () { done('訊號不好\\n沒有送出\\n按 * 再試一次'); });
    }
    if (st === 'r5') {
      st = 'ring'; drawLcd(); ring();
      return Promise.all([getPos(), new Promise(function (res) { setTimeout(res, 2200); })]).then(function (x) {
        ppos = x[0].err ? { err: x[0].err } : x[0]; return api('/api/hys-report', { method: 'POST', body: JSON.stringify(ppos) });
      }).then(function (r) {
        if (r.ok) done('報備成功\\n' + r.site + '\\n' + (r.time || '') + '\\n\\n── 通話結束 ──', true);
        else if (r.needPlace) { st = 'ask'; drawLcd(); setTimeout(function () { $('pSay').focus(); }, 50); }
        else done('沒有接通\\n' + (r.error || '') + '\\n按 * 回上頁');
      }).catch(function () { done('訊號不好\\n沒有接通\\n按 * 再試一次'); });
    }
    if (st === 'vm') {
      var v = say(); if (!v) return; st = 'busy'; drawLcd();
      return api('/api/msg', { method: 'POST', body: JSON.stringify({ body: '【大哥大補卡留言】' + v }) }).then(function (r) {
        if (r.error) done('留言沒有送出\\n' + r.error + '\\n按 * 回上頁'); else done('留言已送出\\n管理處會回電給你\\n\\n── 通話結束 ──', true);
      }).catch(function () { done('訊號不好\\n留言沒有送出\\n按 * 再試一次'); });
    }
    if (st === 'ot0') { var w = say(); if (!w) return; otWhy = w; dig = ''; st = 'otd'; return drawLcd(); }
    if (st === 'otd') { if (dig.length && (dig.length < 4 || !dateOf())) return; st = 'ott'; tt = ''; return drawLcd(); }
    if (st === 'ott') { if (tt.length < 8 || +tt.slice(0, 2) > 23 || +tt.slice(2, 4) > 59 || +tt.slice(4, 6) > 23 || +tt.slice(6, 8) > 59) return; st = 'otp'; drawLcd(); return setTimeout(function () { $('pSay').focus(); }, 50); }
    if (st === 'otp') { var pl = say(); if (!pl) return; otPlace = pl; st = 'otok'; return drawLcd(); }
    if (st === 'otok') {
      var od = otDate(), t1 = tt.slice(0, 2) + ':' + tt.slice(2, 4), t2 = tt.slice(4, 6) + ':' + tt.slice(6, 8);
      st = 'busy'; drawLcd();
      return api('/api/request', { method: 'POST', body: JSON.stringify({ kind: 'ot', date: ymd(od), time: t1, time_to: t2, reason: otWhy + '（地點：' + otPlace + '）' }) }).then(function (r) {
        if (r.error) done('沒有送出\\n' + r.error + '\\n按 * 回上頁'); else done('老闆：好，辛苦了。\\n' + md(od) + ' ' + t1 + '～' + t2 + '\\n等主管核准\\n── 通話結束 ──', true);
      }).catch(function () { done('訊號不好\\n沒有送出\\n按 * 再試一次'); });
    }
    if (st === 'apok' || st === 'apno') {
      var ax = apItem(), aok = st === 'apok', note = aok ? '' : $('pSay').value.trim();
      st = 'busy'; drawLcd(); apBack = true;
      return api('/api/hys-approve', { method: 'POST', body: JSON.stringify({ id: ax.id, ok: aok, note: note }) }).then(function (r) {
        $('pSay').value = '';
        if (r.error) { done('沒有送出\\n' + r.error + '\\n\\n按 # 回審核'); return apLoad(); }
        apv.items.splice(api_i, 1); if (api_i >= apv.items.length) api_i = 0;
        var left = apv.items.length;
        done((aok ? '已核准' : '已退回') + '\\n' + ax.name + '\\n' + apWhat(ax).split('\\n')[0] + '\\n' + (left ? '還有 ' + left + ' 件\\n按 # 看下一件' : '全部審完了\\n── 通話結束 ──'), !left);
        if (aok && ax.kind === 'leave') loadAtt();
      }).catch(function () { done('訊號不好\\n沒有送出\\n按 # 回審核'); });
    }
    if (st === 'apl' && apItem()) { st = 'apok'; return drawLcd(); }
    if (st === 'al') { dig = ''; st = 'date'; return drawLcd(); }
    if (st === 'days') { st = 'ok?'; return drawLcd(); }
    if (st === 'ok?') {
      var a = dateOf(), b = new Date(a.getTime() + (ndays - 1) * 864e5);
      var type = kind === 'al' ? (((ptypes || []).filter(function (t) { return /特休|特別休假/.test(t); })[0]) || '特休') : (((ptypes || []).filter(function (t) { return SUB[kind][1].test(t); })[0]) || SUB[kind][2]);
      st = 'busy'; drawLcd();
      api('/api/request', { method: 'POST', body: JSON.stringify({ kind: 'leave', leave_type: type, date: ymd(a), date_to: ymd(b), allDay: true, reason: kind === '3' ? '家裡有事' : '' }) }).then(function (r) {
        if (r.error) done('沒有送出\\n' + r.error + '\\n\\n按 * 回上頁'); else { done('已送出\\n' + type + '\\n' + md(a) + (ndays > 1 ? '～' + md(b) : '') + '\\n等主管核准\\n── 通話結束 ──', true); loadAtt(); }
      }).catch(function () { done('訊號不好\\n沒有送出\\n按 * 再試一次'); });
    }
  };

  // ---- boot ----
  function boot() {
    return api('/api/me').then(function (d) {
      if (typeof d.now === 'number') skew = d.now - Date.now();
      tick();
      if (d.disabled) { me = null; $('cName').textContent = ''; $('who').textContent = '這張卡已停用'; $('h1').textContent = '這張卡已停用'; $('h2').textContent = '請洽管理處'; miniRows(); return; }
      if (d.bound) { me = d; $('cName').textContent = d.name; $('who').textContent = d.name + (d.empNo ? '　' + d.empNo : ''); }
      else { me = null; $('cName').textContent = ''; $('who').textContent = '新的卡'; }
      hints(); return loadAtt();
    }).catch(function () { tick(); miniRows(); toast('網路不穩，請稍後再開一次', 5000); });
  }
  setZoom(1.67); tick(); miniRows(); boot();
  document.addEventListener('visibilitychange', function () { if (!document.hidden) boot(); });
})();
</script>
</body>
</html>
`;

// 打卡不再要求先填人員資料（資料由人事補齊，不是同仁的責任）
profileMissing = async function () { return false; };
async function hysSupPayslip(req, env) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active) return json({ ok: false, error: "請先綁定" }, 401);
  const admin = await hysPhoneAdmin(env, emp);
  const mine = admin ? null : await myApprovees(env, emp);
  if (!admin && (!mine || !mine.size)) return json({ ok: false, error: "只有主管可以下載同仁的薪資單" }, 403);
  if (req.method === "GET") return json({ ok: true, admin });
  if (!await hysIdVerified(env, emp)) return json({ ok: false, needId: true, error: "下載同仁薪資前，要先核對你自己的身分證（只要一次）" }, 403);
  const b = await body(req) || {};
  const q = String(b.name || "").replace(/\s+/g, "").slice(0, 30);
  if (q.length < 2) return json({ ok: false, error: "請輸入同仁的完整姓名或員編" }, 400);
  const cands = (await env.DB.prepare("SELECT id, name, emp_no, nueip_uid, active FROM employees WHERE name = ? OR name LIKE ? OR UPPER(emp_no) = UPPER(?) ORDER BY active DESC, id DESC").bind(q, q + "(%", q).all()).results.filter((e) => e.emp_no);
  if (!cands.length) return json({ ok: false, error: "找不到「" + q + "」，請確認姓名或員編" }, 404);
  const allowed = [];
  for (const e of cands) if (admin || mine.has(e.id) || await canApprove(env, emp, e.id)) allowed.push(e);
  if (!allowed.length) return json({ ok: false, error: "「" + q + "」不是你負責的同仁，不能下載" }, 403);
  const byNo = new Map();
  for (const e of allowed) if (!byNo.has(e.emp_no.toUpperCase())) byNo.set(e.emp_no.toUpperCase(), e);
  let pick = null;
  if (b.emp_no) pick = byNo.get(String(b.emp_no).toUpperCase()) || null;
  else if (byNo.size === 1) pick = [...byNo.values()][0];
  if (!pick) return json({ ok: false, choose: [...byNo.values()].map((e) => ({ emp_no: e.emp_no, name: e.name, active: !!e.active })) });
  const d = await payslipData(env, pick);
  await audit(env, emp.name, "主管下載薪資單", baseName(pick.name) + "（" + pick.emp_no + "）" + (d.rows.length + d.hist.length) + " 個月");
  return json({ ok: true, name: baseName(pick.name), emp_no: pick.emp_no, rows: d.rows, hist: d.hist });
}
async function hysIdVerified(env, emp) {
  return !!await env.DB.prepare("SELECT 1 FROM idv WHERE name = ? AND full = 1").bind(baseName(emp.name)).first();
}
async function hysCardRegister(req, env) {
  const b = await body(req);
  if (!b) return json({ error: "資料格式錯誤" }, 400);
  if (b.consent !== true) return json({ error: "需要先知道打卡會記錄位置" }, 400);
  const existing = await currentEmployee(req, env);
  if (existing) return json({ error: "這支手機已經是「" + existing.name + "」的卡" }, 409);
  const name = String(b.name || "").replace(/\s+/g, "").slice(0, 30);
  const place = String(b.place || "").trim().slice(0, 40);
  if (name.length < 2) return json({ error: "請寫上你的完整姓名" }, 400);
  if (place.length < 2) return json({ error: "請寫上你的案場或部門" }, 400);
  const DB = env.DB, nowIso = (new Date()).toISOString(), token = randHex(32), hash = await sha256(token), ua = (req.headers.get("User-Agent") || "").slice(0, 300);
  const roster = (await DB.prepare("SELECT uid, emp_no, name, dept_id, dept_name FROM staff WHERE name = ? AND active = 1").bind(name).all()).results;
  const st = roster.length === 1 ? roster[0] : roster.find((r) => r.dept_name && (r.dept_name.includes(place) || place.includes(r.dept_name))) || null;
  const SEL = "SELECT id, name, nueip_uid, active, max_devices, (SELECT COUNT(*) FROM devices WHERE emp_id = employees.id) AS n FROM employees WHERE ";
  let emp = st ? await DB.prepare(SEL + "nueip_uid = ? AND active = 1").bind(st.uid).first() : null;
  if (!emp) {
    const byName = await DB.prepare(SEL + "name = ? AND active = 1 ORDER BY (nueip_uid IS NULL), id LIMIT 1").bind(name).first();
    if (byName && (!st || !byName.nueip_uid || byName.nueip_uid === st.uid)) emp = byName;
  }
  let created = false;
  if (!emp) {
    let store = name;
    for (let i = 2; await DB.prepare("SELECT id FROM employees WHERE name = ?").bind(store).first(); i++)
      store = name + "(" + (st && i === 2 ? st.emp_no : i) + ")";
    await DB.prepare("INSERT OR IGNORE INTO employees (name, reg_code, created_at) VALUES (?, ?, ?)").bind(store, regCode(), nowIso).run();
    emp = await DB.prepare(SEL + "name = ?").bind(store).first();
    created = true;
  }
  const maxd = Math.max(emp.max_devices || 0, 3);
  if (!created && emp.n >= maxd)
    return json({ error: "「" + emp.name + "」已經有 " + emp.n + " 支手機在用這張卡，請聯絡管理處" }, 409);
  await DB.prepare("INSERT INTO devices (emp_id, device_hash, ua, bound_at) VALUES (?, ?, ?, ?)").bind(emp.id, hash, ua, nowIso).run();
  await DB.prepare("UPDATE employees SET bound_at = COALESCE(bound_at, ?), bound_ua = COALESCE(bound_ua, ?), consent_at = COALESCE(consent_at, ?) WHERE id = ?").bind(nowIso, ua, nowIso, emp.id).run();
  if (st && !emp.nueip_uid)
    await DB.prepare("UPDATE employees SET emp_no = ?, nueip_uid = ?, nueip_dept = COALESCE(?, nueip_dept) WHERE id = ?").bind(st.emp_no, st.uid, st.dept_id, emp.id).run();
  const sites = await activeSites(env);
  const site = sites.find((s) => s.name === place) || sites.find((s) => s.name.includes(place) || place.includes(s.name)) || null;
  if (site) await DB.prepare("UPDATE employees SET site_id = COALESCE(site_id, ?) WHERE id = ?").bind(site.id, emp.id).run();
  await DB.prepare("INSERT INTO profiles (emp_id, dept, site, updated_ms) VALUES (?, ?, ?, ?) ON CONFLICT(emp_id) DO UPDATE SET site = CASE WHEN profiles.site IS NULL OR profiles.site = '' THEN excluded.site ELSE profiles.site END, dept = CASE WHEN profiles.dept IS NULL OR profiles.dept = '' THEN excluded.dept ELSE profiles.dept END, updated_ms = excluded.updated_ms")
    .bind(emp.id, site ? null : place, site ? site.name : place, Date.now()).run();
  if (created) await DB.prepare("UPDATE employees SET need_profile = 1 WHERE id = ?").bind(emp.id).run();
  await applyTrackRules(DB);
  await audit(env, emp.name, "打卡卡登記", (created ? "新卡（後台原本沒有這個人）" : st ? "名冊上有（" + st.emp_no + "）" : "後台已有同名帳號") + "；寫的案場／部門：" + place + "；未核對身分證，看薪資時才核對");
  return json({ ok: true, name: emp.name, token }, 200, { "Set-Cookie": cookieHeader(token) });
}
async function hysVerifyId(req, env) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active) return json({ error: "這支手機還沒有卡" }, 401);
  const b = await body(req);
  if (!b) return json({ error: "資料格式錯誤" }, 400);
  const chk = await checkId(env, baseName(emp.name), b.idNo || "", req.headers.get("CF-Connecting-IP") || "");
  if (chk.error) return json({ error: chk.error }, chk.status || 400);
  if (chk.fixed && baseName(chk.name) !== baseName(emp.name)) {
    await audit(env, emp.name, "薪資拆閱失敗", "身分證屬於「" + chk.name + "」");
    return json({ error: "這個身分證字號不是「" + baseName(emp.name) + "」的" }, 403);
  }
  if (!await hysIdVerified(env, emp))
    await env.DB.prepare("INSERT OR IGNORE INTO idv (name, h, src, full) VALUES (?, ?, 'self', 1)").bind(baseName(emp.name), (await matchId(env, baseName(emp.name), normId(b.idNo || ""))).hf).run();
  await audit(env, emp.name, "薪資拆閱核對", chk.created ? "第一次留存身分證（雜湊）" : "身分證核對通過");
  return json({ ok: true });
}
async function hysReport(req, env) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active) return json({ error: "這支手機還沒有卡" }, 401);
  const b = await body(req);
  if (!b) return json({ error: "資料格式錯誤" }, 400);
  const hasPos = isNum(b.lat) && isNum(b.lng), DB = env.DB, now = Date.now();
  const sites = await activeSites(env);
  const m = hasPos ? matchSite(sites, b.lat, b.lng) : { at: null };
  const okSite = m.at && !(isNum(b.acc) && b.acc > 1e3) ? m.at.name : null;
  const said = String(b.place || "").trim().replace(/\s+/g, " ").slice(0, 60);
  if (!okSite && !said) return json({ ok: false, needPlace: true });
  const addr = hasPos ? await reverseAddr(b.lat, b.lng) : null;
  const vt = (hasPos ? "GPS：" + (okSite || addr || b.lat.toFixed(5) + ", " + b.lng.toFixed(5)) + (isNum(b.acc) ? "（誤差約 " + Math.round(b.acc) + " 公尺）" : "") : "沒有定位（手機未開定位）") + (okSite ? "" : "｜不在案場，本人說在：" + said + "，待管理處審核");
  await DB.prepare(`INSERT INTO reports (emp_id, ms, type, place, note, lat, lng, acc, place_lat, place_lng, gps_site, gps_addr, dist, verdict, verdict_text) VALUES (?, ?, '報備', ?, ?, ?, ?, ?, NULL, NULL, ?, ?, NULL, ?, ?)`)
    .bind(emp.id, now, okSite || said, okSite ? "" : "大哥大報備：" + said, hasPos ? b.lat : null, hasPos ? b.lng : null, isNum(b.acc) ? b.acc : null, okSite, addr, okSite ? "ok" : "check", vt).run();
  if (hasPos)
    await DB.prepare("INSERT INTO pings (emp_id, ms, lat, lng, acc, kind, ip, ua) VALUES (?, ?, ?, ?, ?, 'check', ?, ?)").bind(emp.id, now, b.lat, b.lng, isNum(b.acc) ? b.acc : null, req.headers.get("CF-Connecting-IP") || null, (req.headers.get("User-Agent") || "").slice(0, 200)).run();
  await audit(env, emp.name, "大哥大報備", (okSite ? "報備成功：" + okSite : "沒對應案場，本人說在：" + said) + "／" + vt);
  return json({ ok: true, site: okSite || said, time: twClock(now) });
}
async function hysPhoneAdmin(env, emp) {
  try {
    const r = await env.DB.prepare("SELECT v FROM settings WHERE k = 'hys_phone_admins'").first();
    return !!(r && emp && JSON.parse(r.v).includes(emp.id));
  } catch (e) { return false; }
}
async function hysApprovals(req, env) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active) return json({ sup: false, items: [] });
  const admin = await hysPhoneAdmin(env, emp);
  if (!admin && !emp.nueip_uid) return json({ sup: false, items: [] });
  const mineSet = admin ? null : await myApprovees(env, emp);
  if (!admin && !mineSet.size) return json({ sup: false, items: [] });
  const pend = (await env.DB.prepare(`SELECT ${REQ_COLS} FROM requests r JOIN employees e ON e.id = r.emp_id WHERE r.status = 'pending' AND r.emp_id <> ? ORDER BY r.id LIMIT 300`).bind(emp.id).all()).results;
  const rows = pend.filter((r) => admin || mineSet.has(r.emp_id)).slice(0, 50);
  const sites = rows.some((r) => r.kind === "out" || r.kind === "punch") ? await activeSites(env) : [];
  const locOf = async (r) => {
    if (r.kind !== "out" && r.kind !== "punch" || !r.date || !r.time) return "";
    try {
      const a = twMs(r.date, r.time) - (r.kind === "out" ? 30 : 60) * 6e4;
      let b = twMs(r.date, r.kind === "out" && r.time_to ? r.time_to : r.time) + (r.kind === "out" ? 30 : 60) * 6e4;
      if (b < a) b += 864e5;
      const pts = [];
      if (r.lat != null) pts.push([r.lat, r.lng]);
      for (const x of (await env.DB.prepare("SELECT lat, lng FROM pings WHERE emp_id = ? AND ms BETWEEN ? AND ? AND lat IS NOT NULL UNION ALL SELECT lat, lng FROM reports WHERE emp_id = ? AND ms BETWEEN ? AND ? AND lat IS NOT NULL").bind(r.emp_id, a, b, r.emp_id, a, b).all()).results) pts.push([x.lat, x.lng]);
      if (!pts.length) return "⚠ 那段時間沒有定位";
      const want = r.kind === "out" ? String(r.leave_type || "").trim() : "";
      let other = null, near = null;
      for (const pt of pts) {
        const m = matchSite(sites, pt[0], pt[1]);
        if (m.at && (!want || m.at.name === want)) return "✓ 定位在" + m.at.name;
        if (m.at && !other) other = m.at.name;
        const t = want ? sites.filter((x) => x.name === want)[0] : null;
        if (t) { const d = Math.round(distanceM(t.lat, t.lng, pt[0], pt[1])); if (near == null || d < near) near = d; }
      }
      if (other) return "△ 定位在" + other;
      return near != null ? "⚠ 離" + want + " " + (near >= 1000 ? (near / 1000).toFixed(1) + " 公里" : near + " 公尺") : "⚠ 定位不在任何案場";
    } catch (e) { return ""; }
  };
  const items = [];
  for (const r of rows) items.push({ loc: await locOf(r), ...{ id: r.id, name: r.name, empNo: r.emp_no || "", kind: r.kind, kindName: KIND_NAME[r.kind], type: r.leave_type || "", date: r.date, dateTo: r.date_to || "", io: r.io || "", time: r.time || "", timeTo: r.time_to || "", reason: r.reason || "" } });
  return json({ sup: true, admin, items });
}
async function hysApprove(req, env) {
  const emp = await currentEmployee(req, env);
  if (!emp || !emp.active) return json({ error: "請先綁定" }, 401);
  const b = await body(req) || {};
  const r = await env.DB.prepare("SELECT emp_id FROM requests WHERE id = ?").bind(b.id).first();
  if (!r) return json({ error: "找不到這張申請" }, 404);
  if (r.emp_id === emp.id) return json({ error: "不能審自己的申請" }, 403);
  if (!await hysPhoneAdmin(env, emp) && !await canApprove(env, emp, r.emp_id)) return json({ error: "你不是這位同仁的主管" }, 403);
  const out = await decide(env, b.id, !!b.ok, b.note, emp.name);
  return json(out, out.code || 200);
}
var CLOCK_MANIFEST = JSON.stringify({
  name: "\u6D2A\u82F1\u5925\u4F34 \u00D7 \u4EBA\u6613\u7CFB\u7D71",
  short_name: "\u6D2A\u82F1\u5925\u4F34 \u00D7 \u4EBA\u6613\u7CFB\u7D71",
  start_url: "/",
  scope: "/",
  display: "standalone",
  background_color: "#FFFFFF",
  theme_color: "#0B0D14",
  icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" }]
});
var CLOCK_ICONS = {"/clock-512.png": "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAIAAAB7GkOtAAC7ZUlEQVR42uxdZYBbxdqemeORdakrLRSoU6gCBe7F3R2KO3yXi7s7xZ0ixR0uXorVqLu7bbuejRydme/H7Gaz2ew2ySZZm4elPc1ms8mZmdff54WUUsDBwcHB0fmA+C3g4ODg4AqAg4ODg4MrAA4ODg4OrgA4ODg4OLgC4ODg4ODgCoCDg4ODgysADg4ODg6uADg4ODg4uALg4ODg4OAKgIODg4ODKwAODg4ODq4AODg4ODi4AuDg4ODg4AqAg4ODg4MrAA4ODg4OrgA4ODg4OLgC4ODg4ODgCoCDg4ODgysADg4ODg6uADg4ODg4uALg4ODg4OAKgIODg4ODKwAODg4ODq4AODg4OLgC4ODg4ODgCoCDg4ODgysADg4ODg6uADg4ODg4uALg4ODg4OAKgIODg4ODKwAODg4ODq4AODg4ODi4AuDg4ODg4AqAg4ODg4MrAA4ODg4OrgA4ODg4OLgC4ODg4ODgCoCDg4ODgysADg4ODg6uADg4ODg4uALg4ODg4OAKgIODg4ODKwAODg4ODq4AODg4ODi4AuDg4ODg4AqAg4ODg4MrAA4ODg6uADg4ODg4uALg4ODg4OAKgIODg4ODKwAODg4ODq4AODg4ODi4AuDg4ODg4AqAg4ODg4MrAA4ODg4OrgA4ODg4OLgC4ODg4ODgCoCDg4ODgysADg4ODg6uADg4ODg4uALg4ODg4OAKgIODg4ODKwAODg4ODq4AODg4ODi4AuDg4ODg4AqAg4ODg4MrAA4ODg4OrgA4ODg4OJqEyG9BuwOltPFD/LZwZBoQNnoA8rvSztaQctnRfgQ9P2AcfN9ycAXQ4U8OBQBGnRxCKCXYdixCMCCUAkIIpZTwFeRoPR8AIoggghAggCBCgiTKEAkIwYbeKQ1vaa4PuALgaM5iCh8PjLFtG7ZlYcd2HMu2Lew4ERKf1h0tDo7WkyAAMluFbV0IkSCKkiSLoiyIkiTLkqQihMK7mlIa077h4AqgU9v77DBgjG3LME3dMnXLNAjBhBAAKITsCfzAcLSLrU0ppQBAhBBCgiyrsqJKsiorqihKXBNwBcBFfwO5TzA2zJARDBhGEGObEMKMqfofIYQCCgBASKg7LTBWHo6DI4M7ud4FpWxjE4LDrkBDhUAgREgQFMWluTyq5maagKsBrgA6b5yHEGwauh7yG3rQcWxKKUKo7vmEUoqQACESBEFWNFGUIEKyrAqihCAEEIU9b357OVpNBdT+RymljmNblkEJdhzHMnWMMaWEEBypDyglgAIkCIrq1txel8uDkNBMIJSDK4AOKPod2w74q4JBHwvrszMAACWEICRAhFTVJcmqorpkWYEQ8fPA0Q7DQMS2TMMIOZZpGCFCMCE4vJkpJZQCSZZd7myPJ0eUJK4GuALo+KLfsoyAvzoUrMGOgxACAAJA2cGQJEVzezXNLclKnUqIfjl+JDja+J6HsbxSSohtW4YR1EMBy9TZhkcIUUoIoYIoutxZHm+OLKtcDXAF0DFFv2noAX9VKFhDCGF1ESxgKgiS6vK43V5FdUfu9abOEgdH+zoKURLctkw9FND1gGmEAKAICZQy3xe53FmerFxF0bga4Aqg43TBOLZd4ysPBnxslwMAWWBU1VxuT7bm8tbb+5RGCHwYTq/x67Rd85uQkeuINoDw/g4F/X5fhWmGAAUQCXUhUOT2ZGdlF4iSxHvKuAJo36KfUhrwV9VUVziOhZDARD9CSNXc3qw8VXNH1lNEHQ8Ojg5ZN8TETliU66FAwF9phIKEUlSrBrAoylk5+R5vLjtEXA1wBdCuyHkAAAAaRrCmqswwggghCBGz+l3uLI83V1FdTf8gB0en6iYGAADTCPlrKkNBf11QiBBCVdWVnVuoaO6YbFdcDXAF0AalPwUQEUx8VaUBfxXbzYy0QXO5s3MKo0R/RJSfRwwyet0wxcJvSCvcfEph2Pdl0twwQr6qMkMPsBQxIRgA6MnKzc4pQgIClES5yFwHcAXQhgx/VshvmnpVxW7TCLLIPiFYktXsnAK3JzvipyAA7Aw07KtvEAvi12m85je/Ld38BgI96PdVV5c5thk+QYrqzs3voigq65HkrgBXAG1L+tfVOsBgoLq6cjfGWBAEtlm9WXlZOfms1KHZs8EFRCte85vQRm5+rUDHGPt95f6aKmZUYYwFQczJK3J7cljfWZTQ5zqAK4DWlP4QQkJIdeXugL+alXhix1E0V15B17rSZsITvBwccZ4w1jlsWUZl2U7T1AUkMvpbb1Zudl4RgohyHcAVQBsJ+0CIsGOXl+0wjSBCIuNE8Xhzc/KKWasL25yNSw4pBbVcijwwnPFrfvPb8s1n54z1ylRVlAb9VbC2ftpRVXd+UXdBkCjl4SCuAFpZ+hOIBNsyKkp32JaJBIEVMufmF7s9OVE/0JQnDHg4oPWu+c1vyzc/LNKDgeqqit3scGGMZVnJL+ohyQoluDFLLtcBXAFkJOgPKESCaYQqSrdj7CAkYuzIslpQ1E2SVZpghpELBcAzAPzmN3UNoW0Z5aU7LcsQBIFgLIhSflF3RXVRQhoLfa4DuAJIl/Svr+BESA/5K8t21hkmjqq5C4p6CILI7yoHR8r7BTB2yku3G3pQEER26PIKu2kuL9MBUXKf6wCuANIo/RFCwWBNZdkOQAFAiGDH5c7KL+yOEOK3lIMjTTqAEFJRuiMUqkGCCAgBEOYXdnO5swjXAVwBZM72h8g0guWl21mhJyHY483NL+xaNwGVg4MjTToAAAAqynYG/NWstBohVFDUQ1HdlHIdkDAQvwWJSn8AoWUZFWU7CSEQIkJIVlZ+fmG3RtIfxnGd0JP5dWqv+U1ofzefHbH8wu5ZWfnhA1hRttOyDNBg7HDzNC0c3ANITvoD4Dh2eel2xzYREjG2Pd7c/MJufKNxcGQ4HFRRtjPgrxIEiRBHlJTCop6CKMa0/bkfwD2A1Eh/QkhleYlt1Up/lysrr7Ar5dKfgyPjJzSvoKvmysLYRoJoW2ZF+Y5wJoD7AVwBpFj6s3lcvqpS0wgJgkiwo6rugqLukPf3cnC0khNQUNRdVd3YcQRBNA3dV1UaGdXgOoArgJRJfwhR0F8V9FcLgkAIlmSloLgH5DU/HBytd1QRQgXFPWRFIQQLghD0Vwf9VRAirgO4Akit9IeWqfuqy5jERxDlF3YXBDFceMDBwdEaB5YIgphf2B1BRCmBCPmqyyxTjxwjw3UATwK3VPpjTMpLt9qWyTrRC4q6uz3ZmeR348vE0S7nvGSKOS7ory4v28koeCVZKSzqBQUUSRrKc8IxIfJb0Iy0ZXwPAMCa6lLbNJAgYOx4vHkZk/6UUowxQkgQBL4uHO0IGGNCiCAI6Ze2kFLi9uaYpu6vqRQE0TL1Gl9ZTl4xjRhJ35g9lIMrgOaJ3pixIOghfzDgY0RviurKzS/OgD1OKSWEiKKIEAIA6LruOA5fphSPp+UCIU1iRRQ1TWNWi+M4jCA93eclJ6/YMg3LMgRBDPirFdWtubyUEkpB1C/nyoArgD0Ef8KPEOL4fRWgLuOUV9AtzPAci9YwFfYMgIQShBBCYnl52VdffTN37txFixbV1NQQgvlicbRxICRkZWWNHDli1KgDTzrphIKCQkoppQRBREGaLCcIADueXUt3baGUQgD8vgpF1SBE4XFNkXKf6wCeA9hj0ScFEAVqKqsrSwVBwNjJySvOzimIkP4t30BRL0KZP4uQYJrmCy+8MGXKO+vXb0AIqqrKXAEOjrYPQohhGJTS/v37T5p00fXX3yBJEiGYiePUHZ+oc0QhRL7q8urK3YIgYoxz8oo8WXmgdiBH7a/jyQCuAJqJ+EdeQMexyndvZSPdJVkp7toHwtQa/lGvVrschmFcffXVU6d+kJ2dLcsyN1g42t2ZYtvVsiyfz3feeee+/PLLqqrWyVyaNgcaUkp379xs2yaEECFUUNxLFGX2uxrrAH6mRL5TYz5CKYUQ+H0VjuMIgkApyc4tbBj8Scl8pMiTACml7Pdef931U6d+UFxcTAiRZVmWFVEUBUHgTgBHuzD/McaO41iWCQAoLi6eOvUDURRfe+31OkEMonY+SNGoMQooQig7t6C8dDuEyHEcv68iN78LU0iNrShuV3VqD6Dp4A8AAJpmqHz3NoQQwdjlycov6gEISWvaEGMsitIrr7x6/Q03FBUWSpLkdnskSQoXNXN3jaO9FICyTes4diAQsG27tLT0+eefv+qqK5lFBQBN5xtA5bu3h4I1SBAoIfnFPRVFa8b278w6gCuA6AsmaSGElRUloUANQgKAoEu3PpKk0FoFkMrZqOEHWei/pKTkkEMOrSivyC8ocLvdlHKeIY72rQwghMFgoKKivKio+M8//ygqKiKEhOVwGkYOAwihZVm7SzYDCgjBLk9WXn5XRuUCIQ8EAd4J3Fzwh0l/yzJMPSgIAiWO250VIf3DoZuUXNc/iDEGAHzzzTebNm0qKi5yu90s98CFCEe7PmWEELfbU1RUvH79+q+//hoAgLGTouMT8xpQQmVZcbuzCHEEQTD0oGWZ4exd0wefKwAeCKrt/ALBgI8QTCmASPB4cylIb804pYA1Mf7+++85OTkulzuS15CDA7TzrIDL5c7Ozvntt2mEEEEQ0ytxIQCAery5CAmUAkpwMFDNHG5OC8EVQPOVPwBCZNumEQpAiAjFmssryyqgpNbIoABQmKLriAcBQEgwDGPlylV5eflc+nN0PB2Qn5+/cuVqXdcRQqk+StHXlFJZUTWXl1AMITJCAds2AUR78v65AujE+iC8CYKBGowdCCECyJuVCyCgrGah9oum6LrOWoG1v9e2bQCgJEncNuHoeEeMlTPUN7Sn8ihFX7MD5M3KRQCyafKhgA82Ouz8oCFu/kfBwY6h+xGCGGPV5ZYVF6WExQ8pBbTO0EjNNay7qG2hhG63mxMUcHRQQE1zIQTrqVZoeo4VBRACSomsaKrLgzFGEOq6PyL3EK804Aqgs5n/0DJ07DisfsHtyYERMhpGyObUXNMGwl5RlIKCgpjblIMDtHt6OKewsFBRlKg5vzAN10wZ1B1hCCDEjmMaOqituOPmf2dVAM0ofJYBNvQA20CiKKmqxnhFaJq/2PGQZWXffQdZlsUbvjg6HEEQsixr0KBBsqwwEyfdB4rlfBVVE0WJnXVDD0TlgbkTgLj5D+rL/4Hj2JYZghBSilWXBwkipYQCACGAdUHGFF7Xcr9BACEghAIAJkwYz4UFR0ftCTj00IMBqN3qqT1Kja9p3bgYzeWhlEAILTPkODaLu3InoDMqgGZVPYUQmkaImScQIZfLC2i4SystIUsWBWIPCghRSidOnDho0KBQKMSdAI6OZP6HQqF99tln4sSJlFIBCZE7P12ZAKZkKNBcXpZ4wI5jGiEIEADcCeAeQINQIGVugGkEWXe0JCmyolFAYJqDlfUXCGKMPR7Ptdde7TiY01RxdBTDH7Din2uvvcblcmGMWTVmuo8VrG21J7KiiZLCKKFNI0gpCZ937gSgTm7+R1xDjLFtGRBCSommuRFClNJ0tCrG7gamACGEHeeoo4667LJLSktLOfsbRwew/RESSkvLrrji8qOOOhJjByHEzly6j1XYrEMIaZqbRYFsy8DYCWuKZtnAAGcDBZ2mSwXUbQ4MIYRQUFRXXfF/uihLYnMhIogxvummGw1df3/qB5IkaZrG+mj4MnG0L9EPANB13bbtSy+ddOONN7LDBdLBAtrcEYMAUEV1ISgAAAjBjm0JgkQI5cZVp1YADfU8BQDalsHoYRFCsqxGfTt917TRhABJEu+9797BQwa//vqb69atAwAoisJ4tfiW5Wj7J4tSapomAGDAgL0uv/yyU045pY7YCja189N3TSmQZQ0iRCmhlFqWoajuyIk0nZkUurOwgTZB/EkjL6rKS0wzBADQNHdBUQ8K08pZ2+yMGEopoIIgBoPBH3/8acaMGevWrQ8Gg5ZlcfnC0cYhSZLH4xk4cMCECeOPOupIl8vN+uphuOU94ycKAlC2e7uhBwCAiuLKLegaZiqNvACdjyK08yqAcFCFXWDsVJZuJ5QQgrNzCnPyigjBoFWbcjEmklTrohmGgTHmgSCOdhH8EQSBzf8CANi2IwiodQ8/EoTqylJfdRlCAoIor6iHIIjhOFXkRWdTAGInp34LX9i2iSmGACKEZEVrC1pREBAT+gih8HHi4ADto++3duu2svSvrQUFsqIiJAAAMMW2bTIFEA7+NHPBFUAn0A0QYtsChAIEIRQURa3LALeyIoAQsPPDpgVwcLSj6s860d/q1hQElMqKBiGilABCsW0BzQNqJ7BCngTujEmqBjqA0jqSQopEAUJUz9aW5vcS56/g2d9WvPkc7fzmU0ABgkgQBcfGAADHcSihrPcz0hDshMpA5CPA2AXGNkCQEOqSNSggWhttpxnI+HJh0GqGIb/5nePmU0ChIMiyZpkmRBBjm7UFgE4/Fx51Qrnf2BWglGLsQAABoIIgwkzaJhytaYRydIabD9n/bBg9BBBjJ6oCsNPSQoh8/AsAgBJMCa6jZECNaBp4FIJHITja882nrNRHqG1EIJgSAhCK7APonK6AyGfBAwBwXXklhEgUpcwaKdwO5U4Av/kZ8AEoEqXasA+gmDhCI+nXCXUA6szs/7TOAyTYoZSwLJAgipwkloOjw4kCIIpirXyngGBMI4RAp40CcToMAAEghNSVgyJBELlhyMHR8SCgOgUAKDP4OFDnLABtWAYK6hhimT7gSpGDowOefghReCQkISTSzGsmJ8wVQAd3DAEA3Bzg4Oj4CQfI0z9cAUSH9ho6BBDUToHn4ODoWBoARugASmgnnwYMOnwVUPOrW/9dQNtnTWAdjUX6SdXb7jWErb9ydTup0y4EBLCdnB0Y0RpMKaDNFP90ElIgsZNMo46M7oXLfml4NFG70P/sqEHI+Gu5Sdc4fgsozQxpBl+FJpaBrUJ7sKXq5D+TBrwPAHRaWlAIIW0Pch8iSAhxbMtxbIJxuJsRdGrGMSgIIhIEUZQEUUKCSCmllKReBtHaJkEIQf0qEIwdvgqNVwG11WwqBdGzYmKQgHYqUiCx0zZ/gUimqLZ8uhACAJhGiH1ZlsFkXOcrWGhy4DiECEIoy6qiuhTNrSgqgDC1if26VdBNI2gaIcsyKSV8FZpeBZeiaADAtlxeQXkemI+EbJLzgbYBpiwIEYSmqdf4Kg09QAiufRAhhATAAxDhDD6lGGM9FND1APIJqubOys6TFVdtUKjl9i2Elhmq8VXxVWi1VUhd/L/xvzozH5zYOUlAG1QB0VghINh6hCgUAAogQoTgyorSYLCGEAwgFERJliRFUUVJRggiJHDhQyklBBNCHdsyTcOybYKdULDG0IMud3ZOXiFCQi2xK0yQjaYu5kMIrqooDfFVSHoVcguR0GgVWj1zH/F/U5GfzqAYxM4cuGxuwiJtJU5cWCt3bNusLNtpmjqjJ9JcbpfLzXrZa5OeAPB6VYiQIAgAAFVV3R6v4zihUFAPBjHBAX+lZen5hd0kWaGYxFjQPRESIwFZlllRttPiq5CqVYgsIcrwbYNNai+EEA8BdS7RH9ESDCBkfzU0TTKzQWnjyUUUIUEP+asqdmGMIUSa5vJmZUuS1BRvCS89Cf8timJ2do7L5fbX+HQ9ZFtG2a6tufldNJeXEhK9prQ5rQwR0oP+Sr4KKV0FQjCEkPm4GZf+tOES1x//cCEQ4I1gHT7x2wzxU6ShEH4scq+m6bquUR1QChASLMuoLC/BGEMIs7Kyc/PyRVEkhHChE18sgoiimJuXn5WVDSHCGFeWl1iWARFkUz5j3/wIJhBKAUTIsowKvgqpXgWEBFoX/En3sWpwTWO4AHsUBSC+KhKuANq6vR8V94+xnBHKn9ZKYwBgbWMwhGm7BhEPUgAhxI5TWVZCCIEQZufkerOyub2ZHOOTNys7OyeXBfqYQkUwXFPb6OaHH6QAQsBXIW2r4MC6Vvs0HqvG1409PgibqRHvPMWgIt+pMZODFJAMeam03ilFAFZX7mLmqseb5XZ7mstScDQLQojb7cEY+2t8tmlUV+7OL+hGAYEU1tf/RckEACmgCCC+CmldBVIbdqWZDQJBrsD5SMgmvtXgOXU1mLWmA0zfdcS8OoqQoOvBUCgAIdRUl9eb1WblTtg+iuydaZvSx+vNUjUXgDAU9OtGECGB1tKCwfoS9toVARRQhASDr0I6V8Ewggih8Cqk+4iFr2PTQMYpH7gC6HzD6mgdWwhN3zX7RRBACgGlJFBTyWoSPN6sNu02ihKEEGOHefQRM9TaIrzeLIQQoDTgq6SUMIVLY6wyBBBQSvx8FdK5Cv6Gq5DuIxa+Bnz8Jw8BNaXeaXQSmMJaGVFrKqbtuvYXISgYesA0QxBCl8sty3LbNDxZAdWukq3VleWGoQMAVFXLySsoLOoWroxsa6ssy7LL5Q4E/KYZMo2QqnkoxTTGKlMIBZ2vQvpXwTBCWv0qpPuIhb092lT9HW8E64zSP1wMGrX0tZZhuEOkAX9Iuq4hAIYeJIQIguhye9qwO483bVhdUbYbIQghAgBYpl5dVeGvqe7bf1DbPEWUUpfbE9KD2HEMPaS5PKTRQrALBIGph/gqpHsVTD3k0jykLumSqSMGYyaqOzMTHA8B7SFrFN40aboOX2BKTFMHAMiyLLbRocQUIWHHts0VpbskSRYEkZ0cQRAlSa4o3bVj2yaEhDY4Z4NSKoqiJMkAANMMYYxhw5sfvsYYm2YIAMhXIc2roGOKmZmV7iMGeeSHK4DG1WnNesowbDhEWojpuA579I5tOpYFAZQVpS1aIpRCKISCgfLSnaIkMRK0iPtJREkqL90ZCgYgFNpgZyyEUJEVCKBtWY5jQYgarwiC0HEs27IgAHwV0rwKpmNbzHdJ9xGLh/Etmh+eKwDQ6bmtMuxrYMchlEAEJVFuizFcAARB8PurHMeOKRkhhI7j+P3VgiDQNqn1RUmCCAJKsOM0RWiAHYfyVWjdVehgR5srgPasAmATTCKpuq5/kBDMlgMKbXdFmue+p5Rgx267Gx0JACAKAGGcELFWpC7ly1ch86uQyePG0WkUQDJ2HI0IAjVRNZCi6/pdSjCmlCAEhbbLS0VFUWJuexMOPhJFqc0aWYKAEIKUEoydhl2g9eOgMXb4KrTSKqT/uNHaBv+0CxCuAEA7T/5m+PhACggltQN+IWqDew4CgDHxZOWIotTUgGVRkrxZORiTNmh0UUprI84UUEpgYwpPSiEAlK9C665Cum8f9we4AmhzccJ2YWJASCl2uT2Fxd0c22aznyLGpSDHtguLurrcHkoxaPvldDGowWA7iA93/FVI86/jKQDA+wDisBRoRp2A9lKoBgnG3Xv2sUyjvGxXuAKdTQIpKOravWdfjHG7sbJgw9bQdsMT06FXIe0eANcAXAE0bgOm0ZYCzOi00PY0mhRC1HevQZ6s7NoeVAhURcvJKygs7gYBbE8B0yjJQ2G7IrjtoKuQWQ8g8j512kawzjsQpplhQRlPAbQzxdmla6+i4u4YOwAAQRAREjB2mtJjlNL2wKtL21HVSMddhUzOXorNG88VAEeG08Bty/iMaIeBCMV+a6wOXRBE9vymytLZoUIItbUWG9r0g+1IGXfIVehAtR1cAfA0cCK/DraVKkMRiQoAAABsm+YeZ+zEpEtDqDY/iR2MCYYIoSZar5lsyvBcWJjAyNjMqNskpBOMHGjeYVaB94BxBcABWou3XVa0RYsWfvrpF4SQgXsPuOiC85q3GQVBkNVYnMlYN01Tcbmfe+75zz//eu+Be7326guC5IkV9MW2GWo7HkCGpZIsywChpGLhFAAICLFtuyOtAgdXABytV6aN5E2bNr/z7lSM8WGHHXLxhec3MyVVEMUan++36d9Gmp8QQozx6NEH9ujREwBQUrJr2bLlbk2bO2/Bps1bpAiGNcZbUFRUePCE8SDzE8KbeJBmNhe1ZevWYCCEBJRwNTCEhBCXpvXs1bMjrQIHVwCdkg6ozXxwWZZzc3Mwxh6PB+yhq1MoKyu/8677DMMUBFQ3oAqZpvHqKy/06bsXAFgSJUWRs3Oy//e/H1959fXc3FyMCaydxwsDgeD48WMzL3raiAeAEHr0sad+//1PjyfG1MnwIzGDMwihYDA4buzot95+vays/I477zVNqwOsAgdXAKAzdgO3JT8AY4wxjmcWCoRQVVUIoSSxcVSUEIoQRAgRghFi4WlKCHG5XHl5ebm5OZZls1eWJElRlKwsT2feZ4FAoLKy0rbtyLtNAUB1N5ZSahgGodGVAgihQCDoDwTCq4AQ4qvAwRUAt04yFL7AjlNcXPTC889QQp5+9rmlS5fvt9++/735RgDAfvvti5AEgANgra16/nlnn3TicS5P1uuvvf7Bh5/k5ubce8+d++23b1OFRp1h2SmlI4YPgxBqmkbrFAAFAEFkWuaiRUscx5Ek6cBRIxVFJbQBuwNEyNCN/fffFzt2cXHRiy88QwntIKvADzVXAG2gG5jUNtPXscOk67oNuwKEkJh+ABtCQghxu90HH3IoAODNt9+xLCsrK+vQiYcCIJXu2vbD998ec+wxEAD2zKLCgl69ewGo5OXlOQ4GAPTp02uvAYOIE8IYZ1wO0PpeoPpVoBkOSxNCbrj+mqjaTUqpIEmlu3cfc+zJhmFomvbYow917d4d21bjKk9KKcFsFSa271VI6xGrvea0N1wBxL89w4ct8tSl47qtGkuiKEiKGwASg43AMTF2AICEEEcPUAowxiydiG179ZoVl11+zdat2z7/9AO3282Yrm3HAbquqKLjOOzTW5ZFiGlZliAIrRHia7wQrUAH1Fi/snn0BJPI5xDHZtU+Tb1Ix1mFNF5zD4ArgPjdxIy2zLQtNghCqSLJ69dvvOvOO6PeGQTQwc65Z5+5/+Ahlmmw0AGEtZ0BEELbtvv27denT68NGza++dY73bp1RYJA65wGEM1fBlup/ZLG5gBpk6E2AAASXTIApmkKgtB0t1fHWIX03UruAXAFEE/sh1kmdf+n1z+ltA1WxFFKJUnctWv3e+9/0JiFxrLMCePHDR46klIdAKhoLgAQazQVBEHVNACVyy656J9/5s1fsDB7XZbb7WZ2LutLaih6hNbqv6+vhG+wIm2Qs4Tc+H//HTli+CWXXFxY1N2xAo7jNLbW2/EqhE9BWkNAkHsAXAHEGftpHKNsRByV6uu2OMJbEASv19tYJFmWLIoiABRCQAh5bvLzO0t2bd26ze1279i+4+b/3jZ4//3PPfecUaMOmDdvPnawUEdCYNs2FOxwrNlxHNs2McatMsAExl6RtrUIECLDMBcvXjZ33oIff/r10kkXnn76Kaor29L9FFAm7llwvx2vAqWZOGKU9x1wBZCYbQjrWNpgozLx1F23SSZQBKFpWfvvv9+NN1xLaeP6dDpo0N7Y1gVBsG37y6++Xb58ZVFRvqIo5RUVb7wx5dhjjrrwokvOPuuMv/76W5ZlSqmmaYsWL3nyqcmiKJaWlnm9HozxAw88opvmxReef/4FFxkhX2Zj0HU0xLC23pfSNtqZhBCigKqKWlpaetc993/2xVdXX3X5UUf/GwBo6no4G9+OVwGm+Yi1l2EPXAG0OUVAMzGprnFhR6uniFkfaV5e7sGHHBYrCQyIYzqOwxqUunXrEggEMHYsy5ZluU+f3l26FFNqTRg/5qSTjt+yZduyZctVVfX5aubNW4AQ1FwuTVUppavWrN2xc+e/Dj8MZITBuOGviLY6IWjk8LV+oh5igrNUzw3XX/3lV9+sWLEqOzt71ao1V19z4xGHT/zvLf8ZMGBvU/ezp7bjVaAZmL1KeesxnwjWDoqTKaWYkjZCS+s4jm0GTD3Gl+M4rEdJFMXXXnlh2q/fDxq0T01NzYABe02f9uMD999tm4bH43n55Rf22WegYZiiKHTpUnzssUedeOLx/fv2tSwbQjhm9EGnn3ryPnsPAACn+yOzYHpzs9Tb5CpAADDGp596yqeffHzVlZfrugEhyMry/jrtt9NPP+ubr7+SFQ1jLAhCx1gF3gzAPYBO1zQCo64IbTsZyHgYIhljhCAILG2QnZ2FEGIawjbN0tIyURQkURo+bMirLz8vKd7HH3vk+Rde1rT8//zf9SNGHmibQdsMZSDyQEl0mpe2h1UAEPpqanr17n3b7bdPmDD2oYceX7lqVXZWtj8QFEUhPB2+Y6xCJpr7OSs09wDinyCd7q8Ytid22teNchzHcRxm1rEco2XZAABBQIZh7ty5C0KYX5AviLJt25FBAEIIAHERTqQEGDuNbc/wQkTkCtvcKgiCQAnWg75x4w/+9JMPrrj8El+N787b/nvscSeZRpBV9bTfVYAZPGvcA+AeQIIDq2kscqBUXUf8CyLEdil27HbHHRQ5aUTTNIBUy/BBQdq8ZXVFRQUAoGeP7hAphPhb8X2GbyyEMFzrFbHKFFAAkdA2VwFCKAiCEfK73a477rxt4sRDRwwb4ljBsAfQfleBgnQesYjrWjXAPQCuAPY0ob1OLKQ7NVVXcUQpFQTEGnkc7GCMkYDSvU0dB0e9G4yx4zi4rgeVUuo4TtO2IRRFAUKoaCoAsiSKlAJK6bLlK9atW3/YxENz1OwZM2ZVV1e73Z59B+0DQKtF1SEEGGMHO6wJShDEBtNhaX1FioAyvQqJugKOYwPHHjN2rG3qlOJw55eiaQBI7WkVRDF6Rm86j1ubrrrjCqCN1f7ATFoJTAdAKNRVRRPL1DWXJ61bFUKouXNifisry1vXCyYpWnYzL2KbAcu2N2zYuGbNul27S71ez/r168+/4BLdMH775XtRFD/7/EuEULduXUaNGkkcPZMzp6I+rmWGautZEYS1A1hi1d2jjK5C0o3Bph5EdS4jAMBuj6sAUSZN8Yjabu4BcAWQwHzw9Pql4YdEUYQIUkIJobZlyIoqCEI6yiUY1YxlWVPeeSUUCkWKA0KIKKlr1qxixMJbtmx98YXJMWs2CCGSJF111VWfffb5vfc/LIoi60iqrvbpupGdnRUMht6a8u6mTVswxkcd+a/8wu626RdFMXL0NkIIAIElHtNXGQIhxNixLZMQSillHkDD6k9m/lNAqSBkaBVAi5sDwk6bqmV/8uk7DzzwqCAK7WkVRLGu+SLdkVbYsB+MgyuAPRTlwPoCZZD+MBAAlBBRlCVRMU2dEEIRNI2Qy52Vpv2KELJs+6WXXi0tK5MkKeLYQ0qJoihutxtCsH37jieefCbmYXYcx+v1Xn7pxUXFRT5fjdvtcrlcWVnevn377rPP3iOGD33n3fe/+PJrSRJ79uh+wfnnPfboIytXrVIVRRCFDRs2er0eSumTTz2bnZWNsXPTTdfvu+8gyzTTFJ0w9VCYEF9RNEmSG7V41CYBRClzq5DCbqrCggJfTY3LpbWnVRBrV4FmqAkgnPDh4AqgeeufUpBR9xRQSpEgKKpqmrrjYEkULNNAgqiqrswWTVMIkWGaoZDOrgUBNdMtbJjWfvsOuvyySXsPHLDPoL379e3j9XplNeuuO2+f+sHHTL489NB93Xr0+OPPP+bOXeB2uzDGsixLkhQKhWbMmIUxoYBeeOF5AIqUGikXPRBCwwhZlgEhYjkPRdUgEgjGjUUBJaBtrAIIR/wZ9tAnTKz99ht0+WWTBg7YqwOsQnptO8I9AK4A2uA0MAgBAIrqgjXVlFJMiICQEQoihGRZa0zGAFo+/F2SrrnmyqgQUEKvwOZVFRUVPfTwgwCIANjEsR3Hsa3QxImHfPX1twihp5567OBDDjOC1fvvtx+EUFVUUlurQgCACEHWfer1eGL2G7f4piLL0o1QEEKIMaGUQIgUVaujBotNTJOxVdijTVBd7fP5fBiTZmo0IYSObXfp0uXBhx7oIKuQCf4/jkgHktKOOtoQRIQ1w0Vy7DgRUnsKCCEAQD1YrYd8ECKIUHGX3kgQaJgeMs2VoJH5hoqyHboeFEVRVWTmHKuaW9FcINXxWQihKLd0CqBjBdgNZKFnBkqJrGZ//eVnRcVFY8cdYoR8goAwxs28/2YojluSKTX0kKkHWUzPMC3HcTSXO7+we4x3UrcirKSmvHSHkZFVaIaGz+8PPPf8S7oeUjXthuuuzs7OZl1dzajk9rMKnvzCbvXvJBMpgNr3QzDevWsLJYRSormyNXcOADRMj8qMIfZnFGEqiMiacAXQoRUARMXdeiMoZLz8gyIkGHqwomwHAFCWJEkSKKWAUklRFdUtCEKYtAykqIGrpc6jKDbR7UlkzQUANXU9fJzi5odJgdTBGJt60LIMdoxtG1u2DQDNL+yuamw0Cmwjq9CshlbrFK2RxC1q06uguklmPSqWbSaEKwAeAoon/gMzrxQhIURRXYrmNoIBy3EQgoKAKACWaTi2JSuaJKtss4IIBsuUi+9UDN5Aph6KLFZJr5FRdzQpBYRgy9Rt0yCEsDOMMbEchxDicnsV1cX0/R5XQdU8oaA/A6vQjDg29SBoWPPTcVYh49KflwBxBdDG8wC1yMkpLLcsx7FNy1YUWUCsLJ0aetA0dFEURUkWBBFAxKK3bXZkfGYCJoBSQimgBGPHsW0H27RO6EAIMaGmZVNCJEnOyimI/1Wzcgpsy2zdVQibnEnfxja4CtmJrEI6mjw5uAJou8YCpUQU5dyCLhWlOwghhmEpiiwKkIV3AaC2bdl1w8E7qk/aklhf2HOHEDqYmqZFKUEI5RZ0kUSZUByPsKaUSHwV0rMKYtyr0OEHr3IF0MbFf6tsFkgoVhQtN79LVcUujLFpWlQWRUGAENQJIJAJj77duWwREVtKgeVg27IJIaIg5hZ0URStLvRP41wFma9C6lZBEMS8hFchXbP+OLgCiCcABFujNo0CAAnBmssjij0qy3dZlmFZ1EFYEkXGF8RlTtOVtJBS4DjEdhxMCCVYltXcgq6yrETIHRhHYSAFAFK+CuldhUxXZXIOCK4AEjIWSCtty1odIEpqQVF3X3WFHvI7jsPK0gUBIVTXn8WprVhYFwIAgIMJIRhjwoQOQoLLk5Odk48EsaHVSeOTCXwVUrMKbk9OVuxVyLRAppz6niuABA1zmvaZwLF/EQUAUoohEvLyu5ieLH9NtWkEHcd2HFauxp1Z0HhSMaWE1XGqrixvVo6saBTUtjtFcW83e/MjryGlGApCXn4xX4XkVkFRXISSulWgidz8FF9DwH02rgCSyQNniqskxoOUBaPzC1XLNE0jaJq6bZmEEkABbZ1aujYYdkAQAoSQJLsURVNUt6yoLJfbtI8V5yrT2qQwoI1Xobbyha9C3SqA6FVQWDYlaku31hHjOQCuAJIb15hWw2TPT2YiRlZURdUIIRjbjuMQjDF2AJc+EAmCKAiCIIiCKCGI6qz+mHG2hG9++Lp+FRSNUIIdG2OHYOzwVQAAQCQKIhQEka0CQnVUEzQlNz9F1xxcASQWBKKREiCN13E8mbJpqhCIgiSKMqzLuHFEVCBSQnBj0d3ymx++rl8FURIlmZeBRldD0dp2gEh6pVTd/BZf81XiCiCJYe0w5uzwNFzH8+TalCOlgAKSYQOqzV7D2Lcx5TcfNpR3lAJYN+WcLwSkgMKI0YtpvPktuubgCiDuyH+mqOAS/UGayRPTTq4pjOjfSOfN5wsR85o2Woh03/wkhgJzNAIvjWqOKC/CSEnHdcZ+Eb/mN7/T33wO7gEkzweR4fIffs1vPr/5IOXD9zi4B5BEDiDd1xn7Rfya3/xOfvM5uAfQbtoA+DW/+fzmp+qa6wDuASQm+7n5yc1Pft2hbH8eEuIeAM8B8Gt+83kOgIN7AKCZ0D8HBwef9MEVQGfbH5HWSbqvM/aL+DW/+Z385te3iHDwEFA8Y+PaVAswv+Y3n9/8FrYAQ+4BcAUQjwfQvmZH1L9bznfLkcnJL+30mHBwBbBHPZBJusJEf7CeWrcOEACEEEIIIshZ4uJfY8hFQuKjUikj+MeYUgARrJ8AnP6d35JrLv+5AkhANoRzAW2tIIJSSgkBAAqiIElSeHtTik3DtG2HUMLHFXKkaeQvgkiURFVRoCSHd6XjONjBAFCIEFMGbbENgHK7iCuAOOuAIA3Pj2gjtj+glBACEZIlCUAEALBta8eOHevXb9i6deu2bdu3btteUlJSXe2zbRtjB1DuCXCkmB5dEARJkrKzs7p27dqrZ4+ePXv26tWzf79+XboWK6rKJhhZtk0JQQiFmbLbyjQASLnDxxVAnIMAIASkjdj+lFBKqSRLElIAACUlOxcvXjJ//oLlK1Zu3LAxEAyGQiFCiChJbDAK56jnSBvpPwCA7txZsnz5Ctu2EUIul8vlcvXv32///fcbOXL4ASNHFBd3BQAQ4ti2DQAMD85s3TYAWOvWczRmvOyg4YL6MSER4XIAACGE/ckeIYQAAPVgtR7yQYggREVdeyGIwkVjMIJjOPXX4UB0oydQQAmhEAJZVgEAVZUVf/3992/T/5g3d35ZebllWbIsy7KMEBIEAUJASIPPy8GR1gQwQpBSgDEmhFiWxTZkYWHhgaMOOOrIf48dOzo7JxcAYFkGpRQhVDs6Po6dn6ZrACEhuLRkK6WEUqK5sjV3DgAUodo8BkIIAMD+DCc2wjN/OqpVxRVAbAVAM5Qyil2bwN6bomgAgNWrV33zzXe//DJt0+bNhBBN00RRrJu6R7nE52j1xAADJcR2HF03BEHo27f3EYdPPOGEE/bdd18AgGnqEECIYCtW5UAACSWlu7ZSwhUAVwBxKQCYmYBT1NsmhKiqCgBcumTJe1M/nDbtt6qqalVVFEWBELJ3zuUORxvNEiNEKTVN0zDMnJycww8/9Pzzzhs+fBgAwDB0VJclBhk6Xw1qvggl3APgCqBNeQANQAiRRAkJ4qaNG996+51vvv3O7w+43S5RFBOX+5RTYXC01t5g8tRxnGAw5PG4jz/u2Esvvbh//71YboAJ2cy3eHIFwBVAG1UAlAJKiaJoPl/1e+9PnTr1o927d7vdHlEU4hT9HXubcrTZk7VHNYAxDgQCRUVF555z1gUXnJebm2eaBoIAQJTJKBBXAFwBtFEFQAgRBEEU5d9///2ZZyYvW75C0zRZlpsX/eEdyT4FxthxHIwxpYSwkeUcHCkFQghCJAiCKIqCIIRF5x5zUYIgWLath0L77bfvTTdef8QRR2DHdrAjIES5AuAKoDMngQnGiqqYpvXc8y9OmfKu4zgul6sZ0c+2JiHEcRzbsgzLtC3LcezwJ6objR5mvoKJeP3cgeAhoKjNQCNq6iGAICwuRVGSZEmRFVlWRFGsbQFret8ihEKhkCCKF15w3o03XKtpLtMwkIC4AgC8D6BzghCsqNr27dvuve+Bab/97vV4JEnCGDdj8tu2peu6ruuWbVGMKaUAQlhfiwEbkdpxqc6RAk1BG/4DO9hxHEMP+SFEgqDIiqIomuaSJIn5BI0NMoyxpmmE0Ndee2PtmrX3339Pr169TVPPTEqAe8ScDrqNSX9MFEVbuGDBRRdf+tv0P3Kys5lp35To1w29vLxs9+5dVVWVhq5TQiBCiHniiAl8COvafymMGIdEGxHjcgAAIRQEQRAEnjiJISxpRDctBBSGL2v/gAiiuu1HCdFDoeqqytLSXeXlZbquN2UyE0IgBNnZ2X/8+fdFF1/6z5x/FEWLuef5pA8eAmq1EBBMf3qKEKIo2rRff7319rtqampcLldMw5/1hOm6Hgj4DUOnhCKEGhr3kAIKIWxm8Gnk02lnOBkUQAggQqyJOsYHpAAi6NhOKBQCgLpcLkmSCGnimRBCBFlipUPeq1jbgTZnNdftNEppbc9ixLcIIRBBVVU9Hq+muWJ6AwAAQRBCId3r9Tz88P1HH3V0RvwASHkIiIeA4lEdYXGaRttf1X74/vtbb7/Ltu0mpT+ElmX6fL5QKAgoQAhBAYabaGqFPgwbZYzBtPbfDbvgQax5Bx3XY4aQEGIZIUmSRVFoLIAggpZld+lSfPTRRyMEf/zxp507d8qyHOOZEDoY24YlyzJCQjt3o2B8j9UruqiNRGs1IrtNtSIRUsiUAduESECAAj2k67rucrmzsrIVRWl8YzHGLpcW0vX/3nK7bVknnHBiunUAjIpicXAF0JT4oJGnINX0VEz6f/fdd7fdfhchRJblxtIfQogxrqnxBQJ+wqi1IsNBYaI3COo77CGMkO+0LiLUUJbDWKeetiuPGcI9DG2AkBDs8biHDRu3ZvWasrIyURQjBRBEyLat7t26vfTSC+PGjQMAnHzSyVdfc822bdtlWaYR4Qgm/Qvy8wftO2jp0qV+v19AQmyPGYY3THuTM7DxRoARV+F/URA2NuoUQ62hxAgd6rYlc7lYajcUChqG7vF4srJyBCH61mGMZUmyHef2O+5xMD7l5FNMU2csLOk4ehTyOBDgOYB4Ka8aTC1KyTWT/oQoqvbHH3/cede9hBBJkhoHQCGEpmmWl5XW+HzM8A+HX2GE3K9L/IL6/yL+gsxAgxGt+rA2QwAbi4AYX7ANfsFab7127EHM5yCELMu+7NJLv/3m69vvuK3200a+CIS27RxyyCEHHHBAZWVlZWXl8OHDDps40XEcGPVqAFBKb7nlv99+8/WVV15pWzZs6r0BCBGEELG30DbvXuyFjrERGu6XiD9gxN6rKwgCtXswrBtgfSIKIQQoqPHVlJWVmqbZOIpCCJFEkRBy370P/vrrr7X5gJQfvfpr7gFwDyBOo4imPuWICVYUbenSpbfedodpWooix0x/Bfx+n68aY4eZUbBB5Kb+EIbptOrr8wAM2/57oLtuy6YobfIOOo4dznkIghiz1wECgCAMBoNVVVX+Gn+tQIv0ACBAdcl2JAjsRQglYSEZRXsWCASqqqqCgQDLtMemlIQAY0IpgRBRSkRRbPpTtGKMDSYV9YMRP0rrHEvK6PVp/T9gdPUxy8FBgARkmWZZaWl2To7H44mhAyTJsqw77rwnLzd35AEH1MaCaDpiQNwD4EngPSaBu/SESAA0dQMB6mx/WVJ27Sq5+JLL16/f4Ha7Y8b9fdU+f001jbT2G4n+hrIfRtGqwGhRT9tFhGcPLUUQYscpKiq67bZbKyrKn3n6WdOyIEIxdQClVBCE3r1779y5U9f1qOADhNBxnPz8/CefeOzwww6jAPz551//veXW3bt3S5IU9UyMsaqq3bt337p1a62LEDNmSIgsSTfceH3Xrl0ff/zJnTt3Rr1UvB+zLfYHNAhq0RjZAgooiEgHU0BBBOlnrU/NOlSysrKzc3Jitpjput6nT++333ytR8+elmXW64CUhYMgJbh01zaeBOYKID4FkDrTg1XrE0JvuOGmn3/+NTs7u7H0p5T6qqv8fj8LJEQa6xHx/EgDPuZf7TLQCSHE2DFNS1EUQUCN770goGAweMzRx3z66ccVFRXHHX/CihUrNE3DOGbVLKCUWpYtSYw2Ncavs207Ozvr4AkTIIJ//TWjurpKlmVCGieBASHUtm1Zlho6Eg3em24Yew/c+7vvvulSXHze+Rd8/fXXbre78XuDEBBCTNOUZVkQRDbLs70dvwaqgEbPiww/DCNawuo1AyXU4/Hm5OY2lqeCINTU1Bx++MTnn3tWkiRKCUxtMQZXALEg3HfffZ2ZyYRVLzi24dgmW3W3NxtClMrgIwWUUkVWX3nllfenfhhT+gMAqqoq/QE/QkKk9If1/9fG80H4EtTHn+ti+zBKD7SR0H04gA/qm9bqn4AQxNjJzc0bP35cZWWFYZgCi301iMYDhFBlZWUwGPx12rQ///wLIVTrIjX6dQAACBET2XWHOeoJVBQF07SWLF2ycuVKSokkyZTSWM8ECCHW3BTrpWrfmyAIvpqampqaRQsXffvtd45j1z0/6mMSr9czYcIEv98fDAYFQWiUnmjuRrVi7iBmpgDUpwnqmwQaCE7YIIDJvm2aBiFYVbUokUop1TRt1arVgojGjxvPwn0pzQFAQGkwUMN6HCRJlWQVROXIIsQ9VwCdVQF4siFMZQiSUKIo2qyZs+67/yFZlmI+p7q6KhDwC0gIS/L6LG5DNVAnGkCE0I8t7htqhVb8qj1QtT3LjVLPEELLcu69964nn3jCwc5vv02XZYXSqPQ0gFDQdf33P/9cMH8BQqiuMir2r6tnMKh/JPoJCCFN01RVratVb/KZTb9U/dMIpnPnzv3r7xm2bQuC2PiZCCHDMP7vphtffOF5t8v9yy+/svFtDcVVczeq1b4a66EofVCf+YWNRT+EDYoTEESmZVJCNU1rfBBkWV60aMl+++3Tv/8Ax7ZTKXYhVwCAVwEl4uemovCAAioKgs9X/fgTTxmG0bgYDgDg81X7/TWo3u2oK7uoL+ZpaPLXmzTNi/u2UrdJKXUcByFk21bjg8Tef3VVdWVlZXW1D8by/FlJjiiKXo/b7XaHXYSE3kakzR4mJ8CMTqMJbynuCVlAEKDb7fa63aIoAkBj/SyFEPpqfOXl5ZVVlXXuC20cm2JEypTStiRzmlYJkQ5npEMQLlGrKxcK55MFKAQCfp+vurFxhhAyDPPJp56trCgXJbF2NndqyvB4CRDPAWQ8B8DqPp+dPPm5515sHPyBEAYCgcrKclZBGFlqHWFzwBhx/z1F/OOo9cmcdMEYX3HF5ePGjXn88SeXLl2mqkpUtJ2VgvTq1Wvz5s2EYAhROjLMUTsh9mSryIm1qU7VUkoQEvr06b1t23bLsqL6nlgidL/99rvzztvn/jP3xZdeZjGiNsEQ11xvA40sn46VD6gdJtwgQwwAISQvL9/j8UbdZBZPu+bqK/578831nQE8B8A9gDY/MSNG8EeWlY0bN3z44SeM4zO60dc0fb6qeu8TRFD6RMT6QaTV38AJaCriD+OI/6RLwkY9zgacnXvO2ccec+yE8eN13Wgs35nNu2bNGkJIyqU/QogQEgwG/f6A3x8wTTPmc2zbDgQCNX5/KBTy+/1+v9+yrNQeewgRpXTNmrUxh6IwBTBu7NhjjznmvPPO1TSNENLUG2jqhqfMxo9h8sPmswIRPhNs2DQW6QoAWL+Toa+6unF/ACHEpWmffPLZmjWrZVkhlHA6OMD7ADLu8JKUlF1DBN94462ysrLG5j8hpKq6CmMcbvWqL/eBUSX/IKoOqKmKoNaq4bFtG1AgyVKkiReuyNR1/bHHnhg+fNh3//uf2+2K2f2AIFRVNbW8YExohUK61+s+9thjunTpAgFYsWLlrFmzBEGIlAeGYfTo0eOwiYcOGjTI7Xbrur5x48Y//vxrzZo14QxwqqCqKm1cbwQAxtjj8fz4449du3ZZsmRpKBRqqpYUQWg7DiFEliQAM+nEw4aMIrShcwDr++jrG4fZhoAAUtjgorYzpqqqqrCwMNyQwfaMJEkVFZVvvjnl8ccfgSmbHsyNXR4CijcE1PIkMCWEyIq6YsWKs8+5ICbJTHV1dU1NNUKoQbQnRsNXLNGfrNxPteUPKKWO7RQXF4uSWFJSUutK0+g6csM0KKGSJDUl1NIhrAgmpmWNGD78//7vpiOP/Der53n77bdvvvkWWZEpoWFeoBNOOO6O22/v16+fKIphcVxaWvryyy+//vqbDSgo0q9KbduGCKqKGi366hbPMq3CokJN03buLKGERHFdtIadTBuGgKIeoTHDQeyCEJKVlZWTkxfrI9B333lr5MiRpmGkgCYIAkoIDwFxDyDOHU1b1oBS6zW/++5Uv98fZf6z4E8wGIAIRVa6NTb+o67jEf0wwX+3vH7/ggsvuGTSxYqqfv7Z5y+8+BImGCIYJblcLne9Gk7/WWKhp6zs7LPPPuuqq67s3q2bYRjBYNDj9liWXRsfgwAhqOvGmDGjn3j88by8PMuyyssrKioqcnNzcnJy8vPz77777t2lZZ988mltBA+mPfIoybKsKGFLJTraAqFlWSefcvJ1117j9Xp/+eXXJ558ilWUpkoHwMbNXvF1C0fY/vWPRLoClIYfDHflQoRQMBDUNJesqJE6RBAEn6/m/akfDh8+HMLIFuMWHEkO7hbFPz8oMq6e0DUAkBAiy8rKlSt++XVa46ZfSmmNv4ZgB0WW/MeKAUXlfyNLgGKHbxsz+aQt9M9i1iNHjrj1lv/26tWrID//huuv/9cRR+ghXUBC42R44nPtW6QALMuaNOnihx58oFvXrr9Om7ZkyRJN0+qqa+uUBAWSJF16ySVFRUUY43Xr1k+65NLjjj/hvAsuWLp0qeM4giCcduqpbrcbE5yZOBvzSpsaC2FZVr9+/e655+4BAwZkZ2dfeuklZ55xuq7rKbVPo6P/keWfkZRCMX8wqkg0skwoyqQOVwsRgv01NaARVZzb7Zo+/Y9lS5fKskoJAS04klz6cwWQkDcLKJvTntQXZH9C9MUXX1dXV4ejCuHtbxiGruuQScmmpX902Q+MPncwqiUMpl7K71HI9uvXz+12BwKBUCgEEdx7n72bmmiW8RAg7dKlS2Vl5f0PPHjRRZNWrFipKEqUYHUcp6CgIDs7a9v27dXVvnfffW/69Om6rs+aOfuzzz4XRRFjXFhYmJubix3c6jEARmLRq1fPLG9WTU2NaZqWZQ4cOFBIaQhoz7oBRnSBxdhtkc1g9a0AzekAJOiGbhjRakwUxZoa/5dffVNfTtyCL04GzUNA8adu60jVkvI3KQCyJFdUlE3//Q9WyxElmQIBPwAEQiEiqBM7/xvFBxEdx8kUsVvMsR6svGfJkqUlJSXdu3cnhAQC/rlz50qynJkZT6C56lsgSdLvv//++edfzJgxAwAgK9F0/5RSASGfz3fDjf/ndrs0Tdu+Y0dWVpYgCIqiKIpaxwjt2KntSGqBTpMkae3adVu2bNl774GWZWJM//nnH4Jx4wWCmUgO146egLRxdAhCGJa5DcJB9ReMb4vNsaAgEPCrqtZogym///HXlbtKiouLHMeuS8UkxcjVFJEfVwAc0QRXjTZ0/NcQAIwxktU///x7y5atHo+HNKSYNwzdNA0UKf0haFL6Nyn6MyePmhIllFJFUVavWn3bbbeff/75mqZ99tlnM2fOUlW1DVQWUFEUf/jhR0KI1+vVdZ0S2pRNvWvXLhaeYjlqQzcKCwuPO+4YVsK0bt36yspKMXNW9h4UwI4dO2659bZLLpmUl5v7/fc/fPPtd5qmxVTPCKGMvOc6Q76+2j/C9q+vw4DROqCWPw4CQBFEhmkahhH5WSilsixv3779z7/+OuvMswi2BKFehid6PLkHwBVAAnUySZeeUQAgQoTg3//4s3EdN6UgGAwQQgWhQY1/AtI/s3TOrC5FURSMcdRomlqRpMi///HnjJmzEEKGaaqKAtpGXRkTHywb3IwchBBKkhTu/zdNU3Opd9xx+8iRIzHGwWDw008/dRwnc8VLe/pQiqLMmzd/0aJFoijquq4oSpSGZsskiqJpmpIo0szO6oE0hivQhA5oUBtKMQ2GAqqqNv7hv/78+/RTT0UCoi1z67kHAHgOIM4yuJZsFVmWd+/eNW/egsbxH8exDcMUEGxQPQHiKP5pIg2Q3s0BoWXZvXr2nPzsM3fdeUfjXjYmkzRNY4rBpWns0KI6NNPHtMfnpCqhGt/TKABA1/WcnJwnn3zivHPPcRxHkqVXX33t77//zqRPgyLQ1LvVNFUQBEKIy+VCkeF2CJmGuO3WW1584fm+ffpYsTrO0uwNwEYpV9jwPYIGkc+6bwkImobpOHaUH6Np2oKFi7Zv3y5JUtKLQLkHwBVASjsjm/zCGEMozJ+/sLy8XJTEKH55w9AJxhHUblF/gKakf6vMcYEIWZY5cO+Bp516yimnnJyXl+dgHHOuU6TtyQznUCgUDAZjRs9Z2234OU3y7GfyGCCk63q/vn1ffOGF0087jbk7Tz359PMvvMiY3TKgANhN0HU9GAwGg6GQroOm+UXCHc60UTdZTk7OqaeecsopJw8aNCjmHK7MBIWa1gExaU0ggJBgbBhG5FMppaIolldUzl+wCEKBEpw0HyEHDwFlonOc0cnMn7/AsiyP2+0AHLmbDcOAMHboH8SKAmVM+scM9GOMNU2bN2/+rbfdUV5RUVJSIjcdCWHnNhgMFhcVnXDCCTk52Yqizpg5488//wq7Dkxm+f3+gQMGHHvcsbIkiZL0yy+/LFq0WNPUWO2xGZL+oZA+fPiwZ55+aujQwY6DKyoqHn740U8+/VQUxcxE0hFClmURQo866sghg4cQSmpqaj744MNm8s+N3xUTl2VlZffce19xUdGsWbM0l4sQHH9eJ6U6ICocBCPaAmrL+qOSARACXdfdbk+Uy+DY9oKFC0855SQIeRSHK4BMSP7kt5koCKZpLFu+QlEU3FCiOY5jWxaje28q+BPlDMA053trY7FRodkI6SAIgt/vf/2NNyCEjcPNUdlUQvDhhx/+fzfdOHr0QYQQRVHEZ8Wff/7F6/WydIhpmqIonn32WTfeeMOgffZxHEeW5dLS0jlz/nG73YQ46bCpw6OTGxPpUAAQhIZhDBs29MUXnt9nn72xg9euW3/nnXf98ccfbndt81rj25LyJQgGg7169bru2mvOPudst8slCMK27ds//fQzy7JYtCehV/v6629YCkSMaBCL/BSUUIjS+KHq/YAGr84qf5qoBaIAIOTYtoMdSZSi0h4rVqwMBgMtIwtp0bnmCqCzxX5ockFnQZJ2btu2ZctWSZIiXwRCZNkWIQSihtNmYlf5pLjIs5k4ACNi01QVExImKYt8viiKkiSFIw+x+JwhIaSoqOjyyy698MILc3NzQqGQaZqSJIUNWBYa2muvvW684frTTjtVlmW/308IEUUxHAJKebAizPMemWkIpx+YBLIsq1vXbo888tCgQftYlrVs2bIbbrhp+YoVbrc7nD0O/3g63iGrNTr1lFNuuumGIUOGME46RVEMQ0+OhwBC6HK5wn3XkT/LVkGSJEEQwlxD8XsYyXoCkccARDIH0chHIAAUEkJsy5YlObIWSBSlrVu37dq1a6/+e5mOCRFswbnm4DmAtFkKlFIIhc2bNodCoUbd+dQ2TVo/lxruMfjTEg0AG6Jp6Q8ty+7Ro8fTTz/14AP35eTkxKpcarI3NQzTNC+5ZNKNN97g8bi/+9//VqxYoapq4wTvPXffdc45Z5um+eGHH5WWlcmynNYefdM0WTidZRrYgyz9wDIQ7MErrrh8zOiDDMOoqKh49LHHN2/Z0rVrV7fb7fF4vF6v1+tNXx6VdQUOHrz/889PHjJkyOIlS7777n9skmVLbkvMvms24tjr9d53793PTX6mT+/ejSmpk9hCcRaJNk4CA9iIAQUACqhlmY0mPEPDMDZv2gIgakEql3sA3ANIwFhIygMgFACwbdt2Xdej+H8opbbjNBg2GSPfG0XzD1No6Tdd5Wn169v3hBOOr6mpmfLOe2VlZcnVvBcWFpaUlDz55FMff/Lp889NHjZsWJRIEgShqLho1erVDz308B9//PnLzz/WSp/0yH/Hcc4775wRw4frukEoGTF8uGEYhJDRow966sknEEKSLL333lTDME4++UTDMFk0+vrrrr3pxhujPv499967dOmyNNUCYYyzs7MhBB999PF9DzwwdvToE088wbbtdFB2O45TWFh4/PHHFxQUfPLJZ2vWro0qu4xnayV+E8KRn6jD1Sj+BAGEyLbtKCsEIUHXg1u3bWuZX8LNf64A0kwdzrbYzpJdjStbCMaO40RM/msU+4k2/WFaRX+d9KGqqi5ctOj2O+4MBoObNm2SZTnhM0apLMu//PLLlCnvzJs3T1VVWY6RKxYEYcqUd2bPnrNmzZqioqK0Tjthwu64Y4/797//FSlqIQQjR44cOXIke2TO7H+YvS8IiGDi6eHp0aN741fLycnFsbptU1KoKorirl27r73uhh9//KmiouKIww4D6eqOJpIkbdu27e577s3Ozp47b56maUnwdtSmTxK6FQ3vXZRCqG8LABQAiLFDabhPvvb5GDslJbtaJsW5+c8VQJp3ChQQpXjr1m2SJEU1AGNKKCUoBrVnjNwvgGkX/eHPihAKBoNvvz0FANBMmrf52yUIwo8//kQpzcrKchyHxKK/xhh//PEnoijm5OSkfNhWYwiCsGjx4pycnGAwGNlwUNccQBVF2b17t9/vnzlzliiKlDKecBprYnN1Cuk2Gzd2rVmzZsmSpR6PW1W1tLJoML342WefUwoURW5JaCthNQAbZsSis8F1hceQEkIxxoJQ74YSQkVR2r5jByVOZtsauALolOI/xlDa+E4zQsi2rPKK8sbmLXYcQmh9BVDjqUpJBX9SkpYUBIGlDZOWPvG03VJK2QR21libAdaEZ5+dPHnyc6C20jCKFaC+AOass8+JR0ynT2NBCN3uFt3/pFPEaaIJ2XMgKDrIWvddCAChjuPIstJwi6KqqirLspGAKCEA8ngOVwBpi//TFpwH07arqqpRI4MRY9KsgZ+M+Z+Q9GemU0wRkxJZEM+LZJ5Noe7zxsgdhgtg9ih2M9BLxXIkmb0nCe+TluqAhk5AI/q48IQxQDBplAcWqqt9tmOrokp5AIgrgDSzwSWfZsIODgVDCMJGh4REhfobMT8nZv4nJJUopbquAwCYnd55FhMhBGKPoKHhcXgoYpptG9Fbrcg1lMQ+iVsHNHACwjZ/+KfrSHhpzBBiMBjEDobJHlDIdQBXAGk1GNhmJpRYsbo3KY2sQoMtLFVI9HAKgvDvf/0LAPD3jBmsxKKTCLXajxn7w1LQxDzDTgtBEI44/HBRFP/6+2/HceLvgo53RzUnhmE9EVejDjUIoW07zGmDyR1PrgF4H0B6yYDC/OOUNCltYHPxnzjN/0TbggzD2HfQoOefn/z885P3HTQoim6Fg4O5SqZpDhiw1+TJz77wwnODBw9OdJ/E92TYXKwTNudyUUpo2IziZEDcA0hvFwBMuOMkwjmFe7TvY8Z/0pH1rYufVi9ctAgAUJW2gpbGg+1Bw36iWvOtUWNR5IO0s1rizd+ZzIShEEI+X82ixYtkWa6sSmYEQqIrGDMK1PTxibCTKE2GloKLNq4A4iePTdRyoM17mXGZR+mqh9mydeu1114PAKipqUkTtX1t/w4ADsbhFCLG2DRN0zQdx2ETFtmDkbEFx3FM07QsC2MsimIn9E4IIez+mKZp23Z44SzLskwLCQhCJIpCut8DmzZz/fU3IoSqfdXpGoEQTygGNtdW3KioK84efS7YuAJIoGEwcYthzz5DS93RpIWjKIp+v59dpMmWvPLKy4cMHmyaFgBg//32syyLEPLvfx3RpbhIUVRKyTvvvn/kkf/q2aOnZVmCKOTl5dm2jTE+84wzDhg5QlVVXTeenfxcSUlJG5m+kpnASzAYPOTgCeedd65l2Y5j9+3b1zAMSmlWdtZTTz5h27bL5Zo5a9Z7772fTI9e4vskEAgAACQxySVomRu3J8EePmIJn00u/rkCSKwKKBPzI2DiCYDkDiELBKUvkkApPerfR46fML5hxLZB2+2ff8049ZRT+/btE1U5evDBEw4+eAIzQt+e8s727dszIOnaTuTHsqyBe+99xhlnRBrjEEKPx3P22WexRyRJmjLlnczkzJvaJ6kL0EXWAiWbmaUZrO3jCqCT+wIp35Xp5vlxHKdxUXm6Reqcf+YSSgzDjGTfpJQQQlkEtqRk5x9//LF1az/Lqn0OuwmEEEoJQoKu68FgIFOTbNtKkZIkSVu3bv3rr79Z0rXuzgAAKCEEY+J2uxctWpSxLoGmbn7MTdVyJ6BOAzSih2ils8kVAEe6Ng2MpMBNT9CfHby8vLwan480zfSbDkv2yaee2qPhN3fuvOZNMTaht/MoADbW8c8///rzz7+af2Yr3haWvc/Ly/P5fDTlm6oBHfSezgTkAh3wMtCOSiTUUvOfsSycfPJJU99/95xzzs7wqEW4J9Q+BTX/nM5eAtTW7gzbVKefftrU9989/fTT4txUe3gO5HxuXAF0yrgRTb+xNnzYsFGjRo0YOQLyYn+OFGHkiOGjRo0aMXw4l8CAh4A4kpTxLe3/jSuD98abb61ateqfufO4AuBIyaZCCL3y6uuLFi+ZM2eOkKIMzR4Lprmm4QqgnVKJ0mT9hdTwem7evHnd+nWiKElpq/jkAJ2MH2LDhg2rV6+WJEkUxVT3AiRaCER5SQ9XAG0295tApT9sWf1P5IORgl6SJFZG2Rp13Byg3aUf4qkQi7mpmtqBiW6kBDUA5DkErgDSzgcdtjFohLBu/hownpJMSU/LsiK5+JuhZY5iWYh5LMPPYUXoDBmgp+cArUWSWjc6OJKHo5lZDo2/ZZpmWAeke8BDA/M/ohQp/uMJKfcbuAKIO4xTF8iJnA2zh2sKIUjjhPOoQb72kCGDzzrrTEVWvvnm2xkzZzbV4osQchzHsi0EEQAAIiQ18uJZpYdt26IoyrJMCDEMAwCQpim4HK1u9bPxyLIsy7KMMbYsy3Gwoshx8kSxHTh+3LiTTz7JcZxPPv108eIlGSlUrT1iECR8PAHknK9cAcQ5EKyeCo424T/Guq71ANLXClZ/9nr27Pn4Y4/uv//+hJBx48Zec+118+bN1zQtag4lACAUCuXn5Z188kn99+ovCuL6DRvef38qm3Ab2YxaWFh4zNFHjzrwgIKCAsdxtmze8t3//vfPP3NTFPPlaEPS3zTNAQMGHHPM0cOGDvV4PGzc7oyZM6dPn+7z7ZkqCkJkmsawYUOfeOLRHj16QghHjBhx5VVXb9y4MckW7vruGBoH2QqtZd1K8HhCCin3ALgCiG8gGAVJhIDiiDHCFNVljxgxfODAAdXV1ZTS4uLicePGzZ07r/HTHMeZMGHCDTdcN37cOEEQJEmaNWv2hx9+FB5xzkiA+/Xt++STT4wbN0aS5DCRw2mnnfrgQw9/8MGHnaozqzMwT5xw/HH33ntPz549w9qdEHLWWWdO//33O+64a9u2bcwLbKahjxAydsyYbt26+Xw+CGH//v0OOGDkunXrWphAgvEcJdrgKCVyPCnkOQCuAOInDUnE+Afpo/OMeYzLyyssy9Y0zXEcCGBZWVnjCey5ebkXX3ThxRdf3KW4OBQKmabpdrtN04x8GiFEFMUbb7rx0EMP0XW9pGTb8uXLcnJz99t33+zs7LvvunPDhg0zZ86K8i042mYrWTigH3OxanmHBgy85567e/bsaZrm1i1bV61elZOTM3jwYEEQjj7qqJKdO2+97Y541rq0rIxSoCgKizGWl1dkoOwYRs4MSPx4cvEPeCNYnMU5sK1WGbCU7/z5819//Y2KivJAIPDBhx/+9NPPklTvfbOjfvCECbffdltRYeF33/3v+++/lyQpTNETGQseMmTI4YdNNE2zurr69ttvv/DiSeedd/73P/xICMnPzz/jjNPTND+AI4UZXYxxKBQihNi2zfI3MRUAxvjMM8/o168fhLBkV8k111538aRLzzvvgvfee18QBMMwJkyY0KdPb9u26/iImtyB06b99v77U2v8/qqqqjfeeHPO7NkZoPCjyR6xFh1q7gF0Qg8g0wIPJkbMYtv2Cy++9ONPP4mitH79esuyopLAlFC3y7V9+/ZXX3397benXHTRBSeeeGLj80kBOGDkiJycHEmS5s2f/8uv0yRJ2r279Ouvvz7u2GMQQiNHjOjWtdvOkp08ENQ2RT+lNBQKeb3e00477ZhjjrJM69333vv77xmKokStFyFEVRRCyYIFC2RZ/u5//5s5a5bX662orPzq62/OO+9cVVW9Wd7CwsK1a9cryh76Df1+/yOPPvbZ559jTNavW0coTYzFL7NnjPKZwFwBtBUu0NSV8a1atZpSqihKtPSnVJKlxYuXXHTRpAULFxJCZFmJIf0plURx7332EQSBELJhw0bHcRRFUVV1+/YdFRUV3bt379ate9euXbZu29p5KJrbUczHNE1K6fjx466++uqJhx7CAjLDhw87/4ILV65c1VgHQAgnT37ulVdeVRQlFAq5XC5GPlpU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b1CQ7vG4Tz/9NMuyamr8LCbMvAoI0bRpvz3z7LOzZs0WRTE7O6vzkPlACC3bYuUJCCEIwSmnnHzsscfIsqzr+nff/Y9lTeLfUcydYi9ICG6BEE+KcwXClDC1cAXQ8fPiSdrxtIUtYCGv18vYJeMfpS2KYllZeWlpWffu3bKzsyeMH//bb9Mt05Rl+bCJE0VRNE1TVVVVVQihnaRnWBRFURQ///yLZcuW3X3Xnccff5xlWZZlRbkCUUEkpicEARFCJElSVXX58hUvvfzKV199pes6G9sST1VuR4IgCIZhHHvM0dded50kin379gEQrlq1+o033vh12jRG7h//q4VCIZfLJQiC3+9XFLlFYZykyEA5GQRXAHF5ADRJDwAkEwKCEFJKCL300kvOOfusUEh//Y03/ve/7+M5XSwzuXnz5jlz5px33rk1NTWXXjJJc7mWL19+6CGHnH76acylQAghiDob7UxWlnfjxo2XX3HlxXMu+s//3VRQUMDog5oZ4M6uvR7vrt273nnn3benvFtSstPtdrMST9BZ+fi6dOkycsRw5mtu37596tSpH338ieM48dcWQwhN0zzm6GOuuvJyt8f96WefT5nyTp1VTpNh66KAewBcAaTLA4CA0mTbBxMNASEIQ7r+r38dcc9dd1FABUF48IEHtmzesnTZsngauCAAhJBXX3t9zJgx/fv3s1T1xhuuZ99au3adoshdu3bVdd12nE4ouZiEeumll+fNm3ffvfeMHz8+FArtMUzx2RdfPPvss8uWLVdVNSsrqxMSOEe5mFu2bJn++++aqvXv369Pnz53333XiSee+H//+c/Klavi0QFM+g8aNOjBB+/r0qWLY9t33HH71i1bfvjhR83lIpRmwvqH3APgZaAJDAMASbUBJBMHYiXSB4wcKUpiwB/w1dTk5uYMHrw/4zfec8SDUkWRV61aNemSS7/99ruKiorS0tK1a9c+/cyzt91+u2Gaoij6A37WxAQ6H4Uc42hbsGDhOeee99zzz7OS/6b8BlZW+/prry9cuCg7O1sUxajB9J0NjuMIgvD7H3+ce+75p59x5vHHn/jbb79BCA88cNTdd9/FIpZ7LC1jdaX77bdvQUGBz+cLBIOigA444AAn2XgazeCh5h4AnwycQO4gucSxKIrLli8HAHi8HhYhXb1mbfz1FRgTURTnz59/xpln9ejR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", "/clock-192.png": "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", "/clock-180.png": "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", "/clock-64.png": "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"};
var __hysOrigFetch = worker_default.fetch;
worker_default.fetch = async function (req, env, ctx) {
  try {
    const u = new URL(req.url), p = u.pathname, M = req.method;
    if (p === "/clock.webmanifest" && M === "GET") return new Response(CLOCK_MANIFEST, { headers: { "Content-Type": "application/manifest+json; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
    if (CLOCK_ICONS[p] && M === "GET") return new Response(Uint8Array.from(atob(CLOCK_ICONS[p]), (c) => c.charCodeAt(0)), { headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=86400" } });
    if (p === "/" && (M === "GET" || M === "HEAD") && !u.searchParams.has("view")) return html(EMPLOYEE_HTML);
    if (p === "/classic" && (M === "GET" || M === "HEAD")) return html(EMPLOYEE_HTML);
    if (p === "/clock" && (M === "GET" || M === "HEAD")) return html(HYS_CLOCK_HTML);
    if (p === "/api/hys-approvals" && M === "GET") { await ensureSchema(env); return await hysApprovals(req, env); }
    if (p === "/api/hys-approve" && M === "POST") { await ensureSchema(env); return await hysApprove(req, env); }
    if (p === "/pay" && (M === "GET" || M === "HEAD"))
      return html(EMPLOYEE_HTML.replace("</body>", "<script>(function w(n){var b=document.getElementById('btnPay'),m=document.getElementById('vMain');if(b&&m&&m.style.display==='block'){b.click();}else if(n<75){setTimeout(function(){w(n+1);},200);}})(0);</script></body>"));
    if (p === "/api/sup-payslip" && (M === "GET" || M === "POST")) { await ensureSchema(env); return await hysSupPayslip(req, env); }
    if (p.startsWith("/api/card-register") || p === "/api/verify-id" || p === "/api/id-status" || p === "/api/my-payslips" || p === "/api/hys-report") {
      await ensureSchema(env);
      if (p === "/api/card-register" && M === "POST") return await hysCardRegister(req, env);
      if (p === "/api/verify-id" && M === "POST") return await hysVerifyId(req, env);
      if (p === "/api/hys-report" && M === "POST") return await hysReport(req, env);
      const emp = await currentEmployee(req, env);
      if (p === "/api/id-status") return json({ verified: !!(emp && emp.active && await hysIdVerified(env, emp)) });
      if (p === "/api/my-payslips" && emp && emp.active && !await hysIdVerified(env, emp))
        return json({ error: "看薪資要先核對身分證（限本人拆閱）", needId: true }, 403);
    }
  } catch (e) {
    return json({ error: "伺服器錯誤：" + (e && e.message ? e.message : e) }, 500);
  }
  return __hysOrigFetch.call(worker_default, req, env, ctx);
};
// ===== HYS 打卡鐘 結束 =====
