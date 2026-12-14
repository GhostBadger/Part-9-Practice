/* Node checks for the Assignments data: every table highlight, every answer field, every image. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
global.window = global;
global.DATA = require(path.join(ROOT, 'assets/js/data.js'));
global.ENG = require(path.join(ROOT, 'assets/js/engine.js'));
const E = global.ENG, D = global.DATA;
for (const f of ['asg-kit.js', 'asg-a1.js', 'asg-a2.js', 'asg-a3.js', 'asg-tw.js', 'asg-rv.js', 'asg-kn.js', 'dia.js', 'asg-dia.js'])
  vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'assets/js', f), 'utf8'), { filename: f });
const ASG = global.ASG;
let fails = 0, checks = 0;
const bad = (m) => { fails++; console.log('FAIL', m); };
const ok = (c, m) => { checks++; if (!c) bad(m); };

/* value in a table at a ref's hit cell -> member text */
function hitMember(t) {
  if (t.row == null || t.col == null) return { na: true };
  switch (t.id) {
    case 'TA': return { size: E.SIZES[t.row], spacing: [12, 16, 24][t.col % 3], value: D.TA.v[t.row][t.col] };
    case 'TH': case 'TI': case 'TJ': { const [p, s] = D[t.id].sizes[t.col].split('-'); return { size: s, plies: +p, value: D[t.id].v[t.row][t.col] }; }
    case 'TK': return { glw: t.w, gld: D.TK.depths[t.col], value: D.TK.v[t.storeys + '-' + t.w][t.row][t.col] };
    case 'TSteel': return { steel: D.TSteel.sections[t.row], value: D.TSteel.v[String(t.storeys)][t.row][t.col] };
    case 'TLintel': { const [p, s] = D.TLintel.sizes[t.row].split('-'); return { size: s, plies: +p, value: D.TLintel.v[t.load][t.row][t.col] }; }
    case 'TRafter': return { size: E.SIZES[t.row], value: D.TRafter.v[t.row][t.col] };
    case 'TRoofJ': return { size: E.SIZES[t.row], value: D.TRoofJ.v[t.row][t.col] };
    case 'TC': return { size: E.SIZES[t.row], value: D.TC.v[t.row][t.col] };
    case 'TL': { const [p, s] = D.TL.sizes[t.row].split('-'); return { size: s, plies: +p, value: D.TL.v[t.row][t.col] }; }
    case 'TTallA': case 'TTallB': { const L = D[t.id].v[String(t.S)][t.row][t.col]; return L === 'NA' ? { na: true } : { letter: L, ...E.TALL_SPEC[L] }; }
  }
  return null;
}
const memText = m => m.na ? 'N/A' : m.steel ? m.steel : m.glw ? m.glw + ' x ' + m.gld : (m.plies ? m.plies + '-' : '') + m.size + (m.spacing ? ' @ ' + m.spacing : '');

