/* ===== Section 4: Practice ===== */
const GROUPS = ['Floor joists', 'Beams', 'Walls', 'Lintels', 'Roof', 'Stairs', 'Loads', 'Code lookup'];
const Stats = {
  data: store.get('stats', {}),
  rec(group, ok, secs) { const g = this.data[group] || (this.data[group] = { a: 0, c: 0, t: 0, n: 0 }); g.a++; if (ok) g.c++; if (secs) { g.t += secs; g.n++; } store.set('stats', this.data); },
  reset() { this.data = {}; store.set('stats', {}); }
};
function fmtClock(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

/* one question row (practice / mock) */
function questionRow(q, idx, mode) {
  const el = h(`<div class="q" data-k="${q.key}">
    <div class="qn">${idx}</div>
    <div class="qp">
      <div class="qtxt">${q.prompt}</div>
      <div class="qmeta"><span class="tag ref">${esc(q.group)}</span>${q.knowledge ? '<span class="tag test">knowledge</span>' : ''}${mode === 'practice' ? '<span class="timer" title="Target: 2½ minutes per question">0:00</span>' : ''}</div>
      <div class="qa">
        <input class="field" id="in-${mode}-${q.key}-${idx}" aria-label="Answer for question ${idx}" placeholder="${esc(q.ph || (q.kind === 'yn' ? 'yes / no' : q.unit || ''))}" autocomplete="off" spellcheck="false">
        ${q.unit && q.kind === 'num' ? `<span class="muted small">${esc(q.unit)}</span>` : ''}
        ${q.refAsk ? `<input class="field ref" style="max-width:170px" id="ref-${mode}-${q.key}-${idx}" aria-label="Code reference" placeholder="Reference e.g. 9.23.6.1">` : ''}
        ${mode === 'practice' ? '<button class="btn sm pri" data-act="check" type="button">Check</button><button class="btn sm ghost" data-act="sol" type="button">Solution</button>' : ''}
        <span class="res" aria-live="polite"></span>
      </div>
    </div></div>`);
  if (mode !== 'practice') return el;
  let t0 = null, tick = null, done = false, firstTry = true;
  const timer = $('.timer', el), inp = $('input.field', el), res = $('.res', el);
  const stop = () => { clearInterval(tick); tick = null; };
  inp.addEventListener('focus', () => {
    if (t0 || done) return; t0 = Date.now();
    tick = setInterval(() => { const s = (Date.now() - t0) / 1000; timer.textContent = fmtClock(s); timer.classList.toggle('slow', s > 150); if (!document.body.contains(el)) stop(); }, 500);
  });
  const doCheck = () => {
    const r = ENG.checkAnswer(q, inp.value);
    if (r.empty) { res.textContent = r.msg; res.className = 'res muted'; return; }
    const secs = t0 ? (Date.now() - t0) / 1000 : null;
    if (firstTry) { Stats.rec(q.group, r.ok, secs); firstTry = false; }
    let msg = r.ok ? 'Correct' : (r.msg || 'Not quite');
    if (q.refAsk) { const rv = $('input.ref', el).value; if (rv) { const rr = ENG.checkRef(q, rv); msg += rr ? ' · reference ✓' : ' · reference: ' + q.ref; } }
    res.textContent = (r.ok ? '✓ ' : '✗ ') + msg; res.className = 'res ' + (r.ok ? 'ok' : 'bad');
    el.classList.toggle('right', r.ok); el.classList.toggle('wrong', !r.ok);
    if (r.ok) { done = true; stop(); }
  };
  $('[data-act=check]', el).onclick = doCheck;
  el.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') doCheck(); });
  $('[data-act=sol]', el).onclick = () => {
    const ex = $('.sol', el);
    if (ex) { ex.remove(); return; }
    if (firstTry) { Stats.rec(q.group, false, null); firstTry = false; }
    done = true; stop();
    el.appendChild(h(solHTML(q)));
  };
  return el;
}

function scenarioPanel(sc) {
  const given = ENG.givenList(sc).map(g => `<li>${esc(g)}</li>`).join('');
  return `<div class="sheet pad" style="display:grid;gap:12px">
    <div class="row"><div class="grow"><span class="eyebrow">Given</span><h3>${sc.type === 'twostorey' ? 'Two-storey house' : 'Bungalow'} · ${esc(sc.city.name)}</h3></div><span class="stamp">SHEET ${sc.id.toUpperCase()}</span></div>
    <ul class="given">${given}</ul>
    <div class="drawing" data-zoomable style="cursor:zoom-in" title="Click to enlarge">${drawSection(sc)}</div>
    <p class="tiny muted">Not to scale. Click the drawing to enlarge it. Clear spans and wall heights are as labelled.</p>
  </div>`;
}

INIT.practice = (root) => {
  root.innerHTML = `
  <div class="head"><h2><small>Section 4 · Individual practice</small>Practice like the test</h2>
  <p>Every building is new: random city, spans, wall heights and roof type, checked against the real span tables. Answers are written the way the quizzes want them (e.g. <span class="mono">2x10 @ 16" OC</span>, <span class="mono">4-2x10</span>, <span class="mono">80 x 228</span>, <span class="mono">W200 x 21</span>, <span class="mono">N/A</span>).</p></div>
  <div class="subtabs" role="tablist">
    <button class="chip" data-p="build" aria-pressed="true">Building section</button>
    <button class="chip" data-p="code" aria-pressed="false">Code lookups</button>
    <button class="chip" data-p="mock" aria-pressed="false">Mock test · 30 Q / 75 min</button>
    <button class="chip" data-p="weak" aria-pressed="false">My weak spots</button>
  </div>
  <div id="pr-body"></div>`;
  const body = $('#pr-body', root);
  const tabs = $$('.subtabs .chip', root);
  const open = (p, arg) => { tabs.forEach(t => t.setAttribute('aria-pressed', t.dataset.p === p)); stopMock(); ({ build: practiceBuild, code: practiceCode, mock: practiceMock, weak: practiceWeak })[p](body, arg); };
  tabs.forEach(t => t.onclick = () => open(t.dataset.p));
  window.PRACTICE = { open };
  open('build');
};

let buildOpts = { type: '', roof: '', group: 'All' };
function practiceBuild(body, preset) {
  if (preset) Object.assign(buildOpts, preset);
  const sc = ENG.genScenario({ type: buildOpts.type || undefined, roof: buildOpts.roof || undefined });
  const qs = ENG.buildQuestions(sc);
  body.innerHTML = `
    <div class="row" style="margin-bottom:12px">
      <button class="btn pri" id="pb-new" type="button">New building</button>
      <select class="field" id="pb-type" aria-label="Building type"><option value="">Any building</option><option value="bungalow">Bungalow</option><option value="twostorey">Two-storey</option></select>
      <select class="field" id="pb-roof" aria-label="Roof type"><option value="">Any roof</option><option value="rafters">Rafters + ceiling joists</option><option value="cathedral">Roof joists + ridge beam</option></select>
      <span class="grow"></span>
      <span class="small muted" id="pb-score"></span>
    </div>
    <div class="row" style="margin-bottom:14px" id="pb-groups">${['All', ...GROUPS.slice(0, 7)].map(g => `<button class="chip" type="button" data-g="${g}" aria-pressed="${g === buildOpts.group}">${g}</button>`).join('')}</div>
    <div class="layout-2 l2a">
      <div class="stick">${scenarioPanel(sc)}</div>
      <div class="qlist" id="pb-list"></div>
    </div>`;
  $('#pb-type', body).value = buildOpts.type; $('#pb-roof', body).value = buildOpts.roof;
  $('#pb-new', body).onclick = () => practiceBuild(body);
  $('#pb-type', body).onchange = e => { buildOpts.type = e.target.value; practiceBuild(body); };
  $('#pb-roof', body).onchange = e => { buildOpts.roof = e.target.value; practiceBuild(body); };
  const list = $('#pb-list', body);
  const render = () => {
    list.innerHTML = '';
    const shown = qs.filter(q => buildOpts.group === 'All' || q.group === buildOpts.group);
    shown.forEach((q) => list.appendChild(questionRow(q, q.n, 'practice')));
    if (!shown.length) list.innerHTML = `<div class="sheet pad muted">No ${esc(buildOpts.group)} questions on this building. Try “New building”.</div>`;
  };
  $$('#pb-groups .chip', body).forEach(c => c.onclick = () => { buildOpts.group = c.dataset.g; $$('#pb-groups .chip', body).forEach(x => x.setAttribute('aria-pressed', x === c)); render(); });
  render();
  const upd = () => { const r = $$('.q.right', list).length, w = $$('.q.wrong', list).length; $('#pb-score', body).textContent = r + w ? `${r} right · ${w} to fix` : `${qs.length} questions on this sheet`; };
  list.addEventListener('click', () => setTimeout(upd, 0)); list.addEventListener('keydown', () => setTimeout(upd, 0)); upd();
}

/* ---- code lookup drill ---- */
let codeState = { filter: 'All', streak: 0, best: store.get('bestStreak', 0), deck: [] };
const CODE_FILTERS = { All: () => true, Framing: q => /9\.23|9\.4|Table 9\.23|A-1|9\.15|Footing/.test(q.ref) && !/9\.23\.12|9\.20/.test(q.ref), Stairs: q => /9\.8|Stair/.test(q.ref), Lintels: q => /9\.23\.12|Teacher|lintel/i.test(q.ref + q.prompt), 'SB-1 / loads': q => /SB-1|9\.4\.2/.test(q.ref), 'Walls & veneer': q => /9\.23\.10|9\.20|post-it/i.test(q.ref) };
function practiceCode(body) {
  body.innerHTML = `
    <div class="row" style="margin-bottom:12px">${Object.keys(CODE_FILTERS).map(f => `<button class="chip" type="button" data-f="${f}" aria-pressed="${f === codeState.filter}">${f}</button>`).join('')}
      <span class="grow"></span><span class="small"><b class="mono" id="cd-streak">${codeState.streak}</b> streak · best <b class="mono" id="cd-best">${codeState.best}</b></span></div>
    <div id="cd-card"></div>`;
  $$('[data-f]', body).forEach(c => c.onclick = () => { codeState.filter = c.dataset.f; codeState.deck = []; $$('[data-f]', body).forEach(x => x.setAttribute('aria-pressed', x === c)); next(); });
  const card = $('#cd-card', body);
  function draw() {
    if (!codeState.deck.length) {
      const bank = ENG.codeBank().filter(CODE_FILTERS[codeState.filter]);
      for (let i = bank.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bank[i], bank[j]] = [bank[j], bank[i]]; }
      codeState.deck = bank;
    }
    if ((codeState.filter === 'All' || codeState.filter === 'SB-1 / loads') && Math.random() < 0.18) return ENG.cityQuestions();
    return codeState.deck.pop();
  }
  function next() {
    const q = draw(); q.group = q.group || 'Code lookup';
    card.innerHTML = '';
    const wrap = h(`<div class="sheet pad" style="display:grid;gap:12px;max-width:820px"></div>`);
    const row = questionRow(q, '?', 'practice'); row.style.border = '0'; row.style.padding = '0';
    wrap.appendChild(row);
    const nb = h(`<div class="row"><button class="btn" type="button">Next question →</button><span class="tiny muted">Press <span class="kbd">Enter</span> to check</span></div>`);
    $('button', nb).onclick = next; wrap.appendChild(nb);
    card.appendChild(wrap);
    $('input.field', row).focus();
    const obs = new MutationObserver(() => {
      if (row.classList.contains('right') && !row.dataset.counted) { row.dataset.counted = 1; codeState.streak++; if (codeState.streak > codeState.best) { codeState.best = codeState.streak; store.set('bestStreak', codeState.best); } }
      else if (row.classList.contains('wrong') && !row.dataset.counted) { row.dataset.counted = 1; codeState.streak = 0; }
      else if ($('.sol', row) && !row.dataset.counted) { row.dataset.counted = 1; codeState.streak = 0; }
      $('#cd-streak', body).textContent = codeState.streak; $('#cd-best', body).textContent = codeState.best;
    });
    obs.observe(row, { attributes: true, childList: true, subtree: false });
  }
  next();
}

