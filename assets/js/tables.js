/* ===== Section 3: Tables & SB-1 ===== */
const TLIST = [
  { id: 'sb1', name: 'SB-1 climate data', sub: 'Ss, Sr and wind for 237 places' },
  { id: 'TA', name: '9.23.4.2-A Floor joists', sub: 'General cases', img: ['tA', 'lumber', 'bridging'] },
  { id: 'TB', name: '9.23.4.2-H / I / J Built-up beams', sub: '1, 2 or 3 floors', img: ['tH', 'tI', 'tJ', 'tH-dia'] },
  { id: 'TK', name: '9.23.4.2-K Glulam beams', sub: '20f-E', img: ['tK', 'tK-dia'] },
  { id: 'TSteel', name: '9.23.4.3 Steel beams', sub: '1 or 2 storeys', img: ['tSteel', 'tSteel-dia'] },
  { id: 'TStud', name: '9.23.10.1 Studs', sub: 'Size and spacing', img: ['tStud', 'stud-notes', 'wall-heights', 'wall-offset'] },
  { id: 'TTall', name: '9.23.10.1-A / B Tall walls', sub: 'Brick or siding', img: ['tTallA', 'tTallB', 'tallwall-example'] },
  { id: 'TLintel', name: '9.23.12.3-C Lintels', sub: 'SPF, exterior & interior', img: ['tLintel', 'lintel-dia', 'lintel-loads'] },
  { id: 'TRafter', name: '9.23.4.2-F / G Rafters', sub: 'By snow load', img: ['tF', 'tG', 'rafter-dia'] },
  { id: 'TC', name: '9.23.4.2-C Ceiling joists', sub: 'Attic not accessible', img: ['tC'] },
  { id: 'TRoofJ', name: '9.23.4.2-D / E Roof joists', sub: 'Sloped ceilings', img: ['tD', 'tE', 'roofjoist-dia'] },
  { id: 'TL', name: '9.23.4.2-L Ridge beams', sub: 'Roof and ceiling only', img: ['tL', 'ridge-dia'] },
  { id: 'T984', name: '9.8.4.1 Stairs', sub: 'Rise, run, headroom', img: ['fig-steps', 'fig-treads', 'stair-lesson'] },
  { id: 'part9', name: 'Application of Part 9', sub: 'Limits & key points', img: ['app-part9', 'cantilever'] },
  { id: 'conv', name: 'Unit converter', sub: 'ft-in ↔ mm, fractions' }
];
INIT.tables = (root) => {
  root.innerHTML = `<div class="head"><h2><small>Section 3 · Tables &amp; SB-1</small>The tables you'll use on the test</h2>
    <p>Each table is shown two ways: a clean interactive copy with a <b>span finder</b>, and the original page cut from your print package. Tap any page image to enlarge it.</p></div>
    <div class="tlayout"><nav class="tnav sheet pad" aria-label="Tables">${TLIST.map(t => `<button type="button" data-t="${t.id}" aria-pressed="false"><b>${t.name}</b><span>${t.sub}</span></button>`).join('')}</nav><div id="tb-view" style="min-width:0"></div></div>`;
  const view = $('#tb-view', root);
  const open = (id, arg) => { $$('.tnav button', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.t === id)); renderT(view, id, arg); store.set('tbl', id); };
  $$('.tnav button', root).forEach(b => b.onclick = () => { open(b.dataset.t); if (innerWidth < 860) view.scrollIntoView({ behavior: 'smooth' }); });
  window.TABLES = { open };
  open(store.get('tbl', 'sb1'));
};
function finderHTML(opts) {
  return `<div class="row sheet pad" style="margin-bottom:10px;gap:12px">${opts}<label class="row small">Required span <input class="field" id="tf-span" style="width:90px" inputmode="decimal" placeholder="m" aria-label="Required span in metres"> m</label><span class="tiny muted">Cells that reach the span turn green.</span></div>`;
}
function applyFinder(box) {
  const inp = $('#tf-span', box.parentElement) || $('#tf-span');
  const v = parseFloat(inp && inp.value);
  $$('td', box).forEach(td => { if (td.classList.contains('rh')) return; const n = parseFloat(td.textContent); td.classList.toggle('okc', !isNaN(v) && !isNaN(n) && n >= v); });
}
function renderT(view, id, arg) {
  const E = ENG; const t = TLIST.find(x => x.id === id);
  const imgs = (t.img || []).map(k => `<div>${imgTag(k)}</div>`).join('');
  const orig = imgs ? `<h4 style="margin:18px 0 8px">Original pages</h4><div class="split">${imgs}</div>` : '';
  if (id === 'sb1') return renderSB1(view, arg);
  if (id === 'conv') return renderConv(view);
  if (id === 'part9') { view.innerHTML = `<div class="sheet pad" style="display:grid;gap:10px"><h3>Application of Part 9 (2024 OBC)</h3><div class="tscroll"><table class="ct"><tr><th>Limit</th><th>Answer</th><th>Reference</th></tr>${[['Maximum storeys in building height', '3', 'A-1.3.3.3.(1)'], ['Maximum building area', '600 m² (6 458 ft²)', 'A-1.3.3.3.(1)'], ['Allowable major occupancies', 'C, D, E, F2, F3', 'A-1.3.3.3.(1)(b-f)'], ['Maximum live load on floors', '2.4 kPa (50 psf)', '9.4.1.1.(2)'], ['Bracing for walls and roofs', 'clad, sheathed or braced on at least one side', '9.4.2.1.(1)(a)'], ['Maximum spacing of small framing members', '610 mm (24" o.c.)', '9.4.2.1.(1)(b)'], ['Maximum clear span of any structural member', '12.2 m (40 ft)', '9.4.2.1.(1)(c)'], ['Clear span of supported floor joists (footings)', '4.9 m (16\'-0")', '9.15.3.3.(1)(b)'], ['Point loads', 'must be engineered', '9.23.4']].map(r => `<tr><td class="rh" style="white-space:normal">${r[0]}</td><td style="white-space:normal">${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table></div>${orig}</div>`; return; }
  let ctrl = '', make;
  const sel = (id, opts, val) => `<select class="field" id="${id}">${opts.map(o => `<option value="${o[0]}" ${String(o[0]) === String(val) ? 'selected' : ''}>${o[1]}</option>`).join('')}</select>`;
  const Sopts = E.SCOLS.map(s => [s, 'S = ' + s.toFixed(1) + ' kPa']);
  if (id === 'TA') { make = () => renderTable({ id: 'TA' }); }
  if (id === 'TC') { make = () => renderTable({ id: 'TC' }); }
  if (id === 'TL') { make = () => renderTable({ id: 'TL' }); }
  if (id === 'T984') { make = () => renderTable({ id: 'T984' }) + `<div class="callout blue" style="margin-top:10px">Headroom: 1 950 mm in a dwelling unit (9.8.2.2.(3)), 2 050 mm elsewhere. Max flight height 3.7 m (9.8.3.3). Tread depth = run + nosing. Risers: 5 mm between adjacent, 10 mm across the flight (9.8.4.4).</div>`; }
  if (id === 'TB') { ctrl = `<label class="small">Floors supported ${sel('tf-a', [['TH', '1 floor (H)'], ['TI', '2 floors (I)'], ['TJ', '3 floors (J)']], 'TH')}</label>`; make = () => renderTable({ id: $('#tf-a').value }); }
  if (id === 'TK') { ctrl = `<label class="small">Storeys ${sel('tf-a', [[1, '1'], [2, '2'], [3, '3']], 1)}</label>`; make = () => renderTable({ id: 'TK', storeys: +$('#tf-a').value }); }
  if (id === 'TSteel') { ctrl = `<label class="small">Storeys ${sel('tf-a', [[1, '1'], [2, '2']], 1)}</label>`; make = () => renderTable({ id: 'TSteel', storeys: +$('#tf-a').value }); }
  if (id === 'TRafter' || id === 'TRoofJ') { ctrl = `<label class="small">${sel('tf-a', Sopts, 1)}</label>`; make = () => renderTable({ id, S: +$('#tf-a').value }); }
  if (id === 'TLintel') { ctrl = `<label class="small">Supports ${sel('tf-a', E.D.TLintel.loads.map(k => [k, E.LOADNAME[k]]), 'roof')}</label>`; make = () => renderTable({ id: 'TLintel', load: $('#tf-a').value }); }
  if (id === 'TStud') { ctrl = ''; make = () => renderTable({ id: 'TStud', loads: '' }) + `<p class="tcap">Interior walls and the "no load" rows are on the original page below.</p>`; }
  if (id === 'TTall') { ctrl = `<label class="small">Cladding ${sel('tf-a', [['TTallA', 'Brick veneer (A)'], ['TTallB', 'Siding / stucco (B)']], 'TTallA')}</label><label class="small">${sel('tf-b', Sopts, 2)}</label>`; make = () => renderTable({ id: $('#tf-a').value, S: +$('#tf-b').value }); }
  const finder = !['TStud', 'TTall', 'T984'].includes(id);
  view.innerHTML = `<div class="sheet pad" style="display:grid;gap:10px"><h3>${t.name}</h3>${finder ? finderHTML(ctrl) : (ctrl ? `<div class="row">${ctrl}</div>` : '')}<div id="tf-out"></div>${orig}</div>`;
  const out = $('#tf-out', view);
  const draw = () => { out.innerHTML = make(); $$('a[data-img]', out).forEach(a => a.parentElement.remove()); if (finder) applyFinder(out); };
  draw();
  $$('select', view).forEach(s => s.onchange = draw);
  const sp = $('#tf-span', view); if (sp) sp.oninput = () => applyFinder(out);
}
function renderSB1(view, q) {
  const E = ENG;
  view.innerHTML = `<div class="sheet pad" style="display:grid;gap:12px">
    <h3>SB-1 Table 2 · Climatic design data</h3>
    <div class="row"><input class="field grow" id="sb-q" placeholder="Type a town, e.g. London, Kanata, Windsor" aria-label="Search SB-1 locations" value="${esc(q || '')}"></div>
    <div class="sbres"><div class="sbrow h"><span>Location</span><span class="num">Ss</span><span class="num">Sr</span><span class="num hide-s">q 1/10</span><span class="num hide-s">q 1/50</span><span class="num">S → col</span></div><div id="sb-list" class="sbres"></div></div>
    <div id="sb-detail"></div>
    <div class="callout blue small">S = C<sub>b</sub>·S<sub>s</sub> + S<sub>r</sub> with C<sub>b</sub> = 0.55 (0.45 only when the whole roof is 4.3 m wide or less). Never less than 1.0 kPa. Round up to the table column. Wind for tall walls: use the 1/50 column.</div>
  </div>`;
  const list = $('#sb-list', view), det = $('#sb-detail', view);
  const pop = ['London', 'Kitchener', 'Ottawa (Kanata)', 'Toronto (City Hall)', 'Windsor', 'Sudbury', 'Walkerton', 'Thunder Bay'];
  const show = c => {
    const s = E.snowCalc(c[1], c[2]);
    det.innerHTML = `<div class="split" style="align-items:start"><div style="display:grid;gap:8px"><h4>${esc(c[0])}</h4>
      <p><span class="formula">S = 0.55 × ${c[1]} + ${c[2]} = ${s.raw.toFixed(2)} kPa</span></p>
      <p>${s.min ? 'Below 1.0 → use <b>1.0 kPa</b>. ' : ''}Specified snow load <b>${s.S.toFixed(2)} kPa</b> → table column <b>${s.col.toFixed(1)} kPa</b></p>
      <p>Wind (1/50) <b>${c[4]} kPa</b> → tall wall column <b>${E.windCol(c[4])} kPa</b></p></div>
      <div>${imgTag('sb1-' + c[5])}</div></div>`;
  };
  const run = () => {
    const v = $('#sb-q', view).value.trim().toLowerCase();
    const rows = v ? E.D.SB1.filter(c => c[0].toLowerCase().includes(v)).slice(0, 40) : E.D.SB1.filter(c => pop.includes(c[0]));
    list.innerHTML = rows.map((c, i) => { const s = E.snowCalc(c[1], c[2]); return `<button type="button" class="sbrow" data-i="${E.D.SB1.indexOf(c)}" style="cursor:pointer;text-align:left;font:inherit;color:inherit"><span>${esc(c[0])}</span><span class="num">${c[1].toFixed(1)}</span><span class="num">${c[2].toFixed(1)}</span><span class="num hide-s">${c[3].toFixed(2)}</span><span class="num hide-s">${c[4].toFixed(2)}</span><span class="num">${s.S.toFixed(2)} → ${s.col.toFixed(1)}</span></button>`; }).join('') || '<p class="muted small">No match. SB-1 says not to interpolate for unlisted places – use the nearest listed location your instructor accepts.</p>';
    $$('[data-i]', list).forEach(b => b.onclick = () => show(E.D.SB1[+b.dataset.i]));
    if (rows.length === 1) show(rows[0]);
  };
  $('#sb-q', view).oninput = run; run();
  if (!q) show(E.D.SB1.find(c => c[0] === 'London'));
}
function renderConv(view) {
  view.innerHTML = `<div class="sheet pad" style="display:grid;gap:14px;max-width:720px">
    <h3>Unit converter</h3>
    <div class="row"><label class="small">Feet <input class="field" id="cv-ft" style="width:80px" inputmode="decimal" value="16"></label><label class="small">Inches <input class="field" id="cv-in" style="width:80px" inputmode="decimal" value="5"></label><label class="small">Fraction <select class="field" id="cv-fr">${['0', '1/8', '1/4', '3/8', '1/2', '5/8', '3/4', '7/8'].map(f => `<option>${f}</option>`).join('')}</select></label></div>
    <p id="cv-out1" class="formula"></p>
    <div class="row"><label class="small">Millimetres <input class="field" id="cv-mm" style="width:120px" inputmode="decimal" value="2772"></label></div>
    <p id="cv-out2" class="formula"></p>
    <div class="tscroll"><table class="ct"><caption>Quick reference</caption><tr><th>Item</th><th>Imperial</th><th>Metric</th></tr>
    ${[['8\' wall (before drywall)', '97 1/8"', '2 467 mm'], ['9\' wall', '109 1/8"', '2 772 mm'], ['10\' wall', '121 1/8"', '3 077 mm'], ['12\' wall', '145 1/8"', '3 686 mm'], ['3 plates', '4 1/2"', '114 mm'], ['Max riser, private', '7 7/8"', '200 mm'], ['Max riser, public', '7.087"', '180 mm'], ['Column width', '4"', '100 mm'], ['12" / 16" / 24" o.c.', '', '300 / 400 / 600 mm'], ['2x4 · 2x6 · 2x8 · 2x10 · 2x12', '3½ · 5½ · 7¼ · 9¼ · 11¼"', '89 · 140 · 184 · 235 · 286']].map(r => `<tr><td class="rh">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table></div></div>`;
  const f = () => { const ft = parseFloat($('#cv-ft', view).value) || 0, inch = parseFloat($('#cv-in', view).value) || 0; const fr = $('#cv-fr', view).value; const fv = fr === '0' ? 0 : (+fr.split('/')[0] / +fr.split('/')[1]); const tot = ft * 12 + inch + fv; $('#cv-out1', view).textContent = `${ENG.ftin(tot)} = ${ENG.num(tot)}" = ${(tot * 25.4).toFixed(1)} mm = ${(tot * 0.0254).toFixed(3)} m`; };
  const g = () => { const mm = parseFloat($('#cv-mm', view).value) || 0; const inch = mm / 25.4; $('#cv-out2', view).textContent = `${mm} mm = ${inch.toFixed(3)}" ≈ ${ENG.ftin(inch)} (nearest 1/8")`; };
  $$('input,select', view).forEach(i => i.oninput = () => { f(); g(); }); f(); g();
}

