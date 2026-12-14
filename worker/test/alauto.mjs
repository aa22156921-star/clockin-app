// 特休到期自動結算（陳軒朋 12/14「下個月發薪那次」「一律發錢」「對小計」）：特休這一期在這個月結束、還有剩餘 → 薪資總表代金小計
import { execSync } from 'node:child_process'; import { writeFileSync } from 'node:fs';
const B = 'http://127.0.0.1:8799', AH = { 'X-Admin-Key': 'testkey' };
const tw = new Date(Date.now() + 8 * 3600e3).toISOString(), mo = tw.slice(0, 7), y = +mo.slice(0, 4), m = +mo.slice(5, 7);
const hire = (y - 1) + '-' + String(m).padStart(2, '0') + '-05', pStart = (m > 6 ? y - 1 : y - 2 + 1) && '', dim = new Date(Date.UTC(y, m, 0)).getUTCDate();
const half = (() => { let yy = y - 1, mm = m + 6; if (mm > 12) { mm -= 12; yy++; } return yy + '-' + String(mm).padStart(2, '0') + '-05'; })();
const sql = [`DELETE FROM employees WHERE id IN (91, 92, 93); DELETE FROM profiles WHERE emp_id IN (91, 92, 93); DELETE FROM pay_struct WHERE name IN ('特休甲', '特休乙', '特休丙');`,
  `CREATE TABLE IF NOT EXISTS al_cash_k (emp_id INTEGER NOT NULL, kind TEXT NOT NULL, days REAL NOT NULL, note TEXT, ms INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'pending', ok_days REAL, pay_month TEXT, amt INTEGER, decided_ms INTEGER, decided_by TEXT, PRIMARY KEY (emp_id, kind));`,
  `CREATE TABLE IF NOT EXISTS al_settle (id INTEGER PRIMARY KEY AUTOINCREMENT, emp_id INTEGER NOT NULL, emp_no TEXT, name TEXT, period_start TEXT NOT NULL, period_end TEXT NOT NULL, entitled REAL, used REAL, unused REAL, action TEXT NOT NULL, days REAL NOT NULL, carry_start TEXT, carry_end TEXT, note TEXT, by TEXT, ms INTEGER NOT NULL, UNIQUE (emp_id, period_start));`,
  `DELETE FROM al_cash_k WHERE emp_id IN (91, 92, 93); DELETE FROM al_settle WHERE emp_id IN (91, 92, 93);`,
  `INSERT INTO employees (id,name,emp_no,active,reg_code,created_at) VALUES (91,'特休甲','CCX991',1,'r','x'),(92,'特休乙','CCX992',1,'r','x'),(93,'特休丙','CCX993',1,'r','x');`,
  `INSERT INTO profiles (emp_id, updated_ms, hire_date) VALUES (91, 1, '${hire}'), (92, 1, '${hire}'), (93, 1, '${hire}');`,
  `INSERT INTO pay_struct (period, name, dept, total, base) VALUES ('${mo}', '特休甲', 't', 31000, 31000), ('${mo}', '特休乙', 't', 31000, 31000), ('${mo}', '特休丙', 't', 31000, 31000);`,
  `INSERT INTO al_settle (emp_id, period_start, period_end, action, days, ms) VALUES (92, '${half}', '${mo}-04', 'defer', 3, 1);`,
  `INSERT INTO al_cash_k (emp_id, kind, days, ms, status, ok_days, pay_month, amt) VALUES (93, '特休', 1, 1, 'approved', 1, '${mo}', 1000);`];
writeFileSync('.wrangler/alauto.sql', sql.join('\n'));
execSync('npx wrangler@3 d1 execute testdb --local --file=.wrangler/alauto.sql', { stdio: 'ignore' });
let rows = [], off = 0;
while (off != null && off < 400) { const d = await (await fetch(B + '/api/admin/pay-sheet?month=' + mo + '&limit=40&offset=' + off, { headers: AH })).json(); rows = rows.concat(d.rows || []); off = d.next; if (!d.rows) { console.log(JSON.stringify(d).slice(0, 300)); break; } }
const t = []; const c = (n, cond, g) => t.push([cond ? 'PASS' : 'FAIL', n, JSON.stringify(g)]);
const a = rows.find((r) => r.id === 91), b = rows.find((r) => r.id === 92), cc = rows.find((r) => r.id === 93), per = Math.round(31000 / dim * 3), per2 = Math.round(31000 / dim * 2);
c('到期未休 3 天：代金小計 ＝ 月薪 ÷ 當月天數 × 3', a && a.cash === per && /到期未休 3 天/.test(a.cashNote), a && [a.cash, per, a.cashNote]);
c('後台選過遞延：不結算', b && b.cash === 0 && /遞延/.test(b.cashNote), b && [b.cash, b.cashNote]);
c('已申請過 1 天：自動只結 2 天，加上申請的 1,000', cc && cc.cash === per2 + 1000 && /2 天/.test(cc.cashNote), cc && [cc.cash, per2 + 1000, cc.cashNote]);
c('實發含代金小計', a && a.net != null && a.net === a.gross - a.labor - a.health - a.pension + a.cash, a && [a.net, a.gross, a.cash]);
for (const x of t) console.log(x.join(' | '));
