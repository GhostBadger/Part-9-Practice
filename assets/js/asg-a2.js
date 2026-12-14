/* ===== Assignment 2 (F25) – step-by-step walkthroughs ===== */
(function () {
  const K = ASG.K;
  const read = (t) => ({ h: 'Read the question', t });
  const write = (t) => ({ h: 'Write the answer', t });

  ASG.sets.push({
    id: 'a2', code: 'A2', title: 'Assignment 2', order: 3, sub: 'Lookups in metric + imperial · stairs · beams · stairwell opening',
    src: 'A2 - F25 - Answers',
    groups: [
      /* ------------------------------------------------------------------ */
      {
        title: 'Code lookups (Q1–12)',
        intro: 'For Q1–6 the assignment asks for the <b>metric and imperial</b> answers and the reference. Code values are metric; convert with ÷ 25.4 for inches.',
        qs: [
          {
            n: 1, topic: 'Code lookup', q: 'What is the minimum allowable bearing for a roof joist?',
            chk: [{ l: 'mm', t: 'num', v: 38, tol: 0.5 }],
            steps: [
              read('<b>Bearing</b> = how much of the end of the roof joist sits on the wall plate.'),
              { h: 'Find it in the code book', idx: [['Joists', 'end bearing length, 9.23.14.3.'], ['Rafters', 'bearing, 9.23.14.3.']], pg: 178 },
              { h: 'Read the rule', quote: { ref: '9.23.14.3.(1)', pg: 178, x: '(1) The length of end bearing of joists and rafters shall be <mark>not less than 38 mm</mark>.' } },
              { h: 'Convert', calc: ['38 ÷ 25.4 = <b>1.5"</b>'] },
              write('<b>38 mm (1½")</b>, Ref. <b>B 9.23.14.3.(1)</b>')
            ],
            ans: '38 mm (1½")', ref: 'B 9.23.14.3.(1)',
            trap: 'The "B" in the key\'s reference means Division B.'
          },
          {
            n: 2, topic: 'Code lookup', q: 'What is the maximum spacing for anchor bolts for a floor in a Part 9 building?',
            chk: [{ l: 'mm', t: 'num', v: 2400, tol: 1 }],
            steps: [
              { h: 'Find it in the code book', idx: [['Framing', 'anchorage, 9.23.6.']], pg: 162, t: 'Same Article as A1 Q3.' },
              { h: 'Read the rule', quote: { ref: '9.23.6.1.(2)(b)', pg: 162, x: '… 12.7 mm diam anchor bolts <mark>spaced not more than 2.4 m o.c.</mark>' } },
              { h: 'Convert', calc: ['2 400 ÷ 25.4 = 94.49"', '94.49" = 7\' + 10.49" ≈ <b>7\'-10½"</b>'] },
              write('<b>2 400 mm (7\'-10½")</b>, Ref. <b>B 9.23.6.1.(2)</b>')
            ],
            ans: '2 400 mm (7\'-10½")', ref: 'B 9.23.6.1.(2)'
          },
          {
            n: 3, topic: 'Bridging', q: 'What is the maximum spacing for cross-bridging in a Part 9 building?',
            chk: [{ l: 'mm', t: 'num', v: 2100, tol: 1 }],
            steps: [
              { h: 'Find it in the code book', idx: [['Bridging floor joists', '9.23.9.4.']], pg: 166 },
              { h: 'Read the rule', quote: { ref: '9.23.9.4.(2)', pg: 166, x: '(2) … cross bridging located <mark>not more than 2 100 mm</mark> from each support or other rows of bridging.' } },
              { h: 'Convert', calc: ['2 100 ÷ 25.4 = 82.68"', '82.68" = 6\' + 10.68" → <b>6\'-10½"</b> (round down for a maximum)'] },
              write('<b>2 100 mm (6\'-10½")</b>, Ref. <b>B 9.23.9.4.(2)</b>')
            ],
            ans: '2 100 mm (6\'-10½")', ref: 'B 9.23.9.4.(2)',
            trap: 'For a <b>maximum</b>, round the imperial number <b>down</b> so you stay inside the limit. For a <b>minimum</b>, round <b>up</b>.'
          },
          {
            n: 4, topic: 'Stairs', q: 'What is the maximum allowable riser height within a private dwelling unit?',
            chk: [{ l: 'mm', t: 'num', v: 200, tol: 0.5 }],
            steps: [
              read('<b>Private</b> stair (inside a house) vs <b>public</b> stair (everything else). This one is private.'),
              { h: 'Find it in the code book', idx: [['Stairs', 'rise, 9.8.4.1.'], ['Risers, stair', 'dimensions, 9.8.4.2.']], pg: 33, t: '9.8.4.1. sends you to <b>Table 9.8.4.1</b> on page 33.' },
              { h: 'Read the table', tbl: K.t984(false), t: 'Private stairs row → Max rise = <b>200 mm</b>.' },
              { h: 'Convert', calc: ['200 ÷ 25.4 = 7.874" ≈ <b>7⅞"</b>'] },
              write('<b>200 mm (7⅞")</b>, Ref. <b>Table 9.8.4.1</b>')
            ],
            ans: '200 mm (7⅞")', ref: 'Table 9.8.4.1',
            trap: 'Public stairs: max rise 180 mm (7.087"), min run 280 mm.'
          },
          {
            n: 5, topic: 'Ramps', q: 'What is the maximum allowable slope of a ramp for a house?',
            chk: [{ l: '1 in …', t: 'num', v: 10, tol: 0 }],
            steps: [
              { h: 'Find it in the code book', idx: [['Ramps', '9.8.5.']], pg: 35 },
              { h: 'Read the rule', quote: { ref: '9.8.5.4.(1)', pg: 35, x: '(1) The slope of ramps shall be not more than (a) <mark>1 in 10 for exterior ramps</mark>, (b) <mark>1 in 10 for interior ramps serving residential occupancies</mark>, (c) 1 in 6 for industrial occupancies, and (d) 1 in 8 for all other occupancies.' } },
              { h: 'Apply it', t: 'A house is residential. Inside (b) or outside (a), it is <b>1 in 10</b>.' },
              write('<b>1 in 10</b>, Ref. <b>B 9.8.5.4.(1)(a)(b)</b>')
            ],
            ans: '1 in 10', ref: 'B 9.8.5.4.(1)(a)(b)'
          },
          {
            n: 6, topic: 'Floor beams', q: 'Can you size a steel beam to support 3 floors in Part 9?',
            chk: [{ t: 'yn', v: 'no' }],
            steps: [
              { h: 'Find it in the code book', idx: [['Beams', 'steel, 9.23.4.3.']], pg: 161 },
              { h: 'Look at the table', t: 'Table 9.23.4.3 has a <b>One Storey Supported</b> block and a <b>Two Storeys Supported</b> block. Nothing for three.', tbl: { id: 'TSteel', storeys: 2 } },
              write('<b>No.</b> Table B 9.23.4.3 only covers up to two storeys supported.')
            ],
            ans: 'No', ref: 'Table B 9.23.4.3'
          },
          {
            n: 7, topic: 'Cantilevers', q: 'If you cantilever a 2x10 floor joist supporting a roof the maximum distance past a 2x6 wall, what length floor joists will you need to order (feet)?',
            chk: [{ l: 'feet', t: 'num', v: 16, tol: 0 }],
            steps: [
              read('Three parts again: the <b>maximum cantilever</b> for a 2x10, the <b>backspan</b> (6 × cantilever), and the <b>2x6 wall</b> in between.'),
              { h: 'Max cantilever', quote: { ref: '9.23.9.9.(1)', pg: 167, x: '… not more than <mark>600 mm</mark> beyond their supports where 38 mm by 235 mm or larger joists are used.' }, t: '600 mm ≈ 23.6". The key rounds it to <b>2\'</b>.' },
              { h: 'Backspan', quote: { ref: '9.23.9.9.(3)', pg: 167, x: '… a distance equal to <mark>not less than 6 times the length of the cantilever</mark> …' }, calc: ['6 × 2\' = <b>12\'</b>'] },
              { h: 'Add it up', calc: ['2\' cantilever + 5½" wall + 12\' backspan', '= <b>14\'-5½"</b>'], rule: 'order' },
              write('Order <b>16\'</b> joists.')
            ],
            ans: '16\'', ref: '2\' cant + 5.5" wall + 12\' = 14\'-5½"',
            real: 'Using the exact 600 mm (23.6") gives 14\'-2.9". Still 16\'.'
          },
          {
            n: 8, topic: 'Bridging', q: 'How many rows of bridging will you need in a floor joist clear spanning 13\'-6"?',
            chk: [{ l: 'rows', t: 'num', v: 1, tol: 0 }],
            steps: [
              { h: 'Read the rule', quote: { ref: '9.23.9.4.(2)', pg: 166, x: '(2) … cross bridging located <mark>not more than 2 100 mm</mark> from each support or other rows of bridging.' } },
              { h: 'Do the math', calc: ['13\'-6" = 162" × 0.0254 = <b>4.115 m</b>', '4.115 ÷ 2.1 = 1.96 → round up = <b>2 gaps</b>', 'rows = 2 − 1 = <b>1 row</b> (at mid-span)', 'check: 4.115 ÷ 2 = 2.06 m ≤ 2.1 ✓'] },
              write('<b>1 row</b>, Ref. <b>9.23.9.4.(2)</b>')
            ],
            ans: '1', ref: '9.23.9.4.(2)',
            key: 'The key cites <b>9.23.9.4.(1)(b)</b>. That clause is the same 2 100 mm limit but for <b>strapping</b>. For bridging the right reference is <b>9.23.9.4.(2)</b>.'
          },
          {
            n: 9, topic: 'Wall offsets', q: 'In a 3 storey house, how far can the interior bearing wall on the third floor be offset from the interior bearing wall on the second floor (mm)?',
            chk: [{ l: 'mm', t: 'num', v: 900, tol: 0.5 }],
            steps: [
              read('Ask: <b>does the third floor wall hold up a floor?</b> No. Above the third floor there is only the ceiling and roof.'),
              { h: 'Find it', idx: [['Joists', 'supporting walls, 9.23.9.8.']], pg: 167 },
              { h: 'Read the rule', quote: { ref: '9.23.9.8.(5)', pg: 167, x: '(5) … loadbearing interior walls at right angles to floor joists shall be located (a) <mark>not more than 900 mm from the joist support where the wall does not support a floor</mark>, and (b) not more than 600 mm from the joist support where the wall supports one or more floors.' }, img: 'wall-offset' },
              write('<b>900 mm</b>, Ref. <b>9.23.9.8.(5)(a)</b>')
            ],
            ans: '900 mm', ref: '9.23.9.8.(5)(a)'
          },
          {
            n: 10, topic: 'Stairs', q: 'A 40" long tread is out of level 3/4" from one end to the other. Is this acceptable?',
            chk: [{ t: 'yn', v: 'yes' }],
            steps: [
              read('Treads are allowed a little slope. Work out how much slope is allowed over 40", then compare to ¾".'),
              { h: 'Find it in the code book', idx: [['Treads', 'uniformity and tolerances, 9.8.4.4.']], pg: 34 },
              { h: 'Read the rule', quote: { ref: '9.8.4.4.(5)', pg: 34, x: '(5) The slope of treads <mark>shall not exceed 1 in 50</mark>.' } },
              { h: 'Do the math', calc: ['allowed = 40" ÷ 50 = <b>0.8"</b>', 'actual = ¾" = 0.75"', '0.75 ≤ 0.8 → <b>OK</b>'] },
              write('<b>Yes</b>, Ref. <b>9.8.4.4.(5)</b> (1/50 × 40" = 0.8")')
            ],
            ans: 'Yes', ref: '9.8.4.4.(5)'
          },
          {
            n: 11, topic: 'Stairs', q: 'There are 15 risers in a flight of stairs. As you ascend the stairs, each riser increases in height 1/32". Is this acceptable?',
            chk: [{ t: 'yn', v: 'no' }],
            steps: [
              read('Two limits for riser uniformity: between <b>neighbouring</b> risers, and between the <b>tallest and shortest</b> in the flight. 1/32" step to step is tiny, but it adds up.'),
              { h: 'Find it in the code book', idx: [['Risers, stair', 'uniformity, 9.8.4.4.']], pg: 33 },
              { h: 'Read the rule', quote: { ref: '9.8.4.4.(1)', pg: 33, x: '(1) … risers shall be of uniform height in any one flight with a maximum tolerance of (a) 5 mm between adjacent treads or landings, and (b) <mark>10 mm between the tallest and shortest risers in a flight</mark>.' } },
              { h: 'Do the math', calc: ['15 risers → 14 steps up from the shortest to the tallest', '14 × 1/32" = 0.4375"', '0.4375 × 25.4 = <b>11.11 mm</b>', '11.11 > 10 → <b>fails (b)</b>'], t: '(a) is fine: 1/32" = 0.8 mm between neighbours.' },
              write('<b>No</b>, Ref. <b>9.8.4.4.(1)(b)</b> (14 × 1/32" = 11.11 mm > 10 mm)')
            ],
            ans: 'No', ref: '9.8.4.4.(1)(b)',
            trap: 'It is 14 differences, not 15. The first riser is the starting height.'
          },
          {
            n: 12, topic: 'Stairs', q: 'The bottom riser (first riser) is 6 15/16". The second riser is 7 3/16". Is this acceptable?',
            chk: [{ t: 'yn', v: 'no' }],
            steps: [
              read('Two <b>adjacent</b> risers → the 5 mm limit.'),
              { h: 'Read the rule', quote: { ref: '9.8.4.4.(1)(a)', pg: 33, x: '(a) <mark>5 mm between adjacent treads or landings</mark>' } },
              { h: 'Do the math', calc: ['7 3/16" − 6 15/16" = 7 3/16 − 6 15/16 = <b>4/16 = ¼"</b>', '0.25 × 25.4 = <b>6.35 mm</b>', '6.35 > 5 → <b>fails</b>'] },
              write('<b>No</b>, Ref. <b>9.8.4.4.(1)(a)</b> (¼" = 6.35 mm > 5 mm)')
            ],
            ans: 'No', ref: '9.8.4.4.(1)(a)'
          }
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        title: '3-storey house, 9.8 m wide (Q13–18)',
        given: ['3 storey house, full basement measuring 9.8m x 20m', '300mm concrete foundation walls', 'beam in centre of basement on posts spaced 3m OC', 'masonry veneer over wood frame construction (full height)', 'gable roof spanning 9.8m (roof does not have an overhang)', 'attic not accessible by a stairway'],
        intro: 'Work Q17 first if you like: the joist span it gives (4.64 m) is what the beam carries.',
        qs: [
          {
            n: 13, topic: 'Floor beams', q: 'Assumed column width in Part 9? (mm)',
            chk: [{ l: 'mm', t: 'num', v: 100, tol: 0.5 }],
            steps: [
              { h: 'Where it comes from', t: 'The post-it at Table 9.15.3.4 lists the Part 9 assumptions: "column base plates are 100mm wide". The A1 hint sheet says the same: "The assumed width of the column in Part 9 is 100mm (4 inches)".' },
              write('<b>100 mm</b> (4")')
            ],
            ans: '100 mm', ref: 'Part 9 assumption (post-it at Table 9.15.3.4)'
          },
          {
            n: 14, topic: 'Floor beams', q: 'Size of the shallowest built-up SPF #2 floor beam if columns spaced 3m on centre (mm)?',
            chk: [{ l: 'beam', t: 'mem', v: { na: true } }],
            steps: [
              read('The beam holds the first floor joists of a <b>3-storey</b> house. Each floor\'s joists land on a beam or wall in line with this one, so count <b>3 floors</b> → <b>Table 9.23.4.2-J</b>.', ),
              { h: 'Clear span', rule: 'clearSpan', calc: ['3.0 m − 0.1 m = <b>2.90 m</b>'] },
              { h: 'Supported length', rule: 'supLen', calc: ['joists each side = 4.64 m (Q17)', '(4.64 + 4.64) ÷ 2 = <b>4.64 m</b> → row <b>4.8</b>', '(half the 9.8 m width = 4.9 m also → row 4.8)'] },
              { h: 'Go across row 4.8', t: 'Need 2.90. The biggest, 5-2x12, only reaches <b>2.60</b>.', tbl: K.beam('TJ', 2.9, 4.64), pg: 299 },
              write('<b>N/A</b>')
            ],
            ans: 'N/A', ref: 'Table 9.23.4.2-J'
          },
          {
            n: 15, topic: 'Floor beams', q: 'Size of the shallowest glue laminated 20f-E floor beam if columns spaced 3m on centre (mm)?',
            chk: [{ l: 'beam', t: 'mem', v: { glw: 130, gld: 304 } }],
            steps: [
              read('Table 9.23.4.2-K, <b>3 storeys</b> block, row <b>4.8</b>, need ≥ <b>2.90</b>.'),
              { h: '80 mm wide', t: '228 1.94 · 266 2.27 · 304 2.59 · <b>342 2.91 ✓</b>', pg: 300 },
              { h: '130 mm wide', t: '228 2.48 · 266 <b>2.89 ✗</b> (one hundredth short!) · <b>304 3.30 ✓</b>', tbl: K.glulam(3, 2.9, 4.64) },
              { h: 'Pick the shallowest', t: '304 deep beats 342 deep → <b>130 × 304</b>.' },
              write('<b>130 × 304</b>')
            ],
            ans: '130 × 304', ref: 'Table 9.23.4.2-K',
            trap: '130 × 266 gives 2.89, not 2.90. It fails.'
          },
          {
            n: 16, topic: 'Floor beams', q: 'Size of the shallowest steel floor beam if columns spaced 3m on centre?',
            chk: [{ l: 'beam', t: 'mem', v: { na: true } }],
            steps: [
              { h: 'Check the table', t: 'Steel Table 9.23.4.3 only has 1 and 2 storey blocks. This beam supports 3.', pg: 161 },
              write('<b>N/A</b>')
            ],
            ans: 'N/A', ref: 'Table 9.23.4.3'
          },
          {
            n: 17, topic: 'Floor joists', q: 'Clear span of floor joists assuming 75mm brick, 25mm air space, 89mm sill plates and 140mm centre bearing wall? (m)',
            chk: [{ l: 'm', t: 'num', v: 4.64, tol: 0.015 }],
            steps: [
              read('The joists span from the inside edge of the <b>sill plate</b> to the face of the <b>centre bearing wall</b>. Take the full 9.8 m width and subtract everything that is not open span.'),
              { h: 'Picture one side, outside to inside', t: 'From the outside face: 75 mm brick → 25 mm air space → 89 mm sill plate (the joist sits on it) → open span → 140 mm centre wall. The 300 mm foundation is under the brick and sill, so you don\'t subtract it separately.' },
              { h: 'Do the math', calc: ['each side: 75 + 25 + 89 = <b>189 mm</b>', 'both sides: 2 × 189 = 378 mm', '9 800 − 378 − 140 = <b>9 282 mm</b> of open span', 'two joist spans → 9 282 ÷ 2 = 4 641 mm = <b>4.64 m</b>'] },
              write('<b>4.64 m</b>')
            ],
            ans: '4.64 m', ref: '(9800 − 2 × 189 − 140) ÷ 2'
          },
          {
            n: 18, topic: 'Floor joists', q: 'Size and spacing (mm) of SPF #2 floor joists with strapping and bridging (General Cases)',
            chk: [{ l: 'joist', t: 'mem', v: { size: '2x12', spacing: 16 } }],
            steps: [
              read('Span <b>4.64 m</b> (Q17). Case: <b>strapping and bridging</b>. Size <b>and</b> spacing: find the shallowest size, then the widest spacing that still works.'),
              { h: 'Go to Table 9.23.4.2-A', t: 'Page 281, SPF No.1/No.2, the three <b>"strapping + bridging"</b> columns.', pg: 281 },
              { h: 'Shallowest size', t: '2x10 best value = 4.60 (at 300) ✗. <b>2x12</b> works.' },
              { h: 'Widest spacing for the 2x12', t: '300: 5.17 ✓ · <b>400: 4.82 ✓</b> · 600: 4.49 ✗ → <b>400 mm</b>.', tbl: K.joist(4.64, 'both') },
              write('<b>38 × 286 @ 400 mm</b> (2x12 @ 16" OC). The key writes 406 (16" × 25.4).')
            ],
            ans: '38 × 286 @ 406', ref: 'Table 9.23.4.2-A'
          }
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        title: 'Office building in London (Q19–37)',
        given: ['2 storey office building, full basement measuring 28\' x 55\'', 'assume a 5" brick ledge on all four sides of the foundation', 'the floor joists run the 28\' direction', '2x6 bearing wall in the centre of the 28\' width', 'gable roof trusses spanning 28\' (roof does not have an overhang)', 'attic not accessible by a stairway', '10\' walls first floor', '8\' walls second floor', '2x10 joists second floor / bridging only / 3/4" T&G plywood', 'entrance foyer open to ceiling on second floor', 'in London', 'finished floors = 1" on first and second floors', '0" nosing on stairs', '5/8" gypsum ceilings'],
        intro: 'An <b>office</b> is not a dwelling unit, so every stair rule is the <b>public</b> one: riser 180 mm max, run 280 mm min, headroom 2 050 mm.',
        qs: [
          {
            n: 19, topic: 'Floor joists', q: 'Clear span of the floor joists on the first floor? (m)',
            chk: [{ l: 'm', t: 'num', v: 3.98, tol: 0.015 }],
            steps: [
              read('Joists run the <b>28\'</b> way and land on a <b>2x6 centre wall</b>. Work in inches: take off the brick ledges, the sill plates and the centre wall, then split in two.'),
              { h: 'What sits on each side', t: '5" brick ledge (given) + 3½" sill plate (a 2x4, the code minimum 38 × 89 from 9.23.7.1.).' },
              { h: 'Do the math', calc: ['28\' = <b>336"</b>', 'brick ledges: 2 × 5" = 10"', 'sill plates: 2 × 3.5" = 7"', 'centre wall (2x6): 5.5"', '336 − 10 − 7 − 5.5 = 313.5"', '313.5 ÷ 2 = <b>156.75"</b>', '156.75 × 0.0254 = <b>3.98 m</b>'] },
              write('<b>3.98 m</b>')
            ],
            ans: '3.98 m', ref: '(336 − 10 − 7 − 5.5) ÷ 2 = 156.75"'
          },
          {
            n: 20, topic: 'Floor joists', q: 'Size and spacing (mm) of SPF #2 floor joists with bridging (General Cases)',
            chk: [{ l: 'joist', t: 'mem', v: { size: '2x10', spacing: 16 } }],
            steps: [
              read('Span 3.98 m, <b>with bridging</b> columns of Table 9.23.4.2-A.'),
              { h: 'Shallowest size', t: '2x8 best = 3.81 (at 300) ✗ → <b>2x10</b>.', pg: 281 },
              { h: 'Widest spacing', t: '300: 4.44 ✓ · <b>400: 4.17 ✓</b> · 600: 3.92 ✗ → 400 mm.', tbl: K.joist(3.98, 'bridg') },
              write('<b>38 × 235 @ 406</b> (2x10 @ 16" OC)')
            ],
            ans: '38 × 235 @ 406', ref: 'Table 9.23.4.2-A'
          },
          {
            n: 21, topic: 'Wall heights', q: 'Before the drywall is installed, what is the height of the walls on the first floor? (inches / mm)',
            chk: [{ l: 'inches', t: 'num', v: 121.125, tol: 0.02 }, { l: 'mm', t: 'num', v: 3077, tol: 1.5 }],
            steps: [
              { h: 'Use the wall-height rule', rule: 'wallH', calc: ['10\' = 120"', '120 + 1 1/8 = <b>121.125"</b>', '121.125 × 25.4 = 3 076.6 → <b>3 077 mm</b>'] },
              write('<b>121.125" / 3 077 mm</b>')
            ],
            ans: '121.125" / 3077 mm', ref: 'Post-it at Table 9.23.10.1'
          },
          {
            n: 22, topic: 'Wall heights', q: 'Before the drywall is installed, what is the height of the walls on the second floor? (inches / mm)',
            chk: [{ l: 'inches', t: 'num', v: 97.125, tol: 0.02 }, { l: 'mm', t: 'num', v: 2467, tol: 1.5 }],
            steps: [
              { h: 'Use the wall-height rule', rule: 'wallH', calc: ['8\' = 96"', '96 + 1 1/8 = <b>97.125"</b>', '97.125 × 25.4 = <b>2 467 mm</b>'] },
              write('<b>97.125" / 2 467 mm</b>')
            ],
            ans: '97.125" / 2467 mm', ref: 'Post-it at Table 9.23.10.1'
          },
          {
            n: 23, topic: 'Wall heights', q: 'Before the drywall is installed, what is the height of the walls in the foyer? (inches / mm)',
            chk: [{ l: 'inches', t: 'num', v: 228.25, tol: 0.02 }, { l: 'mm', t: 'num', v: 5798, tol: 1.5 }],
            steps: [
              read('The foyer is <b>open to the ceiling of the second floor</b>, so its wall runs straight up past the second floor. Its height = first floor wall + the second floor\'s depth (joist + subfloor) + second floor wall.'),
              { h: 'Stack the pieces', calc: ['first floor wall 121.125"', '+ 2x10 joist 9.25"', '+ ¾" subfloor 0.75"', '+ second floor wall 97.125"', '= <b>228.25"</b>', '228.25 × 25.4 = 5 797.6 → <b>5 798 mm</b>'] },
              write('<b>228.25" / 5 798 mm</b>')
            ],
            ans: '228.25" / 5798 mm', ref: '121.125 + 9.25 + 0.75 + 97.125',
            trap: 'Use the <b>actual</b> joist depth (2x10 = 9¼"), not 10".'
          },
          {
            n: 24, topic: 'Wall heights', q: 'What is the length of the studs in the foyer? (inches / mm)',
            chk: [{ l: 'inches', t: 'num', v: 223.75, tol: 0.02 }, { l: 'mm', t: 'num', v: 5683, tol: 1.5 }],
            steps: [
              { h: 'Take off the plates', t: 'One bottom plate + two top plates = 3 × 1½" = 4½".', calc: ['228.25 − 4.5 = <b>223.75"</b>', '223.75 × 25.4 = 5 683.3 → <b>5 683 mm</b>'] },
              write('<b>223.75" / 5 683 mm</b>')
            ],
            ans: '223.75" / 5683 mm', ref: 'wall height − 4.5"'
          },
          {
            n: 25, topic: 'Stairs', q: 'What is the minimum number of risers between the first and second floor?',
            chk: [{ l: 'risers', t: 'num', v: 19, tol: 0 }],
            steps: [
              read('Minimum number of risers = total rise ÷ the <b>biggest riser allowed</b>, rounded <b>up</b>. Office = <b>public</b> stair.'),
              { h: 'Total rise (finished floor to finished floor)', calc: ['first floor wall 121.125"', '+ 2x10 joist 9.25" + ¾" subfloor 0.75"', '= <b>131.125"</b>'], t: 'There is 1" of finished floor on both floors. They cancel out: you start on top of one and finish on top of the other.' },
              { h: 'Max riser (public)', tbl: K.t984(true), calc: ['180 mm ÷ 25.4 = <b>7.087"</b>'], pg: 33 },
              { h: 'Divide and round up', calc: ['131.125 ÷ 7.087 = 18.5 → <b>19 risers</b>'], t: 'Same steps as the stair lesson (that one is a private stair, 200 mm max).', img: 'stair-step3' },
              write('<b>19</b>')
            ],
            ans: '19', ref: 'Table 9.8.4.1 (public: 180 mm max)',
            trap: 'Always round risers <b>up</b>. 18 risers would make each one taller than 180 mm.'
          },
          {
            n: 26, topic: 'Stairs', q: 'What is the actual riser height in inches and mm?',
            chk: [{ l: 'inches', t: 'num', v: 6.902, tol: 0.005 }, { l: 'mm', t: 'num', v: 175.3, tol: 0.2 }],
            steps: [
              { h: 'Total rise ÷ number of risers', calc: ['131.125" × 25.4 = 3 330.6 mm', '3 330.6 ÷ 19 = <b>175.3 mm</b>', '131.125 ÷ 19 = <b>6.90"</b> (key: 6.902)'] },
              write('<b>6.902" / 175.3 mm</b>')
            ],
            ans: '6.902" / 175.3 mm', ref: '131.125" ÷ 19'
          },
          {
            n: 27, topic: 'Stairs', q: 'What is the minimum number of treads between the first and second floor?',
            chk: [{ l: 'treads', t: 'num', v: 18, tol: 0 }],
            steps: [
              { h: 'Treads = risers − 1', t: 'The top "tread" is the second floor itself.', calc: ['19 − 1 = <b>18</b>'] },
              write('<b>18</b>')
            ],
            ans: '18', ref: 'risers − 1'
          },
          {
            n: 28, topic: 'Stairs', q: 'What is the minimum run in inches and mm?',
            chk: [{ l: 'inches', t: 'num', v: 11.024, tol: 0.005 }, { l: 'mm', t: 'num', v: 280, tol: 0.5 }],
            steps: [
              { h: 'Table 9.8.4.1, public stairs', tbl: K.t984(true), t: 'Min run = <b>280 mm</b>.', pg: 33 },
              { h: 'Convert', calc: ['280 ÷ 25.4 = <b>11.024"</b>'] },
              write('<b>11.024" / 280 mm</b>')
            ],
            ans: '11.024" / 280 mm', ref: 'Table 9.8.4.1'
          },
          {
            n: 29, topic: 'Stairs', q: 'What is the minimum tread depth in inches and mm?',
            chk: [{ l: 'inches', t: 'num', v: 11.024, tol: 0.005 }, { l: 'mm', t: 'num', v: 280, tol: 0.5 }],
            steps: [
              read('<b>Run</b> is measured nosing to nosing. <b>Tread depth</b> is the whole board, so it includes the nosing.'),
              { h: 'Tread depth = run + nosing', calc: ['280 + 0 nosing = <b>280 mm</b> (11.024")'], img: 'fig-steps' },
              write('<b>11.024" / 280 mm</b>')
            ],
            ans: '11.024" / 280 mm', ref: 'run + 0" nosing'
          },
          {
            n: 30, topic: 'Stairs', q: 'What is the minimum headroom in inches and mm?',
            chk: [{ l: 'inches', t: 'num', v: 80.709, tol: 0.01 }, { l: 'mm', t: 'num', v: 2050, tol: 0.5 }],
            steps: [
              { h: 'Find it in the code book', idx: [['Stairs', 'headroom, 9.8.2.2.'], ['Headroom clearance', 'stairways, 9.8.2.2.']], pg: 32 },
              { h: 'Read the rule', quote: { ref: '9.8.2.2.(2) and (3)', pg: 32, x: '(2) … the clear height over stairs shall not be less than <mark>2 050 mm</mark>. (3) … the clear height over stairs serving a single dwelling unit … shall not be less than 1 950 mm.' }, t: 'An office is not a dwelling unit → <b>2 050 mm</b>.' },
              { h: 'Convert', calc: ['2 050 ÷ 25.4 = <b>80.709"</b>'] },
              write('<b>80.709" / 2 050 mm</b>')
            ],
            ans: '80.709" / 2050 mm', ref: '9.8.2.2.(2)'
          },
          {
            n: 31, topic: 'Stairs', q: 'What is the drop to the line of flight in inches and mm?',
            chk: [{ l: 'inches', t: 'num', v: 92.334, tol: 0.02 }, { l: 'mm', t: 'num', v: 2345, tol: 1 }],
            steps: [
              read('The <b>drop</b> is the vertical distance from the top of the upper floor down to the line of the stair nosings, at the point where you just get full headroom. It is the headroom <b>plus</b> the thickness of the floor you have to pass under.'),
              { h: 'Floor thickness above the stair', calc: ['finished floor 1"', '+ subfloor ¾"', '+ 2x10 joist 9¼"', '+ gypsum ceiling ⅝"', '= <b>11.625"</b> = 295 mm'], img: 'stair-lesson' },
              { h: 'Add the headroom', calc: ['2 050 + 295 = <b>2 345 mm</b>', '80.709 + 11.625 = <b>92.334"</b>'] },
              write('<b>92.334" / 2 345 mm</b>')
            ],
            ans: '92.334" / 2345 mm', ref: 'headroom + floor assembly'
          },
          {
            n: 32, topic: 'Stairs', q: 'What is the length of the finished opening in inches and mm?',
            chk: [{ l: 'inches', t: 'num', v: 147.48, tol: 0.1 }, { l: 'mm', t: 'num', v: 3746, tol: 2 }],
            steps: [
              read('Similar triangles: the stair goes up one <b>riser</b> for every <b>run</b>. To drop the full 2 345 mm under the floor edge, how far back (horizontally) does the opening need to go?'),
              { h: 'The formula', t: '<span class="formula">Finished opening = drop × run ÷ riser</span>', img: 'stair-step4' },
              { h: 'Do the math', calc: ['2 345 × 280 ÷ 175.3 = <b>3 746 mm</b>', '92.334 × 11.024 ÷ 6.902 = <b>147.48"</b>'] },
              write('<b>147.48" / 3 746 mm</b>')
            ],
            ans: '147.48" / 3746 mm', ref: '(2345 × 280) ÷ 175.3'
          },
          {
            n: 33, topic: 'Stairs', q: 'As a general rule, how much do we add to the length of the finished opening to get the rough opening, in inches and mm?',
            chk: [{ l: 'inches', t: 'num', v: 6, tol: 0 }, { l: 'mm', t: 'num', v: 152.4, tol: 0.5 }],
            steps: [
              { h: 'The course rule', t: 'Add <b>6"</b> (152 mm) to the finished opening for the rough framed opening (room for the finishes around the opening).' },
              write('<b>6" / 152.4 mm</b>')
            ],
            ans: '6" / 152.4 mm', ref: 'course rule'
          },
          {
            n: 34, topic: 'Stairs', q: 'Based upon the previous question, what should we assume for the length of the rough opening in this case, in inches and mm?',
            chk: [{ l: 'inches', t: 'num', v: 153.48, tol: 0.1 }, { l: 'mm', t: 'num', v: 3898, tol: 2 }],
            steps: [
              { h: 'Add 6"', calc: ['3 746 + 152 = <b>3 898 mm</b>', '147.48 + 6 = <b>153.48"</b>'] },
              write('<b>153.48" / 3 898 mm</b>')
            ],
            ans: '153.48" / 3898 mm', ref: 'finished + 6"'
          },
          {
            n: 35, topic: 'Openings in floors', q: 'Length of the header if the length of the stairwell is PERPENDICULAR to the floor joists? in m',
            chk: [{ l: 'm', t: 'num', v: 3.9, tol: 0.02 }],
            steps: [
              read('Headers always run <b>across</b> the joists. If the long side of the stairwell is perpendicular to the joists, the header runs along that long side, so it is as long as the opening.'),
              { h: 'Use the rough opening', calc: ['3 898 mm ≈ <b>3.9 m</b>'], t: 'The stair lesson (Step 8) shows both cases: parallel to the joists → header = rough <i>width</i>; perpendicular → header = rough <i>length</i>.', img: 'stair-step4' },
              write('<b>3.9 m</b>')
            ],
            ans: '3.9 m', ref: 'rough opening length'
          },
          {
            n: 36, topic: 'Openings in floors', q: 'Specifications for the headers if the length of the stairwell is PERPENDICULAR to the floor joists.',
            chk: [{ l: 'header', t: 'mem', v: { na: true } }],
            steps: [
              { h: 'Find it', idx: [['Joists', 'header, 9.23.9.5.']], pg: 166 },
              { h: 'Read the rule', quote: { ref: '9.23.9.5.(2)', pg: 166, x: '(2) The size of header joists <mark>exceeding 3.2 m in length shall be determined by calculations</mark>.' } },
              { h: 'Apply it', calc: ['3.9 m > 3.2 m → <b>engineered</b>'] },
              write('<b>Engineered</b>, Ref. 9.23.9.5.(2)')
            ],
            ans: 'Engineered', ref: '9.23.9.5.(2)'
          },
          {
            n: 37, topic: 'Openings in floors', q: 'Specifications for the trimmers if the length of the stairwell is PERPENDICULAR to the floor joists.',
            chk: [{ l: 'trimmer', t: 'mem', v: { na: true } }],
            steps: [
              { h: 'Find it', idx: [['Joists', 'trimmer, 9.23.9.6.']], pg: 167 },
              { h: 'Read the rule', quote: { ref: '9.23.9.6.(2)', pg: 167, x: '(2) When the <mark>header joist exceeds 2 m in length</mark> the size of the trimmer joists shall be determined by calculations.' } },
              { h: 'Apply it', calc: ['header 3.9 m > 2 m → <b>engineered</b>'] },
              write('<b>Engineered</b>, Ref. 9.23.9.6.(2)')
            ],
            ans: 'Engineered', ref: '9.23.9.6.(2)'
          }
        ]
      }
    ]
  });
})();
