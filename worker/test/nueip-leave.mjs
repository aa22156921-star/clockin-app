// 後台代登請假＋人易請假／加班算進出勤 測試（跑在本機 wrangler dev，資料庫為測試庫）
import { execSync } from 'node:child_process';
const B = 'http://127.0.0.1:8799';
const TZ = 8 * 3600e3, now = Date.now();
const day = (n) => new Date(now + TZ + n * 864e5).toISOString().slice(0, 10);
const ms = (d, t) => Date.parse(d + 'T' + t + ':00+08:00');
const today = day(0), dA = day(-4), dB = day(-3), dC = day(-2), dD = day(-1), fut = day(3), fut2 = day(6), mo = today.slice(0, 7);
/* 下一個週五到週一（跨週末 4 個日曆天），測人易跨日假單攤天數 */
const nextFri = (() => { for (let i = 7; i < 15; i++) if (new Date(day(i) + 'T00:00:00Z').getUTCDay() === 5) return i; })(), fri = day(nextFri), mon = day(nextFri + 3);
if (dA.slice(0, 7) !== mo) { console.log('SKIP 月初前 4 天不測（要用到本月已過的 4 天）'); process.exit(0); }
const big = new Date(Date.UTC(+mo.slice(0, 4), +mo.slice(5, 7), 0)).getUTCDate() === 31, div = big ? 23 : 22;
const d1 = (sqlText) => { try { const o = execSync(`npx --yes wrangler@3 d1 execute testdb --local --json --command "${sqlText.replace(/"/g, '\\"')}"`, { stdio: ['ignore', 'pipe', 'ignore'], env: { ...process.env, WRANGLER_SEND_METRICS: 'false' } }).toString(); return o.slice(o.indexOf('[')); } catch (e) { console.log('SQL 失敗：' + String(e.stdout || e.message).slice(-600)); process.exit(1); } };
const sql = [`DELETE FROM profiles; DELETE FROM employees; DELETE FROM requests; DELETE FROM leave_balance; DELETE FROM pings; DELETE FROM pay_struct; DELETE FROM leave_types; DELETE FROM settings WHERE k IN ('rules_cfg','duty_rules'); DELETE FROM audit WHERE action IN ('後台代登請假','核准請假','請假計入','撤銷請假');`];
/* 工時規則生效日設成 4 天前：只評估這 4 天，月初沒打卡的日子不算曠職 */
sql.push(`INSERT INTO settings (k,v) VALUES ('duty_rules', json_object('from','${dA}'));`);
sql.push(`INSERT INTO leave_types (id,name,sort) VALUES ('a','特休(保全)',1),('b','事假(保全)',2),('c','特休',11),('d','事假',12),('e','病假',13),('f','補休/調休',14);`);
sql.push(`INSERT INTO employees (id,name,emp_no,active,reg_code,created_at) VALUES (31,'物業甲','CCX901',1,'r','x'),(32,'保全乙','X902',1,'r','x'),(33,'物業丙','CCT903',1,'r','x');`);
sql.push(`INSERT INTO profiles (emp_id,dept,title,phone,site,address,hire_date,updated_ms) VALUES (31,'d','秘書','0911111111','A','台北市測試路1號','2024-01-01',${now}),(32,'d','保全員','0911111111','A','台北市測試路1號','2024-01-01',${now}),(33,'d','總幹事','0911111111','A','台北市測試路1號',NULL,${now});`);
sql.push(`INSERT INTO pay_struct (period,name,dept,total) VALUES ('${mo}','物業甲','A',46000),('${mo}','保全乙','A',46200),('${mo}','物業丙','A',46000);`);
sql.push(`INSERT INTO leave_balance (emp_no,leave_type,year,period_start,period_end,grant_min,used_min,remain_min,source) VALUES ('CCT903','特休',${mo.slice(0, 4)},'${day(-200)}','${day(165)}',4200,0,4200,'test');`);
const P = [];
const pg = (id, d, a, b) => { P.push(`(${id},${ms(d, a)},'in')`); if (b) P.push(`(${id},${ms(d, b)},'out')`); };
pg(31, dA, '09:00', '18:00'); pg(31, dB, '09:00', '18:00'); pg(31, dD, '09:00', '13:00');
pg(32, dA, '07:00', '19:00'); pg(32, dB, '07:00', '19:00');
pg(33, dA, '09:00', '18:00'); pg(33, dB, '09:00', '18:00'); pg(33, dD, '09:00', '18:00');
sql.push(`INSERT INTO pings (emp_id,ms,kind) VALUES ${P.join(',')};`);
d1(sql.join(' '));
const res = []; const check = (n, c, g) => res.push([c ? 'PASS' : 'FAIL', n, String(JSON.stringify(g)).slice(0, 400)]);
/* 中間跑資料庫指令會停幾秒，原本的連線可能被本機伺服器關掉，連線失敗就重試一次 */
const adm = async (p, b) => { const go = () => fetch(B + '/api/admin' + p, b ? { method: 'POST', headers: { 'X-Admin-Key': 'testkey', 'Content-Type': 'application/json', Connection: 'close' }, body: JSON.stringify(b) } : { headers: { 'X-Admin-Key': 'testkey', Connection: 'close' } }).then((r) => r.json()); try { return await go(); } catch (e) { await new Promise((r) => setTimeout(r, 500)); return go(); } };
const sheet = async () => { const d = await adm('/pay-sheet?month=' + mo + '&limit=40'); return (n) => (d.rows || []).find((x) => x.name === n) || {}; };