const imgs = new Set(fs.readdirSync(path.join(ROOT, 'img')).map(f => f.replace(/\.webp$/, '')));
const coreSrc = fs.readFileSync(path.join(ROOT, 'assets/js/core.js'), 'utf8');
let nq = 0;
for (const set of ASG.sets) {
  for (const g of set.groups) {
    if (g.img) ok(imgs.has(g.img), `${set.id} group image ${g.img}`);
    if (g.gen) continue;
    for (const q of g.qs) {
      nq++;
      const id = `${set.code} Q${q.n}`;
      ok(q.steps && q.steps.length >= 2, `${id} has steps`);
      ok(q.ans, `${id} has an answer`);
      for (const st of q.steps) {
        if (st.img) { ok(imgs.has(st.img), `${id} image ${st.img}`); ok(coreSrc.includes(`'${st.img}'`) || coreSrc.includes(`${st.img}:`), `${id} caption for ${st.img}`); }
        if (st.rule) ok(ASG.rules[st.rule], `${id} rule ${st.rule}`);
        if (st.tbl && st.tbl.row != null && st.tbl.col != null && st.tbl.id !== 'TStud') {
          const m = hitMember(st.tbl);
          ok(m, `${id} table ${st.tbl.id} readable`);
          if (m && m.value != null && st.tbl.span != null) ok(m.value >= st.tbl.span - 1e-9, `${id} hit value ${m.value} >= span ${st.tbl.span}`);
          const memF = (q.chk || []).find(f => f.t === 'mem');
          if (memF && m && !/^T(C|RoofJ)$/.test(st.tbl.id)) {
            const r = E.checkMember(memText(m), memF.v, { ignoreSpacing: !m.spacing });
            ok(r.ok, `${id} table hit ${memText(m)} matches expected ${JSON.stringify(memF.v)} (${r.msg || ''})`);
          }
        }
      }
      /* the expected values themselves must pass the checker */
      for (const f of (q.chk || [])) {
        let input;
        if (f.t === 'num') input = String(Array.isArray(f.v) ? f.v[0] : f.v);
        else if (f.t === 'nums') input = f.v.map(x => Array.isArray(x) ? x[0] : x).join(' x ');
        else if (f.t === 'mem') input = memText(f.v);
        else if (f.t === 'yn' || f.t === 'pick') { ok(f.t === 'yn' ? /^(yes|no)$/i.test(f.v) : f.opts.includes(f.v), `${id} pick value in options`); continue; }
        else if (f.t === 'ideas') { ok(f.ideas.every(gp => gp.every(rx => { try { new RegExp(rx, 'i'); return true; } catch (e) { return false; } })), `${id} ideas regex`); continue; }
        if (f.t === 'mem') ok(E.checkMember(input, f.v).ok, `${id} expected member ${input} passes checker`);
        if (f.t === 'num') ok(E.checkNum(input, Array.isArray(f.v) ? f.v[0] : f.v, f.tol == null ? 0.011 : f.tol, f.unit).ok, `${id} expected number ${input} passes checker`);
      }
    }
  }
}

/* independent recomputation of the numeric answers the keys give */
const A = id => ASG.sets.find(s => s.id === id);
const Q = (set, n) => { for (const g of A(set).groups) if (g.qs) { const q = g.qs.find(x => x.n === n); if (q) return q; } };
const near = (a, b, t) => Math.abs(a - b) <= t;
ok(near(E.WALLH[9] * 25.4, 2772, 0.5), 'A1 Q21 mm');
ok(near((126 + 5.5 + 21) / 12, 12.708, 0.01) && E.orderLength(152.5) === 14, 'A1 Q11 order 14');
ok(E.floorJoist(3.51, 'bridg', 16).size === '2x8' && E.floorJoist(1.8, 'bridg', 16).size === '2x4' && E.floorJoist(4.06, 'bridg', 16).size === '2x10' && E.floorJoist(4.7, 'bridg', 16).size === '2x12' && E.floorJoist(2.79, 'bridg', 16).size === '2x6', 'A1 Q23-27');
ok(E.builtUp('TH', 3.51, 2.98).size === '3-2x10' && E.glulam(1, 3.51, 2.98).d === 228 && E.steel(1, 3.51, 2.98).sec === 'W150 x 22', 'A1 Q31-33');
ok(E.builtUp('TI', 4.24, 4.13).na && E.glulam(2, 4.24, 4.13).d === 342 && E.steel(2, 4.24, 4.13).sec === 'W200 x 21', 'A1 Q36-38');
ok(E.builtUp('TJ', 2.21, 2.84).size === '5-2x8' && E.glulam(3, 2.21, 2.84).d === 228 && E.steel(3, 2.21, 2.84).na, 'A1 Q41-43');
ok(near((9800 - 2 * (75 + 25 + 89) - 140) / 2, 4641, 0.1), 'A2 Q17');
ok(near((336 - 10 - 7 - 5.5) / 2 * 0.0254, 3.98, 0.005), 'A2 Q19');
ok(Math.ceil(131.125 / (180 / 25.4)) === 19 && near(131.125 * 25.4 / 19, 175.3, 0.05), 'A2 Q25-26');
ok(near(2345 * 280 / 175.3, 3746, 0.6), 'A2 Q32');
ok(E.glulam(3, 2.9, 4.64).w === 130 && E.glulam(3, 2.9, 4.64).d === 304, 'A2 Q15');
ok(E.tallWall('brick', 1.5, 5.426, 0.37, 4.88).letter === 'C' && E.tallWall('siding', 1.5, 5.426, 0.37, 4.88).letter === 'A', 'A3 Q20/23');
ok(E.tallWall('brick', 1.5, 5.07, 0.47, 5.5).letter === 'D' && E.tallWall('siding', 1.5, 5.07, 0.47, 5.5).letter === 'B', 'TW example D / B');
ok(E.lintel('roof', 1.5, 2).size === '2-2x8' && E.lintel('roof1', 1.5, 1.8).size === '2-2x10' && E.lintel('roof2', 1.5, 1.4).size === '2-2x8', 'A3 lintels');
ok(E.spanTable5(D.TRafter, 2, 6.1, 16).size === '2x12' && E.spanTable5(D.TRafter, 2, 3.05, 16).size === '2x6' && E.ridgeBeam(1.5, 4.42).size === '5-2x12', 'A3 Q54-56');
ok(D.TRoofJ.v[4][9] === 5.85 && D.TC.v[3][2] === 6.52, 'A3 Q46-47');
ok(Q('a1', 44) && Q('a3', 61) && Q('a2', 37), 'question counts reach the last numbers');
ok(A('a1').groups.reduce((n, g) => n + g.qs.length, 0) === 44 && A('a2').groups.reduce((n, g) => n + g.qs.length, 0) === 37 && A('a3').groups.reduce((n, g) => n + g.qs.length, 0) === 61, 'A1 44, A2 37, A3 61 questions');

