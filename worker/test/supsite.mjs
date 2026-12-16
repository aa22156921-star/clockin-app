// 幹部案場打卡：代班、頂班、督勤（副總 12/16）：部門架構裡的人在案場打卡會被問類別；在公司、一般同仁不問；後台列出每筆算不算
import { execSync } from 'node:child_process'; import { writeFileSync } from 'node:fs'; import crypto from 'node:crypto';
const B = 'http://127.0.0.1:8799', sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const tk = { a: sha('ss-71'), b: sha('ss-72'), c: sha('ss-73'), d: sha('ss-74'), g: sha('ss-75') };
const now = Date.now(), day = (ms) => new Date(ms + 8 * 3600e3).toISOString().slice(0, 10), clk = (ms) => new Date(ms + 8 * 3600e3).toISOString().slice(11, 16);
const H = 36e5, today = day(now), d0 = Date.parse(today + 'T00:00:00+08:00'), y0 = d0 - 24 * H, yd = day(y0);
writeFileSync('.wrangler/ss.sql', `DELETE FROM employees WHERE id BETWEEN 71 AND 75; DELETE FROM devices WHERE emp_id BETWEEN 71 AND 75; DELETE FROM pings WHERE emp_id BETWEEN 71 AND 75; DELETE FROM reports WHERE emp_id BETWEEN 71 AND 75;
INSERT OR REPLACE INTO sites (id,name,lat,lng,radius,active,created_at) VALUES (71,'督勤案場',25.71,121.71,300,1,'x'),(72,'汐科a棟',25.72,121.72,300,1,'x'),(73,'另一案場',25.73,121.73,300,1,'x');
INSERT OR REPLACE INTO settings (k,v) VALUES ('org_chart','{"綜管一部":["甲幹部督導","乙幹部襄理","丙幹部協理","丁幹部經理"]}');
INSERT INTO employees (id,name,emp_no,active,reg_code,created_at) VALUES (71,'甲幹部','Q971',1,'r','x'),(72,'乙幹部','Q972',1,'r','x'),(73,'丙幹部','Q973',1,'r','x'),(74,'丁幹部','Q974',1,'r','x'),(75,'一般保全','X975',1,'r','x');
INSERT INTO devices (emp_id,device_hash,ua,bound_at) VALUES (71,'${sha(tk.a)}','t','x'),(72,'${sha(tk.b)}','t','x'),(73,'${sha(tk.c)}','t','x'),(74,'${sha(tk.d)}','t','x'),(75,'${sha(tk.g)}','t','x');
INSERT INTO pings (emp_id,ms,kind,lat,lng,acc) VALUES
 (72,${y0 + 8 * H},'in',25.71,121.71,10),(72,${y0 + 16 * H + 32 * 6e4},'out',25.71,121.71,10),
 (73,${y0 + 8 * H},'in',25.71,121.71,10),
 (74,${y0 + 9 * H},'in',25.71,121.71,10),(74,${y0 + 18 * H},'out',25.73,121.73,10);
INSERT INTO reports (emp_id,ms,type,place,note,verdict) VALUES (71,${y0 + 11 * H + 20 * 6e4},'報班','某社區','管委會例會','ok');
INSERT INTO pings (emp_id,ms,kind,lat,lng,acc) VALUES (71,${y0 + 9 * H},'in',25.71,121.71,10),(72,${y0 - 24 * H + 18 * H + 30 * 6e4},'in',25.71,121.71,10),(72,${y0 + 6 * H + 35 * 6e4},'out',25.71,121.71,10);`);
execSync('npx wrangler@3 d1 execute testdb --local --file=.wrangler/ss.sql', { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 1500));
const t = []; const c = (n, cond, g) => t.push([cond ? 'PASS' : 'FAIL', n, JSON.stringify(g === undefined ? '' : g).slice(0, 260)]);
const ping = async (tok, kind, lat, lng) => (await fetch(B + '/api/ping', { method: 'POST', headers: { 'X-Device': tok, 'Content-Type': 'application/json' }, body: JSON.stringify({ kind, lat, lng, acc: 10, ok: 1 }) })).json();
const g = await ping(tk.g, 'in', 25.71, 121.71);
c('一般同仁在案場打卡：不問', g.ok && !g.supSite, g.supSite);
const o = await ping(tk.d, 'in', 25.72, 121.72);
c('幹部在公司（汐科）打卡：不問', o.ok && !o.supSite, o.supSite || o.error);
const a = await ping(tk.a, 'in', 25.71, 121.71);
c('幹部在案場打上班卡：問類別', a.ok && a.supSite && a.supSite.site === '督勤案場' && a.supSite.kind === 'in', a.supSite || a);
const bad = await (await fetch(B + '/api/sup-visit', { method: 'POST', headers: { 'X-Device': tk.g, 'Content-Type': 'application/json' }, body: JSON.stringify({ site: '督勤案場', type: 'patrol' }) })).json();
c('一般同仁不能送類別', !!bad.error, bad);
const sv = await (await fetch(B + '/api/sup-visit', { method: 'POST', headers: { 'X-Device': tk.a, 'Content-Type': 'application/json' }, body: JSON.stringify({ site: '督勤案場', kind: 'in', type: 'cover', hours: 12, note: '' }) })).json();
c('幹部選代班保全班：存檔', sv.ok === true, sv);
const adm = async (q) => (await fetch(B + '/api/admin/sup-site?' + q, { headers: { 'X-Admin-Key': 'testkey' } })).json();
const T = await adm('from=' + today + '&to=' + today);
const ra = (T.rows || []).find((r) => r.name === '甲幹部' && r.date === today);
c('今天剛選代班：進行中', ra && ra.status === 'run' && /保全班 12 小時/.test(ra.decl), ra || T);
c('幹部名單照部門架構', (T.cadres || []).length === 4 && !(T.cadres || []).some((x) => /一般保全/.test(x)), T.cadres);
const Y = await adm('from=' + yd + '&to=' + yd), yr = (n) => (Y.rows || []).find((r) => r.name === n);
c('昨天：同案場 8 小時 32 分（沒選）→ 推定代班成立（緩衝內）', yr('乙幹部') && yr('乙幹部').status === 'ok' && /推定代班/.test(yr('乙幹部').text), yr('乙幹部'));
c('昨天：只有上班卡、沒有後續 → 8 點到、彈性算 9:00～14:00，10:00～14:00 扣午休 180 分', yr('丙幹部') && yr('丙幹部').status === 'chk' && /10:00～14:00 無出勤紀錄 180 分/.test(yr('丙幹部').text) && yr('丙幹部').gapMin === 180, yr('丙幹部'));
c('昨天：下一筆 18:00 才出現（超過 30 分）→ 彈性 5 小時（9:00～14:00），11:00～14:00 扣午休共 120 分', yr('丁幹部') && yr('丁幹部').status === 'chk' && yr('丁幹部').gapMin === 120 && /超過 30 分鐘：11:00～14:00 無出勤紀錄 120 分/.test(yr('丁幹部').text), yr('丁幹部'));
c('昨天：2 小時到了 20 分鐘內報班 → 有後續', yr('甲幹部') && yr('甲幹部').status === 'ok' && /後續：11:20 報班/.test(yr('甲幹部').text), yr('甲幹部'));
const my = JSON.stringify(await (await fetch(B + '/api/my-attendance', { headers: { 'X-Device': tk.c } })).json());
c('本人出勤紀錄／試算：無出勤紀錄 180 分併進早退分鐘', /無出勤紀錄 180 分/.test(my) && /"supChk":1/.test(my) && /"earlyMin":180/.test(my), my.slice(my.indexOf('supChk') - 40, my.indexOf('supChk') + 60));
const my2 = JSON.stringify(await (await fetch(B + '/api/my-attendance', { headers: { 'X-Device': tk.g } })).json());
c('一般同仁沒有這個標記', !/supChk|supRule/.test(my2), '');
const N = await adm('from=' + day(y0 - 24 * H) + '&to=' + day(y0 - 24 * H)), nr = (N.rows || []).filter((r) => r.name === '乙幹部');
c('前晚 18:30 上班、隔天 06:35 同案場下班：夜班代班成立，隔天不另外標', nr.length === 1 && nr[0].status === 'ok' && /夜班，隔天 06:35 下班/.test(nr[0].text), nr);
for (const r of t) console.log(r.join(' '));
console.log(t.every((r) => r[0] === 'PASS') ? 'PASS ' + t.length + '/' + t.length : 'FAIL');
