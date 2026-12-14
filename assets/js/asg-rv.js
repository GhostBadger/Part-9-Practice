/* ===== Test 1 review (Q1–Q3) and the three F25 quizzes – step-by-step walkthroughs ===== */
(function () {
  const E = window.ENG, K = ASG.K;
  const read = (t) => ({ h: 'Read the question', t });
  const write = (t) => ({ h: 'Write the answer', t });
  const toM = (ft, inch) => (ft * 12 + inch) * 0.0254;
  const ftTxt = (ft, inch) => `${ft}'-${inch}"`;
  const LOADTXT = { roof: 'roof + ceiling only', roof1: 'roof + ceiling + 1 floor', roof2: 'roof + ceiling + 2 floors' };

  /* ---------- reusable question builders ---------- */
  function joistQ(n, name, ft, inch, extra = {}) {
    const span = Math.round(toM(ft, inch) * 100) / 100;
    const r = E.floorJoist(span, 'bridg');
    return Object.assign({
      n, topic: 'Floor joists', q: `Specify floor joist ${name} assuming General Cases with bridging only.`,
      chk: [{ l: 'joist', t: 'mem', v: { size: r.size, spacing: r.spacing } }],
      steps: [
        read(`"Specify" = size <b>and</b> spacing. Clear span ${ftTxt(ft, inch)} from the drawing. Columns: <b>with bridging</b>.`),
        { h: 'Convert', calc: [`${ftTxt(ft, inch)} = ${ft * 12 + inch}" × 0.0254 = <b>${span.toFixed(2)} m</b>`] },
        { h: 'Shallowest size, then widest spacing', t: `Table 9.23.4.2-A (page 281), "with bridging". The first size with any value ≥ ${span.toFixed(2)} is <b>${r.size}</b>. For that size, the widest spacing that still works is <b>${r.spacing}"</b> (${r.value.toFixed(2)} m).`, tbl: K.joist(span, 'bridg'), pg: 281 },
        write(`<b>${r.size} SPF#2 @ ${r.spacing}" OC</b> (clear span ${span.toFixed(2)} m / allowable ${r.value.toFixed(2)} m)`)
      ],
      ans: `${r.size} SPF#2 @ ${r.spacing}" OC`, ref: `Clear span = ${span.toFixed(2)}m / allowable span = ${r.value.toFixed(2)}m`
    }, extra);
  }
  function orderQ(n, ft, inch, ans) {
    return {
      n, topic: 'Floor joists', q: 'What length of joist should you order?',
      chk: [{ l: 'feet', t: 'num', v: ans, tol: 0 }],
      steps: [
        { h: 'Clear span + bearing at both ends', t: `The joist is longer than its clear span: it also sits on the supports (at least 38 mm, about 1½", each end).`, calc: [`${ftTxt(ft, inch)} + 1½" + 1½" = ${E.ftin(ft * 12 + inch + 3)}`, `longer than ${ans - 2}' → next stock length <b>${ans}'</b>`], rule: 'order',
          dia: [{ type: 'bearing', what: 'joist', memberTxt: `joist: clear span ${ftTxt(ft, inch)}`, bearTxt: '1½" (38 mm) min', supTxt: 'beam or wall at each end', note: 'add the bearing at BOTH ends' },
            { type: 'ladder', label: 'Stock lengths come in 2-ft steps (ft)', x: (ft * 12 + inch + 3) / 12, xLabel: E.ftin(ft * 12 + inch + 3), steps: [8, 10, 12, 14, 16, 18, 20], pick: ans, dp: 0 }] },
        write(`<b>${ans}'</b>`)
      ],
      ans: `${ans}'`, ref: '2-ft stock lengths'
    };
  }
  function studLenQ(n, wall, nom) {
    const H = E.WALLH[nom] || (nom * 12 + 1.125), L = H - 4.5;
    return {
      n, topic: 'Wall heights', q: `What is the stud length for wall ${wall} (in)?`,
      chk: [{ l: 'inches', t: 'num', v: L, tol: 0.02 }],
      steps: [
        { h: 'Wall height, then take off 3 plates', rule: 'wallH', calc: [`wall ${wall} = ${nom}' → ${H}"`, `${H} − 4.5 = <b>${L}"</b> = ${(L * 0.0254).toFixed(2)} m`], dia: { type: 'studwall', wall: `${H}"`, stud: `${L}"` } },
        write(`<b>${L}"</b>`)
      ],
      ans: `${L}"`, ref: `${H}" − 4.5" = ${L}" = ${(L * 0.0254).toFixed(2)}m`
    };
  }
  function studQ(n, wall, loads, lenIn, why) {
    const len = Math.round(lenIn * 0.0254 * 100) / 100; const r = E.stud(loads, len);
    return {
      n, topic: 'Studs', q: `Specify a stud for wall ${wall} if the studs are on the maximum spacing.`,
      chk: [{ l: 'stud', t: 'mem', v: { size: r.size, spacing: r.spacing } }],
      steps: [
        read(`What does wall ${wall} hold up? ${why} → <b>${LOADTXT[loads]}</b>. "Maximum spacing" = the widest spacing the table allows for that load.`),
        { h: 'Table 9.23.10.1 (page 168)', t: `Exterior walls, ${LOADTXT[loads]}. Stud length ${len.toFixed(2)} m. Of the rows tall enough, the widest spacing is <b>${r.size} @ ${r.spacing}"</b> (good to ${r.max.toFixed(1)} m).`, tbl: K.stud(loads, len), pg: 168 },
        write(`<b>${r.size} @ ${r.spacing}" OC</b>`)
      ],
      ans: `${r.size} @ ${r.spacing}" OC`, ref: 'Table 9.23.10.1',
      trap: '2x3 and 3x4 are in the table but the keys skip them (not standard sizes).'
    };
  }
  function lintelSpanQ(n, wall, what, wFt) {
    const cs = wFt * 12 + 2;
    return {
      n, topic: 'Lintels', q: `What is the clear span of a lintel in wall ${wall} for a ${wFt}' ${what} (in)?`,
      chk: [{ l: 'inches', t: 'num', v: cs, tol: 0.05 }],
      steps: [{ h: 'Unit width + 2" (RSO)', rule: 'rso', calc: [`${wFt}' = ${wFt * 12}"`, `${wFt * 12} + 2 = <b>${cs}"</b> = ${(cs * 0.0254).toFixed(2)} m`], dia: { type: 'lintel', kind: /window/.test(what) ? 'window' : 'door', trim: 1, unitTxt: `${wFt * 12}"`, rsoTxt: `${cs}"`, totTxt: `${cs + 3}"` } }, write(`<b>${cs}"</b>`)],
      ans: `${cs}"`, ref: 'add 2" for the RSO'
    };
  }
  function lintelTotalQ(n, cs) {
    return {
      n, topic: 'Lintels', q: 'What is the total length of the lintel (in)?',
      chk: [{ l: 'inches', t: 'num', v: cs + 3, tol: 0.05 }],
      steps: [{ h: 'Add one trimmer each end', t: `${(cs * 0.0254).toFixed(2)} m is not over 3 m → 1 trimmer (1½") each end.`, calc: [`${cs} + 1.5 + 1.5 = <b>${cs + 3}"</b>`], dia: { type: 'lintel', kind: 'window', trim: 1, unitTxt: '', rsoTxt: `${cs}"`, totTxt: `${cs + 3}"` } }, write(`<b>${cs + 3}"</b>`)],
      ans: `${cs + 3}"`, ref: 'clear span + 2 trimmers'
    };
  }
  function lintelQ(n, load, S, csIn, why, opts = {}) {
    const cs = Math.round(csIn * 0.0254 * 100) / 100; const r = E.lintel(load, S, cs);
    const blk = { roof: 'Roof and ceiling only (tributary width of 4.9 m maximum)', roof1: 'Roof, ceiling and 1 storey', roof2: 'Roof, ceiling and 2 storeys' }[load];
    const na = opts.na || r.na;
    return Object.assign({
      n, topic: 'Lintels', q: 'Specify the shallowest lintel.',
      chk: [{ l: 'lintel', t: 'mem', v: na ? { na: true } : { size: r.size.split('-')[1], plies: 2 } }],
      steps: opts.steps || [
        read(`${why} → block <b>"${blk}"</b>. Snow column <b>${S.toFixed(1)}</b>. Clear span ${csIn}" = <b>${cs.toFixed(2)} m</b>.`),
        { h: 'Table 9.23.12.3-C (page 322)', t: na ? `Go down the ${S.toFixed(1)} kPa column: even 2-38×286 is short of ${cs.toFixed(2)} m → <b>engineered</b>.` : `Go down the ${S.toFixed(1)} kPa column to the first value ≥ ${cs.toFixed(2)}: <b>${r.size.replace('-', ' - ')} (${r.value.toFixed(2)} m)</b>.`, tbl: K.lintel(load, S, cs), pg: 322 },
        write(na ? '<b>Engineered</b> (N/A)' : `<b>${r.size.replace('-', ' - ')} SPF#2</b>`)
      ],
      ans: na ? 'Engineered' : `${r.size.replace('-', ' - ')} SPF#2`, ref: `Clear span = ${cs.toFixed(2)}m. ${LOADTXT[load]}. S = ${opts.Stxt || S}`
    }, opts.extra || {});
  }

  /* ================================================================== */
  ASG.sets.push({
    id: 'rv', code: 'T1', title: 'Test 1 review', sub: 'The three review drawings: the closest thing to the real test', badge: 'Test format', order: 1,
    src: 'Test 1 - Review - F26 - Answers (Conventional Framing Review Q1–Q3)',
    groups: [
      /* ---------------------------- Question 1 ---------------------------- */
      {
        title: 'Review Q1: Ottawa (Kanata), 30\'-6" wide', img: 'review-q1', imgWide: true,
        given: ['Private dwelling in Ottawa (Kanata), Ontario', '8" foundation walls', 'Siding', '5/8" subfloor', 'From the drawing: wall C = 4\', wall D = 10\', floor joist A clear span 16\'-5", B 13\'-2", column spacing 10\'-0", floor to underside of joist = 7\'-9", rafter E 16\'-9", rafter G 13\'-6", ceiling joist F 14\'-5", H 15\'-4", roof 4/12, building 30\'-6" wide'],
        intro: 'The review keys use a few shortcuts you should copy: supported length = <b>half the building width</b> when the drawing doesn\'t give both joist spans, and the joist on the other side of the beam keeps the <b>same depth</b>.',
        qs: [
          joistQ('1.1', 'A', 16, 5, { trap: '5.00 vs 5.01: the 2x12 @ 12" only just works. 16" (4.71) fails.' }),
          orderQ('1.2', 16, 5, 18),
          {
            n: '1.3', topic: 'Floor joists', q: 'What should you specify for floor joist B? Why?',
            chk: [{ l: 'joist', t: 'mem', v: { size: '2x12', spacing: 12 } }],
            steps: [
              read('Joist B (13\'-2") is shorter, so on its own a 2x10 would do. But A and B meet over the same beam and carry the same floor.'),
              { h: 'The rule from the keys', t: '<b>Maintain depth</b> (mandatory): the floor has to be flat, so B is the same depth as A. <b>Maintain spacing</b> (preferred): keep 12" so the subfloor sheets and layout line up.' },
              write('<b>2x12 SPF#2 @ 12" OC</b>: maintain depth (mandatory) and spacing (preferred)')
            ],
            ans: '2x12 SPF#2 @ 12" OC', ref: 'maintain depth (mandatory) and spacing (preferred)'
          },
          orderQ('1.4', 13, 2, 14),
          {
            n: '1.5', topic: 'Floor beams', q: 'Specify the shallowest built-up floor beam.',
            chk: [{ l: 'beam', t: 'mem', v: { size: '2x10', plies: 4 } }],
            steps: [
              read('The beam holds up the main floor only → <b>1 floor</b> → Table 9.23.4.2-H.'),
              { h: 'Clear span', rule: 'clearSpan', calc: ['10\'-0" − 4" = 9\'-8" = 116"', '116 × 0.0254 = <b>2.95 m</b>'] },
              { h: 'Supported length', rule: 'supLen', calc: ['the key uses half the building width:', '30\'-6" ÷ 2 = 15\'-3" = <b>4.65 m</b> → row <b>4.8</b>', '(the joist formula gives (16\'-5" + 13\'-2") ÷ 2 = 4.51 m → also row 4.8)'] },
              { h: 'Go across row 4.8', t: '3-2x8 2.28 · 4-2x8 2.63 · 5-2x8 2.89 · 3-2x10 2.79 · <b>4-2x10 3.22 ✓</b>', tbl: K.beam('TH', 2.95, 4.65), pg: 295 },
              write('<b>4 - 2x10 SPF#2</b>')
            ],
            ans: '4 - 2x10 SPF #2', ref: 'Clear span = 2.95m / supported length = 4.65m'
          },
          {
            n: '1.6', topic: 'Floor beams', q: 'Specify the shallowest glulam floor beam.',
            chk: [{ l: 'beam', t: 'mem', v: { glw: 80, gld: 228 } }],
            steps: [
              { h: 'Table 9.23.4.2-K, 1 storey, row 4.8', t: '80 wide, 228 deep = <b>3.06 ≥ 2.95 ✓</b>. The first cell already works.', tbl: K.glulam(1, 2.95, 4.65), pg: 300 },
              write('<b>80 × 228</b>')
            ],
            ans: '80 x 228', ref: 'Clear span = 2.95m / supported length = 4.65m'
          },
          {
            n: '1.7', topic: 'Stairs', q: 'Calculate the minimum number of risers and the actual riser height (in).',
            chk: [{ l: 'risers', t: 'num', v: 14, tol: 0 }, { l: 'riser (in)', t: 'num', v: 7.491, tol: 0.003 }],
            steps: [
              read('The basement stair: from the basement floor up to the main floor. Private dwelling → max riser <b>200 mm = 7⅞"</b>.'),
              { h: 'Total rise', calc: ['floor to underside of joist = 7\'-9" = 93"', '+ 2x12 joist 11.25" + 5/8" subfloor 0.625"', '= <b>104.875"</b>'] },
              { h: 'Risers', rule: 'stair', calc: ['104.875 ÷ 7.875 = 13.3 → round up = <b>14</b>', '104.875 ÷ 14 = <b>7.491"</b>'] },
              write('<b>14 risers @ 7.491"</b>')
            ],
            ans: '14 risers, 7.491"', ref: 'Total rise = 93" + 11.25" + 0.625" = 104.875" / 7.875" = 13.3 risers'
          },
          {
            n: '1.11', topic: 'Openings in floors', q: 'Specify the header, assuming the stairwell is 54" wide and parallel to the joists.',
            chk: [{ l: 'header', t: 'mem', v: { size: '2x12', plies: 2 } }],
            steps: [
              read('Stairwell <b>parallel</b> to the joists → the headers run across the <b>width</b> of the opening → header = 54" long.'),
              { h: 'Plies', quote: { ref: '9.23.9.5.(1)', pg: 166, x: 'Header joists around floor openings shall be <mark>doubled when they exceed 1.2 m</mark> in length.' }, calc: ['54" = 1.37 m > 1.2 m → <b>doubled</b> (not over 3.2 m, so no engineering)'] },
              write('<b>2 - 2x12 SPF#2</b> (same depth as the floor joists)')
            ],
            ans: '2 - 2x12 SPF#2', ref: '9.23.9.5.(1)'
          },
          {
            n: '1.12', topic: 'Openings in floors', q: 'Specify the trimmer, assuming the stairwell is 54" wide and parallel to the joists.',
            chk: [{ l: 'trimmer', t: 'mem', v: { size: '2x12', plies: 2 } }],
            steps: [
              { h: 'Trimmers follow the header length', quote: { ref: '9.23.9.6.(1)', pg: 167, x: 'Trimmer joists … shall be <mark>doubled when the length of the header joist exceeds 800 mm</mark>.' }, calc: ['header 1.37 m > 0.8 m → <b>doubled</b>', 'header not over 2 m → no engineering (9.23.9.6.(2))'] },
              write('<b>2 - 2x12 SPF#2</b>')
            ],
            ans: '2 - 2x12 SPF#2', ref: '9.23.9.6.(1)'
          },
          studLenQ('1.13', 'C', 4),
          studQ('1.14', 'C', 'roof1', 44.625, 'Wall C is the 4\' pony wall in the basement under the main floor. It carries the main floor and, through the walls above, the roof'),
          studLenQ('1.15', 'D', 10),
          studQ('1.16', 'D', 'roof', 116.625, 'Wall D is the main floor wall. Above it is only the ceiling and roof (attic not used as a floor)'),
          {
            n: '1.17', topic: 'Rafters', q: 'Specify rafter E without collar ties, for the maximum spacing.',
            chk: [{ l: 'rafter', t: 'mem', v: { size: '2x12', spacing: 24 } }],
            steps: [
              { h: 'Snow load', tbl: K.sb1('Ottawa (Kanata)'), calc: ['Ottawa (Kanata): S<sub>s</sub> = 2.5, S<sub>r</sub> = 0.4', 'S = 0.55 × 2.5 + 0.4 = <b>1.78 kPa</b> → column <b>2.0</b> → Table <b>F</b>'] },
              { h: 'Span', calc: ['16\'-9" = 201" × 0.0254 = <b>5.11 m</b>'] },
              { h: 'Maximum spacing = 600 mm (24") column', t: '2x10 4.75 ✗ · <b>2x12 5.52 ✓</b>', tbl: K.rafter(2, 5.11, 24), pg: 291 },
              write('<b>2x12 SPF#2 @ 24" OC</b>')
            ],
            ans: '2x12 SPF#2 @ 24" OC', ref: 'Ss = 2.5 / Sr = 0.4 kPa. S = 1.78 kPa. Clear span = 5.11m / allowable span = 5.52m'
          },
          {
            n: '1.18', topic: 'Ceiling joists', q: 'Specify ceiling joist F.',
            chk: [{ l: 'ceiling joist', t: 'mem', v: { size: '2x8', spacing: 24 } }],
            steps: [
              read('Ceiling joists don\'t carry snow (Table C has no snow columns). Their spacing matches the rafters → <b>24"</b>.'),
              { h: 'Span', calc: ['14\'-5" = 173" × 0.0254 = <b>4.39 m</b>'] },
              { h: 'Table 9.23.4.2-C, 600 mm column', t: '2x6 3.89 ✗ · <b>2x8 5.11 ✓</b>', tbl: K.ceil(4.39, 24), pg: 285 },
              write('<b>2x8 SPF#2 @ 24" OC</b>')
            ],
            ans: '2x8 SPF#2 @ 24" OC', ref: 'Clear span = 4.39m / allowable span = 5.11m'
          },
          {
            n: '1.19', topic: 'Rafters', q: 'Specify rafter G without collar ties, for the maximum spacing.',
            chk: [{ l: 'rafter', t: 'mem', v: { size: '2x10', spacing: 24 } }],
            steps: [
              { h: 'Same snow (2.0 column), span 13\'-6"', calc: ['13\'-6" = 162" × 0.0254 = <b>4.11 m</b>'] },
              { h: 'Table F, 2.0 kPa, 600 mm', t: '2x8 3.89 ✗ · <b>2x10 4.75 ✓</b>', tbl: K.rafter(2, 4.11, 24), pg: 291 },
              write('<b>2x10 SPF#2 @ 24" OC</b>')
            ],
            ans: '2x10 SPF#2 @ 24" OC', ref: 'S = 1.78 kPa. Clear span = 4.11m / allowable span = 4.75m'
          },
          {
            n: '1.20', topic: 'Ceiling joists', q: 'Specify ceiling joist H.',
            chk: [{ l: 'ceiling joist', t: 'mem', v: { size: '2x8', spacing: 24 } }],
            steps: [
              { h: 'Span', calc: ['15\'-4" = 184" × 0.0254 = <b>4.67 m</b>'] },
              { h: 'Table C, 600 mm', t: '2x6 3.89 ✗ · <b>2x8 5.11 ✓</b>', tbl: K.ceil(4.67, 24), pg: 285 },
              write('<b>2x8 SPF#2 @ 24" OC</b>')
            ],
            ans: '2x8 SPF#2 @ 24" OC', ref: 'Clear span = 4.67m / allowable span = 5.11m'
          },
          lintelSpanQ('1.21', 'D', 'patio door', 9),
          lintelTotalQ('1.22', 110),
          lintelQ('1.23', 'roof', 2, 110, 'Wall D (main floor) holds up the roof and ceiling only', { Stxt: '1.78 kPa' }),
          lintelSpanQ('1.24', 'C', 'window', 6),
          lintelTotalQ('1.25', 74),
          lintelQ('1.26', 'roof1', 2, 74, 'Wall C (basement pony wall) holds up the roof, ceiling and the main floor = 1 storey', { Stxt: '1.78 kPa' })
        ]
      },
      /* ---------------------------- Question 2 ---------------------------- */
      {
        title: 'Review Q2: Windsor, 31\'-6" wide, ridge beam', img: 'review-q2', imgWide: true,
        given: ['Private dwelling in Windsor, Ontario', '8" foundation walls', 'Siding', '5/8" subfloor', 'From the drawing: wall C = 8\', wall D = 10\', floor joists A and F clear span 15\'-3", floor beam B columns 8\'-0", floor beam E columns 16\'-0" (joists F on one side only), roof joist H 15\'-5", ridge beam G posts 16\'-0", attic accessible by stairs, roof 12/12, building 31\'-6" wide'],
        intro: 'Two things make this one different: beam E has joists on <b>one side only</b> (supported length = half of one span), and the roof uses <b>roof joists + a ridge beam</b> instead of rafters.',
        qs: [
          joistQ('2.1', 'A', 15, 3),
          orderQ('2.2', 15, 3, 16),
          {
            n: '2.3', topic: 'Floor beams', q: 'Specify the shallowest built-up floor beam B.',
            chk: [{ l: 'beam', t: 'mem', v: { size: '2x8', plies: 4 } }],
            steps: [
              read('Beam B carries floor A only. The floor above (F) sits on its own beam E with its own posts. → <b>1 floor</b> → Table H.'),
              { h: 'Clear span and supported length', calc: ['8\'-0" − 4" = 7\'-8" = 92" = <b>2.34 m</b>', '31\'-6" ÷ 2 = 15\'-9" = <b>4.80 m</b> → row 4.8'] },
              { h: 'Go across row 4.8', t: '3-2x8 2.28 ✗ · <b>4-2x8 2.63 ✓</b>', tbl: K.beam('TH', 2.34, 4.8), pg: 295 },
              write('<b>4 - 2x8 SPF#2</b>')
            ],
            ans: '4 - 2x8 SPF #2', ref: 'supports 1 floor only. Clear span = 2.34m / supported length = 4.80m'
          },
          {
            n: '2.4', topic: 'Floor beams', q: 'If there are 3 columns (i.e. 4 beam spans) how many allowable splice locations are there for the built-up beam?',
            chk: [{ l: 'locations', t: 'num', v: 9, tol: 0 }],
            steps: [
              read('Where may the boards of a built-up beam be butted end to end (spliced)?'),
              { h: 'Find it', idx: [['Beams', 'built-up, 9.23.4.2., 9.23.8.3']], pg: 165, quote: { ref: '9.23.8.3.(2) and (3)', pg: 165, x: '(2) … the joint shall occur <mark>over a support</mark>. (3) Where a beam is continuous over more than one span, individual members are permitted to be butted together … <mark>at or within 150 mm of the end quarter points of the clear spans</mark>, provided the quarter points are <mark>not those closest to the ends of the beam</mark>.' }, img: 'fig-splice' },
              { h: 'Count them', calc: ['over the 3 columns: <b>3</b>', 'quarter points: 4 spans × 2 = 8, minus the 2 nearest the beam ends = <b>6</b>', '3 + 6 = <b>9</b>'] },
              write('<b>9</b>')
            ],
            ans: '9', ref: '9.23.8.3.(2), (3)'
          },
          {
            n: '2.5', topic: 'Floor beams', q: 'Specify the shallowest glulam floor beam B.',
            chk: [{ l: 'beam', t: 'mem', v: { glw: 80, gld: 228 } }],
            steps: [
              { h: 'Table K, 1 storey, row 4.8', t: '80 × 228 = <b>3.06 ≥ 2.34 ✓</b>', tbl: K.glulam(1, 2.34, 4.8), pg: 300 },
              write('<b>80 × 228</b>')
            ],
            ans: '80 x 228', ref: 'supports 1 floor only. Clear span = 2.34m / supported length = 4.80m'
          },
          studLenQ('2.6', 'C', 8),
          studQ('2.7', 'C', 'roof2', 92.625, 'Wall C is the lowest storey. Above it: floor A, floor F (the attic floor, reached by stairs) and the roof'),
          studLenQ('2.8', 'D', 10),
          studQ('2.9', 'D', 'roof1', 116.625, 'Wall D holds the attic floor F (a real floor: the attic is accessible by stairs) and the roof'),
          {
            n: '2.10', topic: 'Floor beams', q: 'Specify the shallowest built-up floor beam E.',
            chk: [{ l: 'beam', t: 'mem', v: { size: '2x12', plies: 4 } }],
            steps: [
              read('Beam E carries floor joists F on <b>one side only</b> (the other side is open up to the roof).'),
              { h: 'Supported length, one side', t: 'Half the sum of the spans on both sides, with nothing on one side = half of one span.', calc: ['15\'-3" ÷ 2 = 7\'-7½" = 2.32 m → row <b>2.4</b>'] },
              { h: 'Clear span', calc: ['16\'-0" − 4" = 15\'-8" = 188" = <b>4.78 m</b>'] },
              { h: 'Go across row 2.4', t: '… 5-2x10 4.65 ✗ · 3-2x12 4.57 ✗ · <b>4-2x12 5.25 ✓</b>', tbl: K.beam('TH', 4.78, 2.4), pg: 295 },
              write('<b>4 - 2x12 SPF#2</b>')
            ],
            ans: '4 - 2x12 SPF #2', ref: 'supports 1 floor only. Clear span = 4.78m / supported length = 2.40m'
          },
          {
            n: '2.11', topic: 'Floor beams', q: 'Specify the shallowest glulam floor beam E.',
            chk: [{ l: 'beam', t: 'mem', v: { glw: 130, gld: 228 } }],
            steps: [
              { h: 'Table K, 1 storey, row 2.4', t: '80 × 228 = 4.32 ✗ (need 4.78) · <b>130 × 228 = 5.51 ✓</b>. 130 × 228 is shallower than 80 × 266, so it wins.', tbl: K.glulam(1, 4.78, 2.4), pg: 300 },
              write('<b>130 × 228</b>')
            ],
            ans: '130 x 228', ref: 'Clear span = 4.78m / supported length = 2.4m'
          },
          joistQ('2.12', 'F', 15, 3),
          {
            n: '2.13', topic: 'Ridge beams', q: 'Specify the shallowest built-up ridge beam G.',
            chk: [{ l: 'ridge beam', t: 'mem', v: { size: '2x12', plies: 5 } }],
            steps: [
              { h: 'Can you use Table L?', quote: { ref: '9.23.14.8.(2)(a)', pg: 179, x: '… provided (a) <mark>the supported rafter or joist length does not exceed 4.9 m</mark> …' }, t: 'Building under 9.8 m (32\') wide → each roof joist is under 4.9 m. OK.' },
              { h: 'Snow load', tbl: K.sb1('Windsor'), calc: ['Windsor: S<sub>s</sub> = 0.8, S<sub>r</sub> = 0.4', 'S = 0.55 × 0.8 + 0.4 = 0.84 → minimum <b>1.0 kPa</b> (9.4.2.2.(2))'] },
              { h: 'Clear span', calc: ['16\'-0" − 4" = <b>4.78 m</b>'] },
              { h: 'Table 9.23.4.2-L, 1.0 kPa column', t: '4-2x12 4.72 ✗ (just short) · <b>5-2x12 5.28 ✓</b>', tbl: K.ridge(1, 4.78), pg: 301 },
              write('<b>5 - 2x12 SPF#2</b>')
            ],
            ans: '5 - 2x12 SPF #2', ref: 'Building width < 9.8m, OK. Ss = 0.8 / Sr = 0.4 kPa, therefore S = 1.0 kPa. Clear span = 4.78m'
          },
          {
            n: '2.14', topic: 'Roof joists', q: 'Specify roof joist H for the maximum spacing.',
            chk: [{ l: 'roof joist (structure)', t: 'mem', v: { size: '2x10', spacing: 24 } }],
            steps: [
              read('Roof joists (sloped ceiling, ridge beam at the top) → <b>Table 9.23.4.2-D</b> for 1.0 kPa. Maximum spacing → 600 mm.'),
              { h: 'Span', calc: ['15\'-5" = 185" × 0.0254 = <b>4.70 m</b>'] },
              { h: 'Table D, 1.0 kPa, 600 mm', t: '2x8 4.05 ✗ · <b>2x10 5.18 ✓</b> → structurally a 2x10.', tbl: K.roofJ(1, 4.7, 24), pg: 287 },
              { h: 'The key\'s second answer: "R value"', t: 'A roof joist space is filled with insulation and still needs 63 mm of vented air space above it (9.19.1.3.(1)). The key gives <b>2x12</b> as the size to get enough insulation depth.' },
              write('<b>Structure: 2x10 SPF#2 @ 24" OC · R value: 2x12 SPF#2</b>')
            ],
            ans: 'Structure: 2x10 SPF#2 @ 24" OC · R value: 2x12 SPF#2', ref: 'S = 1.0 kPa. Clear span = 4.70m'
          },
          lintelSpanQ('2.15', 'D', 'patio door', 6),
          lintelTotalQ('2.16', 74),
          lintelQ('2.17', 'roof1', 1, 74, 'Wall D holds the roof, ceiling and the attic floor = 1 storey', { Stxt: '1.0 kPa' }),
          lintelSpanQ('2.18', 'C', 'window', 7),
          lintelTotalQ('2.19', 86),
          lintelQ('2.20', 'roof2', 1, 86, 'Wall C holds the roof, ceiling and 2 storeys (floors A and F)', { Stxt: '1.0 kPa' }),
          {
            n: '2.21', topic: 'Stairs', q: 'Calculate the total rise from the first floor to the floor in the attic (in).',
            chk: [{ l: 'inches', t: 'num', v: 133, tol: 0.02 }],
            steps: [{ h: 'Wall + joist + subfloor', calc: ['wall D (10\') 121.125"', '+ 2x12 11.25" + 5/8" 0.625"', '= <b>133"</b>'] }, write('<b>133"</b>')],
            ans: '133"', ref: '121.125" + 11.25" + 0.625" = 133"'
          },
          {
            n: '2.22', topic: 'Stairs', q: 'Calculate the minimum number of risers and the actual riser height (in).',
            chk: [{ l: 'risers', t: 'num', v: 17, tol: 0 }, { l: 'riser (in)', t: 'num', v: 7.824, tol: 0.003 }],
            steps: [{ h: 'Private → 7⅞" max', rule: 'stair', calc: ['133 ÷ 7.875 = 16.9 → <b>17</b>', '133 ÷ 17 = <b>7.824"</b>'] }, write('<b>17 risers @ 7.824"</b>')],
            ans: '17 risers, 7.824"', ref: '133" / 7.875" = 16.9 risers'
          },
          {
            n: '2.26', topic: 'Openings in floors', q: 'Specify the header, assuming the stairwell is 72" wide and parallel to the joists.',
            chk: [{ l: 'header', t: 'mem', v: { size: '2x12', plies: 2 } }],
            steps: [{ h: 'Header = stairwell width', calc: ['72" = 1.83 m > 1.2 m → <b>doubled</b> (9.23.9.5.(1)); under 3.2 m'] }, write('<b>2 - 2x12 SPF#2</b>')],
            ans: '2 - 2x12 SPF#2', ref: 'header = 1.83m'
          },
          {
            n: '2.27', topic: 'Openings in floors', q: 'Specify the trimmer, assuming the stairwell is 72" wide and parallel to the joists.',
            chk: [{ l: 'trimmer', t: 'mem', v: { size: '2x12', plies: 2 } }],
            steps: [{ h: 'Based on the header length', calc: ['header 1.83 m > 0.8 m → <b>doubled</b> (9.23.9.6.(1))', '1.83 m is not over 2 m → not engineered'] }, write('<b>2 - 2x12 SPF#2</b>')],
            ans: '2 - 2x12 SPF#2', ref: 'header = 1.83m'
          }
        ]
      },
      /* ---------------------------- Question 3 ---------------------------- */
      {
        title: 'Review Q3: Walkerton, 34\' wide, tall wall G', img: 'review-q3', imgWide: true,
        given: ['Public building in Walkerton, Ontario', '9" foundation walls', 'Brick front / stucco on sides and rear', '5/8" subfloor', 'From the drawing: wall C = 9\', wall D = 8\', wall F = 8\', floor joists A and E clear span 16\'-3", floor beam B columns 12\'-0", wall G is a tall wall with brick veneer, roof trusses @ 24" OC, building 34\'-0" wide'],
        intro: 'Wall G is the <b>tall wall</b> question from the real test. Q3.13–3.17 are the exact steps. A <b>public</b> building also changes the stair numbers (180 mm riser).',
        qs: [
          joistQ('3.1', 'A', 16, 3),
          orderQ('3.2', 16, 3, 18),
          {
            n: '3.3', topic: 'Floor beams', q: 'Specify the shallowest built-up floor beam B.',
            chk: [{ l: 'beam', t: 'mem', v: { na: true } }],
            steps: [
              read('Beam B carries floor A, plus floor E, which only covers <b>half</b> the building (the other half is open to wall G). 1.5 floors → round up to <b>2</b> → Table I.'),
              { h: 'Clear span and supported length', calc: ['12\'-0" − 4" = 11\'-8" = <b>3.56 m</b>', '34\' ÷ 2 = 17\' = <b>5.18 m</b> → row <b>5.4</b>'] },
              { h: 'Go across row 5.4 of Table I', t: 'The biggest, 5-2x12, only reaches 2.95. Nothing works.', tbl: K.beam('TI', 3.56, 5.18), pg: 297 },
              write('<b>N/A</b>')
            ],
            ans: 'N/A', ref: 'supports 1.5 floors = 2 floors. Clear span = 3.56m / supported length = 5.18m'
          },
          {
            n: '3.4', topic: 'Floor beams', q: 'Specify the shallowest glulam floor beam B.',
            chk: [{ l: 'beam', t: 'mem', v: { glw: 130, gld: 304 } }],
            steps: [
              { h: 'Table K, 2 storeys, row 5.4', t: 'Need 3.56. 80 wide: first ≥ 3.56 is 342 deep. 130 wide: 266 is short, <b>304 = 3.72 ✓</b>. 304 beats 342.', tbl: K.glulam(2, 3.56, 5.18), pg: 300 },
              write('<b>130 × 304</b>')
            ],
            ans: '130 x 304', ref: 'Clear span = 3.56m / supported length = 5.18m'
          },
          studLenQ('3.5', 'C', 9),
          studQ('3.6', 'C', 'roof2', 104.625, 'Wall C is the lowest storey: floors A and E plus the roof'),
          studLenQ('3.7', 'D', 8),
          studQ('3.8', 'D', 'roof1', 92.625, 'Wall D holds floor E and the roof'),
          joistQ('3.9', 'E', 16, 3),
          orderQ('3.10', 16, 3, 18),
          studLenQ('3.11', 'F', 8),
          studQ('3.12', 'F', 'roof', 92.625, 'Wall F is the top storey: roof and ceiling only'),
          {
            n: '3.13', topic: 'Snow & wind', test: true, see: 'tw', q: 'Calculate the specified snow load (kPa).',
            chk: [{ l: 'kPa', t: 'num', v: 1.89, tol: 0.006 }],
            steps: [
              { h: 'SB-1', tbl: K.sb1('Walkerton'), calc: ['Walkerton: S<sub>s</sub> = 2.7, S<sub>r</sub> = 0.4', 'S = 0.55 × 2.7 + 0.4 = <b>1.89 kPa</b> (use the 2.0 column in tables)'], rule: 'snow' },
              write('<b>1.89 kPa</b>')
            ],
            ans: '1.89', ref: 'Ss = 2.7 / Sr = 0.4 kPa. S = 1.89 kPa'
          },
          {
            n: '3.14', topic: 'Snow & wind', test: true, see: 'tw', q: 'What is the wind pressure to be used (kPa)?',
            chk: [{ l: 'kPa', t: 'num', v: 0.5, tol: 0.001 }],
            steps: [
              { h: 'SB-1, 1/50 column', tbl: K.sb1('Walkerton'), calc: ['Walkerton q 1/50 = 0.46', 'tall wall columns 0.40 / 0.45 / 0.50 / 0.60 → <b>0.50</b>'], rule: 'wind' },
              write('<b>0.5 kPa</b>')
            ],
            ans: '0.5', ref: 'q 1/50 = 0.46 → 0.50'
          },
          {
            n: '3.15', topic: 'Tall walls', test: true, see: 'tw', q: 'What is the total height of wall G (in)?',
            chk: [{ l: 'inches', t: 'num', v: 206.125, tol: 0.02 }],
            steps: [
              read('Wall G runs from floor A up to the roof, past the level of floor E (which stops at the middle wall). It replaces walls D and F on that side.'),
              { h: 'Stack it', calc: ['wall D height (8\') 97.125"', '+ 2x12 floor E 11.25" + 5/8" subfloor 0.625"', '+ wall F height (8\') 97.125"', '= <b>206.125"</b>'] },
              write('<b>206.125"</b>')
            ],
            ans: '206.125"', ref: '97.125" + 11.25" + 0.625" + 97.125" = 206.125"'
          },
          {
            n: '3.16', topic: 'Tall walls', test: true, see: 'tw', q: 'What is the stud length for wall G (in)?',
            chk: [{ l: 'inches', t: 'num', v: 201.625, tol: 0.02 }],
            steps: [{ h: 'Minus 3 plates', calc: ['206.125 − 4.5 = <b>201.625"</b> = 5.12 m'] }, write('<b>201.625"</b>')],
            ans: '201.625"', ref: '206.125" - 4.5" = 201.625'
          },
          {
            n: '3.17', topic: 'Tall walls', test: true, see: 'tw', q: 'Specify the appropriate stud for wall G and the spacing (in).',
            chk: [{ l: 'stud', t: 'mem', v: { size: '2x6', plies: 2, spacing: 12 } }],
            steps: [
              read('5.12 m is too tall for Table 9.23.10.1. Wall G has <b>brick veneer</b> → <b>Table 9.23.10.1-A</b>.'),
              { h: 'The four inputs', t: '<span class="sw sw-s">Snow 1.89 → 2.0</span> <span class="sw sw-l">Stud 5.12 → 5.3</span> <span class="sw sw-w">Wind 0.46 → 0.50</span> <span class="sw sw-r">Roof 34\'÷2 = 17\' = 5.18 m → 6.0</span>', rule: 'tall' },
              { h: 'Read the table', t: 'Block 2.0 → row 5.3 → wind 0.50 → roof 6.0 → <b>D</b> = two 2x6 at 300 mm (12").', tbl: K.tall('brick', 2, 5.12, 0.46, 5.18), pg: 312 },
              write('<b>2 - 2x6 SPF#2 @ 12" OC</b>')
            ],
            ans: '2-2x6 SPF#2 @ 12" OC', ref: 'S = 1.89kPa (use 2.0kPa) / wind = 0.5kPa / stud length = 5.12m (use 5.3m) / supported roof length = 34\'/2 = 17\' = 5.18m (use 6m)'
          },
          lintelSpanQ('3.18', 'G', 'entrance door', 6),
          lintelTotalQ('3.19', 74),
          lintelQ('3.20', 'roof', 2, 74, '', {
            na: true, steps: [
              read('Before you look anything up: how wide is the building? <b>34\'</b>.'),
              { h: 'Read the table notes', quote: { ref: 'Table 9.23.12.3-C, Note (6)', pg: 322, x: '(6) Lintel spans are calculated based on a maximum floor joist, roof joist or rafter span of 4.9 m and <mark>a maximum roof truss span of 9.8 m</mark>.' }, calc: ['34\' = 10.36 m of truss > 9.8 m (32\')', '→ the lintel table doesn\'t apply'] },
              write('<b>N/A</b>: building wider than 32\'')
            ], extra: { ref: 'Building wider than 32\'', trap: 'Easy to miss: the table would give an answer, but it isn\'t allowed. Check the building width first on every lintel question.' }
          }),
          lintelSpanQ('3.21', 'F', 'window', 7),
          lintelTotalQ('3.22', 86),
          lintelQ('3.23', 'roof', 2, 86, '', {
            na: true, steps: [
              { h: 'Same building, same note', t: 'Trusses span 34\' (10.36 m) > 9.8 m → Table 9.23.12.3-C note (6) → the lintel tables don\'t cover it.' },
              write('<b>N/A</b>: building wider than 32\'')
            ], extra: { ref: 'Building wider than 32\'' }
          }),
          {
            n: '3.24', topic: 'Stairs', q: 'Calculate the total rise from the first floor to the second floor (in).',
            chk: [{ l: 'inches', t: 'num', v: 109, tol: 0.02 }],
            steps: [{ h: 'Wall D + floor E', calc: ['97.125 + 11.25 + 0.625 = <b>109"</b>'] }, write('<b>109"</b>')],
            ans: '109"', ref: '97.125" + 11.25" + 0.625" = 109"'
          },
          {
            n: '3.25', topic: 'Stairs', q: 'Calculate the minimum number of risers and the actual riser height (in).',
            chk: [{ l: 'risers', t: 'num', v: 16, tol: 0 }, { l: 'riser (in)', t: 'num', v: 6.813, tol: 0.003 }],
            steps: [{ h: 'Public building → 180 mm = 7.087" max', rule: 'stair', calc: ['109 ÷ 7.087 = 15.4 → <b>16</b>', '109 ÷ 16 = <b>6.813"</b>'] }, write('<b>16 risers @ 6.813"</b>')],
            ans: '16 risers, 6.813"', ref: '109" / 7.087" (public) = 15.4 risers = 16 risers',
            trap: 'Public, not private. 7⅞" would give 14 risers, which is wrong here.'
          }
        ]
      }
    ]
  });

  /* ================================================================== */
  const beamQuiz = (v, wFt, colFt, ans) => {
    const L = Math.round(wFt / 2 * 0.3048 * 100) / 100, cs = Math.round(colFt * 0.3048 * 100) / 100, cl = Math.round((cs - 0.1) * 100) / 100;
    return {
      title: `Floor Beam Sizes, Quiz ${v} (${wFt}' wide, columns ${colFt}')`, img: v === 'A' ? 'beamquiz-a' : 'beamquiz-b',
      given: [`Building ${wFt}' wide, centre beam on columns ${colFt}' apart`, 'Basement + 2 storeys: the beam carries the first and second floors (2 floors)'],
      qs: [
        { n: v + '1', topic: 'Floor beams', q: 'What is the supported joist length in metres?', chk: [{ l: 'm', t: 'num', v: L, tol: 0.011 }], steps: [{ h: 'Half the building width', rule: 'supLen', calc: [`${wFt}' ÷ 2 = ${wFt / 2}' × 0.3048 = <b>${L.toFixed(2)} m</b>`], dia: { type: 'beam', A: wFt / 2, B: wFt / 2, Atxt: `${wFt / 2}'`, Btxt: `${wFt / 2}'`, colTxt: `${colFt}'`, clearTxt: `${cl.toFixed(2)} m`, supTxt: `supported length = half the ${wFt}' width = ${L.toFixed(2)} m` } }, write(`<b>${L.toFixed(2)} m</b>`)], ans: L.toFixed(2), ref: 'half the building width' },
        { n: v + '2', topic: 'Floor beams', q: 'What is the column spacing in metres?', chk: [{ l: 'm', t: 'num', v: cs, tol: 0.011 }], steps: [{ h: 'Convert', calc: [`${colFt}' × 0.3048 = <b>${cs.toFixed(2)} m</b>`] }, write(`<b>${cs.toFixed(2)} m</b>`)], ans: cs.toFixed(2), ref: '' },
        { n: v + '3', topic: 'Floor beams', q: 'What is the beam clear span in metres?', chk: [{ l: 'm', t: 'num', v: cl, tol: 0.011 }], steps: [{ h: 'Minus the 100 mm column', rule: 'clearSpan', calc: [`${cs.toFixed(2)} − 0.10 = <b>${cl.toFixed(2)} m</b>`], dia: { type: 'beam', A: wFt / 2, B: wFt / 2, Atxt: `${wFt / 2}'`, Btxt: `${wFt / 2}'`, colTxt: `${colFt}' = ${cs.toFixed(2)} m`, clearTxt: `${cl.toFixed(2)} m`, supTxt: `supported length ${L.toFixed(2)} m` } }, write(`<b>${cl.toFixed(2)} m</b>`)], ans: cl.toFixed(2), ref: '' },
        { n: v + '4', topic: 'Floor beams', q: 'What is the shallowest built-up beam to use?', chk: [{ l: 'beam', t: 'mem', v: { na: true } }], steps: [{ h: '2 floors → Table I', rule: 'storeys', t: `Row ${E.slRow(L).toFixed(1)}: the biggest beam falls short of ${cl.toFixed(2)} m.`, tbl: K.beam('TI', cl, L), pg: 297 }, write('<b>N/A</b>')], ans: 'N/A', ref: 'Table 9.23.4.2-I' },
        { n: v + '5', topic: 'Floor beams', q: 'What is the shallowest glulam beam to use?', chk: [{ l: 'beam', t: 'mem', v: { glw: ans.gl[0], gld: ans.gl[1] } }], steps: [{ h: `Table K, 2 storeys, row ${E.slRow(L).toFixed(1)}`, t: `Check both widths; the shallowest that reaches ${cl.toFixed(2)} m is <b>${ans.gl[0]} × ${ans.gl[1]}</b>.`, tbl: K.glulam(2, cl, L), pg: 300 }, write(`<b>${ans.gl[0]} × ${ans.gl[1]}</b>`)], ans: `${ans.gl[0]} x ${ans.gl[1]}`, ref: 'Table 9.23.4.2-K' },
        { n: v + '6', topic: 'Floor beams', q: 'What is the shallowest steel beam to use?', chk: [{ l: 'beam', t: 'mem', v: { steel: 'W200 x 21' } }], steps: [{ h: `Table 9.23.4.3, two storeys, column ${E.slRow(L).toFixed(1)}`, t: `W150 × 22 is short; <b>W200 × 21</b> works.`, tbl: K.steel(2, cl, L), pg: 161 }, write('<b>W200 × 21</b>')], ans: 'W200 x 21', ref: 'Table 9.23.4.3' }
      ]
    };
  };
  const fwQuiz = (v, jFt, jIn, cFt, cIn, wall, sub, ans) => {
    const span = Math.round(toM(jFt, jIn) * 100) / 100, cl = Math.round(toM(cFt, cIn - 4) * 100) / 100;
    const jr = E.floorJoist(span, 'bridg', 16), bu = E.builtUp('TJ', cl, span), gl = E.glulam(3, cl, span);
    const H = E.WALLH[wall] + E.DEPTH[jr.size] + sub;
    return {
      title: `Floors and Walls, Quiz ${v} (joists ${ftTxt(jFt, jIn)}, columns ${ftTxt(cFt, cIn)})`, img: v === 'A' ? 'floorwall-a' : 'floorwall-b',
      given: [`Joist spans ${ftTxt(jFt, jIn)} on both sides of the beam`, `Column spacing ${ftTxt(cFt, cIn)}`, `All frame walls above grade are ${wall}' high`, `All subfloor sheathing is ${sub === 0.75 ? '3/4"' : '5/8"'} thick`, 'Basement + 3 storeys: the beam carries 3 floors'],
      qs: [
        { n: v + '1', topic: 'Floor joists', q: 'Size of the shallowest floor joists @ 16" OC with bridging? (General Cases)', chk: [{ l: 'joist', t: 'mem', v: { size: jr.size } }], steps: [{ h: 'Convert', calc: [`${ftTxt(jFt, jIn)} = <b>${span.toFixed(2)} m</b>`] }, { h: 'Table A, with bridging, 400 mm', t: `First value ≥ ${span.toFixed(2)}: <b>${jr.size} (${jr.value.toFixed(2)})</b>.`, tbl: K.joist(span, 'bridg', 16), pg: 281 }, write(`<b>${jr.size}</b>`)], ans: jr.size, ref: 'Table 9.23.4.2-A' },
        { n: v + '2', topic: 'Floor beams', q: 'What is the shallowest built-up floor beam to use?', chk: [{ l: 'beam', t: 'mem', v: bu.na ? { na: true } : { size: bu.size.split('-')[1], plies: +bu.size.split('-')[0] } }], steps: [{ h: 'Clear span and supported length', calc: [`${ftTxt(cFt, cIn)} − 4" = <b>${cl.toFixed(2)} m</b>`, `(${ftTxt(jFt, jIn)} + ${ftTxt(jFt, jIn)}) ÷ 2 = ${span.toFixed(2)} m → row <b>${E.slRow(span).toFixed(1)}</b>`], dia: { type: 'beam', A: jFt + jIn / 12, B: jFt + jIn / 12, Atxt: ftTxt(jFt, jIn), Btxt: ftTxt(jFt, jIn), colTxt: ftTxt(cFt, cIn), clearTxt: `${cl.toFixed(2)} m`, supTxt: `supported length = ${span.toFixed(2)} m → row ${E.slRow(span).toFixed(1)}` } }, { h: '3 floors → Table J', rule: 'storeys', t: bu.na ? 'Nothing in the row reaches the clear span.' : `First value ≥ ${cl.toFixed(2)}: <b>${bu.size} (${bu.value.toFixed(2)})</b>.`, tbl: K.beam('TJ', cl, span), pg: 299 }, write(bu.na ? '<b>N/A</b>' : `<b>${bu.size}</b>`)], ans: bu.na ? 'N/A' : bu.size, ref: 'Table 9.23.4.2-J' },
        { n: v + '3', topic: 'Floor beams', q: 'What is the shallowest glulam floor beam to use?', chk: [{ l: 'beam', t: 'mem', v: { glw: gl.w, gld: gl.d } }], steps: [{ h: 'Table K, 3 storeys', t: `Check both widths; the shallowest that reaches ${cl.toFixed(2)} m is <b>${gl.w} × ${gl.d}</b>.`, tbl: K.glulam(3, cl, span), pg: 300 }, write(`<b>${gl.w} × ${gl.d}</b>`)], ans: `${gl.w} x ${gl.d}`, ref: 'Table 9.23.4.2-K' },
        { n: v + '4', topic: 'Floor beams', q: 'What is the shallowest steel floor beam to use?', chk: [{ l: 'beam', t: 'mem', v: { na: true } }], steps: [{ h: 'Steel table: 1 or 2 storeys only', t: 'This beam carries 3 → not covered.', pg: 161 }, write('<b>N/A</b>')], ans: 'N/A', ref: 'Table 9.23.4.3' },
        { n: v + '5', topic: 'Wall heights', q: 'What is the height from the first floor to the second floor in inches?', chk: [{ l: 'inches', t: 'num', v: H, tol: 0.02 }], steps: [{ h: 'Wall + joist + subfloor', rule: 'wallH', calc: [`${wall}' wall ${E.WALLH[wall]}" + ${jr.size} ${E.DEPTH[jr.size]}" + ${sub}" = <b>${H}"</b>`], dia: { type: 'stack', parts: [{ k: 'wall', h: E.WALLH[wall], label: `first floor wall (${wall}')`, v: `${E.WALLH[wall]}"` }, { k: 'joist', h: E.DEPTH[jr.size], label: `${jr.size} joist`, v: `${E.DEPTH[jr.size]}"` }, { k: 'sub', h: sub, label: 'subfloor', v: `${sub}"` }], total: { label: 'floor to floor', v: `${H}"` }, floor: true } }, write(`<b>${H}"</b>`)], ans: `${H}`, ref: '' }
      ]
    };
  };
  const stairQuiz = (v, o) => {
    const H = E.WALLH[o.wall], rise = H + E.DEPTH[o.joist] + 0.625, riseMM = rise * 25.4, n = Math.ceil(riseMM / 200 - 1e-9), r = riseMM / n;
    const nose = Math.round(o.nosing * 25.4);
    return {
      title: `Stair Quiz 1${v}`,
      given: ['2 storey house, full basement measuring 32\' x 40\'', `${o.wall}' walls first floor`, `${o.joist} SPF#2 joists @ 16" OC on second floor / bridging only / 5/8" T&G plywood`, `finished floors = ${o.ff} on first and second floors`, `${o.nosingTxt} nosing on stairs`],
      intro: 'A house → <b>private</b> stair: riser 200 mm max, run 255 mm min, headroom 1 950 mm.',
      qs: [
        { n: v + '1', topic: 'Wall heights', q: 'Before the drywall is installed, what is the height of the walls on the first floor? (inches / mm)', chk: [{ l: 'inches', t: 'num', v: H, tol: 0.02 }, { l: 'mm', t: 'num', v: Math.round(H * 25.4), tol: 1.5 }], steps: [{ h: 'Wall-height rule', rule: 'wallH', calc: [`${o.wall}' → <b>${H}"</b> × 25.4 = <b>${Math.round(H * 25.4)} mm</b>`], dia: { type: 'studwall', wall: `${H}"`, stud: `${H - 4.5}"` } }, write(`<b>${H}" / ${Math.round(H * 25.4)} mm</b>`)], ans: `${H}" / ${Math.round(H * 25.4)} mm`, ref: '' },
        { n: v + '2', topic: 'Stairs', q: 'What is the minimum number of risers between the first and second floor?', chk: [{ l: 'risers', t: 'num', v: n, tol: 0 }], steps: [{ h: 'Total rise', t: `The ${o.ff} finished floors are the same on both floors, so they cancel.`, calc: [`${H} + ${E.DEPTH[o.joist]} (${o.joist}) + 0.625 = <b>${rise}"</b> = ${riseMM.toFixed(1)} mm`], img: 'stair-step2' }, { h: 'Divide by 200 mm, round up', calc: [`${riseMM.toFixed(1)} ÷ 200 = ${(riseMM / 200).toFixed(2)} → <b>${n}</b>`], dia: { type: 'stairs', n, rise: rise / n, run: 10.04, totalTxt: `${rise}" = ${riseMM.toFixed(0)} mm`, riserTxt: `${(riseMM / n).toFixed(1)} mm` } }, write(`<b>${n}</b>`)], ans: String(n), ref: 'Table 9.8.4.1 (private 200 mm)' },
        { n: v + '3', topic: 'Stairs', q: 'What is the actual riser height in mm?', chk: [{ l: 'mm', t: 'num', v: Math.round(r * 10) / 10, tol: o.riserTol || 0.15 }], steps: [{ h: 'Total rise ÷ risers', calc: [`${riseMM.toFixed(1)} ÷ ${n} = <b>${r.toFixed(1)} mm</b>`], dia: { type: 'stairs', n, rise: rise / n, run: 10.04, totalTxt: `${riseMM.toFixed(1)} mm`, riserTxt: `${r.toFixed(1)} mm`, noCount: true, note: `${riseMM.toFixed(1)} ÷ ${n} risers` } }, write(`<b>${r.toFixed(1)} mm</b>`)], ans: o.keyRiser, ref: '', key: o.keyNote },
        { n: v + '4', topic: 'Stairs', q: 'What is the minimum number or treads between the first and second floor?', chk: [{ l: 'treads', t: 'num', v: n - 1, tol: 0 }], steps: [{ h: 'Risers − 1', t: 'The top “tread” is the second floor itself, so there is one less tread than risers.', calc: [`${n} − 1 = <b>${n - 1}</b>`], dia: { type: 'stairs', n, rise: rise / n, run: 10.04, totalTxt: `${rise}"`, riserTxt: `${r.toFixed(1)} mm` } }, write(`<b>${n - 1}</b>`)], ans: String(n - 1), ref: '' },
        { n: v + '5', topic: 'Stairs', q: 'What is the minimum run in mm?', chk: [{ l: 'mm', t: 'num', v: 255, tol: 0.5 }], steps: [{ h: 'Table 9.8.4.1, private', tbl: K.t984(false), t: 'Min run = <b>255 mm</b>.', pg: 33 }, write('<b>255 mm</b>')], ans: '255', ref: 'Table 9.8.4.1' },
        { n: v + '6', topic: 'Stairs', q: 'What is the minimum tread depth in mm?', chk: [{ l: 'mm', t: 'num', v: 255 + nose, tol: 1 }], steps: [{ h: 'Run + nosing', calc: [`${o.nosingTxt} nosing = ${nose} mm`, `255 + ${nose} = <b>${255 + nose} mm</b>`], img: 'fig-steps' }, write(`<b>${255 + nose} mm</b>`)], ans: String(255 + nose), ref: 'run + nosing' },
        { n: v + '7', topic: 'Stairs', q: 'What is the minimum headroom in mm?', chk: [{ l: 'mm', t: 'num', v: 1950, tol: 0.5 }], steps: [{ h: 'Private → 9.8.2.2.(3)', dia: { type: 'headroom', txt: '1 950 mm (private)', note: 'measured straight up from the nosing line' }, quote: { ref: '9.8.2.2.(3)', pg: 32, x: '(3) … the clear height over stairs serving a single dwelling unit … shall not be less than <mark>1 950 mm</mark>.' } }, write('<b>1 950 mm</b>')], ans: '1950', ref: '9.8.2.2.(3)' },
        { n: v + '8', topic: 'Openings in floors', q: `Specify the header if it is ${o.header} long.`, chk: [{ l: 'header', t: 'mem', v: { size: o.joist, plies: 2 } }], steps: [{ h: 'Header rule', dia: { type: 'opening', headerTxt: `${o.header} = ${o.headerM.toFixed(2)} m → 2 ply`, trimTxt: '' }, calc: [`${o.header} = ${o.headerM.toFixed(2)} m > 1.2 m → <b>doubled</b>`, `${o.headerM.toFixed(2)} m ≤ 3.2 m → not engineered`], quote: { ref: '9.23.9.5.', pg: 166, x: '(1) … doubled when they exceed 1.2 m … (2) … exceeding 3.2 m … determined by calculations.' } }, write(`<b>2 ply ${o.joist} SPF#2</b> (same depth as the joists)`)], ans: `2 ply ${o.joist} SPF#2`, ref: '9.23.9.5.' },
        { n: v + '9', topic: 'Openings in floors', q: `Specify the trimmer if the header is ${o.header} long.`, chk: [{ l: 'trimmer', t: 'mem', v: o.headerM > 2 ? { na: true } : { size: o.joist, plies: 2 } }], steps: [{ h: 'Trimmer rule', dia: { type: 'opening', headerTxt: `header ${o.header} = ${o.headerM.toFixed(2)} m`, trimTxt: o.headerM > 2 ? 'header > 2 m → engineered trimmers' : 'header > 0.8 m → 2 ply trimmers' }, calc: o.headerM > 2 ? [`header ${o.headerM.toFixed(2)} m > 2 m → <b>engineered</b> (9.23.9.6.(2))`] : [`header ${o.headerM.toFixed(2)} m > 0.8 m → <b>doubled</b>`, 'not over 2 m → not engineered'] }, write(o.headerM > 2 ? '<b>Engineered</b>' : `<b>2 ply ${o.joist} SPF#2</b>`)], ans: o.headerM > 2 ? 'Engineered' : `2 ply ${o.joist} SPF#2`, ref: '9.23.9.6.' }
      ]
    };
  };

  /* quiz versions reuse A1, A2 … so give each question a unique key and keep the printed number as its label */
  const tagQz = (pre, g) => { g.qs.forEach(q => { q.label = q.n; q.n = pre + q.n; }); return g; };
  ASG.sets.push({
    id: 'qz', code: 'QZ', title: 'Quizzes (F25)', sub: 'Floor beam, floors & walls, and stair quizzes: both versions each', order: 5,
    src: 'Floor Beam Quiz, Floor and Wall Quiz, Stair Quiz 1 (F25, versions A and B)',
    groups: [
      tagQz('B', beamQuiz('A', 36, 12, { gl: [130, 342] })),
      tagQz('B', beamQuiz('B', 26, 13, { gl: [130, 304] })),
      tagQz('F', fwQuiz('A', 13, 9, 10, 8, 8, 0.75)),
      tagQz('F', fwQuiz('B', 12, 5, 9, 3, 9, 0.625)),
      tagQz('S', stairQuiz('A', { wall: 9, joist: '2x12', ff: '1/2"', nosing: 1, nosingTxt: '1"', header: '10\'-3"', headerM: 123 * 0.0254, keyRiser: '192.1 mm' })),
      tagQz('S', stairQuiz('B', { wall: 10, joist: '2x8', ff: '3/4"', nosing: 0.75, nosingTxt: '3/4"', header: '4\'-10"', headerM: 58 * 0.0254, keyRiser: '192.8 mm', riserTol: 0.15, keyNote: 'The key says 192.8 mm. The exact value is 3 276.6 ÷ 17 = <b>192.7 mm</b>; the key rounded the inches (7.59") before converting. Either should get the mark.' }))
    ]
  });
})();