// 第一次呼叫讓系統建好資料表，再放人易的資料（模擬排程寫入）
let r = await adm('/requests/manual-leave'); check('假別清單（去掉保全字樣、不重複）', Array.isArray(r.types) && r.types.includes('特休') && r.types.includes('事假') && !r.types.some((t) => /保全/.test(t)) && new Set(r.types).size === r.types.length, r);
d1(`DELETE FROM nueip_leave; DELETE FROM nueip_ot; DELETE FROM audit WHERE action = '匯入人易請假加班';
INSERT INTO nueip_leave (leave_id,emp_no,name,leave_type,date,date_to,time,time_to,minutes,sign_status,gone,first_ms,seen_ms) VALUES
 ('L1','ccx901','物業甲','病假','${dD}','${dD}','14:00','18:00',240,'2',0,${now},${now}),
 ('L2','X902','保全乙','特休(保全)','${dC}','${dC}','07:00','19:00',600,'2',0,${now},${now}),
 ('L3','X902','保全乙','事假(保全)','${dD}','${dD}','07:00','19:00',600,'2',1,${now},${now}),
 ('L4','X902','保全乙','病假(保全)','${dD}','${dD}','07:00','19:00',600,'1',0,${now},${now}),
 ('L5','CCT903','物業丙','事假','${dC}','${dC}','09:00','18:00',480,'0',0,${now},${now}),
 ('L6','CCT903','物業丙','特休','${fri}','${mon}','09:00','18:00',960,'2',0,${now},${now}),
 ('L7','X902','保全乙','喪假','${fri}','${day(nextFri + 2)}',NULL,NULL,0,'2',0,${now},${now});
INSERT INTO nueip_ot (emp_no,kind,date,time,date_to,time_to,name,type_name,minutes,sign_status,gone,first_ms,seen_ms) VALUES ('X902','overtime','${dB}','19:00','${dB}','21:00','保全乙','加班換加班費',120,'2',0,${now},${now});
INSERT INTO audit (ms,actor,action,detail) VALUES (${now},'AI自動上傳','匯入人易請假加班','${today} 測試');`);

