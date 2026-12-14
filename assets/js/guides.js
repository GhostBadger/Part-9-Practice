/* ===== Section 2: How-to guides ===== */
const GUIDES = [
  { id: 'nav', title: 'Finding things in the OBC', sub: 'Numbering, where tables live, writing references', grp: 'Code lookup',
    steps: [
      { h: 'Read a reference from big to small', t: `<div class="tscroll"><table class="ct"><tr><th>9</th><th>9.23</th><th>9.23.9</th><th>9.23.9.4.</th><th>(2)</th><th>(a)</th></tr><tr><td>Part</td><td>Section</td><td>Subsection</td><td>Article</td><td>Sentence</td><td>Clause</td></tr><tr><td>Housing &amp; small buildings</td><td>Wood-frame construction</td><td>Floor joists</td><td>Strapping, bridging…</td><td>Bridging</td><td>—</td></tr></table></div>Write answers the way the answer keys do: <span class="mono">9.23.6.1.(2)(b)</span>.` },
      { h: 'Know the sections you will use', t: `<div class="tscroll"><table class="ct">${[['9.4', 'Structural loads – snow load formula 9.4.2.2'], ['9.8', 'Stairs, ramps, landings, headroom'], ['9.15', 'Footings & foundations'], ['9.20', 'Masonry – veneer ties Table 9.20.9.5'], ['9.23.3', 'Fasteners – nailing Table 9.23.3.4'], ['9.23.4', 'Spans – points to the span tables'], ['9.23.5', 'Notching & drilling'], ['9.23.6 / .7', 'Anchor bolts / sill plates'], ['9.23.8', 'Beams that support floors (bearing, splices)'], ['9.23.9', 'Floor joists (bridging, headers, trimmers, cantilevers)'], ['9.23.10', 'Wall studs'], ['9.23.12', 'Lintels (framing over openings)'], ['9.23.14', 'Roof & ceiling framing (rafters, collar ties, ridge)']].map(r => `<tr><td class="rh">${r[0]}</td><td style="text-align:left">${r[1]}</td></tr>`).join('')}</table></div>` },
      { h: 'Span tables are at the back of Part 9', t: 'Tables 9.23.4.2-A to -L, 9.23.4.3, 9.23.10.1-A/B and 9.23.12.3-A to -D sit after the text of Part 9. The line under each table title – <i>"Forming Part of Sentence …"</i> – tells you which article to quote as the reference.' },
      { h: 'Use the Index for words, Appendix A for "why"', t: 'Look up a keyword (e.g. "anchor bolts") in the Index. Notes in Appendix A (A-9.x) explain intent and have the best pictures, e.g. stair geometry and beam splices.', img: 'fig-splice' },
      { h: 'Check you are allowed to use Part 9', t: 'Max 3 storeys, 600 m² building area, uniform loads only. Anything with a point load gets engineered.', img: 'app-part9' }
    ],
    gotchas: [['test', 'When a question says "Reference?", the reference is worth marks. Quote the Article and Sentence, e.g. 9.23.9.4.(2).'], ['real', 'On site, Part 9 tables only apply inside its limits. Outside them (point loads, spans over 12.2 m) a designer takes over.']] },
  { id: 'snow', title: 'Snow load from SB-1', sub: 'S = CbSs + Sr, then pick the column', grp: 'Loads',
    steps: [
      { h: 'Find the town in SB-1 Table 2', t: 'Columns 14 and 15 give S<sub>s</sub> (ground snow) and S<sub>r</sub> (rain). Column 17 is hourly wind pressure 1/50.', tbl: { id: 'SB1', city: 'Ottawa (Kanata)' } },
      { h: 'Plug into the formula', t: '<span class="formula">S = 0.55 × S<sub>s</sub> + S<sub>r</sub></span><br>Ottawa (Kanata): 0.55 × 2.5 + 0.4 = <b>1.78 kPa</b>' },
      { h: 'Never below 1.0 kPa', t: 'Windsor: 0.55 × 0.8 + 0.4 = 0.84 → use <b>1.0 kPa</b> (9.4.2.2.(2)).' },
      { h: 'Round UP to a table column', t: 'Tables have 1.0 · 1.5 · 2.0 · 2.5 · 3.0 kPa columns. 1.78 → <b>2.0</b>. 1.50 → 1.5 (exact values stay).' },
      { h: 'Wind for tall walls', t: 'Use q<sub>1/50</sub> (not 1/10) and round up to 0.40 · 0.45 · 0.50 · 0.60. Walkerton 0.46 → <b>0.50</b>.' }
    ],
    gotchas: [['test', 'Use C<sub>b</sub> = 0.55 every time unless the question says the whole roof is 4.3 m wide or less (then 0.45).'], ['test', 'Write S to 2 decimals (1.78), then say which column you used (2.0).'], ['real', 'SB-1 says not to interpolate for towns that are not listed – use the listed location the authority having jurisdiction accepts.']] },
  { id: 'joists', title: 'Floor joists', sub: 'Table 9.23.4.2-A, order length, joist B', grp: 'Floor joists',
    steps: [
      { h: 'Get the clear span in metres', t: 'Clear span is face of support to face of support. <span class="formula">16\'-5" = 197" × 0.0254 = 5.00 m</span>' },
      { h: 'Read the condition from the question', t: '"General Cases with bridging only" → middle block. Other blocks: strapping only, or strapping and bridging.', img: 'bridging' },
      { h: 'Find the size', t: 'SPF No.1/No.2 rows. Go down the sizes until one reaches the span.', tbl: { id: 'TA', row: 4, col: 3, span: 5.0 } },
      { h: '"Specify" = size AND spacing', t: 'Take the shallowest size that works, then the <b>largest spacing</b> that still works for it. 5.00 m → 2x12 @ 12" (5.01). 4.65 m → 2x12 @ 16" (4.71).' },
      { h: 'Length to order', t: 'Clear span + bearing at both ends, then round up to the next 2-ft stock length. 16\'-5" → <b>18\'</b>. 13\'-2" → <b>14\'</b>.' },
      { h: 'The joist on the other side of the beam', t: 'Same depth (mandatory – one subfloor, one beam) and same spacing (preferred), even if it spans less.' },
      { h: 'Rows of bridging', t: 'Bridging at 2.1 m max (9.23.9.4.(2)). <span class="formula">rows = ⌈span ÷ 2.1⌉ − 1</span> 15\' = 4.57 m → 3 bays → <b>2 rows</b>.' }
    ],
    gotchas: [['test', 'No grade given? Assume SPF No.1/No.2.'], ['test', 'If a size reads exactly the span (5.00 vs 5.00) it works – the table is a maximum.'], ['real', '24" o.c. joists need a thicker subfloor. Holes ≤ ¼ depth, notches only on top ≤ ⅓ depth near the bearing (9.23.5).'], ['real', 'Part 9 footing rules assume joists ≤ 4.9 m (16\'). Longer spans change the footings.']] },
  { id: 'beams', title: 'Floor beams', sub: 'Built-up, glulam, steel, splices', grp: 'Beams',
    steps: [
      { h: 'Count the floors the beam holds up', t: 'Bungalow: the basement beam holds <b>1 floor</b> → Table H. Two-storey with a bearing wall over the beam: <b>2 floors</b> → Table I. Three → Table J.', img: 'tI-dia' },
      { h: 'Supported length → table row', t: 'Half the sum of the joist spans on both sides ≈ <b>½ × building width</b>. Round up to the row: 4.65 → 4.8 (4.9 counts as 4.8, 6.1 as 6.0).', img: 'tH-dia' },
      { h: 'Clear span of the beam', t: '<span class="formula">clear span = column spacing − 100 mm (4")</span> 10\'-0" → 9\'-8" = 2.95 m' },
      { h: 'Built-up: read across the row', t: 'Sizes go shallowest to deepest: 3-2x8, 4-2x8, 5-2x8, 3-2x10 … First one ≥ clear span. A 5-2x8 is shallower than a 3-2x10.', tbl: { id: 'TH', row: 4, col: 4, span: 2.95 } },
      { h: 'Glulam (Table K)', t: 'Same row. Go by depth 228 → 456; at each depth try 80 mm wide, then 130 mm. 2.95 m, 1 storey, 4.8 → <b>80 x 228</b>.' },
      { h: 'Steel (Table 9.23.4.3)', t: 'Only 1 or 2 storeys. Columns are supported joist length. First section (W150, W200 …) ≥ clear span.', img: 'tSteel-dia' },
      { h: 'Splice locations (built-up)', t: 'Joints over each column + within 150 mm of the quarter points, but not the quarter points at the beam ends. <span class="formula">n spans → 3n − 3</span> 4 spans → 9.', img: 'fig-splice' }
    ],
    gotchas: [['test', 'Nothing in the row works → write N/A.'], ['test', 'Shallowest = least depth, not fewest plies.'], ['real', 'Beam bearing ≥ 89 mm (9.23.8.1). Built-up plies nailed with a double row of 89 mm nails @ 450 mm (9.23.8.3.(7)).']] },
  { id: 'studs', title: 'Wall studs', sub: 'Stud length and Table 9.23.10.1', grp: 'Walls',
    steps: [
      { h: 'Wall height before drywall', t: 'Precut studs + 3 plates. Memorise these four.', img: 'wall-heights' },
      { h: 'Stud length', t: '<span class="formula">stud = wall height − 4½" (3 plates × 1½")</span> 10\' wall: 121 1/8 − 4½ = <b>116 5/8"</b> = 2.96 m' },
      { h: 'What does the wall hold up?', t: 'Count the floors above it plus the roof. Top-floor wall = roof only. Main-floor wall of a 2-storey = roof + 1 floor.' },
      { h: 'Table 9.23.10.1, exterior rows', t: 'Compare the <b>stud length</b> (not wall height) with "Max unsupported height". For "maximum spacing", take the row with the biggest spacing that is tall enough.', tbl: { id: 'TStud', loads: 'roof1', len: 2.66 } },
      { h: 'Too tall for every row?', t: 'Go to the tall wall tables 9.23.10.1-A (brick) or -B (siding). See the next guide.' }
    ],
    gotchas: [['test', 'Only standard sizes: skip 2x3 (38 × 64) and 3x4 (64 × 89) rows.'], ['test', 'All studs are STUD grade in this table – you don\'t need a species.'], ['real', 'Upper bearing walls may sit off the wall below by up to 600 mm (supports floors) or 900 mm (roof only) – 9.23.9.8.(5).']], extraImg: ['stud-notes', 'wall-offset'] },
  { id: 'tall', title: 'Tall walls', sub: 'Tables 9.23.10.1-A and -B', grp: 'Walls',
    steps: [
      { h: 'Total height and stud length', t: 'Lower wall + floor joist + subfloor + upper wall. 97 1/8 + 11¼ + ⅝ + 97 1/8 = 206 1/8". Stud = −4½ = 201 5/8" = 5.12 m.', img: 'tallwall-example' },
      { h: 'Four look-ups', t: '<b>S</b> → block · <b>stud length</b> → row (round up: 3.8, 4.2, 4.6, 5.0, 5.3, 5.6) · <b>wind 1/50</b> → column · <b>supported roof length</b> = ½ truss span → 3.0 or 6.0.' },
      { h: 'Brick or siding?', t: 'Brick veneer → Table A. Siding or stucco → Table B.', tbl: { id: 'TTallA', S: 2, row: 4, col: 6 } },
      { h: 'Turn the letter into a stud', t: 'A = 2x6 @ 16" · B = 2x6 @ 12" · C = two 2x6 @ 16" · D = two 2x6 @ 12".' }
    ],
    gotchas: [['test', 'Trusses that don\'t bear on the centre wall: supported roof length = half the full truss span.'], ['real', 'These tables need sheathing, gypsum and bridging at 1.2 m per 9.23.10.1.(2) – check those conditions on site.']] },
  { id: 'lintels', title: 'Lintels', sub: 'Clear span, total length, Table 9.23.12.3-C', grp: 'Lintels',
    steps: [
      { h: 'Clear span = rough opening', t: '<span class="formula">clear span = unit width + 2"</span> 6\' window → 74". 9\' patio door → 110".', img: 'lintel-dia' },
      { h: 'Total length', t: 'Add the trimmer (jack) studs: 1 each end if clear span ≤ 3 m, 2 each end if > 3 m.<br>74" → 74 + 3 = <b>77"</b>. 146" (3.71 m) → 146 + 6 = <b>152"</b>.' },
      { h: 'What does the lintel hold up?', t: 'Roof + ceiling only (top floor), + 1 storey, + 2 storeys …', img: 'lintel-loads' },
      { h: 'Read the table', t: 'S column (exterior walls), top to bottom in the right block, first size ≥ clear span in metres.', tbl: { id: 'TLintel', load: 'roof1', row: 3, col: 0, span: 1.88 } },
      { h: 'Nothing works?', t: 'Write <b>engineered</b>. If the building is wider than 32\' (9.8 m) the table does not apply at all → <b>N/A</b>.' }
    ],
    gotchas: [['test', 'Use the "tributary width 4.9 m" roof-and-ceiling row, not the 0.6 m end-wall row.'], ['test', 'End bearing: 38 mm up to 3 m, 76 mm over 3 m (note 4).'], ['real', 'Table L (3- to 5-ply) and glulam lintels (Table D) can carry roof-only lintels that a 2-ply can\'t.']] },
  { id: 'rafters', title: 'Rafters & ceiling joists', sub: 'Tables F / G and C', grp: 'Roof',
    steps: [
      { h: 'Snow load column', t: 'S from SB-1, rounded up. S ≤ 2.0 → Table F. 2.5 or 3.0 → Table G.' },
      { h: 'Span is horizontal', t: 'Exterior wall to ridge, measured flat – not along the slope. A collar tie at mid-height cuts the span in half.', img: 'rafter-dia' },
      { h: '"Maximum spacing" = 24" (600 mm)', t: 'Go down the 600 mm column to the first size ≥ span.', tbl: { id: 'TRafter', S: 2, row: 4, col: 8, span: 5.11 } },
      { h: 'Ceiling joists', t: 'Table C (attic not accessible by stairs). Same spacing as the rafters. Span = exterior wall to the interior bearing wall.' }
    ],
    gotchas: [['test', 'Common rafters only with a flat ceiling; the ceiling joists tie the walls together. The ridge board is not structural.'], ['real', 'Collar ties count as support only on slopes of 1 in 3 or steeper (9.23.14.7.(1)); over 2.4 m long they need bracing. Hip/valley rafters are 50 mm deeper.']] },
  { id: 'roofj', title: 'Roof joists & ridge beams', sub: 'Tables D / E and L', grp: 'Roof',
    steps: [
      { h: 'Sloped ceiling = roof joists', t: 'The ceiling follows the roof, so there are no ceiling joists to tie the walls. The ridge must be a <b>structural beam</b>.', img: 'roofjoist-dia' },
      { h: 'Roof joist size', t: 'Table D (S ≤ 2.0) or E (2.5–3.0), 600 mm column for max spacing, horizontal span. Collar ties cannot reduce the span.' },
      { h: 'Ridge beam clear span', t: 'Post spacing − 100 mm. Building must be ≤ 9.8 m (32\') wide.', img: 'ridge-dia' },
      { h: 'Ridge beam size', t: 'Table L, S column, top to bottom.', tbl: { id: 'TL', row: 8, col: 0, span: 4.78 } }
    ],
    gotchas: [['test', 'Wider than 32\'? Supported length is over 4.9 m → Table L doesn\'t apply → N/A.'], ['real', 'Roof joists are often sized deeper than the table needs so the insulation fits (R-value). Ridge beam bearing ≥ 89 mm.']] },
  { id: 'stairs', title: 'Stairs', sub: 'Rise, risers, treads, headroom', grp: 'Stairs',
    steps: [
      { h: 'Total rise', t: 'Floor to floor = wall height + floor joist + subfloor (+ finished floors – they cancel if equal top and bottom).<br>9\' wall, 2x12, ⅝": 109 1/8 + 11¼ + ⅝ = <b>121"</b>', img: 'stair-lesson' },
      { h: 'Number of risers', t: '<span class="formula">risers = ⌈rise ÷ max riser⌉</span> Private max 200 mm = 7 7/8". Public 180 mm = 7.087".<br>121 ÷ 7.875 = 15.4 → <b>16</b>', tbl: { id: 'T984', pub: false } },
      { h: 'Actual riser', t: '121 ÷ 16 = 7.563" = <b>192.1 mm</b>.' },
      { h: 'Treads, run, tread depth', t: 'Treads = risers − 1. Min run 255 mm (private). Tread depth = run + nosing: 255 + 25 = <b>280 mm</b>.', img: 'fig-steps' },
      { h: 'Headroom and landings', t: 'Headroom 1 950 mm in a dwelling (2 050 public). A flight can rise 3.7 m max – more than that needs a landing.' }
    ],
    gotchas: [['test', 'Always round the riser count UP, then divide again for the actual riser.'], ['real', 'Tolerances: 5 mm between adjacent risers, 10 mm across the flight; treads slope ≤ 1 in 50 (9.8.4.4).']] },
  { id: 'openings', title: 'Floor openings & cantilevers', sub: 'Headers, trimmers, nails, backspan', grp: 'Stairs',
    steps: [
      { h: 'Header length', t: 'Stair parallel to the joists → header = stairwell width. Perpendicular → header = opening length.' },
      { h: 'Header plies (9.23.9.5)', t: '≤ 1.2 m single · over 1.2 m <b>double</b> · over 3.2 m <b>engineered</b>.' },
      { h: 'Trimmer plies (9.23.9.6) – based on the HEADER length', t: '≤ 800 mm single · over 800 mm <b>double</b> · header over 2 m → trimmers <b>engineered</b>.' },
      { h: 'Nailing (Table 9.23.3.4)', t: 'Tail joist to header: 5 × 82 mm or 3 × 101 mm end nails. Header to trimmer: same.' },
      { h: 'Cantilevers carrying a roof (9.23.9.9)', t: '2x8: 400 mm max · 2x10 and up: 600 mm · 2x6: not allowed. Backspan ≥ 6 × cantilever.', img: 'cantilever' }
    ],
    gotchas: [['test', 'Headers and trimmers use the same depth as the floor joists (e.g. 2-2x12).'], ['real', 'Big openings and point loads from posts above go to an engineer even if the joists look fine.']] }
];
const CONVENTIONS = [
  'Assume SPF No.1/No.2 lumber when no grade is given.',
  'S = 0.55·Ss + Sr, minimum 1.0 kPa, then round UP to the table column.',
  'Supported length ≈ ½ building width; round up to the row (4.9 → 4.8, 6.1 → 6.0).',
  'Beam and ridge clear span = column / post spacing − 100 mm (4").',
  'Stud length = wall height − 4½". Compare stud length, not wall height.',
  'Lintel clear span = unit width + 2". Total = + 1 trimmer each end (≤ 3 m) or + 2 (> 3 m).',
  'Joist on the other side of a beam keeps the same depth.',
  'Order lengths: round up to the next 2-ft stock length.',
  'Shallowest = least depth; at equal depth take fewer plies / narrower glulam.',
  'Nothing in the table works → N/A or engineered.'
];
INIT.guides = (root) => {
  root.innerHTML = `<div class="head"><h2><small>Section 2 · How-to</small>How to solve each kind of question</h2>
    <p>Pick a problem type. Each guide is a short chain of steps with the exact table or figure you need at that step.</p></div>
    <div class="sheet pad" style="margin-bottom:14px"><div class="row" style="margin-bottom:8px"><h3 class="grow">The 10 conventions that cost marks</h3><span class="tag test">Test convention</span></div>
    <ol style="margin:0;padding-left:22px;display:grid;gap:3px;columns:2 320px;column-gap:28px">${CONVENTIONS.map(c => `<li style="break-inside:avoid">${c}</li>`).join('')}</ol></div>
    <div class="gcards" id="gd-cards">${GUIDES.map(g => `<button class="gcard" type="button" data-g="${g.id}" aria-pressed="false"><b>${g.title}</b><span class="small muted">${g.sub}</span></button>`).join('')}</div>
    <div id="gd-view" style="margin-top:16px"></div>`;
  const view = $('#gd-view', root);
  const open = id => {
    const g = GUIDES.find(x => x.id === id) || GUIDES[0];
    $$('.gcard', root).forEach(c => c.setAttribute('aria-pressed', c.dataset.g === g.id));
    store.set('guide', g.id);
    view.innerHTML = `<div class="layout-2 l2b">
      <div><h3 style="font-size:1.8rem;margin-bottom:12px">${g.title}</h3><div class="flow">${g.steps.map(s => `<div class="fstep"><div class="fbody"><h4>${s.h}</h4><div>${s.t}</div>${s.tbl ? renderTable(s.tbl) : ''}${s.img ? imgTag(s.img) : ''}</div></div>`).join('')}</div></div>
      <div class="stick" style="display:grid;gap:12px"><div class="sheet pad" style="display:grid;gap:10px"><h4>Watch out</h4><div class="gotchas">${g.gotchas.map(x => `<div class="gotcha"><span class="tag ${x[0]}">${x[0] === 'test' ? 'Test' : 'Real world'}</span><span class="small">${x[1]}</span></div>`).join('')}</div></div>
      ${(g.extraImg || []).map(k => `<div class="sheet pad">${imgTag(k)}</div>`).join('')}
      <div class="sheet pad" style="display:grid;gap:8px"><h4>Try it</h4><p class="small muted">Questions of this type on a fresh building.</p><button class="btn pri" type="button" id="gd-try">Practice ${esc(g.grp)}</button></div></div></div>`;
    $('#gd-try', view).onclick = () => goTo('practice', () => { if (g.grp === 'Code lookup') PRACTICE.open('code'); else { buildOpts.group = g.grp; PRACTICE.open('build'); } });
  };
  $$('.gcard', root).forEach(c => c.onclick = () => { open(c.dataset.g); view.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  open(store.get('guide', 'joists'));
};