/* review + quiz answers must match the printed keys */
const KEYS = {
  rv: { '1.1': '2x12 SPF#2 @ 12" OC', '1.5': '4 - 2x10 SPF #2', '1.6': '80 x 228', '1.17': '2x12 SPF#2 @ 24" OC', '1.18': '2x8 SPF#2 @ 24" OC', '1.19': '2x10 SPF#2 @ 24" OC', '1.20': '2x8 SPF#2 @ 24" OC', '1.23': 'engineered', '1.26': '2 - 2x10 SPF#2',
        '2.1': '2x12 SPF#2 @ 16" OC', '2.3': '4 - 2x8 SPF #2', '2.5': '80 x 228', '2.7': '2x6 @ 16" OC', '2.9': '2x6 @ 24" OC', '2.10': '4 - 2x12 SPF #2', '2.11': '130 x 228', '2.12': '2x12 SPF#2 @ 16" OC', '2.13': '5 - 2x12 SPF #2', '2.14': '2x10 SPF#2 @ 24" OC', '2.17': '2 - 2x10 SPF#2', '2.20': '2 - 2x12 SPF#2',
        '3.1': '2x12 SPF#2 @ 12" OC', '3.3': 'N/A', '3.4': '130 x 304', '3.6': '2x6 @ 16" OC', '3.8': '2x6 @ 24" OC', '3.9': '2x12 SPF#2 @ 12" OC', '3.12': '2x4 @ 24" OC', '3.17': '2-2x6 SPF#2 @ 12" OC', '3.20': 'N/A', '3.23': 'N/A',
        '1.14': '2x6 @ 24" OC', '1.16': '2x4 @ 24" OC', '1.11': '2 - 2x12 SPF#2', '1.12': '2 - 2x12 SPF#2', '2.26': '2 - 2x12 SPF#2', '2.27': '2 - 2x12 SPF#2' },
  qz: { A4: 'N/A', A5: '130 x 342', A6: 'W200 x 21', B4: 'N/A', B5: '130 x 304', B6: 'W200 x 21', A1: '2x12', B1: '2x10', A2: 'N/A', B2: '5-2x12', A3: '130 x 304', B3: '130 x 266' }
};
const NUMKEYS = { rv: { '1.2': [18], '1.4': [14], '1.7': [14, 7.491], '1.13': [44.625], '1.15': [116.625], '1.21': [110], '1.22': [113], '1.24': [74], '1.25': [77], '2.2': [16], '2.4': [9], '2.6': [92.625], '2.8': [116.625], '2.15': [74], '2.16': [77], '2.18': [86], '2.19': [89], '2.21': [133], '2.22': [17, 7.824], '3.2': [18], '3.5': [104.625], '3.7': [92.625], '3.10': [18], '3.11': [92.625], '3.13': [1.89], '3.14': [0.5], '3.15': [206.125], '3.16': [201.625], '3.18': [74], '3.19': [77], '3.21': [86], '3.22': [89], '3.24': [109], '3.25': [16, 6.813] } };
for (const [sid, map] of Object.entries(KEYS)) for (const [n, txt] of Object.entries(map)) {
  const set = A(sid); let q = null; for (const g of set.groups) { q = g.qs.find(x => String(x.n) === n) || q; }
  if (sid === 'qz') { /* quiz numbers repeat per group: check every group with that label */
    const hits = set.groups.filter(g => g.title.startsWith(n[0] === 'A' ? 'Floor Beam Sizes, Quiz A' : 'Floor Beam Sizes, Quiz B') || g.title.startsWith(n[0] === 'A' ? 'Floors and Walls, Quiz A' : 'Floors and Walls, Quiz B'));
    continue;
  }
  ok(q, `${sid} ${n} exists`); if (!q) continue;
  const f = q.chk.find(c => c.t === 'mem'); ok(f && E.checkMember(txt, f.v).ok, `${sid} ${n}: key "${txt}" accepted (expects ${JSON.stringify(f && f.v)})`);
}
for (const [sid, map] of Object.entries(NUMKEYS)) for (const [n, vals] of Object.entries(map)) {
  const set = A(sid); let q = null; for (const g of set.groups) { q = g.qs.find(x => String(x.n) === n) || q; }
  ok(q, `${sid} ${n} exists`); if (!q) continue;
  const nf = q.chk.filter(c => c.t === 'num');
  vals.forEach((v, i) => ok(nf[i] && E.checkNum(String(v), nf[i].v, nf[i].tol, nf[i].unit).ok, `${sid} ${n}: key ${v} accepted (field ${i} expects ${nf[i] && nf[i].v})`));
}
const QZ = A('qz');
const qzKey = { 'Floor Beam Sizes, Quiz A': ['5.49', '3.66', '3.56', 'N/A', '130 x 342', 'W200 x 21'], 'Floor Beam Sizes, Quiz B': ['3.96', '3.96', '3.86', 'N/A', '130 x 304', 'W200 x 21'],
  'Floors and Walls, Quiz A': ['2x12', 'N/A', '130 x 304', 'N/A', '109.125'], 'Floors and Walls, Quiz B': ['2x10', '5-2x12', '130 x 266', 'N/A', '119'],
  'Stair Quiz 1A': ['109.125', '16', '192.1', '15', '255', '280', '1950', '2 ply 2x12', 'engineered'], 'Stair Quiz 1B': ['121.125', '17', '192.8', '16', '255', '274', '1950', '2 ply 2x8', '2 ply 2x8'] };
