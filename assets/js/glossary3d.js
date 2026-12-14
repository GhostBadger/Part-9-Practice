/* ===== Section 1: 3D glossary ===== */
const TERMS = {
  footing: { name: 'Strip footing', aka: 'Footing', grp: 'Foundation & beam', view: 'foundation', what: 'Wide concrete strip under the foundation wall. Spreads the house load onto the soil.', where: '9.15.3 · Table 9.15.3.4', test: 'Part 9 sizing assumes 75 kPa soil, a 9.8 m wide building and joists ≤ 4.9 m.', img: 'app-part9' },
  fdnWall: { name: 'Foundation wall', aka: 'Basement wall', grp: 'Foundation & beam', view: 'foundation', what: 'Concrete or block wall that holds back soil and carries the house to the footing.', where: '9.15.4', test: 'Given on tests as "8 inch foundation walls" – the clear span of the joists starts at its inside face.' },
  colFooting: { name: 'Column footing', aka: 'Pad footing', grp: 'Foundation & beam', view: 'foundation', what: 'Square concrete pad under each column.', where: '9.15.3 · Table 9.15.3.4', test: 'Sized from the column spacing and the joist spans it supports.' },
  column: { name: 'Column', aka: 'Steel post, telepost', grp: 'Foundation & beam', view: 'foundation', what: 'Vertical support under the floor beam. Sets the beam\'s span.', where: '9.17 (columns) · Table 9.23.4.2-H note', test: 'Assume 100 mm (4") wide: beam clear span = column spacing − 100 mm.', img: 'tH-dia' },
  beam: { name: 'Built-up floor beam', aka: 'Girder, drop beam', grp: 'Foundation & beam', view: 'foundation', what: 'Plies of 2x lumber nailed together on edge, carrying the floor joists down the middle of the house.', where: 'Tables 9.23.4.2-H / I / J · 9.23.8.3', test: 'Count floors supported → H, I or J. Supported length ≈ ½ building width. Read across the row; first size ≥ clear span.', real: 'Plies nailed with a double row of 89 mm nails @ 450 mm. Bearing ≥ 89 mm.', img: 'fig-splice' },
  anchorBolt: { name: 'Anchor bolt', aka: 'J-bolt', grp: 'Foundation & beam', view: 'foundation', what: 'Bolt cast into the foundation that holds the sill plate (and the house) down.', where: '9.23.6.1.(2)(b)', test: '12.7 mm (½") diameter, max 2.4 m o.c., embedded ≥ 100 mm.' },
  sillPlate: { name: 'Sill plate', aka: 'Mudsill', grp: 'Foundation & beam', view: 'foundation', what: 'Flat 2x board bolted to the top of the foundation. First piece of wood in the house.', where: '9.23.7.1', test: 'Min 38 × 89 mm. Levelled on mortar or laid on a level foundation (9.23.7.2).' },
  rimJoist: { name: 'Rim joist', aka: 'Header joist, band joist', grp: 'Floor', view: 'floor', what: 'Joist on edge around the perimeter that caps the joist ends and carries the wall above.', where: 'Table 9.23.3.4 (nailing)', test: 'Joists are end-nailed through it: 3 × 101 mm nails per joist.' },
  floorJoist: { name: 'Floor joist', aka: 'Joist', grp: 'Floor', view: 'floor', what: 'Repeating members that span from wall to beam and hold up the floor.', where: 'Table 9.23.4.2-A · 9.23.9', test: 'Clear span in m → Table A, SPF No.1/No.2, right condition (strapping / bridging / both). Shallowest size, then max spacing.', real: 'Bearing ≥ 38 mm. Holes ≤ ¼ depth; notches on top only, ≤ ⅓ depth (9.23.5).', img: 'tA' },
  bridging: { name: 'Cross-bridging', aka: 'X-bridging', grp: 'Floor', view: 'floor', what: 'Small diagonal pieces between joists that stop them twisting and share load.', where: '9.23.9.4.(2)', test: '19 × 64 mm or 38 × 38 mm, max 2.1 m from supports or other rows. Rows = ⌈span ÷ 2.1⌉ − 1.', img: 'bridging' },
  subfloor: { name: 'Subfloor', aka: 'Plywood / OSB sheathing', grp: 'Floor', view: 'floor', what: 'Panels glued and nailed on top of the joists. The surface you walk on before finishes.', where: '9.23.15 · Table 9.23.15.5-A', test: 'Usually ⅝" T&G – add it into floor-to-floor heights.', real: 'At 24" o.c. joists you need a thicker subfloor.' },
  trimmer: { name: 'Trimmer joist', aka: 'Trimmer', grp: 'Floor opening', view: 'opening', what: 'Full-length joists on each side of a floor opening, parallel to the joists. They carry the headers.', where: '9.23.9.6', test: 'Doubled when the header is over 800 mm; engineered when the header is over 2 m.' },
  header: { name: 'Header joist (at opening)', aka: 'Header', grp: 'Floor opening', view: 'opening', what: 'Joist across the end of an opening, at right angles to the joists. Catches the cut tail joists.', where: '9.23.9.5', test: 'Doubled over 1.2 m; engineered over 3.2 m. Same depth as the floor joists.' },
  tail: { name: 'Tail joist', aka: 'Cripple joist', grp: 'Floor opening', view: 'opening', what: 'Shortened joist between a header and a wall or beam.', where: '9.23.9.7 · Table 9.23.3.4', test: 'End-nailed to the header with 5 × 82 mm or 3 × 101 mm nails (or hangers).' },
  stringer: { name: 'Stringer', aka: 'Carriage', grp: 'Stairs', view: 'stairs', what: 'Sloped member that the treads and risers are cut into or sit on.', where: '9.8.9', test: 'Usually 2x12. Line of flight follows the nosings.', img: 'stair-lesson' },
  tread: { name: 'Tread', aka: 'Step', grp: 'Stairs', view: 'stairs', what: 'The horizontal board you step on. Tread depth = run + nosing.', where: 'Table 9.8.4.1 · 9.8.4.2', test: 'Min run 255 mm (private). Treads = risers − 1. Slope ≤ 1 in 50.', img: 'fig-steps' },
  riser: { name: 'Riser', aka: 'Rise', grp: 'Stairs', view: 'stairs', what: 'Vertical board between treads. Rise is measured nosing to nosing.', where: 'Table 9.8.4.1 · 9.8.4.4', test: 'Max 200 mm (7 7/8") private, 180 mm public. Risers = ⌈total rise ÷ max⌉.', img: 'fig-steps' },
  bottomPlate: { name: 'Bottom plate', aka: 'Sole plate', grp: 'Wall', view: 'wall', what: 'Horizontal 2x at the bottom of a wall, nailed down to the floor.', where: 'Table 9.23.3.4', test: 'One of the 3 plates: stud length = wall height − 4½".' },
  stud: { name: 'Stud', aka: 'Common stud', grp: 'Wall', view: 'wall', what: 'Vertical members that make up the wall.', where: 'Table 9.23.10.1 · 9.23.10', test: 'Compare stud length (not wall height) to the table. Max spacing for the load, standard sizes only.', img: 'stud-notes' },
  topPlate: { name: 'Double top plate', aka: 'Top plates', grp: 'Wall', view: 'wall', what: 'Two 2x plates on top of the studs that tie walls together and carry joists or rafters.', where: '9.23.11 · 9.23.5.4', test: '2 of the 3 plates. Don\'t notch to less than 50 mm of undamaged width.' },
  kingStud: { name: 'King stud', aka: 'Full-length stud', grp: 'Wall', view: 'wall', what: 'Full-height stud beside an opening. The trimmer stud is nailed to it.', where: 'Table 9.23.12.3-C figure', test: 'Not counted in the lintel length.', img: 'lintel-dia' },
  jackStud: { name: 'Trimmer stud', aka: 'Jack stud', grp: 'Wall', view: 'wall', what: 'Shorter stud under each end of the lintel. It carries the lintel down to the plate.', where: 'Table 9.23.12.3-C notes 4 & 5', test: '1 each end when the clear span is ≤ 3 m; 2 each end over 3 m. Lintel length = clear span + trimmers.', img: 'lintel-dia' },
  lintel: { name: 'Lintel', aka: 'Header (in a wall)', grp: 'Wall', view: 'wall', what: 'Beam over a door or window opening in a loadbearing wall.', where: 'Table 9.23.12.3-C · 9.23.12', test: 'Clear span = unit width + 2" (RSO). Pick the block for what it supports, the S column, first size ≥ span.', real: 'Bearing 38 mm up to 3 m span, 76 mm over 3 m.', img: 'tLintel' },
  roughSill: { name: 'Rough sill', aka: 'Window sill plate', grp: 'Wall', view: 'wall', what: 'Flat 2x across the bottom of a window opening.', where: '9.23.12', test: 'Sets the bottom of the rough stud opening (RSO).' },
  cripple: { name: 'Cripple stud', aka: 'Jack under sill', grp: 'Wall', view: 'wall', what: 'Short studs below a window sill or above a lintel, kept on the stud layout.', where: '9.23.10', test: 'Keep the 16" / 24" layout so sheathing lands on framing.' },
  intWall: { name: 'Interior bearing wall', aka: 'Centre bearing wall', grp: 'Wall', view: 'wall', what: 'Wall inside the house that carries floor or ceiling joists down to the beam.', where: '9.23.9.8 · Table 9.23.10.1', test: 'A bearing wall over the beam is why a two-storey beam supports 2 floors. Offsets: 600 mm (supports floors) / 900 mm (roof only).', img: 'wall-offset' },
  ceilingJoist: { name: 'Ceiling joist', aka: 'Attic joist', grp: 'Roof – rafters', view: 'roofR', what: 'Horizontal joists that hold the ceiling and tie the bottoms of the rafters together.', where: 'Table 9.23.4.2-C · 9.23.14.10', test: 'Same spacing as the rafters. Span = wall to interior bearing wall.', img: 'rafter-dia' },
  rafter: { name: 'Rafter', aka: 'Common rafter', grp: 'Roof – rafters', view: 'roofR', what: 'Sloped member from the wall plate to the ridge, used with a flat ceiling.', where: 'Tables 9.23.4.2-F / G · 9.23.14', test: 'Span is horizontal. "Max spacing" = 24". A collar tie at mid-height halves the span.', img: 'rafter-dia' },
  collarTie: { name: 'Collar tie', aka: 'Collar beam', grp: 'Roof – rafters', view: 'roofR', what: 'Horizontal tie between opposite rafters, part way up.', where: '9.23.14.7', test: 'At mid-height it cuts the rafter span in half (slope 1 in 3 or steeper).', real: 'Over 2.4 m long needs lateral support; 3 × 76 mm nails each end.' },
  ridgeBoard: { name: 'Ridge board', aka: 'Ridge', grp: 'Roof – rafters', view: 'roofR', what: 'Board at the peak that the rafters nail to. Not structural.', where: '9.23.14.4', test: 'Not structural – unlike a ridge beam. Min 17.5 mm thick.' },
  roofJoist: { name: 'Roof joist', aka: 'Cathedral rafter', grp: 'Roof – cathedral', view: 'roofC', what: 'Sloped joist that carries both the roof and a sloped ceiling. No ceiling joists below.', where: 'Tables 9.23.4.2-D / E', test: 'Horizontal span, 24" for max spacing. Collar ties cannot reduce the span.', real: 'Often upsized so the insulation fits (R-value).', img: 'roofjoist-dia' },
  ridgeBeam: { name: 'Ridge beam', aka: 'Structural ridge', grp: 'Roof – cathedral', view: 'roofC', what: 'Structural beam at the peak that carries the upper ends of the roof joists.', where: 'Table 9.23.4.2-L · 9.23.14.8', test: 'Clear span = post spacing − 100 mm. Building ≤ 9.8 m (32\') wide or N/A.', real: 'Bearing ≥ 89 mm.', img: 'ridge-dia' },
  ridgePost: { name: 'Ridge post', aka: 'Post', grp: 'Roof – cathedral', view: 'roofC', what: 'Post that holds up the ridge beam and takes its load down to bearing.', where: '9.23.14.8.(1)', test: 'Post spacing sets the ridge beam span.' },
  // text-only terms
  glulam: { name: 'Glulam beam', aka: 'Glue-laminated timber', grp: 'Foundation & beam', view: 'foundation', what: 'Factory beam made of glued laminations. 80 or 130 mm wide in the table.', where: 'Table 9.23.4.2-K', test: 'Go by depth; at each depth try 80 then 130 wide. Answer as "80 x 228".', img: 'tK-dia', flat: true },
  steelBeam: { name: 'Steel beam', aka: 'W-section', grp: 'Foundation & beam', view: 'foundation', what: 'Wide-flange steel beam, e.g. W200 x 21 (depth mm x mass kg/m).', where: 'Table 9.23.4.3 · 9.23.8.1', test: 'Max 2 storeys supported. Shallowest section first. Bearing ≥ 89 mm.', img: 'tSteel-dia', flat: true },
  splice: { name: 'Beam splice', aka: 'Butt joint', grp: 'Foundation & beam', view: 'foundation', what: 'Where a ply of a built-up beam is butted end to end.', where: '9.23.8.3.(2)–(6)', test: 'Over supports, or within 150 mm of the quarter points (not the end ones). n spans → 3n − 3 locations.', img: 'fig-splice', flat: true },
  strapping: { name: 'Strapping', aka: 'Furring', grp: 'Floor', view: 'floor', what: '19 × 64 mm strips nailed across the underside of the joists.', where: '9.23.9.4.(1)', test: 'Max 2.1 m from supports. Table A has separate "with strapping" columns.', img: 'bridging', flat: true },
  cantilever: { name: 'Cantilevered joist', aka: 'Overhang', grp: 'Floor', view: 'floor', what: 'Joist that sticks out past its support, e.g. under a bay.', where: '9.23.9.9', test: 'Carrying a roof: 2x8 → 400 mm, 2x10+ → 600 mm, 2x6 not allowed. Backspan ≥ 6 × cantilever.', img: 'cantilever', flat: true },
  clearSpan: { name: 'Clear span', aka: '', grp: 'Floor', view: 'floor', what: 'Distance between the faces of the supports – the number you take to the span tables.', where: 'Span tables', test: 'Convert to metres, 2 decimals, before reading the table.', flat: true },
  supLength: { name: 'Supported length', aka: 'Tributary length', grp: 'Foundation & beam', view: 'foundation', what: 'Half the sum of the joist spans on both sides of a beam.', where: 'Notes to Tables 9.23.4.2-H to -L', test: '≈ ½ building width. Round up to the row (4.9 → 4.8).', img: 'tH-dia', flat: true },
  rso: { name: 'Rough stud opening (RSO)', aka: 'Rough opening', grp: 'Wall', view: 'wall', what: 'Framed opening left for a door or window, a little bigger than the unit.', where: 'Table 9.23.12.3-C figure', test: 'RSO = unit width + 2" = lintel clear span.', img: 'lintel-dia', flat: true },
  tallWall: { name: 'Tall wall', aka: 'Balloon-framed wall', grp: 'Wall', view: 'wall', what: 'Wall that runs two storeys without a floor in between, e.g. at an open foyer.', where: 'Tables 9.23.10.1-A / B', test: 'Height = lower wall + joist + subfloor + upper wall. Look up by S, stud length, wind and roof length.', img: 'tallwall-example', flat: true },
  nosing: { name: 'Nosing', aka: '', grp: 'Stairs', view: 'stairs', what: 'Front edge of a tread that sticks out past the riser below.', where: '9.8.4.6', test: 'Tread depth = run + nosing (e.g. 255 + 25 = 280 mm).', img: 'fig-steps', flat: true },
  headroom: { name: 'Headroom', aka: 'Clear height', grp: 'Stairs', view: 'stairs', what: 'Clear height over the stair, measured up from the line of the nosings.', where: '9.8.2.2', test: '1 950 mm in a dwelling unit, 2 050 mm elsewhere.', img: 'stair-lesson', flat: true },
  landing: { name: 'Landing', aka: '', grp: 'Stairs', view: 'stairs', what: 'Flat area at the top, bottom or middle of a stair.', where: '9.8.3.3 · 9.8.6', test: 'One flight may rise at most 3.7 m – more needs an intermediate landing.', flat: true }
};
const VIEWS3 = {
  whole: { name: 'Whole house', focus: ['foundation', 'floor1', 'opening', 'stairs', 'walls1', 'floor2', 'walls2', 'roofR'], ghost: [], cam: [440, 270, 470], tgt: [0, 30, 0] },
  foundation: { name: 'Foundation & beam', focus: ['foundation'], ghost: ['floor1', 'opening'], cam: [330, 120, 380], tgt: [0, -80, 0] },
  floor: { name: 'Floor', focus: ['floor1', 'opening'], ghost: ['foundation', 'walls1'], cam: [300, 230, 330], tgt: [0, -30, 0] },
  opening: { name: 'Floor opening', focus: ['opening'], ghost: ['floor1', 'stairs', 'foundation'], cam: [70, 260, 210], tgt: [-60, -40, 30] },
  stairs: { name: 'Stairs', focus: ['stairs', 'opening'], ghost: ['floor1', 'foundation'], cam: [40, -30, -230], tgt: [-66, -92, -5] },
  wall: { name: 'Wall', focus: ['walls1'], ghost: ['floor1', 'foundation'], cam: [-400, 120, 330], tgt: [-50, 15, 10] },
  roofR: { name: 'Roof – rafters', focus: ['roofR'], ghost: ['walls2', 'floor2'], cam: [330, 330, 330], tgt: [0, 150, 0] },
  roofC: { name: 'Roof – cathedral', focus: ['roofC'], ghost: ['walls2', 'floor2'], cam: [330, 330, 330], tgt: [0, 150, 0] }
};
const G3D = { ready: false };
INIT.glossary = (root) => {
  root.innerHTML = `<div class="head"><h2><small>Section 1 · Glossary</small>Every member, where it sits</h2>
    <p>Rotate the house, pick an assembly, then click any piece to see its name, what it does and where it lives in the code. Drag to orbit · scroll or pinch to zoom · right-drag to pan.</p></div>
    <div class="g3">
      <div style="display:grid;gap:10px;min-width:0">
        <div class="views" role="tablist" aria-label="Assembly views">${Object.entries(VIEWS3).map(([k, v]) => `<button class="chip" type="button" data-view="${k}" aria-pressed="${k === 'whole'}">${v.name}</button>`).join('')}</div>
        <div class="vp" id="g3-vp"><div class="vlabel" id="g3-vlabel">Whole house</div><div class="vhint">click a member</div></div>
        <div class="row sheet pad" style="gap:16px;padding-block:10px">
          <label class="range grow small"><span>Explode</span><input type="range" id="g3-explode" min="0" max="1" step="0.01" value="0" aria-label="Explode layers"></label>
          <label class="row small"><input type="checkbox" id="g3-dims"> How it's measured</label>
          <button class="btn sm ghost" id="g3-reset" type="button">Reset view</button>
        </div>
      </div>
      <aside class="sheet pad info" id="g3-info" aria-live="polite"></aside>
    </div>
    <div class="row" style="margin:22px 0 10px"><h3 class="grow">Glossary</h3><input class="field" id="g3-q" placeholder="Search terms" aria-label="Search glossary" style="max-width:240px"></div>
    <div id="g3-list"></div>`;
  const info = $('#g3-info', root);
  const showInfo = (k) => {
    const t = TERMS[k];
    if (!t) { info.innerHTML = `<span class="eyebrow">How to use</span><h3>Pick a member</h3><p class="small muted" style="margin-top:6px">Click any piece in the 3D model, or a term in the glossary below. The model will jump to the right assembly and highlight it in red.</p><div class="callout blue small" style="margin-top:12px">Try: <b>Floor opening</b> view → click the doubled members around the hole. Those are the <b>trimmers</b> (parallel to the joists) and <b>headers</b> (across them).</div>`; return; }
    info.innerHTML = `<span class="eyebrow">${esc(t.grp)}</span><h3>${esc(t.name)}</h3>${t.aka ? `<div class="aka">Also called: ${esc(t.aka)}</div>` : ''}
      <dl style="margin-top:12px"><dt>What</dt><dd>${t.what}</dd><dt>Code</dt><dd class="mono small">${esc(t.where)}</dd><dt>On the test</dt><dd>${t.test}</dd>${t.real ? `<dt>Real world</dt><dd>${t.real}</dd>` : ''}</dl>
      ${t.img ? `<div style="margin-top:12px">${imgTag(t.img)}</div>` : ''}${t.flat ? '<p class="tiny muted" style="margin-top:8px">Not modelled in 3D – shown with the figure from your course material.</p>' : ''}`;
  };
  const list = $('#g3-list', root);
  const drawList = () => {
    const q = $('#g3-q', root).value.trim().toLowerCase();
    const groups = {};
    Object.entries(TERMS).forEach(([k, t]) => { if (q && !(t.name + ' ' + t.aka + ' ' + t.what).toLowerCase().includes(q)) return; (groups[t.grp] = groups[t.grp] || []).push([k, t]); });
    list.innerHTML = Object.entries(groups).map(([g, items]) => `<h4 style="margin:14px 0 8px">${g}</h4><div class="gloss">${items.map(([k, t]) => `<button class="gterm" type="button" data-term="${k}" aria-pressed="${G3D.sel === k}"><b>${esc(t.name)}</b><span>${t.what}</span><em>${esc(t.where)}</em></button>`).join('')}</div>`).join('') || '<p class="muted">No match.</p>';
    $$('.gterm', list).forEach(b => b.onclick = () => { const k = b.dataset.term; selectTerm(k, true); $('#g3-vp', root).scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  };
  $('#g3-q', root).oninput = drawList;
  function selectTerm(k, switchView) {
    G3D.sel = k; showInfo(k);
    $$('.gterm', list).forEach(b => b.setAttribute('aria-pressed', b.dataset.term === k));
    if (switchView && TERMS[k]) setView(TERMS[k].view === 'roofC' ? 'roofC' : TERMS[k].view);
    if (G3D.ready) G3D.highlight(k);
  }
  function setView(v) {
    $$('[data-view]', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.view === v));
    $('#g3-vlabel', root).textContent = VIEWS3[v].name;
    G3D.view = v;
    if (G3D.ready) G3D.applyView(v, true);
  }
  $$('[data-view]', root).forEach(b => b.onclick = () => setView(b.dataset.view));
  $('#g3-explode', root).oninput = e => G3D.ready && G3D.explode(+e.target.value);
  $('#g3-dims', root).onchange = e => G3D.ready && G3D.dims(e.target.checked);
  $('#g3-reset', root).onclick = () => { $('#g3-explode', root).value = 0; G3D.ready && (G3D.explode(0), G3D.applyView(G3D.view || 'whole', true)); };
  G3D.selectTerm = selectTerm; G3D.view = 'whole';
  showInfo(null); drawList();
  try { build3D($('#g3-vp', root), selectTerm); } catch (err) { console.error(err); $('#g3-vp', root).insertAdjacentHTML('beforeend', `<div class="vfail">The 3D view needs WebGL, which this browser didn't provide. The glossary below still works.</div>`); }
};

function build3D(vp, onPick) {
  if (!window.THREE) throw new Error('three.js not loaded');
  const T = THREE;
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  vp.insertBefore(renderer.domElement, vp.firstChild);
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(38, 1.4, 5, 6000);
  const controls = new T.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = false; controls.screenSpacePanning = true; controls.maxDistance = 1800; controls.minDistance = 40;
  scene.add(new T.HemisphereLight(0xffffff, 0x8a8f96, 0.75));
  const sun = new T.DirectionalLight(0xffffff, 0.65); sun.position.set(300, 600, 420); scene.add(sun);
  const fill = new T.DirectionalLight(0xffffff, 0.25); fill.position.set(-400, 200, -300); scene.add(fill);
  const css = () => getComputedStyle(document.documentElement);
  const setBg = () => { scene.background = new T.Color(css().getPropertyValue('--sheet2').trim() || '#f7f8f4'); render(); };

  /* materials */
  const M = {};
  const mat = (k, color, o = {}) => (M[k] = new T.MeshLambertMaterial(Object.assign({ color }, o)));
  mat('wood', 0xE2C38B); mat('wood2', 0xD7B275); mat('beam', 0xC99E5E); mat('ply', 0xCDAA6C); mat('conc', 0xB9BCB7); mat('steel', 0x5D6874); mat('bolt', 0x34393E); mat('stair', 0xBF8F55); mat('lintel', 0xCF9F5C);
  const HL = new T.MeshLambertMaterial({ color: 0xE0452F, emissive: 0x5a1208 });
  const ghostOf = {}; Object.entries(M).forEach(([k, m]) => { ghostOf[k] = new T.MeshLambertMaterial({ color: m.color, transparent: true, opacity: 0.10, depthWrite: false }); });
  const edgeMat = new T.LineBasicMaterial({ color: 0x2a2116, transparent: true, opacity: 0.35 });
  const edgeGhost = new T.LineBasicMaterial({ color: 0x2a2116, transparent: true, opacity: 0.05 });

  const W = 288, Lz = 192, groups = {};
  const root = new T.Group(); root.position.set(-W / 2, -150, -Lz / 2); scene.add(root);
  const G = k => groups[k] || (groups[k] = (() => { const g = new T.Group(); g.userData.key = k; root.add(g); return g; })());
  const meshes = [];
  const LAYER = { footing: 0, colFooting: 0, fdnWall: 1, slab: 1, column: 1, anchorBolt: 2, sillPlate: 2, beam: 2, rimJoist: 3, floorJoist: 3, bridging: 3, trimmer: 3, header: 3, tail: 3, subfloor: 4, stringer: 1.2, tread: 1.2, riser: 1.2, bottomPlate: 5, stud: 6, kingStud: 6, jackStud: 6, lintel: 6, roughSill: 6, cripple: 6, intWall: 6, topPlate: 7 };
  function addMesh(g, term, geo, mk, layerAdd = 0) {
    const m = new T.Mesh(geo, M[mk]); m.userData = { term, mk, layer: (LAYER[term] != null ? LAYER[term] : 0) + layerAdd };
    const e = new T.LineSegments(new T.EdgesGeometry(geo), edgeMat); m.add(e); m.userData.edge = e;
    G(g).add(m); meshes.push(m); return m;
  }
  function box(g, term, x0, x1, y0, y1, z0, z1, mk = 'wood', la = 0) {
    const m = addMesh(g, term, new T.BoxGeometry(Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0)), mk, la);
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.userData.base = m.position.clone(); return m;
  }
  function strut(g, term, a, b, w, d, plane, mk = 'wood', la = 0) { // member from a to b; plane 'xy' (thickness along z) or 'zy' (thickness along x)
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2]; const len = Math.hypot(dx, dy, dz);
    let geo, m;
    if (plane === 'xy') { geo = new T.BoxGeometry(len, d, w); m = addMesh(g, term, geo, mk, la); m.rotation.z = Math.atan2(dy, dx); }
    else { geo = new T.BoxGeometry(w, d, len); m = addMesh(g, term, geo, mk, la); m.rotation.x = -Math.atan2(dy, dz); }
    m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.userData.base = m.position.clone(); return m;
  }
  function cyl(g, term, x, z, y0, y1, r, mk) { const m = addMesh(g, term, new T.CylinderGeometry(r, r, y1 - y0, 14), mk); m.position.set(x, (y0 + y1) / 2, z); m.userData.base = m.position.clone(); return m; }

  /* ---------- foundation ---------- */
  const fdn = 8, FT = 96; // top of foundation
  box('foundation', 'footing', -6, fdn + 6, -8, 0, 0, Lz, 'conc'); box('foundation', 'footing', W - fdn - 6, W + 6, -8, 0, 0, Lz, 'conc');
  box('foundation', 'fdnWall', 0, fdn, 0, FT, 0, Lz, 'conc'); box('foundation', 'fdnWall', W - fdn, W, 0, FT, 0, Lz, 'conc');
  box('foundation', null, fdn, W - fdn, 0, 4, 0, Lz, 'conc');
  const colZ = [48, 144];
  colZ.forEach(z => { box('foundation', 'colFooting', W / 2 - 14, W / 2 + 14, -8, 0, z - 14, z + 14, 'conc'); cyl('foundation', 'column', W / 2, z, 4, FT + 1.5 - 9.25, 1.9, 'steel'); });
  const BT = FT + 1.5; // beam top = sill top
  for (let p = 0; p < 3; p++) box('foundation', 'beam', W / 2 - 2.25 + p * 1.5, W / 2 - 0.75 + p * 1.5, BT - 9.25, BT, 0, Lz, 'beam');
  box('foundation', 'sillPlate', 0, 5.5, FT, FT + 1.5, 0, Lz); box('foundation', 'sillPlate', W - 5.5, W, FT, FT + 1.5, 0, Lz);
  [18, 112].forEach(z => { cyl('foundation', 'anchorBolt', 2.75, z, FT - 8, FT + 2.6, 0.32, 'bolt'); cyl('foundation', 'anchorBolt', W - 2.75, z, FT - 8, FT + 2.6, 0.32, 'bolt'); });

  /* ---------- floor 1 with stair opening ---------- */
  const JD = 9.25, J0 = BT, F1 = J0 + JD + 0.625; // floor surface
  box('floor1', 'rimJoist', 0, 1.5, J0, J0 + JD, 0, Lz); box('floor1', 'rimJoist', W - 1.5, W, J0, J0 + JD, 0, Lz);
  const op = { x0: 60, x1: 96, z0: 40, z1: 160 }; // opening (stair runs along z)
  const jz = []; for (let z = 0.75; z < Lz; z += 16) jz.push(z);
  jz.forEach(z => {
    const onTrim = (z + 1.5 > op.z0 - 3 && z < op.z0) || (z + 1.5 > op.z1 && z < op.z1 + 3);
    const inOpen = z >= op.z0 && z + 1.5 <= op.z1;
    // left joists (lap over beam)
    if (onTrim) { /* replaced by the trimmer */ }
    else if (!inOpen) box('floor1', 'floorJoist', 1.5, W / 2 + 4, J0, J0 + JD, z, z + 1.5);
    else { box('opening', 'tail', 1.5, op.x0 - 3, J0, J0 + JD, z, z + 1.5); box('opening', 'tail', op.x1 + 3, W / 2 + 4, J0, J0 + JD, z, z + 1.5); }
    box('floor1', 'floorJoist', W / 2 - 4, W - 1.5, J0, J0 + JD, z + 1.5, z + 3);
  });
  // trimmers (doubled, full length on the left side)
  [[op.z0 - 3, op.z0 - 1.5], [op.z0 - 1.5, op.z0], [op.z1, op.z1 + 1.5], [op.z1 + 1.5, op.z1 + 3]].forEach(([a, b]) => box('opening', 'trimmer', 1.5, W / 2 + 4, J0, J0 + JD, a, b));
  // headers (doubled) across the opening ends
  [[op.x0 - 3, op.x0 - 1.5], [op.x0 - 1.5, op.x0], [op.x1, op.x1 + 1.5], [op.x1 + 1.5, op.x1 + 3]].forEach(([a, b]) => box('opening', 'header', a, b, J0, J0 + JD, op.z0, op.z1));
  // bridging rows at mid-span each side
  const bridgeRow = (x, side) => {
    for (let i = 0; i < jz.length - 1; i++) {
      const za = jz[i] + (side ? 3 : 1.5), zb = jz[i + 1] + (side ? 1.5 : 0);
      if (!side && za > op.z0 - 4 && za < op.z1 + 3) continue;
      strut('floor1', 'bridging', [x, J0 + 0.4, za], [x, J0 + JD - 0.4, zb], 0.75, 2.5, 'zy', 'wood2');
      strut('floor1', 'bridging', [x + 1, J0 + JD - 0.4, za], [x + 1, J0 + 0.4, zb], 0.75, 2.5, 'zy', 'wood2');
    }
  };
  bridgeRow(30, false); bridgeRow(W * 0.75, true);
  // subfloor sheets (leave the opening and a strip open so joists show)
  for (let sx = 0; sx < W; sx += 96) for (let sz = 0; sz < Lz; sz += 48) {
    const x0 = sx, x1 = Math.min(W, sx + 96) - 0.4, z0 = sz, z1 = Math.min(Lz, sz + 48) - 0.4;
    if (x1 > op.x0 - 3 && x0 < op.x1 + 3 && z1 > op.z0 && z0 < op.z1) {
      // split around opening
      if (x0 < op.x0 - 3) box('floor1', 'subfloor', x0, op.x0 - 3, J0 + JD, F1, z0, z1, 'ply');
      if (x1 > op.x1 + 3) box('floor1', 'subfloor', op.x1 + 3, x1, J0 + JD, F1, z0, z1, 'ply');
      if (z0 < op.z0) box('floor1', 'subfloor', Math.max(x0, op.x0 - 3), Math.min(x1, op.x1 + 3), J0 + JD, F1, z0, op.z0, 'ply');
      if (z1 > op.z1) box('floor1', 'subfloor', Math.max(x0, op.x0 - 3), Math.min(x1, op.x1 + 3), J0 + JD, F1, op.z1, z1, 'ply');
      continue;
    }
    if (sz >= 144 && sx >= 192) continue; // leave a corner open to show joists
    box('floor1', 'subfloor', x0, x1, J0 + JD, F1, z0, z1, 'ply');
  }
  /* ---------- stairs (basement to first floor) ---------- */
  const rise = F1 - 4, nR = Math.ceil(rise / 7.875), rH = rise / nR, run = 10, zTop = op.z1, zBot = zTop - (nR - 1) * run;
  [op.x0 + 0.5, (op.x0 + op.x1) / 2 - 0.75, op.x1 - 2].forEach(x => strut('stairs', 'stringer', [x + 0.75, 4 + rH - 9, zBot - 6], [x + 0.75, F1 - 9, zTop + 4], 1.5, 11.25, 'zy', 'stair'));
  for (let i = 1; i < nR; i++) {
    const y = 4 + i * rH, z = zBot + (i - 1) * run;
    box('stairs', 'tread', op.x0 + 0.5, op.x1 - 0.5, y - 1, y, z - 1, z + run, 'stair');
    box('stairs', 'riser', op.x0 + 0.5, op.x1 - 0.5, y - rH, y - 1, z, z + 0.75, 'wood2');
  }
  /* ---------- first floor walls ---------- */
  const wallSet = (g, y0, studLen, opts = {}) => {
    const yb = y0, ys = y0 + 1.5, yt = ys + studLen;
    const ext = [[0, 5.5], [W - 5.5, W]];
    ext.forEach(([a, b], side) => {
      box(g, 'bottomPlate', a, b, yb, ys, 0, Lz); box(g, 'topPlate', a, b, yt, yt + 1.5, 0, Lz); box(g, 'topPlate', a, b, yt + 1.5, yt + 3, 0, Lz, 'wood2');
      const win = opts.window && side === 0 ? opts.window : null;
      for (let z = 0; z <= Lz - 1.5; z += 16) {
        if (win && z + 1.5 > win.k0 && z < win.k1) {
          // cripples above lintel and below sill on layout
          box(g, 'cripple', a, b, win.lt, yt, z, z + 1.5); box(g, 'cripple', a, b, ys, win.sb, z, z + 1.5);
          continue;
        }
        box(g, 'stud', a, b, ys, yt, z, z + 1.5);
      }
      if (win) {
        box(g, 'kingStud', a, b, ys, yt, win.k0, win.k0 + 1.5); box(g, 'kingStud', a, b, ys, yt, win.k1 - 1.5, win.k1);
        box(g, 'jackStud', a, b, ys, win.lb, win.k0 + 1.5, win.z0); box(g, 'jackStud', a, b, ys, win.lb, win.z1, win.k1 - 1.5);
        box(g, 'lintel', a, b, win.lb, win.lt, win.k0 + 1.5, win.k1 - 1.5, 'lintel');
        box(g, 'roughSill', a, b, win.sb, win.sb + 1.5, win.z0, win.z1);
      }
    });
    if (opts.interior) {
      const a = W / 2 - 1.75, b = W / 2 + 1.75;
      box(g, 'intWall', a, b, yb, ys, 0, Lz, 'wood2'); box(g, 'intWall', a, b, yt, yt + 3, 0, Lz, 'wood2');
      for (let z = 0; z <= Lz - 1.5; z += 16) box(g, 'intWall', a, b, ys, yt, z, z + 1.5);
    }
    return yt + 3;
  };
  const studL1 = 104.625; // 9' wall
  const lb = F1 + 1.5 + 82, win = { z0: 72, z1: 120, k0: 72 - 3, k1: 120 + 3, lb, lt: lb + 9.25, sb: lb - 48 - 1.5 };
  const C1 = wallSet('walls1', F1, studL1, { window: win, interior: true });
  /* ---------- second floor ---------- */
  const J2 = C1, F2 = J2 + JD + 0.625;
  box('floor2', 'rimJoist', 0, 1.5, J2, J2 + JD, 0, Lz); box('floor2', 'rimJoist', W - 1.5, W, J2, J2 + JD, 0, Lz);
  jz.forEach(z => { box('floor2', 'floorJoist', 1.5, W / 2 + 4, J2, J2 + JD, z, z + 1.5); box('floor2', 'floorJoist', W / 2 - 4, W - 1.5, J2, J2 + JD, z + 1.5, z + 3); });
  for (let sx = 0; sx < W; sx += 96) for (let sz = 0; sz < Lz; sz += 48) box('floor2', 'subfloor', sx, Math.min(W, sx + 96) - 0.4, J2 + JD, F2, sz, Math.min(Lz, sz + 48) - 0.4, 'ply');
  Object.values(groups.floor2.children).forEach(m => m.userData.layer += 5);
  const C2 = wallSet('walls2', F2, 92.625, { interior: true });
  groups.walls2.children.forEach(m => m.userData.layer += 5);
  /* ---------- roof: rafters ---------- */
  const pitch = 6 / 12, oh = 14, ridgeY = C2 + (W / 2) * pitch;
  const rz = []; for (let z = 0.75; z < Lz; z += 24) rz.push(z);
  rz.forEach((z, i) => {
    box('roofR', 'ceilingJoist', 0, W / 2 + 6, C2, C2 + 7.25, z + 1.5, z + 3);
    box('roofR', 'ceilingJoist', W / 2 - 6, W, C2, C2 + 7.25, z + 3, z + 4.5);
    strut('roofR', 'rafter', [-oh, C2 + 3 - oh * pitch, z], [W / 2 - 0.4, ridgeY + 3, z], 1.5, 7.25, 'xy');
    strut('roofR', 'rafter', [W / 2 + 0.4, ridgeY + 3, z], [W + oh, C2 + 3 - oh * pitch, z], 1.5, 7.25, 'xy');
    if (i % 2 === 0) { const yc = C2 + (ridgeY - C2) / 2 + 4; const xi = (yc - 4 - C2) / pitch; box('roofR', 'collarTie', xi, W - xi, yc, yc + 3.5, z + 1.5, z + 3, 'wood2'); }
  });
  box('roofR', 'ridgeBoard', W / 2 - 0.375, W / 2 + 0.375, ridgeY - 2, ridgeY + 9, -2, Lz + 2, 'wood2');
  groups.roofR.children.forEach(m => m.userData.layer = 13 + (m.userData.term === 'ridgeBoard' ? 1 : 0));
  /* ---------- roof: cathedral ---------- */
  const rbD = 11.25, rbTop = ridgeY + 4;
  for (let p = 0; p < 3; p++) box('roofC', 'ridgeBeam', W / 2 - 2.25 + p * 1.5, W / 2 - 0.75 + p * 1.5, rbTop - rbD, rbTop, -2, Lz + 2, 'beam');
  [6, 96, 186].forEach(z => box('roofC', 'ridgePost', W / 2 - 2.75, W / 2 + 2.75, C2, rbTop - rbD, z - 2.75, z + 2.75, 'wood2'));
  rz.forEach(z => {
    strut('roofC', 'roofJoist', [-oh, C2 + 6 - oh * pitch, z], [W / 2 - 2.4, rbTop + 4, z], 1.5, 11.25, 'xy');
    strut('roofC', 'roofJoist', [W / 2 + 2.4, rbTop + 4, z + 1.5], [W + oh, C2 + 6 - oh * pitch, z + 1.5], 1.5, 11.25, 'xy');
  });
  groups.roofC.children.forEach(m => m.userData.layer = 13 + (m.userData.term === 'ridgeBeam' ? 1 : 0));

  /* ---------- dimension overlays ---------- */
  const red = new T.LineBasicMaterial({ color: 0xD0392B, depthTest: false });
  function label(text, pos) {
    const c = document.createElement('canvas'); const ctx = c.getContext('2d'); const fs = 44;
    ctx.font = `600 ${fs}px Barlow, Arial, sans-serif`; const w = Math.ceil(ctx.measureText(text).width) + 28; c.width = w; c.height = fs + 22;
    ctx.font = `600 ${fs}px Barlow, Arial, sans-serif`; ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fillRect(0, 0, c.width, c.height); ctx.strokeStyle = '#D0392B'; ctx.lineWidth = 4; ctx.strokeRect(2, 2, c.width - 4, c.height - 4);
    ctx.fillStyle = '#B22A1E'; ctx.textBaseline = 'middle'; ctx.fillText(text, 14, c.height / 2 + 2);
    const tex = new T.CanvasTexture(c); const sp = new T.Sprite(new T.SpriteMaterial({ map: tex, depthTest: false })); sp.renderOrder = 10;
    const sc = 0.2; sp.scale.set(c.width * sc, c.height * sc, 1); sp.position.set(...pos); return sp;
  }
  function dim(g, a, b, text, off = [0, 0, 0]) {
    const pts = [new T.Vector3(...a), new T.Vector3(...b)];
    const l = new T.Line(new T.BufferGeometry().setFromPoints(pts), red); l.renderOrder = 9; g.add(l);
    const tick = (p) => { const dir = new T.Vector3(...b).sub(new T.Vector3(...a)).normalize(); const perp = Math.abs(dir.y) > 0.9 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 1, 0); const t = new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(...p).addScaledVector(perp, -5), new T.Vector3(...p).addScaledVector(perp, 5)]), red); t.renderOrder = 9; g.add(t); };
    tick(a); tick(b);
    g.add(label(text, [(a[0] + b[0]) / 2 + off[0], (a[1] + b[1]) / 2 + off[1], (a[2] + b[2]) / 2 + off[2]]));
  }
  const DIM = {};
  const dg = k => { const g = new T.Group(); g.visible = false; root.add(g); DIM[k] = g; return g; };
  let g;
  g = dg('floor'); dim(g, [fdn, J0 - 2, -4], [W / 2 - 2.25, J0 - 2, -4], 'Joist clear span', [0, -12, 0]); dim(g, [W / 2 + 2.25, J0 - 2, -4], [W - fdn, J0 - 2, -4], 'Joist clear span', [0, -12, 0]);
  g = dg('foundation'); dim(g, [W / 2 + 8, BT - 12, colZ[0] + 2], [W / 2 + 8, BT - 12, colZ[1] - 2], 'Beam clear span = column spacing − 100 mm', [0, -14, 0]); dim(g, [0, FT + 26, -6], [W / 2, FT + 26, -6], 'Supported length ≈ ½ width', [0, 12, 0]);
  g = dg('wall'); dim(g, [-10, F1, 8], [-10, C1, 8], 'Wall height 109 1/8"', [-6, 12, 12]); dim(g, [-22, F1 + 1.5, 36], [-22, F1 + 1.5 + studL1, 36], 'Stud 104 5/8"', [-6, -16, 10]); dim(g, [-6, win.sb + 1.5, win.z0], [-6, win.sb + 1.5, win.z1], 'RSO = lintel clear span', [-8, -12, 0]);
  g = dg('opening'); dim(g, [op.x0 - 10, F1 + 6, op.z0], [op.x0 - 10, F1 + 6, op.z1], 'Header length', [-22, 6, 0]); dim(g, [op.x0, F1 + 6, op.z1 + 14], [op.x1, F1 + 6, op.z1 + 14], 'Opening width', [0, 10, 0]);
  g = dg('stairs'); dim(g, [op.x1 + 12, 4, zTop + 6], [op.x1 + 12, F1, zTop + 6], 'Total rise (floor to floor)', [26, 0, 0]); dim(g, [op.x1 + 12, 6, zBot], [op.x1 + 12, 6, zTop], 'Total run', [18, -10, 0]);
  g = dg('roofR'); dim(g, [5.5, C2 + 24, Lz + 8], [W / 2, C2 + 24, Lz + 8], 'Rafter span – measured horizontally', [0, 12, 0]); dim(g, [W / 2 + 10, C2 + 10, Lz + 8], [W / 2 + 10, ridgeY, Lz + 8], 'Collar tie at mid-height halves it', [44, 0, 0]);
  g = dg('roofC'); dim(g, [5.5, C2 + 24, Lz + 8], [W / 2, C2 + 24, Lz + 8], 'Roof joist span – horizontal', [0, 12, 0]); dim(g, [W / 2, rbTop + 18, 6 + 2.75], [W / 2, rbTop + 18, 96 - 2.75], 'Ridge beam clear span', [0, 12, 0]);
  let dimsOn = false;

  /* ---------- view logic ---------- */
  let curView = 'whole', explodeK = 0, selTerm = null;
  function paint() {
    const v = VIEWS3[curView];
    Object.entries(groups).forEach(([k, grp]) => {
      const focus = v.focus.includes(k), ghost = v.ghost.includes(k);
      grp.visible = focus || ghost;
      grp.children.forEach(m => {
        const t = m.userData.term;
        m.userData.ghost = ghost;
        m.material = ghost ? ghostOf[m.userData.mk] : (selTerm && t === selTerm ? HL : M[m.userData.mk]);
        m.userData.edge.material = ghost ? edgeGhost : edgeMat;
      });
    });
    Object.entries(DIM).forEach(([k, d]) => d.visible = dimsOn && k === curView);
    render();
  }
  function applyView(v, moveCam) {
    curView = v; const V = VIEWS3[v];
    if (moveCam) { const tg = new T.Vector3(...V.tgt); const k = Math.max(1, 1.45 / Math.max(0.5, camera.aspect)); tween(new T.Vector3(...V.cam).sub(tg).multiplyScalar(k).add(tg), tg); }
    paint();
  }
  let anim = null;
  function tween(toPos, toTgt) {
    const fromP = camera.position.clone(), fromT = controls.target.clone(); const t0 = performance.now(); const dur = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 520;
    cancelAnimationFrame(anim);
    const step = (now) => { let k = Math.min(1, (now - t0) / dur); k = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; camera.position.lerpVectors(fromP, toPos, k); controls.target.lerpVectors(fromT, toTgt, k); controls.update(); render(); if (k < 1) anim = requestAnimationFrame(step); };
    anim = requestAnimationFrame(step);
  }
  function explode(k) { explodeK = k; meshes.forEach(m => { m.position.y = m.userData.base.y + m.userData.layer * 16 * k; }); render(); }
  function highlight(term) { selTerm = term; paint(); }
  /* picking */
  const ray = new T.Raycaster(); const ptr = new T.Vector2(); let down = null;
  const tip = h(`<div style="position:absolute;pointer-events:none;background:var(--ink);color:var(--sheet);font-size:.78rem;font-weight:600;padding:2px 8px;border-radius:3px;display:none;white-space:nowrap;z-index:2"></div>`); vp.appendChild(tip);
  function pickAt(ev) {
    const r = renderer.domElement.getBoundingClientRect(); ptr.x = ((ev.clientX - r.left) / r.width) * 2 - 1; ptr.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
    ray.setFromCamera(ptr, camera);
    const cands = meshes.filter(m => m.parent.visible && !m.userData.ghost && m.userData.term);
    const hit = ray.intersectObjects(cands, false)[0];
    return hit ? hit.object.userData.term : null;
  }
  renderer.domElement.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
  renderer.domElement.addEventListener('pointerup', e => { if (!down) return; const moved = Math.hypot(e.clientX - down[0], e.clientY - down[1]); down = null; if (moved > 5) return; const t = pickAt(e); if (t) onPick(t, false); });
  renderer.domElement.addEventListener('pointermove', e => {
    if (e.buttons) { tip.style.display = 'none'; return; }
    const t = pickAt(e); renderer.domElement.style.cursor = t ? 'pointer' : 'grab';
    if (t && TERMS[t]) { const r = vp.getBoundingClientRect(); tip.textContent = TERMS[t].name; tip.style.display = 'block'; tip.style.left = Math.min(e.clientX - r.left + 14, r.width - 160) + 'px'; tip.style.top = (e.clientY - r.top + 12) + 'px'; } else tip.style.display = 'none';
  });
  renderer.domElement.addEventListener('pointerleave', () => tip.style.display = 'none');
  function render() { renderer.render(scene, camera); }
  function resize() { const w = vp.clientWidth, hh = vp.clientHeight; if (!w || !hh) return; renderer.setSize(w, hh, false); camera.aspect = w / hh; camera.updateProjectionMatrix(); render(); }
  controls.addEventListener('change', render);
  new ResizeObserver(resize).observe(vp);
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', setBg);
  new MutationObserver(setBg).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  camera.position.set(...VIEWS3.whole.cam); controls.target.set(...VIEWS3.whole.tgt); controls.update();
  Object.assign(G3D, { ready: true, applyView, explode, highlight, resize, setCam: (p, t) => { camera.position.set(...p); controls.target.set(...t); controls.update(); render(); }, dims: on => { dimsOn = on; paint(); } });
  setBg(); resize(); { const V = VIEWS3.whole, tg = new T.Vector3(...V.tgt), k = Math.max(1, 1.45 / Math.max(0.5, camera.aspect)); camera.position.copy(new T.Vector3(...V.cam).sub(tg).multiplyScalar(k).add(tg)); controls.target.copy(tg); controls.update(); }
  applyView(G3D.view || 'whole', G3D.view && G3D.view !== 'whole');
  if (G3D.sel) highlight(G3D.sel);
}


