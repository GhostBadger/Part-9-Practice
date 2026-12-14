/* ===== core UI: router, helpers, table renderer, section drawing, solutions ===== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('p9lab:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('p9lab:' + k, JSON.stringify(v)); } catch (e) { } }
};
function toast(msg) { const t = h(`<div class="toast" role="status">${esc(msg)}</div>`); document.body.appendChild(t); setTimeout(() => t.remove(), 1800); }
const IMG = {
  'app-part9': ['Application of Part 9', 'Course handout'], tA: ['Table 9.23.4.2-A Floor joists', 'Print package p. 281'], tC: ['Table 9.23.4.2-C Ceiling joists', 'p. 285'],
  tD: ['Table 9.23.4.2-D Roof joists 1.0–2.0 kPa', 'p. 287'], tE: ['Table 9.23.4.2-E Roof joists 2.5–3.0 kPa', 'p. 289'], tF: ['Table 9.23.4.2-F Rafters 1.0–2.0 kPa', 'p. 291'], tG: ['Table 9.23.4.2-G Rafters 2.5–3.0 kPa', 'p. 293'],
  tH: ['Table 9.23.4.2-H Built-up beams, 1 floor', 'p. 295'], tI: ['Table 9.23.4.2-I Built-up beams, 2 floors', 'p. 297'], tJ: ['Table 9.23.4.2-J Built-up beams, 3 floors', 'p. 299'], tK: ['Table 9.23.4.2-K Glulam beams', 'p. 300'],
  tL: ['Table 9.23.4.2-L Ridge beams & lintels (roof only)', 'p. 301'], tSteel: ['Table 9.23.4.3 Steel beams', 'p. 161'], tStud: ['Table 9.23.10.1 Studs', 'p. 168'], tTallA: ['Table 9.23.10.1-A Tall walls, brick', 'p. 312'], tTallB: ['Table 9.23.10.1-B Tall walls, siding', 'p. 313'],
  tLintel: ['Table 9.23.12.3-C SPF lintels', 'p. 322'], 'tH-dia': ['Supported length & clear span', 'Print package'], 'tI-dia': ['Beam supporting 2 floors', 'Print package'], 'tJ-dia': ['Beam supporting 3 floors', 'Print package'], 'tK-dia': ['Glulam beam notes', 'Print package'], 'tSteel-dia': ['Steel beam notes', 'Print package'],
  lumber: ['Kiln-dried lumber sizes', 'Post-it'], bridging: ['Bridging & strapping', 'Print package'], cantilever: ['Cantilevered floor joists', 'Print package'], 'stud-notes': ['Wall framing assumptions', 'Post-it'], 'wall-heights': ['Wall heights & stud lengths', 'Post-it'], 'wall-offset': ['Support of walls (offsets)', 'Print package'],
  'lintel-dia': ['Lintel, RSO, trimmer & king studs', 'Print package'], 'lintel-loads': ['What a lintel supports', 'Print package'], 'rafter-dia': ['Rafters, collar tie, ceiling joists', 'Print package'], 'ridge-dia': ['Ridge beam', 'Print package'], 'roofjoist-dia': ['Roof joists', 'Print package'],
  'stair-lesson': ['Stair section', 'Stair lesson F25'], 'stair-step2': ['Stair worked example', 'Stair lesson'], 'stair-step3': ['Stair worked example', 'Stair lesson'], 'stair-step4': ['Stair worked example', 'Stair lesson'],
  'review-q1': ['Test 1 review – Question 1', 'Review F26'], 'review-q2': ['Test 1 review – Question 2', 'Review F26'], 'review-q3': ['Test 1 review – Question 3', 'Review F26'], 'beamquiz-a': ['Floor beam quiz A', 'Quiz F25'], 'floorwall-a': ['Floors & walls quiz A', 'Quiz F25'], 'tallwall-example': ['Tall wall example', 'Handout'],
  'a1-detail': ['A1 Q44 detail sketch', 'A1 answer key'], 'a3-roof': ['Intersecting roof (A3 Q30–36)', 'A3 answer key'],
  'hint-tH': ['Table 9.23.4.2-H marked up by the teacher', 'A1 Helpful Hints'], 'hint-tK': ['Table 9.23.4.2-K marked up by the teacher', 'A1 Helpful Hints'], 'hint-tSteel': ['Table 9.23.4.3 marked up by the teacher', 'A1 Helpful Hints'],
  'tw-sketch': ['Tall wall example: the house', 'F25 Tall Wall Example'], 'tw-step1': ['Tall wall example: Step 1 (height and stud length)', 'F25 Tall Wall Example'], 'tw-heads': ['Tall wall tables: the four inputs, colour-coded', 'F25 Tall Wall Example'],
  'tw-snow': ['SB-1: London snow and rain loads', 'F25 Tall Wall Example'], 'tw-wind': ['SB-1: London wind pressure (1/50)', 'F25 Tall Wall Example'], 'tw-roof': ['Supported roof length = half the truss', 'F25 Tall Wall Example'],
  'tw-tableA': ['Table 9.23.10.1-A marked up by the teacher (answer D)', 'F25 Tall Wall Example'], 'tw-step4': ['Stucco → Table 9.23.10.1-B (answer B)', 'F25 Tall Wall Example'],
  'fig-treads': ['Figure A-9.8.4-A Types of treads', 'Appendix A'], 'fig-steps': ['Figure A-9.8.4-B Elements of steps', 'Appendix A'], 'fig-splice': ['Figure A-9.23.8.3 Joints in built-up beams', 'Appendix A']
};
/* image source: inlined data (standalone build) or the img/ folder */
const imgSrc = k => (window.IMGDATA && window.IMGDATA[k]) || 'img/' + k + '.webp';
function imgTag(key, extra = '') {
  const m = IMG[key] || [key, ''];
  return `<figure style="margin:0" ${extra}><img class="cut" loading="lazy" src="${imgSrc(key)}" alt="${esc(m[0])}" data-zoom="1"><figcaption class="tcap">${esc(m[0])}${m[1] ? ' · <span class="muted">' + esc(m[1]) + '</span>' : ''}</figcaption></figure>`;
}
document.addEventListener('click', e => {
  const im = e.target.closest('img[data-zoom]');
  if (!im) return;
  const lb = h(`<div class="lb" role="dialog" aria-label="Enlarged figure"><img src="${im.getAttribute('src')}" alt="${esc(im.alt)}"><button type="button">Close ✕</button></div>`);
  lb.addEventListener('click', ev => { if (ev.target === lb || ev.target.tagName === 'BUTTON') lb.remove(); });
  document.addEventListener('keydown', function k(ev) { if (ev.key === 'Escape') { lb.remove(); document.removeEventListener('keydown', k); } });
  document.body.appendChild(lb);
});

