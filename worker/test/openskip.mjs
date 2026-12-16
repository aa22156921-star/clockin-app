// 人易的時間如果只是本人「打開 App」的時間就不當打卡（陳軒朋 12/17）：真的人易打卡照算；rules_cfg.nueipOpenSkip 可關
import { execSync } from 'node:child_process'; import { writeFileSync } from 'node:fs'; import crypto from 'node:crypto';
const B = 'http://127.0.0.1:8799', sha = (s) => crypto.createHash('sha256').update(s).digest('hex'), tk = sha('os-91');
const day = (ms) => new Date(ms + 8 * 3600e3).toISOString().slice(0, 10), now = Date.now(), tw = (d, t) => Date.parse(d + 'T' + t + ':00+08:00');
const mo = day(now).slice(0, 7), A = mo + '-02', Bd = mo + '-03';
if (day(now) <= Bd) { console.log('SKIP 月初不測'); process.exit(0); }
writeFileSync('.wrangler/os.sql', `DELETE FROM employees WHERE id = 91; DELETE FROM devices WHERE emp_id = 91; DELETE FROM pings WHERE emp_id = 91; DELETE FROM nueip_diff WHERE emp_no = 'CCX991'; DELETE FROM nueip_punch_log WHERE emp_no = 'CCX991';
INSERT INTO employees (id,name,emp_no,active,reg_code,created_at) VALUES (91,'開啟物業','CCX991',1,'r','x');
INSERT INTO devices (emp_id,device_hash,ua,bound_at) VALUES (91,'${sha(tk)}','t','x');
INSERT INTO pings (emp_id,ms,kind,lat,lng) VALUES (91,${tw(A, '00:10') + 36e3},NULL,25,121),(91,${tw(A, '16:31') + 24e3},NULL,25,121);
INSERT INTO nueip_diff (date, emp_no, nueip_in, nueip_out) VALUES ('${A}', 'CCX991', '00:10', '16:31'),('${Bd}', 'CCX991', '08:30', '17:35');`);
execSync('npx wrangler@3 d1 execute testdb --local --file=.wrangler/os.sql', { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 1200));
const t = []; const c = (n, cond, g) => t.push([cond ? 'PASS' : 'FAIL', n, JSON.stringify(g === undefined ? '' : g).slice(0, 200)]);
const my = async () => (await fetch(B + '/api/my-attendance', { headers: { 'X-Device': tk } })).json();
const AH = { 'X-Admin-Key': 'testkey', 'Content-Type': 'application/json' }, cfg0 = (await (await fetch(B + '/api/admin/rules-cfg', { headers: AH })).json()).cfg;
await fetch(B + '/api/admin/rules-cfg', { method: 'POST', headers: AH, body: JSON.stringify({ ...cfg0, nueipOpenFrom: '2099-01-01' }) });
c('起算日以前的日子：照舊算', (((await my()).duty || {}).wd || []).includes(A), '');
await fetch(B + '/api/admin/rules-cfg', { method: 'POST', headers: AH, body: JSON.stringify({ ...cfg0, nueipOpenFrom: '2026-01-01' }) });
let m = await my(), wd = (m.duty && m.duty.wd) || [], dA = (m.days || []).find((x) => x.date === A) || {}, dB = (m.days || []).find((x) => x.date === Bd) || {};
c('人易時間＝打開 App 的那天：不算出勤', !wd.includes(A), wd);
c('人易真的有打卡的那天：照算', wd.includes(Bd), wd);
c('出勤紀錄不顯示只是開啟的人易時間', !dA.ny && /08:30/.test(dB.ny || ''), [dA.ny, dB.ny]);
await fetch(B + '/api/admin/rules-cfg', { method: 'POST', headers: AH, body: JSON.stringify({ ...cfg0, nueipOpenSkip: 0, nueipOpenFrom: '2026-01-01' }) });
m = await my(); c('開關關掉：照舊算', ((m.duty && m.duty.wd) || []).includes(A), m.duty && m.duty.wd);
await fetch(B + '/api/admin/rules-cfg', { method: 'POST', headers: AH, body: JSON.stringify(cfg0) });
for (const r of t) console.log(r.join(' ')); console.log(t.every((r) => r[0] === 'PASS') ? 'PASS ' + t.length + '/' + t.length : 'FAIL');
