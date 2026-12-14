/* ===== Assignment 3 (F25) Stairs, Wall and Roof Framing – step-by-step walkthroughs ===== */
(function () {
  const K = ASG.K;
  const read = (t) => ({ h: 'Read the question', t });
  const write = (t) => ({ h: 'Write the answer', t });
  const PICK_SLOPE = ['0/12', '5/12', '5/17', '12/12'];
  const PICK_SUP = ['nothing (top member)', 'Wall', 'Valley Rafter', 'Hip Rafter'];

  ASG.sets.push({
    id: 'a3', code: 'A3', title: 'Assignment 3', order: 4, sub: 'Brick ties · lintels · tall walls · roofs · snow · landings',
    src: 'A3 - Stairs, Wall and Roof Framing - F25 - Answers',
    groups: [
      /* ------------------------------------------------------------------ */
      {
        title: 'Brick ties (Q1–2)', qs: [
          {
            n: 1, topic: 'Masonry veneer', q: 'What is the maximum horizontal spacing of brick ties for brick veneer, and the corresponding vertical spacing? (mm)',
            chk: [{ l: 'horizontal (mm)', t: 'num', v: 800, tol: 0.5 }, { l: 'vertical (mm)', t: 'num', v: 400, tol: 0.5 }],
            steps: [
              read('Brick ties are the metal straps that hold brick veneer to the wood wall. The spacing is a <b>pair</b>: closer vertically lets you go wider horizontally.'),
              { h: 'Find it in the code book', idx: [['Masonry', 'ties, 9.20.9.5.'], ['Veneer', 'masonry, … 9.20.9.5.']], pg: 137, t: '9.20.9.5. (g) says the ties are "spaced in accordance with <b>Table 9.20.9.5.</b>"' },
              { h: 'Read the table', quote: { ref: 'Table 9.20.9.5. Veneer Tie Spacing', pg: 137, x: 'Maximum Vertical Spacing, mm | Maximum Horizontal Spacing, mm<br><mark>400 | 800</mark><br>500 | 600<br>600 | 400' } },
              { h: 'Pick the row', t: 'Biggest horizontal = <b>800</b>. On that row, vertical = <b>400</b>.' },
              write('<b>800 mm horizontal, 400 mm vertical</b>, Ref. <b>Table 9.20.9.5</b>')
            ],
            ans: '800 / 400', ref: 'Table 9.20.9.5'
          },
          {
            n: 2, topic: 'Masonry veneer', q: 'What is the maximum vertical spacing of brick ties for brick veneer, and the corresponding horizontal spacing? (mm)',
            chk: [{ l: 'vertical (mm)', t: 'num', v: 600, tol: 0.5 }, { l: 'horizontal (mm)', t: 'num', v: 400, tol: 0.5 }],
            steps: [
              { h: 'Same table, other end', quote: { ref: 'Table 9.20.9.5.', pg: 137, x: '400 | 800<br>500 | 600<br><mark>600 | 400</mark>' }, t: 'Biggest vertical = <b>600</b>. On that row, horizontal = <b>400</b>.' },
              write('<b>600 mm vertical, 400 mm horizontal</b>, Ref. <b>Table 9.20.9.5</b>')
            ],
            ans: '600 / 400', ref: 'Table 9.20.9.5'
          }
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        title: 'Lintel lengths (Q3–8)', intro: 'Two numbers for every lintel: the <b>clear span</b> (what you look up in the table) and the <b>total length</b> (what you cut).', qs: [
          {
            n: 3, topic: 'Lintels', q: 'If the plan calls for a 3\'-0" x 6\'-8" door, what should you assume for the clear span of the lintel? (inches / mm)',
            chk: [{ l: 'inches', t: 'num', v: 38, tol: 0.05 }, { l: 'mm', t: 'num', v: 965, tol: 1.5 }],
            steps: [
              read('A 3\'-0" × 6\'-8" door: width first, height second. The lintel spans the <b>width</b>.'),
              { h: 'The rule', rule: 'rso', img: 'lintel-dia' },
              { h: 'Do the math', calc: ['3\'-0" = 36"', 'RSO = 36 + 2 = <b>38"</b>', '38 × 25.4 = 965.2 → <b>965 mm</b>'] },
              write('<b>38" / 965 mm</b> (door width + 2" for the RSO)')
            ],
            ans: '38" / 965 mm', ref: 'add 2" to door width for RSO'
          },
          {
            n: 4, topic: 'Lintels', q: 'If the plan calls for a 3\'-0" x 6\'-8" door, what would you assume for the total length of the lintel? (inches / mm)',
            chk: [{ l: 'inches', t: 'num', v: 41, tol: 0.05 }, { l: 'mm', t: 'num', v: 1041, tol: 1.5 }],
            steps: [
              read('The lintel also sits on a <b>trimmer stud</b> at each end. How many? It depends on the length.'),
              { h: 'How many trimmers', quote: { ref: '9.23.10.6.(2)', pg: 170, x: '(2) … where the lintel spanning the opening is <mark>not more than 3 m long</mark>, studs shall be <mark>doubled on each side</mark> of the opening so that (a) the inner studs on each side extend from the bottom of the supported lintel to the top of the bottom wall plate …' }, t: 'Doubled = one full-height <b>king stud</b> + one <b>trimmer</b> under the lintel. 965 mm ≤ 3 m → <b>1 trimmer each end</b>.' },
              { h: 'Do the math', calc: ['38" + 1½" + 1½" = <b>41"</b>', '41 × 25.4 = 1 041.4 → <b>1 041 mm</b>'] },
              write('<b>41" / 1 041 mm</b> (add 2 trimmer studs)')
            ],
            ans: '41" / 1041 mm', ref: 'add 2 trimmer studs (9.23.10.6.(2))'
          },
          {
            n: 5, topic: 'Lintels', q: 'If the plan calls for a 12\'-0" x 6\'-0" window (window size, not RSO), what should you assume for the clear span of the lintel? (inches / mm)',
            chk: [{ l: 'inches', t: 'num', v: 146, tol: 0.05 }, { l: 'mm', t: 'num', v: 3708, tol: 1.5 }],
            steps: [
              { h: 'Do the math', rule: 'rso', calc: ['12\'-0" = 144"', 'RSO = 144 + 2 = <b>146"</b>', '146 × 25.4 = 3 708.4 → <b>3 708 mm</b>'] },
              write('<b>146" / 3 708 mm</b>')
            ],
            ans: '146" / 3708 mm', ref: 'add 2" to window width for RSO'
          },
          {
            n: 6, topic: 'Lintels', q: 'If the plan calls for a 12\'-0" x 6\'-0" window (window size, not RSO), what should you assume for the total length of the lintel? (inches / mm)',
            chk: [{ l: 'inches', t: 'num', v: 152, tol: 0.05 }, { l: 'mm', t: 'num', v: 3861, tol: 1.5 }],
            steps: [
              read('This lintel is <b>3.7 m</b>, over 3 m. Longer lintels need more under each end.'),
              { h: 'How many trimmers', quote: { ref: '9.23.10.6.(1)', pg: 170, x: '(1) Where the lintel spanning the opening is <mark>more than 3 m long</mark>, studs shall be <mark>tripled on each side</mark> of the opening so that (a) <mark>the two inner studs on each side</mark> extend from the bottom of the supported lintel to the top of the bottom wall plate …' }, t: 'Tripled = 1 king stud + <b>2 trimmers</b> each end. That matches the 76 mm bearing in the lintel table note (2 × 38).' },
              { h: 'Do the math', calc: ['146" + 2 × 1½" + 2 × 1½" = 146 + 6 = <b>152"</b>', '152 × 25.4 = 3 860.8 → <b>3 861 mm</b>'] },
              write('<b>152" / 3 861 mm</b> (add 4 trimmer studs)')
            ],
            ans: '152" / 3861 mm', ref: 'add 4 trimmer studs',
            key: 'The key cites "Footnotes Table A-15". That is the <b>2012 code</b> number for the lintel table. In the 2024 code it is <b>Table 9.23.12.3-C</b> (page 322), Note (4). The stud rule itself is 9.23.10.6.(1).'
          },
          {
            n: 7, topic: 'Lintels', q: 'What is the minimum end bearing for 3.5 m wood lintel (mm)',
            chk: [{ l: 'mm', t: 'num', v: 76, tol: 0.5 }],
            steps: [
              { h: 'Read the note', quote: { ref: 'Table 9.23.12.3-C, Note (4)', pg: 322, x: '(4) … minimum bearing length of 38 mm for lintel spans up to 3 m, or <mark>minimum bearing length of 76 mm for lintel spans greater than 3 m</mark>.' } },
              write('<b>76 mm</b>, Ref. <b>Table 9.23.12.3-C</b>')
            ],
            ans: '76 mm', ref: 'Table 9.23.12.3-C'
          },
          {
            n: 8, topic: 'Lintels', q: 'What is the minimum end bearing for 1.2 m wood lintel (mm)',
            chk: [{ l: 'mm', t: 'num', v: 38, tol: 0.5 }],
            steps: [
              { h: 'Read the note', quote: { ref: 'Table 9.23.12.3-C, Note (4)', pg: 322, x: '(4) … <mark>minimum bearing length of 38 mm for lintel spans up to 3 m</mark> …' } },
              write('<b>38 mm</b>, Ref. <b>Table 9.23.12.3-C</b>')
            ],
            ans: '38 mm', ref: 'Table 9.23.12.3-C'
          }
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        title: 'House in Kitchener with an open foyer (Q9–29)',
        given: ['2 storey house, full basement measuring 32\' x 40\'', 'centre bearing wall', 'gable roof trusses spanning 32\' (roof does not have an overhang)', 'attic not accessible by a stairway', '9\' walls first floor', '8\' walls second floor', '2x12 joists second floor / bridging only / 5/8" T&G plywood', 'entrance foyer open to ceiling on second floor', 'in Kitchener'],
        intro: 'The foyer wall is a <b>tall wall</b>, the same type of question that was on the real test. The tall wall tab walks the teacher\'s version in more detail.',
        qs: [
          {
            n: 9, topic: 'Wall heights', q: 'Before the drywall is installed, what is the height of the walls on the first floor? (inches / mm)',
            chk: [{ l: 'inches', t: 'num', v: 109.125, tol: 0.02 }, { l: 'mm', t: 'num', v: 2772, tol: 1.5 }],
            steps: [
              { h: 'Use the wall-height rule', rule: 'wallH', calc: ['9\' = 108" + 1 1/8" = <b>109.125"</b>', '109.125 × 25.4 = <b>2 772 mm</b>'] },
              write('<b>109.125" / 2 772 mm</b>')
            ],
            ans: '109.125" / 2772 mm', ref: 'Post-it at Table 9.23.10.1'
          },
          {
            n: 10, topic: 'Wall heights', q: 'Before the drywall is installed, what is the height of the walls on the second floor? (inches / mm)',
            chk: [{ l: 'inches', t: 'num', v: 97.125, tol: 0.02 }, { l: 'mm', t: 'num', v: 2467, tol: 1.5 }],
            steps: [
              { h: 'Use the wall-height rule', rule: 'wallH', calc: ['8\' = 96" + 1 1/8" = <b>97.125"</b>', '97.125 × 25.4 = <b>2 467 mm</b>'] },
              write('<b>97.125" / 2 467 mm</b>')
            ],
            ans: '97.125" / 2467 mm', ref: 'Post-it at Table 9.23.10.1'
          },
          {
            n: 11, topic: 'Tall walls', test: true, see: 'tw', q: 'Before the drywall is installed, what is the height of the walls in the foyer? (inches / mm)',
            chk: [{ l: 'inches', t: 'num', v: 218.125, tol: 0.02 }, { l: 'mm', t: 'num', v: 5540, tol: 1.5 }],
            steps: [
              read('The foyer is open to the second floor ceiling, so its wall is a <b>tall wall</b>: first floor wall + the second floor + second floor wall.'),
              { h: 'Stack the pieces', calc: ['first floor wall (9\') 109.125"', '+ 2x12 joist 11.25"', '+ 5/8" subfloor 0.625"', '+ second floor wall (8\') 97.125"', '= <b>218.125"</b>', '218.125 × 25.4 = 5 540.4 → <b>5 540 mm</b>'], img: 'tw-sketch' },
              write('<b>218.125" / 5 540 mm</b>')
            ],
            ans: '218.125" / 5540 mm', ref: '109.125 + 11.25 + 0.625 + 97.125'
          },
          {
            n: 12, topic: 'Tall walls', test: true, see: 'tw', q: 'What is the length of the studs in the foyer? (inches / mm)',
            chk: [{ l: 'inches', t: 'num', v: 213.625, tol: 0.02 }, { l: 'mm', t: 'num', v: 5426, tol: 1.5 }],
            steps: [
              { h: 'Take off 3 plates', calc: ['218.125 − 4.5 = <b>213.625"</b>', '213.625 × 25.4 = 5 426.1 → <b>5 426 mm</b> (5.43 m)'] },
              write('<b>213.625" / 5 426 mm</b>')
            ],
            ans: '213.625" / 5426 mm', ref: 'wall height − 4.5"'
          },
          {
            n: 13, topic: 'Snow & wind', test: true, see: 'tw', q: 'What is the Hourly Wind Pressure (1/50) to be used (kPa)',
            chk: [{ l: 'kPa', t: 'num', v: 0.37, tol: 0.005 }],
            steps: [
              { h: 'Find it', t: 'SB-1 (Volume 2), Table 2, <b>Kitchener</b>, the <b>1/50</b> hourly wind pressure column.', tbl: K.sb1('Kitchener') },
              write('<b>0.37 kPa</b> (in the tall wall tables this rounds up to the <b>0.40</b> column)')
            ],
            ans: '0.37 kPa', ref: 'SB-1',
            trap: 'Kitchener 1/10 = 0.29, 1/50 = <b>0.37</b>. Use 1/50.'
          },
          {
            n: 14, topic: 'Snow & wind', q: 'What is the Snow Load (Ss) to be used (kPa)',
            chk: [{ l: 'kPa', t: 'num', v: 2, tol: 0.005 }],
            steps: [
              { h: 'Find it', t: 'SB-1, Kitchener, column S<sub>s</sub>.', tbl: K.sb1('Kitchener') },
              write('<b>2.0 kPa</b>')
            ],
            ans: '2.0 kPa', ref: 'SB-1'
          },
          {
            n: 15, topic: 'Snow & wind', q: 'What is the Rain Load (Sr) to be used (kPa)',
            chk: [{ l: 'kPa', t: 'num', v: 0.4, tol: 0.005 }],
            steps: [
              { h: 'Find it', t: 'SB-1, Kitchener, column S<sub>r</sub>.', tbl: K.sb1('Kitchener') },
              write('<b>0.4 kPa</b>')
            ],
            ans: '0.4 kPa', ref: 'SB-1'
          },
          {
            n: 16, topic: 'Snow & wind', test: true, see: 'tw', q: 'What is the Specified Roof Snow Load according to 9.4.2.2? (kPa)',
            chk: [{ l: 'kPa', t: 'num', v: 1.5, tol: 0.005 }],
            steps: [
              { h: 'The formula', rule: 'snow', pg: 12 },
              { h: 'Do the math', calc: ['S = 0.55 × 2.0 + 0.4', '= 1.1 + 0.4 = <b>1.5 kPa</b>'] },
              write('<b>1.5 kPa</b>')
            ],
            ans: '1.5 kPa', ref: '9.4.2.2.(1)'
          },
          {
            n: 17, topic: 'Tall walls', test: true, see: 'tw', q: 'The trusses do not bear on the centre wall. Which supported roof span should you use in Tables 9.23.10.1-A&B? (m)',
            chk: [{ l: 'm', t: 'num', v: 6, tol: 0.01 }],
            steps: [
              read('The trusses span the full 32\' from outside wall to outside wall. Each outside wall carries <b>half</b>.'),
              { h: 'Do the math', calc: ['32\' ÷ 2 = 16\'', '16 × 0.3048 = <b>4.88 m</b>', 'columns are 3.0 or 6.0 → <b>6.0</b>'], img: 'tw-roof' },
              write('<b>6 m</b>')
            ],
            ans: '6 m', ref: 'Tables 9.23.10.1-A & B'
          },
          {
            n: 18, topic: 'Studs', q: 'If the house is bricked, size the exterior SPF studs for the first floor @ 24" OC.',
            chk: [{ l: 'stud', t: 'mem', v: { size: '2x6' } }],
            steps: [
              read('A normal (not tall) wall → start with <b>Table 9.23.10.1</b> (page 168). First floor exterior wall of a 2-storey house holds up the <b>roof + ceiling + 1 floor</b>.'),
              { h: 'Stud length', calc: ['109.125 − 4.5 = 104.625" = <b>2.66 m</b>'] },
              { h: 'Read the table', t: 'Exterior walls, "Roof with or without attic storage <b>plus one floor</b>": at 600 mm (24") the stud is <b>38 × 140</b>, good to 3.0 m. 2.66 ≤ 3.0 ✓.', tbl: K.stud('roof1', 2.66), pg: 168 },
              write('<b>38 × 140</b> (2x6) @ 24" OC')
            ],
            ans: '38 × 140', ref: 'Table 9.23.10.1',
            trap: 'Brick or siding doesn\'t matter in the standard stud table (post-it: "can be used for any exterior cladding type"). It only matters for tall walls.'
          },
          {
            n: 19, topic: 'Studs', q: 'If the house is bricked, size the exterior SPF studs for the second floor @ 24" OC.',
            chk: [{ l: 'stud', t: 'mem', v: { size: '2x4' } }],
            steps: [
              read('Second floor exterior wall holds up the <b>roof + ceiling only</b>.'),
              { h: 'Stud length', calc: ['97.125 − 4.5 = 92.625" = <b>2.35 m</b>'] },
              { h: 'Read the table', t: '"Roof with or without attic storage" at 600 mm (24"): <b>38 × 89</b>, good to 3.0 m ✓.', tbl: K.stud('roof', 2.35), pg: 168 },
              write('<b>38 × 89</b> (2x4) @ 24" OC')
            ],
            ans: '38 × 89', ref: 'Table 9.23.10.1'
          },
          {
            n: 20, topic: 'Tall walls', test: true, see: 'tw', q: 'If the house is bricked, specify the size and spacing of the exterior SPF studs in the foyer.',
            chk: [{ l: 'stud', t: 'mem', v: { size: '2x6', plies: 2, spacing: 16 } }],
            steps: [
              read('The foyer wall is the <b>tall wall</b>. Stud 5.43 m (Q12) is too tall for Table 9.23.10.1 → brick → <b>Table 9.23.10.1-A</b> (page 312).'),
              { h: 'The four inputs', t: '<span class="sw sw-s">Snow 1.5 kPa (Q16)</span> <span class="sw sw-l">Stud 5.43 m → row 5.6</span> <span class="sw sw-w">Wind 0.37 → 0.40</span> <span class="sw sw-r">Roof 4.88 → 6.0</span>', rule: 'tall' },
              { h: 'Find the cell', t: 'Block 1.5 → row <b>5.6</b> → wind <b>0.40</b> → roof <b>6.0</b> → <b>C</b>.', tbl: K.tall('brick', 1.5, 5.426, 0.37, 4.88), pg: 312 },
              { h: 'Turn the letter into a stud', t: 'C = two 38 × 140 mm studs at 400 mm on centre.' },
              write('<b>2 - 38 × 140 @ 406</b> (2 ply 2x6 @ 16" OC)')
            ],
            ans: '2 - 38 × 140 @ 406', ref: 'Table 9.23.10.1-A'
          },
          {
            n: 21, topic: 'Studs', q: 'If the house is sided, size the exterior SPF studs for the first floor @ 24" OC.',
            chk: [{ l: 'stud', t: 'mem', v: { size: '2x6' } }],
            steps: [
              { h: 'Same as Q18', t: 'The standard stud table doesn\'t care about cladding. Roof + 1 floor at 24" → <b>38 × 140</b>.', tbl: K.stud('roof1', 2.66) },
              write('<b>38 × 140</b>')
            ],
            ans: '38 × 140', ref: 'Table 9.23.10.1'
          },
          {
            n: 22, topic: 'Studs', q: 'If the house is sided, size the exterior SPF studs for the second floor @ 24" OC.',
            chk: [{ l: 'stud', t: 'mem', v: { size: '2x4' } }],
            steps: [
              { h: 'Same as Q19', t: 'Roof only at 24" → <b>38 × 89</b>.', tbl: K.stud('roof', 2.35) },
              write('<b>38 × 89</b>')
            ],
            ans: '38 × 89', ref: 'Table 9.23.10.1'
          },
          {
            n: 23, topic: 'Tall walls', test: true, see: 'tw', q: 'If the house is sided, specify the size and spacing of the exterior SPF studs in the foyer.',
            chk: [{ l: 'stud', t: 'mem', v: { size: '2x6', plies: 1, spacing: 16 } }],
            steps: [
              read('Tall wall again, but <b>siding</b> → <b>Table 9.23.10.1-B</b> (page 313). Same four inputs as Q20.'),
              { h: 'Find the cell', t: 'Block 1.5 → row 5.6 → wind 0.40 → roof 6.0 → <b>A</b>.', tbl: K.tall('siding', 1.5, 5.426, 0.37, 4.88), pg: 313 },
              { h: 'Turn the letter into a stud', t: 'A = 38 × 140 mm at 400 mm on centre.' },
              write('<b>38 × 140 @ 406</b> (1 ply 2x6 @ 16" OC)')
            ],
            ans: '38 × 140 @ 406', ref: 'Table 9.23.10.1-B'
          },
          {
            n: 24, topic: 'Lintels', q: 'Size of a 2m clear span SPF #2 lintel supporting the roof trusses on the second floor',
            chk: [{ l: 'lintel', t: 'mem', v: { size: '2x8', plies: 2 } }],
            steps: [
              read('Second floor wall that holds the <b>trusses</b> → the lintel carries <b>roof and ceiling only</b>. Clear span 2.0 m. S = 1.5 kPa (Q16).'),
              { h: 'Find the table', idx: [['Lintels', 'size, 9.23.12.3.']], pg: 322, t: 'SPF lintels = <b>Table 9.23.12.3-C</b>, page 322. Use the block "Roof and ceiling only (tributary width of <b>4.9 m</b> maximum)". The 0.6 m block is for end walls that don\'t hold trusses.' },
              { h: 'Go down the 1.5 kPa column', t: '2-38×89 1.11 · 2-38×140 1.66 · <b>2-38×184 2.02 ✓</b>', tbl: K.lintel('roof', 1.5, 2.0) },
              write('<b>2 - 38 × 184</b> (2-ply 2x8)')
            ],
            ans: '2 - 38 × 184', ref: 'Table 9.23.12.3-C'
          },
          {
            n: 25, topic: 'Lintels', q: 'How many trimmers are required under each end of the lintel?',
            chk: [{ l: 'trimmers', t: 'num', v: 1, tol: 0 }],
            steps: [
              { h: 'Lintel ≤ 3 m', t: '2 m is not more than 3 m → studs doubled each side (1 king + <b>1 trimmer</b>), 38 mm bearing.', quote: { ref: 'Table 9.23.12.3-C, Note (4)', pg: 322, x: '… minimum bearing length of <mark>38 mm for lintel spans up to 3 m</mark> …' } },
              write('<b>1</b>')
            ],
            ans: '1', ref: 'Table 9.23.12.3-C'
          },
          {
            n: 26, topic: 'Lintels', q: 'Size of a 1.8m clear span SPF #2 lintel in the 40\' wall on the first floor',
            chk: [{ l: 'lintel', t: 'mem', v: { size: '2x10', plies: 2 } }],
            steps: [
              read('The trusses span 32\', so they sit on the two <b>40\' walls</b>. A first floor lintel in a 40\' wall holds up the <b>roof, ceiling and 1 storey</b> (the second floor).'),
              { h: 'Check note (3)', t: 'Note (3) cuts the spans if the floor joists span the whole building with no support. This house has a <b>centre bearing wall</b>, so no reduction.' },
              { h: 'Go down the 1.5 kPa column', t: '"Roof, ceiling and 1 storey": 0.96 · 1.37 · 1.67 ✗ · <b>2-38×235 2.04 ✓</b>', tbl: K.lintel('roof1', 1.5, 1.8), pg: 322 },
              write('<b>2 - 38 × 235</b> (2-ply 2x10)')
            ],
            ans: '2 - 38 × 235', ref: 'Table 9.23.12.3-C'
          },
          {
            n: 27, topic: 'Lintels', q: 'How many trimmers are required under each end of the lintel?',
            chk: [{ l: 'trimmers', t: 'num', v: 1, tol: 0 }],
            steps: [{ h: 'Lintel ≤ 3 m', t: '1.8 m ≤ 3 m → <b>1 trimmer</b> each end.' }, write('<b>1</b>')],
            ans: '1', ref: 'Table 9.23.12.3-C'
          },
          {
            n: 28, topic: 'Lintels', q: 'Size of a 1.4m long SPF #2 lintel in the 40\' wall, but in the basement',
            chk: [{ l: 'lintel', t: 'mem', v: { size: '2x8', plies: 2 } }],
            steps: [
              read('In the basement, the wall holds up the roof, ceiling and <b>2 storeys</b> (first and second floors).'),
              { h: 'Go down the 1.5 kPa column', t: '"Roof, ceiling and 2 storeys": 0.88 · 1.26 ✗ · <b>2-38×184 1.53 ✓</b>', tbl: K.lintel('roof2', 1.5, 1.4), pg: 322 },
              write('<b>2 - 38 × 184</b> (2-ply 2x8)')
            ],
            ans: '2 - 38 × 184', ref: 'Table 9.23.12.3-C'
          },
          {
            n: 29, topic: 'Lintels', q: 'How many trimmers are required under each end of the lintel?',
            chk: [{ l: 'trimmers', t: 'num', v: 1, tol: 0 }],
            steps: [{ h: 'Lintel ≤ 3 m', t: '1.4 m ≤ 3 m → <b>1 trimmer</b> each end.' }, write('<b>1</b>')],
            ans: '1', ref: 'Table 9.23.12.3-C'
          }
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        title: 'Intersecting roof chart (Q30–36)', img: 'a3-roof',
        given: ['Refer to the sketch of the intersecting roof (colours match the chart).', 'All of the roof planes are a 5 / 12 slope.', 'For each member: slope, what supports the lower end, birdsmouth (yes or no).'],
        intro: 'Colours on the sketch: <b>black</b> ridge board · <b>blue</b> common rafters · <b>red</b> hip rafters · <b>orange</b> valley rafters · <b>purple</b> hip jacks · <b>yellow</b> valley jacks · <b>grey</b> collar ties. A <b>birdsmouth</b> is the notch cut in a rafter where it sits on a wall plate.',
        qs: [
          {
            n: 30, topic: 'Roof framing', q: 'Ridge Board: slope, what supports the lower end, birdsmouth?',
            chk: [{ l: 'slope', t: 'pick', v: '0/12', opts: PICK_SLOPE }, { l: 'birdsmouth', t: 'yn', v: 'no' }],
            steps: [
              { h: 'Think about it', t: 'The ridge board runs <b>level</b> along the peak → slope <b>0/12</b>. It has no "lower end" sitting on a wall, so no birdsmouth.' },
              write('<b>0/12 · — · No</b>')
            ],
            ans: '0/12, (blank), No', ref: 'A3 chart'
          },
          {
            n: 31, topic: 'Roof framing', q: 'Common Rafters: slope, what supports the lower end, birdsmouth?',
            chk: [{ l: 'slope', t: 'pick', v: '5/12', opts: PICK_SLOPE }, { l: 'lower end', t: 'pick', v: 'Wall', opts: PICK_SUP }, { l: 'birdsmouth', t: 'yn', v: 'yes' }],
            steps: [
              { h: 'Think about it', t: 'Common rafters run straight up the roof plane, so they have the roof slope <b>5/12</b>. The bottom end sits on the <b>wall</b> plate, which needs a birdsmouth cut.' },
              write('<b>5/12 · Wall · Yes</b>')
            ],
            ans: '5/12, Wall, Yes', ref: 'A3 chart'
          },
          {
            n: 32, topic: 'Roof framing', q: 'Hip Rafters: slope, what supports the lower end, birdsmouth?',
            chk: [{ l: 'slope', t: 'pick', v: '5/17', opts: PICK_SLOPE }, { l: 'lower end', t: 'pick', v: 'Wall', opts: PICK_SUP }, { l: 'birdsmouth', t: 'yn', v: 'yes' }],
            steps: [
              { h: 'Why 5/17', t: 'A hip runs at <b>45°</b> in plan, across the corner. For every 12" a common rafter travels, the hip travels the diagonal of a 12" square: 12 × √2 = <b>16.97 ≈ 17"</b>, while rising the same 5". So its slope is <b>5/17</b>.' },
              { h: 'Lower end', t: 'The hip lands on the outside corner of the walls → <b>Wall</b>, with a birdsmouth.' },
              write('<b>5/17 · Wall · Yes</b>')
            ],
            ans: '5/17, Wall, Yes', ref: 'A3 chart'
          },
          {
            n: 33, topic: 'Roof framing', q: 'Valley Rafters: slope, what supports the lower end, birdsmouth?',
            chk: [{ l: 'slope', t: 'pick', v: '5/17', opts: PICK_SLOPE }, { l: 'lower end', t: 'pick', v: 'Wall', opts: PICK_SUP }, { l: 'birdsmouth', t: 'yn', v: 'yes' }],
            steps: [
              { h: 'Same geometry as a hip', t: 'A valley is a hip turned inside out: also 45° in plan → <b>5/17</b>. Its lower end lands on the inside corner of the walls → <b>Wall</b>, birdsmouth <b>Yes</b>.' },
              write('<b>5/17 · Wall · Yes</b>')
            ],
            ans: '5/17, Wall, Yes', ref: 'A3 chart'
          },
          {
            n: 34, topic: 'Roof framing', q: 'Hip Jack Rafters: slope, what supports the lower end, birdsmouth?',
            chk: [{ l: 'slope', t: 'pick', v: '5/12', opts: PICK_SLOPE }, { l: 'lower end', t: 'pick', v: 'Wall', opts: PICK_SUP }, { l: 'birdsmouth', t: 'yn', v: 'yes' }],
            steps: [
              { h: 'Think about it', t: 'Hip jacks are short common rafters: same plane, same slope <b>5/12</b>. Top end nails to the hip; bottom end sits on the <b>wall</b> → birdsmouth.' },
              write('<b>5/12 · Wall · Yes</b>')
            ],
            ans: '5/12, Wall, Yes', ref: 'A3 chart'
          },
          {
            n: 35, topic: 'Roof framing', q: 'Valley Jack Rafters: slope, what supports the lower end, birdsmouth?',
            chk: [{ l: 'slope', t: 'pick', v: '5/12', opts: PICK_SLOPE }, { l: 'lower end', t: 'pick', v: 'Valley Rafter', opts: PICK_SUP }, { l: 'birdsmouth', t: 'yn', v: 'no' }],
            steps: [
              { h: 'Think about it', t: 'Valley jacks run from the ridge <b>down to the valley rafter</b>. Their lower end nails to the valley rafter, not a wall, so there is <b>no birdsmouth</b>. Slope is still the roof slope, <b>5/12</b>.' },
              write('<b>5/12 · Valley Rafter · No</b>')
            ],
            ans: '5/12, Valley Rafter, No', ref: 'A3 chart',
            trap: 'This is the one people miss: valley jacks are the only rafters whose lower end is <b>not</b> on a wall.'
          },
          {
            n: 36, topic: 'Roof framing', q: 'Collar Ties: slope, what supports the lower end, birdsmouth?',
            chk: [{ l: 'slope', t: 'pick', v: '0/12', opts: PICK_SLOPE }, { l: 'birdsmouth', t: 'yn', v: 'no' }],
            steps: [
              { h: 'Think about it', t: 'Collar ties are <b>level</b> boards between pairs of rafters → <b>0/12</b>, no wall, no birdsmouth.' },
              write('<b>0/12 · — · No</b>')
            ],
            ans: '0/12, (blank), No', ref: 'A3 chart'
          }
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        title: 'Hip and valley rafter sizes (Q37–41)',
        given: ['Fill in the chart: for each hip jack (and valley jack) size, give the hip rafter (and valley rafter) size.'],
        intro: 'One rule covers all five rows: 9.23.14.6.(1), page 178.',
        qs: [37, 38, 39, 40, 41].map((n, i) => {
          const jack = ['2x4', '2x6', '2x8', '2x10', '2x12'][i];
          const hip = ['2x6', '2x10', '2x10', '2x12', 'Engineered'][i];
          const jd = [3.5, 5.5, 7.25, 9.25, 11.25][i];
          const need = jd + 2;
          const why = ['5.5" → 2x6 (5½") ✓', '7.5" → 2x8 is only 7¼" ✗ → 2x10 (9¼")', '9.25" → 2x10 (9¼") ✓', '11.25" → 2x12 (11¼") ✓', '13.25" → no lumber that deep → engineered'][i];
          return {
            n, topic: 'Roof framing', q: `Hip jack (and valley jack) = <b>${jack}</b>. What size is the hip rafter (and valley rafter)?`,
            chk: [{ l: 'hip / valley rafter', t: 'mem', v: hip === 'Engineered' ? { na: true } : { size: hip } }],
            steps: [
              i === 0 ? { h: 'Find the rule', idx: [['Rafters', 'hip and valley, 9.23.14.6.']], pg: 178, quote: { ref: '9.23.14.6.(1)', pg: 178, x: '(1) Hip and valley rafters shall be <mark>not less than 50 mm greater in depth than the common rafters</mark> and not less than 38 mm thick, actual dimension.' } }
                : { h: 'The rule', quote: { ref: '9.23.14.6.(1)', pg: 178, x: 'Hip and valley rafters shall be <mark>not less than 50 mm greater in depth</mark> than the common rafters …' } },
              { h: 'Add 2" (50 mm) to the actual depth', calc: [`${jack} = ${jd}" deep`, `${jd} + 2 = <b>${need}"</b> needed`, why], rule: i === 0 ? 'sizes' : undefined },
              write(`<b>${hip}</b>`)
            ],
            ans: hip, ref: '9.23.14.6.(1)',
            trap: i === 1 ? 'The trap row: 2x6 + 2" = 7½", and a 2x8 is only 7¼". You have to jump to a 2x10. The key notes "5 1/2" + 2" = 7 1/2". 2x8 = 7 1/4"".' : undefined
          };
        })
      },
      /* ------------------------------------------------------------------ */
      {
        title: 'Snow loads (Q42–44)', intro: 'Same recipe each time: SB-1 → S = 0.55 S<sub>s</sub> + S<sub>r</sub> → not less than 1.0.',
        qs: [
          ['London', 1.9, 0.4, 1.445, 42], ['St. Mary\'s', 2.2, 0.4, 1.61, 43], ['Windsor', 0.8, 0.4, 1.0, 44]
        ].map(([city, Ss, Sr, S, n]) => ({
          n, topic: 'Snow & wind', q: `What is the Ground Snow Load and the Specified Snow Load respectively, in KPa for ${city}, Ontario?`,
          chk: [{ l: 'Ss (kPa)', t: 'num', v: Ss, tol: 0.005 }, { l: 'S (kPa)', t: 'num', v: S, tol: 0.006 }],
          steps: [
            { h: 'Look it up in SB-1', t: `SB-1 Table 2, <b>${city}</b>: S<sub>s</sub> = <b>${Ss}</b>, S<sub>r</sub> = <b>${Sr}</b>.`, tbl: K.sb1(city) },
            { h: 'Specified snow load', rule: 'snow', calc: [`S = 0.55 × ${Ss} + ${Sr} = ${(Math.round((0.55 * Ss + Sr) * 1000) / 1000)}`].concat(n === 44 ? ['0.84 < 1.0 → use the minimum <b>1.0 kPa</b> (9.4.2.2.(2))'] : [`= <b>${S} kPa</b>`]) },
            write(`<b>${Ss} kPa</b> and <b>${S} kPa</b>`)
          ],
          ans: `${Ss} / ${S}`, ref: n === 44 ? '9.4.2.2.(2) minimum 1 kPa' : '9.4.2.2. + SB-1',
          key: n === 43 ? 'The key lists 9.4.2.2(2) beside St. Mary\'s, but 1.61 is above 1.0, so the minimum doesn\'t apply here. It applies to Windsor (Q44).' : undefined
        }))
      },
      /* ------------------------------------------------------------------ */
      {
        title: 'Roof framing (Q45–56)', qs: [
          {
            n: 45, topic: 'Roof framing', q: 'Which clause in the OBC tells you that a seat cut for a rafter has to be a minimum of 38 mm?',
            chk: [{ t: 'ideas', ideas: [['9\\.23\\.14\\.3']], hint: 'Type the reference.' }],
            steps: [
              read('A <b>seat cut</b> is the flat part of the birdsmouth that sits on the wall plate. 38 mm = the end bearing of the rafter.'),
              { h: 'Find it', idx: [['Rafters', 'bearing, 9.23.14.3.']], pg: 178, quote: { ref: '9.23.14.3.(1)', pg: 178, x: '(1) The length of end bearing of joists and rafters shall be <mark>not less than 38 mm</mark>.' } },
              write('<b>9.23.14.3.(1)</b>')
            ],
            ans: '9.23.14.3.(1)', ref: '9.23.14.3.(1)'
          },
          {
            n: 46, topic: 'Ceiling joists', q: 'What is the maximum span for a 2x10 SPF #2 ceiling joist @ 24" OC in Sudbury? (m / ft)',
            chk: [{ l: 'm', t: 'num', v: 6.52, tol: 0.005 }, { l: 'ft', t: 'num', v: 21.4, tol: 0.06, unit: 'ft' }],
            steps: [
              read('Trap alert: <b>Sudbury</b> is there to make you look up snow. Ceiling joists don\'t carry the roof snow, so the town doesn\'t matter.'),
              { h: 'Find the table', t: 'Ceiling joists = <b>Table 9.23.4.2-C</b> (pages 284–285, SPF on 285). There is no snow load in it.', pg: 285 },
              { h: 'Read the cell', t: '2x10 row, 600 mm (24") column → <b>6.52 m</b>.', tbl: { id: 'TC', row: 3, col: 2 } },
              { h: 'Convert', calc: ['6.52 ÷ 0.3048 = <b>21.4 ft</b>'] },
              write('<b>6.52 m / 21.4 ft</b>, Table 9.23.4.2-C')
            ],
            ans: '6.52 m / 21.4 ft', ref: 'Table 9.23.4.2-C',
            key: 'The key writes "Table 9.24.4.2-C". It should be <b>9.23.4.2-C</b> (typo).'
          },
          {
            n: 47, topic: 'Roof joists', q: 'What is the maximum distance you could span with a SPF#2 roof joist in Markdale? (m / ft)',
            chk: [{ l: 'm', t: 'num', v: 5.85, tol: 0.005 }, { l: 'ft', t: 'num', v: 19.19, tol: 0.03, unit: 'ft' }],
            steps: [
              read('"Maximum distance you could span" = the biggest joist (2x12) at the closest spacing (12"). Roof joists carry snow, so the town matters.'),
              { h: 'Snow load', tbl: K.sb1('Markdale'), calc: ['Markdale: S<sub>s</sub> = 3.2, S<sub>r</sub> = 0.4', 'S = 0.55 × 3.2 + 0.4 = <b>2.16 kPa</b> → column <b>2.5</b>'] },
              { h: 'Pick the table', t: 'Roof joists: Table <b>D</b> has 1.0, 1.5, 2.0 kPa; Table <b>E</b> has 2.5 and 3.0 kPa. 2.5 → <b>Table 9.23.4.2-E</b> (SPF on page 289).', pg: 289 },
              { h: 'Read the biggest cell', t: '2x12 at 300 mm (12"), 2.5 kPa → <b>5.85 m</b>.', tbl: { id: 'TRoofJ', S: 2.5, row: 4, col: 9 } },
              { h: 'Convert', calc: ['5.85 ÷ 0.3048 = <b>19.19 ft</b>'] },
              write('<b>5.85 m / 19.19 ft</b> (2x12 SPF#2 @ 12" OC)')
            ],
            ans: '5.85 m / 19.19 ft', ref: 'Table 9.23.4.2-E'
          },
          {
            n: 48, topic: 'Roof framing', q: 'Name the two primary functions of a ceiling joist:',
            chk: [{ t: 'ideas', ideas: [['tie', 'hold.*wall', 'wall.*together', 'thrust', 'spread'], ['ceiling', 'drywall', 'finish']], hint: 'Two ideas: what it does for the walls, and what hangs from it.' }],
            steps: [
              { h: 'Picture a rafter roof', t: 'The rafters push the tops of the walls <b>outward</b>. The ceiling joists sit on top of the walls and <b>tie them together</b> so they can\'t spread. They also carry the <b>ceiling</b> finish.', img: 'rafter-dia' },
              write('1. <b>Ties the exterior walls together</b> (resists the rafter thrust). 2. <b>Holds up the ceiling.</b>')
            ],
            ans: 'Ties exterior walls together / holds up ceiling', ref: 'Knowledge'
          },
          {
            n: 49, topic: 'Roof framing', q: 'Is a ceiling joist generally in tension or compression?',
            chk: [{ t: 'pick', v: 'Tension', opts: ['Tension', 'Compression'] }],
            steps: [
              { h: 'Think about it', t: 'The walls try to spread apart. The ceiling joist holds them in, so it gets <b>pulled</b> from both ends → <b>tension</b>.' },
              write('<b>Tension</b>')
            ],
            ans: 'Tension', ref: 'Knowledge'
          },
          {
            n: 50, topic: 'Roof framing', q: 'Is a collar tie generally in tension or compression?',
            chk: [{ t: 'pick', v: 'Compression', opts: ['Tension', 'Compression'] }],
            steps: [
              { h: 'Think about it', t: 'A collar tie sits up high between two rafters. Under load the rafters sag in toward each other and <b>push</b> on the collar tie from both ends → <b>compression</b>. (That is why long collar ties need bracing at mid-length: 9.23.14.7.(2).)' },
              write('<b>Compression</b>')
            ],
            ans: 'Compression', ref: 'Knowledge'
          },
          {
            n: 51, topic: 'Venting', q: 'Minimum air space between top of insulation and roof sheathing in a roof joist space? (mm / in)',
            chk: [{ l: 'mm', t: 'num', v: 63, tol: 0.5 }, { l: 'in', t: 'num', v: 2.5, tol: 0.03 }],
            steps: [
              { h: 'Find it', idx: [['Attic or roof space', 'clearances, 9.19.1.3.']], pg: 126 },
              { h: 'Read the rule', quote: { ref: '9.19.1.3.(1)', pg: 126, x: '(1) Except as provided in Sentence (2), where venting is provided to a roof joist space, <mark>not less than 63 mm of space</mark> shall be provided between the top of the insulation and the underside of the roof sheathing.' } },
              write('<b>63 mm / 2½"</b>, Ref. <b>9.19.1.3.(1)</b>')
            ],
            ans: '63 mm / 2.5"', ref: '9.19.1.3.(1)'
          },
          {
            n: 52, topic: 'Venting', q: 'Minimum air space between top of insulation and roof sheathing at the eaves? (mm / in)',
            chk: [{ l: 'mm', t: 'num', v: 25, tol: 0.5 }, { l: 'in', t: 'num', v: 1, tol: 0.02 }],
            steps: [
              { h: 'Read the next sentence', quote: { ref: '9.19.1.3.(2)(a)(i)', pg: 126, x: '(2) Where venting is provided at the junction of sloped roofs and exterior walls and where preformed baffles are used … the baffles shall (a) provide an unobstructed air space … that is (i) <mark>not less than 25 mm in dimension</mark> …' } },
              write('<b>25 mm / 1"</b>, Ref. <b>9.19.1.3.(2)(a)(i)</b>')
            ],
            ans: '25 mm / 1"', ref: '9.19.1.3.(2)(a)(i)'
          },
          {
            n: 53, topic: 'Roof framing', q: 'What generally dictates the spacing of the ceiling joists?',
            chk: [{ t: 'ideas', ideas: [['rafter']], hint: 'What are the ceiling joists nailed to?' }],
            steps: [
              { h: 'Think about it', t: 'Each ceiling joist ties a <b>pair of rafters</b> together at the wall. Post-it at Table 9.23.4.2-F: "the spacing of ceiling joists should match the spacing of the rafters".' },
              write('<b>The spacing of the rafters.</b> Best practice is to nail a ceiling joist to every pair of rafters.')
            ],
            ans: 'Spacing of the rafters', ref: 'Post-it at Table 9.23.4.2-F'
          },
          {
            n: 54, topic: 'Rafters', q: 'Size a rafter without collar ties for a 40\' wide building in Listowel. Use SPF #2 @ 16" OC:',
            chk: [{ l: 'rafter', t: 'mem', v: { size: '2x12' } }],
            steps: [
              { h: 'Snow load', tbl: K.sb1('Listowel'), calc: ['Listowel: S<sub>s</sub> = 2.6, S<sub>r</sub> = 0.4', 'S = 0.55 × 2.6 + 0.4 = <b>1.83 kPa</b> → column <b>2.0</b>'] },
              { h: 'Rafter span', t: 'Post-it at Table 9.23.4.2-F: "rafter spans are measured <b>horizontally</b>, not along the slope". Each rafter covers half the width.', calc: ['40\' ÷ 2 = 20\' = <b>6.1 m</b>'] },
              { h: 'Pick the table', t: 'Rafters: Table <b>F</b> (1.0–2.0 kPa), Table <b>G</b> (2.5–3.0). 2.0 → <b>Table 9.23.4.2-F</b>, SPF on page 291.', pg: 291 },
              { h: 'Go down the 2.0 kPa, 400 mm column', t: '2x4 2.24 · 2x6 3.53 · 2x8 4.64 · 2x10 5.82 ✗ · <b>2x12 6.76 ✓</b>', tbl: K.rafter(2, 6.1, 16) },
              write('<b>2x12</b> SPF#2 @ 16" OC')
            ],
            ans: '2x12', ref: 'Table 9.23.4.2-F (S = 1.83 kPa, span 6.1 m)'
          },
          {
            n: 55, topic: 'Rafters', q: 'Size a rafter with collar ties at mid-height for a 40\' wide building in Listowel. Use SPF #2 @ 16" OC:',
            chk: [{ l: 'rafter', t: 'mem', v: { size: '2x6' } }],
            steps: [
              read('Same building, but now there are <b>collar ties at mid-height</b>.'),
              { h: 'Collar ties halve the span', quote: { ref: '9.23.14.7.(1)', pg: 178, x: '(1) Ceiling joists and collar ties of not less than 38 mm by 89 mm lumber are permitted to be assumed to <mark>provide intermediate support to reduce the span</mark> for rafters and joists where the roof slope is 1 in 3 or greater.' }, t: 'Post-it at Table F: "a collar tie installed at mid-height cuts the span of the rafter in half".', calc: ['6.1 ÷ 2 = <b>3.05 m</b>'] },
              { h: 'Same column (2.0 kPa, 400 mm)', t: '2x4 2.24 ✗ · <b>2x6 3.53 ✓</b>', tbl: K.rafter(2, 3.05, 16) },
              write('<b>2x6</b> SPF#2 @ 16" OC')
            ],
            ans: '2x6', ref: 'Table 9.23.4.2-F (span 3.05 m)'
          },
          {
            n: 56, topic: 'Ridge beams', q: 'Size a SPF #2 built-up ridge beam spanning 14\'-6" for a 32\' wide house in St. Thomas:',
            chk: [{ l: 'ridge beam', t: 'mem', v: { size: '2x12', plies: 5 } }],
            steps: [
              { h: 'Snow load', tbl: K.sb1('St. Thomas'), calc: ['St. Thomas: S<sub>s</sub> = 1.4, S<sub>r</sub> = 0.4', 'S = 0.55 × 1.4 + 0.4 = <b>1.17 kPa</b> → column <b>1.5</b>'] },
              { h: 'Can you use the ridge beam table?', idx: [['Beams', 'ridge, 9.23.14.8.']], pg: 179, quote: { ref: '9.23.14.8.(2)', pg: 179, x: '(2) … the ridge beam … shall conform to the sizes and spans shown in Span Table 9.23.4.2.-L, provided (a) <mark>the supported rafter or joist length does not exceed 4.9 m</mark>, and (b) the roof does not support any concentrated loads.' }, calc: ['32\' ÷ 2 = 16\' = 4.88 m ≤ 4.9 ✓'] },
              { h: 'Span', calc: ['14\'-6" = 174" × 0.0254 = <b>4.42 m</b>'] },
              { h: 'Go down the 1.5 kPa column of Table 9.23.4.2-L', t: '… 4-2x12 4.06 ✗ · <b>5-2x12 4.54 ✓</b>', tbl: K.ridge(1.5, 4.42), pg: 301, img: 'ridge-dia' },
              write('<b>5 ply 2x12</b>')
            ],
            ans: '5 ply 2x12', ref: 'Table 9.23.4.2-L (S = 1.17 kPa, span 4.42 m)'
          }
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        title: 'Stair landings (Q57–61)', intro: 'Knowledge questions from class. No code lookup; learn the reasoning.',
        qs: [
          {
            n: 57, topic: 'Landings', q: 'When installing a flight of wooden stairs with an intermediate landing, which component is installed first?',
            chk: [{ t: 'pick', v: 'Landing', opts: ['Landing', 'Lower flight', 'Upper flight', 'Handrail'] }],
            steps: [{ h: 'Think about it', t: 'Both flights hang off the landing. Build the <b>landing</b> first, level and at the right height, then run the stringers to it.' }, write('<b>Landing</b>')],
            ans: 'Landing', ref: 'Class notes'
          },
          {
            n: 58, topic: 'Landings', q: 'When installing a flight of wooden stairs with an intermediate rectangular landing, what is the minimum number of corners of the landing which must be supported?',
            chk: [{ l: 'corners', t: 'num', v: 4, tol: 0 }],
            steps: [{ h: 'Think about it', t: 'A rectangle has 4 corners. Support <b>all 4</b> so the landing can\'t tip or sag.' }, write('<b>4</b>')],
            ans: '4', ref: 'Class notes'
          },
          {
            n: 59, topic: 'Landings', q: 'Name the two most common ways to support the corners of landings.',
            chk: [{ t: 'ideas', ideas: [['ledger'], ['post']], hint: 'One fastens to a wall, one stands on the floor.' }],
            steps: [{ h: 'Think about it', t: 'Where there is a wall: a <b>ledger</b> board fastened to it. Where there isn\'t: a <b>post</b> down to the floor.' }, write('<b>Ledgers</b> and <b>posts</b>')],
            ans: 'Ledgers / Posts', ref: 'Class notes'
          },
          {
            n: 60, topic: 'Landings', q: 'If two L-shaped wooden stairwells are stacked directly on top of each other and there are no walls to support the upper landing, what must you do to support the upper landing?',
            chk: [{ t: 'ideas', ideas: [['post'], ['landing below', 'lower landing', 'below']], hint: 'How many, and down to what?' }],
            steps: [{ h: 'Think about it', t: 'No walls → posts. The landing right below is in the way, so the posts land on it: <b>4 posts down to the landing below</b>.' }, write('<b>Install 4 posts to the landing below</b>')],
            ans: 'Install 4 posts to the landing below', ref: 'Class notes'
          },
          {
            n: 61, topic: 'Landings', q: 'If there are no walls to support a landing in a basement, what do the 4 posts supporting the landing bear on?',
            chk: [{ t: 'ideas', ideas: [['footing']], hint: 'Posts carry point loads. What goes under a point load in a basement?' }],
            steps: [{ h: 'Think about it', t: 'A post is a point load. A basement slab isn\'t a footing, so each post needs its own <b>column footing</b>.' }, write('<b>Column footings</b>')],
            ans: 'Column footings', ref: 'Class notes'
          }
        ]
      }
    ]
  });
})();