/* ---------- router ---------- */
const VIEWS = ['asg', 'glossary', 'guides', 'tables', 'practice', 'compete'];
const inited = {};
const INIT = {};
function show(v) {
  if (!VIEWS.includes(v)) v = 'asg';
  $$('.tab').forEach(t => t.setAttribute('aria-selected', t.dataset.v === v ? 'true' : 'false'));
  $$('section.view').forEach(s => s.classList.toggle('on', s.id === 'v-' + v));
  if (!inited[v] && INIT[v]) { inited[v] = true; INIT[v]($('#v-' + v)); }
  if (v === 'glossary' && typeof G3D !== 'undefined' && G3D.resize) setTimeout(G3D.resize, 30);
  store.set('view', v);
  try { if (location.hash.slice(1) !== v) history.replaceState(null, '', '#' + v); } catch (e) { }
  window.scrollTo({ top: 0 });
}
function goTo(v, then) { show(v); if (then) setTimeout(then, 40); }

/* ---------- table renderer ---------- */
const E_ = () => window.ENG;
function hl(cls, cond) { return cond ? ' ' + cls : ''; }
function renderTable(ref) {
  if (!ref) return '';
  const E = E_(), D = E.D; const span = ref.span;
  const cell = (v, ri, ci, opt = {}) => {
    let c = '';
    const isHit = ri === ref.row && ci === ref.col && v != null;
    if (isHit) c = 'hit';
    else if (opt.path) c = 'path' + (span != null && typeof v === 'number' && v < span ? ' fail' : '');
    return `<td class="${c}">${v == null ? '–' : v}</td>`;
  };
  const fx = v => typeof v === 'number' ? v.toFixed(2) : v;
  if (ref.id === 'TA') {
    const groups = ['With strapping', 'With bridging', 'Strapping + bridging'];
    let html = `<table class="ct"><caption>Table 9.23.4.2-A · Floor joists, General Cases · SPF No.1/No.2 · max span (m)</caption><tr><th rowspan="2">Size</th>${groups.map((g, i) => `<th colspan="3" class="${Math.floor(ref.col / 3) === i ? 'hcol' : ''}">${g}</th>`).join('')}</tr><tr>${[0, 1, 2].map(g => [300, 400, 600].map((s, j) => `<th class="${ref.col === g * 3 + j ? 'hcol' : ''}">${s}<br><span class="tiny">${['12"', '16"', '24"'][j]}</span></th>`).join('')).join('')}</tr>`;
    E.SIZES.forEach((s, ri) => {
      html += `<tr><td class="rh${hl('hrow', ri === ref.row)}">${s} <span class="tiny muted">${E.METRIC[s]}</span></td>`;
      D.TA.v[ri].forEach((v, ci) => { html += cellN(v, ri, ci, ref, (ci === ref.col && (ref.row == null || ri <= ref.row)) || (ref.rowPath && ri === ref.row)); });
      html += '</tr>';
    });
    return wrapT(html + '</table>', 'tA');
  }
  if (ref.id === 'TC') {
    let html = `<table class="ct"><caption>Table 9.23.4.2-C · Ceiling joists, attic not accessible by a stairway · SPF No.1/No.2 (m)</caption><tr><th>Size</th>${['300 (12")', '400 (16")', '600 (24")'].map((s, j) => `<th class="${ref.col === j ? 'hcol' : ''}">${s}</th>`).join('')}</tr>`;
    E.SIZES.forEach((s, ri) => { html += `<tr><td class="rh${hl('hrow', ri === ref.row)}">${s}</td>${D.TC.v[ri].map((v, ci) => cellN(v, ri, ci, ref, ci === ref.col && (ref.row == null || ri <= ref.row))).join('')}</tr>`; });
    return wrapT(html + '</table>', 'tC');
  }
  if (ref.id === 'TRafter' || ref.id === 'TRoofJ') {
    const t = ref.id === 'TRafter' ? D.TRafter : D.TRoofJ; const S = ref.S; const si = E.SCOLS.indexOf(S);
    const letter = ref.id === 'TRafter' ? (S <= 2 ? 'F' : 'G') : (S <= 2 ? 'D' : 'E');
    const name = ref.id === 'TRafter' ? 'Roof rafters' : 'Roof joists';
    let html = `<table class="ct"><caption>Table 9.23.4.2-${letter} · ${name} · S = ${S.toFixed(1)} kPa · SPF No.1/No.2 (m)</caption><tr><th>Size</th>${['300 (12")', '400 (16")', '600 (24")'].map((s, j) => `<th class="${ref.col === si * 3 + j ? 'hcol' : ''}">${s}</th>`).join('')}</tr>`;
    E.SIZES.forEach((s, ri) => { html += `<tr><td class="rh${hl('hrow', ri === ref.row)}">${s}</td>${[0, 1, 2].map(j => { const ci = si * 3 + j; return cellN(t.v[ri][ci], ri, ci, ref, ci === ref.col && (ref.row == null || ri <= ref.row)); }).join('')}</tr>`; });
    return wrapT(html + '</table>', 't' + letter);
  }
  if (ref.id === 'TH' || ref.id === 'TI' || ref.id === 'TJ') {
    const t = D[ref.id]; const nm = { TH: 'one floor', TI: 'two floors', TJ: 'three floors' }[ref.id];
    let html = `<table class="ct"><caption>Table 9.23.4.2-${ref.id[1]} · Built-up floor beams supporting not more than ${nm} · SPF No.1/No.2 (m)</caption><tr><th>Supported<br>length (m)</th>${t.sizes.map((s, j) => `<th class="${ref.col === j ? 'hcol' : ''}">${s.replace('-', '–')}</th>`).join('')}</tr>`;
    t.rows.forEach((r, ri) => { html += `<tr><td class="rh${hl('hrow', ri === ref.row)}">${r.toFixed(1)}</td>${t.v[ri].map((v, ci) => cellN(v, ri, ci, ref, ri === ref.row && (ref.col == null || ci <= ref.col))).join('')}</tr>`; });
    return wrapT(html + '</table>', 't' + ref.id[1]);
  }
  if (ref.id === 'TK') {
    const st = ref.storeys; let html = `<table class="ct"><caption>Table 9.23.4.2-K · Glulam floor beams 20f-E · ${st} storey${st > 1 ? 's' : ''} supported (m)</caption><tr><th>Width</th><th>Supported<br>length</th>${D.TK.depths.map((d, j) => `<th class="${ref.col === j ? 'hcol' : ''}">${d}</th>`).join('')}</tr>`;
    for (const w of [80, 130]) {
      D.TK.rows.forEach((r, ri) => {
        const isRow = ri === ref.row;
        html += `<tr>${ri === 0 ? `<td class="rh" rowspan="7">${w}</td>` : ''}<td class="rh${hl('hrow', isRow)}">${r.toFixed(1)}</td>${D.TK.v[st + '-' + w][ri].map((v, ci) => {
          const hit = isRow && ci === ref.col && w === ref.w; const path = isRow && ref.col != null && ci <= ref.col;
          return `<td class="${hit ? 'hit' : path ? 'path' + (span != null && v < span ? ' fail' : '') : ''}">${v.toFixed(2)}</td>`;
        }).join('')}</tr>`;
      });
    }
    return wrapT(html + '</table>', 'tK');
  }
  if (ref.id === 'TSteel') {
    const st = ref.storeys; const tb = D.TSteel.v[String(st)];
    let html = `<table class="ct"><caption>Table 9.23.4.3 · Steel beams · ${st === 1 ? 'one storey' : 'two storeys'} supported · max span (m)</caption><tr><th>Section</th>${D.TSteel.rows.map((r, j) => `<th class="${ref.col === j ? 'hcol' : ''}">${r.toFixed(1)}</th>`).join('')}</tr>`;
    D.TSteel.sections.forEach((s, ri) => { html += `<tr><td class="rh${hl('hrow', ri === ref.row)}">${s}</td>${tb[ri].map((v, ci) => { const hit = ri === ref.row && ci === ref.col; const path = ci === ref.col && (ref.row == null || ri <= ref.row); return `<td class="${hit ? 'hit' : path ? 'path' + (span != null && v < span ? ' fail' : '') : ''}">${v.toFixed(1)}</td>`; }).join('')}</tr>`; });
    return wrapT(html + '</table>', 'tSteel');
  }
  if (ref.id === 'TL') {
    let html = `<table class="ct"><caption>Table 9.23.4.2-L · Built-up ridge beams & lintels, roof and ceiling only · SPF (m)</caption><tr><th>Size</th>${E.SCOLS.map((s, j) => `<th class="${ref.col === j ? 'hcol' : ''}">S = ${s.toFixed(1)}</th>`).join('')}</tr>`;
    D.TL.sizes.forEach((s, ri) => { html += `<tr><td class="rh${hl('hrow', ri === ref.row)}">${s.replace('-', '–')}</td>${D.TL.v[ri].map((v, ci) => cellN(v, ri, ci, ref, ci === ref.col && (ref.row == null || ri <= ref.row))).join('')}</tr>`; });
    return wrapT(html + '</table>', 'tL');
  }
  if (ref.id === 'TLintel') {
    const tb = D.TLintel.v[ref.load];
    let html = `<table class="ct"><caption>Table 9.23.12.3-C · SPF lintels · ${E.LOADNAME[ref.load]} (m)</caption><tr><th rowspan="2">Lintel</th><th colspan="5">Exterior walls – specified snow load (kPa)</th><th rowspan="2" class="${ref.col === 5 ? 'hcol' : ''}">Interior<br>walls</th></tr><tr>${E.SCOLS.map((s, j) => `<th class="${ref.col === j ? 'hcol' : ''}">${s.toFixed(1)}</th>`).join('')}</tr>`;
    D.TLintel.sizes.forEach((s, ri) => { html += `<tr><td class="rh${hl('hrow', ri === ref.row)}">${s.replace('-', '–')}</td>${tb[ri].map((v, ci) => cellN(v, ri, ci, ref, ci === ref.col && (ref.row == null || ri <= ref.row))).join('')}</tr>`; });
    return wrapT(html + '</table>', 'tLintel');
  }
  if (ref.id === 'TStud') {
    const names = { roof: 'Roof with or without attic storage', roof1: 'Roof … plus one floor', roof2: 'Roof … plus 2 floors', roof3: 'Roof … plus 3 floors' };
    let html = `<table class="ct"><caption>Table 9.23.10.1 · Exterior walls</caption><tr><th>Supported loads</th><th>Stud</th><th>Max spacing</th><th>Max unsupported height</th></tr>`;
    for (const k of ['roof', 'roof1', 'roof2', 'roof3']) {
      const rows = D.TStud.ext[k];
      rows.forEach((r, i) => {
        const on = k === ref.loads; const fits = on && ref.len != null && ref.len <= r[2] + 1e-9; const std = r[0] !== '2x3' && r[0] !== '3x4';
        const best = on ? E.stud(k, ref.len) : null; const isBest = best && !best.na && best.size === r[0] && best.spacing === r[1];
        html += `<tr>${i === 0 ? `<td class="rh${hl('hrow', on)}" rowspan="${rows.length}">${names[k]}</td>` : ''}<td class="${isBest ? 'hit' : on ? (fits && std ? 'okc' : 'path fail') : ''}">${r[0]} <span class="tiny">${E.METRIC[r[0]]}</span></td><td class="${isBest ? 'hit' : ''}">${r[1]}" (${E.SPMM[r[1]]})</td><td class="${on ? (fits ? 'okc' : 'path fail') : ''}">${r[2].toFixed(1)} m</td></tr>`;
      });
    }
    return wrapT(html + '</table>', 'tStud') + (ref.len != null ? `<p class="tcap">Stud length ${ref.len.toFixed(2)} m. Green rows are tall enough. 2x3 and 3x4 are skipped (not standard sizes).</p>` : '');
  }
  if (ref.id === 'TTallA' || ref.id === 'TTallB') {
    /* drawn like the real page: wind pairs across the top, roof length 3.0/6.0 under each,
       snow blocks down the left, stud lengths inside each block. Data is stored roof-major. */
    const t = D[ref.id]; const brick = ref.id === 'TTallA';
    const wi = ref.col != null ? ref.col % 4 : null, rj = ref.col != null ? Math.floor(ref.col / 4) : null;
    const Ssel = ref.S != null ? Number(ref.S) : null;
    let html = `<table class="ct tall"><caption>Table 9.23.10.1-${brick ? 'A · SPF No. 2 exterior wall studs with <b>brick veneer</b>' : 'B · SPF No. 2 exterior wall studs with <b>siding</b>'}</caption>`;
    html += `<tr><th colspan="2" class="wr${wi != null ? ' tw-w' : ''}">Hourly Wind Pressure (1/50), kPa</th>${t.wind.map((w, j) => `<th colspan="2" class="${j === wi ? 'tw-w' : ''}">${w.toFixed(2)}</th>`).join('')}</tr>`;
    html += `<tr><th rowspan="2" class="wr${Ssel != null ? ' tw-s' : ''}">Specified Roof Snow Load, kPa</th><th rowspan="2" class="wr${ref.row != null ? ' tw-l' : ''}">Stud Length, m</th>${t.wind.map((w, j) => `<th colspan="2" class="wr tiny">Supported Roof Length, m</th>`).join('')}</tr>`;
    html += `<tr>${t.wind.map((w, j) => [0, 1].map(r => `<th class="${j === wi && r === rj ? 'tw-r' : ''}">${t.roofLen[r].toFixed(1)}</th>`).join('')).join('')}</tr>`;
    for (const S of [1, 1.5, 2, 2.5, 3]) {
      const blk = t.v[String(S)]; const on = Ssel === S;
      t.studLen.forEach((L, ri) => {
        html += `<tr class="${Ssel != null && !on ? 'dim' : ''}">${ri === 0 ? `<td class="rh${on ? ' tw-s' : ''}" rowspan="${t.studLen.length}">${S.toFixed(1)}</td>` : ''}<td class="rh${on && ri === ref.row ? ' tw-l' : ''}">${L.toFixed(1)}</td>`;
        for (let j = 0; j < 4; j++) for (let r = 0; r < 2; r++) {
          const v = blk[ri][r * 4 + j]; const hit = on && ri === ref.row && j === wi && r === rj;
          const path = on && !hit && ((ri === ref.row && (wi == null || j < wi || (j === wi && r < rj))) || (j === wi && r === rj && ref.row != null && ri < ref.row));
          html += `<td class="${hit ? 'hit' : path ? 'path' : ''}">${v === 'NA' ? '–' : v}</td>`;
        }
        html += '</tr>';
      });
    }
    html += '</table>';
    return wrapT(html, brick ? 'tTallA' : 'tTallB') + `<p class="tcap"><b>Legend</b> · A = 38 × 140 @ 400 (2x6 @ 16") · B = 38 × 140 @ 300 (2x6 @ 12") · C = two 38 × 140 @ 400 (2-ply 2x6 @ 16") · D = two 38 × 140 @ 300 (2-ply 2x6 @ 12") · – = not covered (N/A)</p>`;
  }
  if (ref.id === 'SB1') {
    const c = D.SB1.find(r => r[0] === ref.city); if (!c) return '';
    const s = E.snowCalc(c[1], c[2]);
    return `<div class="tscroll"><table class="ct"><caption>SB-1 Table 2 · Climatic design data (page ${c[5]} of the table)</caption><tr><th>Location</th><th>S<sub>s</sub> (kPa)</th><th>S<sub>r</sub> (kPa)</th><th>q 1/10</th><th>q 1/50</th><th>→ S = 0.55S<sub>s</sub>+S<sub>r</sub></th></tr><tr><td class="rh hrow">${esc(c[0])}</td><td class="hit">${c[1].toFixed(1)}</td><td class="hit">${c[2].toFixed(1)}</td><td>${c[3].toFixed(2)}</td><td class="path">${c[4].toFixed(2)}</td><td>${s.S.toFixed(2)} → ${s.col.toFixed(1)}</td></tr></table></div><p class="tcap"><a href="#" data-img="sb1-${c[5]}">Open the original SB-1 page</a></p>`;
  }
  if (ref.id === 'T984') {
    const rows = [['Private stairs', 200, 125, 355, 255], ['Public stairs', 180, 125, 'no limit', 280]];
    return `<div class="tscroll"><table class="ct"><caption>Table 9.8.4.1 · Rise and run (mm)</caption><tr><th>Stair type</th><th>Max rise</th><th>Min rise</th><th>Max run</th><th>Min run</th></tr>${rows.map((r, i) => `<tr><td class="rh${hl('hrow', (i === 1) === !!ref.pub)}">${r[0]}</td>${r.slice(1).map((v, j) => `<td class="${((i === 1) === !!ref.pub) && (j === 0 || j === 3) ? 'hit' : ''}">${v}</td>`).join('')}</tr>`).join('')}</table></div>`;
  }
  return '';
}
/* ---------- compact table slices for the Study tab: only the rows/columns you need ---------- */
function renderTableSlice(ref) {
  if (!ref) return '';
  const E = E_(), D = E.D; const span = ref.span;
  const full = renderTable(ref);
  const f2 = v => typeof v === 'number' ? v.toFixed(2) : v;
  const td = (v, hit, path) => `<td class="${hit ? 'hit' : path ? 'path' + (span != null && typeof v === 'number' && v < span - 1e-9 ? ' fail' : '') : ''}">${v == null ? '–' : f2(v)}</td>`;
  const imgOf = { TA: 'tA', TH: 'tH', TI: 'tI', TJ: 'tJ', TK: 'tK', TSteel: 'tSteel', TL: 'tL', TLintel: 'tLintel', TStud: 'tStud', TTallA: 'tTallA', TTallB: 'tTallB' };
  const wrap = (cap, table, note) => `<div class="tslice"><div class="tsl-cap">${cap}</div><div class="tscroll"><table class="ct sl">${table}</table></div>${note ? `<p class="tcap">${note}</p>` : ''}<div class="tsl-links"><details class="tfull"><summary>Show the whole table</summary>${full}</details>${imgOf[ref.id] ? `<a href="#" data-img="${imgOf[ref.id]}">See the real page</a>` : ''}</div></div>`;
  const spanNote = span != null ? `Looking for <b>${span.toFixed(2)} m</b> or more. Crossed-out values are too short.` : '';
  if (ref.id === 'TA') {
    const cases = ['with strapping', 'with bridging', 'with strapping and bridging'];
    if (ref.col == null && ref.rowPath) {
      const r = ref.row; const row = D.TA.v[r];
      const t = `<tr><th rowspan="2">Size</th>${cases.map(c => `<th colspan="3">${c}</th>`).join('')}</tr><tr>${[0, 1, 2].map(() => ['12"', '16"', '24"'].map(x => `<th>${x}</th>`).join('')).join('')}</tr><tr><td class="rh hrow">${E.SIZES[r]}</td>${row.map(v => td(v, false, true)).join('')}</tr>`;
      return wrap(`Table 9.23.4.2-A, floor joists: the ${E.SIZES[r]} row`, t, spanNote);
    }
    const g = Math.floor(ref.col / 3);
    let t = `<tr><th>Size</th>${['12" (300)', '16" (400)', '24" (600)'].map((x, j) => `<th class="${g * 3 + j === ref.col ? 'hcol' : ''}">${x}</th>`).join('')}</tr>`;
    E.SIZES.forEach((sz, ri) => { t += `<tr><td class="rh${ri === ref.row ? ' hrow' : ''}">${sz}</td>${[0, 1, 2].map(j => { const ci = g * 3 + j; return td(D.TA.v[ri][ci], ri === ref.row && ci === ref.col, ci === ref.col && (ref.row == null || ri <= ref.row)); }).join('')}</tr>`; });
    return wrap(`Table 9.23.4.2-A, floor joists ${cases[g]} (SPF, max span in m)`, t, spanNote);
  }
  if (ref.id === 'TH' || ref.id === 'TI' || ref.id === 'TJ') {
    const tb = D[ref.id]; const r = ref.row; const nm = { TH: '1 floor', TI: '2 floors', TJ: '3 floors' }[ref.id];
    let t = `<tr><th>Beam</th><th class="hcol">Max span (m)</th></tr>`;
    tb.sizes.forEach((sz, ci) => { t += `<tr><td class="rh${ci === ref.col ? ' hrow' : ''}">${sz.replace('-', ' – ')}</td>${td(tb.v[r][ci], ci === ref.col, ref.col == null || ci <= ref.col)}</tr>`; });
    return wrap(`Table 9.23.4.2-${ref.id[1]}, built-up beams carrying ${nm}: the <b>${tb.rows[r].toFixed(1)} m</b> supported-length row`, t, spanNote);
  }
  if (ref.id === 'TK') {
    const st = ref.storeys, r = ref.row; let order = 0, hitOrder = -1; const ord = {};
    D.TK.depths.forEach((d, di) => [80, 130].forEach(w => { ord[di + '-' + w] = order; if (di === ref.col && w === ref.w) hitOrder = order; order++; }));
    let t = `<tr><th>Depth (mm)</th><th>80 wide</th><th>130 wide</th></tr>`;
    D.TK.depths.forEach((d, di) => { t += `<tr><td class="rh${di === ref.col ? ' hrow' : ''}">${d}</td>${[80, 130].map(w => { const v = D.TK.v[st + '-' + w][r][di]; const o = ord[di + '-' + w]; return td(v, o === hitOrder, hitOrder < 0 || o <= hitOrder); }).join('')}</tr>`; });
    return wrap(`Table 9.23.4.2-K, glulam, ${st} storey${st > 1 ? 's' : ''} supported: the <b>${D.TK.rows[r].toFixed(1)} m</b> row`, t, spanNote + ' Read across each depth (80, then 130) before going deeper.');
  }
  if (ref.id === 'TSteel' && ref.col != null && D.TSteel.v[String(ref.storeys)]) {
    const st = ref.storeys, c = ref.col; const tb = D.TSteel.v[String(st)];
    let t = `<tr><th>Section</th><th class="hcol">Max span (m)</th></tr>`;
    D.TSteel.sections.forEach((sec, ri) => { t += `<tr><td class="rh${ri === ref.row ? ' hrow' : ''}">${sec}</td>${td(tb[ri][c], ri === ref.row, ref.row == null || ri <= ref.row)}</tr>`; });
    return wrap(`Table 9.23.4.3, steel beams, ${st === 1 ? 'one storey' : 'two storeys'}: the <b>${D.TSteel.rows[c].toFixed(1)} m</b> column`, t, spanNote);
  }
  if (ref.id === 'TL') {
    let t = `<tr><th>Ridge beam</th><th class="hcol">Max span (m)</th></tr>`;
    D.TL.sizes.forEach((sz, ri) => { t += `<tr><td class="rh${ri === ref.row ? ' hrow' : ''}">${sz.replace('-', ' – ')}</td>${td(D.TL.v[ri][ref.col], ri === ref.row, ref.row == null || ri <= ref.row)}</tr>`; });
    return wrap(`Table 9.23.4.2-L, built-up ridge beams: the <b>${E.SCOLS[ref.col].toFixed(1)} kPa</b> column`, t, spanNote);
  }
  if (ref.id === 'TLintel') {
    const tb = D.TLintel.v[ref.load];
    let t = `<tr><th>Lintel</th><th class="hcol">Max span (m)</th></tr>`;
    D.TLintel.sizes.forEach((sz, ri) => { t += `<tr><td class="rh${ri === ref.row ? ' hrow' : ''}">${sz.replace('-', ' – ')}</td>${td(tb[ri][ref.col], ri === ref.row, ref.row == null || ri <= ref.row)}</tr>`; });
    return wrap(`Table 9.23.12.3-C, SPF lintels: "${E.LOADNAME[ref.load]}", ${ref.col === 5 ? 'interior walls' : `<b>${E.SCOLS[ref.col].toFixed(1)} kPa</b> column`}`, t, spanNote);
  }
  if (ref.id === 'TStud') {
    const names = { roof: 'roof and ceiling only', roof1: 'roof + 1 floor', roof2: 'roof + 2 floors', roof3: 'roof + 3 floors' };
    const rows = D.TStud.ext[ref.loads]; const best = E.stud(ref.loads, ref.len);
    let t = `<tr><th>Stud</th><th>Max spacing</th><th>Good up to</th></tr>`;
    rows.forEach(r => { const std = r[0] !== '2x3' && r[0] !== '3x4'; const fits = ref.len != null && ref.len <= r[2] + 1e-9; const isBest = !best.na && best.size === r[0] && best.spacing === r[1];
      t += `<tr class="${std ? '' : 'dim'}"><td class="rh${isBest ? ' hrow' : ''}">${r[0]}</td><td class="${isBest ? 'hit' : ''}">${r[1]}" (${E.SPMM[r[1]]})</td><td class="${fits ? 'okc' : 'path fail'}">${r[2].toFixed(1)} m</td></tr>`; });
    return wrap(`Table 9.23.10.1, exterior walls holding the <b>${names[ref.loads]}</b>`, t, ref.len != null ? `Stud length <b>${ref.len.toFixed(2)} m</b>. Green = tall enough. Greyed rows (2x3, 3x4) aren't standard sizes.` : '');
  }
  if (ref.id === 'TTallA' || ref.id === 'TTallB') {
    const t = D[ref.id]; const S = Number(ref.S); const blk = t.v[String(S)];
    const wi = ref.col != null ? ref.col % 4 : null, rj = ref.col != null ? Math.floor(ref.col / 4) : null;
    let h = `<tr><th colspan="1" class="wr tw-w">Wind (1/50), kPa</th>${t.wind.map((w, j) => `<th colspan="2" class="${j === wi ? 'tw-w' : ''}">${w.toFixed(2)}</th>`).join('')}</tr>`;
    h += `<tr><th class="wr tw-l">Stud length, m</th>${t.wind.map((w, j) => [0, 1].map(r => `<th class="${j === wi && r === rj ? 'tw-r' : ''}">roof ${t.roofLen[r].toFixed(1)}</th>`).join('')).join('')}</tr>`;
    t.studLen.forEach((L, ri) => { h += `<tr><td class="rh${ri === ref.row ? ' tw-l' : ''}">${L.toFixed(1)}</td>`; for (let j = 0; j < 4; j++) for (let r = 0; r < 2; r++) { const v = blk[ri][r * 4 + j]; const hit = ri === ref.row && j === wi && r === rj; const path = !hit && ((ri === ref.row && (j < wi || (j === wi && r < rj))) || (j === wi && r === rj && ri < ref.row)); h += `<td class="${hit ? 'hit' : path ? 'path' : ''}">${v === 'NA' ? '–' : v}</td>`; } h += '</tr>'; });
    return wrap(`Table 9.23.10.1-${ref.id === 'TTallA' ? 'A (brick veneer)' : 'B (siding)'}: the <span class="sw sw-s">${S.toFixed(1)} kPa</span> snow block`, h, 'A = 2x6 @ 16" · B = 2x6 @ 12" · C = two 2x6 @ 16" · D = two 2x6 @ 12" · – = N/A');
  }
  return full;
}
function cellN(v, ri, ci, ref, path) {
  const hit = ri === ref.row && ci === ref.col;
  const fail = path && ref.span != null && v < ref.span;
  return `<td class="${hit ? 'hit' : path ? 'path' + (fail ? ' fail' : '') : ''}">${typeof v === 'number' ? v.toFixed(2) : v}</td>`;
}
function wrapT(table, img) { return `<div class="tscroll">${table}</div>` + (img ? `<p class="tcap"><a href="#" data-img="${img}">See the original page from the print package</a></p>` : ''); }
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-img]'); if (!a) return; e.preventDefault();
  const tmp = h(`<img data-zoom="1" src="${imgSrc(a.dataset.img)}" alt="${esc((IMG[a.dataset.img] || [a.dataset.img])[0])}">`);
  document.body.appendChild(tmp); tmp.click(); tmp.remove();
});