// 代登請假：檢核
r = await adm('/requests/manual-leave', { emp_id: 31, leave_type: '特休', date: fut, date_to: fut, allDay: false, time: '09:00', time_to: '12:00' }); check('特休不能登部分時段', /以天為單位/.test(r.error || ''), r);
r = await adm('/requests/manual-leave', { emp_id: 31, leave_type: '', date: fut, date_to: fut, allDay: true }); check('沒選假別擋下', /請選假別/.test(r.error || ''), r);
r = await adm('/requests/manual-leave', { emp_id: 31, leave_type: '事假', date: fut, date_to: fut, allDay: false, time: '09:00', time_to: '10:30' }); check('時段不是整數小時擋下', /小時為單位/.test(r.error || ''), r);
r = await adm('/requests/manual-leave', { emp_id: 999, leave_type: '事假', date: fut, date_to: fut, allDay: true }); check('找不到人', /找不到/.test(r.error || ''), r);
// 甲：前天事假整天（代登）
r = await adm('/requests/manual-leave', { emp_id: 31, leave_type: '事假', date: dC, date_to: dC, allDay: true, note: '紙本假單' }); check('甲代登事假整天', r.ok && r.id > 0, r); const idA = r.id;
r = await adm('/requests/manual-leave', { emp_id: 31, leave_type: '病假', date: dC, date_to: dC, allDay: true }); check('同一天重複登擋下', /已經有/.test(r.error || ''), r);
// 丙（沒有到職日，特休用人易餘額）：未來一天特休整天，扣餘額，再撤銷退回
r = await adm('/requests/manual-leave', { emp_id: 33, leave_type: '特休', date: fut2, date_to: fut2, allDay: true }); check('丙代登特休：計入 8 小時', r.ok && r.balance_min === 480, r); const idAL = r.id;
let bal = JSON.parse(d1(`SELECT used_min, remain_min FROM leave_balance WHERE emp_no = 'CCT903'`))[0].results[0]; check('特休餘額扣 480 分', bal.used_min === 480 && bal.remain_min === 3720, bal);
r = await adm('/requests/revoke', { id: idAL }); check('撤銷代登的特休', r.ok, r);
bal = JSON.parse(d1(`SELECT used_min, remain_min FROM leave_balance WHERE emp_no = 'CCT903'`))[0].results[0]; check('撤銷後餘額退回', bal.used_min === 0 && bal.remain_min === 4200, bal);
// 同一天不同時段可以分開登，重疊才擋
r = await adm('/requests/manual-leave', { emp_id: 33, leave_type: '事假', date: fut, date_to: fut, allDay: false, time: '09:00', time_to: '11:00' }); check('丙時段請假 09–11', r.ok, r);
r = await adm('/requests/manual-leave', { emp_id: 33, leave_type: '事假', date: fut, date_to: fut, allDay: false, time: '13:00', time_to: '15:00' }); check('同一天不同時段可以再登', r.ok, r);
r = await adm('/requests/manual-leave', { emp_id: 33, leave_type: '事假', date: fut, date_to: fut, allDay: false, time: '10:00', time_to: '12:00' }); check('時段重疊擋下', /已經有/.test(r.error || ''), r);
// 丙：前天事假整天（代登），人易同一天也有事假 → 只算一次
r = await adm('/requests/manual-leave', { emp_id: 33, leave_type: '事假', date: dC, date_to: dC, allDay: true }); check('丙代登事假整天', r.ok, r);
// 已核准清單看得到、標管理員
r = await adm('/requests?status=approved'); const lst = r.requests || [];
check('清單：代登的假是已核准、管理員、原因註明後台代登', lst.some((x) => x.id === idA && x.status === 'approved' && x.decided_by === '管理員' && /後台代登請假：紙本假單/.test(x.reason || '')), lst.find((x) => x.id === idA));

