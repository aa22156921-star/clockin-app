"""從正式版 worker/_worker.js 產生示範版 demo/_worker.js（不含個資、不連真實系統）。
用法：python3 demo/make_demo.py"""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
s = (root / 'worker/_worker.js').read_text(encoding='utf-8')

def esc(t):  # 中文 → \uXXXX（模板字串裡的寫法）
    return ''.join('\\u%04X' % ord(c) if ord(c) > 127 else c for c in t)

def rep(old, new, n=None, both=True):
    global s
    forms = [(old, new)] + ([(esc(old), esc(new))] if both and esc(old) != old else [])
    total = 0
    for o, w in forms:
        total += s.count(o); s = s.replace(o, w)
    assert total and (n is None or total == n), (old[:60], total)

BANNER = '<div style="background:#1F2A44;color:#F3EBD8;text-align:center;font-size:13px;padding:6px 8px;line-height:1.5">示範版・所有員工、案場與打卡紀錄皆為虛構，請勿輸入真實個資</div>'

# 1. 身分證驗證：示範版一律通過，不收任何身分證資料
rep('async function checkId(env, name, idRaw, ip) {', 'async function checkId(env, name, idRaw, ip) {\n  return { name, ok: true };', 1)
# 1b. 不要求填人員資料表（避免朋友輸入手機、生日等個資）
rep('async function profileMissing(env, emp) {', 'async function profileMissing(env, emp) {\n  return false;', 1, both=False)
# 2. 員工綁定畫面：只輸入姓名
rep('placeholder="\\u8EAB\\u5206\\u8B49\\u5B57\\u865F" style="text-transform:uppercase"', 'placeholder="" value="A123456789" style="display:none"', 1, both=False)
s = re.sub(r'(<p class="muted" style="text-align:center;margin:-6px 0 12px;font-size:13px">)[^<]*(</p>)',
           r'\1示範版：輸入任何名字即可，不需要身分證\2', s, count=1)
rep("$('id5').value = ''", "$('id5').value = 'A123456789'", 1, both=False)
rep('<h1 class="big">' + esc('輸入姓名與身分證字號') + '</h1>', '<h1 class="big">' + esc('輸入你的名字') + '</h1>', 1, both=False)
# 3. 每個頁面上方加示範版橫條
for name in ['EMPLOYEE_HTML', 'ADMIN_HTML', 'HYS_CLOCK_HTML']:
    i = s.index('var ' + name + ' = `'); j = s.index('<body', i); k = s.index('>', j) + 1
    s = s[:k] + '\n' + BANNER + s[k:]
# 4. 後台登入：公開示範密碼
rep('<input id="key" type="password" autocomplete="current-password">', '<input id="key" type="text" value="demo2026" autocomplete="off">', 1, both=False)
rep('<div class="msg err" id="loginMsg"></div>', '<div class="muted" style="margin-top:6px">示範密碼：demo2026（已幫你填好，按登入即可）</div><div class="msg err" id="loginMsg"></div>', None, both=False)
# 5. 拿掉程式裡的真實姓名、員編、案場名
rep('陳軒朋、陳虹村', '管理員')
rep('陳軒朋', '管理員'); 
if '陳虹村' in s or esc('陳虹村') in s: rep('陳虹村', '管理員')
rep('var MSG_ADMIN_NOS = ["Q103", "Q070"];', 'var MSG_ADMIN_NOS = ["D001"];', 1, both=False)
s = s.replace('"Q103", "\\u65B0\\u4EBA\\u767B\\u9304#"', '"D001", "\\u65B0\\u4EBA\\u767B\\u9304#"').replace('"Q103", "新人登錄#"', '"D001", "新人登錄#"')
assert 'Q103' not in s and 'Q070' not in s
rep('碧波白', '松濤苑')
# 6. 不連到真實的其他系統
rep("'https://hr-scan.aa22156921.workers.dev/'", "'/admin#demo'", 1, both=False)
rep('https://honyingsecurity.aa22156921.workers.dev/?openExternalBrowser=1', '/', 1, both=False)
# 7. 不跑排程（LINE 佇列、人易對齊）
rep('async scheduled(event, env, ctx) {', 'async scheduled(event, env, ctx) {\n    return demoTick(env);', 1, both=False)
# 7b. 不顯示正式版寫給同仁的「介面更新」公告
rep('<div id="news" role="status" aria-live="polite"></div>', '<div id="news" role="status" aria-live="polite" style="display:none!important"></div>', 1, both=False)
# 8. 示範版的排程：每 15 分鐘補上假員工今天的打卡
s = s.replace('\nexport {', (root / 'demo/demo_tick.js').read_text(encoding='utf-8') + '\nexport {', 1)
assert 'async function demoTick' in s

(root / 'demo/_worker.js').write_text(s, encoding='utf-8')
print('ok', len(s))
