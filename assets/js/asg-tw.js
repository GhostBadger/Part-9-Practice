/* ===== Tall wall studs (Tables 9.23.10.1-A / -B) – this was on the real test =====
   The teacher's F25 "Tall Wall Example" broken into one question per decision,
   plus a generator that makes new versions of the same question. */
(function () {
  const E = window.ENG, D = window.DATA, K = ASG.K;
  const read = (t) => ({ h: 'Read the question', t });
  const write = (t) => ({ h: 'Write the answer', t });

  ASG.rules.tall = {
    t: 'Tall wall checklist (8 steps)',
    b: `<ol class="cl">
      <li><b>Wall height</b> = lower wall + floor joist + subfloor + upper wall. Use the 1 1/8" wall heights (8' = 97.125").</li>
      <li><b>Stud length</b> = wall height − 4.5" (3 plates). Convert to metres.</li>
      <li>Try <b>Table 9.23.10.1</b> (p. 168) first. Nothing there goes past 3.6 m, so a tall wall always moves to <b>Table 9.23.10.1-A</b> (brick veneer, p. 312) or <b>-B</b> (siding / stucco, p. 313).</li>
      <li><b>Snow</b>: S = 0.55 × S<sub>s</sub> + S<sub>r</sub> from SB-1. Round up to 1.0 / 1.5 / 2.0 / 2.5 / 3.0.</li>
      <li><b>Stud length row</b>: round up to 3.8 / 4.2 / 4.6 / 5.0 / 5.3 / 5.6. Over 5.6 m → N/A.</li>
      <li><b>Wind</b>: SB-1 hourly wind pressure <b>1/50</b> (right-hand column). Round up to 0.40 / 0.45 / 0.50 / 0.60.</li>
      <li><b>Supported roof length</b> = half the truss span. Round up to 3.0 or 6.0.</li>
      <li><b>Read the letter</b>: A = 2x6 @ 16" · B = 2x6 @ 12" · C = 2-ply 2x6 @ 16" · D = 2-ply 2x6 @ 12".</li></ol>`
  };
  ASG.rules.tallRead = {
    t: 'Reading Tables 9.23.10.1-A and -B',
    b: `<p>The teacher colour-codes the four inputs. Match them to the headers:</p>
        <p><span class="sw sw-s">Specified roof snow load</span> picks the <b>block of rows</b> (left side).<br>
        <span class="sw sw-l">Stud length</span> picks the <b>row</b> inside that block.<br>
        <span class="sw sw-w">Hourly wind pressure (1/50)</span> picks the <b>pair of columns</b> (top header).<br>
        <span class="sw sw-r">Supported roof length</span> picks <b>3.0 or 6.0</b> inside that pair.</p>
        <p>Where the row and column cross is a letter. The legend under the table turns it into a stud:</p>
        <div class="tscroll"><table class="ct"><tr><th>Letter</th><th>Code legend</th><th>Write it as</th></tr>
        <tr><td>A</td><td>38 × 140 mm at 400 mm on centre</td><td>1 ply 2x6 SPF#2 @ 16" OC</td></tr>
        <tr><td>B</td><td>38 × 140 mm at 300 mm on centre</td><td>1 ply 2x6 SPF#2 @ 12" OC</td></tr>
        <tr><td>C</td><td>two 38 × 140 mm studs at 400 mm on centre</td><td>2 ply 2x6 SPF#2 @ 16" OC</td></tr>
        <tr><td>D</td><td>two 38 × 140 mm studs at 300 mm on centre</td><td>2 ply 2x6 SPF#2 @ 12" OC</td></tr></table></div>
        <p class="tcap">A blank cell (–) means nothing in Part 9 works: answer N/A (engineered).</p>`
  };

  const TW_GIVEN = ['8\' ceilings on first and second floors', '2x10 floor joists on second floor with 5/8" subfloor', 'in London, Ontario', 'trusses span 36\' (from the sketch)', 'Required: specify the required tall wall studs for both brick veneer and stucco cladding.'];

  ASG.sets.unshift({
    id: 'tw', code: 'TW', title: 'Tall wall studs', order: 0, sub: 'The teacher\'s tall wall example, one decision at a time + a drill', badge: 'On the real test',
    src: 'F25 Tall Wall Example · A3 Q11–23 · Test 1 review Q3',
    groups: [
      {
        title: 'The teacher\'s example: London, 36\' wide (TW1–9)',
        given: TW_GIVEN, img: 'tw-sketch',
        intro: 'This is the exact worked example from the course, split into the 9 small answers you need. Do them in order. The checklist at the end is what to memorise.',
        qs: [
          {
            n: 1, topic: 'Tall walls', test: true, q: 'What is the total height of the tall wall (inches)?',
            chk: [{ l: 'inches', t: 'num', v: 204.125, tol: 0.02 }],
            steps: [
              read('A <b>tall wall</b> runs from the first floor all the way up to the second floor ceiling with no floor in between (an open foyer or stairwell). Look at the sketch: the right-hand wall goes straight past the second floor.'),
              { h: 'List what the wall passes', t: 'Bottom to top: the <b>first storey wall</b>, then the <b>second floor</b> (joist + subfloor), then the <b>second storey wall</b>.', img: 'tw-sketch' },
              { h: 'Wall heights (8\' ceilings)', t: 'Both floors have 8\' ceilings → each wall is <b>97.125"</b> before drywall.', rule: 'wallH' },
              { h: 'Floor depth', calc: ['2x10 joist = <b>9.25"</b> (actual depth)', '5/8" subfloor = <b>0.625"</b>'] },
              { h: 'Add it up', calc: ['97.125 (1st storey wall)', '+ 9.25 (2x10 joist)', '+ 0.625 (subfloor)', '+ 97.125 (2nd storey wall)', '= <b>204.125"</b>'], img: 'tw-step1' },
              write('<b>204.125"</b>')
            ],
            ans: '204.125"', ref: 'Tall Wall Example, Step 1',
            key: 'The teacher\'s sheet labels this line "2x8 floor joist = 9.25 inches". 9.25" is a <b>2x10</b> (the given). A 2x8 is 7.25". Use the actual depth of whatever joist the question gives.'
          },
          {
            n: 2, topic: 'Tall walls', test: true, q: 'What is the stud length (inches, mm and m)?',
            chk: [{ l: 'inches', t: 'num', v: 199.625, tol: 0.02 }, { l: 'mm', t: 'num', v: 5070, tol: 1.5 }, { l: 'm', t: 'num', v: 5.07, tol: 0.006 }],
            steps: [
              read('The tables check the <b>stud</b>, not the wall. Post-it at Table 9.23.10.1: "Maximum Unsupported Height = stud length, not wall height".'),
              { h: 'Take off the 3 plates', t: 'One bottom plate + a double top plate = 3 × 1½" = <b>4.5"</b>.', calc: ['204.125 − 4.5 = <b>199.625"</b>'] },
              { h: 'Convert', calc: ['199.625 × 25.4 = 5 070.5 → <b>5 070 mm</b>', '= <b>5.07 m</b>'] },
              write('<b>199.625" = 5 070 mm = 5.07 m</b>')
            ],
            ans: '199.625" / 5070 mm / 5.07 m', ref: 'Tall Wall Example, Step 1'
          },
          {
            n: 3, topic: 'Tall walls', test: true, q: 'Can you pick this stud from the standard stud table, Table 9.23.10.1? If not, where do you go?',
            chk: [{ t: 'pick', v: 'No: Tables 9.23.10.1-A & B', opts: ['Yes: Table 9.23.10.1', 'No: Tables 9.23.10.1-A & B', 'No: it must be engineered'] }],
            steps: [
              read('The post-it rule: "when looking for a stud, <b>always begin with this table</b>" and "if a stud cannot be found in this table, go to Tables 9.23.10.1-A or B".'),
              { h: 'Check Table 9.23.10.1 (page 168)', t: 'The tallest stud in the exterior wall part of the table is 3.6 m (2x6 @ 16" with roof + 2 floors). Our stud is <b>5.07 m</b>. Nothing works.', tbl: K.stud('roof', 5.07), pg: 168, idx: [['Studs, wood', 'size, 9.23.10.1']] },
              { h: 'So go to the tall wall tables', t: '<b>Table 9.23.10.1-A</b> = studs with <b>brick veneer</b> (page 312). <b>Table 9.23.10.1-B</b> = studs with <b>siding</b> (page 313). Stucco is a light cladding, so it uses <b>B</b>.' },
              { h: 'What the tall wall tables need', t: 'Four inputs: <b>specified snow load</b>, <b>stud length</b>, <b>hourly wind pressure</b>, <b>supported roof length</b>. The next four questions find each one.', img: 'tw-heads' },
              write('<b>No</b>. Nothing in Table 9.23.10.1 is tall enough → use <b>Tables 9.23.10.1-A & B</b>.')
            ],
            ans: 'No → Tables 9.23.10.1-A & B', ref: 'Post-it at Table 9.23.10.1'
          },
          {
            n: 4, topic: 'Tall walls', test: true, q: 'What is the specified snow load (kPa), and which snow load will you use in Tables 9.23.10.1-A & B?',
            chk: [{ l: 'S (kPa)', t: 'num', v: 1.445, tol: 0.006 }, { l: 'table value', t: 'num', v: 1.5, tol: 0.01 }],
            steps: [
              { h: 'The formula (9.4.2.2., page 12)', rule: 'snow', idx: [['Snow loads', 'specified, 9.4.2.2.']], pg: 12, t: 'C<sub>b</sub> = 0.55 in this course (always).' },
              { h: 'Look up London in SB-1', t: 'SB-1 is in <b>Volume 2</b> (Index: Climatic data, SB-1). Table 2, find <b>London</b>: S<sub>s</sub> = <b>1.9</b>, S<sub>r</sub> = <b>0.4</b>.', tbl: K.sb1('London'), img: 'tw-snow' },
              { h: 'Do the math', calc: ['S = 0.55 × 1.9 + 0.4', '= 1.045 + 0.4', '= <b>1.445 kPa</b>'] },
              { h: 'Round up to the table', t: 'The table has 1.0, 1.5, 2.0, 2.5, 3.0. 1.445 → <b>1.5</b>.' },
              write('<b>S = 1.445 kPa</b> → use <b>1.5 kPa</b>')
            ],
            ans: '1.445 kPa → 1.5 kPa', ref: '9.4.2.2. + SB-1'
          },
          {
            n: 5, topic: 'Tall walls', test: true, q: 'Which stud length will you use in Tables 9.23.10.1-A & B?',
            chk: [{ l: 'm', t: 'num', v: 5.3, tol: 0.01 }],
            steps: [
              { h: 'The rows', t: 'Inside each snow block, the stud lengths are <b>3.8, 4.2, 4.6, 5.0, 5.3, 5.6 m</b>.' },
              { h: 'Round up', t: 'Our stud is <b>5.07 m</b>. 5.0 is too short, so use the next one up: <b>5.3</b>.' },
              write('<b>5.3 m</b>')
            ],
            ans: '5.3 m', ref: 'Tables 9.23.10.1-A & B rows',
            trap: 'Never round down to 5.0. A 5.07 m stud is longer than a 5.0 m stud.'
          },
          {
            n: 6, topic: 'Tall walls', test: true, q: 'What is the hourly wind pressure, and which value will you use in Tables 9.23.10.1-A & B?',
            chk: [{ l: 'q 1/50 (kPa)', t: 'num', v: 0.47, tol: 0.006 }, { l: 'table value', t: 'num', v: 0.5, tol: 0.01 }],
            steps: [
              { h: 'Look up London in SB-1 again', t: 'The far right of SB-1 Table 2 has <b>Hourly Wind Pressures, kPa</b> with two columns: <b>1/10</b> and <b>1/50</b>. The tall wall tables use <b>1/50</b>. London: 1/10 = 0.37, <b>1/50 = 0.47</b>.', tbl: K.sb1('London'), img: 'tw-wind' },
              { h: 'Round up to the table', t: 'Wind columns are 0.40, 0.45, 0.50, 0.60. 0.47 → <b>0.50</b>.', rule: 'wind' },
              write('<b>0.47 kPa</b> → use <b>0.50 kPa</b>')
            ],
            ans: '0.47 kPa → 0.50 kPa', ref: 'SB-1, q 1/50',
            trap: 'The 1/10 column (0.37) is the wrong one. The table header says "Hourly Wind Pressure (1/50)".'
          },
          {
            n: 7, topic: 'Tall walls', test: true, q: 'What is the supported roof length, and which value will you use in Tables 9.23.10.1-A & B?',
            chk: [{ l: 'roof length (m)', t: 'num', v: 5.5, tol: 0.03 }, { l: 'table value', t: 'num', v: 6, tol: 0.01 }],
            steps: [
              read('The trusses span <b>36\'</b> from one exterior wall to the other. Each wall holds up <b>half</b> of each truss.'),
              { h: 'Do the math', calc: ['36\' × 0.3048 = <b>11 m</b>', '11 ÷ 2 = <b>5.5 m</b>'], img: 'tw-roof' },
              { h: 'Round up to the table', t: 'Only two choices: <b>3.0</b> or <b>6.0</b>. 5.5 → <b>6.0</b>.' },
              write('<b>5.5 m</b> → use <b>6.0 m</b>')
            ],
            ans: '5.5 m → 6.0 m', ref: 'Tall Wall Example, Step 2'
          },
          {
            n: 8, topic: 'Tall walls', test: true, q: 'Specify the tall wall stud for brick veneer.',
            chk: [{ l: 'letter', t: 'pick', v: 'D', opts: ['A', 'B', 'C', 'D', 'N/A'] }, { l: 'stud', t: 'mem', v: { size: '2x6', plies: 2, spacing: 12 } }],
            steps: [
              read('Brick veneer → <b>Table 9.23.10.1-A</b>, page 312 ("Studs With Brick Veneer").'),
              { h: 'Your four inputs', t: '<span class="sw sw-s">Snow 1.5 kPa</span> <span class="sw sw-l">Stud length 5.3 m</span> <span class="sw sw-w">Wind 0.50 kPa</span> <span class="sw sw-r">Roof length 6.0 m</span>', rule: 'tallRead' },
              { h: 'Find the cell', t: 'Go to the <b>1.5</b> block on the left → row <b>5.3</b>. Along the top find wind <b>0.50</b> → under it, roof length <b>6.0</b>. They cross at <b>D</b>.', tbl: K.tall('brick', 1.5, 5.07, 0.47, 5.5), pg: 312 },
              { h: 'The teacher\'s marked-up table', img: 'tw-tableA' },
              { h: 'Turn the letter into a stud', t: 'Legend: <b>D = two 38 × 140 mm studs at 300 mm on centre</b> = two 2x6 at 12".' },
              write('<b>2 ply 2x6 SPF#2 @ 12" OC</b> (D)')
            ],
            ans: 'D = 2 ply 2x6 SPF#2 @ 12" OC', ref: 'Table 9.23.10.1-A'
          },
          {
            n: 9, topic: 'Tall walls', test: true, q: 'Specify the tall wall stud for stucco cladding.',
            chk: [{ l: 'letter', t: 'pick', v: 'B', opts: ['A', 'B', 'C', 'D', 'N/A'] }, { l: 'stud', t: 'mem', v: { size: '2x6', plies: 1, spacing: 12 } }],
            steps: [
              read('Stucco is not brick → <b>Table 9.23.10.1-B</b>, page 313 ("Studs With Siding"). Same four inputs.'),
              { h: 'Find the cell', t: 'Block <b>1.5</b> → row <b>5.3</b> → wind <b>0.50</b> → roof <b>6.0</b> → <b>B</b>.', tbl: K.tall('siding', 1.5, 5.07, 0.47, 5.5), pg: 313 },
              { h: 'Turn the letter into a stud', t: 'Legend: <b>B = 38 × 140 mm at 300 mm on centre</b> = one 2x6 at 12".', img: 'tw-step4' },
              write('<b>1 ply 2x6 SPF#2 @ 12" OC</b> (B)')
            ],
            ans: 'B = 1 ply 2x6 SPF#2 @ 12" OC', ref: 'Table 9.23.10.1-B',
            real: 'Brick is heavy and stiff, so the wall behind it has to be much stronger (D) than behind stucco or siding (B).'
          }
        ]
      },
      {
        title: 'Tall wall drill (new numbers every time)', gen: 'tall',
        intro: 'A new building each time: different town, wall heights, joists, subfloor, width and cladding. Same 8 steps. Do at least five in a row without a miss.'
      }
    ]
  });

  /* ---------- generator: one tall wall question with every sub-answer ---------- */
  const TOWNS = () => D.SB1.filter(r => { const s = E.snowCalc(r[1], r[2]); return s.col && r[4] <= 0.6; });
  const pick = a => a[Math.floor(Math.random() * a.length)];
  ASG.gen = ASG.gen || {};
  ASG.gen.tall = function () {
    let sc, r, tries = 0;
    const allowNA = Math.random() < 0.12;
    do {
      const town = pick(TOWNS());
      const w1 = pick([8, 8, 9, 9, 10]), w2 = pick([8, 8, 9]);
      const joist = pick(['2x10', '2x10', '2x12', '2x12', '2x8']);
      const sub = pick([0.625, 0.625, 0.75]);
      const width = pick([28, 30, 32, 34, 36, 38, 40]);
      const clad = pick(['brick veneer', 'brick veneer', 'siding', 'stucco']);
      const H = E.WALLH[w1] + E.DEPTH[joist] + sub + E.WALLH[w2];
      const studIn = H - 4.5, studM = studIn * 0.0254;
      const snow = E.snowCalc(town[1], town[2]);
      const roofM = width / 2 * 0.3048;
      r = E.tallWall(clad === 'brick veneer' ? 'brick' : 'siding', snow.col, studM, town[4], roofM);
      sc = { town, w1, w2, joist, sub, width, clad, H, studIn, studM, snow, roofM, r };
      tries++;
    } while (tries < 60 && (allowNA ? !r.na : r.na));
    return tallQuestion(sc);
  };

  function tallQuestion(sc) {
    const { town, w1, w2, joist, sub, width, clad, H, studIn, studM, snow, roofM, r } = sc;
    const subTxt = sub === 0.625 ? '5/8"' : '3/4"';
    const brick = clad === 'brick veneer';
    const tblName = brick ? 'Table 9.23.10.1-A (brick veneer, p. 312)' : 'Table 9.23.10.1-B (siding, p. 313)';
    const lr = E.studLenRow(studM), wc = E.windCol(town[4]), rl = E.roofLenRow(roofM);
    const spec = r.na ? null : r.spec;
    const ansTxt = r.na ? 'N/A (engineered)' : `${r.letter} = ${spec.txt}`;
    const fx = (x, d = 3) => (Math.round(x * 10 ** d) / 10 ** d).toString();
    const chk = [
      { l: 'wall height (in)', t: 'num', v: H, tol: 0.02 },
      { l: 'stud length (m)', t: 'num', v: Math.round(studM * 100) / 100, tol: 0.011 },
      { l: 'snow load column (kPa)', t: 'num', v: snow.col, tol: 0.01 },
      lr ? { l: 'stud length row (m)', t: 'num', v: lr, tol: 0.01 } : { l: 'stud length row', t: 'pick', v: 'over 5.6 m (N/A)', opts: ['5.3', '5.6', 'over 5.6 m (N/A)'] },
      { l: 'wind column (kPa)', t: 'num', v: wc, tol: 0.001 },
      { l: 'roof length column (m)', t: 'num', v: rl, tol: 0.01 },
      { l: 'stud', t: 'mem', v: r.na ? { na: true } : { size: '2x6', plies: spec.plies, spacing: spec.spacing } }
    ];
    const steps = [
      read(`A ${w1}' first floor wall, the second floor (${joist} + ${subTxt} subfloor), then a ${w2}' second floor wall, all in one tall wall. ${brick ? 'Brick veneer → Table A.' : (clad === 'stucco' ? 'Stucco is not brick → Table B (siding).' : 'Siding → Table B.')}`),
      { h: 'Wall height', rule: 'wallH', calc: [`${w1}' wall = ${E.WALLH[w1]}"`, `+ ${joist} = ${E.DEPTH[joist]}"`, `+ subfloor ${subTxt} = ${sub}"`, `+ ${w2}' wall = ${E.WALLH[w2]}"`, `= <b>${fx(H)}"</b>`],
        dia: { type: 'stack', parts: [{ k: 'wall', h: E.WALLH[w1], label: `1st floor wall (${w1}')`, v: `${E.WALLH[w1]}"` }, { k: 'joist', h: E.DEPTH[joist], label: `${joist} joist`, v: `${E.DEPTH[joist]}"` }, { k: 'sub', h: sub, label: `${subTxt} subfloor`, v: `${sub}"` }, { k: 'wall', h: E.WALLH[w2], label: `2nd floor wall (${w2}')`, v: `${E.WALLH[w2]}"` }], total: { label: 'tall wall', v: `${fx(H)}"` } } },
      { h: 'Stud length', calc: [`${fx(H)} − 4.5 = <b>${fx(studIn)}"</b>`, `${fx(studIn)} × 0.0254 = <b>${(Math.round(studM * 100) / 100).toFixed(2)} m</b>`] },
      { h: 'Standard stud table first', t: `Table 9.23.10.1 tops out at 3.6 m. ${(Math.round(studM * 100) / 100).toFixed(2)} m is too tall → <b>${tblName}</b>.` },
      { h: 'Snow load', dia: { type: 'ladder', label: 'Specified snow load S (kPa)', x: Math.max(snow.raw, 0.6), xLabel: fx(0.55 * town[1] + town[2]), steps: [1, 1.5, 2, 2.5, 3], pick: snow.col, dp: 1, arcTxt: snow.min ? 'minimum is 1.0' : undefined }, tbl: K.sb1(town[0]), calc: [`${town[0]}: S<sub>s</sub> = ${town[1]}, S<sub>r</sub> = ${town[2]}`, `S = 0.55 × ${town[1]} + ${town[2]} = <b>${fx(0.55 * town[1] + town[2])} kPa</b>${snow.min ? ' → below 1.0, use 1.0' : ''}`, `table block → <b>${snow.col.toFixed(1)}</b>`] },
      { h: 'Stud length row', dia: { type: 'ladder', label: 'Stud length (m)', x: Math.round(studM * 100) / 100, xLabel: (Math.round(studM * 100) / 100).toFixed(2), steps: [3.8, 4.2, 4.6, 5.0, 5.3, 5.6], pick: lr, dp: 1 }, t: lr ? `Rows 3.8 / 4.2 / 4.6 / 5.0 / 5.3 / 5.6. ${(Math.round(studM * 100) / 100).toFixed(2)} m → <b>${lr.toFixed(1)}</b>.` : `${(Math.round(studM * 100) / 100).toFixed(2)} m is longer than the last row (5.6 m). The table can't be used → <b>N/A</b>.` },
      { h: 'Wind', t: `SB-1 q 1/50 for ${town[0]} = <b>${town[4].toFixed(2)}</b> → column <b>${wc.toFixed(2)}</b>.`, dia: { type: 'ladder', label: 'Hourly wind pressure, 1/50 (kPa)', x: town[4], xLabel: town[4].toFixed(2), steps: [0.4, 0.45, 0.5, 0.6], pick: wc, dp: 2 } },
      { h: 'Supported roof length', calc: [`${width}' ÷ 2 = ${width / 2}'`, `${width / 2} × 0.3048 = <b>${roofM.toFixed(2)} m</b> → column <b>${rl.toFixed(1)}</b>`], dia: { type: 'tallroof', spanTxt: `${width}'`, halfTxt: `${width / 2}' = ${roofM.toFixed(2)} m`, pickTxt: `use the ${rl.toFixed(1)} column` } },
      r.na
        ? { h: 'Read the table', t: lr ? 'The cell is blank (–): nothing in Part 9 works → <b>N/A (engineered)</b>.' : 'No row for this stud length → <b>N/A (engineered)</b>.', tbl: lr ? { id: brick ? 'TTallA' : 'TTallB', S: snow.col, row: r.rowI, col: r.colI } : null }
        : { h: 'Read the table', t: `Block ${snow.col.toFixed(1)} → row ${lr.toFixed(1)} → wind ${wc.toFixed(2)} → roof ${rl.toFixed(1)} → <b>${r.letter}</b>.`, tbl: { id: brick ? 'TTallA' : 'TTallB', S: snow.col, row: r.rowI, col: r.colI }, rule: 'tallRead' },
      write(`<b>${ansTxt}</b>`)
    ];
    return {
      n: '★', topic: 'Tall walls', test: true, generated: true,
      q: `Specify the tall wall studs. ${w1}' ceilings on the first floor, ${w2}' on the second, ${joist} SPF#2 floor joists on the second floor with ${subTxt} subfloor, trusses spanning ${width}' (no overhang), <b>${clad}</b>, in <b>${town[0]}</b>.`,
      chk, steps, ans: ansTxt, ref: brick ? 'Table 9.23.10.1-A' : 'Table 9.23.10.1-B'
    };
  }
  ASG.gen.tallQuestion = tallQuestion;
})();
