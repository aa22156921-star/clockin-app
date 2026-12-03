
/* 示範版專用：每 15 分鐘補上假員工「今天」的班表與打卡，讓示範資料永遠是最新的 */
async function demoTick(env) {
  const DB = env.DB, now = Date.now();
  const CODE = { 1: "A", 2: "D", 3: "D", 4: "N", 5: "D", 6: "N", 7: "D", 8: "D", 9: "N", 10: "D", 11: "D", 12: "N" };
  const SH = { D: ["08:00", "20:00"], N: ["20:00", "08:00"], A: ["09:00", "18:00"] };
  const emps = (await DB.prepare("SELECT id, site_id FROM employees WHERE id <= 12 AND emp_no GLOB 'D0[01][0-9]'").all()).results;
  const sites = {};
  for (const s of (await DB.prepare("SELECT id, lat, lng FROM sites").all()).results) sites[s.id] = s;
  for (const off of [-1, 0, 1]) {
    const date = twDate(now + off * 864e5), dn = Math.floor(Date.parse(date + "T00:00:00Z") / 864e5), wd = new Date(date + "T00:00:00Z").getUTCDay();
    let rows = (await DB.prepare("SELECT emp_id, shift_code FROM schedule WHERE date = ? AND emp_id <= 12").bind(date).all()).results;
    if (!rows.length) {
      for (const e of emps) {
        const c = CODE[e.id]; if (!c) continue;
        const rest = c === "A" ? (wd === 0 || wd === 6) : [0, 4].includes((dn + e.id) % 7);
        if (rest) continue;
        await DB.prepare("INSERT OR IGNORE INTO schedule (emp_id, date, shift_code, site_id) VALUES (?, ?, ?, ?)").bind(e.id, date, c, e.site_id).run();
        rows.push({ emp_id: e.id, shift_code: c });
      }
    }
    if (off > 0) continue;
    for (const r of rows) {
      const e = emps.find((x) => x.id === r.emp_id), sh = SH[r.shift_code]; if (!e || !sh) continue;
      const rnd = (k) => { const x = Math.sin(e.id * 97.13 + dn * 13.7 + k * 7.31) * 10000; return x - Math.floor(x); };
      if (rnd(4) < 0.04) continue;
      const start = twMs(date, sh[0]), end = twMs(date, sh[1]) + (r.shift_code === "N" ? 864e5 : 0);
      const tin = start + Math.round(rnd(1) * 21 - 18) * 6e4 + (rnd(2) < 0.08 ? 14 * 6e4 : 0) + Math.floor(rnd(7) * 59) * 1e3;
      const tout = end + Math.round(rnd(3) * 12) * 6e4 + Math.floor(rnd(8) * 59) * 1e3;
      const s = sites[e.site_id || 1] || sites[1]; if (!s) continue;
      for (const [kind, t, far] of [["in", tin, rnd(5) < 0.06], ["out", tout, false]]) {
        if (t > now) continue;
        const had = await DB.prepare("SELECT 1 FROM pings WHERE emp_id = ? AND kind = ? AND ms BETWEEN ? AND ?").bind(e.id, kind, t - 3 * 36e5, t + 3 * 36e5).first();
        if (had) continue;
        const R = far ? 0.0045 : 0.0011;
        await DB.prepare("INSERT INTO pings (emp_id, ms, lat, lng, acc, ua, kind) VALUES (?, ?, ?, ?, ?, 'demo', ?)")
          .bind(e.id, t, +(s.lat + (rnd(6) - 0.5) * 2 * R).toFixed(6), +(s.lng + (rnd(9) - 0.5) * 2 * R).toFixed(6), 8 + Math.round(rnd(10) * 30), kind).run();
      }
    }
  }
}
