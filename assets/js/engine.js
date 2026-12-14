/* ===== Wood Design engine: lookups, scenario generator, answer checking ===== */
(function (root) {
const D = root.DATA || (typeof require !== 'undefined' ? require('./data.js') : null);

/* ---------- small utils ---------- */
const r2 = x => Math.round(x * 100 + 1e-9) / 100;
const r3 = x => Math.round(x * 1000 + 1e-9) / 1000;
const r1 = x => Math.round(x * 10 + 1e-9) / 10;
const in2m = i => i * 0.0254;
const m2in = m => m / 0.0254;
let RNG = Math.random;
const rand = () => RNG();
const ri = (a, b) => a + Math.floor(rand() * (b - a + 1));
const pick = a => a[Math.floor(rand() * a.length)];
const chance = p => rand() < p;
function seedRandom(seed) { let s = seed >>> 0; RNG = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function unseed() { RNG = Math.random; }

function frac8(x) { // inches -> "109 1/8"
  const neg = x < 0; x = Math.abs(x);
  let whole = Math.floor(x + 1e-9), f = Math.round((x - whole) * 8);
  if (f === 8) { whole++; f = 0; }
  let s = String(whole);
  if (f) { let n = f, d = 8; while (n % 2 === 0) { n /= 2; d /= 2; } s = (whole ? whole + ' ' : '') + n + '/' + d; }
  return (neg ? '-' : '') + s;
}
function ftin(inches) { // 197 -> 16'-5"
  inches = Math.round(inches * 8) / 8;
  const ft = Math.floor(inches / 12 + 1e-9); const i = inches - ft * 12;
  return ft + "'-" + frac8(i) + '"';
}
const num = x => (Math.round(x * 1000) / 1000).toString();
const fmtm = x => r2(x).toFixed(2);

/* ---------- lumber ---------- */
const SIZES = ['2x4', '2x6', '2x8', '2x10', '2x12'];
const DEPTH = { '2x3': 2.5, '2x4': 3.5, '2x6': 5.5, '2x8': 7.25, '2x10': 9.25, '2x12': 11.25, '3x4': 3.5 };
const METRIC = { '2x3': '38 × 64', '2x4': '38 × 89', '2x6': '38 × 140', '2x8': '38 × 184', '2x10': '38 × 235', '2x12': '38 × 286', '3x4': '64 × 89' };
const SPACINGS = [12, 16, 24];
const SPMM = { 12: 300, 16: 400, 24: 600 };
const SCOLS = [1, 1.5, 2, 2.5, 3];
const SLROWS = [2.4, 3, 3.6, 4.2, 4.8, 5.4, 6];
const WALLH = { 8: 97.125, 9: 109.125, 10: 121.125, 12: 145.125 };

/* ---------- conventions ---------- */
function snowCalc(Ss, Sr) {
  const raw = 0.55 * Ss + Sr;
  const S = r2(Math.max(1, raw));
  const col = SCOLS.find(v => S <= v + 1e-9) || null;
  return { raw: r2(raw), S, col, min: raw < 1 };
}
function windCol(q) { return [0.4, 0.45, 0.5, 0.6].find(v => q <= v + 1e-9) || null; }
function slRow(L) { // supported length -> table row (teacher: 4.9 -> 4.8, 6.1 -> 6.0)
  L = r2(L);
  if (L <= 2.4) return 2.4; if (L <= 3.0) return 3; if (L <= 3.6) return 3.6; if (L <= 4.2) return 4.2;
  if (L <= 4.9) return 4.8; if (L <= 5.4) return 5.4; if (L <= 6.1) return 6; return null;
}
function studLenRow(L) { return [3.8, 4.2, 4.6, 5.0, 5.3, 5.6].find(v => r2(L) <= v + 1e-9) || null; }
function roofLenRow(L) { L = r2(L); if (L <= 3) return 3; if (L <= 6.1) return 6; return null; }
const orderLength = inches => { const ft = inches / 12; let n = Math.ceil(ft / 2 - 1e-9) * 2; if (n < 8) n = 8; return n; };

/* ---------- table lookups (each returns answer + where it came from) ---------- */
const JCASE = { strap: 0, bridg: 1, both: 2 };
const JCASE_NAME = { strap: 'with strapping', bridg: 'with bridging', both: 'with strapping and bridging' };
function floorJoist(spanM, cs, spacing) { // spacing optional
  const ci = JCASE[cs];
  const v = (s, sp) => D.TA.v[SIZES.indexOf(s)][ci * 3 + SPACINGS.indexOf(sp)];
  if (spacing) {
    const s = SIZES.find(s => v(s, spacing) >= spanM);
    return s ? { size: s, spacing, value: v(s, spacing), row: SIZES.indexOf(s), col: ci * 3 + SPACINGS.indexOf(spacing) } : { na: true, col: ci * 3 + SPACINGS.indexOf(spacing) };
  }
  for (const s of SIZES) {
    const ok = SPACINGS.filter(sp => v(s, sp) >= spanM);
    if (ok.length) { const sp = Math.max(...ok); return { size: s, spacing: sp, value: v(s, sp), row: SIZES.indexOf(s), col: ci * 3 + SPACINGS.indexOf(sp) }; }
  }
  return { na: true };
}
function spanTable5(tbl, Scol, spanM, spacing) { // rafters / roof joists, tbl.v rows=size, cols = S x spacing
  const si = SCOLS.indexOf(Scol);
  const col = si * 3 + SPACINGS.indexOf(spacing);
  const s = SIZES.find(s => tbl.v[SIZES.indexOf(s)][col] >= spanM);
  return s ? { size: s, spacing, value: tbl.v[SIZES.indexOf(s)][col], row: SIZES.indexOf(s), col } : { na: true, col };
}
function ceilingJoist(spanM, spacing) {
  const col = SPACINGS.indexOf(spacing);
  const s = SIZES.find(s => D.TC.v[SIZES.indexOf(s)][col] >= spanM);
  return s ? { size: s, spacing, value: D.TC.v[SIZES.indexOf(s)][col], row: SIZES.indexOf(s), col } : { na: true, col };
}
function builtUp(tid, clearM, L) {
  const row = slRow(L); const t = D[tid];
  if (row == null) return { na: true, reason: 'supported length over 6.1 m' };
  const ri_ = SLROWS.indexOf(row);
  const ci = t.v[ri_].findIndex(x => x >= clearM);
  return ci < 0 ? { na: true, row: ri_, rowVal: row } : { size: t.sizes[ci], value: t.v[ri_][ci], row: ri_, col: ci, rowVal: row };
}
function glulam(storeys, clearM, L) {
  const row = slRow(L); if (row == null) return { na: true };
  const ri_ = SLROWS.indexOf(row);
  for (let di = 0; di < D.TK.depths.length; di++) {
    for (const w of [80, 130]) {
      const val = D.TK.v[storeys + '-' + w][ri_][di];
      if (val >= clearM) return { w, d: D.TK.depths[di], value: val, row: ri_, col: di, rowVal: row, storeys };
    }
  }
  return { na: true, row: ri_, rowVal: row, storeys };
}
function steel(storeys, clearM, L) {
  if (storeys > 2) return { na: true, reason: 'Table 9.23.4.3 only covers 1 or 2 storeys supported' };
  const row = slRow(L); if (row == null) return { na: true };
  const ci = SLROWS.indexOf(row);
  const tb = D.TSteel.v[String(storeys)];
  const i = tb.findIndex(r => r[ci] >= clearM);
  return i < 0 ? { na: true, row: ci, rowVal: row, storeys } : { sec: D.TSteel.sections[i], value: tb[i][ci], row: i, col: ci, rowVal: row, storeys };
}
function ridgeBeam(Scol, clearM) {
  const ci = SCOLS.indexOf(Scol);
  const i = D.TL.v.findIndex(r => r[ci] >= clearM);
  return i < 0 ? { na: true, col: ci } : { size: D.TL.sizes[i], value: D.TL.v[i][ci], row: i, col: ci };
}
const LOADKEY = ['roof', 'roof1', 'roof2', 'roof3'];
const LOADNAME = { roof: 'roof and ceiling only', roof1: 'roof, ceiling and 1 storey', roof2: 'roof, ceiling and 2 storeys', roof3: 'roof, ceiling and 3 storeys' };
function lintel(load, Scol, clearM, interior) {
  const ci = interior ? 5 : SCOLS.indexOf(Scol);
  const tb = D.TLintel.v[load];
  const i = tb.findIndex(r => r[ci] >= clearM);
  return i < 0 ? { na: true, col: ci, load } : { size: D.TLintel.sizes[i], value: tb[i][ci], row: i, col: ci, load };
}
function stud(loads, lenM) { // exterior walls, standard sizes (teacher's sheet ignores 2x3 / 3x4)
  const opts = D.TStud.ext[loads].filter(o => o[0] !== '2x3' && o[0] !== '3x4');
  const ok = opts.filter(o => r2(lenM) <= o[2] + 1e-9);
  if (!ok.length) return { na: true, opts };
  ok.sort((a, b) => b[1] - a[1] || DEPTH[a[0]] - DEPTH[b[0]]);
  return { size: ok[0][0], spacing: ok[0][1], max: ok[0][2], opts };
}
const TALL_SPEC = { A: { plies: 1, size: '2x6', spacing: 16, txt: '1 ply 2x6 SPF#2 @ 16" OC' }, B: { plies: 1, size: '2x6', spacing: 12, txt: '1 ply 2x6 SPF#2 @ 12" OC' }, C: { plies: 2, size: '2x6', spacing: 16, txt: '2 ply 2x6 SPF#2 @ 16" OC' }, D: { plies: 2, size: '2x6', spacing: 12, txt: '2 ply 2x6 SPF#2 @ 12" OC' } };
function tallWall(clad, Scol, lenM, q50, roofLenM) {
  const t = clad === 'brick' ? D.TTallA : D.TTallB;
  const lr = studLenRow(lenM), wc = windCol(q50), rl = roofLenRow(roofLenM);
  if (!lr || !wc || !rl) return { na: true, lr, wc, rl };
  const rowI = t.studLen.indexOf(lr); const colI = t.roofLen.indexOf(rl) * 4 + t.wind.indexOf(wc);
  const letter = t.v[String(Scol)][rowI][colI];
  if (!letter || letter === 'NA') return { na: true, lr, wc, rl, rowI, colI };
  return { letter, spec: TALL_SPEC[letter], lr, wc, rl, rowI, colI, table: clad === 'brick' ? 'TTallA' : 'TTallB' };
}

/* ---------- answer parsing ---------- */
function parseNumber(s) {
  if (s == null) return NaN; s = String(s).trim().replace(/,/g, '').replace(/(\d) (\d{3})(?![\d\/])/g, '$1$2');
  let fm = s.match(/^\s*1\s*in\s*(\d+(?:\.\d+)?)/i); if (fm) return parseFloat(fm[1]);
  fm = s.match(/^\s*(\d+)\s*\/\s*(\d+)\s*(?:$|[^\d])/); if (fm) return fm[1] / fm[2];
  let m = s.match(/(-?\d+(?:\.\d+)?)\s*['’]\s*-?\s*(\d+(?:\.\d+)?)?(?:\s+(\d+)\/(\d+))?/);
  if (m && /^\s*-?\d+(?:\.\d+)?\s*['’]/.test(s)) { let v = parseFloat(m[1]) * 12 + (m[2] ? parseFloat(m[2]) : 0) + (m[3] ? m[3] / m[4] : 0); return { ftin: v }; }
  m = s.match(/(-?\d+(?:\.\d+)?)(?:\s*[- ]\s*(\d+)\/(\d+))?/);
  if (!m) return NaN;
  let v = parseFloat(m[1]); if (m[2]) v += m[2] / m[3];
  return v;
}
const METRIC2NOM = { 89: '2x4', 140: '2x6', 184: '2x8', 235: '2x10', 286: '2x12' };
function parseMember(raw) {
  const out = { raw: raw || '' };
  let s = (raw || '').toLowerCase().replace(/×/g, 'x').replace(/\*/g, 'x').replace(/spf\s*#?\s*\d?/g, ' ').replace(/no\.?\s*[12]/g, ' ').replace(/#\s*[12]/g, ' ');
  if (/\bn\s*\/?\s*a\b|none|engineer|design|not\s+(?:allowed|permitted|possible)|no\s+(?:size|option)/.test(s)) { out.na = true; return out; }
  let m = s.match(/w\s*(\d{3})\s*x?\s*(\d{2})/);
  if (m) { out.steel = 'W' + m[1] + ' x ' + m[2]; return out; }
  m = s.match(/\b(80|130)\s*(?:mm)?\s*x\s*(\d{3})\b/);
  if (m) { out.glw = +m[1]; out.gld = +m[2]; return out; }
  m = s.match(/\b(\d{3})\s*x\s*(80|130)\b/);
  if (m) { out.glw = +m[2]; out.gld = +m[1]; return out; }
  // lumber size (nominal or metric)
  let sizeIdx = -1, sizeLen = 0;
  m = s.match(/\b38\s*x\s*(89|140|184|235|286)\b/);
  if (m) { out.size = METRIC2NOM[m[1]]; sizeIdx = m.index; sizeLen = m[0].length; }
  else { m = s.match(/\b2\s*x\s*(4|6|8|10|12)\b/); if (m) { out.size = '2x' + m[1]; sizeIdx = m.index; sizeLen = m[0].length; } }
  if (sizeIdx >= 0) {
    const before = s.slice(0, sizeIdx);
    const pm = before.match(/(\d)\s*(?:ply|plies|pcs?|pieces?|[-–\/()]|x)*\s*$/);
    if (pm) out.plies = +pm[1];
    if (/double|doubled/.test(before)) out.plies = 2; if (/triple|tripled/.test(before)) out.plies = 3; if (/single/.test(before)) out.plies = 1;
    const after = s.slice(0, sizeIdx) + ' ' + s.slice(sizeIdx + sizeLen);
    let sm = after.match(/@\s*(\d{2,3})/) || after.match(/\b(12|16|24|300|305|400|406|600|610)\s*(?:"|''|in\b|inch|o\.?\s*c|mm)/) || after.match(/\b(12|16|24|300|305|400|406|600|610)\b/);
    if (sm) { let v = +sm[1]; v = { 300: 12, 305: 12, 400: 16, 406: 16, 600: 24, 610: 24 }[v] || v; if ([12, 16, 24].includes(v)) out.spacing = v; }
  }
  if (/^\s*[abcd]\s*$/.test(s)) out.letter = s.trim().toUpperCase();
  return out;
}
/* expected: {na} | {size, spacing?, plies?} | {glw,gld} | {steel} | tall {letter,spec} */
function checkMember(input, exp, opts = {}) {
  const p = parseMember(input);
  if (!String(input || '').trim()) return { ok: false, empty: true, msg: 'Type an answer first.' };
  if (exp.na) return p.na ? { ok: true } : { ok: false, msg: 'Nothing in the table works here.' };
  if (p.na) return { ok: false, msg: 'There is a size in the table that works.' };
  if (exp.steel) { const ok = p.steel && p.steel.replace(/\s/g, '') === exp.steel.replace(/\s/g, ''); return { ok, msg: ok ? '' : 'Check the section: shallowest depth first, then lightest.' }; }
  if (exp.glw) { if (!p.glw) return { ok: false, msg: 'Give it as width x depth, e.g. 80 x 228.' }; const ok = p.glw === exp.glw && p.gld === exp.gld; return { ok, msg: ok ? '' : (p.gld === exp.gld ? 'Right depth, wrong width (use the narrower width when both work).' : 'Not the shallowest beam that works.') }; }
  if (exp.letter && p.letter) return { ok: p.letter === exp.letter };
  if (!p.size) return { ok: false, msg: 'Could not read a lumber size, e.g. 2x10 or 3-2x10.' };
  if (p.size !== exp.size) return { ok: false, msg: 'Wrong size.' };
  if (exp.plies && (p.plies || 1) !== exp.plies) return { ok: false, msg: 'Right size, wrong number of plies.' };
  if (exp.spacing && !opts.ignoreSpacing) {
    if (!p.spacing) return { ok: false, partial: true, msg: 'Right size. Add the spacing too (e.g. @ 16" OC).' };
    if (p.spacing !== exp.spacing) return { ok: false, msg: 'Right size, wrong spacing.' };
  }
  return { ok: true };
}
function checkNum(input, exp, tol, unit) {
  if (!String(input || '').trim()) return { ok: false, empty: true, msg: 'Type a number first.' };
  let v = parseNumber(input);
  if (v && typeof v === 'object') v = unit === 'ft' ? v.ftin / 12 : v.ftin;
  if (isNaN(v)) return { ok: false, msg: 'Could not read a number.' };
  const ok = Math.abs(v - exp) <= (tol == null ? 0.011 : tol) + 1e-9;
  return { ok, msg: ok ? '' : '' };
}
function checkChoice(input, exp) { return { ok: String(input).trim().toLowerCase() === String(exp).trim().toLowerCase() }; }

/* ---------- display helpers for answers ---------- */
const memTxt = (r, spf = true) => r.na ? 'N/A (not in the table – engineered)' : r.steel ? r.steel : r.glw ? r.glw + ' x ' + r.gld : ((r.plies ? r.plies + ' - ' : '') + r.size + (spf ? ' SPF#2' : '') + (r.spacing ? ' @ ' + r.spacing + '" OC' : ''));

/* ===================================================================
   SCENARIO GENERATOR – building sections like the Test 1 review
   =================================================================== */
function goodOrderSpan(inches) { // keep joist spans unambiguous for "order length" (at least 9" below a 2-ft step)
  const n = orderLength(inches + 1);
  return inches + 9 <= n * 12;
}
function genScenario(opt = {}) {
  const type = opt.type || pick(['bungalow', 'twostorey', 'twostorey']);
  const city = opt.city || pick(D.SB1.filter(c => c[1] <= 3.4));
  const occ = chance(0.85) ? 'private' : 'public';
  const roof = opt.roof || (chance(0.65) ? 'rafters' : 'cathedral');
  const subfloor = chance(0.8) ? 0.625 : 0.75;
  const fdn = pick([8, 8, 8, 10]);
  const cladding = type === 'twostorey' && chance(0.35) ? 'brick' : pick(['siding', 'siding', 'stucco']);
  const wide = chance(0.1);
  // building width & joist spans
  let W, JA, JB, tries = 0;
  const beamW = 4;
  do {
    W = wide ? ri(66, 67) * 6 : ri(52, 64) * 6; // inches (26'..32' step 6"), or 33'-33'6"
    const tot = W - 2 * fdn - beamW;
    JA = Math.round(tot * (0.45 + rand() * 0.12)); JB = tot - JA;
    tries++;
  } while ((!goodOrderSpan(JA) || !goodOrderSpan(JB) || in2m(Math.max(JA, JB)) > 5.0 || Math.min(JA, JB) < 120) && tries < 400);
  const colSp = ri(24, 39) * 4; // 8'-0" .. 13'-0" step 4"
  const mainWall = pick([8, 9, 9, 10]);
  const upperWall = pick([8, 8, 9]);
  const bsmtClear = pick([93, 94, 96]); // floor to underside of joists (bungalow stair)
  const joistCase = pick(['bridg', 'bridg', 'bridg', 'strap', 'both']);
  const pitch = pick([4, 5, 6, 8, 10, 12]);
  const S = snowCalc(city[1], city[2]);
  const finished = chance(0.5) ? 0.5 : 0;
  const nosing = pick([0.75, 1]);
  const sc = { id: Math.random().toString(36).slice(2, 8), type, city: { name: city[0], Ss: city[1], Sr: city[2], q10: city[3], q50: city[4], page: city[5] }, occ, roof, subfloor, fdn, cladding, W, JA, JB, colSp, mainWall, upperWall, bsmtClear, joistCase, pitch, S, finished, nosing };
  // members (drawing letters)
  const L = 'ABCDEFGHIJKLMN'.split(''); let k = 0; const lab = {};
  const next = key => (lab[key] = L[k++]);
  next('joistA'); next('joistB'); next('beam');
  next('wallMain');
  if (type === 'twostorey') { next('wallUpper'); next('joist2'); }
  if (roof === 'rafters') { next('rafter'); next('ceiling'); } else { next('roofJoist'); next('ridge'); }
  sc.foyer = type === 'twostorey' && chance(0.45);
  if (sc.foyer) next('tall');
  sc.lab = lab;
  // derived dims
  sc.joistA = floorJoist(r2(in2m(JA)), joistCase);
  if (sc.joistA.na) { sc.joistCase = 'bridg'; sc.joistA = floorJoist(r2(in2m(JA)), 'bridg'); }
  sc.joistSize = sc.joistA.na ? '2x12' : sc.joistA.size;
  sc.supL = r2(in2m(W / 2));
  sc.beamClear = r2(in2m(colSp - 4));
  sc.storeysOnBeam = type === 'twostorey' ? 2 : 1;
  // roof geometry
  const wallT = 5.5;
  if (roof === 'rafters') {
    sc.rafterSpan = Math.round(((W - 2 * wallT) / 2 - 0.75) );
    const intW = 3.5;
    const cF = Math.round(JA + fdn - wallT + beamW / 2 - intW / 2);
    sc.ceilF = cF; sc.ceilH = Math.round(W - 2 * wallT - intW - cF);
  } else {
    sc.rjSpan = Math.round((W - 2 * wallT) / 2 - 2.25);
    sc.ridgeColSp = ri(24, 36) * 4;
    sc.ridgeClear = r2(in2m(sc.ridgeColSp - 4));
  }
  // stairs
  sc.stairParallel = chance(0.72);
  sc.header = sc.stairParallel ? pick([30, 36, 40, 42, 44, 48, 50, 54, 58, 60, 72]) : pick([108, 116, 120, 123, 126, 130, 134]);
  // openings
  sc.openMain = pick([{ k: 'patio door', w: 60 }, { k: 'patio door', w: 72 }, { k: 'patio door', w: 72 }, { k: 'patio door', w: 96 }, { k: 'patio door', w: 108 }, { k: 'window', w: 36 }, { k: 'window', w: 48 }, { k: 'window', w: 48 }, { k: 'window', w: 60 }, { k: 'window', w: 60 }, { k: 'window', w: 72 }, { k: 'window', w: 84 }, { k: 'door', w: 36 }, { k: 'door', w: 32 }, { k: 'window', w: 144 }]);
  sc.openUpper = pick([{ k: 'window', w: 36 }, { k: 'window', w: 48 }, { k: 'window', w: 60 }, { k: 'window', w: 72 }, { k: 'window', w: 84 }, { k: 'window', w: 96 }]);
  sc.splitCols = ri(1, 4);
  return sc;
}

function givenList(sc) {
  const g = [];
  g.push((sc.occ === 'private' ? 'Private dwelling' : 'Public building') + ' in ' + sc.city.name + ', Ontario');
  g.push(sc.fdn + '" foundation walls');
  g.push(sc.cladding === 'brick' ? 'Brick veneer on the ' + (sc.foyer ? 'foyer wall ' + sc.lab.tall : 'front') + ', siding elsewhere' : (sc.cladding === 'stucco' ? 'Stucco' : 'Siding'));
  g.push(frac8(sc.subfloor) + '" subfloor');
  if (sc.finished) g.push('1/2" finished floors on every level');
  g.push(frac8(sc.nosing) + '" nosing on stairs');
  g.push('SPF No. 1 / No. 2 lumber unless noted');
  return g;
}

/* ---------- question builders ---------- */
function Q(o) { return Object.assign({ tol: 0.011 }, o); }
function snowSteps(sc) {
  const s = sc.S;
  return [
    { t: `Find <b>${sc.city.name}</b> in SB-1 Table 2: S<sub>s</sub> = ${sc.city.Ss} kPa, S<sub>r</sub> = ${sc.city.Sr} kPa.`, tbl: { id: 'SB1', city: sc.city.name } },
    { t: `S = C<sub>b</sub>·S<sub>s</sub> + S<sub>r</sub> = 0.55 × ${sc.city.Ss} + ${sc.city.Sr} = <b>${s.raw.toFixed(2)} kPa</b>` + (s.min ? ' → less than 1.0, so use the minimum <b>1.0 kPa</b> (9.4.2.2.(2))' : '') + '.' },
    { t: `Round <b>up</b> to the next table column: use <b>${s.col.toFixed(1)} kPa</b>.` }
  ];
}
function buildQuestions(sc) {
  const qs = []; const lab = sc.lab; const two = sc.type === 'twostorey';
  const jSpanA = r2(in2m(sc.JA)), jSpanB = r2(in2m(sc.JB));
  const jc = sc.joistCase;
  // 1 joist A
  const ja = sc.joistA;
  qs.push(Q({
    key: 'joistA', group: 'Floor joists', kind: 'member', ph: 'e.g. 2x10 @ 16" OC',
    prompt: `Specify floor joist ${lab.joistA} assuming General Cases ${JCASE_NAME[jc]}${jc === 'bridg' ? ' only' : ''}.`,
    exp: ja, ans: memTxt(ja),
    steps: [
      { t: `Clear span from the drawing: ${ftin(sc.JA)} × 0.0254 = <b>${fmtm(jSpanA)} m</b>.` },
      { t: `Table 9.23.4.2-A, SPF No.1/No.2, "${JCASE_NAME[jc]}" columns. Go down the sizes until one reaches ${fmtm(jSpanA)} m, then take the <b>largest spacing</b> that still works for that size.`, tbl: { id: 'TA', row: ja.row, col: ja.col, span: jSpanA } },
      { t: ja.na ? 'No size works, so this joist must be engineered.' : `<b>${memTxt(ja)}</b> – allowable ${fmtm(ja.value)} m ≥ ${fmtm(jSpanA)} m.` }
    ], ref: 'Table 9.23.4.2-A', img: 'tA'
  }));
  // 2 order length
  const ol = orderLength(sc.JA + 3);
  qs.push(Q({
    key: 'orderA', group: 'Floor joists', kind: 'num', unit: 'ft', ph: 'feet',
    prompt: `What length of joist ${lab.joistA} should you order (feet)?`, exp: ol, tol: 0.01, ans: ol + "'",
    steps: [
      { t: `Clear span ${ftin(sc.JA)} plus bearing at each end (on the sill plate and on the beam) ≈ ${ftin(sc.JA + 3)} to ${ftin(sc.JA + 8)}.` },
      { t: `Lumber comes in 2-ft steps (8', 10', 12', 14', 16', 18', 20'). Round up: order <b>${ol}'</b>.` }
    ], ref: '—'
  }));
  // 3 joist B
  const jb = floorJoist(jSpanB, jc);
  const expB = ja.na ? { na: true } : { size: ja.size, spacing: ja.spacing };
  qs.push(Q({
    key: 'joistB', group: 'Floor joists', kind: 'member', ph: 'e.g. 2x10 @ 16" OC',
    prompt: `What should you specify for floor joist ${lab.joistB}? (Its clear span is ${ftin(sc.JB)}.)`,
    exp: expB, ans: memTxt(expB) + ' – same as joist ' + lab.joistA, knowledge: true,
    steps: [
      { t: `On its own, joist ${lab.joistB} (${fmtm(jSpanB)} m) could be ${jb.na ? 'N/A' : memTxt(jb)}.`, tbl: { id: 'TA', row: jb.row, col: jb.col, span: jSpanB } },
      { t: `But both sides of the floor sit on the same beam and carry the same subfloor: <b>keep the same depth (mandatory)</b> and the same spacing (preferred). Answer: <b>${memTxt(expB)}</b>.` }
    ], ref: 'Teacher convention'
  }));
  // 4-5 beam basics
  qs.push(Q({
    key: 'supL', group: 'Beams', kind: 'num', unit: 'm', ph: 'metres',
    prompt: `What is the supported joist length for floor beam ${lab.beam} (m)?`, exp: sc.supL, tol: 0.02, ans: fmtm(sc.supL) + ' m',
    steps: [{ t: `Supported length = half the sum of the joist spans on both sides = ½ × building width = ½ × ${ftin(sc.W)} = ${ftin(sc.W / 2)} = <b>${fmtm(sc.supL)} m</b>.`, img: 'tH-dia' }], ref: 'Table 9.23.4.2-H note'
  }));
  qs.push(Q({
    key: 'beamClear', group: 'Beams', kind: 'num', unit: 'm', ph: 'metres',
    prompt: `What is the clear span of floor beam ${lab.beam} (m)?`, exp: sc.beamClear, tol: 0.011, ans: fmtm(sc.beamClear) + ' m',
    steps: [{ t: `Clear span = column spacing − column width (100 mm ≈ 4"). ${ftin(sc.colSp)} − 4" = ${ftin(sc.colSp - 4)} = <b>${fmtm(sc.beamClear)} m</b>.` }], ref: 'Teacher convention (100 mm columns)'
  }));
  const st = sc.storeysOnBeam; const tid = st === 1 ? 'TH' : st === 2 ? 'TI' : 'TJ';
  const bu = builtUp(tid, sc.beamClear, sc.supL);
  const stTxt = st === 1 ? 'one floor' : st + ' floors';
  const whyFloors = two ? `The beam carries the first floor <b>and</b> the bearing wall above it carries the second floor, so it supports <b>2 floors</b> → Table 9.23.4.2-I.` : `Bungalow: the beam supports <b>1 floor</b> (the roof bears on the exterior walls) → Table 9.23.4.2-H.`;
  qs.push(Q({
    key: 'builtUp', group: 'Beams', kind: 'member', ph: 'e.g. 4-2x10 or N/A',
    prompt: `Specify the shallowest built-up floor beam ${lab.beam}.`, exp: bu.na ? { na: true } : { size: bu.size.split('-')[1], plies: +bu.size[0] }, ans: bu.na ? 'N/A' : bu.size.replace('-', ' - ') + ' SPF#2',
    steps: [
      { t: whyFloors },
      { t: `Supported length ${fmtm(sc.supL)} m → use the <b>${bu.rowVal || slRow(sc.supL)} m</b> row (round up; 4.9 → 4.8).` },
      { t: `Read across the row from the shallowest (3-2x8) until a span ≥ ${fmtm(sc.beamClear)} m.`, tbl: { id: tid, row: bu.row, col: bu.col, span: sc.beamClear } },
      { t: bu.na ? '<b>N/A</b> – nothing in the row reaches the clear span.' : `<b>${bu.size.replace('-', ' - ')} SPF#2</b> (${fmtm(bu.value)} m ≥ ${fmtm(sc.beamClear)} m). Depth beats ply count: a 5-2x8 is shallower than a 3-2x10.` }
    ], ref: 'Table 9.23.4.2-' + tid[1], img: tid + '-dia'
  }));
  const gl = glulam(st, sc.beamClear, sc.supL);
  qs.push(Q({
    key: 'glulam', group: 'Beams', kind: 'member', ph: 'e.g. 80 x 228',
    prompt: `Specify the shallowest glulam floor beam ${lab.beam}.`, exp: gl.na ? { na: true } : { glw: gl.w, gld: gl.d }, ans: gl.na ? 'N/A' : gl.w + ' x ' + gl.d,
    steps: [
      { t: `Table 9.23.4.2-K, block for <b>${st} storey${st > 1 ? 's' : ''}</b> supported, row ${gl.rowVal} m.` },
      { t: `Go left to right by depth. At each depth check 80 mm wide first, then 130 mm.`, tbl: { id: 'TK', storeys: st, row: gl.row, col: gl.col, w: gl.w, span: sc.beamClear } },
      { t: gl.na ? 'N/A' : `<b>${gl.w} x ${gl.d}</b> (${fmtm(gl.value)} m ≥ ${fmtm(sc.beamClear)} m).` }
    ], ref: 'Table 9.23.4.2-K', img: 'tK-dia'
  }));
  const stl = steel(st, sc.beamClear, sc.supL);
  qs.push(Q({
    key: 'steel', group: 'Beams', kind: 'member', ph: 'e.g. W200 x 21',
    prompt: `Specify the shallowest steel floor beam ${lab.beam}.`, exp: stl.na ? { na: true } : { steel: stl.sec }, ans: stl.na ? 'N/A' : stl.sec,
    steps: [
      { t: `Table 9.23.4.3, "${st === 1 ? 'One Storey' : 'Two Storeys'} Supported", column ${stl.rowVal} m supported joist length.`, tbl: { id: 'TSteel', storeys: st, row: stl.row, col: stl.col, span: sc.beamClear } },
      { t: stl.na ? 'N/A' : `Sections are listed shallowest first (W150, W200, W250, W310). First one ≥ ${fmtm(sc.beamClear)} m: <b>${stl.sec}</b> (${stl.value} m).` }
    ], ref: 'Table 9.23.4.3', img: 'tSteel-dia'
  }));
  const ncol = sc.splitCols, nsp = ncol + 1;
  qs.push(Q({
    key: 'splices', group: 'Beams', kind: 'num', unit: '', ph: 'number', knowledge: true,
    prompt: `If built-up beam ${lab.beam} has ${ncol} column${ncol > 1 ? 's' : ''} (${nsp} spans), how many allowable splice locations are there?`, exp: 3 * nsp - 3, tol: 0, ans: String(3 * nsp - 3),
    steps: [
      { t: `Joints are allowed over each support (column): <b>${ncol}</b>.` },
      { t: `Joints are also allowed within 150 mm of the end quarter points of each clear span (2 per span = ${2 * nsp}), but <b>not</b> the quarter points closest to the ends of the beam (−2): <b>${2 * nsp - 2}</b>.` },
      { t: `Total = ${ncol} + ${2 * nsp - 2} = <b>${3 * nsp - 3}</b>.` }
    ], ref: '9.23.8.3.(2) and (3)'
  }));
  // walls
  const wallQ = (key, wl, nom, loads, loadTxt) => {
    const h = WALLH[nom], len = h - 4.5, lm = r2(in2m(len));
    qs.push(Q({ key: key + 'Len', group: 'Walls', kind: 'num', unit: 'in', ph: 'inches',
      prompt: `What is the stud length for wall ${wl} (in)?`, exp: len, tol: 0.07, ans: num(len) + '"',
      steps: [{ t: `A ${nom}' wall is ${frac8(h)}" before drywall (bottom plate to top of double top plate).`, img: 'wall-heights' }, { t: `Stud = wall height − 3 plates (3 × 1½" = 4½"): ${frac8(h)} − 4½ = <b>${frac8(len)}" = ${fmtm(lm)} m</b>.` }], ref: 'Table 9.23.10.1 post-it' }));
    const sd = stud(loads, lm);
    qs.push(Q({ key: key + 'Stud', group: 'Walls', kind: 'member', ph: 'e.g. 2x6 @ 24" OC',
      prompt: `Specify a stud for wall ${wl} if the studs are on the maximum spacing.`, exp: sd.na ? { na: true } : { size: sd.size, spacing: sd.spacing }, ans: sd.na ? 'Not in Table 9.23.10.1 – go to Tables 9.23.10.1-A/B' : sd.size + ' @ ' + sd.spacing + '" OC',
      steps: [
        { t: `Wall ${wl} is exterior and supports <b>${loadTxt}</b>.` },
        { t: `Table 9.23.10.1, Exterior, "${{ roof: 'Roof with or without attic storage', roof1: 'Roof … plus one floor', roof2: 'Roof … plus 2 floors', roof3: 'Roof … plus 3 floors' }[loads]}". Max unsupported height = stud length (${fmtm(lm)} m), not wall height.`, tbl: { id: 'TStud', loads, len: lm } },
        { t: sd.na ? 'No row is tall enough – use the tall wall tables.' : `Of the rows tall enough, take the one with the biggest spacing (standard sizes only): <b>${sd.size} @ ${sd.spacing}" OC</b> (max ${sd.max} m).` }
      ], ref: 'Table 9.23.10.1', img: 'stud-notes' }));
    return { h, len, lm };
  };
  if (two) {
    wallQ('wallMain', lab.wallMain, sc.mainWall, 'roof1', 'the roof + 1 floor');
    wallQ('wallUpper', lab.wallUpper, sc.upperWall, 'roof', 'the roof only');
  } else {
    wallQ('wallMain', lab.wallMain, sc.mainWall, 'roof', 'the roof only');
  }
  // snow load
  qs.push(Q({ key: 'snow', group: 'Loads', kind: 'num', unit: 'kPa', ph: 'kPa',
    prompt: `Calculate the specified snow load S for ${sc.city.name} (kPa).`, exp: sc.S.S, tol: 0.011, ans: sc.S.S.toFixed(2) + ' kPa (use ' + sc.S.col.toFixed(1) + ' kPa column)',
    steps: snowSteps(sc), ref: '9.4.2.2.(1) + SB-1' }));
  // roof
  const Sc = sc.S.col;
  if (sc.roof === 'rafters') {
    const span = r2(in2m(sc.rafterSpan));
    const collar = chance(0.3);
    const useSpan = collar ? r2(span / 2) : span;
    const tbl = Sc <= 2 ? 'F' : 'G';
    const rf = spanTable5(D.TRafter, Sc, useSpan, 24);
    qs.push(Q({ key: 'rafter', group: 'Roof', kind: 'member', ph: 'e.g. 2x10 @ 24" OC',
      prompt: `Specify rafter ${lab.rafter} ${collar ? 'with a collar tie at mid-height' : 'without collar ties'}, for the maximum spacing. (Rafter clear span = ${ftin(sc.rafterSpan)}.)`,
      exp: rf.na ? { na: true } : { size: rf.size, spacing: 24 }, ans: memTxt(rf),
      steps: [
        ...snowSteps(sc),
        { t: `Rafter span is measured <b>horizontally</b>: ${ftin(sc.rafterSpan)} = ${fmtm(span)} m.` + (collar ? ` A collar tie at mid-height halves it: <b>${fmtm(useSpan)} m</b>.` : '') },
        { t: `Table 9.23.4.2-${tbl} (rafters), S = ${Sc.toFixed(1)} kPa, max spacing 600 mm (24"). Smallest size ≥ ${fmtm(useSpan)} m:`, tbl: { id: 'TRafter', row: rf.row, col: rf.col, span: useSpan, S: Sc } },
        { t: rf.na ? 'N/A' : `<b>${memTxt(rf)}</b> (${fmtm(rf.value)} m).` }
      ], ref: 'Table 9.23.4.2-' + tbl, img: 'rafter-dia' }));
    const cj = r2(in2m(Math.max(sc.ceilF, sc.ceilH)));
    const cjl = sc.ceilF >= sc.ceilH ? 'longer side' : 'longer side';
    const cr = ceilingJoist(cj, 24);
    qs.push(Q({ key: 'ceiling', group: 'Roof', kind: 'member', ph: 'e.g. 2x8 @ 24" OC',
      prompt: `Specify ceiling joist ${lab.ceiling} (attic not accessible by a stairway). Clear spans: ${ftin(sc.ceilF)} and ${ftin(sc.ceilH)}.`,
      exp: cr.na ? { na: true } : { size: cr.size, spacing: 24 }, ans: memTxt(cr),
      steps: [
        { t: `Ceiling joists should match the rafter spacing (24" OC). Size for the ${cjl}: ${fmtm(cj)} m.` },
        { t: `Table 9.23.4.2-C, SPF No.1/No.2, 600 mm column:`, tbl: { id: 'TC', row: cr.row, col: cr.col, span: cj } },
        { t: cr.na ? 'N/A' : `<b>${memTxt(cr)}</b> (${fmtm(cr.value)} m ≥ ${fmtm(cj)} m).` }
      ], ref: 'Table 9.23.4.2-C', img: 'rafter-dia' }));
  } else {
    const span = r2(in2m(sc.rjSpan));
    const tbl = Sc <= 2 ? 'D' : 'E';
    const rj = spanTable5(D.TRoofJ, Sc, span, 24);
    qs.push(Q({ key: 'roofJoist', group: 'Roof', kind: 'member', ph: 'e.g. 2x10 @ 24" OC',
      prompt: `Specify roof joist ${lab.roofJoist} for the maximum spacing. (Roof joist clear span = ${ftin(sc.rjSpan)}.)`,
      exp: rj.na ? { na: true } : { size: rj.size, spacing: 24 }, ans: memTxt(rj),
      steps: [
        ...snowSteps(sc),
        { t: `Roof joist span is measured horizontally: ${fmtm(span)} m. Collar ties cannot reduce roof joist spans.` },
        { t: `Table 9.23.4.2-${tbl} (roof joists), S = ${Sc.toFixed(1)} kPa, 600 mm spacing:`, tbl: { id: 'TRoofJ', row: rj.row, col: rj.col, span, S: Sc } },
        { t: rj.na ? 'N/A' : `<b>${memTxt(rj)}</b> (${fmtm(rj.value)} m). Real world: you may go deeper to fit the insulation (R-value).` }
      ], ref: 'Table 9.23.4.2-' + tbl, img: 'roofjoist-dia' }));
    const tooWide = sc.W > 32 * 12 + 2;
    const rb = tooWide ? { na: true } : ridgeBeam(Sc, sc.ridgeClear);
    qs.push(Q({ key: 'ridge', group: 'Roof', kind: 'member', ph: 'e.g. 4-2x10',
      prompt: `Specify the shallowest built-up ridge beam ${lab.ridge}. (Ridge posts at ${ftin(sc.ridgeColSp)} OC.)`,
      exp: rb.na ? { na: true } : { size: rb.size.split('-')[1], plies: +rb.size[0] }, ans: rb.na ? 'N/A' : rb.size.replace('-', ' - ') + ' SPF#2',
      steps: [
        { t: tooWide ? `Building width ${ftin(sc.W)} is over 32' (9.8 m), so the supported length is over 4.9 m: Table 9.23.4.2-L does not apply → <b>N/A</b> (9.23.14.8.(2)).` : `Building width ${ftin(sc.W)} ≤ 32' (9.8 m) ✓. Clear span = post spacing − 4" = ${ftin(sc.ridgeColSp - 4)} = ${fmtm(sc.ridgeClear)} m.` },
        ...(tooWide ? [] : [{ t: `Table 9.23.4.2-L, S = ${Sc.toFixed(1)} kPa column, top to bottom:`, tbl: { id: 'TL', row: rb.row, col: rb.col, span: sc.ridgeClear } },
          { t: rb.na ? 'N/A' : `<b>${rb.size.replace('-', ' - ')} SPF#2</b> (${fmtm(rb.value)} m).` }])
      ], ref: 'Table 9.23.4.2-L', img: 'ridge-dia' }));
  }
  // lintels
  const lintelQ = (wl, open, load, keyp) => {
    const cs = open.w + 2, csm = r2(in2m(cs));
    const tr = csm <= 3 ? 1 : 2; const tl = cs + tr * 2 * 1.5;
    qs.push(Q({ key: keyp + 'Clear', group: 'Lintels', kind: 'num', unit: 'in', ph: 'inches',
      prompt: `What is the clear span of a lintel in wall ${wl} for a ${ftin(open.w).replace(/-0"$/, '')} ${open.k} (in)?`, exp: cs, tol: 0.01, ans: cs + '"',
      steps: [{ t: `Clear span = rough stud opening (RSO) = ${open.k} width + 2" = ${open.w} + 2 = <b>${cs}"</b> (${fmtm(csm)} m).`, img: 'lintel-dia' }], ref: 'Teacher convention' }));
    qs.push(Q({ key: keyp + 'Total', group: 'Lintels', kind: 'num', unit: 'in', ph: 'inches',
      prompt: `What is the total length of the lintel in wall ${wl} for the ${ftin(open.w).replace(/-0"$/, '')} ${open.k} (in)?`, exp: tl, tol: 0.01, ans: num(tl) + '"',
      steps: [{ t: `Clear span ${fmtm(csm)} m is ${csm <= 3 ? '≤ 3 m → 1 trimmer stud at each end' : '> 3 m → 2 trimmer studs at each end'}.` }, { t: `Total = ${cs} + ${tr * 2} × 1½" = <b>${num(tl)}"</b>.` }], ref: 'Table 9.23.12.3-C notes 4 & 5', img: 'lintel-dia' }));
    const tooWide = sc.W > 32 * 12 + 2;
    const li = tooWide ? { na: true } : lintel(load, Sc, csm, false);
    qs.push(Q({ key: keyp + 'Size', group: 'Lintels', kind: 'member', ph: 'e.g. 2-2x10',
      prompt: `Specify the shallowest lintel in wall ${wl} for the ${ftin(open.w).replace(/-0"$/, '')} ${open.k}.`, exp: li.na ? { na: true } : { size: li.size.split('-')[1], plies: 2 }, ans: li.na ? (tooWide ? "N/A – building wider than 32'" : 'Engineered (nothing in the table)') : li.size.replace('-', ' - ') + ' SPF#2',
      steps: tooWide ? [{ t: `Building width ${ftin(sc.W)} > 32' (9.8 m). Table 9.23.12.3-C assumes joists ≤ 4.9 m and trusses ≤ 9.8 m → <b>N/A</b>.`, img: 'lintel-loads' }] : [
        { t: `Wall ${wl} carries <b>${LOADNAME[load]}</b>.`, img: 'lintel-loads' },
        { t: `Specified snow load column: ${Sc.toFixed(1)} kPa (S = ${sc.S.S.toFixed(2)}).` },
        { t: `Table 9.23.12.3-C, exterior walls, top to bottom in the "${LOADNAME[load]}" block:`, tbl: { id: 'TLintel', load, row: li.row, col: li.col, span: csm } },
        { t: li.na ? 'Nothing in the block reaches the span → <b>engineered</b>.' : `<b>${li.size.replace('-', ' - ')} SPF#2</b> (${fmtm(li.value)} m ≥ ${fmtm(csm)} m).` }
      ], ref: 'Table 9.23.12.3-C', img: 'tLintel' }));
  };
  lintelQ(lab.wallMain, sc.openMain, two ? 'roof1' : 'roof', 'linMain');
  if (two) lintelQ(lab.wallUpper, sc.openUpper, 'roof', 'linUp');
  // stairs
  const pub = sc.occ === 'public';
  const maxR = pub ? 180 : 200, maxRin = pub ? 7.087 : 7.875;
  const jd = DEPTH[sc.joistSize];
  let rise, riseSteps;
  if (two) {
    const h = WALLH[sc.mainWall];
    const j2 = sc.joistSize;
    rise = h + DEPTH[j2] + sc.subfloor;
    riseSteps = `Wall ${frac8(h)}" + ${j2} joist ${frac8(DEPTH[j2])}" + subfloor ${frac8(sc.subfloor)}"` + (sc.finished ? ' (finished floors are equal top and bottom, so they cancel)' : '') + ` = <b>${num(rise)}"</b>`;
  } else {
    rise = sc.bsmtClear + jd + sc.subfloor;
    riseSteps = `Basement floor to underside of joists ${frac8(sc.bsmtClear)}" + ${sc.joistSize} joist ${frac8(jd)}" + subfloor ${frac8(sc.subfloor)}"` + (sc.finished ? ' (+ ½" finished floor upstairs; the basement slab has none, so add it)' : '') + ' = ';
    if (sc.finished) rise += 0.5;
    riseSteps += `<b>${num(rise)}"</b>`;
  }
  const fromTo = two ? 'the first floor to the second floor' : 'the basement floor to the main floor';
  qs.push(Q({ key: 'rise', group: 'Stairs', kind: 'num', unit: 'in', ph: 'inches', prompt: `Calculate the total rise from ${fromTo} (in).`, exp: rise, tol: 0.07, ans: num(rise) + '"', steps: [{ t: riseSteps, img: 'stair-lesson' }], ref: 'Stair lesson' }));
  const nR = Math.ceil(rise / maxRin - 1e-9);
  const actIn = rise / nR, actMm = rise * 25.4 / nR;
  const metricAsk = chance(0.5);
  qs.push(Q({ key: 'risers', group: 'Stairs', kind: 'num', unit: '', ph: 'number', prompt: `What is the minimum number of risers from ${fromTo}?`, exp: nR, tol: 0, ans: String(nR),
    steps: [{ t: `${pub ? 'Public' : 'Private'} stair: max rise ${maxR} mm = ${maxRin}".`, tbl: { id: 'T984', pub } }, { t: `${num(rise)}" ÷ ${maxRin}" = ${(rise / maxRin).toFixed(2)} → always round <b>up</b>: <b>${nR} risers</b>.` }], ref: 'Table 9.8.4.1' }));
  qs.push(Q({ key: 'riserH', group: 'Stairs', kind: 'num', unit: metricAsk ? 'mm' : 'in', ph: metricAsk ? 'mm' : 'inches', prompt: `What is the actual riser height from ${fromTo} (${metricAsk ? 'mm' : 'in'})?`, exp: metricAsk ? r1(actMm) : r3(actIn), tol: metricAsk ? 0.15 : 0.006, ans: metricAsk ? r1(actMm) + ' mm' : r3(actIn) + '"',
    steps: [{ t: `Actual riser = total rise ÷ number of risers = ${num(rise)}" ÷ ${nR} = <b>${r3(actIn)}"</b> = ${num(rise)} × 25.4 ÷ ${nR} = <b>${r1(actMm)} mm</b>.` }], ref: 'Stair lesson' }));
  qs.push(Q({ key: 'treads', group: 'Stairs', kind: 'num', unit: '', ph: 'number', prompt: `What is the minimum number of treads from ${fromTo}?`, exp: nR - 1, tol: 0, ans: String(nR - 1), knowledge: true, steps: [{ t: `Treads = risers − 1 (the top floor is the last "tread"): ${nR} − 1 = <b>${nR - 1}</b>.` }], ref: 'Stair lesson' }));
  const run = pub ? 280 : 255; const nmm = Math.round(sc.nosing * 25.4);
  qs.push(Q({ key: 'tread', group: 'Stairs', kind: 'num', unit: 'mm', ph: 'mm', prompt: `What is the minimum tread depth (mm) with ${frac8(sc.nosing)}" nosing?`, exp: run + nmm, tol: 1.01, ans: (run + nmm) + ' mm',
    steps: [{ t: `Minimum run (${pub ? 'public' : 'private'}) = ${run} mm.`, tbl: { id: 'T984', pub } }, { t: `Tread depth = run + nosing = ${run} + ${nmm} = <b>${run + nmm} mm</b>.` }], ref: 'Table 9.8.4.1' }));
  qs.push(Q({ key: 'headroom', group: 'Stairs', kind: 'num', unit: 'mm', ph: 'mm', prompt: `What is the minimum headroom over the stair (mm)?`, exp: pub ? 2050 : 1950, tol: 0, ans: (pub ? 2050 : 1950) + ' mm', steps: [{ t: pub ? 'Public stairs: 2 050 mm (9.8.2.2.(2)).' : 'Stairs within a dwelling unit: <b>1 950 mm</b> (9.8.2.2.(3)).' }], ref: '9.8.2.2' }));
  const hm = in2m(sc.header);
  const hdr = hm > 3.2 ? { na: true } : { size: sc.joistSize, plies: hm > 1.2 ? 2 : 1 };
  const trm = hm > 2.0 ? { na: true } : { size: sc.joistSize, plies: hm > 0.8 ? 2 : 1 };
  const dirTxt = sc.stairParallel ? `the stairwell is ${sc.header}" wide and parallel to the joists` : `the header is ${ftin(sc.header)} long`;
  qs.push(Q({ key: 'header', group: 'Stairs', kind: 'member', ph: 'e.g. 2-2x12', prompt: `Specify the header for the stairwell opening, assuming ${dirTxt}.`, exp: hdr, ans: hdr.na ? 'Engineered (header > 3.2 m)' : (hdr.plies === 2 ? '2 - ' : '1 - ') + hdr.size + ' SPF#2',
    steps: [{ t: `Header length = ${sc.stairParallel ? 'stairwell width' : 'given'} = ${ftin(sc.header)} = ${fmtm(hm)} m.` }, { t: `9.23.9.5: double when over 1.2 m; calculate (engineer) when over 3.2 m. Same depth as the floor joists (${sc.joistSize}).` }, { t: `<b>${hdr.na ? 'Engineered' : hdr.plies + ' - ' + hdr.size + ' SPF#2'}</b>` }], ref: '9.23.9.5', img: 'bridging' }));
  qs.push(Q({ key: 'trimmer', group: 'Stairs', kind: 'member', ph: 'e.g. 2-2x12', prompt: `Specify the trimmer for the stairwell opening, assuming ${dirTxt}.`, exp: trm, ans: trm.na ? 'Engineered (header > 2 m)' : trm.plies + ' - ' + trm.size + ' SPF#2',
    steps: [{ t: `Trimmers depend on the <b>header</b> length (${fmtm(hm)} m). 9.23.9.6: double when the header is over 800 mm; calculate when the header is over 2 m.` }, { t: `<b>${trm.na ? 'Engineered' : trm.plies + ' - ' + trm.size + ' SPF#2'}</b>` }], ref: '9.23.9.6' }));
  // second floor joist (given spacing)
  if (two) {
    let sp2 = pick([12, 16, 16, 24]); let j2 = floorJoist(jSpanA, 'bridg', sp2); if (j2.na && sp2 !== 12) { sp2 = 12; j2 = floorJoist(jSpanA, 'bridg', sp2); }
    qs.push(Q({ key: 'joist2', group: 'Floor joists', kind: 'member', ph: 'e.g. 2x10', prompt: `What is the shallowest floor joist ${lab.joist2} @ ${sp2}" OC with bridging (General Cases)? Same clear span as joist ${lab.joistA}.`, exp: j2.na ? { na: true } : { size: j2.size }, ans: j2.na ? 'N/A' : j2.size + ' SPF#2',
      steps: [{ t: `Clear span ${fmtm(jSpanA)} m, bridging, ${SPMM[sp2]} mm (${sp2}") column:`, tbl: { id: 'TA', row: j2.row, col: j2.col, span: jSpanA } }, { t: j2.na ? 'N/A' : `<b>${j2.size}</b> (${fmtm(j2.value)} m).` }], ref: 'Table 9.23.4.2-A' }));
  }
  // tall wall
  if (sc.foyer) {
    const h = WALLH[sc.mainWall] + DEPTH[sc.joistSize] + sc.subfloor + WALLH[sc.upperWall];
    const len = h - 4.5, lm = r2(in2m(len));
    const roofL = r2(in2m(sc.W / 2));
    const clad = sc.cladding === 'brick' ? 'brick' : 'siding';
    const tw = tallWall(clad, Sc, lm, sc.city.q50, roofL);
    qs.push(Q({ key: 'tallH', group: 'Walls', kind: 'num', unit: 'in', ph: 'inches', prompt: `The foyer is open to the roof. What is the total height of wall ${lab.tall} (in)?`, exp: h, tol: 0.07, ans: num(h) + '"',
      steps: [{ t: `${frac8(WALLH[sc.mainWall])}" + ${sc.joistSize} ${frac8(DEPTH[sc.joistSize])}" + subfloor ${frac8(sc.subfloor)}" + ${frac8(WALLH[sc.upperWall])}" = <b>${num(h)}"</b>`, img: 'tallwall-example' }], ref: 'Tall wall example' }));
    qs.push(Q({ key: 'tallLen', group: 'Walls', kind: 'num', unit: 'in', ph: 'inches', prompt: `What is the stud length for wall ${lab.tall} (in)?`, exp: len, tol: 0.07, ans: num(len) + '"', steps: [{ t: `One continuous stud: ${num(h)} − 4½ = <b>${num(len)}"</b> = ${fmtm(lm)} m.` }], ref: 'Tall wall example' }));
    qs.push(Q({ key: 'wind', group: 'Loads', kind: 'num', unit: 'kPa', ph: 'kPa', prompt: `What hourly wind pressure should you use for the tall wall table (kPa)?`, exp: windCol(sc.city.q50), tol: 0.001, ans: windCol(sc.city.q50) + ' kPa',
      steps: [{ t: `SB-1: ${sc.city.name} q<sub>1/50</sub> = ${sc.city.q50} kPa (use the 1/50 column, not 1/10).`, tbl: { id: 'SB1', city: sc.city.name } }, { t: `Round up to the table's wind columns (0.40 / 0.45 / 0.50 / 0.60): <b>${windCol(sc.city.q50)} kPa</b>.` }], ref: 'SB-1 + Table 9.23.10.1-A/B' }));
    qs.push(Q({ key: 'tallStud', group: 'Walls', kind: 'member', ph: 'e.g. 2-2x6 @ 12" OC', prompt: `Specify the stud and spacing for tall wall ${lab.tall} (${clad === 'brick' ? 'brick veneer' : 'siding'}). The roof trusses do not bear on the interior wall.`,
      exp: tw.na ? { na: true } : { size: '2x6', plies: tw.spec.plies, spacing: tw.spec.spacing }, ans: tw.na ? 'N/A – stud too long for the table' : tw.spec.txt + ' (' + tw.letter + ')',
      steps: [
        { t: `Stud length ${fmtm(lm)} m → row <b>${tw.lr || '—'} m</b>. Specified snow load → ${Sc.toFixed(1)} kPa block. Wind ${sc.city.q50} → <b>${tw.wc}</b> kPa.` },
        { t: `Supported roof length = ½ × truss span = ½ × ${ftin(sc.W)} = ${fmtm(roofL)} m → <b>${tw.rl} m</b> column.` },
        { t: `Table 9.23.10.1-${clad === 'brick' ? 'A (brick veneer)' : 'B (siding)'}:`, tbl: tw.na ? null : { id: tw.table, S: Sc, row: tw.rowI, col: tw.colI } },
        { t: tw.na ? 'N/A' : `Letter <b>${tw.letter}</b> = <b>${tw.spec.txt}</b>.` }
      ], ref: 'Table 9.23.10.1-' + (clad === 'brick' ? 'A' : 'B'), img: clad === 'brick' ? 'tTallA' : 'tTallB' }));
  }
  qs.forEach((q, i) => { q.n = i + 1; q.sc = sc; });
  return qs;
}

/* ===================================================================
   CODE LOOKUP BANK (A1/A2/A3 style; many are parameterised)
   =================================================================== */
function codeBank() {
  const B = [];
  const add = o => B.push(Object.assign({ group: 'Code lookup', tol: 0.011 }, o));
  // fixed facts
  add({ key: 'c-maxspan', prompt: 'Under Part 9, what is the maximum clear span of any structural member (m)? Reference?', kind: 'num', unit: 'm', exp: 12.2, ans: '12.2 m', ref: '9.4.2.1.(1)(c)', refAsk: true });
  add({ key: 'c-sill', prompt: 'What is the minimum size of a sill plate (mm)? Give the smaller dimension × larger, e.g. 38 x 89. Reference?', kind: 'member', exp: { size: '2x4' }, ans: '38 x 89 mm', ref: '9.23.7.1.(1)', refAsk: true });
  add({ key: 'c-anchor-d', prompt: 'What is the minimum diameter of sill plate anchor bolts (mm)? Reference?', kind: 'num', unit: 'mm', exp: 12.7, ans: '12.7 mm', ref: '9.23.6.1.(2)(b)', refAsk: true });
  add({ key: 'c-anchor-s', prompt: 'What is the maximum spacing of anchor bolts for a Part 9 floor (mm)? Reference?', kind: 'num', unit: 'mm', exp: 2400, tol: 0, ans: '2 400 mm (7\'-10 1/2")', ref: '9.23.6.1.(2)(b)', refAsk: true });
  add({ key: 'c-beambear', prompt: 'What is the minimum end bearing for a W150x22 beam in a beam pocket (mm)? Reference?', kind: 'num', unit: 'mm', exp: 89, tol: 0, ans: '89 mm', ref: '9.23.8.1.(1)', refAsk: true });
  add({ key: 'c-joistbear', prompt: 'What is the minimum end bearing for floor joists (mm)? Reference?', kind: 'num', unit: 'mm', exp: 38, tol: 0, ans: '38 mm', ref: '9.23.9.1.(1)', refAsk: true });
  add({ key: 'c-roofjbear', prompt: 'What is the minimum allowable bearing for a roof joist (mm)? Reference?', kind: 'num', unit: 'mm', exp: 38, tol: 0, ans: '38 mm (1 1/2")', ref: '9.23.14.3.(1)', refAsk: true });
  add({ key: 'c-ridgebear', prompt: 'What is the minimum bearing for a ridge beam (mm)? Reference?', kind: 'num', unit: 'mm', exp: 89, tol: 0, ans: '89 mm', ref: '9.23.14.8.(1)(b)', refAsk: true });
  add({ key: 'c-bridgsp', prompt: 'What is the maximum spacing for cross-bridging in a Part 9 building (mm)? Reference?', kind: 'num', unit: 'mm', exp: 2100, tol: 0, ans: '2 100 mm (6\'-10 1/2")', ref: '9.23.9.4.(2)', refAsk: true });
  add({ key: 'c-riser', prompt: 'What is the maximum allowable riser height within a private dwelling unit (mm)? Reference?', kind: 'num', unit: 'mm', exp: 200, tol: 0, ans: '200 mm (7 7/8")', ref: 'Table 9.8.4.1', refAsk: true });
  add({ key: 'c-riserpub', prompt: 'What is the maximum riser height for a public stair (mm)?', kind: 'num', unit: 'mm', exp: 180, tol: 0, ans: '180 mm', ref: 'Table 9.8.4.1' });
  add({ key: 'c-runpriv', prompt: 'What is the minimum run for rectangular treads on a private stair (mm)?', kind: 'num', unit: 'mm', exp: 255, tol: 0, ans: '255 mm', ref: 'Table 9.8.4.1' });
  add({ key: 'c-runmax', prompt: 'What is the maximum run for rectangular treads on a private stair (mm)?', kind: 'num', unit: 'mm', exp: 355, tol: 0, ans: '355 mm', ref: 'Table 9.8.4.1' });
  add({ key: 'c-minrise', prompt: 'What is the minimum rise for any step (mm)?', kind: 'num', unit: 'mm', exp: 125, tol: 0, ans: '125 mm', ref: 'Table 9.8.4.1' });
  add({ key: 'c-ramp', prompt: 'What is the maximum allowable slope of a ramp for a house? Answer as "1 in __".', kind: 'num', unit: '1 in', exp: 10, tol: 0, ans: '1 in 10', ref: '9.8.5.4.(1)(a)(b)', refAsk: true });
  add({ key: 'c-steel3', prompt: 'Can you size a steel beam to support 3 floors in Part 9? (yes / no)', kind: 'yn', exp: 'no', ans: 'No – Table 9.23.4.3 only covers two storeys supported', ref: 'Table 9.23.4.3' });
  add({ key: 'c-col', prompt: 'What column width is assumed in Part 9 (mm)?', kind: 'num', unit: 'mm', exp: 100, tol: 0, ans: '100 mm', ref: 'Footing assumptions (Table 9.15.3.4)' });
  add({ key: 'c-headroom', prompt: 'What is the minimum headroom over stairs in a single dwelling unit (mm)? Reference?', kind: 'num', unit: 'mm', exp: 1950, tol: 0, ans: '1 950 mm', ref: '9.8.2.2.(3)', refAsk: true });
  add({ key: 'c-flight', prompt: 'What is the maximum vertical height of one flight of stairs (m)? Reference?', kind: 'num', unit: 'm', exp: 3.7, ans: '3.7 m', ref: '9.8.3.3.(1)', refAsk: true });
  add({ key: 'c-storeys', prompt: 'Maximum number of storeys in building height for a Part 9 building?', kind: 'num', unit: '', exp: 3, tol: 0, ans: '3', ref: 'A-1.3.3.3.(1)' });
  add({ key: 'c-area', prompt: 'Maximum building area for a Part 9 building (m²)?', kind: 'num', unit: 'm²', exp: 600, tol: 0, ans: '600 m² (6 458 ft²)', ref: 'A-1.3.3.3.(1)' });
  add({ key: 'c-live', prompt: 'Maximum live load on floors for Part 9 span tables (kPa)?', kind: 'num', unit: 'kPa', exp: 2.4, ans: '2.4 kPa (50 psf)', ref: '9.4.1.1.(2)' });
  add({ key: 'c-smallsp', prompt: 'Maximum spacing of small framing members in Part 9 (mm)?', kind: 'num', unit: 'mm', exp: 610, tol: 10, ans: '610 mm (24" o.c.)', ref: '9.4.2.1.(1)(b)' });
  add({ key: 'c-joistassume', prompt: 'What maximum floor joist clear span does Part 9 assume for footings and lintels (m)?', kind: 'num', unit: 'm', exp: 4.9, ans: '4.9 m (16 ft)', ref: '9.15.3.3.(1)(b)' });
  add({ key: 'c-hip', prompt: 'How much deeper than the common rafters must hip and valley rafters be (mm)?', kind: 'num', unit: 'mm', exp: 50, tol: 0, ans: '50 mm', ref: '9.23.14.6.(1)' });
  add({ key: 'c-collar', prompt: 'Collar ties longer than what length need lateral support near their centres (m)?', kind: 'num', unit: 'm', exp: 2.4, ans: '2.4 m', ref: '9.23.14.7.(2)' });
  add({ key: 'c-hole', prompt: 'Holes drilled in a floor joist can be at most what fraction of the joist depth? (e.g. 0.25)', kind: 'num', unit: '× depth', exp: 0.25, tol: 0.001, ans: '0.25 (¼ of the depth, at least 50 mm from the edges)', ref: '9.23.5.1.(1)' });
  add({ key: 'c-notch', prompt: 'A notch in a floor joist can be at most what fraction of the joist depth? (e.g. 0.5)', kind: 'num', unit: '× depth', exp: 0.333, tol: 0.004, ans: '0.333 (⅓ of the depth, on the top, within ½ the depth of the bearing)', ref: '9.23.5.2.(1)' });
  add({ key: 'c-studnotch', prompt: 'A loadbearing stud may be notched so the undamaged part is no less than what fraction of its depth? (e.g. 0.5)', kind: 'num', unit: '× depth', exp: 0.667, tol: 0.004, ans: '0.667 (⅔ of the depth)', ref: '9.23.5.3.(1)' });
  add({ key: 'c-topplate', prompt: 'Top plates may not be notched to leave less than what undamaged width (mm)?', kind: 'num', unit: 'mm', exp: 50, tol: 0, ans: '50 mm', ref: '9.23.5.4.(1)' });
  add({ key: 'c-nail-tail', prompt: 'How many 3¼" (82 mm) end nails fasten a tail joist to a header joist around a floor opening?', kind: 'num', unit: 'nails', exp: 5, tol: 0, ans: '5', ref: 'Table 9.23.3.4' });
  add({ key: 'c-nail-ht', prompt: 'How many 4" (101 mm) end nails fasten a header joist to a trimmer joist around a floor opening?', kind: 'num', unit: 'nails', exp: 3, tol: 0, ans: '3', ref: 'Table 9.23.3.4' });
  add({ key: 'c-nail-stud', prompt: 'How many 63 mm toe nails fasten a stud to a wall plate (each end)?', kind: 'num', unit: 'nails', exp: 4, tol: 0, ans: '4 (or 2 × 82 mm end nails)', ref: 'Table 9.23.3.4' });
  add({ key: 'c-nail-collar', prompt: 'How many 76 mm nails fasten a collar tie to a rafter at each end?', kind: 'num', unit: 'nails', exp: 3, tol: 0, ans: '3', ref: 'Table 9.23.3.4' });
  add({ key: 'c-nail-rafter', prompt: 'How many 82 mm toe nails fasten a roof rafter or truss to the plate?', kind: 'num', unit: 'nails', exp: 3, tol: 0, ans: '3', ref: 'Table 9.23.3.4' });
  add({ key: 'c-buildnail', prompt: 'Built-up beam plies are nailed with a double row of 89 mm nails at what maximum spacing (mm)?', kind: 'num', unit: 'mm', exp: 450, tol: 0, ans: '450 mm in each row', ref: '9.23.8.3.(7)' });
  add({ key: 'c-ties-h', prompt: 'Brick veneer ties at the maximum horizontal spacing: what are the horizontal and vertical spacings? Give the vertical spacing (mm).', kind: 'num', unit: 'mm', exp: 400, tol: 0, ans: '400 mm vertical (with 800 mm horizontal)', ref: 'Table 9.20.9.5' });
  add({ key: 'c-ties-v', prompt: 'Brick veneer ties at the maximum vertical spacing: give the matching horizontal spacing (mm).', kind: 'num', unit: 'mm', exp: 400, tol: 0, ans: '400 mm horizontal (with 600 mm vertical)', ref: 'Table 9.20.9.5' });
  add({ key: 'c-cant2x6', prompt: 'How far can you cantilever a 2x6 floor joist supporting a roof (mm)?', kind: 'na', exp: 'na', ans: 'N/A – not permitted (only 2x8 and deeper)', ref: '9.23.9.9.(1)' });
  add({ key: 'c-cant2x8', prompt: 'How far can you cantilever a 2x8 floor joist supporting a roof load (mm)? Reference?', kind: 'num', unit: 'mm', exp: 400, tol: 0, ans: '400 mm', ref: '9.23.9.9.(1)', refAsk: true });
  add({ key: 'c-cant2x10', prompt: 'How far can you cantilever a 2x10 floor joist supporting a roof load (mm)? Reference?', kind: 'num', unit: 'mm', exp: 600, tol: 0, ans: '600 mm', ref: '9.23.9.9.(1)', refAsk: true });
  add({ key: 'c-offset1', prompt: 'In a 3 storey house, how far can the interior bearing wall on the first floor be offset from the bearing wall in the basement (mm)?', kind: 'num', unit: 'mm', exp: 600, tol: 0, ans: '600 mm (the wall supports floors above)', ref: '9.23.9.8.(5)(b)' });
  add({ key: 'c-offset3', prompt: 'In a 3 storey house, how far can the interior bearing wall on the third floor be offset from the bearing wall on the second floor (mm)?', kind: 'num', unit: 'mm', exp: 900, tol: 0, ans: '900 mm (it supports no floor, only the roof)', ref: '9.23.9.8.(5)(a)' });
  add({ key: 'c-blocking', prompt: 'Blocking for a non-loadbearing wall parallel to the joists: maximum spacing (m)?', kind: 'num', unit: 'm', exp: 1.2, ans: '1.2 m (38 x 89 blocking)', ref: '9.23.9.8.(2)' });
  add({ key: 'c-strap', prompt: 'Strapping on the underside of floor joists: minimum size (mm)? Give it as 19 x __.', kind: 'num', unit: 'mm', exp: 64, tol: 0, ans: '64 (19 x 64 mm, max 2 100 mm from supports or other rows)', ref: '9.23.9.4.(1)' });
  add({ key: 'c-treadslope', prompt: 'What is the maximum slope of a tread? Answer as "1 in __".', kind: 'num', unit: '1 in', exp: 50, tol: 0, ans: '1 in 50', ref: '9.8.4.4.(5)' });
  // parameterised
  for (const ft of [11, 12.5, 13.5, 14, 15, 16, 17.5]) {
    const m = r2(ft * 0.3048); const rows = Math.max(0, Math.ceil(m / 2.1 - 1e-9) - 1);
    add({ key: 'c-bridg-' + ft, prompt: `How many rows of bridging will you need in a floor joist clear spanning ${ftin(ft * 12)}?`, kind: 'num', unit: 'rows', exp: rows, tol: 0, ans: String(rows), ref: '9.23.9.4.(2)', steps: [{ t: `${ftin(ft * 12)} = ${fmtm(m)} m. Bridging is required at no more than 2.1 m from each support or other row.` }, { t: `${fmtm(m)} ÷ 2.1 = ${(m / 2.1).toFixed(2)} → ${Math.ceil(m / 2.1 - 1e-9)} bays → <b>${rows}</b> row${rows === 1 ? '' : 's'}.` }] });
  }
  for (const c of [12, 16, 18, 21, 24]) {
    add({ key: 'c-back-' + c, prompt: `What is the minimum backspan for a floor joist cantilevered ${c}" past the wall (inches)?`, kind: 'num', unit: 'in', exp: 6 * c, tol: 0, ans: 6 * c + '"', ref: '9.23.9.9.(3)', steps: [{ t: `Tail joists must extend inward at least 6 × the cantilever: 6 × ${c} = <b>${6 * c}"</b>.`, img: 'cantilever' }] });
  }
  for (const L of [36, 44, 50, 60, 84, 100, 123, 130]) {
    const m = in2m(L); const plies = m > 3.2 ? 'engineered' : m > 1.2 ? 2 : 1; const tp = m > 2 ? 'engineered' : m > 0.8 ? 2 : 1;
    add({ key: 'c-hdr-' + L, prompt: `If a 2x10 SPF#2 header in a floor is ${ftin(L)} long, how many plies should it be? (type "engineered" if it must be calculated)`, kind: plies === 'engineered' ? 'na' : 'num', unit: 'plies', exp: plies === 'engineered' ? 'na' : plies, tol: 0, ans: String(plies), ref: '9.23.9.5', steps: [{ t: `${ftin(L)} = ${fmtm(m)} m. Doubled over 1.2 m; calculated over 3.2 m → <b>${plies}</b>.` }] });
    add({ key: 'c-trm-' + L, prompt: `If a header in a floor is ${ftin(L)} long, how many plies should the trimmers be? (type "engineered" if they must be calculated)`, kind: tp === 'engineered' ? 'na' : 'num', unit: 'plies', exp: tp === 'engineered' ? 'na' : tp, tol: 0, ans: String(tp), ref: '9.23.9.6', steps: [{ t: `Header ${fmtm(m)} m. Trimmers are doubled when the header is over 800 mm; calculated over 2 m → <b>${tp}</b>.` }] });
  }
  for (const [ft, inch] of [[9, 6], [10, 9], [11, 4], [12, 2], [12, 6], [13, 0]]) {
    const tot = ft * 12 + inch, m = in2m(tot), yes = m > 3.7;
    add({ key: 'c-landing-' + ft + inch, prompt: `The height from finished floor to finished floor is ${ftin(tot)}. Is an intermediate landing required? (yes / no)`, kind: 'yn', exp: yes ? 'yes' : 'no', ans: yes ? 'Yes' : 'No', ref: '9.8.3.3.(1)', steps: [{ t: `${ftin(tot)} = ${fmtm(m)} m. One flight may rise at most 3.7 m → <b>${yes ? 'yes' : 'no'}</b>.` }] });
  }
  for (const [d, depth] of [[3, '2x12'], [2.5, '2x12'], [2, '2x10'], [2.5, '2x10'], [1.5, '2x8'], [2, '2x8']]) {
    const lim = DEPTH[depth] / 4; const ok = d <= lim;
    add({ key: 'c-hole-' + d + depth, prompt: `A plumber drilled a ${d}" diameter hole at mid-span and mid-depth of a ${depth} SPF#2 floor joist that is not oversized. Is this OK? (yes / no)`, kind: 'yn', exp: ok ? 'yes' : 'no', ans: ok ? 'Yes' : 'No', ref: '9.23.5.1.(1)', steps: [{ t: `Max hole = ¼ × depth = ¼ × ${DEPTH[depth]}" = ${num(lim)}". ${d}" is ${ok ? 'within' : 'over'} the limit → <b>${ok ? 'yes' : 'no'}</b>.` }] });
  }
  for (const [w, dev] of [[40, 0.75], [36, 0.5], [42, 1], [48, 0.875]]) {
    const lim = w / 50; const ok = dev <= lim + 1e-9;
    add({ key: 'c-tslope-' + w + dev, prompt: `A ${w}" long tread is out of level ${frac8(dev)}" from one end to the other. Is this acceptable? (yes / no)`, kind: 'yn', exp: ok ? 'yes' : 'no', ans: ok ? 'Yes' : 'No', ref: '9.8.4.4.(5)', steps: [{ t: `Max slope 1 in 50: ${w}" ÷ 50 = ${num(lim)}". ${frac8(dev)}" ${ok ? '≤' : '>'} ${num(lim)}" → <b>${ok ? 'yes' : 'no'}</b>.` }] });
  }
  for (const [n, inc] of [[15, 1 / 32], [12, 1 / 32], [16, 1 / 64], [10, 1 / 16]]) {
    const total = (n - 1) * inc * 25.4; const ok = total <= 10 && inc * 25.4 <= 5;
    add({ key: 'c-rinc-' + n + inc, prompt: `There are ${n} risers in a flight. Going up, each riser is ${({ 0.03125: '1/32', 0.015625: '1/64', 0.0625: '1/16' })[inc]}" taller than the one below. Is this acceptable? (yes / no)`, kind: 'yn', exp: ok ? 'yes' : 'no', ans: ok ? 'Yes' : 'No', ref: '9.8.4.4.(1)(b)', steps: [{ t: `Tallest − shortest = ${n - 1} × ${inc.toFixed(4)}" = ${((n - 1) * inc).toFixed(4)}" × 25.4 = ${total.toFixed(2)} mm. Limit 10 mm → <b>${ok ? 'yes' : 'no'}</b>.` }] });
  }
  for (const [a, b] of [[6.9375, 7.1875], [7.125, 7.25], [7.5, 7.75], [7, 7.125]]) {
    const d = Math.abs(b - a) * 25.4; const ok = d <= 5;
    add({ key: 'c-adj-' + a, prompt: `The bottom riser is ${frac8(a)}". The second riser is ${frac8(b)}". Is this acceptable? (yes / no)`, kind: 'yn', exp: ok ? 'yes' : 'no', ans: ok ? 'Yes' : 'No', ref: '9.8.4.4.(1)(a)', steps: [{ t: `Difference ${frac8(Math.abs(b - a))}" × 25.4 = ${d.toFixed(2)} mm. Adjacent risers may differ by 5 mm → <b>${ok ? 'yes' : 'no'}</b>.` }] });
  }
  for (const L of [1.2, 2.4, 3.5, 2.9, 3.2]) {
    const b = L > 3 ? 76 : 38;
    add({ key: 'c-lbear-' + L, prompt: `What is the minimum end bearing for a ${L} m wood lintel (mm)?`, kind: 'num', unit: 'mm', exp: b, tol: 0, ans: b + ' mm', ref: 'Table 9.23.12.3-C note (4)', steps: [{ t: `38 mm for spans up to 3 m; 76 mm for spans over 3 m → <b>${b} mm</b>.` }] });
  }
  for (const [kind, w] of [['door', 36], ['door', 32], ['window', 144], ['window', 72], ['patio door', 108], ['window', 120]]) {
    const cs = w + 2, tr = in2m(cs) <= 3 ? 1 : 2, tl = cs + tr * 3;
    add({ key: 'c-lclear-' + w, prompt: `The plan calls for a ${ftin(w)} wide ${kind} (unit size, not RSO). What clear span should you assume for the lintel (inches)?`, kind: 'num', unit: 'in', exp: cs, tol: 0.01, ans: cs + '" (' + Math.round(cs * 25.4) + ' mm)', ref: 'Teacher convention', steps: [{ t: `Add 2" to the unit width for the rough opening: ${w} + 2 = <b>${cs}"</b>.`, img: 'lintel-dia' }] });
    add({ key: 'c-ltotal-' + w, prompt: `Same ${ftin(w)} ${kind}: what total lintel length should you assume (inches)?`, kind: 'num', unit: 'in', exp: tl, tol: 0.01, ans: tl + '" (' + Math.round(tl * 25.4) + ' mm)', ref: 'Table 9.23.12.3-C notes 4 & 5', steps: [{ t: `Clear span ${cs}" = ${fmtm(in2m(cs))} m → ${tr} trimmer stud${tr > 1 ? 's' : ''} each end. ${cs} + ${tr * 2} × 1½ = <b>${tl}"</b>.` }] });
  }
  for (const nom of [8, 9, 10, 12]) {
    add({ key: 'c-wallh-' + nom, prompt: `Before the drywall is installed, what is the height of a ${nom}' wall (inches)?`, kind: 'num', unit: 'in', exp: WALLH[nom], tol: 0.07, ans: frac8(WALLH[nom]) + '"', ref: 'Table 9.23.10.1 post-it', steps: [{ t: `Nominal ${nom}' → <b>${frac8(WALLH[nom])}"</b> (precut studs + 3 plates).`, img: 'wall-heights' }] });
  }
  return B;
}
function cityQuestions() { // quick SB-1 lookups
  const c = pick(D.SB1); const s = snowCalc(c[1], c[2]);
  const kind = pick(['Ss', 'Sr', 'q50', 'S']);
  const base = { group: 'Loads', kind: 'num', ref: 'SB-1 Table 2', city: c[0] };
  if (kind === 'Ss') return Object.assign(base, { key: 'sb-ss', prompt: `What ground snow load S<sub>s</sub> applies in ${c[0]} (kPa)?`, unit: 'kPa', exp: c[1], tol: 0.001, ans: c[1] + ' kPa', steps: [{ t: `SB-1 Table 2, column 14:`, tbl: { id: 'SB1', city: c[0] } }] });
  if (kind === 'Sr') return Object.assign(base, { key: 'sb-sr', prompt: `What rain load S<sub>r</sub> applies in ${c[0]} (kPa)?`, unit: 'kPa', exp: c[2], tol: 0.001, ans: c[2] + ' kPa', steps: [{ t: `SB-1 Table 2, column 15:`, tbl: { id: 'SB1', city: c[0] } }] });
  if (kind === 'q50') return Object.assign(base, { key: 'sb-q', prompt: `What is the hourly wind pressure (1/50) in ${c[0]} (kPa)?`, unit: 'kPa', exp: c[4], tol: 0.001, ans: c[4] + ' kPa', steps: [{ t: `SB-1 Table 2, column 17 (1/50, not 1/10):`, tbl: { id: 'SB1', city: c[0] } }] });
  const sc = { city: { name: c[0], Ss: c[1], Sr: c[2] }, S: s };
  return Object.assign(base, { key: 'sb-S', prompt: `What is the specified roof snow load S for ${c[0]} according to 9.4.2.2 (kPa)?`, unit: 'kPa', exp: s.S, tol: 0.011, ans: s.S.toFixed(2) + ' kPa', steps: snowSteps(sc), ref: '9.4.2.2' });
}

function checkAnswer(q, input) {
  if (q.kind === 'member') return checkMember(input, q.exp);
  if (q.kind === 'num') return checkNum(input, q.exp, q.tol, q.unit);
  if (q.kind === 'yn') { const v = String(input || '').trim().toLowerCase(); if (!v) return { ok: false, empty: true, msg: 'Type yes or no.' }; return { ok: (v[0] === 'y') === (q.exp === 'yes') }; }
  if (q.kind === 'na') { const v = String(input || '').trim().toLowerCase(); if (!v) return { ok: false, empty: true, msg: 'Type an answer first.' }; return { ok: /n\s*\/?\s*a|not|engineer|calc|none/.test(v) }; }
  return { ok: false };
}
function checkRef(q, input) {
  if (!q.ref || !input) return null;
  const norm = s => String(s).toLowerCase().replace(/table/g, 't').replace(/[^0-9a-z.t-]/g, '').replace(/\.+/g, '.').replace(/\.\(/g, '(');
  const art = (q.ref.match(/\d+(?:\.\d+)+/) || [''])[0].replace(/\.$/, '');
  const u = String(input).replace(/\s/g, '').replace(/\.$/, '');
  return art && u.replace(/[^0-9.]/g, '').startsWith(art.replace(/[^0-9.]/g, ''));
}

const API = { D, r2, r3, in2m, m2in, ftin, frac8, fmtm, num, SIZES, DEPTH, METRIC, SPACINGS, SPMM, SCOLS, SLROWS, WALLH, LOADNAME, JCASE_NAME,
  snowCalc, windCol, slRow, studLenRow, roofLenRow, orderLength, floorJoist, spanTable5, ceilingJoist, builtUp, glulam, steel, ridgeBeam, lintel, stud, tallWall, TALL_SPEC,
  parseMember, parseNumber, checkMember, checkNum, checkAnswer, checkRef, memTxt, genScenario, givenList, buildQuestions, codeBank, cityQuestions, seedRandom, unseed, pick, ri, chance };
if (typeof module !== 'undefined') module.exports = API; else root.ENG = API;
})(typeof window !== 'undefined' ? window : globalThis);

