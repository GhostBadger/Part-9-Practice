/* ===== Attach diagrams (dia.js) to the written walkthrough steps =====
   Runs after the data files. add(set, question, step, spec): step is an index or a regex on the step title. */
(function () {
  const E = window.ENG;
  const get = (sid, n) => { const set = ASG.sets.find(s => s.id === sid); if (!set) return null; for (const g of set.groups) if (g.qs) { const q = g.qs.find(x => String(x.n) === String(n)); if (q) return q; } return null; };
  const add = (sid, n, sel, spec) => {
    const q = get(sid, n); if (!q) { console.warn('diagram: no question', sid, n); return; }
    const st = typeof sel === 'number' ? q.steps[sel] : q.steps.find(s => sel.test(s.h || ''));
    if (!st) { console.warn('diagram: no step', sid, n, String(sel)); return; }
    st.dia = [].concat(st.dia || [], spec);
  };
  const W = (nom, name) => ({ k: 'wall', h: E.WALLH[nom], label: name || `${nom}' wall`, v: `${E.WALLH[nom]}"` });
  const J = size => ({ k: 'joist', h: E.DEPTH[size], label: `${size} joist`, v: `${E.DEPTH[size]}"` });
  const SUB = (inch, txt) => ({ k: 'sub', h: inch, label: `${txt} subfloor`, v: `${inch}"` });
  const stack = (parts, total, label) => ({ type: 'stack', parts, total: { label: label || '', v: total } });
  const studwall = H => ({ type: 'studwall', wall: `${H}"`, stud: `${+(H - 4.5).toFixed(3)}"` });
  const ladder = (label, x, steps, pick, o = {}) => Object.assign({ type: 'ladder', label, x, steps, pick, dp: 1, xLabel: String(x) }, o);
  const SNOW = [1, 1.5, 2, 2.5, 3], WIND = [0.40, 0.45, 0.50, 0.60], STUD = [3.8, 4.2, 4.6, 5.0, 5.3, 5.6], ROWS = [2.4, 3.0, 3.6, 4.2, 4.8, 5.4, 6.0];
  const snowL = (S, pick, o = {}) => ladder('Specified snow load S (kPa)', S, SNOW, pick, o);
  const windL = (q, pick) => ladder('Hourly wind pressure, 1/50 (kPa)', q, WIND, pick, { dp: 2 });
  const rowL = (L, pick) => ladder('Supported length (m): which row?', L, ROWS, pick);
  const beam = (A, B, Atxt, Btxt, colTxt, clearTxt, supTxt) => ({ type: 'beam', A, B, Atxt, Btxt, colTxt, clearTxt, supTxt });
  const lintel = (kind, trim, unitTxt, rsoTxt, totTxt) => ({ type: 'lintel', kind, trim, unitTxt, rsoTxt, totTxt });
  const stairs = (n, rise, run, totalTxt) => ({ type: 'stairs', n, rise, run, totalTxt, riserTxt: rise.toFixed(3).replace(/0+$/, '') + '"' });
  const opening = (headerTxt, trimTxt) => ({ type: 'opening', headerTxt, trimTxt });

  /* ---------------- tall wall ---------------- */
  add('tw', 1, /read the question/i, { type: 'tallroof', simple: true });
  add('tw', 1, /add it up/i, stack([W(8, '1st storey wall (8\')'), J('2x10'), SUB(0.625, '5/8"'), W(8, '2nd storey wall (8\')')], '204.125"', 'tall wall'));
  add('tw', 2, /plates/i, studwall(204.125));
  add('tw', 4, /do the math/i, snowL(1.445, 1.5, { xLabel: '1.445' }));
  add('tw', 5, /round up/i, ladder('Stud length (m)', 5.07, STUD, 5.3, { xLabel: '5.07' }));
  add('tw', 6, /round up/i, windL(0.47, 0.5));
  add('tw', 7, /do the math/i, { type: 'tallroof', spanTxt: '36\' = 11 m', halfTxt: '5.5 m' });
  add('tw', 7, /round up/i, ladder('Supported roof length (m)', 5.5, [3, 6], 6, { xLabel: '5.5' }));

  /* ---------------- A1 ---------------- */
  add('a1', 5, /do the math/i, { type: 'holenotch', mode: 'hole', hole: 3, max: 2.8125, holeTxt: '3"', depthTxt: '11¼"', maxTxt: '2.81"' });
  add('a1', 6, /apply it/i, { type: 'holenotch', mode: 'notch', depthTxt: '9¼"' });
  add('a1', 7, /apply it/i, { type: 'cantilever', backTxt: '6 × the cantilever', cantTxt: '2x6: not allowed', wallTxt: 'wall' });
  add('a1', 8, /do the math/i, { type: 'bridging', rows: 2, gapTxt: '1.52 m', spanTxt: '15\' = 4.57 m' });
  add('a1', 10, /do the math/i, { type: 'cantilever', backTxt: '6 × 21" = 126"', cantTxt: 'cantilever 21"', wallTxt: '2x6 wall' });
  add('a1', 11, /add the three/i, { type: 'cantilever', backTxt: '126"', cantTxt: '21"', wallTxt: '2x6 wall (5½")', totTxt: '126 + 5½ + 21 = 152½" → order 14\'' });
  add('a1', 12, /do the math/i, opening('50" = 1.27 m → 2 ply', ''));
  add('a1', 13, /do the math/i, opening('50" = 1.27 m', 'header > 800 mm → 2 ply'));
  add('a1', 14, /read the rule/i, { type: 'cantilever', backTxt: '6 × the cantilever', cantTxt: '2x8: 400 mm max', wallTxt: 'wall' });
  add('a1', 15, /read the rule/i, { type: 'cantilever', backTxt: '6 × the cantilever', cantTxt: '2x10 or bigger: 600 mm max', wallTxt: 'wall' });
  add('a1', 16, /read the table/i, opening('5 nails (82 mm) per tail joist', ''));
  add('a1', 17, /read the table/i, opening('3 nails (101 mm) into each trimmer', ''));
  add('a1', 18, /do the math/i, { type: 'stairs', n: 20, rise: 7.5, run: 10, totalTxt: '12\'-6" = 3.81 m', noCount: true, note: 'over 3.7 m → needs a landing' });
  add('a1', 21, /do the math/i, studwall(109.125));
  add('a1', 22, /do the math/i, studwall(97.125));
  add('a1', 29, /do the math/i, beam(10.5, 9.083, '10\'-6"', '9\'-1"', '11\'-10"', '11\'-6" = 3.51 m', 'supported length = (10\'-6" + 9\'-1") ÷ 2 = 9.79\' = 2.98 m'));
  add('a1', 30, /do the math/i, beam(10.5, 9.083, '10\'-6"', '9\'-1"', '11\'-10"', '11\'-6" = 3.51 m', 'supported length = 2.98 m'));
  add('a1', 31, /find the row/i, rowL(2.98, 3.0));
  add('a1', 34, /do the math/i, beam(14.417, 12.667, '14\'-5"', '12\'-8"', '14\'-3"', '13\'-11" = 4.24 m', 'supported length = (14\'-5" + 12\'-8") ÷ 2 = 13.54\' = 4.13 m'));
  add('a1', 35, /do the math/i, beam(14.417, 12.667, '14\'-5"', '12\'-8"', '14\'-3"', '13\'-11" = 4.24 m', 'supported length = 4.13 m'));
  add('a1', 36, /go across/i, rowL(4.13, 4.2));
  add('a1', 39, /do the math/i, beam(11.917, 6.75, '11\'-11"', '6\'-9"', '7\'-7"', '7\'-3" = 2.21 m', 'supported length = (11\'-11" + 6\'-9") ÷ 2 = 9.33\' = 2.84 m'));
  add('a1', 40, /do the math/i, beam(11.917, 6.75, '11\'-11"', '6\'-9"', '7\'-7"', '7\'-3" = 2.21 m', 'supported length = 2.84 m'));
  add('a1', 41, /go across/i, rowL(2.84, 3.0));

  /* ---------------- A2 ---------------- */
  add('a2', 7, /add it up/i, { type: 'cantilever', backTxt: '6 × 2\' = 12\'', cantTxt: '2\' (600 mm)', wallTxt: '2x6 wall', totTxt: '12\' + 5½" + 2\' = 14\'-5½" → order 16\'' });
  add('a2', 8, /do the math/i, { type: 'bridging', rows: 1, gapTxt: '2.06 m', spanTxt: '13\'-6" = 4.12 m' });
  add('a2', 14, /supported length/i, beam(4.64, 4.64, '4.64 m', '4.64 m', '3.0 m', '2.90 m', 'supported length = (4.64 + 4.64) ÷ 2 = 4.64 m → row 4.8'));
  add('a2', 17, /do the math/i, { type: 'widthsplit', segs: [{ label: 'brick', v: '75' }, { label: 'air', v: '25', cls: 'dg-gyp' }, { label: 'sill', v: '89' }, { label: 'joist clear span', span: true }, { label: 'centre wall', v: '140' }, { label: 'joist clear span', span: true }, { label: 'sill', v: '89' }, { label: 'air', v: '25', cls: 'dg-gyp' }, { label: 'brick', v: '75' }], totalTxt: '9 800 mm', note: 'each span = (9800 − 378 − 140) ÷ 2 = 4 641 mm' });
  add('a2', 19, /do the math/i, { type: 'widthsplit', segs: [{ label: 'ledge', v: '5"', cls: 'dg-conc' }, { label: 'sill', v: '3½"' }, { label: 'joist clear span', span: true }, { label: '2x6 wall', v: '5½"' }, { label: 'joist clear span', span: true }, { label: 'sill', v: '3½"' }, { label: 'ledge', v: '5"', cls: 'dg-conc' }], totalTxt: '28\' = 336"', note: 'each span = (336 − 10 − 7 − 5.5) ÷ 2 = 156.75" = 3.98 m' });
  add('a2', 21, /wall-height/i, studwall(121.125));
  add('a2', 22, /wall-height/i, studwall(97.125));
  add('a2', 23, /stack/i, stack([W(10, '1st floor wall (10\')'), J('2x10'), SUB(0.75, '¾"'), W(8, '2nd floor wall (8\')')], '228.25"', 'foyer wall'));
  add('a2', 24, /plates/i, studwall(228.25));
  add('a2', 25, /divide/i, stairs(19, 6.902, 11.024, '131.125"'));
  add('a2', 26, /total rise/i, stairs(19, 6.902, 11.024, '131.125"'));
  add('a2', 31, /add the headroom/i, { type: 'stairs', mode: 'opening', n: 19, rise: 6.902, run: 11.024, head: 80.709, floorT: 11.625, dropTxt: '92.334" (2 345 mm)', openTxt: '147.48" (3 746 mm)' });
  add('a2', 32, /do the math/i, { type: 'stairs', mode: 'opening', n: 19, rise: 6.902, run: 11.024, head: 80.709, floorT: 11.625, dropTxt: '2 345 mm', openTxt: '3 746 mm' });
  add('a2', 35, /rough opening/i, opening('3.9 m long → engineered', 'header > 2 m → engineered'));

  /* ---------------- A3 ---------------- */
  add('a3', 1, /pick the row/i, { type: 'ties', hTxt: '800', vTxt: '400', hcount: 3, vcount: 4 });
  add('a3', 2, /same table/i, { type: 'ties', hTxt: '400', vTxt: '600', hcount: 6, vcount: 2 });
  add('a3', 3, /do the math/i, lintel('door', 1, '36"', '38"', '41"'));
  add('a3', 4, /do the math/i, lintel('door', 1, '36"', '38"', '41"'));
  add('a3', 5, /do the math/i, lintel('window', 2, '144"', '146"', '152"'));
  add('a3', 6, /do the math/i, lintel('window', 2, '144"', '146"', '152"'));
  add('a3', 9, /wall-height/i, studwall(109.125));
  add('a3', 10, /wall-height/i, studwall(97.125));
  add('a3', 11, /stack/i, stack([W(9, '1st floor wall (9\')'), J('2x12'), SUB(0.625, '5/8"'), W(8, '2nd floor wall (8\')')], '218.125"', 'foyer wall'));
  add('a3', 12, /plates/i, studwall(218.125));
  add('a3', 13, /find it/i, windL(0.37, 0.4));
  add('a3', 16, /do the math/i, snowL(1.5, 1.5));
  add('a3', 17, /do the math/i, { type: 'tallroof', spanTxt: '32\' = 9.75 m', halfTxt: '4.88 m', pickTxt: 'use the 6.0 column' });
  add('a3', 25, /lintel/i, lintel('window', 1, '', '2.0 m', '2 m + 1 trimmer each end'));
  add('a3', 32, /why 5\/17/i, { type: 'hipslope' });
  add('a3', 33, /same geometry/i, { type: 'hipslope' });
  [[37, '2x4', 5.5, '2x6'], [38, '2x6', 7.5, '2x10'], [39, '2x8', 9.25, '2x10'], [40, '2x10', 11.25, '2x12'], [41, '2x12', 13.25, 'Engineered']].forEach(([n, jack, need, pick]) => add('a3', n, /add 2/i, { type: 'depthbars', jack, need, pick }));
  add('a3', 42, /specified snow/i, snowL(1.445, 1.5, { xLabel: '1.445' }));
  add('a3', 43, /specified snow/i, snowL(1.61, 2.0));
  add('a3', 44, /specified snow/i, snowL(0.84, 1.0, { arcTxt: 'minimum is 1.0' }));
  add('a3', 47, /snow load/i, snowL(2.16, 2.5));
  add('a3', 54, /snow load/i, snowL(1.83, 2.0));
  add('a3', 54, /rafter span/i, { type: 'rafterspan', widthTxt: '40\'', spanTxt: '20\' = 6.1 m' });
  add('a3', 55, /collar ties halve/i, { type: 'rafterspan', collar: true, widthTxt: '40\'', spanTxt: '3.05 m' });
  add('a3', 56, /snow load/i, snowL(1.17, 1.5));

  /* ---------------- Test 1 review ---------------- */
  add('rv', '1.5', /supported length/i, beam(16.417, 13.167, '16\'-5"', '13\'-2"', '10\'-0"', '9\'-8" = 2.95 m', 'the key uses half the width: 30\'-6" ÷ 2 = 4.65 m → row 4.8'));
  add('rv', '1.7', /risers/i, stairs(14, 7.491, 10.04, '104.875"'));
  add('rv', '1.11', /plies/i, opening('54" = 1.37 m → 2 ply', ''));
  add('rv', '1.12', /trimmers/i, opening('54" = 1.37 m', 'header > 800 mm → 2 ply'));
  add('rv', '1.17', /snow load/i, snowL(1.78, 2.0));
  add('rv', '2.3', /clear span/i, beam(15.25, 15.25, '15\'-3"', '15\'-3"', '8\'-0"', '7\'-8" = 2.34 m', 'half the width: 31\'-6" ÷ 2 = 4.80 m → row 4.8'));
  add('rv', '2.10', /supported length/i, beam(15.25, 0, '15\'-3"', '', '16\'-0"', '15\'-8" = 4.78 m', 'one side only: 15\'-3" ÷ 2 = 2.32 m → row 2.4'));
  add('rv', '2.13', /snow load/i, snowL(0.84, 1.0, { arcTxt: 'minimum is 1.0' }));
  add('rv', '2.22', /private/i, stairs(17, 7.824, 10.04, '133"'));
  add('rv', '2.26', /header/i, opening('72" = 1.83 m → 2 ply', ''));
  add('rv', '2.27', /header length/i, opening('72" = 1.83 m', 'header > 800 mm → 2 ply'));
  add('rv', '3.3', /clear span/i, beam(16.25, 16.25, '16\'-3"', '16\'-3"', '12\'-0"', '11\'-8" = 3.56 m', 'half the width: 34\' ÷ 2 = 5.18 m → row 5.4'));
  add('rv', '3.13', /sb-1/i, snowL(1.89, 2.0));
  add('rv', '3.14', /sb-1/i, windL(0.46, 0.5));
  add('rv', '3.15', /stack/i, stack([W(8, 'wall D height (8\')'), J('2x12'), SUB(0.625, '5/8"'), W(8, 'wall F height (8\')')], '206.125"', 'wall G'));
  add('rv', '3.16', /plates/i, studwall(206.125));
  add('rv', '3.17', /four inputs/i, { type: 'tallroof', spanTxt: '34\' = 10.36 m', halfTxt: '17\' = 5.18 m', pickTxt: 'use the 6.0 column' });
  add('rv', '3.25', /public/i, stairs(16, 6.813, 11.024, '109"'));
  /* ---------------- more pictures for the look-up and "think about it" questions ---------------- */
  const P9 = hl => ({ type: 'part9', hl });
  const CB = (hl, note) => ({ type: 'codebook', hl, note });
  const steel3 = { type: 'storeys', floors: 3, label: '3 floors on the beam', note: 'steel table only has 1- and 2-storey blocks → N/A' };
  add('a1', 1, /read the rule/i, P9('span'));
  add('a1', 2, /translate/i, { type: 'sill', note: 'the board that sits on the foundation' });
  add('a1', 3, /translate/i, { type: 'sill', note: 'bolts hold the sill down' });
  add('a1', 4, /read the rule/i, { type: 'bearing', what: 'steel', memberTxt: 'W150x22', support: 'pocket', bearTxt: '89 mm min' });
  add('a1', 19, /apply it/i, { type: 'bearing', what: 'lintel', memberTxt: '3.5 m lintel', bearTxt: '76 mm', supTxt: 'jack studs', note: 'lintel over 3 m → 76 mm each end' });
  add('a1', 20, /read the note/i, { type: 'bearing', what: 'lintel', memberTxt: '1.2 m lintel', bearTxt: '38 mm', supTxt: 'jack stud', note: 'lintel 3 m or less → 38 mm each end' });
  add('a1', 28, /deepest/i, { type: 'samedepth', a: '2x12 (15\'-5" span)', b: 'shorter spans: 2x12 too' });
  add('a1', 43, /table title/i, steel3);
  add('a2', 1, /read the rule/i, { type: 'bearing', what: 'joist', memberTxt: 'roof joist', bearTxt: '38 mm (1½")' });
  add('a2', 2, /read the rule/i, { type: 'sill', spaceTxt: '2.4 m (7\'-10½") max' });
  add('a2', 3, /read the rule/i, { type: 'bridging', rows: 2, gapTxt: '2.1 m max', spanTxt: 'joist span' });
  add('a2', 5, /apply it/i, { type: 'ramp' });
  add('a2', 10, /do the math/i, { type: 'tread', lenTxt: '40" = 1 016 mm', offTxt: '¾" = 19 mm', note: 'allowed: 1 in 50 → 20 mm over 1 016 mm ✓' });
  add('a2', 11, /do the math/i, { type: 'risers', vals: [7, 7.03, 7.06, 7.09, 7.12, 7.16, 7.19], txt: ['7"', '+1/32', '+2/32', '+3/32', '+4/32', '+5/32', '…'], hl: [6], note: '15 risers: top is 14/32" = 11 mm taller', note2: 'max difference in a flight: 6 mm ✗' });
  add('a2', 12, /do the math/i, { type: 'risers', vals: [6.94, 7.19, 7.19, 7.19], txt: ['6 15/16"', '7 3/16"', '', ''], hl: [0, 1], note: 'next to each other: 1/4" = 6.35 mm', note2: 'max between adjacent risers: 5 mm ✗' });
  add('a2', 13, 0, beam(14, 14, '', '', 'column spacing', 'clear span = spacing − 100 mm', 'Part 9 assumes a 100 mm (4") column'));
  add('a2', 16, 0, steel3);
  add('a2', 27, 0, stairs(19, 6.902, 11.024, '131.125"'));
  add('a2', 30, /read the rule/i, { type: 'headroom', txt: '2 050 mm (public)', note: 'office → public stair' });
  add('a2', 33, 0, { type: 'stairs', mode: 'opening', n: 19, rise: 6.902, run: 11.024, head: 80.709, floorT: 11.625, dropTxt: '2 345 mm', openTxt: '147.48" + 6" for framing' });
  add('a2', 34, 0, { type: 'stairs', mode: 'opening', n: 19, rise: 6.902, run: 11.024, head: 80.709, floorT: 11.625, dropTxt: '2 345 mm', openTxt: '147.48 + 6 = 153.48"' });
  add('a2', 36, /apply it/i, opening('3.9 m → engineered', ''));
  add('a2', 37, /apply it/i, opening('header over 2 m', 'trimmers → engineered'));
  add('a3', 7, 0, { type: 'bearing', what: 'lintel', memberTxt: '3.5 m lintel', bearTxt: '76 mm', supTxt: 'jack studs', note: 'over 3 m → 76 mm' });
  add('a3', 8, 0, { type: 'bearing', what: 'lintel', memberTxt: '1.2 m lintel', bearTxt: '38 mm', supTxt: 'jack stud', note: '3 m or less → 38 mm' });
  add('a3', 27, 0, lintel('window', 1, '', 'lintel ≤ 3 m', '1 jack stud each end'));
  add('a3', 29, 0, lintel('window', 1, '', 'lintel ≤ 3 m', '1 jack stud each end'));
  add('a3', 30, 0, { type: 'roofforces', focus: 'ceiling' });
  add('a3', 31, 0, { type: 'birdsmouth', note: 'common rafter: lower end sits on the wall' });
  add('a3', 34, 0, { type: 'birdsmouth', note: 'hip jack: lower end sits on the wall' });
  add('a3', 35, 0, { type: 'birdsmouth', noSeat: true, seat: 'lands on the valley rafter: no seat cut', note: 'valley jack: no wall under it, no birdsmouth' });
  add('a3', 36, 0, { type: 'roofforces', focus: 'collar' });
  add('a3', 45, /find it/i, { type: 'birdsmouth', seat: 'seat: 38 mm min bearing, 9.23.14.3.(1)' });
  add('a3', 48, 0, { type: 'roofforces', focus: 'ceiling' });
  add('a3', 49, 0, { type: 'roofforces', focus: 'ceiling' });
  add('a3', 50, 0, { type: 'roofforces', focus: 'collar' });
  add('a3', 51, /read the rule/i, { type: 'airspace' });
  add('a3', 52, 0, { type: 'airspace' });
  add('a3', 53, 0, { type: 'roofforces', focus: 'ceiling' });
  [57, 58, 59, 60, 61].forEach(n => add('a3', n, 0, { type: 'landing', note: n === 61 ? '4 posts → 4 column footings' : '' }));

  add('qz', 'FA4', 0, steel3);
  add('qz', 'FB4', 0, steel3);

  add('rv', '1.3', /rule from the keys/i, { type: 'samedepth', a: 'A: 2x12 @ 12"', b: 'B: 2x12 @ 12" too' });
  add('rv', '2.21', 0, stack([W(10, 'wall D (10\')'), J('2x12'), SUB(0.625, '5/8"')], '133"', 'total rise to the attic floor'));
  add('rv', '3.24', 0, stack([W(8, 'wall D (8\')'), J('2x12'), SUB(0.625, '5/8"')], '109"', 'total rise'));
  add('rv', '3.20', /table notes/i, { type: 'tallroof', spanTxt: '34\' = 10.36 m', halfTxt: '', pickTxt: 'over 9.8 m (32\') → table N/A' });
  add('rv', '3.23', 0, { type: 'tallroof', spanTxt: '34\' = 10.36 m', halfTxt: '', pickTxt: 'over 9.8 m (32\') → table N/A' });

  /* ---------------- knowledge ---------------- */
  add('kn', 1, 0, CB('diva,divb,divc', 'bring the 2024 compendium'));
  add('kn', 2, 0, CB('app,sb1,sb7'));
  add('kn', 3, 0, CB('diva', 'italic word = defined in Division A, Part 1'));
  add('kn', 4, 0, CB('divb', 'Division B, Part 9'));
  add('kn', 5, 0, CB('index', 'start at the index'));
  add('kn', 6, 0, P9('storeys'));
  add('kn', 7, 0, P9('area'));
  add('kn', 8, 0, P9('occ'));
  add('kn', 9, 0, P9('spacing'));
  add('kn', 10, 0, P9('out'));
  add('kn', 11, 0, P9(''));
  add('kn', 12, 0, CB('app', 'A-9.23.4.2. is in the appendix notes'));
  add('kn', 13, 0, CB('divb'));
  add('kn', 14, 0, CB('act'));
  add('kn', 15, 0, { type: 'trees' });
  add('kn', 16, 0, { type: 'stamp', hl: 'species', note: 'southern Ontario: S-P-F' });
  add('kn', 17, 0, { type: 'stamp', hl: 'grade', grade: 'No. 1/No. 2', note: 'same strength → use No. 2' });
  add('kn', 18, 0, { type: 'stamp', hl: 'msr', msr: 'MSR 2100-2.0E', msrSub: 'machine stress rated', note: 'tested by machine: trusses, engineered parts' });
  add('kn', 19, 0, { type: 'straws' });
  add('kn', 20, 0, { type: 'stamp', hl: 'dry', note: 'over 19% → fungi can grow' });
  add('kn', 21, 0, { type: 'stamp', hl: 'dry', dry: 'S-DRY vs S-GRN', note: 'S-GRN is surfaced wet and shrinks after' });
  add('kn', 22, 0, { type: 'shrink' });
  add('kn', 23, 0, { type: 'shrink' });
  add('kn', 24, 0, { type: 'sawing' });
  add('kn', 25, 0, { type: 'rot' });
  add('kn', 26, /do the math/i, { type: 'boardfoot' });
  add('kn', 27, 0, { type: 'sizes' });

})();
