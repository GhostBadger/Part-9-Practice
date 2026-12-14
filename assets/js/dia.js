/* ===== Diagrams: small SVG drawings that take the question's own numbers =====
   DIA.render(spec) -> SVG string. spec.type picks the drawing. */
(function () {
  const E = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let uid = 0;
  const tw = (s, px = 14) => String(s).length * px * 0.56 + 10;           // rough text width
  function svg(w, h, body, label) {
    const id = 'dg' + (++uid);
    return `<svg class="dg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${E(label || 'diagram')}"><defs>
      <marker id="${id}a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" class="dg-ah"/></marker>
      <marker id="${id}r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" class="dg-ahr"/></marker>
      <pattern id="${id}h" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" class="dg-hatch"/></pattern>
      </defs>${body.replace(/#A#/g, `url(#${id}a)`).replace(/#R#/g, `url(#${id}r)`).replace(/#H#/g, `url(#${id}h)`)}</svg>`;
  }
  const L = (x1, y1, x2, y2, c = 'dg-ink', extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}" ${extra}/>`;
  const R = (x, y, w, h, c = 'dg-wood', rx = 0, extra = '') => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${rx}" class="${c}" ${extra}/>`;
  const T = (x, y, s, c = 'dg-t', a = 'start', extra = '') => `<text x="${x}" y="${y}" class="${c}" text-anchor="${a}" ${extra}>${E(s)}</text>`;
  const V = (x, y, s, a = 'start', c = 'dg-v') => { const w = tw(s, 15); const x0 = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x; return `<rect x="${x0 - 2}" y="${y - 15}" width="${w + 4}" height="21" rx="4" class="dg-vbg"/>` + T(a === 'middle' ? x : a === 'end' ? x - 5 : x + 5, y, s, c, a); };
  const H = (x, y, s, a = 'start', rot = 0) => `<text x="${x}" y="${y}" class="dg-hand" text-anchor="${a}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}>${E(s)}</text>`;
  const dimH = (x1, x2, y, s, opt = {}) => L(x1, y - 6, x1, y + 6, 'dg-dimt') + L(x2, y - 6, x2, y + 6, 'dg-dimt') + L(x1, y, x2, y, 'dg-dim', 'marker-start="#A#" marker-end="#A#"') + (s ? (opt.hl ? V((x1 + x2) / 2, y - 8, s, 'middle') : T((x1 + x2) / 2, y - 7, s, 'dg-ts', 'middle')) : '');
  const dimV = (x, y1, y2, s, opt = {}) => L(x - 6, y1, x + 6, y1, 'dg-dimt') + L(x - 6, y2, x + 6, y2, 'dg-dimt') + L(x, y1, x, y2, 'dg-dim', 'marker-start="#A#" marker-end="#A#"') + (s ? (opt.hl ? V(opt.side === 'r' ? x + 8 : x - 8, (y1 + y2) / 2 + 5, s, opt.side === 'r' ? 'start' : 'end') : T(opt.side === 'r' ? x + 8 : x - 8, (y1 + y2) / 2 + 5, s, 'dg-ts', opt.side === 'r' ? 'start' : 'end')) : '');
  const studs = (x, y, w, h, n = 4) => { let s = ''; for (let i = 0; i < n; i++) { const sx = x + (w - 8) * i / (n - 1); s += R(sx, y, 8, h, 'dg-wood'); } return s; };

  const D = {};

  /* 1. stacked heights: walls, joists, subfloor ... */
  D.stack = (p) => {
    const parts = p.parts; const W = 640; const base = 330; const avail = 270;
    const tot = parts.reduce((a, q) => a + q.h, 0); const s = avail / tot;
    const px = parts.map(q => Math.max(q.k === 'wall' ? 40 : 11, q.h * s));
    const Ht = px.reduce((a, b) => a + b, 0); const k = Math.min(1, (avail + 40) / Ht); const ph = px.map(v => v * k);
    let y = base, body = '', marks = [];
    const x0 = 150, w = 150;
    parts.forEach((q, i) => {
      const h = ph[i]; const top = y - h;
      if (q.k === 'wall') { body += R(x0, y - 6, w, 6, 'dg-wood') + studs(x0 + 4, top + 12, w - 8, h - 18) + R(x0, top + 6, w, 6, 'dg-wood') + R(x0, top, w, 6, 'dg-wood'); }
      else if (q.k === 'joist') body += R(x0 - 10, top, w + 20, h, 'dg-wood') + R(x0 - 10, top, w + 20, h, 'dg-hatchfill');
      else if (q.k === 'sub') body += R(x0 - 10, top, w + 20, h, 'dg-sub');
      else if (q.k === 'ff') body += R(x0 - 10, top, w + 20, h, 'dg-ff');
      else if (q.k === 'gyp') body += R(x0 - 10, top, w + 20, h, 'dg-gyp');
      else body += R(x0, top, w, h, 'dg-gyp');
      marks.push({ y: top + h / 2, q });
      y = top;
    });
    // labels on the right, spread so they don't collide
    const minGap = 30; let lastY = Infinity;
    marks.forEach(m => { m.ly = Math.min(m.y + 5, lastY - minGap); lastY = m.ly; });
    const shift = Math.max(0, (y + 10) - Math.min(...marks.map(m => m.ly)));
    marks.forEach(m => { m.ly += shift; body += L(x0 + w + 14, m.y, x0 + w + 40, m.ly - 5, 'dg-lead') + T(x0 + w + 46, m.ly, m.q.label, 'dg-t') + (m.q.v ? V(x0 + w + 46 + tw(m.q.label, 14) + 4, m.ly, m.q.v) : ''); });
    body += dimV(x0 - 34, y, base, p.total ? p.total.v : '', { hl: true });
    if (p.total && p.total.label) body += T(x0 - 34, y - 12, p.total.label, 'dg-tb', 'middle');
    if (p.floor) body += L(x0 - 60, base, x0 + w + 30, base, 'dg-ink');
    if (p.note) body += H(W - 10, 28, p.note, 'end');
    return svg(W, base + 22, body, 'height stack');
  };

  /* 2. one stud wall: wall height vs stud length */
  D.studwall = (p) => {
    const W = 600, x0 = 170, w = 200, top = 40, bot = 290; let b = '';
    b += R(x0, bot - 12, w, 12, 'dg-wood') + R(x0, top, w, 12, 'dg-wood') + R(x0, top + 12, w, 12, 'dg-wood');
    b += studs(x0 + 6, top + 24, w - 12, bot - 12 - top - 24, 5);
    b += R(x0, bot - 12, w, 12, 'dg-pinkfill') + R(x0, top, w, 24, 'dg-pinkfill');
    b += dimV(x0 - 30, top, bot, p.wall, { hl: true }) + T(x0 - 30, top - 12, 'wall height', 'dg-tb', 'middle');
    b += dimV(x0 + w + 30, top + 24, bot - 12, p.stud, { hl: true, side: 'r' }) + T(x0 + w + 34, top + 14, 'stud length', 'dg-tb', 'start');
    b += L(x0 + w / 2, top + 12, x0 + w + 150, 22, 'dg-lead') + T(x0 + w + 150, 20, '2 top plates', 'dg-ts');
    b += L(x0 + w / 2, bot - 6, x0 + w + 150, bot + 14, 'dg-lead') + T(x0 + w + 150, bot + 18, '1 bottom plate', 'dg-ts');
    b += H(x0 - 150, bot + 18, '3 plates × 1½" = 4½"', 'start');
    if (p.note) b += H(W - 8, bot + 18, p.note, 'end');
    return svg(W, 320, b, 'stud wall');
  };

  /* 3. rounding ladder: where the number lands, which table value to use */
  D.ladder = (p) => {
    const st = p.steps, W = 600, y = 82, xa = 40, xb = W - 40;
    const lo = st[0] - (st[1] - st[0]) * 0.6, hi = st[st.length - 1] + (st[1] - st[0]) * 0.8;
    const X = v => xa + (Math.min(Math.max(v, lo), hi) - lo) / (hi - lo) * (xb - xa);
    let b = L(xa, y, xb, y, 'dg-axis');
    const pick = p.pick;
    st.forEach(v => {
      const on = pick != null && Math.abs(v - pick) < 1e-9;
      b += L(X(v), y - 8, X(v), y + 8, 'dg-ink');
      b += on ? `<circle cx="${X(v)}" cy="${y + 26}" r="19" class="dg-pick"/>` + T(X(v), y + 31, fmt(v, p.dp), 'dg-tb', 'middle') : T(X(v), y + 31, fmt(v, p.dp), 'dg-ts', 'middle');
    });
    const x = p.x; const over = x > st[st.length - 1] + 1e-9;
    b += `<path d="M${X(x)},${y - 6} l-8,-14 h16 z" class="dg-pin"/>` + V(X(x), y - 26, (p.xLabel || fmt(x, p.dpx || 3)), 'middle');
    if (over) b += H(Math.min(X(x) + 4, W - 10), y + 64, 'past the last column: N/A', 'end');
    else if (pick != null && Math.abs(x - pick) > 1e-9) {
      const x1 = X(x), x2 = X(pick); b += `<path d="M${x1},${y + 10} C${x1},${y + 52} ${x2},${y + 52} ${x2},${y + 48}" class="dg-arc" marker-end="#R#"/>` + H((x1 + x2) / 2, y + 70, p.arcTxt || (pick > x ? 'round up' : 'use this'), 'middle');
    } else if (pick != null) b += H(X(pick), y + 70, 'exact match', 'middle');
    if (p.label) b += T(xa - 6, 20, p.label, 'dg-tb', 'start');
    if (p.unit) b += T(xb + 6, y + 5, p.unit, 'dg-ts', 'start');
    return svg(W, 160, b, 'rounding to the table');
  };
  const fmt = (v, dp) => dp == null ? String(v) : Number(v).toFixed(dp);

  /* 4. floor beam: what it holds up (supported length) and its clear span */
  D.beam = (p) => {
    const W = 640; let b = '';
    const xa = 40, xb = 600; const A = p.A, B = p.B || 0; const tot = A + B;
    const xm = xa + (xb - xa) * (B ? A / tot : 0.92);
    // section
    const yj = 70;
    b += T(xa, 22, 'What the beam holds up', 'dg-tb');
    b += R(xa - 14, yj, 14, 70, 'dg-conc') + (B ? R(xb, yj, 14, 70, 'dg-conc') : '');
    b += R(xa, yj - 10, (B ? xb : xm + 30) - xa, 10, 'dg-wood');
    b += R(xm - 7, yj, 14, 70, 'dg-wood');
    const s1 = xa + (xm - xa) / 2, s2 = B ? xm + (xb - xm) / 2 : xm;
    b += R(s1, yj - 34, s2 - s1, 24, 'dg-hlfill', 3);
    b += T((s1 + s2) / 2, yj - 17, 'supported length', 'dg-tb', 'middle');
    b += dimH(xa, xm, yj + 92, p.Atxt, {}) + (B ? dimH(xm, xb, yj + 92, p.Btxt, {}) : '');
    b += T(xa, yj + 112, B ? 'joist span A' : 'joist span', 'dg-ts') + (B ? T(xb, yj + 112, 'joist span B', 'dg-ts', 'end') : T(xm + 24, yj + 60, 'nothing on this side', 'dg-ts'));
    b += V(W / 2, yj + 140, p.supTxt, 'middle');
    // beam on columns
    const yb = 268, c1 = 120, c2 = 520;
    b += T(xa, yb - 22, 'The beam on its columns', 'dg-tb');
    b += R(30, yb, 580, 18, 'dg-wood');
    [c1 - 400 > 0 ? c1 - 400 : null, c1, c2].forEach(c => { if (c != null) b += R(c - 7, yb + 18, 14, 54, 'dg-steel'); });
    b += dimH(c1, c2, yb + 92, p.colTxt + ' column spacing (OC)', {});
    b += L(c1 + 7, yb + 18, c1 + 7, yb + 112, 'dg-thin') + L(c2 - 7, yb + 18, c2 - 7, yb + 112, 'dg-thin');
    b += dimH(c1 + 7, c2 - 7, yb + 112, '', {}) + V((c1 + c2) / 2, yb + 136, 'clear span ' + p.clearTxt, 'middle');
    b += H(c2 + 14, yb + 60, 'column = 100 mm (4")', 'start', 0);
    return svg(W, 430, b, 'floor beam');
  };

  /* 5. lintel over a door or window */
  D.lintel = (p) => {
    const W = 640, y0 = 40, y1 = 300; let b = '';
    const n = p.trim || 1, tw_ = 14, kx1 = 130, kx2 = 510;
    const ox1 = kx1 + tw_ * (1 + n), ox2 = kx2 - tw_ * n;
    b += R(60, y1 - 10, 520, 10, 'dg-wood') + R(60, y0, 520, 9, 'dg-wood') + R(60, y0 + 9, 520, 9, 'dg-wood');
    b += R(80, y0 + 18, 14, y1 - 10 - y0 - 18, 'dg-wood') + R(kx1, y0 + 18, 14, y1 - 10 - y0 - 18, 'dg-wood') + R(kx2, y0 + 18, 14, y1 - 10 - y0 - 18, 'dg-wood') + R(546, y0 + 18, 14, y1 - 10 - y0 - 18, 'dg-wood');
    const lt = y0 + 18, lh = 34;
    for (let i = 0; i < n; i++) { b += R(kx1 + tw_ * (1 + i), lt + lh, tw_, y1 - 10 - lt - lh, 'dg-pinkfill2'); b += R(kx2 - tw_ * (1 + i), lt + lh, tw_, y1 - 10 - lt - lh, 'dg-pinkfill2'); }
    b += R(kx1 + tw_, lt, kx2 - kx1 - tw_, lh, 'dg-wood') + R(kx1 + tw_, lt, kx2 - kx1 - tw_, lh, 'dg-hatchfill');
    const ux1 = ox1 + 6, ux2 = ox2 - 6;
    b += R(ux1, p.kind === 'window' ? lt + lh + 40 : lt + lh + 14, ux2 - ux1, p.kind === 'window' ? 120 : y1 - 10 - lt - lh - 14, 'dg-unit', 3);
    b += T((ux1 + ux2) / 2, p.kind === 'window' ? lt + lh + 104 : lt + lh + 120, p.kind === 'window' ? 'window' : 'door', 'dg-ts', 'middle');
    if (p.unitTxt) b += dimH(ux1, ux2, y1 + 22, p.unitTxt + ' unit', {});
    b += dimH(ox1, ox2, lt + lh + 26, '', {}) + V((ox1 + ox2) / 2, lt + lh + 20, 'clear span (RSO) ' + p.rsoTxt, 'middle');
    b += dimH(kx1 + tw_, kx2, y0 - 16, '', {}) + V((kx1 + kx2) / 2, y0 - 22, 'lintel length ' + p.totTxt, 'middle');
    b += L(kx1 + tw_ * (1 + n / 2), y1 - 40, 40, y1 - 60, 'dg-lead') + H(36, y1 - 66, n === 1 ? '1 trimmer each end' : '2 trimmers each end', 'start');
    b += L(kx1 + 7, y0 + 120, 40, y0 + 110, 'dg-lead') + T(36, y0 + 104, 'king stud', 'dg-ts');
    return svg(W, 340, b, 'lintel');
  };

  /* 6. stairs: risers, or the opening above */
  D.stairs = (p) => {
    const W = 640, Hh = 330; let b = '';
    const n = p.n, rise = p.rise, run = p.run;   // inches
    const totalRise = n * rise, totalRun = (n - 1) * run;
    const sc = Math.min(470 / totalRun, 230 / totalRise);
    const x0 = 70, yb = 290;
    const X = v => x0 + v * sc, Y = v => yb - v * sc;
    b += L(20, yb, W - 20, yb, 'dg-ink');
    let d = `M${X(0)},${Y(0)}`;
    for (let i = 0; i < n; i++) { d += ` V${Y((i + 1) * rise)}`; if (i < n - 1) d += ` H${X((i + 1) * run)}`; }
    b += `<path d="${d}" class="dg-stair"/>`;
    const ft = p.floorT || 11;
    b += R(X(totalRun), Y(totalRise), W - 20 - X(totalRun), ft * sc, 'dg-wood');
    if (p.mode === 'opening') {
      const head = p.head, drop = head + ft;
      const xe = drop * run / rise;               // finished opening length (in)
      const xEdge = totalRun - xe;
      b += R(20, Y(totalRise), X(xEdge) - 20, ft * sc, 'dg-wood');
      b += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(totalRun)}" y2="${Y(totalRise)}" class="dg-nose"/>`;
      const yn = xEdge * rise / run;
      b += dimV(X(xEdge), Y(totalRise), Y(yn), '', {}) + V(X(xEdge) + 12, (Y(totalRise) + Y(yn)) / 2 - 6, 'drop ' + p.dropTxt, 'start');
      b += dimH(X(xEdge), X(totalRun), Y(totalRise) - 22, '', {}) + V((X(xEdge) + X(totalRun)) / 2, Y(totalRise) - 30, 'finished opening ' + p.openTxt, 'middle');
      b += H(X(xEdge) - 14, Y(yn) + 40, 'headroom + floor', 'end', 0);
    } else {
      b += dimV(W - 36, Y(totalRise), yb, p.totalTxt, { hl: true });
      const i = Math.floor(n / 2);
      b += L(X(i * run) - 4, Y(i * rise), X(i * run) - 4, Y((i + 1) * rise), 'dg-dimr') + T(X(i * run) - 10, (Y(i * rise) + Y((i + 1) * rise)) / 2 + 5, 'riser ' + (p.riserTxt || ''), 'dg-tsr', 'end');
      b += L(X(i * run), Y((i + 1) * rise) - 5, X((i + 1) * run), Y((i + 1) * rise) - 5, 'dg-dimr') + T((X(i * run) + X((i + 1) * run)) / 2, Y((i + 1) * rise) - 10, 'run', 'dg-tsr', 'middle');
      if (!p.noCount) b += H(x0, 36, `${n} risers, ${n - 1} treads`, 'start');
      if (p.note) b += H(x0, p.noCount ? 36 : 60, p.note, 'start');
    }
    return svg(W, Hh + 10, b, 'stairs');
  };

  /* 7. tall wall house: supported roof length */
  D.tallroof = (p) => {
    const W = 640; let b = ''; const xl = 90, xr = 550, yt = 150, yb = 300, ridge = 60, xm = (xl + xr) / 2;
    b += `<path d="M${xl - 30},${yt + 15} L${xm},${ridge} L${xr + 30},${yt + 15}" class="dg-roof"/>` + L(xl, yt, xr, yt, 'dg-ink');
    for (let i = 1; i < 6; i++) { const x = xl + (xr - xl) * i / 6; const yy = yt - (x < xm ? (x - xl) : (xr - x)) / (xm - xl) * (yt - ridge); b += L(x, yt, x, yy, 'dg-thin'); }
    b += R(xl - 6, yt, 12, yb - yt, 'dg-wood') + R(xr - 8, yt, 16, yb - yt, 'dg-pinkfill2');
    b += R(xl, (yt + yb) / 2, xm - xl, 8, 'dg-wood') + L(xm, yt, xm, yb, 'dg-thin');
    b += L(20, yb, W - 20, yb, 'dg-ink');
    b += H(xr + 14, (yt + yb) / 2, 'tall wall', 'start');
    if (p.spanTxt) b += dimH(xl, xr, yb + 28, p.spanTxt + ' truss span', {});
    if (p.halfTxt) b += R(xm, yt + 10, xr - xm, 22, 'dg-cyanfill', 3) + T((xm + xr) / 2, yt + 26, 'half the truss: ' + p.halfTxt, 'dg-tb', 'middle');
    if (p.simple) b += H(xl + 20, yt + 40, 'normal walls + a floor', 'start');
    if (p.pickTxt) b += H(xm + 30, yt + 58, p.pickTxt, 'start');
    return svg(W, 350, b, 'supported roof length');
  };

  /* 8. cantilever with backspan */
  D.cantilever = (p) => {
    const W = 640; let b = ''; const y = 120, xl = 60, xw = 430, ww = 26, xr = 590;
    b += R(xl, y, xr - xl, 22, 'dg-wood');
    b += R(xl - 16, y - 6, 8, 40, 'dg-wood') + R(xl - 8, y - 6, 8, 40, 'dg-wood') + T(xl - 12, y - 14, 'header', 'dg-ts', 'middle');
    b += R(xw, y + 22, ww, 120, 'dg-wood') + studs(xw + 2, y + 30, ww - 4, 100, 2) + T(xw + ww / 2, y + 160, p.wallTxt || '2x6 wall', 'dg-ts', 'middle');
    b += L(xr - 10, 40, xr - 10, y - 4, 'dg-ink', 'marker-end="#A#"') + H(xr - 16, 40, 'roof load', 'end');
    b += dimH(xl, xw, y + 50, '', {}) + V((xl + xw) / 2, y + 44, 'backspan ' + p.backTxt, 'middle');
    b += dimH(xw + ww, xr, y + 50, '', {}) + V((xw + ww + xr) / 2, y + 74, p.cantTxt, 'middle');
    if (p.totTxt) b += dimH(xl, xr, y - 30, '', {}) + V((xl + xr) / 2, y - 36, p.totTxt, 'middle');
    if (p.note) b += H(xl, y + 200, p.note, 'start');
    return svg(W, 330, b, 'cantilever');
  };

  /* 9. bridging rows */
  D.bridging = (p) => {
    const W = 640; let b = ''; const xa = 60, xb = 580, y = 90;
    b += R(xa - 20, y + 20, 20, 60, 'dg-conc') + R(xb, y + 20, 20, 60, 'dg-conc');
    b += R(xa - 20, y, xb - xa + 40, 20, 'dg-wood');
    const g = p.rows + 1;
    for (let i = 1; i <= p.rows; i++) { const x = xa + (xb - xa) * i / g; b += L(x - 10, y + 20, x + 10, y + 50, 'dg-xb') + L(x + 10, y + 20, x - 10, y + 50, 'dg-xb'); }
    for (let i = 0; i < g; i++) { const x1 = xa + (xb - xa) * i / g, x2 = xa + (xb - xa) * (i + 1) / g; b += dimH(x1, x2, y + 76, p.gapTxt, {}); }
    b += dimH(xa, xb, y - 22, '', {}) + V((xa + xb) / 2, y - 28, 'clear span ' + p.spanTxt, 'middle');
    b += H((xa + xb) / 2, y + 120, `${p.rows} row${p.rows === 1 ? '' : 's'} of bridging → every gap ≤ 2.1 m`, 'middle');
    return svg(W, 230, b, 'bridging');
  };

  /* 10. holes and notches in a joist */
  D.holenotch = (p) => {
    const W = 640; let b = ''; const xa = 60, xb = 580, y = 70, h = 150;
    b += R(xa - 20, y + h, 40, 40, 'dg-conc') + R(xb - 20, y + h, 40, 40, 'dg-conc') + R(xa - 20, y, xb - xa + 40, h, 'dg-wood');
    if (p.mode === 'hole') {
      const xm = (xa + xb) / 2, ym = y + h / 2;
      const rMax = h / 8, rAct = rMax * p.hole / p.max;
      b += `<circle cx="${xm}" cy="${ym}" r="${rAct}" class="${p.hole > p.max ? 'dg-badhole' : 'dg-okhole'}"/>` + `<circle cx="${xm}" cy="${ym}" r="${rMax}" class="dg-maxhole"/>`;
      b += L(xm + rAct + 4, ym, xm + 120, ym - 70, 'dg-lead') + T(xm + 124, ym - 72, `${p.holeTxt} hole`, 'dg-tb') + (p.hole > p.max ? H(xm + 124, ym - 50, 'too big ✗', 'start') : H(xm + 124, ym - 50, 'fits ✓', 'start'));
      b += L(xm - rMax - 4, ym, xm - 150, ym + 90, 'dg-lead') + T(xm - 154, ym + 104, `max = ¼ × ${p.depthTxt} = ${p.maxTxt}`, 'dg-ts', 'middle');
      b += dimV(xb + 36, y, y + h, p.depthTxt, { side: 'r' });
    } else {
      const zx = xa + 6, zw = h / 2;
      b += R(zx, y, zw, h / 3, 'dg-okzone') + L(zx + zw / 2, y + 4, zx + 40, y - 30, 'dg-lead') + H(zx + 44, y - 32, 'allowed: top, near the support, ≤ ⅓ depth', 'start');
      const nx = (xa + xb) / 2 - 20; b += R(nx, y + h - h / 4, 40, h / 4, 'dg-badzone') + H(nx + 20, y + h + 60, 'bottom notch at mid-span ✗', 'middle');
      b += dimV(xb + 36, y, y + h, p.depthTxt, { side: 'r' });
    }
    return svg(W, 300, b, p.mode === 'hole' ? 'hole in a joist' : 'notch in a joist');
  };

  /* 11. floor opening: headers, trimmers, tail joists (plan view) */
  D.opening = (p) => {
    const W = 640; let b = ''; const x0 = 40, x1 = 600, y0 = 30, y1 = 290;
    b += R(x0, y0, x1 - x0, 10, 'dg-wood') + R(x0, y1 - 10, x1 - x0, 10, 'dg-wood');
    const ox1 = 250, ox2 = 400, oy1 = 110, oy2 = 210;
    for (let x = x0 + 20; x < x1; x += 32) { if (x > ox1 - 20 && x < ox2 + 10) continue; b += R(x, y0 + 10, 7, y1 - y0 - 20, 'dg-wood'); }
    b += R(ox1 - 20, y0 + 10, 7, y1 - y0 - 20, 'dg-pinkfill2') + R(ox1 - 13, y0 + 10, 7, y1 - y0 - 20, 'dg-pinkfill2');
    b += R(ox2 + 6, y0 + 10, 7, y1 - y0 - 20, 'dg-pinkfill2') + R(ox2 + 13, y0 + 10, 7, y1 - y0 - 20, 'dg-pinkfill2');
    b += R(ox1 - 6, oy1 - 14, ox2 - ox1 + 12, 7, 'dg-hlfill2') + R(ox1 - 6, oy1 - 7, ox2 - ox1 + 12, 7, 'dg-hlfill2');
    b += R(ox1 - 6, oy2, ox2 - ox1 + 12, 7, 'dg-hlfill2') + R(ox1 - 6, oy2 + 7, ox2 - ox1 + 12, 7, 'dg-hlfill2');
    for (let x = ox1 + 14; x < ox2; x += 32) { b += R(x, y0 + 10, 7, oy1 - 14 - y0 - 10, 'dg-wood') + R(x, oy2 + 14, 7, y1 - 10 - oy2 - 14, 'dg-wood'); }
    b += R(ox1, oy1, ox2 - ox1, oy2 - oy1, 'dg-hole', 2) + T((ox1 + ox2) / 2, (oy1 + oy2) / 2 + 5, 'opening', 'dg-ts', 'middle');
    b += R(470, 50, 165, 44, 'dg-labelbg', 6) + L(ox2 - 10, oy1 - 10, 470, 72, 'dg-lead') + T(478, 68, 'header', 'dg-tb') + T(478, 86, p.headerTxt || '', 'dg-ts');
    b += R(8, 136, 170, 44, 'dg-labelbg', 6) + L(ox1 - 16, 160, 178, 160, 'dg-lead') + T(16, 154, 'trimmer', 'dg-tb') + T(16, 172, p.trimTxt || '', 'dg-ts');
    b += R(8, 50, 110, 26, 'dg-labelbg', 6) + L(ox1 + 18, 60, 118, 63, 'dg-lead') + T(16, 68, 'tail joists', 'dg-ts');
    b += H(W / 2, y1 + 30, 'joists run this way ↕', 'middle');
    return svg(W, 330, b, 'floor opening');
  };

  /* 12. hip/valley slope 5/17 */
  D.hipslope = () => {
    const W = 600; let b = ''; const x0 = 70, y0 = 250, s = 13;
    b += R(x0, y0 - 12 * s, 12 * s, 12 * s, 'dg-planfill');
    b += L(x0, y0, x0 + 12 * s, y0, 'dg-ink') + T(x0 + 6 * s, y0 + 22, 'common run 12"', 'dg-ts', 'middle');
    b += L(x0, y0, x0 + 12 * s, y0 - 12 * s, 'dg-hip') + T(x0 + 6 * s - 14, y0 - 6 * s - 8, 'hip run 17"', 'dg-tb', 'end', `transform="rotate(-45 ${x0 + 6 * s - 14} ${y0 - 6 * s - 8})"`);
    const bx = 330; b += T(bx, 40, 'Same 5" rise, longer run', 'dg-tb');
    b += `<path d="M${bx},150 h120 v-50 z" class="dg-tri"/>` + T(bx + 60, 168, 'common: 12 run → 5/12', 'dg-ts', 'middle') + T(bx + 126, 130, '5', 'dg-ts');
    b += `<path d="M${bx},250 h170 v-50 z" class="dg-tri2"/>` + T(bx + 85, 268, 'hip/valley: 17 run → 5/17', 'dg-ts', 'middle') + T(bx + 176, 230, '5', 'dg-ts');
    b += H(x0, 50, '12 × √2 = 16.97 ≈ 17', 'start');
    return svg(W, 290, b, 'hip slope');
  };

  /* 13. depth bars: hip/valley must be 2" deeper than the jack */
  D.depthbars = (p) => {
    const W = 600; let b = ''; const sizes = [['2x4', 3.5], ['2x6', 5.5], ['2x8', 7.25], ['2x10', 9.25], ['2x12', 11.25]];
    const base = 230, sc = 15, x0 = 70, gap = 92;
    b += L(30, base, W - 20, base, 'dg-ink');
    const need = p.need || 0; if (p.need) b += L(30, base - need * sc, W - 20, base - need * sc, 'dg-needline') + H(W - 20, base - need * sc - 8, `needs ${need}"`, 'end');
    sizes.forEach(([n, d], i) => {
      const x = x0 + i * gap; const isJack = n === p.jack; const isPick = n === p.pick; const short = d < need - 1e-9;
      b += R(x, base - d * sc, 44, d * sc, isPick ? 'dg-hlfill2' : isJack ? 'dg-pinkfill2' : (short && p.need) ? 'dg-dimfill' : 'dg-wood');
      b += T(x + 22, base + 20, n, 'dg-tb', 'middle') + T(x + 22, base + 38, d + '"', 'dg-ts', 'middle');
      if (isJack) b += H(x + 22, base - d * sc - 10, 'jack', 'middle');
      if (isPick) b += H(x + 22, base - d * sc - 10, 'hip / valley', 'middle');
    });
    if (p.pick === 'Engineered') b += H(W - 20, 40, 'nothing is deep enough → engineered', 'end');
    return svg(W, 270, b, 'hip and valley depth');
  };

  /* 14. brick tie spacing */
  D.ties = (p) => {
    const W = 600; let b = ''; const x0 = 40, y0 = 30, w = 420, h = 220;
    b += R(x0, y0, w, h, 'dg-brickfill');
    for (let y = y0; y < y0 + h; y += 16) b += L(x0, y, x0 + w, y, 'dg-mortar');
    const hx = w / (p.hcount || 3), vy = h / (p.vcount || 4);
    for (let i = 0; i <= (p.hcount || 3); i++) for (let j = 0; j <= (p.vcount || 4); j++) b += `<circle cx="${x0 + i * hx}" cy="${y0 + j * vy}" r="6" class="dg-tie"/>`;
    b += dimH(x0, x0 + hx, y0 + h + 24, p.hTxt + ' horizontal', {}) + dimV(x0 + w + 26, y0, y0 + vy, p.vTxt + ' vertical', { side: 'r' });
    return svg(W, 290, b, 'brick ties');
  };

  /* 15. a width split into pieces (joist clear spans across a building) */
  D.widthsplit = (p) => {
    const W = 660; let b = ''; const x0 = 20, x1 = W - 20, y = 80;
    const segs = p.segs; const minW = 34;
    const spanW = (x1 - x0 - segs.filter(s => !s.span).length * minW) / segs.filter(s => s.span).length;
    let x = x0;
    segs.forEach((s, i) => {
      const w = s.span ? spanW : minW;
      b += R(x, y, w, 40, s.span ? 'dg-hlfill' : s.cls || 'dg-wood', 0);
      if (s.span) b += T(x + w / 2, y + 26, s.label, 'dg-tb', 'middle');
      else b += T(x + w / 2, y + (i % 2 ? 66 : -10), s.label, 'dg-ts', 'middle') + T(x + w / 2, y + (i % 2 ? 84 : -28), s.v, 'dg-ts', 'middle');
      x += w;
    });
    b += dimH(x0, x1, y + 112, p.totalTxt, {});
    if (p.note) b += V(W / 2, y + 150, p.note, 'middle');
    return svg(W, 250, b, 'width split');
  };

  /* 16. rafter span: half the building width, halved again by a collar tie */
  D.rafterspan = (p) => {
    const W = 640; let b = ''; const xl = 80, xr = 560, yt = 220, ridge = 60, xm = (xl + xr) / 2;
    b += L(xl, yt, xr, yt, 'dg-ink') + R(xl - 6, yt, 12, 60, 'dg-wood') + R(xr - 6, yt, 12, 60, 'dg-wood') + L(30, yt + 60, W - 30, yt + 60, 'dg-ink');
    b += `<path d="M${xl - 24},${yt + 12} L${xm},${ridge} L${xr + 24},${yt + 12}" class="dg-roof"/>`;
    b += `<path d="M${xl},${yt} L${xm},${ridge}" class="dg-hip"/>`;
    b += dimH(xl, xr, yt + 86, p.widthTxt + ' building width', {});
    if (p.collar) {
      const yc = (yt + ridge) / 2, xc1 = xl + (xm - xl) / 2, xc2 = xr - (xr - xm) / 2;
      b += L(xc1, yc, xc2, yc, 'dg-xb') + T(xm, yc - 8, 'collar tie at mid-height', 'dg-ts', 'middle');
      b += R(xl, yt - 34, xc1 - xl, 22, 'dg-cyanfill', 3) + T((xl + xc1) / 2, yt - 18, p.spanTxt, 'dg-tb', 'middle');
      b += H(xl, ridge - 18, 'the collar tie cuts the span in half', 'start');
    } else {
      b += R(xl, yt - 34, xm - xl, 22, 'dg-cyanfill', 3) + T((xl + xm) / 2, yt - 18, 'rafter span ' + p.spanTxt, 'dg-tb', 'middle');
      b += H(xm + 20, ridge + 30, 'measured flat, not along the slope', 'start');
    }
    return svg(W, 330, b, 'rafter span');
  };

  /* 17. how many floors a beam carries */
  D.storeys = (p) => {
    const W = 780; let b = ''; const n = p.floors, xl = 120, xr = 480, base = 300, fh = 62;
    b += L(40, base, 560, base, 'dg-ink') + R(xl - 10, base - 40, 10, 40, 'dg-conc') + R(xr, base - 40, 10, 40, 'dg-conc');
    b += R(xl, base - 52, xr - xl, 12, 'dg-wood') + R(296, base - 40, 12, 40, 'dg-steel') + R(xl + 40, base - 64, xr - xl - 80, 12, 'dg-hlfill2');
    T(0, 0, '');
    const top = base - 52 - n * fh;
    for (let i = 0; i < n; i++) { const y = base - 52 - (i + 1) * fh; b += R(xl, y, (i === n - 1 && p.half) ? (xr - xl) / 2 : xr - xl, 10, 'dg-wood') + T(xl - 16, y + 30, 'floor ' + (i + 1), 'dg-ts', 'end'); }
    b += L(xl, top, xl, base - 40, 'dg-thin') + L(xr, top, xr, base - 40, 'dg-thin') + L(300, top, 300, base - 64, 'dg-thin');
    b += `<path d="M${xl - 20},${top} L300,${top - 60} L${xr + 20},${top}" class="dg-roof"/>`;
    b += L(540, top + 6, 540, base - 64, 'dg-ink', 'marker-end="#A#"') + H(552, (top + base - 64) / 2, p.label || `${n} floor${n > 1 ? 's' : ''} → beam`, 'start');
    b += T(300, base - 70, 'beam', 'dg-tb', 'middle');
    if (p.note) b += H(40, base + 28, p.note, 'start');
    return svg(W, base + 40, b, 'floors on a beam');
  };

  /* 18. rafter seat (birdsmouth) on the wall plate */
  D.birdsmouth = (p) => {
    const W = 640; let b = ''; const wx = 220, wy = 210, sl = 5 / 12, seat = 44, dep = 46, xt = 70, xr = 560;
    const yb = x => wy - (x - (wx + seat)) * sl;              // bottom edge of the rafter
    b += R(wx, wy, 90, 14, 'dg-wood') + R(wx, wy + 14, 90, 14, 'dg-wood') + studs(wx + 6, wy + 28, 78, 80, 2);
    if (p.noSeat) b += `<path d="M${xt},${yb(xt) - 40} L${xr},${yb(xr) - 40} L${xr},${yb(xr) - 40 - dep} L${xt},${yb(xt) - 40 - dep} z" class="dg-wood"/>`;
    else {
      b += `<path d="M${xt},${yb(xt)} L${wx},${yb(wx)} L${wx},${wy} L${wx + seat},${wy} L${xr},${yb(xr)} L${xr},${yb(xr) - dep} L${xt},${yb(xt) - dep} z" class="dg-wood"/>`;
      b += `<path d="M${wx},${yb(wx)} L${wx},${wy} L${wx + seat},${wy}" class="dg-hip" style="fill:none"/>`;
    }
    b += T((xt + xr) / 2 + 60, yb((xt + xr) / 2 + 60) - dep / 2 + 5, 'rafter', 'dg-tb', 'middle');
    b += L(wx + seat / 2, wy + 4, wx + 140, wy + 62, 'dg-lead') + T(wx + 146, wy + 68, p.seat || 'seat cut: at least 38 mm of bearing', 'dg-tb');
    b += T(wx + 45, wy + 128, 'wall', 'dg-ts', 'middle');
    b += H(40, 40, p.note || 'birdsmouth = the notch that sits on the wall', 'start');
    return svg(W, wy + 140, b, 'birdsmouth');
  };

  /* 19. forces in a rafter roof: ceiling joist pulls, collar tie pushes */
  D.roofforces = (p) => {
    const W = 640; let b = ''; const xl = 100, xr = 540, yt = 230, ridge = 70, xm = (xl + xr) / 2;
    b += R(xl - 8, yt, 16, 70, 'dg-wood') + R(xr - 8, yt, 16, 70, 'dg-wood') + L(40, yt + 70, W - 40, yt + 70, 'dg-ink');
    b += `<path d="M${xl - 20},${yt + 10} L${xm},${ridge} L${xr + 20},${yt + 10}" class="dg-roof"/>`;
    b += L(xl, yt, xr, yt, p.focus === 'collar' ? 'dg-thin' : 'dg-xb');
    const yc = (yt + ridge) / 2, xc1 = xl + (xm - xl) / 2, xc2 = xr - (xr - xm) / 2;
    if (p.focus !== 'ceiling') b += L(xc1, yc, xc2, yc, 'dg-xb');
    if (p.focus !== 'collar') { b += L(xm - 40, yt - 14, xl + 40, yt - 14, 'dg-dimr', 'marker-end="#R#"') + L(xm + 40, yt - 14, xr - 40, yt - 14, 'dg-dimr', 'marker-end="#R#"') + H(xm, yt - 24, 'ceiling joist: pulled = tension', 'middle'); b += L(xl - 30, yt + 30, xl - 70, yt + 30, 'dg-dimr', 'marker-end="#R#"') + L(xr + 30, yt + 30, xr + 70, yt + 30, 'dg-dimr', 'marker-end="#R#"') + T(xl - 40, yt + 92, 'walls want to spread', 'dg-ts', 'start'); }
    if (p.focus !== 'ceiling') { b += L(xc1 - 40, yc - 14, xc1 + 4, yc - 14, 'dg-dimr', 'marker-end="#R#"') + L(xc2 + 40, yc - 14, xc2 - 4, yc - 14, 'dg-dimr', 'marker-end="#R#"') + H(xm, yc - 24, 'collar tie: squeezed = compression', 'middle'); }
    return svg(W, 340, b, 'roof forces');
  };

  /* 20. stair landing supports */
  D.landing = (p) => {
    const W = 640; let b = ''; const x0 = 70, y0 = 60, lw = 170, lh = 120;
    b += T(x0, 32, 'Plan view', 'dg-tb');
    b += R(x0, y0, lw, lh, 'dg-hlfill');
    T(0, 0, '');
    for (let i = 0; i < 6; i++) b += R(x0 + lw, y0 + 8 + i * 0, 0, 0, 'dg-wood');
    for (let i = 0; i < 7; i++) b += L(x0 + lw + i * 22, y0, x0 + lw + i * 22, y0 + 60, 'dg-ink');
    b += L(x0 + lw, y0, x0 + lw + 154, y0, 'dg-ink') + L(x0 + lw, y0 + 60, x0 + lw + 154, y0 + 60, 'dg-ink') + T(x0 + lw + 80, y0 + 82, 'flight', 'dg-ts', 'middle');
    for (let i = 0; i < 6; i++) b += L(x0, y0 + lh + i * 22, x0 + 60, y0 + lh + i * 22, 'dg-ink');
    b += L(x0, y0 + lh, x0, y0 + lh + 132, 'dg-ink') + L(x0 + 60, y0 + lh, x0 + 60, y0 + lh + 132, 'dg-ink');
    [[x0, y0], [x0 + lw, y0], [x0, y0 + lh], [x0 + lw, y0 + lh]].forEach(([x, y]) => { b += R(x - 7, y - 7, 14, 14, 'dg-steel'); });
    b += T(x0 + lw / 2, y0 + lh / 2 + 5, 'landing', 'dg-tb', 'middle') + H(x0 + 76, y0 + lh + 120, 'support all 4 corners', 'start');
    const ex = 380, ey = 290; b += T(ex, 32, 'Section', 'dg-tb');
    b += R(ex, 150, 160, 14, 'dg-wood') + R(ex + 6, 164, 12, ey - 164, 'dg-steel') + R(ex + 142, 164, 12, ey - 164, 'dg-steel') + R(ex - 10, ey, 44, 14, 'dg-conc') + R(ex + 126, ey, 44, 14, 'dg-conc') + L(330, ey, 620, ey, 'dg-ink');
    b += T(ex + 80, 144, 'landing', 'dg-ts', 'middle') + H(ex + 80, ey + 40, p.note || 'posts on column footings', 'middle');
    b += L(ex + 180, 150, ex + 180, ey, 'dg-thin') + T(ex + 186, 220, 'posts', 'dg-ts');
    return svg(W, 350, b, 'landing supports');
  };

  /* 21. joists meeting over a beam keep the same depth */
  D.samedepth = (p) => {
    const W = 600; let b = ''; const y = 110, bx = 290;
    b += R(40, y, 250, 46, 'dg-wood') + R(310, y, 250, 46, 'dg-wood') + R(30, y - 8, 540, 8, 'dg-sub') + R(bx - 6, y + 46, 32, 70, 'dg-wood');
    b += T(160, y + 28, p.a || 'joist A: 2x12', 'dg-tb', 'middle') + T(430, y + 28, p.b || 'joist B: 2x12', 'dg-tb', 'middle');
    b += H(300, y - 24, 'same depth = flat floor', 'middle');
    return svg(W, 220, b, 'same depth');
  };

  /* 22. code book map */
  D.codebook = (p) => {
    const W = 640; let b = ''; const hl = p.hl || '';
    const box = (x, y, w, h, t, sub, key) => R(x, y, w, h, hl.split(',').includes(key) ? 'dg-hlfill2' : 'dg-planfill', 6) + T(x + 10, y + 22, t, 'dg-tb') + (sub ? T(x + 10, y + 40, sub, 'dg-ts') : '');
    b += T(30, 26, 'Volume 1', 'dg-tb') + T(360, 26, 'Volume 2', 'dg-tb');
    b += box(30, 38, 280, 46, 'Building Code Act (1992)', 'inspectors, orders, some definitions', 'act');
    b += box(30, 92, 280, 46, 'Division A', 'objectives, definitions (Part 1)', 'diva');
    b += box(30, 146, 280, 64, 'Division B: acceptable solutions', 'Part 9 = housing & small buildings', 'divb');
    b += box(30, 218, 280, 46, 'Division C', 'administration', 'divc');
    b += box(30, 272, 280, 36, 'Index (at the back)', '', 'index');
    b += box(360, 38, 250, 64, 'Appendix notes', '"See Note A-9…" points here', 'app');
    b += box(360, 110, 250, 64, 'SB-1 climatic data', 'Ss, Sr, wind for every town', 'sb1');
    b += box(360, 182, 250, 46, 'SB-7 guards', '', 'sb7');
    if (p.note) { const ws = p.note.split(' '), ln = ['']; ws.forEach(w => { if ((ln[ln.length - 1] + ' ' + w).length > 28) ln.push(w); else ln[ln.length - 1] = (ln[ln.length - 1] + ' ' + w).trim(); }); ln.forEach((t, i) => { b += H(360, 262 + i * 24, t, 'start'); }); }
    return svg(W, 320, b, 'code book map');
  };

  /* 23. Part 9 limits at a glance */
  D.part9 = (p) => {
    const W = 720; let b = ''; const hl = p.hl || '';
    const tag = (x, y, t, key) => { const w = tw(t, 15.5) + 16; return R(x, y - 17, w, 26, hl.split(',').includes(key) ? 'dg-hlfill2' : 'dg-labelbg', 6) + T(x + 7, y, t, 'dg-tb'); };
    const xl = 120, xr = 400, base = 290;
    b += L(40, base, 600, base, 'dg-ink');
    for (let i = 0; i < 3; i++) b += R(xl, base - 60 - i * 62, xr - xl, 8, 'dg-wood');
    b += L(xl, base - 184, xl, base, 'dg-ink') + L(xr, base - 184, xr, base, 'dg-ink') + `<path d="M${xl - 16},${base - 184} L${(xl + xr) / 2},${base - 230} L${xr + 16},${base - 184}" class="dg-roof"/>`;
    b += L((xl + xr) / 2, base - 184, (xl + xr) / 2, base, 'dg-thin') + R((xl + xr) / 2 - 5, base - 52, 10, 52, 'dg-steel');
    b += dimH(xl, xr, base + 22, '', {}) + T((xl + xr) / 2, base + 16, '32\' (9.8 m) wide, centre bearing', 'dg-ts', 'middle');
    b += tag(420, 70, 'max 3 storeys', 'storeys') + tag(420, 110, 'max 600 m² building area', 'area') + tag(420, 150, 'C, D, E, F2, F3 only', 'occ') + tag(420, 190, 'framing ≤ 24" (600 mm) o.c.', 'spacing') + tag(420, 230, 'spans ≤ 12.2 m', 'span') + tag(420, 270, 'not in Part 9 → Part 4 / Part 3', 'out');
    return svg(W, 330, b, 'Part 9 limits');
  };

  /* 24. wood as a bundle of straws: nails */
  D.straws = () => {
    const W = 640; let b = ''; const x = 40, y = 80, w = 300, h = 120;
    b += R(x, y, w, h, 'dg-wood');
    for (let i = 1; i < 8; i++) b += L(x, y + i * h / 8, x + w, y + i * h / 8, 'dg-hatch');
    b += `<ellipse cx="${x + w}" cy="${y + h / 2}" rx="18" ry="${h / 2}" class="dg-wood"/>`;
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) b += `<circle cx="${x + w - 8 + j * 8}" cy="${y + 16 + i * 22}" r="3" class="dg-maxhole"/>`;
    b += L(x + 120, y - 50, x + 120, y + 30, 'dg-ink', 'marker-end="#A#"') + H(x + 128, y - 40, 'into the side: holds ✓', 'start');
    b += L(x + w + 110, y + h / 2, x + w + 30, y + h / 2, 'dg-dimr', 'marker-end="#R#"') + H(x + w + 40, y + h / 2 + 34, 'into the end grain:', 'start') + H(x + w + 40, y + h / 2 + 56, 'no withdrawal strength ✗', 'start');
    b += T(x, y + h + 30, 'grain = the straws run along the board', 'dg-ts');
    return svg(W, 270, b, 'end grain');
  };

  /* 25. flat-sawn vs quarter-sawn */
  D.sawing = () => {
    const W = 640; let b = '';
    const log = (cx, cy) => { let s = ''; for (let r = 90; r > 8; r -= 14) s += `<circle cx="${cx}" cy="${cy}" r="${r}" class="${r === 90 ? 'dg-wood' : 'dg-ring'}"/>`; return s; };
    b += log(160, 150) + log(470, 150);
    for (let i = -3; i <= 3; i++) b += L(80, 150 + i * 24, 240, 150 + i * 24, 'dg-cut');
    for (let a = 0; a < 8; a++) { const t = a * Math.PI / 4; b += L(470, 150, 470 + 90 * Math.cos(t), 150 + 90 * Math.sin(t), 'dg-cut'); }
    b += T(160, 270, 'Flat (plain) sawn', 'dg-tb', 'middle') + T(160, 290, 'fast, cheap, little waste', 'dg-ts', 'middle') + T(160, 308, 'cups and shrinks more', 'dg-ts', 'middle');
    b += T(470, 270, 'Quarter sawn', 'dg-tb', 'middle') + T(470, 290, 'more waste, costs more', 'dg-ts', 'middle') + T(470, 308, 'stable: good hardwood flooring', 'dg-ts', 'middle');
    return svg(W, 320, b, 'sawing');
  };

  /* 26. where a building shrinks */
  D.shrink = (p) => {
    const W = 640; let b = ''; const x0 = 230, w = 150; let y = 390;
    const band = (h, cls) => { y -= h; return R(x0, y, w, h, cls); };
    const brace = (y1, y2, t) => L(x0 + w + 10, y1, x0 + w + 18, y1, 'dg-ink') + L(x0 + w + 18, y1, x0 + w + 18, y2, 'dg-ink') + L(x0 + w + 10, y2, x0 + w + 18, y2, 'dg-ink') + H(x0 + w + 28, (y1 + y2) / 2 + 6, t, 'start');
    b += R(x0 - 30, 390, w + 60, 20, 'dg-conc');
    let top = y; b += band(10, 'dg-pinkfill2') + band(34, 'dg-pinkfill2') + band(8, 'dg-pinkfill2'); b += brace(y, top, 'sill + joist + plate');
    y -= 100; b += studs(x0 + 4, y, w - 8, 100, 4) + T(x0 - 14, y + 56, 'studs barely shrink', 'dg-ts', 'end');
    top = y; b += band(14, 'dg-pinkfill2') + band(34, 'dg-pinkfill2') + band(8, 'dg-pinkfill2'); b += brace(y, top, 'plates + joist + plate');
    y -= 100; b += studs(x0 + 4, y, w - 8, 100, 4) + band(14, 'dg-pinkfill2');
    b += H(30, 30, 'pink = wood across the grain = this is what shrinks', 'start');
    b += T(30, 56, 'class example: about 1⅜" over 3 storeys', 'dg-ts');
    return svg(W, 420, b, 'shrinkage');
  };

  /* 27. what rot needs */
  D.rot = () => {
    const W = 640; let b = '';
    const items = [['food', 'the wood itself'], ['water', 'moisture over 19%'], ['oxygen', 'air'], ['warmth', 'warm temperatures']];
    items.forEach(([t, s], i) => { const x = 30 + i * 152; b += R(x, 40, 140, 110, 'dg-planfill', 10) + T(x + 70, 86, t, 'dg-tb', 'middle') + T(x + 70, 110, s, 'dg-ts', 'middle'); });
    b += H(30, 190, 'take away any one and fungi can\'t rot the wood', 'start');
    b += T(30, 222, 'Treated lumber: the "food" is poisoned. Underwater: no free oxygen.', 'dg-ts');
    return svg(W, 240, b, 'what rot needs');
  };

  /* 28. board feet */
  D.boardfoot = (p) => {
    const W = 640; let b = '';
    b += `<path d="M60,140 L520,140 L560,110 L100,110 z" class="dg-wood"/><path d="M60,140 L60,166 L520,166 L520,140 z" class="dg-wood"/><path d="M520,140 L560,110 L560,136 L520,166 z" class="dg-wood"/>`;
    b += dimH(60, 520, 196, p.lenTxt || '16\' = 192"', {}) + T(560, 96, p.secTxt || '2" × 10" (nominal)', 'dg-ts', 'end');
    b += V(290, 240, p.calcTxt || '2 × 10 × 192 ÷ 144 = 26.67 board feet', 'middle');
    b += H(60, 80, '1 board foot = 144 in³ of nominal lumber', 'start');
    return svg(W, 270, b, 'board feet');
  };

  /* 29. hardwood vs softwood */
  D.trees = () => {
    const W = 600; let b = '';
    b += `<circle cx="150" cy="110" r="70" class="dg-leaf"/>` + R(140, 170, 20, 70, 'dg-wood') + T(150, 270, 'Hardwood = deciduous (leaves)', 'dg-tb', 'middle') + T(150, 290, 'oak, maple, birch: trim, floors', 'dg-ts', 'middle');
    b += `<path d="M440,30 L500,120 L470,120 L520,190 L360,190 L410,120 L380,120 z" class="dg-conifer"/>` + R(430, 190, 20, 50, 'dg-wood') + T(440, 270, 'Softwood = coniferous (needles)', 'dg-tb', 'middle') + T(440, 290, 'spruce, pine, fir: framing', 'dg-ts', 'middle');
    return svg(W, 300, b, 'hardwood and softwood');
  };

  /* 30. end bearing: a member sitting on its support */
  D.bearing = (p) => {
    const W = 600; let b = ''; const y = 120, sx = 360, sw = 140;
    const what = p.what || 'joist', sup = p.support || 'wall';
    if (sup === 'pocket') { b += R(sx, y + 26, sw, 150, 'dg-conc') + R(sx - 20, y - 50, 20, 76, 'dg-conc') + `<rect x="${sx}" y="${y - 50}" width="${sw}" height="50" class="dg-conc"/>`; }
    else if (sup === 'masonry') b += R(sx, y + 26, sw, 150, 'dg-brickfill');
    else { b += R(sx, y + 26, sw, 14, 'dg-wood') + R(sx, y + 40, sw, 14, 'dg-wood') + studs(sx + 8, y + 54, sw - 16, 122, 3); }
    const bl = p.len || 90;
    b += (what === 'steel' ? R(60, y, sx + bl - 60, 26, 'dg-steel') : R(60, y, sx + bl - 60, 26, 'dg-wood'));
    b += T(180, y + 18, p.memberTxt || what, 'dg-tb', 'middle');
    b += R(sx, y, bl, 26, 'dg-hlfill', 0, 'opacity=".7"');
    b += dimH(sx, sx + bl, y - 18, '', {}) + V(sx + bl / 2, y - 30, p.bearTxt || '', 'middle');
    b += T(sx + sw / 2, y + 196, p.supTxt || (sup === 'pocket' ? 'beam pocket in the foundation wall' : sup === 'masonry' ? 'masonry' : 'wall'), 'dg-ts', 'middle');
    if (p.note) b += H(60, 60, p.note, 'start');
    return svg(W, y + 210, b, 'end bearing');
  };

  /* 31. sill plate and anchor bolts on the foundation wall */
  D.sill = (p) => {
    const W = 640; let b = ''; const y = 150, x0 = 40, x1 = 600;
    b += R(x0, y + 14, x1 - x0, 110, 'dg-conc') + R(x0, y, x1 - x0, 14, 'dg-hlfill2');
    [110, 330, 550].forEach(x => { b += R(x - 4, y - 16, 8, 80, 'dg-steel') + R(x - 12, y - 6, 24, 6, 'dg-steel'); });
    b += dimH(110, 330, y - 34, '', {}) + V(220, y - 46, p.spaceTxt || '2.4 m max', 'middle');
    b += L(550, y - 18, 540, y - 70, 'dg-lead') + T(536, y - 76, p.boltTxt || '12.7 mm (½") bolt', 'dg-ts', 'end');
    b += L(450, y + 7, 470, y + 60, 'dg-lead') + T(474, y + 72, p.sillTxt || 'sill plate: 38 × 89 min', 'dg-tb');
    b += T(80, y + 80, 'foundation wall', 'dg-ts');
    if (p.note) b += H(x0, 40, p.note, 'start');
    return svg(W, y + 140, b, 'sill plate and anchor bolts');
  };

  /* 32. riser heights that change */
  D.risers = (p) => {
    const W = 640; let b = ''; const vals = p.vals, sc = Math.min(p.sc || 14, 230 / vals.reduce((a, v) => a + v, 0)), run = 70, x0 = 90, yb = 300;
    let x = x0, y = yb, d = `M${x},${y}`;
    vals.forEach((v, i) => { const h = v * sc; d += ` V${y - h}`; const yy = y - h; b += T(x - 6, (y + yy) / 2 + 5, p.txt ? p.txt[i] : v + '"', i === p.hi || (p.hl || []).includes(i) ? 'dg-tsr' : 'dg-ts', 'end'); y = yy; if (i < vals.length - 1) { d += ` H${x + run}`; x += run; } });
    b += `<path d="${d} H${x + 60}" class="dg-stair"/>` + L(20, yb, W - 20, yb, 'dg-ink');
    if (p.note) b += H(W - 20, yb - 44, p.note, 'end');
    if (p.note2) b += T(W - 20, yb - 20, p.note2, 'dg-ts', 'end');
    return svg(W, yb + 20, b, 'riser heights');
  };

  /* 33. tread out of level */
  D.tread = (p) => {
    const W = 640; let b = ''; const x0 = 80, x1 = 520, y = 150, off = 26;
    b += L(x0, y, x1, y, 'dg-thin', 'stroke-dasharray="6 5"') + `<path d="M${x0},${y} L${x1},${y - off} L${x1},${y - off + 20} L${x0},${y + 20} z" class="dg-wood"/>`;
    b += dimH(x0, x1, y + 50, p.lenTxt || '40"', {}) + dimV(x1 + 30, y - off, y, '', {}) + V(x1 + 40, y - off / 2 + 5, p.offTxt || '3/4"', 'start');
    b += T(x0, y - 14, 'level line', 'dg-ts');
    if (p.note) b += H(x0, 50, p.note, 'start');
    return svg(W, 230, b, 'tread out of level');
  };

  /* 34. ramp slope */
  D.ramp = (p) => {
    const W = 600; let b = ''; const x0 = 70, x1 = 500, yb = 220, h = 43;
    b += `<path d="M${x0},${yb} L${x1},${yb} L${x1},${yb - h} z" class="dg-hlfill"/>` + L(x0, yb, x1, yb - h, 'dg-ink');
    b += dimH(x0, x1, yb + 26, p.runTxt || '10 (run)', {}) + dimV(x1 + 24, yb - h, yb, p.riseTxt || '1 (rise)', { side: 'r' });
    b += H(x0, 80, p.note || 'house ramp: no steeper than 1 in 10', 'start');
    return svg(W, 270, b, 'ramp slope');
  };

  /* 35. roof air space above insulation */
  D.airspace = (p) => {
    const W = 640; let b = ''; const x0 = 40, x1 = 620, y0 = 250, sl = 0.3, D = 92;
    const yT = x => y0 - (x - x0) * sl;
    const gap = x => x < x0 + 130 ? 16 : x > x0 + 200 ? 40 : 16 + (x - x0 - 130) / 70 * 24;
    b += R(x0 + 30, yT(x0 + 30) + D - 20, 80, 420 - (yT(x0 + 30) + D - 20), 'dg-wood') + T(x0 + 70, 410, 'wall', 'dg-ts', 'middle');
    b += `<path d="M${x0},${yT(x0)} L${x1},${yT(x1)} L${x1},${yT(x1) + D} L${x0},${yT(x0) + D} z" class="dg-planfill"/>`;
    let ins = `M${x0},${yT(x0) + D}`; for (let x = x0; x <= x1; x += 10) ins += ` L${x},${yT(x) + gap(x)}`; ins += ` L${x1},${yT(x1) + D} z`;
    b += `<path d="${ins}" class="dg-pinkfill"/>`;
    b += `<path d="M${x0 - 10},${yT(x0 - 10)} L${x1},${yT(x1)} L${x1},${yT(x1) - 12} L${x0 - 10},${yT(x0 - 10) - 12} z" class="dg-wood"/>`;
    b += T(x0 + 330, yT(x0 + 330) + 74, 'insulation', 'dg-tb', 'middle') + T(x1 - 4, yT(x1) - 18, 'roof sheathing', 'dg-ts', 'end');
    const ex = x0 + 70; b += L(ex, yT(ex), ex, yT(ex) + gap(ex), 'dg-dimr') + L(ex, yT(ex) + 8, ex + 30, yT(ex) + 128, 'dg-lead') + V(ex + 30, yT(ex) + 146, p.eaveTxt || 'at the eaves: 25 mm (1")', 'start');
    const mx = x0 + 400; b += L(mx, yT(mx), mx, yT(mx) + gap(mx), 'dg-dimr') + L(mx, yT(mx) + 20, mx + 20, yT(mx) + 130, 'dg-lead') + V(mx + 20, yT(mx) + 148, p.gapTxt || 'in the joist space: 63 mm (2½")', 'middle');
    b += H(x0, 36, p.note || 'air space above the insulation = venting', 'start');
    return svg(W, 430, b, 'air space above insulation');
  };

  /* 36. grade stamp */
  D.stamp = (p) => {
    const W = 640; let b = ''; const hl = (p.hl || '').split(',');
    const cell = (x, y, w, h, t, key, sub) => R(x, y, w, h, hl.includes(key) ? 'dg-hlfill2' : 'dg-labelbg', 6) + T(x + w / 2, y + h / 2 + (sub ? -2 : 6), t, 'dg-tb', 'middle') + (sub ? T(x + w / 2, y + h / 2 + 18, sub, 'dg-ts', 'middle') : '');
    b += R(40, 40, 560, 170, 'dg-wood', 10);
    b += cell(60, 60, 150, 60, p.mill || 'mill 123', 'mill', 'who made it') + cell(225, 60, 170, 60, p.species || 'S-P-F', 'species', 'species group') + cell(410, 60, 170, 60, p.grade || 'No. 2', 'grade', 'grade');
    b += cell(60, 132, 250, 60, p.dry || 'S-DRY', 'dry', 'surfaced dry: ≤ 19% MC') + cell(325, 132, 255, 60, p.msr || 'agency logo', 'msr', p.msrSub || 'grading agency');
    if (p.note) b += H(40, 250, p.note, 'start');
    return svg(W, 270, b, 'grade stamp');
  };

  /* 37. nominal vs actual sizes */
  D.sizes = () => {
    const W = 640; let b = ''; const rows = [['2x4', 3.5], ['2x6', 5.5], ['2x8', 7.25], ['2x10', 9.25], ['2x12', 11.25]];
    const sc = 22, yb = 270;
    rows.forEach(([n, d], i) => { const x = 50 + i * 115, h = d * sc; b += R(x, yb - h, 34, h, 'dg-wood') + T(x + 17, yb + 22, n, 'dg-tb', 'middle') + V(x + 44, yb - h + 18, ({ 3.5: '3½"', 5.5: '5½"', 7.25: '7¼"', 9.25: '9¼"', 11.25: '11¼"' })[d], 'start'); });
    b += L(30, yb, W - 20, yb, 'dg-ink') + H(30, 20, 'every one is 1½" thick', 'start');
    return svg(W, yb + 36, b, 'actual lumber sizes');
  };

  /* 38. headroom over stairs */
  D.headroom = (p) => {
    const W = 640; let b = ''; const x0 = 60, yb = 300, rise = 22, run = 34, n = 9;
    let d = `M${x0},${yb}`; for (let i = 0; i < n; i++) { d += ` V${yb - (i + 1) * rise}`; d += ` H${x0 + (i + 1) * run}`; }
    b += `<path d="${d}" class="dg-stair"/>` + L(20, yb, W - 20, yb, 'dg-ink');
    b += `<line x1="${x0}" y1="${yb - rise}" x2="${x0 + n * run}" y2="${yb - (n + 1) * rise}" class="dg-nose"/>`;
    const cy = 40; b += R(x0 + 120, cy, 420, 18, 'dg-wood');
    const mx = x0 + 4 * run + 10, ny = yb - rise - (mx - x0) * rise / run;
    b += dimV(mx, cy + 18, ny, '', {}) + V(mx + 10, (cy + 18 + ny) / 2 + 5, p.txt || '1 950 mm', 'start');
    b += T(x0 + n * run + 10, yb - (n + 1) * rise + 4, 'nosing line', 'dg-ts');
    if (p.note) b += H(W - 20, yb - 10, p.note, 'end');
    return svg(W, yb + 16, b, 'headroom');
  };

  /* 39. shallowest = least depth (built-up beam ends) */
  D.shallow = (p) => {
    const W = 600; let b = ''; const base = 230, sc = 15, t = 1.5 * sc;
    const beamEnd = (x, n, d, name, pick) => { let s = ''; for (let i = 0; i < n; i++) s += R(x + i * t, base - d * sc, t, d * sc, pick ? 'dg-hlfill2' : 'dg-wood'); return s + T(x + n * t / 2, base + 22, name, 'dg-tb', 'middle') + V(x + n * t + 8, base - d * sc + 16, d + '" deep', 'start'); };
    b += L(30, base, W - 30, base, 'dg-ink');
    b += beamEnd(90, 5, 7.25, '5-2x8', true) + beamEnd(360, 3, 9.25, '3-2x10', false);
    b += H(90, 40, p.note || 'shallowest = least depth, not fewest plies', 'start');
    return svg(W, 260, b, 'shallowest beam');
  };

  window.DIA = { render: (spec) => { try { return D[spec.type] ? `<div class="dgwrap">${D[spec.type](spec)}</div>` : ''; } catch (e) { console.error('diagram', spec.type, e); return ''; } }, types: Object.keys(D) };
})();