/* ---- mock test ---- */
let mockTimer = null;
function stopMock() { if (mockTimer) { clearInterval(mockTimer); mockTimer = null; } }
function pickMock(qs) {
  const drop = ['supL', 'beamClear', 'headroom', 'treads', 'splices', 'tread', 'joist2', 'wind', 'tallH', 'linUpClear', 'linUpTotal', 'orderA'];
  let out = qs.slice();
  for (const k of drop) { if (out.length <= 20) break; out = out.filter(q => q.key !== k); }
  return out.slice(0, 20);
}
function practiceMock(body) {
  body.innerHTML = `<div class="sheet pad" style="max-width:760px;display:grid;gap:12px">
    <h3>Mock Test 1 · Conventional framing</h3>
    <p>Same shape as the real test: about <b>30 questions in 75 minutes</b> – one building section (Part A) plus code lookups with references (Part B). No feedback until you hand it in. Have your code book open.</p>
    <div class="callout"><b>Pace:</b> 2½ minutes per question. If a lookup takes longer, skip it and come back.</div>
    <div class="row"><button class="btn pri" id="mk-start" type="button">Start the clock</button><label class="row small"><input type="checkbox" id="mk-two" checked> Two-storey building</label></div>
  </div>`;
  $('#mk-start', body).onclick = () => runMock(body, $('#mk-two', body).checked);
}
function runMock(body, two) {
  const sc = ENG.genScenario({ type: two ? 'twostorey' : 'bungalow' });
  const A = pickMock(ENG.buildQuestions(sc));
  const bank = ENG.codeBank(); const B = [];
  const seen = new Set();
  while (B.length < 10) { const q = Math.random() < 0.15 ? ENG.cityQuestions() : bank[Math.floor(Math.random() * bank.length)]; const base = q.key.replace(/-[\d.]+.*$/, ''); if (seen.has(base)) continue; seen.add(base); q.group = q.group || 'Code lookup'; B.push(q); }
  const all = [...A, ...B];
  let left = 75 * 60; const tEnd = Date.now() + left * 1000;
  body.innerHTML = `<div class="mockbar"><span class="clock" id="mk-clock">75:00</span><span class="small muted"><b id="mk-done">0</b> / ${all.length} answered</span><span class="grow"></span><button class="btn red" id="mk-submit" type="button">Hand it in</button></div>
    <div class="layout-2 l2a"><div class="stick">${scenarioPanel(sc)}</div>
    <div><h3 style="margin-bottom:8px">Part A · Building section</h3><div class="qlist" id="mk-a"></div><h3 style="margin:18px 0 8px">Part B · Code lookups</h3><div class="qlist" id="mk-b"></div></div></div>`;
  A.forEach((q, i) => $('#mk-a', body).appendChild(questionRow(q, i + 1, 'mock')));
  B.forEach((q, i) => $('#mk-b', body).appendChild(questionRow(q, A.length + i + 1, 'mock')));
  const cnt = () => { $('#mk-done', body).textContent = $$('.qa input.field:not(.ref)', body).filter(i => i.value.trim()).length; };
  body.addEventListener('input', cnt);
  stopMock();
  mockTimer = setInterval(() => { left = (tEnd - Date.now()) / 1000; const c = $('#mk-clock', body); if (!c) return stopMock(); c.textContent = fmtClock(left); c.classList.toggle('low', left < 600); if (left <= 0) { toast("Time's up – marking now"); grade(); } }, 500);
  const grade = () => {
    stopMock(); let score = 0;
    const rows = $$('.q', body);
    rows.forEach((el, i) => {
      const q = all[i]; const inp = $('input.field:not(.ref)', el); inp.disabled = true;
      const r = ENG.checkAnswer(q, inp.value); if (r.ok) score++;
      Stats.rec(q.group, !!r.ok, null);
      el.classList.add(r.ok ? 'right' : 'wrong');
      let refTxt = ''; if (q.refAsk) { const rv = $('input.ref', el).value; refTxt = rv ? (ENG.checkRef(q, rv) ? ' · reference ✓' : ' · reference should be ' + q.ref) : ' · reference: ' + q.ref; }
      $('.res', el).innerHTML = (r.ok ? '<span class="ok">✓ Correct</span>' : `<span class="bad">✗ ${inp.value ? 'Wrong' : 'Blank'}</span>`) + `<span class="muted small">${esc(refTxt)}</span> <button class="btn sm ghost" type="button" data-act="sol">Solution</button>`;
      $('[data-act=sol]', el).onclick = () => { const ex = $('.sol', el); if (ex) ex.remove(); else el.appendChild(h(solHTML(q))); };
    });
    const pct = Math.round(score / all.length * 100);
    const used = 75 * 60 - Math.max(0, left);
    $('.mockbar', body).innerHTML = `<span class="clock">${score} / ${all.length}</span><span class="small"><b>${pct}%</b> · time used ${fmtClock(used)}</span><span class="grow"></span><button class="btn pri" type="button" id="mk-again">New mock test</button>`;
    $('#mk-again', body).onclick = () => practiceMock(body);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  $('#mk-submit', body).onclick = () => {
    const b = $('#mk-submit', body);
    if (b.dataset.confirm) return grade();
    b.dataset.confirm = 1; b.textContent = 'Tap again to hand in'; setTimeout(() => { if (b.isConnected) { b.textContent = 'Hand it in'; delete b.dataset.confirm; } }, 3000);
  };
}

/* ---- weak spots ---- */
function practiceWeak(body) {
  const d = Stats.data;
  const rows = GROUPS.map(g => { const s = d[g] || { a: 0, c: 0, t: 0, n: 0 }; return { g, ...s, pct: s.a ? s.c / s.a : null, avg: s.n ? s.t / s.n : null }; });
  const tried = rows.filter(r => r.a);
  tried.sort((a, b) => a.pct - b.pct);
  body.innerHTML = `<div class="sheet pad" style="max-width:820px;display:grid;gap:14px">
    <div class="row"><h3 class="grow">Where you lose marks</h3><button class="btn sm ghost" id="wk-reset" type="button">Reset my stats</button></div>
    <p class="small muted">First attempts only. Saved in this browser. Target pace is 2:30 per question.</p>
    ${tried.length ? '' : '<p class="muted">Nothing yet – answer a few questions in “Building section” or “Code lookups” and come back.</p>'}
    <div style="display:grid;gap:10px">${rows.map(r => `<div style="display:grid;grid-template-columns:120px 1fr 120px auto;gap:10px;align-items:center">
      <b>${r.g}</b><div class="bar" aria-hidden="true"><i style="width:${r.pct == null ? 0 : Math.round(r.pct * 100)}%;background:${r.pct == null ? 'var(--rule)' : r.pct < .6 ? 'var(--red)' : r.pct < .8 ? 'var(--amber)' : 'var(--ok)'}"></i></div>
      <span class="small mono">${r.a ? Math.round(r.pct * 100) + '% of ' + r.a : '—'}${r.avg ? ' · ' + fmtClock(r.avg) : ''}</span>
      <button class="btn sm ghost" type="button" data-g="${r.g}">Drill</button></div>`).join('')}</div>
    ${tried.length ? `<div class="callout blue">Weakest: <b>${tried[0].g}</b>. Open the matching how-to guide first, then drill it.</div>` : ''}
  </div>`;
  $('#wk-reset', body).onclick = () => { Stats.reset(); practiceWeak(body); };
  $$('[data-g]', body).forEach(b => b.onclick = () => {
    const g = b.dataset.g;
    if (g === 'Code lookup') { PRACTICE.open('code'); return; }
    buildOpts.group = g; PRACTICE.open('build');
  });
}