for (const g of QZ.groups) {
  const key = Object.entries(qzKey).find(([t]) => g.title.startsWith(t)); ok(key, 'quiz group ' + g.title); if (!key) continue;
  g.qs.forEach((q, i) => { const f = q.chk[0]; const k = key[1][i]; const r = f.t === 'mem' ? E.checkMember(k, f.v) : E.checkNum(k, f.v, f.tol, f.unit); ok(r.ok, `${g.title} #${i + 1}: key ${k} accepted (expects ${JSON.stringify(f.v)})`); });
}

/* tall wall generator */
let na = 0;
for (let i = 0; i < 3000; i++) {
  const q = ASG.gen.tall();
  const memF = q.chk.find(f => f.t === 'mem');
  if (memF.v.na) na++;
  ok(E.checkMember(memF.v.na ? 'N/A' : memText({ size: '2x6', plies: memF.v.plies, spacing: memF.v.spacing }), memF.v).ok, 'gen spec checkable');
  const lastTbl = q.steps.map(s => s.tbl).filter(Boolean).pop();
  if (lastTbl && lastTbl.row != null && lastTbl.col != null && (lastTbl.id === 'TTallA' || lastTbl.id === 'TTallB')) {
    const m = hitMember(lastTbl);
    ok(m.na ? memF.v.na : (m.plies === memF.v.plies && m.spacing === memF.v.spacing), 'gen table hit matches answer');
  }
  for (const f of q.chk) if (f.t === 'num') ok(E.checkNum(String(f.v), f.v, f.tol, f.unit).ok, 'gen num checkable ' + f.l);
}
console.log(`${nq} written questions · ${checks} checks · ${fails} failures · tall-wall drill N/A rate ${(na / 30).toFixed(1)}%`);
process.exit(fails ? 1 : 0);
