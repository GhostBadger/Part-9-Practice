/* ===== Assignment 1 (F25) – step-by-step walkthroughs ===== */
(function () {
  const K = ASG.K;
  const read = (t) => ({ h: 'Read the question', t });
  const write = (t) => ({ h: 'Write the answer', t });

  ASG.sets.push({
    id: 'a1', code: 'A1', title: 'Assignment 1', order: 2, sub: 'Code lookups · floor joists · floor beams · detail sketch',
    src: 'A1 - F25 - Answers + A1 Helpful Hints',
    groups: [
      /* ------------------------------------------------------------------ */
      {
        title: 'Code lookups (Q1–20)', qs: [
          {
            n: 1, topic: 'Code lookup', q: 'Under Part 9, what is the maximum clear span of any structural member (m)? Reference?',
            chk: [{ l: 'm', t: 'num', v: 12.2, tol: 0.05 }],
            steps: [
              read('Key words: <b>Part 9</b>, <b>maximum clear span</b>, <b>any structural member</b>. It is asking for the biggest span Part 9 allows for anything. That is a limit on what Part 9 covers, so it lives in <b>Section 9.4 Structural Requirements</b>, near the front of Part 9.'),
              { h: 'Find it in the code book', t: 'Index → look up the subject, then flip to the Article.', idx: [['Structural design', 'housing and small buildings, 9.4.']], pg: 12, tip: 'Worth a tab: page 12 also has the snow load formula (9.4.2.2.).' },
              { h: 'Read the rule', t: 'Article 9.4.2.1. "Application" lists when Part 9 structural rules apply. Read down the lettered clauses until you hit clear span.', quote: { ref: '9.4.2.1.(1)(c)', pg: 12, x: '(1) This Subsection applies to light-frame construction whose wall, floor and roof planes are generally comprised of frames of small repetitive structural members, and where … (c) <mark>the clear span of any structural member does not exceed 12.2 m</mark>,' } },
              { h: 'Build the reference', t: 'Article 9.4.2.1. → Sentence (1) → Clause (c).', rule: 'ref' },
              write('<b>12.2 m</b>, Ref. <b>9.4.2.1.(1)(c)</b>')
            ],
            ans: '12.2 m', ref: '9.4.2.1.(1)(c)',
            real: 'Anything longer than 12.2 m (40\') is outside Part 9 and needs an engineer (Part 4).'
          },
          {
            n: 2, topic: 'Code lookup', q: 'What is the minimum size of a sill plate (mm)? Reference?',
            chk: [{ l: 'mm × mm', t: 'nums', v: [38, 89] }],
            steps: [
              read('A <b>sill plate</b> is the board bolted to the top of the foundation wall. The floor joists sit on it. The question wants its minimum size in mm.'),
              { h: 'Find it in the code book', idx: [['Sill plates', 'size, 9.23.7.1.']], pg: 164 },
              { h: 'Read the rule', quote: { ref: '9.23.7.1.(1)', pg: 164, x: '(1) Where sill plates provide bearing for the floor system, they shall be <mark>not less than 38 mm by 89 mm</mark> material.' } },
              { h: 'Translate it', t: '38 × 89 mm is a <b>2x4</b>.', rule: 'sizes' },
              write('<b>38 × 89 mm</b>, Ref. <b>9.23.7.1.(1)</b>')
            ],
            ans: '38 × 89 mm (a 2x4)', ref: '9.23.7.1.(1)'
          },
          {
            n: 3, topic: 'Code lookup', q: 'What is the minimum diameter and spacing of sill plate anchor bolts? Reference?',
            chk: [{ l: 'diameter (mm), spacing (m)', t: 'nums', v: [12.7, [2.4, 2400]] }],
            steps: [
              read('Two answers: the bolt <b>diameter</b> and the bolt <b>spacing</b>. Anchor bolts hold the sill plate (and the house) down to the foundation. In code words that is <b>anchorage</b>.'),
              { h: 'Find it in the code book', idx: [['Framing', 'anchorage, 9.23.6.'], ['Lateral loads', 'anchorage, 9.23.6.1.']], pg: 162 },
              { h: 'Read the rule', quote: { ref: '9.23.6.1.(2)(b)', pg: 162, x: '(2) Except as provided in Sentences (3) to (6), anchorage shall be provided by (a) embedding the ends of the first floor joists in concrete, or (b) fastening the sill plate to the foundation with <mark>not less than 12.7 mm diam anchor bolts spaced not more than 2.4 m o.c.</mark>' } },
              { h: 'Translate it', t: '12.7 mm = ½". 2.4 m = 2 400 mm ≈ 7\'-10½".' },
              write('<b>12.7 mm (½") diameter @ 2.4 m OC max</b>, Ref. <b>9.23.6.1.(2)(b)</b>')
            ],
            ans: '12.7 mm diameter, 2.4 m OC', ref: '9.23.6.1.(2)(b)',
            trap: 'It is a <b>maximum</b> spacing. If you convert, don\'t round up to 8\' (that is 2 438 mm, over the limit). The detail sketch in Q44 labels it "2.4 m (8\')"; keep the metric number as the real answer.'
          },
          {
            n: 4, topic: 'Code lookup', q: 'What is the minimum end bearing required for a W150x22 beam in a beam pocket? (mm) Reference?',
            chk: [{ l: 'mm', t: 'num', v: 89, tol: 0.5 }],
            steps: [
              read('<b>End bearing</b> = how much of the beam end must sit on its support (here, the concrete beam pocket). W150x22 is a steel beam, but the rule is the same for any floor beam.'),
              { h: 'Find it in the code book', idx: [['Beams', 'bearing, 9.23.8.1.']], pg: 164 },
              { h: 'Read the rule', quote: { ref: '9.23.8.1.(1)', pg: 164, x: '(1) Beams shall have even and level bearing and the bearing at end supports shall be <mark>not less than 89 mm long</mark>, except as stated in the notes to Span Tables 9.23.4.2.-H to 9.23.4.2.-K.' } },
              { h: 'Check the exception', t: 'The exception only points to the wood beam tables H–K. A steel beam is not in those tables, so the plain 89 mm applies.' },
              write('<b>89 mm</b> (3½"), Ref. <b>9.23.8.1.(1)</b>')
            ],
            ans: '89 mm', ref: '9.23.8.1.(1)',
            trap: 'Don\'t mix it up with joists and rafters (38 mm, 9.23.14.3.) or wood lintels (38 / 76 mm, table note). Beams = 89.'
          },
          {
            n: 5, topic: 'Holes & notches', q: 'Done Right Plumbing drilled a 3" diameter hole at mid-span and mid-depth of a 2x12 SPF#2 floor joist spanning 15\'-6". Is this OK?',
            chk: [{ t: 'yn', v: 'no' }],
            steps: [
              read('A <b>hole</b> (drilled, not a notch) in a <b>2x12</b> floor joist spanning <b>15\'-6"</b>. The hole is <b>3"</b>. Two checks: is the joist bigger than it needs to be (oversized)? Then the hole rule.'),
              { h: 'Convert the span', calc: ['15\'-6" = 15 × 12 + 6 = <b>186"</b>', '186" × 0.0254 = <b>4.72 m</b>'] },
              { h: 'Is the joist oversized? Check Table 9.23.4.2-A', t: 'Look for the smallest joist that can span 4.72 m in <i>any</i> column. Every 2x10 value (highlighted row) is below 4.72; the best is 4.60. So <b>2x12 is the smallest joist that works</b>. It is not oversized, so there is no spare depth for a hole.', tbl: { id: 'TA', row: 3, rowPath: true, span: 4.72 }, pg: 281 },
              { h: 'Find the hole rule', idx: [['Framing', 'drilling, 9.23.5.1.'], ['Framing', 'notching and drilling, 9.23.5.']], pg: 162 },
              { h: 'Read the rule', quote: { ref: '9.23.5.1.(1)', pg: 162, x: '(1) Holes drilled in roof, floor or ceiling framing members shall be <mark>not larger than one-quarter the depth of the member</mark> and shall be located not less than 50 mm from the edges, unless the depth of the member is increased by the size of the hole.' } },
              { h: 'Do the math', calc: ['2x12 actual depth = <b>11¼"</b>', '¼ × 11.25" = <b>2.81"</b> max hole', '3" > 2.81" → <b>too big</b>'], t: 'Mid-depth is fine for the 50 mm edge distance. The size is what fails.' },
              write('<b>No.</b> Table 9.23.4.2-A: the joist is not oversized, so 9.23.5.1.(1) applies. Max hole = ¼ × 11¼" = 2.81" < 3".')
            ],
            ans: 'No', ref: 'Table 9.23.4.2-A + 9.23.5.1.(1)',
            real: 'If the joist <i>were</i> oversized (say a 2x8 would do), the code lets you drill as long as the extra depth covers the hole. Engineered I-joists have their own hole charts from the maker.'
          },
          {
            n: 6, topic: 'Holes & notches', q: 'Done Right Electric (a sister company) notched the bottom of a 2x10 SPF#2 floor joist which spans 14\'-3" to install an octagon box to hang a chandelier. Is this OK?',
            chk: [{ t: 'yn', v: 'no' }],
            steps: [
              read('A <b>notch</b> in the <b>bottom</b> of a <b>2x10</b> joist spanning <b>14\'-3"</b>. Same two checks: oversized? Then the notch rule.'),
              { h: 'Convert the span', calc: ['14\'-3" = 14 × 12 + 3 = <b>171"</b>', '171" × 0.0254 = <b>4.34 m</b>'] },
              { h: 'Is the joist oversized? Table 9.23.4.2-A', t: 'Every 2x8 value (highlighted row) is below 4.34 m; the best is 3.99. So the <b>2x10 is the smallest joist that works</b> → not oversized.', tbl: { id: 'TA', row: 2, rowPath: true, span: 4.34 }, pg: 281 },
              { h: 'Find the notch rule', idx: [['Notching of framing members', '9.23.5.2.']], pg: 162 },
              { h: 'Read the rule', quote: { ref: '9.23.5.2.(1)', pg: 162, x: '(1) Floor, roof and ceiling framing members are permitted to be notched provided <mark>the notch is located on the top of the member</mark> within half the joist depth from the edge of bearing and is <mark>not deeper than one-third the joist depth</mark>, unless the depth of the member is increased by the size of the notch.' } },
              { h: 'Apply it', t: 'Notches are only allowed on the <b>top</b>, near the support. This one is on the <b>bottom</b>, so it fails no matter how small it is.' },
              write('<b>No.</b> Table 9.23.4.2-A: the joist is not oversized, so 9.23.5.2.(1) applies (notches on top only, within ½ depth of the bearing, max ⅓ depth).')
            ],
            ans: 'No', ref: 'Table 9.23.4.2-A + 9.23.5.2.(1)',
            real: 'The bottom edge of a joist is in tension. Cutting it near mid-span is the worst place to weaken it. Hang the box from blocking between the joists instead.'
          },
          {
            n: 7, topic: 'Cantilevers', q: 'How far can you cantilever a 2x6 floor joist supporting a roof (mm)?',
            chk: [{ t: 'pick', v: 'N/A', opts: ['200 mm', '400 mm', '600 mm', 'N/A'] }],
            steps: [
              read('<b>Cantilever</b> = the joist sticks out past its support. <b>Supporting a roof</b> = there is a wall with roof load on the end.'),
              { h: 'Find it in the code book', idx: [['Joists', 'cantilevered, 9.23.9.9.'], ['Floors', 'cantilevered, 9.23.9.9.']], pg: 167 },
              { h: 'Read the rule', quote: { ref: '9.23.9.9.(1)', pg: 167, x: '(1) Floor joists supporting roof loads shall not be cantilevered more than <mark>400 mm</mark> beyond their supports where <mark>38 mm by 184 mm</mark> joists are used and not more than <mark>600 mm</mark> beyond their supports where <mark>38 mm by 235 mm or larger</mark> joists are used.' } },
              { h: 'Apply it', t: 'A 2x6 is 38 × 140. The rule only lists 38 × 184 (2x8) and 38 × 235 or bigger. A 2x6 is not allowed to cantilever under a roof load.', rule: 'sizes' },
              write('<b>N/A</b> (not permitted), Ref. <b>9.23.9.9.(1)</b>')
            ],
            ans: 'N/A', ref: '9.23.9.9.(1)'
          },
          {
            n: 8, topic: 'Bridging', q: 'How many rows of bridging will you need in a floor joist clear spanning 15 feet?',
            chk: [{ l: 'rows', t: 'num', v: 2, tol: 0 }],
            steps: [
              read('<b>Bridging</b> = the X-braces between joists. The question wants how many <b>rows</b> across a <b>15\'</b> span.'),
              { h: 'Find it in the code book', idx: [['Bridging floor joists', '9.23.9.4.'], ['Joists', 'strapping and bridging, 9.23.9.4.']], pg: 166 },
              { h: 'Read the rule', quote: { ref: '9.23.9.4.(2)', pg: 166, x: '(2) Where bridging is specified in Span Table 9.23.4.2.-A, it shall consist of not less than 19 mm by 64 mm or 38 mm by 38 mm cross bridging located <mark>not more than 2 100 mm from each support or other rows of bridging</mark>.' } },
              { h: 'Do the math', calc: ['15\' = 180" × 0.0254 = <b>4.572 m</b>', '4.572 ÷ 2.1 = 2.18 → round <b>up</b> = <b>3 gaps</b>', 'rows = gaps − 1 = <b>2 rows</b>', 'check: 4.572 ÷ 3 = 1.52 m per gap ≤ 2.1 ✓'], t: 'Picture it: support | gap | row | gap | row | gap | support. Two rows make three gaps.' },
              write('<b>2 rows</b>, Ref. <b>9.23.9.4.(2)</b>')
            ],
            ans: '2', ref: '9.23.9.4.(2)',
            trap: 'One row would leave two gaps of 2.29 m each. That is over 2.1 m, so 1 row fails.'
          },
          {
            n: 9, topic: 'Wall offsets', q: 'In a 3 storey house, how far can the interior bearing wall on the first floor be offset from the interior bearing wall in the basement (mm)?',
            chk: [{ l: 'mm', t: 'num', v: 600, tol: 0.5 }],
            steps: [
              read('The first floor bearing wall sits on the floor joists, a little to one side of the basement wall (the joist support). How far off can it be? First ask: <b>does that wall hold up a floor?</b> In a 3-storey house, the first floor wall carries the 2nd and 3rd floors, so <b>yes</b>.'),
              { h: 'Find it in the code book', idx: [['Joists', 'supporting walls, 9.23.9.8.']], pg: 167 },
              { h: 'Read the rule', quote: { ref: '9.23.9.8.(5)', pg: 167, x: '(5) Unless the joist size is designed to support such loads, loadbearing interior walls at right angles to floor joists shall be located (a) not more than 900 mm from the joist support where the wall does not support a floor, and (b) <mark>not more than 600 mm from the joist support where the wall supports one or more floors</mark>.' }, img: 'wall-offset' },
              write('<b>600 mm</b>, Ref. <b>9.23.9.8.(5)(b)</b>')
            ],
            ans: '600 mm', ref: '9.23.9.8.(5)(b)',
            trap: 'The top-floor wall only holds the roof/ceiling, so it gets the 900 mm limit (see A2 Q9).'
          },
          {
            n: 10, topic: 'Cantilevers', q: 'What is the minimum backspan for a 2x10 floor joist cantilevered 21" past a 2x6 wall, supporting a roof (inches)?',
            chk: [{ l: 'inches', t: 'num', v: 126, tol: 0.5 }],
            steps: [
              read('<b>Backspan</b> = how far the joist runs back inside the house from the support. A cantilever needs a long backspan so it doesn\'t tip.'),
              { h: 'First, is 21" even allowed?', t: '9.23.9.9.(1): a 2x10 (38 × 235) can cantilever up to <b>600 mm</b> under a roof. 21" × 25.4 = <b>533 mm</b> ≤ 600 ✓.', pg: 167 },
              { h: 'Read the backspan rule', quote: { ref: '9.23.9.9.(3)', pg: 167, x: '(3) … the tail joists in the cantilevered portion shall extend inward away from the cantilever support a distance equal to <mark>not less than 6 times the length of the cantilever</mark>, and shall be end nailed to an interior doubled header joist …' }, img: 'cantilever' },
              { h: 'Do the math', calc: ['backspan = 6 × 21" = <b>126"</b>'] },
              write('<b>126"</b> (10\'-6"), Ref. <b>9.23.9.9.(3)</b>')
            ],
            ans: '126"', ref: '9.23.9.9.(3)'
          },
          {
            n: 11, topic: 'Cantilevers', q: 'What length of floor joist would you order for the previous question (feet)?',
            chk: [{ l: 'feet', t: 'num', v: 14, tol: 0 }],
            steps: [
              read('The joist runs the whole way: backspan inside + across the wall + the cantilever outside.'),
              { h: 'Add the three pieces', calc: ['backspan 126" + 2x6 wall 5½" + cantilever 21"', '= <b>152½"</b>', '152.5 ÷ 12 = 12.7\' = <b>12\'-8½"</b>'] },
              { h: 'Round up to a stock length', t: '12\'-8½" is longer than 12\', so the next length you can buy is <b>14\'</b>.', rule: 'order' },
              write('<b>14\'</b>')
            ],
            ans: '14\'', ref: '126" + 5.5" + 21" = 152.5" = 12\'-8½" → 14\'',
            trap: 'Don\'t forget the 5½" wall in the middle. A 2x6 wall is 5½" thick.'
          },
          {
            n: 12, topic: 'Openings in floors', q: 'If a 2x10 SPF#2 header in a floor is 50 inches long, how many plies should it be?',
            chk: [{ l: 'plies', t: 'num', v: 2, tol: 0 }],
            steps: [
              read('A <b>header</b> joist runs across the end of a floor opening (stairwell) and holds up the cut-off tail joists. <b>Plies</b> = how many boards nailed together.'),
              { h: 'Find it in the code book', idx: [['Joists', 'header, 9.23.9.5.']], pg: 166 },
              { h: 'Read the rule', quote: { ref: '9.23.9.5.(1)', pg: 166, x: '(1) Header joists around floor openings shall be <mark>doubled when they exceed 1.2 m</mark> in length.' } },
              { h: 'Do the math', calc: ['50" × 25.4 = <b>1 270 mm</b> = 1.27 m', '1.27 m > 1.2 m → <b>doubled</b>', '(not over 3.2 m, so no engineering needed: 9.23.9.5.(2))'] },
              write('<b>2 plies</b>, Ref. <b>9.23.9.5.(1)</b>')
            ],
            ans: '2', ref: '9.23.9.5.(1)'
          },
          {
            n: 13, topic: 'Openings in floors', q: 'If a 2x10 SPF#2 header in a floor is 50 inches long, how many plies should the trimmers be?',
            chk: [{ l: 'plies', t: 'num', v: 2, tol: 0 }],
            steps: [
              read('<b>Trimmers</b> are the full-length joists on the sides of the opening that hold up the headers. The trimmer rule is based on the <b>header length</b>, not the trimmer length.'),
              { h: 'Find it in the code book', idx: [['Joists', 'trimmer, 9.23.9.6.']], pg: 167 },
              { h: 'Read the rule', quote: { ref: '9.23.9.6.(1)', pg: 167, x: '(1) Trimmer joists around floor openings shall be <mark>doubled when the length of the header joist exceeds 800 mm</mark>.' } },
              { h: 'Do the math', calc: ['header = 50" = 1 270 mm', '1 270 > 800 → <b>doubled</b>', '(not over 2 m, so no engineering: 9.23.9.6.(2))'] },
              write('<b>2 plies</b>, Ref. <b>9.23.9.6.(1)</b>')
            ],
            ans: '2', ref: '9.23.9.6.(1)',
            trap: 'Two different trigger lengths: headers double over <b>1.2 m</b>, trimmers double when the header is over <b>800 mm</b>. Engineering: header over 3.2 m, trimmers when the header is over 2 m.'
          },
          {
            n: 14, topic: 'Cantilevers', q: 'How far can you cantilever a 2x8 floor joist supporting a roof load (mm)?',
            chk: [{ l: 'mm', t: 'num', v: 400, tol: 0.5 }],
            steps: [
              read('Same rule as Q7. A 2x8 is <b>38 × 184</b>.'),
              { h: 'Find it', idx: [['Joists', 'cantilevered, 9.23.9.9.']], pg: 167 },
              { h: 'Read the rule', quote: { ref: '9.23.9.9.(1)', pg: 167, x: '(1) Floor joists supporting roof loads shall not be cantilevered more than <mark>400 mm</mark> beyond their supports where <mark>38 mm by 184 mm</mark> joists are used …' } },
              write('<b>400 mm</b>, Ref. <b>9.23.9.9.(1)</b>')
            ],
            ans: '400 mm', ref: '9.23.9.9.(1)'
          },
          {
            n: 15, topic: 'Cantilevers', q: 'How far can you cantilever a 2x10 floor joist supporting a roof load (mm)?',
            chk: [{ l: 'mm', t: 'num', v: 600, tol: 0.5 }],
            steps: [
              read('A 2x10 is <b>38 × 235</b>.'),
              { h: 'Read the rule', quote: { ref: '9.23.9.9.(1)', pg: 167, x: '… and not more than <mark>600 mm</mark> beyond their supports where <mark>38 mm by 235 mm or larger</mark> joists are used.' } },
              { h: 'Memory hook', t: '2x6 → N/A · 2x8 → 400 · 2x10 and 2x12 → 600.' },
              write('<b>600 mm</b>, Ref. <b>9.23.9.9.(1)</b>')
            ],
            ans: '600 mm', ref: '9.23.9.9.(1)'
          },
          {
            n: 16, topic: 'Nailing', q: 'How many 3.25" end nails are required to fasten a tail joist to a header joist around a floor opening?',
            chk: [{ l: 'nails', t: 'num', v: 5, tol: 0 }],
            steps: [
              read('Nail length is given in inches. The code table is in mm, so convert first: <b>3.25" × 25.4 = 82.6 mm</b> → the <b>82 mm</b> row.'),
              { h: 'Find it in the code book', idx: [['Nailing', 'framing, 9.23.3.4.']], pg: 157, t: 'Article 9.23.3.4. sends you to <b>Table 9.23.3.4. Nailing for Framing</b> on page 157.' },
              { h: 'Read the table row', quote: { ref: 'Table 9.23.3.4.', pg: 157, x: 'Tail joist to adjacent header joist (end nailed) around openings · <mark>82 mm → 5</mark> · 101 mm → 3' } },
              write('<b>5 nails</b>, Ref. <b>Table 9.23.3.4.</b>')
            ],
            ans: '5', ref: 'Table 9.23.3.4.'
          },
          {
            n: 17, topic: 'Nailing', q: 'How many 4" end nails are required to fasten a header joist to a trimmer joist around a floor opening?',
            chk: [{ l: 'nails', t: 'num', v: 3, tol: 0 }],
            steps: [
              read('<b>4" × 25.4 = 101.6 mm</b> → the <b>101 mm</b> nail line. Longer nails = fewer nails.'),
              { h: 'Read the table row', quote: { ref: 'Table 9.23.3.4.', pg: 157, x: 'Each header joist to adjacent trimmer joist (end nailed) around openings · 82 mm → 5 · <mark>101 mm → 3</mark>' } },
              write('<b>3 nails</b>, Ref. <b>Table 9.23.3.4.</b>')
            ],
            ans: '3', ref: 'Table 9.23.3.4.'
          },
          {
            n: 18, topic: 'Stairs', q: 'The height from finished floor to finished floor is 12\'-6". Is an intermediate landing required in the stairwell?',
            chk: [{ t: 'yn', v: 'yes' }],
            steps: [
              read('One flight of stairs can only climb so high before you need a landing part way up. Compare the floor-to-floor height to that limit.'),
              { h: 'Find it in the code book', idx: [['Stairs', 'height of, 9.8.3.3.'], ['Landings', 'height between, 9.8.3.3.']], pg: 32 },
              { h: 'Read the rule', quote: { ref: '9.8.3.3.(1)', pg: 32, x: '(1) The vertical height of any flight of stairs <mark>shall not exceed 3.7 m</mark>.' } },
              { h: 'Do the math', calc: ['12\'-6" = 150"', '150 × 25.4 = <b>3 810 mm</b> = 3.81 m', '3.81 m > 3.7 m → <b>landing needed</b>'], t: 'The stair lesson does the same check in its Step 2.', img: 'stair-step2' },
              write('<b>Yes</b>, Ref. <b>9.8.3.3.(1)</b> (3.81 m > 3.7 m)')
            ],
            ans: 'Yes', ref: '9.8.3.3.(1)'
          },
          {
            n: 19, topic: 'Lintels', q: 'What is the minimum end bearing for 3.5 m wood lintel (mm)',
            chk: [{ l: 'mm', t: 'num', v: 76, tol: 0.5 }],
            steps: [
              read('A <b>lintel</b> is the beam over a door or window. End bearing = how much sits on the studs at each end.'),
              { h: 'Find it in the code book', idx: [['Lintels', 'size, 9.23.12.3.']], pg: 322, t: '9.23.12.3. points you to the lintel tables. The SPF table is <b>Table 9.23.12.3-C</b> on page 322. The answer is in the <b>notes under the table</b>.' },
              { h: 'Read the note', quote: { ref: 'Table 9.23.12.3-C, Note (4)', pg: 322, x: '(4) For ends of lintels fully supported by walls, provide minimum bearing length of 38 mm for lintel spans up to 3 m, or <mark>minimum bearing length of 76 mm for lintel spans greater than 3 m</mark>.' } },
              { h: 'Apply it', t: '3.5 m > 3 m → <b>76 mm</b>. That is two 38 mm trimmer studs at each end.' },
              write('<b>76 mm</b>, Ref. <b>Table 9.23.12.3-C, Note (4)</b>')
            ],
            ans: '76 mm', ref: 'Footnotes, Table 9.23.12.3-C'
          },
          {
            n: 20, topic: 'Lintels', q: 'What is the minimum end bearing for 1.2 m wood lintel (mm)',
            chk: [{ l: 'mm', t: 'num', v: 38, tol: 0.5 }],
            steps: [
              read('Same note as Q19. 1.2 m is not over 3 m.'),
              { h: 'Read the note', quote: { ref: 'Table 9.23.12.3-C, Note (4)', pg: 322, x: '(4) … provide <mark>minimum bearing length of 38 mm for lintel spans up to 3 m</mark>, or minimum bearing length of 76 mm for lintel spans greater than 3 m.' } },
              write('<b>38 mm</b> (one trimmer stud), Ref. <b>Table 9.23.12.3-C, Note (4)</b>')
            ],
            ans: '38 mm', ref: 'Footnotes, Table 9.23.12.3-C'
          }
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        title: 'House in Kitchener: wall heights (Q21–22)',
        given: ['2 storey house, full basement measuring 32\' x 40\'', 'centre bearing wall', 'gable roof trusses spanning 32\' (roof does not have an overhang)', 'attic not accessible by a stairway', '9\' walls first floor', '8\' walls second floor', '2x12 joists second floor / bridging only / 5/8" T&G plywood', 'in Kitchener'],
        qs: [
          {
            n: 21, topic: 'Wall heights', q: 'Before the drywall is installed, what is the height of the walls on the first floor? (inches / mm)',
            chk: [{ l: 'inches', t: 'num', v: 109.125, tol: 0.02 }, { l: 'mm', t: 'num', v: 2772, tol: 1.5 }],
            steps: [
              read('First floor walls are <b>9\'</b> (from the Given list). "Before drywall" means the framed wall height, which is a little taller than 9\'.'),
              { h: 'Use the wall-height rule', t: 'This is the post-it at Table 9.23.10.1 (page 168).', rule: 'wallH', img: 'wall-heights' },
              { h: 'Do the math', calc: ['9\' = 108"', '108 + 1 1/8 = <b>109.125"</b> (9\'-1 1/8")', '109.125 × 25.4 = 2 771.8 → <b>2 772 mm</b>'] },
              write('<b>109.125" / 2 772 mm</b>')
            ],
            ans: '109.125" / 2772 mm', ref: 'Post-it at Table 9.23.10.1'
          },
          {
            n: 22, topic: 'Wall heights', q: 'Before the drywall is installed, what is the height of the walls on the second floor? (inches / mm)',
            chk: [{ l: 'inches', t: 'num', v: 97.125, tol: 0.02 }, { l: 'mm', t: 'num', v: 2467, tol: 1.5 }],
            steps: [
              read('Second floor walls are <b>8\'</b>.'),
              { h: 'Do the math', calc: ['8\' = 96"', '96 + 1 1/8 = <b>97.125"</b> (8\'-1 1/8")', '97.125 × 25.4 = 2 467.0 → <b>2 467 mm</b>'], rule: 'wallH' },
              write('<b>97.125" / 2 467 mm</b>')
            ],
            ans: '97.125" / 2467 mm', ref: 'Post-it at Table 9.23.10.1'
          }
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        title: 'Shallowest floor joists (Q23–28)',
        given: ['The first storey of a Part 9 building has SPF#2 floor joists of different spans.', 'Choose the shallowest joist at 16" OC with bridging for each. General Cases.'],
        intro: 'Every one of these uses the same column of Table 9.23.4.2-A (page 281): <b>With bridging · 400 mm (16")</b>. Only the span changes.',
        qs: [
          {
            n: 23, topic: 'Floor joists', q: '11\'-6"', chk: [{ l: 'joist', t: 'mem', v: { size: '2x8' } }],
            steps: [
              read('Span <b>11\'-6"</b>, joists at <b>16" OC</b>, <b>with bridging</b>, General Cases, SPF No.1/No.2.'),
              { h: 'Convert the span', calc: ['11\'-6" = 11 × 12 + 6 = <b>138"</b>', '138 × 0.0254 = <b>3.51 m</b>'] },
              { h: 'Find the table', t: 'Index → Joists → spans → Span Tables 9.23.4.2. Floor joists are <b>Table 9.23.4.2-A</b> (pages 280–281). SPF No.1/No.2 is on page <b>281</b>.', pg: 281, idx: [['Spans', 'wood, rafters, joists and beams, 9.23.4.2.']] },
              { h: 'Go down the column', t: 'Column: <b>With bridging, 400 mm</b>. Go down until a value is ≥ 3.51: 2x4 1.81 ✗ · 2x6 2.85 ✗ · <b>2x8 3.58 ✓</b>.', tbl: K.joist(3.51, 'bridg', 16) },
              write('<b>38 × 184 (2x8)</b>')
            ],
            ans: '38 × 184 (2x8)', ref: 'Table 9.23.4.2-A'
          },
          {
            n: 24, topic: 'Floor joists', q: '5\'-11"', chk: [{ l: 'joist', t: 'mem', v: { size: '2x4' } }],
            steps: [
              { h: 'Convert the span', calc: ['5\'-11" = 5 × 12 + 11 = <b>71"</b>', '71 × 0.0254 = <b>1.80 m</b>'] },
              { h: 'Go down the column', t: 'With bridging, 400 mm: <b>2x4 1.81 ✓</b> (1.81 ≥ 1.80, just).', tbl: K.joist(1.8, 'bridg', 16) },
              write('<b>38 × 89 (2x4)</b>')
            ],
            ans: '38 × 89 (2x4)', ref: 'Table 9.23.4.2-A',
            trap: 'Very close: 1.80 vs 1.81. Keep 2 decimals and compare carefully.'
          },
          {
            n: 25, topic: 'Floor joists', q: '13\'-4"', chk: [{ l: 'joist', t: 'mem', v: { size: '2x10' } }],
            steps: [
              { h: 'Convert the span', calc: ['13\'-4" = 13 × 12 + 4 = <b>160"</b>', '160 × 0.0254 = <b>4.06 m</b>'] },
              { h: 'Go down the column', t: '2x8 3.58 ✗ · <b>2x10 4.17 ✓</b>', tbl: K.joist(4.06, 'bridg', 16) },
              write('<b>38 × 235 (2x10)</b>')
            ],
            ans: '38 × 235 (2x10)', ref: 'Table 9.23.4.2-A'
          },
          {
            n: 26, topic: 'Floor joists', q: '15\'-5"', chk: [{ l: 'joist', t: 'mem', v: { size: '2x12' } }],
            steps: [
              { h: 'Convert the span', calc: ['15\'-5" = 15 × 12 + 5 = <b>185"</b>', '185 × 0.0254 = <b>4.70 m</b>'] },
              { h: 'Go down the column', t: '2x10 4.17 ✗ · <b>2x12 4.71 ✓</b>', tbl: K.joist(4.7, 'bridg', 16) },
              write('<b>38 × 286 (2x12)</b>')
            ],
            ans: '38 × 286 (2x12)', ref: 'Table 9.23.4.2-A'
          },
          {
            n: 27, topic: 'Floor joists', q: '9\'-2"', chk: [{ l: 'joist', t: 'mem', v: { size: '2x6' } }],
            steps: [
              { h: 'Convert the span', calc: ['9\'-2" = 9 × 12 + 2 = <b>110"</b>', '110 × 0.0254 = <b>2.79 m</b>'] },
              { h: 'Go down the column', t: '2x4 1.81 ✗ · <b>2x6 2.85 ✓</b>', tbl: K.joist(2.79, 'bridg', 16) },
              write('<b>38 × 140 (2x6)</b>')
            ],
            ans: '38 × 140 (2x6)', ref: 'Table 9.23.4.2-A'
          },
          {
            n: 28, topic: 'Floor joists', q: 'Which depth of joist must you specify for the entire floor?',
            chk: [{ l: 'joist', t: 'mem', v: { size: '2x12' } }],
            steps: [
              read('One floor gets <b>one joist depth</b>. The subfloor has to be flat, so every joist must be the same depth.'),
              { h: 'Pick the deepest one you found', t: 'Q23–27 gave 2x8, 2x4, 2x10, <b>2x12</b>, 2x6. The deepest (the 15\'-5" span) controls.' },
              write('<b>38 × 286 (2x12)</b> for the whole floor')
            ],
            ans: '38 × 286 (2x12)', ref: 'same depth for the whole floor',
            real: 'Same idea in the review keys: the joist on the other side of a beam must match the depth (mandatory) and should match the spacing (preferred).'
          }
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        title: 'Floor beam 1 (Q29–33)',
        given: ['A floor beam sits on columns spaced 11\'-10" OC.', 'The beam supports floor joists on one storey only', 'The joists on 1 side of the beam are 10\'-6", the joists on the other side are 9\'-1"', 'Column width = 100mm'],
        intro: 'The teacher wrote a "Helpful Hints" sheet for exactly this beam. Its marked-up tables are shown in the steps.',
        qs: [
          {
            n: 29, topic: 'Floor beams', q: 'What is the supported joist length (feet and metres)?',
            chk: [{ l: 'feet', t: 'num', v: 9.79, tol: 0.02, unit: 'ft' }, { l: 'metres', t: 'num', v: 2.98, tol: 0.015 }],
            steps: [
              read('The beam holds up <b>half</b> of the joists on each side. Supported length = half of the two joist spans added together.'),
              { h: 'The rule', rule: 'supLen' },
              { h: 'Do the math', calc: ['10\'-6" + 9\'-1" = <b>19\'-7"</b>', '19\'-7" = 19 + 7/12 = 19.583\'', '19.583 ÷ 2 = <b>9.79\'</b>', '9.79 × 0.3048 = <b>2.98 m</b>'] },
              write('<b>9.79\' / 2.98 m</b>. In the tables use the <b>3.0</b> row.')
            ],
            ans: '9.79\' / 2.98 m', ref: 'Note (3) to Tables 9.23.4.2-H to K'
          },
          {
            n: 30, topic: 'Floor beams', q: 'What is the clear span of the beam (feet and metres)?',
            chk: [{ l: 'feet', t: 'num', v: 11.5, tol: 0.02, unit: 'ft' }, { l: 'metres', t: 'num', v: 3.51, tol: 0.015 }],
            steps: [
              read('Columns are <b>11\'-10" OC</b> (centre to centre). The beam only spans the gap between column faces.'),
              { h: 'The rule', rule: 'clearSpan' },
              { h: 'Do the math', calc: ['11\'-10" − 4" = <b>11\'-6"</b> = 11.5\'', '11.5 × 0.3048 = 3.505 → <b>3.51 m</b>'] },
              write('<b>11.5\' / 3.51 m</b>. This is the span you look for in the table.')
            ],
            ans: '11.5\' / 3.51 m', ref: 'Part 9 column = 100 mm'
          },
          {
            n: 31, topic: 'Floor beams', q: 'Size of the shallowest built-up SPF #2 floor beam?',
            chk: [{ l: 'beam', t: 'mem', v: { size: '2x10', plies: 3 } }],
            steps: [
              read('<b>Built-up</b> = several 2x boards nailed together. One storey of joists → <b>Table 9.23.4.2-H</b> (page 295).', ),
              { h: 'Pick the table', rule: 'storeys' },
              { h: 'Find the row', t: 'SPF block, grade <b>No. 1 and No. 2</b> (skip the Select Structural rows above it). Supported length 2.98 → row <b>3.0</b>.', pg: 295 },
              { h: 'Go across the row', t: 'Move right until the first value ≥ 3.51: 3-2x8 2.85 ✗ · 4-2x8 3.14 ✗ · 5-2x8 3.38 ✗ · <b>3-2x10 3.52 ✓</b>. Then go up to the top of that column to read the size.', tbl: K.beam('TH', 3.51, 2.98) },
              { h: 'The teacher\'s own marked-up table', img: 'hint-tH' },
              write('<b>3 - 38 × 235</b> (3-ply 2x10)')
            ],
            ans: '3 - 38 × 235', ref: 'Table 9.23.4.2-H',
            trap: 'The columns go from shallow to deep (2x8s, then 2x10s, then 2x12s), so the <b>first</b> one that works is the shallowest.'
          },
          {
            n: 32, topic: 'Floor beams', q: 'Size of the shallowest glue laminated 20f-E floor beam?',
            chk: [{ l: 'beam', t: 'mem', v: { glw: 80, gld: 228 } }],
            steps: [
              read('Glulam → <b>Table 9.23.4.2-K</b> (page 300). 1, 2 and 3 storeys are all on the same page. Use the <b>1 storey</b> block.'),
              { h: 'Check both widths', t: 'Each block has an <b>80 mm</b> and a <b>130 mm</b> wide part. Check both, row <b>3.0</b>. 80 wide: 228 deep = <b>3.87 ✓</b>. 130 wide: 228 deep = 4.93 ✓.', tbl: K.glulam(1, 3.51, 2.98), pg: 300 },
              { h: 'Pick the shallowest', t: 'Both work at 228 deep. Same depth → pick the smaller beam overall: <b>80 × 228</b>.' },
              { h: 'The teacher\'s marked-up table', img: 'hint-tK' },
              write('<b>80 × 228</b>')
            ],
            ans: '80 × 228', ref: 'Table 9.23.4.2-K'
          },
          {
            n: 33, topic: 'Floor beams', q: 'Size of the shallowest steel floor beam?',
            chk: [{ l: 'beam', t: 'mem', v: { steel: 'W150 x 22' } }],
            steps: [
              read('Steel → <b>Table 9.23.4.3</b> (page 161). This table is laid out differently: supported length runs <b>across the top</b>, and the sections run down the side.'),
              { h: 'Find the column', t: 'One storey supported, column <b>3.0</b>.', pg: 161 },
              { h: 'Go down the column', t: 'Go down until the first value ≥ 3.51: <b>W150 × 22 = 5.2 ✓</b>. Then go left to read the section.', tbl: K.steel(1, 3.51, 2.98) },
              { h: 'The teacher\'s marked-up table', img: 'hint-tSteel' },
              write('<b>W150 × 22</b>')
            ],
            ans: 'W150 × 22', ref: 'Table 9.23.4.3'
          }
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        title: 'Floor beam 2 (Q34–38)',
        given: ['A floor beam sits on columns spaced 14\'-3" OC.', 'The beam supports floor joists on two storeys', 'The joists on 1 side of the beam are 14\'-5", the joists on the other side are 12\'-8"', 'Column width = 100mm'],
        qs: [
          {
            n: 34, topic: 'Floor beams', q: 'What is the supported joist length (feet and metres)?',
            chk: [{ l: 'feet', t: 'num', v: 13.54, tol: 0.02, unit: 'ft' }, { l: 'metres', t: 'num', v: 4.13, tol: 0.015 }],
            steps: [
              { h: 'Do the math', rule: 'supLen', calc: ['14\'-5" + 12\'-8" = <b>27\'-1"</b> = 27.083\'', '27.083 ÷ 2 = <b>13.54\'</b>', '13.54 × 0.3048 = <b>4.13 m</b> → table row <b>4.2</b>'] },
              write('<b>13.54\' / 4.13 m</b>')
            ],
            ans: '13.54\' / 4.13 m', ref: 'Note (3) to Tables 9.23.4.2-H to K'
          },
          {
            n: 35, topic: 'Floor beams', q: 'What is the clear span of the beam (feet and metres)?',
            chk: [{ l: 'feet', t: 'num', v: 13.92, tol: 0.02, unit: 'ft' }, { l: 'metres', t: 'num', v: 4.24, tol: 0.015 }],
            steps: [
              { h: 'Do the math', rule: 'clearSpan', calc: ['14\'-3" − 4" = <b>13\'-11"</b>', '13 + 11/12 = <b>13.92\'</b>', '13.92 × 0.3048 = <b>4.24 m</b>'] },
              write('<b>13.92\' / 4.24 m</b>')
            ],
            ans: '13.92\' / 4.24 m', ref: 'Part 9 column = 100 mm'
          },
          {
            n: 36, topic: 'Floor beams', q: 'Size of the shallowest built-up SPF #2 floor beam?',
            chk: [{ l: 'beam', t: 'mem', v: { na: true } }],
            steps: [
              read('Two storeys of joists → <b>Table 9.23.4.2-I</b> (page 297).'),
              { h: 'Go across row 4.2', t: 'Need 4.24. The biggest beam in the row, 5-2x12, only spans <b>3.34</b>. Nothing works.', tbl: K.beam('TI', 4.24, 4.13), pg: 297 },
              write('<b>N/A</b> (needs a glulam, steel or engineered beam)')
            ],
            ans: 'N/A', ref: 'Table 9.23.4.2-I'
          },
          {
            n: 37, topic: 'Floor beams', q: 'Size of the shallowest glue laminated 20f-E floor beam?',
            chk: [{ l: 'beam', t: 'mem', v: { glw: 130, gld: 342 } }],
            steps: [
              read('Table 9.23.4.2-K, <b>2 storeys</b> block, row <b>4.2</b>, need ≥ <b>4.24</b>.'),
              { h: 'Check the 80 mm width', t: '228 2.48 · 266 2.89 · 304 3.31 · 342 3.72 · 380 4.13 · <b>418 4.54 ✓</b> → 80 × 418 works.', pg: 300 },
              { h: 'Check the 130 mm width', t: '228 3.16 · 266 3.69 · 304 <b>4.21 ✗</b> (just short of 4.24) · <b>342 4.74 ✓</b> → 130 × 342 works.', tbl: K.glulam(2, 4.24, 4.13) },
              { h: 'Pick the shallowest', t: '342 deep beats 418 deep → <b>130 × 342</b>.' },
              write('<b>130 × 342</b>')
            ],
            ans: '130 × 342', ref: 'Table 9.23.4.2-K',
            trap: '130 × 304 gives 4.21, just under 4.24. Don\'t round 4.24 down.'
          },
          {
            n: 38, topic: 'Floor beams', q: 'Size of the shallowest steel floor beam?',
            chk: [{ l: 'beam', t: 'mem', v: { steel: 'W200 x 21' } }],
            steps: [
              read('Table 9.23.4.3, <b>Two Storeys Supported</b> block (bottom half), column <b>4.2</b>, need ≥ 4.24.'),
              { h: 'Go down the column', t: 'W150 × 22 3.8 ✗ · <b>W200 × 21 4.3 ✓</b>', tbl: K.steel(2, 4.24, 4.13), pg: 161 },
              write('<b>W200 × 21</b>')
            ],
            ans: 'W200 × 21', ref: 'Table 9.23.4.3'
          }
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        title: 'Floor beam 3 (Q39–43)',
        given: ['A floor beam sits on columns spaced 7\'-7" OC.', 'The beam supports floor joists on three storeys', 'The joists on 1 side of the beam are 11\'-11", the joists on the other side are 6\'-9"', 'Column width = 100mm'],
        qs: [
          {
            n: 39, topic: 'Floor beams', q: 'What is the supported joist length (feet and metres)?',
            chk: [{ l: 'feet', t: 'num', v: 9.33, tol: 0.02, unit: 'ft' }, { l: 'metres', t: 'num', v: 2.84, tol: 0.015 }],
            steps: [
              { h: 'Do the math', rule: 'supLen', calc: ['11\'-11" + 6\'-9" = <b>18\'-8"</b> = 18.667\'', '18.667 ÷ 2 = <b>9.33\'</b>', '9.33 × 0.3048 = <b>2.84 m</b> → table row <b>3.0</b>'] },
              write('<b>9.33\' / 2.84 m</b>')
            ],
            ans: '9.33\' / 2.84 m', ref: 'Note (3) to Tables 9.23.4.2-H to K'
          },
          {
            n: 40, topic: 'Floor beams', q: 'What is the clear span of the beam (feet and metres)?',
            chk: [{ l: 'feet', t: 'num', v: 7.25, tol: 0.02, unit: 'ft' }, { l: 'metres', t: 'num', v: 2.21, tol: 0.015 }],
            steps: [
              { h: 'Do the math', rule: 'clearSpan', calc: ['7\'-7" − 4" = <b>7\'-3"</b> = 7.25\'', '7.25 × 0.3048 = <b>2.21 m</b>'] },
              write('<b>7.25\' / 2.21 m</b>')
            ],
            ans: '7.25\' / 2.21 m', ref: 'Part 9 column = 100 mm'
          },
          {
            n: 41, topic: 'Floor beams', q: 'Size of the shallowest built-up SPF #2 floor beam?',
            chk: [{ l: 'beam', t: 'mem', v: { size: '2x8', plies: 5 } }],
            steps: [
              read('Three storeys → <b>Table 9.23.4.2-J</b> (page 299), row <b>3.0</b>, need ≥ <b>2.21</b>.'),
              { h: 'Go across the row', t: '3-2x8 1.80 ✗ · 4-2x8 2.08 ✗ · <b>5-2x8 2.32 ✓</b>', tbl: K.beam('TJ', 2.21, 2.84), pg: 299 },
              write('<b>5 - 38 × 184</b> (5-ply 2x8)')
            ],
            ans: '5 - 38 × 184', ref: 'Table 9.23.4.2-J',
            trap: '3-2x10 gives 2.20, just under 2.21. And 5-2x8 is shallower anyway (184 mm deep vs 235).'
          },
          {
            n: 42, topic: 'Floor beams', q: 'Size of the shallowest glue laminated 20f-E floor beam?',
            chk: [{ l: 'beam', t: 'mem', v: { glw: 80, gld: 228 } }],
            steps: [
              read('Table 9.23.4.2-K, <b>3 storeys</b> block, row <b>3.0</b>, need ≥ 2.21.'),
              { h: 'Check the first column', t: '80 wide, 228 deep = <b>2.46 ✓</b>. It is the shallowest and narrowest, so you\'re done.', tbl: K.glulam(3, 2.21, 2.84), pg: 300 },
              write('<b>80 × 228</b>')
            ],
            ans: '80 × 228', ref: 'Table 9.23.4.2-K'
          },
          {
            n: 43, topic: 'Floor beams', q: 'Size of the shallowest steel floor beam?',
            chk: [{ l: 'beam', t: 'mem', v: { na: true } }],
            steps: [
              read('Steel table 9.23.4.3 only has <b>One Storey</b> and <b>Two Storeys</b> blocks. This beam carries <b>three</b>.'),
              { h: 'Check the table title', t: 'Page 161: "Maximum Spans for Steel Beams Supporting Floors in Dwelling Units" with only 1 and 2 storey blocks. There is no 3-storey block.', pg: 161 },
              write('<b>N/A</b> (Table 9.23.4.3 only covers 1 or 2 storeys)')
            ],
            ans: 'N/A', ref: 'Table 9.23.4.3'
          }
        ]
      },
      /* ------------------------------------------------------------------ */
      {
        title: 'Detail sketch (Q44)',
        given: ['10" thick, 20MPa foundation wall', 'anchor bolts, washers and nuts. Note size and spacing', '2x4 sill plate on sill gasket', '2x12 SPF#2 rim joist', '2x12 SPF#2 floor joists @ 24" OC, with strapping and bridging', 'OSB floor sheathing (subfloor). Note required thickness.', '2" rigid insulation', '1" air space', 'clay brick', 'weep holes'],
        qs: [
          {
            n: 44, topic: 'Detail sketch', q: 'HAND SKETCH (i.e. without software) a detail based upon the information below. Label and dimension all components. 2D and 3D sketches are both acceptable.',
            chk: [{ t: 'ideas', ideas: [['12\\.7|1/2|½'], ['2\\.4|8\''], ['18\\.5|23/32'], ['800|32'], ['bridging'], ['strapping']], hint: 'List the code numbers your sketch needs: bolt size and spacing, subfloor thickness, weep spacing, bridging and strapping.' }],
            steps: [
              read('A sketch question still has code lookups hidden in it: the bolt <b>size and spacing</b>, the <b>subfloor thickness</b>, the <b>weep hole spacing</b>, plus bridging and strapping. Find each one, then draw.'),
              { h: 'Anchor bolts', t: 'Same as Q3: <b>½" (12.7 mm) diameter @ 2.4 m OC</b>, with washers and nuts.', quote: { ref: '9.23.6.1.(2)(b)', pg: 162, x: '… <mark>not less than 12.7 mm diam anchor bolts spaced not more than 2.4 m o.c.</mark>' } },
              { h: 'Subfloor thickness', t: 'Index → Subflooring → thickness, 9.23.15.5. → <b>Table 9.23.15.5-A</b> (page 182). Joists @ 24" = <b>600 mm</b> supports. Column "Plywood and OSB, O-2 Grade".', idx: [['Subflooring', 'thickness, 9.23.15.5.']], pg: 182, quote: { ref: 'Table 9.23.15.5-A', pg: 182, x: 'Maximum Spacing of Supports 600 mm · Plywood and OSB, O-2 Grade → <mark>18.5 mm</mark>' } },
              { h: 'Weep holes', idx: [['Weep holes', '9.20.13.8.']], pg: 141, quote: { ref: '9.20.13.8.(1)', pg: 141, x: '(1) Weep holes <mark>spaced not more than 800 mm apart</mark> shall be provided at the bottom of (a) cavities in cavity walls, and (b) cavities or air spaces in masonry veneer walls.' } },
              { h: 'Air space behind brick', t: 'The given 1" air space matches the code minimum.', quote: { ref: '9.20.6.4.(2)', pg: 134, x: '(2) Veneer described in Sentence (1) over wood-frame walls shall have <mark>not less than a 25 mm air space</mark> behind the veneer.' } },
              { h: 'Bridging and strapping', t: 'Cross bridging 2x2 (38 × 38) or 1x3 (19 × 64), strapping 1x3 or bigger under the joists, rows max <b>2 100 mm</b> apart.', quote: { ref: '9.23.9.4.(1) and (2)', pg: 166, x: '(1) … strapping … shall be (a) not less than 19 mm by 64 mm, nailed to the underside of floor joists, (b) located <mark>not more than 2 100 mm</mark> from each support or other rows of strapping … (2) … 19 mm by 64 mm or 38 mm by 38 mm cross bridging located <mark>not more than 2 100 mm</mark> from each support or other rows of bridging.' } },
              { h: 'Draw it bottom to top', t: 'Foundation wall (10") → sill gasket → 2x4 sill plate with bolt, washer and nut → 2x12 rim joist and floor joists (11¼" deep) → 18.5 mm OSB → wall above. On the outside: 2" rigid insulation, 1" air space, 3½" clay brick, weep vents at the bottom of the air space. Label every item and dimension the wall and joist.', img: 'a1-detail' },
              write('A labelled sketch with: ½" anchor bolts @ 2.4 m (8\') OC · 18.5 mm (23/32") OSB · weep vents @ 800 mm (32") OC · 2x2 cross bridging + 1x4 strapping · 2x12 @ 24" OC (11¼") · 10" foundation.')
            ],
            ans: 'See the teacher\'s sketch in the last step', ref: '9.23.6.1.(2)(b) · Table 9.23.15.5-A · 9.20.13.8.(1) · 9.20.6.4.(2) · 9.23.9.4.',
            key: 'The key labels the strapping "@ 7\' OC". The code says rows no more than 2 100 mm apart, which is 6\'-10½". 7\' is 2 134 mm. If you convert, round <b>down</b> for a maximum.'
          }
        ]
      }
    ]
  });
})();
