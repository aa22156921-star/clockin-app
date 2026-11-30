// 請假計入／扣餘額／撤銷 測試（跑在本機 wrangler dev，資料庫為測試庫）
import { execSync } from 'node:child_process';
import crypto from 'node:crypto';
const B = 'http://127.0.0.1:8799';
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const tok = (i) => sha('device-' + i);
const sql = [`DELETE FROM profiles; DELETE FROM idv; DELETE FROM schedule; DELETE FROM employees; DELETE FROM devices; DELETE FROM shifts; DELETE FROM requests; DELETE FROM leave_balance;`];
sql.push(`INSERT INTO shifts (code,name,start,end) VALUES ('D12','日12','07:00','19:00');`);
const emps = [[21, '內勤甲', 'E21'], [22, '保全乙', 'E22'], [23, '人易餘額丙', 'E23']];
for (const [id, n, no] of emps) {
  sql.push(`INSERT INTO employees (id,name,emp_no,active,reg_code,created_at) VALUES (${id},'${n}','${no}',1,'r','x');`);
  sql.push(`INSERT INTO idv (name,h,full) VALUES ('${n}','t-${n}',1);`);
  sql.push(`INSERT INTO devices (emp_id,device_hash,ua,bound_at) VALUES (${id},'${sha(tok(id))}','t','x');`);
}
// 甲：2020-03-01 到職（滿 6 年 → 15 天），自填今年已休 3 天
sql.push(`INSERT INTO profiles (emp_id,dept,title,phone,site,address,hire_date,al_used,updated_ms) VALUES (21,'d','t','0911111111','A','台北市測試路1號','2020-03-01',3,${Date.now()}),(22,'d','t','0911111111','A','台北市測試路1號','2024-01-10',0,${Date.now()}),(23,'d','t','0911111111','A','台北市測試路1號','2024-01-10',0,${Date.now()});`);
sql.push(`INSERT INTO schedule (emp_id,date,shift_code) VALUES (22,'2026-12-14','D12'),(22,'2026-12-16','D12');`);
sql.push(`INSERT INTO leave_balance (emp_no,leave_type,year,period_start,period_end,grant_min,used_min,remain_min,source) VALUES ('E23','特休',2026,'2026-01-10','2027-01-09',4200,0,4200,'test');`);
// 戊：到職 13 個月前，滿半年那一年度（3 天）已結束、資料表在那年度內填寫、已休 1 天 → 未休 2 天待結算
const addM = (d, n) => { const t = new Date(d + 'T00:00:00Z'); t.setUTCMonth(t.getUTCMonth() + n); return t.toISOString().slice(0, 10); };
const td0 = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10), hire24 = addM(td0, -13), filled24 = Date.parse(addM(hire24, 8) + 'T04:00:00Z');
sql.push(`INSERT INTO employees (id,name,emp_no,active,reg_code,created_at) VALUES (24,'結算戊','E24',1,'r','x'); INSERT INTO idv (name,h,full) VALUES ('結算戊','t-戊',1); INSERT INTO devices (emp_id,device_hash,ua,bound_at) VALUES (24,'${sha(tok(24))}','t','x');`);
sql.push(`INSERT INTO profiles (emp_id,dept,title,phone,site,address,hire_date,al_used,updated_ms) VALUES (24,'d','t','0911111111','A','台北市測試路1號','${hire24}',1,${filled24});`);
execSync(`npx --yes wrangler@3 d1 execute testdb --local --command "${sql.join(' ').replace(/"/g, '\\"')}"`, { stdio: 'ignore' });
const res = []; const check = (n, c, g) => res.push([c ? 'PASS' : 'FAIL', n, String(JSON.stringify(g)).slice(0, 300)]);
const post = (id, p, b) => fetch(B + p, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Device': tok(id) }, body: JSON.stringify(b) }).then((r) => r.json());
const adm = (p, b) => fetch(B + '/api/admin' + p, b ? { method: 'POST', headers: { 'X-Admin-Key': 'testkey', 'Content-Type': 'application/json' }, body: JSON.stringify(b) } : { headers: { 'X-Admin-Key': 'testkey' } }).then((r) => r.json());
// 甲：12/14(一)～12/18(五) 特休 5 天；乙：12/14～12/16 事假（只有 14、16 有班 → 24 小時）；丙：12/15 特休 10:00–12:00
let r = await post(21, '/api/request', { kind: 'leave', date: '2026-12-14', date_to: '2026-12-18', allDay: true, leave_type: '特休', reason: '出國' }); check('甲送特休', r.ok, r);
r = await post(22, '/api/request', { kind: 'leave', date: '2026-12-14', date_to: '2026-12-16', allDay: true, leave_type: '事假(保全)', reason: '家事' }); check('乙送事假', r.ok, r);
r = await post(23, '/api/request', { kind: 'leave', date: '2026-12-15', time: '10:00', time_to: '12:00', leave_type: '特休', reason: '辦事' }); check('丙送特休 2 小時', r.ok, r);
let q = await adm('/requests?status=pending');
const list = q.requests || q.rows || [];
const by = (n) => list.find((x) => x.name === n) || {};
check('甲預覽：計 40 小時、依資料表剩 7 天', /計入 40 小時/.test(by('內勤甲').lv?.text) && /核准後剩 7 天/.test(by('內勤甲').lv?.text), by('內勤甲').lv);
check('乙預覽：照班表 24 小時、不給薪、法定 14 天', /計入 24 小時（依班表/.test(by('保全乙').lv?.text) && /不給薪/.test(by('保全乙').lv?.text) && /法定 14 天/.test(by('保全乙').lv?.text), by('保全乙').lv);
check('丙預覽：人易餘額 70 小時，核准後剩 68', /餘額 70 小時，核准後剩 68 小時/.test(by('人易餘額丙').lv?.text), by('人易餘額丙').lv);
for (const n of ['內勤甲', '保全乙', '人易餘額丙']) await adm('/requests/decide', { id: by(n).id, ok: true });
const all = async () => Object.fromEntries((await adm('/requests?status=all')).requests.map((x) => [x.emp_id, x]));
const myBal = (id) => fetch(B + '/api/my-balance', { headers: { 'X-Device': tok(id) } }).then((x) => x.json());
let A = await all();
check('核准後 balance_min：甲 2400、乙 1440、丙 120', A[21].balance_min === 2400 && A[22].balance_min === 1440 && A[23].balance_min === 120, [A[21].balance_min, A[22].balance_min, A[23].balance_min]);
check('核准後說明：甲已計入特休', /已計入特休/.test(A[21].lv?.text), A[21].lv);
let b3 = await myBal(23); const t3 = b3.rows.find((x) => x.type === '特休');
check('丙人易餘額扣 120 分', t3 && t3.used === 120 && t3.remain === 4080, t3);
const bal = await myBal(21);
check('甲假期餘額頁：剩 7 天', bal.rows[0] && bal.rows[0].remainText === '剩 7 天', bal.rows[0]);
r = await adm('/requests/revoke', { id: by('人易餘額丙').id }); check('撤銷丙', r.ok && /退回 特休 2 小時/.test(r.note), r);
b3 = await myBal(23); const t3b = b3.rows.find((x) => x.type === '特休');
check('丙撤銷後餘額回到 70 小時', t3b && t3b.used === 0 && t3b.remain === 4200, t3b);
r = await adm('/requests/revoke', { id: by('內勤甲').id }); check('撤銷甲（資料表計算）', r.ok, r);
const bal2 = await myBal(21);
check('甲撤銷後回到 12 天', bal2.rows[0] && bal2.rows[0].remainText === '剩 12 天', bal2.rows[0]);
r = await adm('/requests/revoke', { id: by('保全乙').id }); check('乙事假撤銷', r.ok, r);
let st = await adm('/al-settle');
const due = st.due.find((x) => x.name === '結算戊');
check('戊出現在特休待結算：應有 3、已休 1、未休 2', due && due.entitled === 3 && due.used === 1 && due.unused === 2 && due.canDefer, st.due);
r = await adm('/al-settle', { emp_id: 24, period_start: due.period_start, action: 'defer', note: '測試' }); check('戊遞延', r.ok, r);
st = await adm('/al-settle'); check('戊結算後不再待處理、紀錄留存', !st.due.some((x) => x.name === '結算戊') && st.done.some((x) => x.name === '結算戊' && x.action === 'defer' && x.days === 2), st);
r = await adm('/al-settle', { emp_id: 24, period_start: due.period_start, action: 'pay' }); check('同一年度不能再結算', !!r.error, r);
const b24 = await myBal(24); check('戊本年度 7 天＋遞延 2 天 = 剩 9 天', b24.rows[0] && b24.rows[0].remainText === '剩 9 天', b24.rows[0]);
for (const x of res) console.log(x.join(' | '));
console.log('PASS ' + res.filter((x) => x[0] === 'PASS').length + ' / ' + res.length);