// 薪資總表
const day1 = 46000 / div;
let S = await sheet();
check(`甲：事假扣 1 天、人易病假 4 小時半薪（一天 ${Math.round(day1)}）`, S('物業甲').how && S('物業甲').how.includes('曠職 0、事假 ' + Math.round(day1) + '、病假半薪 ' + Math.round(day1 * 0.44 / 2)), S('物業甲'));
check('乙：上班 2 天＋人易特休 1 天＝3 天（已刪除、簽核中的不算）', S('保全乙').how === '38200÷20×3 天' && S('保全乙').gross === 5730, S('保全乙'));
check('丙：App 與人易同一天事假只扣 1 天', S('物業丙').how && S('物業丙').how.includes('事假 ' + Math.round(day1) + '、') && S('物業丙').ded === Math.round(day1), S('物業丙'));
// 出勤紀錄頁標示
r = await adm('/emp-attendance?id=31&month=' + mo); const dd = (d) => (r.days || []).find((x) => x.date === d) || {};
check('甲出勤紀錄：昨天標人易病假、前天標事假', /病假 14:00–18:00（人易）/.test(dd(dD).leave || '') && /事假/.test(dd(dC).leave || '') && !/人易/.test(dd(dC).leave || ''), [dd(dD).leave, dd(dC).leave]);
r = await adm('/emp-attendance?id=33&month=' + mo); check('丙出勤紀錄：同一天以 App 的假為主，不標人易', /事假/.test(dd(dC).leave || '') && !/人易/.test(dd(dC).leave || ''), dd(dC).leave);
// 人易清單
r = await adm('/nueip-leave?month=' + mo); const L = (id) => (r.leaves || []).find((x) => x.leave_id === id) || {};
check('人易清單：本月請假、1 筆加班、有上次抓取時間', (r.leaves || []).length >= 5 && (r.ots || []).length === 1 && r.on === true && r.last && r.last.detail, { n: (r.leaves || []).length, o: (r.ots || []).length, last: r.last });
check('人易清單：甲有算、乙特休有算、已刪除不算、簽核中不算、丙與 App 重複不算', L('L1').used === true && L('L2').used === true && L('L3').used === false && L('L4').used === false && L('L5').used === false && L('L5').dup === 1, [L('L1'), L('L3'), L('L4'), L('L5')].map((x) => [x.leave_id, x.used, x.dup]));
check('人易清單：加班認列', r.ots[0].used === true, r.ots[0]);
{ const q = await adm('/nueip-leave?month=' + fri.slice(0, 7)), q2 = mon.slice(0, 7) === fri.slice(0, 7) ? q : await adm('/nueip-leave?month=' + mon.slice(0, 7)); const f = (id) => (q.leaves || []).concat(q2.leaves || []).find((x) => x.leave_id === id) || {};
  check('人易跨日假單：週五到週一 960 分＝2 天；沒有分鐘的 3 個日曆天＝3 天', f('L6').days === 2 && f('L7').days === 3, [f('L6').days, f('L7').days]); }
// 撤銷甲的事假 → 不再扣
r = await adm('/requests/revoke', { id: idA }); check('撤銷甲的事假', r.ok, r);
S = await sheet(); check('撤銷後甲只剩病假半薪', S('物業甲').how && S('物業甲').how.includes('事假 0、病假半薪 ' + Math.round(day1 * 0.44 / 2)), S('物業甲'));
// 規則關掉 → 人易的不算
r = await adm('/rules-cfg', { nueipLeave: 0 }); check('其他規則：人易請假改成不算', r.ok && r.cfg.nueipLeave === 0, r.cfg && r.cfg.nueipLeave);
S = await sheet();
check('關掉後甲沒有扣款、乙只剩 2 天', S('物業甲').ded === 0 && S('保全乙').how === '38200÷20×2 天', [S('物業甲').how, S('保全乙').how]);
r = await adm('/nueip-leave?month=' + mo); check('關掉後清單標示規則關閉', r.on === false, r.on);
r = await adm('/rules-cfg', { nueipLeave: 1 }); S = await sheet(); check('開回來乙恢復 3 天', S('保全乙').how === '38200÷20×3 天', S('保全乙').how);
// 操作紀錄
const au = JSON.parse(d1(`SELECT action, COUNT(*) n FROM audit WHERE action IN ('後台代登請假','核准請假','請假計入','撤銷請假') GROUP BY action`))[0].results;
const an = (a) => (au.find((x) => x.action === a) || {}).n || 0;
check('操作紀錄：代登、核准、計入、撤銷都有記', an('後台代登請假') === 5 && an('核准請假') === 5 && an('請假計入') === 5 && an('撤銷請假') === 2, au);
for (const x of res) console.log(x.join(' '));
console.log((res.some((x) => x[0] === 'FAIL') ? 'FAIL ' : 'PASS ') + res.filter((x) => x[0] === 'PASS').length + '/' + res.length);
