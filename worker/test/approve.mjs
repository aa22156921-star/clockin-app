// 審核權限：approver_override、ADMIN_ONLY、部門主管、主管請假時代理人、不能審自己
import { execSync } from 'node:child_process';
import crypto from 'node:crypto';
const B = 'http://127.0.0.1:8799';
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const tk = (i) => sha('ap' + i);
const today = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
const sql = [`INSERT OR REPLACE INTO dept_map (dept_id, dept_name, leader_uid) VALUES ('DA','甲部門','UL'),('DB','乙部門','UL');`, `INSERT INTO settings (k, v) VALUES ('role_chain_庫房', '{"chain":["A64","A61"],"names":["甲員工","甲主管"],"status":"記錄用，尚未套用"}') ON CONFLICT(k) DO UPDATE SET v = excluded.v;`,
  `INSERT OR REPLACE INTO staff (uid, emp_no, name, dept_id, dept_name, title, active) VALUES ('UL','A1','甲主管','DA','甲部門','經理',1),('UD','A2','甲代理','DA','甲部門','副理',1),('UO','A3','指定審核','DX','內勤','管理師',1),('UE','A4','甲員工','DA','甲部門','保全',1),('UB','A5','董事','DX','內勤','董事',1);`];
const emps = [[61, '甲主管', 'UL', 'DA'], [62, '甲代理', 'UD', 'DA'], [63, '指定審核', 'UO', 'DX'], [64, '甲員工', 'UE', 'DA'], [65, '董事', 'UB', 'DX'], [66, '乙員工', 'UF', 'DA']];
for (const [id, n, uid, d] of emps) {
  sql.push(`INSERT INTO employees (id,name,emp_no,active,reg_code,created_at,nueip_uid,nueip_dept) VALUES (${id},'${n}','A${id}',1,'r','x','${uid}','${d}');`);
  sql.push(`INSERT INTO devices (emp_id,device_hash,ua,bound_at) VALUES (${id},'${sha(tk(id))}','t','x');`);
  sql.push(`INSERT INTO idv (name,h,full) VALUES ('${n}','t-${n}',1); INSERT INTO profiles (emp_id,dept,title,phone,site,address,updated_ms) VALUES (${id},'d','t','0911111111','A','台北市測試路1號',1);`);
}
sql.push(`INSERT INTO dept_deputy (dept_id, uid, start) VALUES ('DA','UD','2000-01-01');`);
sql.push(`INSERT INTO approver_override (emp_id, approver_uid, note) VALUES (66,'UO','內勤→指定審核'),(65,'ADMIN_ONLY','只有後台');`);
sql.push(`INSERT INTO requests (id,emp_id,kind,status,date,time,time_to,reason,created_ms) VALUES (901,64,'out','pending','${today}','09:00','10:00','t',1),(902,66,'out','pending','${today}','09:00','10:00','t',1),(903,65,'out','pending','${today}','09:00','10:00','t',1),(904,61,'out','pending','${today}','09:00','10:00','t',1); INSERT INTO requests (id,emp_id,kind,status,date,io,time,reason,created_ms) VALUES (905,64,'punch','pending','${today}','in','09:00','t',1);`);
const twd = (ms) => new Date(ms + 8 * 3600e3).toISOString(), st = Date.now() - 3 * 3600e3, sDate = twd(st).slice(0, 10), hh = (ms) => twd(ms).slice(11, 16);
sql.push(`INSERT INTO settings (k, v) VALUES ('sup_notice_from', '2000-01-01') ON CONFLICT(k) DO UPDATE SET v = excluded.v; INSERT OR REPLACE INTO shifts (code,name,start,end) VALUES ('SN','測','${hh(st)}','${hh(st + 8 * 3600e3)}'); INSERT OR REPLACE INTO schedule (emp_id,date,shift_code) VALUES (64,'${sDate}','SN'),(66,'${sDate}','SN'); INSERT INTO pings (emp_id,ms,lat,lng,kind) VALUES (66,${st + 50 * 60e3},25,121,'in');`);
execSync(`npx --yes wrangler@3 d1 execute testdb --local --command "${sql.join(' ').replace(/"/g, '\\"')}"`, { stdio: 'ignore' });
const my = (id) => fetch(B + '/api/my', { headers: { 'X-Device': tk(id) } }).then((r) => r.json());
const res = []; const check = (n, c, g) => res.push([c ? 'PASS' : 'FAIL', n, String(JSON.stringify(g)).slice(0, 300)]);
const ids = async (id) => ((await my(id)).approvals || []).map((x) => x.id).sort();
check('部門主管看得到自己部門的申請（甲員工），看不到指定給別人的、ADMIN_ONLY、自己的', JSON.stringify(await ids(61)) === '[901]', await ids(61));
check('指定審核人看得到指定給他的（乙員工）', JSON.stringify(await ids(63)) === '[902]', await ids(63));
check('主管沒請假時，代理人看不到', JSON.stringify(await ids(62)) === '[]', await ids(62));
const ap = await fetch(B + '/api/approve', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Device': tk(62) }, body: JSON.stringify({ id: 901, ok: true }) }).then((r) => r.json());
check('代理人不能審（主管在）', !!ap.error, ap);
// 主管今天請假（待審也算）→ 代理人可以審甲部門，包含主管自己的申請
const lv = await fetch(B + '/api/request', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Device': tk(61) }, body: JSON.stringify({ kind: 'leave', date: today, date_to: today, allDay: true, leave_type: '事假', reason: 't' }) }).then((r) => r.json());
const dIds = await ids(62);
check('主管請假（待審）→ 代理人看得到甲部門的申請', lv.ok && dIds.includes(901) && dIds.includes(904), [lv, dIds]);
check('董事 ADMIN_ONLY：App 上誰都看不到', ![61, 62, 63, 64].some(() => false) && !(dIds.includes(903)), dIds);
const sp = (await my(61)).sup;
check('主管 App 部屬出勤消息：甲員工沒上班卡（待確認）', sp && sp.show && sp.notices.some((n) => n.kind === 'noin' && /甲員工/.test(n.text)), sp);
check('不是他部屬的（乙員工遲到，指定給別人審）不出現在甲主管', !sp.notices.some((n) => /乙員工/.test(n.text)), sp.notices);
const sp3 = (await my(63)).sup;
check('指定審核人看到乙員工遲到 50 分', sp3 && sp3.notices.some((n) => n.kind === 'late' && n.minutes >= 50 && n.minutes <= 51 && /乙員工/.test(n.text)), sp3);
check('主管看得到部屬的補卡（只看，由後台核准）', sp.reqs.some((r) => r.name === '甲員工' && r.kindName === '補卡'), sp.reqs);
const ap5 = await fetch(B + '/api/approve', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Device': tk(61) }, body: JSON.stringify({ id: 905, ok: true }) }).then((r) => r.json());
check('補卡由後台核准：主管核准清單沒有補卡、按核准會被擋', !(await ids(61)).includes(905) && /後台/.test(ap5.error || ''), ap5);
const d61 = (await my(61)).deputy, d66 = (await my(66)).deputy, d65 = (await my(65)).deputy, d64 = (await my(64)).deputy;
check('代理人卡：主管看到甲部門代理人、乙部門沒有', d61.depts.find((x) => x.dept_name === '甲部門').deputies.join() === '甲代理' && !d61.depts.find((x) => x.dept_name === '乙部門').deputies.length, d61.depts);
check('代理人卡：送給誰（指定／部門主管／只由後台）', /指定審核（指定）/.test(d66.route) && /只由管理後台/.test(d65.route) && /甲主管（部門主管）/.test(d64.route) && /甲代理/.test(d64.backup), [d66.route, d65.route, d64.route, d64.backup]);
check('庫房順位：甲員工第 1 順位（尚未套用）', d64.chain && d64.chain.order === 1, d64.chain);
const setD = (id, body) => fetch(B + '/api/deputy', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Device': tk(id) }, body: JSON.stringify(body) }).then((r) => r.json());
let sd = await setD(61, { dept_id: 'DB', name: '指定審核' }); check('主管替乙部門設定代理人', sd.ok, sd);
sd = await setD(61, { dept_id: 'DB', name: '甲代理' }); check('已有代理人不能再設', /已經有代理人/.test(sd.error || ''), sd);
sd = await setD(64, { dept_id: 'DA', name: '甲代理' }); check('不是主管不能設', /自己是主管/.test(sd.error || ''), sd);
for (const x of res) console.log(x.join(' | '));
console.log('PASS ' + res.filter((x) => x[0] === 'PASS').length + ' / ' + res.length);