/* ---------- building section drawing (teacher style: black lines, red labels) ---------- */
function drawSection(sc) {
  const E = E_(); const two = sc.type === 'twostorey'; const W = sc.W; const lab = sc.lab;
  const jd = E.DEPTH[sc.joistSize]; const ft = E.ftin; const fdn = sc.fdn;
  const FS = 15, FS2 = 13;
  const bsmt = two ? 96 : sc.bsmtClear;
  const slab = 10, footH = 8;
  const fTop = slab + bsmt;
  const f1Top = fTop + jd + 1.5;
  const h1 = E.WALLH[sc.mainWall];
  const c1 = f1Top + h1;
  let f2Top = null, h2 = 0, ceil = c1;
  if (two) { f2Top = c1 + jd; h2 = E.WALLH[sc.upperWall]; ceil = f2Top + h2; }
  const p = sc.pitch / 12, rise = (W / 2) * p, ridge = ceil + rise, oh = 16;
  const Htot = ridge + 52;
  const Y = y => Htot - y;
  const xb = fdn + sc.JA + 2;
  const s = [];
  const L = (x1, y1, x2, y2, cls = 'sv-l') => s.push(`<line class="${cls}" x1="${x1}" y1="${Y(y1)}" x2="${x2}" y2="${Y(y2)}"/>`);
  const T = (x, y, txt, o = {}) => s.push(`<text class="${o.cls || 'sv-red'}" x="${x}" y="${Y(y)}" font-size="${o.fs || FS}" text-anchor="${o.a || 'middle'}"${o.rot ? ` transform="rotate(${o.rot} ${x} ${Y(y)})"` : ''}>${esc(txt)}</text>`);
  const T2 = (x, y, l1, l2, o = {}) => { T(x, y, l1, o); T(x, y - (o.fs || FS) - 2, l2, o); };
  // foundation
  s.push(`<rect class="sv-con" x="-6" y="${Y(slab)}" width="${fdn + 12}" height="${footH}"/>`);
  s.push(`<rect class="sv-con" x="${W - fdn - 6}" y="${Y(slab)}" width="${fdn + 12}" height="${footH}"/>`);
  s.push(`<rect class="sv-con" x="0" y="${Y(fTop)}" width="${fdn}" height="${fTop - slab}"/>`);
  s.push(`<rect class="sv-con" x="${W - fdn}" y="${Y(fTop)}" width="${fdn}" height="${fTop - slab}"/>`);
  L(fdn, slab, W - fdn, slab, 'sv-t');
  s.push(`<rect class="sv-con" x="${xb - 14}" y="${Y(slab)}" width="28" height="7"/>`);
  const gy = slab + bsmt * 0.62;
  s.push(`<line class="sv-grade" x1="-50" y1="${Y(gy - 12)}" x2="-2" y2="${Y(gy)}"/>`);
  s.push(`<line class="sv-grade" x1="${W + 2}" y1="${Y(gy)}" x2="${W + 50}" y2="${Y(gy - 12)}"/>`);
  // first floor, beam, column
  L(0, f1Top, W, f1Top); L(fdn, fTop + 1.5, W - fdn, fTop + 1.5, 'sv-t');
  s.push(`<rect class="sv-con" x="${xb - 3}" y="${Y(fTop + 1.5)}" width="6" height="${jd * 0.95}"/>`);
  L(xb, slab + 7, xb, fTop + 1.5 - jd * 0.95, 'sv-l');
  L(0, f1Top, 0, c1); L(W, f1Top, W, c1);
  // basement labels
  const yb = fTop - 18;
  T2((fdn + xb) / 2, yb, `Floor joist ${lab.joistA}`, `clear span = ${ft(sc.JA)}`, { fs: FS - 1 });
  T2((xb + W - fdn) / 2, yb, `Floor joist ${lab.joistB}`, `clear span = ${ft(sc.JB)}`, { fs: FS - 1 });
  T(xb + 8, slab + 50, `Floor beam ${lab.beam}`, { a: 'start', fs: FS2 });
  T2(xb + 8, slab + 34, 'Column spacing', `= ${ft(sc.colSp)}`, { a: 'start', fs: FS2 });
  if (!two) T2(fdn + 8, slab + 30, 'Floor to u/s of', `joists = ${ft(sc.bsmtClear)}`, { a: 'start', fs: FS2, cls: 'sv-ink' });
  T(-10, (f1Top + c1) / 2, `Wall ${lab.wallMain} = ${sc.mainWall}'`, { a: 'end' });
  if (two) {
    const foy = sc.foyer, xi = xb;
    L(0, f2Top, foy ? xi : W, f2Top); L(0, c1, foy ? xi : W, c1, 'sv-t');
    L(xi, f1Top, xi, c1, 'sv-t');
    L(0, f2Top, 0, ceil); L(W, foy ? f1Top : f2Top, W, ceil);
    L(xi, f2Top, xi, ceil, 'sv-t');
    T(-10, (f2Top + ceil) / 2, `Wall ${lab.wallUpper} = ${sc.upperWall}'`, { a: 'end' });
    T((fdn + xi) / 2, c1 - 22, `Floor joist ${lab.joist2}`);
    if (foy) {
      T2(W - 12, (f1Top + ceil) / 2 + 10, `Wall ${lab.tall}`, '(open foyer)', { a: 'end' });
      if (sc.cladding === 'brick') { s.push(`<rect class="sv-brick" x="${W + 2}" y="${Y(ceil)}" width="6" height="${ceil - f1Top}"/>`); T(W + 14, (f1Top + ceil) / 2, 'Brick', { a: 'start' }); T(W + 14, (f1Top + ceil) / 2 - FS - 2, 'veneer', { a: 'start' }); }
    }
  }
  // roof
  L(-oh, ceil - oh * p, W / 2, ridge); L(W / 2, ridge, W + oh, ceil - oh * p);
  const ang = -Math.atan(p) * 180 / Math.PI;
  const roofY = x => ceil + x * p;
  const lx = W * 0.24;
  if (sc.roof === 'rafters') {
    L(0, ceil, W, ceil);
    const xw = sc.ceilF + 5.5;
    L(xw, ceil, xw, ceil - (two ? h2 : h1) + 0.01, 'sv-t');
    L(W / 2, ridge - 1, W / 2, ridge - 8, 'sv-t');
    T(lx, roofY(lx) + 8, `Rafter ${lab.rafter} clear span = ${ft(sc.rafterSpan)}`, { rot: ang });
    T2(xw / 2, ceil - 22, `Ceiling joist ${lab.ceiling}`, `= ${ft(sc.ceilF)}`, { fs: FS2 + 1 });
    T2(xw + (W - xw) / 2, ceil - 22, `Ceiling joist ${lab.ceiling}`, `= ${ft(sc.ceilH)}`, { fs: FS2 + 1 });
  } else {
    s.push(`<rect class="sv-con" x="${W / 2 - 4}" y="${Y(ridge - 1)}" width="8" height="12"/>`);
    L(W / 2, ridge - 13, W / 2, two ? f2Top : f1Top, 'sv-t');
    T(lx, roofY(lx) + 8, `Roof joist ${lab.roofJoist} clear span = ${ft(sc.rjSpan)}`, { rot: ang });
    T(W / 2, ridge + 30, `Ridge beam ${lab.ridge} · posts @ ${ft(sc.ridgeColSp)}`);
    T(W / 2 + 10, ceil + 14, 'sloped ceiling', { cls: 'sv-ink', fs: FS2, a: 'start' });
  }
  // pitch triangle (right slope)
  const px = W * 0.78, py = ridge - (px - W / 2) * p + 26, ph = 30 * p;
  L(px, py, px + 30, py, 'sv-t'); L(px + 30, py, px + 30, py - ph, 'sv-t');
  T(px + 15, py + 5, '12', { cls: 'sv-ink', fs: FS2 }); T(px + 35, py - ph / 2 - 5, String(sc.pitch), { cls: 'sv-ink', fs: FS2, a: 'start' });
  // overall width
  const dy = slab - 22;
  L(0, dy, W, dy, 'sv-dim'); L(0, dy - 6, 0, dy + 6, 'sv-dim'); L(W, dy - 6, W, dy + 6, 'sv-dim');
  T(W / 2, dy - 18, ft(sc.W) + ' (out to out)', { cls: 'sv-ink' });
  const minX = -150, maxX = W + 120;
  return `<svg viewBox="${minX} 0 ${maxX - minX} ${Htot - dy + 30}" role="img" aria-label="Building section drawing with labelled framing members">${s.join('')}</svg>`;
}
function zoomDrawing(svgHTML) {
  const lb = h(`<div class="lb" role="dialog" aria-label="Enlarged drawing"><div style="background:var(--sheet);border-radius:4px;max-width:100%;max-height:100%;overflow:auto;padding:10px"><div style="width:min(1200px,160vw)">${svgHTML}</div></div><button type="button">Close ✕</button></div>`);
  lb.addEventListener('click', ev => { if (ev.target === lb || ev.target.tagName === 'BUTTON') lb.remove(); });
  document.body.appendChild(lb);
}
document.addEventListener('click', e => { const d = e.target.closest('.drawing[data-zoomable]'); if (d) zoomDrawing(d.innerHTML); });

/* ---------- solution renderer ---------- */
function renderSteps(steps) {
  return steps.map((st, i) => `<div class="step"><b class="sn">${i + 1}</b><div class="sbody"><div>${st.t}</div>${st.tbl ? renderTable(st.tbl) : ''}${st.img ? `<div style="max-width:520px">${imgTag(st.img)}</div>` : ''}</div></div>`).join('');
}
function solHTML(q) {
  return `<div class="sol">${renderSteps(q.steps || [])}<div><span class="eyebrow">Answer</span> <span class="ansline">${esc(q.ans)}</span> ${q.ref ? `<span class="tag ref">${esc(q.ref)}</span>` : ''}</div></div>`;
}

