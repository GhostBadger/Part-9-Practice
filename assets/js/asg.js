/* ===== Study tab: picture home screen + one-step-at-a-time question player ===== */
INIT.asg = (root) => {
  const E = window.ENG;
  const sets = ASG.sets.slice().sort((a, b) => (a.order == null ? 9 : a.order) - (b.order == null ? 9 : b.order));
  const prog = store.get('asg:prog', {});
  const saveProg = () => store.set('asg:prog', prog);
  const keyOf = (set, q) => set.id + '-' + q.n;
  const tries = {}, stepAt = {};
  let listMode = store.get('asg:list', false);
  let drillQ = null;
  const drill = store.get('asg:drill', { done: 0, right: 0, streak: 0, best: 0 });
  const planDone = store.get('asg:plan', {});

  const flat = {};
  sets.forEach(set => { flat[set.id] = []; set.groups.forEach((g, gi) => { if (g.gen) flat[set.id].push({ set, g, gi, gen: g.gen }); else g.qs.forEach(q => flat[set.id].push({ set, g, gi, q })); }); });
  let cur = store.get('asg:cur', null); if (cur && !flat[cur.set]) cur = null;
  let view = store.get('asg:view', 'home'); if (view === 'player' && !cur) view = 'home';

  const ICON = {
    back: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4 6.5 10l6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4.5h6.5A2.5 2.5 0 0 1 13 7v13a2 2 0 0 0-2-2H4z M20 4.5h-6.5A2.5 2.5 0 0 0 11 7v13a2 2 0 0 1 2-2h7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    calc: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="8" y="6" width="8" height="3.5" rx=".8" fill="currentColor"/><g fill="currentColor"><circle cx="9" cy="13" r="1.1"/><circle cx="12" cy="13" r="1.1"/><circle cx="15" cy="13" r="1.1"/><circle cx="9" cy="17" r="1.1"/><circle cx="12" cy="17" r="1.1"/><circle cx="15" cy="17" r="1.1"/></g></svg>',
    table: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 4.5v15M15 4.5v15" stroke="currentColor" stroke-width="1.4"/></svg>',
    pic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m6 16 4-4.5 3 3 2-2 3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="9" cy="9" r="1.4" fill="currentColor"/></svg>',
    pencil: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.2-4.6L16 4.6a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    bulb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 17h6M9.5 20h5M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    tabs: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h11l3 3v15H5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M19 8h2.5v3H19M19 13h2.5v3H19" fill="currentColor"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="m8.5 14.5 2 2 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    list: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="4.5" cy="6" r="1.4" fill="currentColor"/><circle cx="4.5" cy="12" r="1.4" fill="currentColor"/><circle cx="4.5" cy="18" r="1.4" fill="currentColor"/></svg>'
  };
  /* little drawings for each topic card */
  const ART = {
    tw: '<svg viewBox="0 0 120 80"><path d="M12 38 60 10l48 28" fill="none" stroke="#1D2A3A" stroke-width="2.4" stroke-linejoin="round"/><rect x="20" y="36" width="5" height="38" fill="#EFD8AC" stroke="#B4884B"/><rect x="95" y="36" width="7" height="38" fill="#FFA8DA" stroke="#C9659E"/><rect x="25" y="54" width="35" height="4" fill="#EFD8AC" stroke="#B4884B"/><path d="M60 36v38M8 74h104" stroke="#1D2A3A" stroke-width="1.6"/></svg>',
    rv: '<svg viewBox="0 0 120 80"><rect x="14" y="8" width="92" height="66" rx="3" fill="#fff" stroke="#1D2A3A" stroke-width="2"/><path d="M28 44 60 22l32 22M34 42v24h52V42" fill="none" stroke="#1D2A3A" stroke-width="1.8" stroke-linejoin="round"/><path d="M34 54h52" stroke="#B4884B" stroke-width="2"/><text x="66" y="40" font-family="Kalam,cursive" font-size="11" fill="#D6453D">16\'-3"</text></svg>',
    a1: '<svg viewBox="0 0 120 80"><rect x="10" y="50" width="100" height="8" fill="#EFD8AC" stroke="#B4884B"/><g fill="#EFD8AC" stroke="#B4884B">' + [0, 1, 2, 3, 4, 5].map(i => `<rect x="${16 + i * 16}" y="20" width="6" height="30"/>`).join('') + '</g><rect x="54" y="58" width="12" height="16" fill="#9DAAB7" stroke="#5E6B78"/></svg>',
    a2: '<svg viewBox="0 0 120 80"><path d="M16 72V62h14V52h14V42h14V32h14V22h14V12h18" fill="none" stroke="#1D2A3A" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 72h90" stroke="#1D2A3A" stroke-width="1.6"/><path d="M16 66 98 10" stroke="#D6453D" stroke-width="1.4" stroke-dasharray="4 3"/></svg>',
    a3: '<svg viewBox="0 0 120 80"><path d="M10 50 60 14l50 36" fill="none" stroke="#1D2A3A" stroke-width="2.4" stroke-linejoin="round"/><path d="M24 40V72M96 40V72M18 72h84" stroke="#1D2A3A" stroke-width="1.8"/><path d="M40 52h40v20H40z" fill="#E5F1FB" stroke="#7FA7CC"/><path d="M36 48h48" stroke="#B4884B" stroke-width="5"/></svg>',
    qz: '<svg viewBox="0 0 120 80"><rect x="26" y="8" width="68" height="66" rx="4" fill="#fff" stroke="#1D2A3A" stroke-width="2"/>' + [0, 1, 2].map(i => `<rect x="36" y="${20 + i * 17}" width="9" height="9" rx="2" fill="none" stroke="#1D2A3A" stroke-width="1.6"/><path d="M52 ${25 + i * 17}h32" stroke="#77838F" stroke-width="2.4" stroke-linecap="round"/>`).join('') + '<path d="m37 24 3 3 5-6M37 41l3 3 5-6" fill="none" stroke="#2E8B57" stroke-width="2.2" stroke-linecap="round"/></svg>',
    kn: '<svg viewBox="0 0 120 80"><g transform="translate(22 6)"><path d="M10 10h22a6 6 0 0 1 6 6v52a5 5 0 0 0-5-5H10zM66 10H44a6 6 0 0 0-6 6v52a5 5 0 0 1 5-5h23z" fill="#fff" stroke="#1D2A3A" stroke-width="2" stroke-linejoin="round"/><path d="M16 24h14M16 32h14M44 24h16M44 32h16" stroke="#77838F" stroke-width="2" stroke-linecap="round"/></g></svg>'
  };
  const BLURB = {
    tw: 'It was on the real test. The teacher\'s example in 9 small steps, then a drill.',
    rv: 'The three review drawings. The closest thing to the test.',
    a1: 'Code lookups, floor joists and floor beams.',
    a2: 'Stairs, wall heights, beams and a stairwell opening.',
    a3: 'Lintels, tall walls, roofs and snow loads.',
    qz: 'Floor beams, floors and walls, and stairs. Both versions.',
    kn: 'Questions from the two lecture videos. No code book needed.'
  };

  function setStats(set) { const list = flat[set.id].filter(x => x.q); const got = list.filter(x => prog[keyOf(set, x.q)] === 'got').length; return { got, total: list.length }; }
  function daysLeft() { const t = new Date(ASG.testDate + 'T00:00:00'); const n = new Date(); return Math.round((t - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 86400000); }
  const tabVar = id => `var(--tab-${id})`;

  /* ================= home ================= */
  function renderHome() {
    const dl = daysLeft();
    const head = dl > 1 ? `Test 1 is in ${dl} days.` : dl === 1 ? 'Test 1 is tomorrow.' : dl === 0 ? 'Test 1 is today. You\'ve got this.' : 'Keep practising.';
    const resume = cur && flat[cur.set] ? flat[cur.set][cur.i] : null;
    root.innerHTML = `<div class="home">
      <section class="hero">
        <div class="hero-txt">
          <h2>${esc(head)}</h2>
          <p>Start with the tall wall. It was on the real test. Every question here is shown one small step at a time, with pictures.</p>
          <div class="row"><button class="btn pri big" type="button" data-open="tw">Start the tall wall</button>
          ${resume ? `<button class="btn big" type="button" data-resume="1">Continue ${esc(resume.set.code)} ${resume.q ? 'question ' + esc(String(resume.q.label || resume.q.n)) : 'drill'}</button>` : ''}</div>
        </div>
        <div class="hero-art">${heroArt()}</div>
      </section>
      <h3 class="home-h">Pick a topic</h3>
      <div class="setgrid">${sets.map(set => { const st = setStats(set); const pct = st.total ? Math.round(st.got / st.total * 100) : 0; return `
        <button class="setcard" type="button" data-open="${set.id}" style="--tab:${tabVar(set.id)}">
          <span class="flag">${esc(set.code)}</span>
          <span class="art">${ART[set.id] || ''}</span>
          <span class="nm">${esc(set.title)}</span>
          <span class="bl">${esc(BLURB[set.id] || set.sub)}</span>
          <span class="meter"><i style="width:${pct}%"></i></span>
          <span class="cnt">${st.got ? `${st.got} of ${st.total} done` : `${st.total} questions`}</span>
        </button>`; }).join('')}</div>
      <h3 class="home-h">Before the test</h3>
      <div class="prep">
        <button type="button" data-pb="tabs">${ICON.tabs}<span><b>Tab your code book</b><small>31 pages worth a sticky tab</small></span></button>
        <button type="button" data-pb="plan">${ICON.cal}<span><b>3-day plan</b><small>${Object.values(planDone).filter(Boolean).length} of ${ASG.plan.reduce((n, d) => n + d.items.length, 0)} done</small></span></button>
        <button type="button" data-pb="tw">${ICON.list}<span><b>Tall wall checklist</b><small>The 8 steps on one page</small></span></button>
      </div>
    </div>`;
    $$('[data-open]', root).forEach(b => b.onclick = () => openSet(b.dataset.open));
    const r = $('[data-resume]', root); if (r) r.onclick = () => { view = 'player'; store.set('asg:view', view); render(); };
    $$('[data-pb]', root).forEach(b => b.onclick = () => openPB(b.dataset.pb));
  }
  function heroArt() {
    return `<svg viewBox="0 0 360 230" class="heroart" role="img" aria-label="A house section with the tall wall highlighted">
      <defs><marker id="ha" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 10 5 0 9z" fill="#D6453D"/></marker></defs>
      <path d="M30 96 180 20l150 76" fill="none" stroke="#1D2A3A" stroke-width="3" stroke-linejoin="round"/>
      <path d="M48 90h264" stroke="#1D2A3A" stroke-width="2"/>${[1, 2, 3, 4, 5].map(i => { const x = 48 + 264 * i / 6; const y = 90 - (x < 180 ? (x - 48) : (312 - x)) / 132 * 58; return `<path d="M${x} 90V${y}" stroke="#77838F" stroke-width="1.3"/>`; }).join('')}
      <rect x="44" y="90" width="9" height="116" fill="#EFD8AC" stroke="#B4884B"/>
      <rect x="53" y="146" width="127" height="8" fill="#EFD8AC" stroke="#B4884B"/>
      <path d="M180 90v116" stroke="#77838F" stroke-width="1.4"/>
      <rect x="300" y="90" width="13" height="116" fill="#FFA8DA" stroke="#C9659E" stroke-width="1.5"/>
      <path d="M20 206h320" stroke="#1D2A3A" stroke-width="2.5"/>
      <path d="M254 140c14-6 28-6 40-2" fill="none" stroke="#D6453D" stroke-width="2" marker-end="url(#ha)"/>
      <rect x="196" y="128" width="62" height="20" rx="3" fill="#FFE45C" transform="rotate(-4 227 138)"/>
      <text x="227" y="143" text-anchor="middle" font-family="Kalam,cursive" font-size="17" font-weight="700" fill="#D6453D" transform="rotate(-4 227 143)">tall wall</text>
    </svg>`;
  }
  function openSet(id) {
    const list = flat[id]; let i = 0;
    if (cur && cur.set === id) i = cur.i; else { const set = sets.find(s => s.id === id); const first = list.findIndex(x => x.q && prog[keyOf(set, x.q)] !== 'got'); i = first < 0 ? 0 : first; }
    cur = { set: id, i }; view = 'player'; store.set('asg:cur', cur); store.set('asg:view', view); render(); window.scrollTo({ top: 0 });
  }

  /* ================= player ================= */
  const splitLead = (html, max = 170) => {
    if (!html || html.replace(/<[^>]+>/g, '').length <= max) return [html || '', ''];
    let depth = 0, plain = 0;
    for (let i = 0; i < html.length; i++) {
      const c = html[i];
      if (c === '<') { depth++; continue; } if (c === '>') { depth--; continue; } if (depth > 0) continue;
      plain++;
      if (plain > 50 && (c === '.' || c === '?' || c === ':') && html[i + 1] === ' ' && !/\d/.test(html[i - 1] || '')) return [html.slice(0, i + 1), html.slice(i + 2)];
    }
    return [html, ''];
  };
  function stepIcon(st) {
    if (st.idx || st.quote) return ICON.book;
    if (st.tbl) return ICON.table;
    if (st.dia || st.img) return ICON.pic;
    if (st.calc) return ICON.calc;
    if (/read the question|think about it|what the teacher|picture/i.test(st.h || '')) return ICON.eye;
    return ICON.bulb;
  }
  function visualHTML(st) {
    let v = '';
    if (st.idx) v += `<div class="ixflow"><span class="ix ixbook">${ICON.book}Index</span>${st.idx.map(([hw, sub], k) => `${k ? '<span class="ixor">or</span>' : ''}<span class="ix"><b>${esc(hw)}</b></span><span class="ixarr">›</span><span class="ix">${esc(sub)}</span>`).join('')}${st.pg ? `<span class="ixarr">›</span><span class="ix ixpg">page ${st.pg}</span>` : ''}</div>`;
    else if (st.pg && !st.quote && !st.tbl) v += `<div class="ixflow"><span class="ix ixbook">${ICON.book}Code book</span><span class="ixarr">›</span><span class="ix ixpg">page ${st.pg}</span></div>`;
    if (st.quote) v += `<blockquote class="cq"><div class="cqref">${esc(st.quote.ref)}${st.quote.pg ? `, page ${st.quote.pg}` : ''}</div><div class="cqx">${st.quote.x}</div></blockquote>`;
    if (st.dia) v += [].concat(st.dia).map(d => DIA.render(d)).join('');
    if (st.calc) v += `<div class="calc">${st.calc.map(c => `<div>${c}</div>`).join('')}</div>`;
    if (st.tbl) v += renderTableSlice(st.tbl);
    if (st.img && !st.dia) v += `<div class="simg">${imgTag(st.img)}</div>`;
    return v;
  }
  function stepHTML(st, i, opts = {}) {
    const [lead, rest] = splitLead(st.t || '');
    const rule = st.rule && ASG.rules[st.rule];
    const moreHTML = (rest ? `<div>${rest}</div>` : '') + (st.img && st.dia ? `<div class="simg"><b class="small">The original</b>${imgTag(st.img)}</div>` : '') + (rule ? `<div class="rulebox"><b>${esc(rule.t)}</b>${rule.b}</div>` : '') + (st.tip ? `<p class="tip">${st.tip}</p>` : '');
    return `<div class="stepcard">
      <div class="sc-title"><span class="sc-ic">${stepIcon(st)}</span><span>${esc(st.h || 'Step')}</span>${opts.inList ? `<span class="sc-n">${i + 1}</span>` : ''}</div>
      ${lead ? `<div class="sc-text">${lead}</div>` : ''}
      ${visualHTML(st)}
      ${moreHTML ? `<details class="more"><summary>${rest ? 'More detail' : st.img && st.dia ? 'See the original' : rule ? 'Show the rule' : 'More detail'}</summary><div class="more-b">${moreHTML}</div></details>` : ''}
    </div>`;
  }
  function answerHTML(q, writeStep) {
    const chips = [q.trap ? `<details class="note trap"><summary>Watch out</summary><div>${q.trap}</div></details>` : '', q.real ? `<details class="note real"><summary>On a real job</summary><div>${q.real}</div></details>` : '', q.key ? `<details class="note keyn"><summary>About the answer key</summary><div>${q.key}</div></details>` : ''].join('');
    return `<div class="anscard">
      <div class="ans-k">Answer</div>
      <div class="ans-v">${writeStep ? writeStep.t : q.ans}</div>
      ${q.ref ? `<div class="ans-ref">${esc(q.ref)}</div>` : ''}
      ${chips ? `<div class="ans-notes">${chips}</div>` : ''}
      ${q.see && q.see !== cur.set ? `<button class="btn sm" type="button" data-go="${q.see}">Open the tall wall walkthrough</button>` : ''}
    </div>`;
  }

  function fieldHTML(f, fi, val) {
    const v = val == null ? '' : val;
    if (f.t === 'yn' || f.t === 'pick') { const opts = f.t === 'yn' ? ['Yes', 'No'] : f.opts; return `<div class="fld" data-fi="${fi}">${f.l ? `<span class="fl">${esc(f.l)}</span>` : ''}<div class="opts">${opts.map(o => `<button type="button" class="chip" aria-pressed="${String(v).toLowerCase() === String(o).toLowerCase()}" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`; }
    if (f.t === 'ideas') return `<div class="fld wide" data-fi="${fi}"><span class="fl">${esc(f.hint || 'Your answer')}</span><textarea class="field" rows="2" placeholder="Type your answer">${esc(v)}</textarea></div>`;
    const ph = f.t === 'mem' ? 'e.g. 2x10 @ 16' : f.unit === 'ft' ? "e.g. 9.79 or 9'-9 1/2\"" : 'number';
    return `<label class="fld" data-fi="${fi}"><span class="fl">${esc(f.l || 'answer')}</span><input class="field" type="text" inputmode="${f.t === 'mem' ? 'text' : 'decimal'}" autocomplete="off" spellcheck="false" placeholder="${esc(ph)}" value="${esc(v)}"></label>`;
  }
  function checkField(f, val) {
    const s = String(val == null ? '' : val).trim(); if (!s) return { ok: false, empty: true };
    if (f.t === 'num') { const exp = Array.isArray(f.v) ? f.v : [f.v]; const tol = f.tol == null ? Math.max(0.011, Math.abs(exp[0]) * 0.005) : f.tol; return { ok: exp.some(e => E.checkNum(s, e, tol, f.unit).ok) }; }
    if (f.t === 'nums') { const found = (s.replace(/,/g, '').match(/\d+(?:\.\d+)?/g) || []).map(Number); return { ok: f.v.every(e => { const alts = Array.isArray(e) ? e : [e]; return alts.some(a => found.some(x => Math.abs(x - a) <= Math.max(0.011, a * 0.005))); }) }; }
    if (f.t === 'mem') { const r = E.checkMember(s, f.v); return { ok: r.ok, msg: r.msg }; }
    if (f.t === 'yn' || f.t === 'pick') return { ok: s.toLowerCase() === String(f.v).toLowerCase() };
    if (f.t === 'ideas') return { ok: f.ideas.every(grp => grp.some(rx => new RegExp(rx, 'i').test(s))) };
    return { ok: false };
  }

  function renderPlayer() {
    const list = flat[cur.set]; if (cur.i >= list.length) cur.i = 0;
    const entry = list[cur.i], set = entry.set, g = entry.g;
    let q = entry.q, key;
    if (entry.gen) { if (!drillQ) drillQ = ASG.gen[entry.gen](); q = drillQ; key = 'drill-' + (q._id || (q._id = Date.now())); } else key = keyOf(set, q);
    if (!entry.gen && !prog[key]) { prog[key] = 'seen'; saveProg(); }
    const steps = q.steps; const n = steps.length;
    const lastIsAns = /write the answer/i.test(steps[n - 1].h || '');
    const nShow = lastIsAns ? n - 1 : n;
    const si = Math.min(stepAt[key] == null ? 0 : stepAt[key], nShow);
    const done = si >= nShow;
    const vals = tries[key] || (tries[key] = q.chk ? q.chk.map(() => '') : []);
    const st = setStats(set); const pos = cur.i + 1, total = list.length;
    const qText = entry.gen ? q.q : esc(q.q).replace(/&lt;(\/?)b&gt;/g, '<$1b>');
    const facts = g.given ? g.given.length : 0;
    const ctx = (g.given || g.img || g.intro) ? `<div class="ctx">
        ${g.img ? `<button class="ctx-thumb" type="button" data-zoomimg="${g.img}" aria-label="Open the drawing"><img src="${imgSrc(g.img)}" alt=""></button>` : ''}
        <div class="ctx-b"><div class="ctx-t">${esc(g.title)}</div>
        ${facts ? `<details class="ctx-d"><summary>What we're given (${facts})</summary><ul class="given">${g.given.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}
        ${g.intro ? `<details class="ctx-d"><summary>Tip for this part</summary><p class="ctx-tip">${g.intro}</p></details>` : ''}</div></div>` : '';
    root.innerHTML = `<div class="player" style="--tab:${tabVar(set.id)}">
      <div class="ptop">
        <button class="backbtn" type="button" data-act="home">${ICON.back}<span>All topics</span></button>
        <div class="ptitle"><span class="flag">${esc(set.code)}</span><b>${esc(set.title)}</b></div>
        <div class="qpager"><button class="pgbtn" type="button" data-act="prevq" aria-label="Previous question"${cur.i === 0 && cur.set === sets[0].id ? ' disabled' : ''}>${ICON.back}</button><button class="btn ghost sm" type="button" data-act="all">${entry.gen ? 'All questions' : `Question ${pos} of ${total}`}</button><button class="pgbtn nx" type="button" data-act="nextq" aria-label="Next question">${ICON.back}</button></div>
      </div>
      <div class="pbar" aria-hidden="true"><i style="width:${Math.round(pos / total * 100)}%"></i></div>
      ${ctx}
      <article class="qcard">
        ${q.test ? '<span class="sticky">On the real test</span>' : ''}
        ${entry.gen ? `<div class="drillstat">Drill: ${drill.right} right out of ${drill.done}${drill.streak ? `, ${drill.streak} in a row` : ''}</div>` : ''}
        <h3 class="qtext">${qText}</h3>
        ${q.chk ? `<details class="try"${vals.some(v => v) ? ' open' : ''}><summary>Try it yourself first</summary><div class="fields">${q.chk.map((f, fi) => fieldHTML(f, fi, vals[fi])).join('')}</div>
          <div class="row"><button class="btn pri sm" type="button" data-act="check">Check my answer</button><span class="res" aria-live="polite"></span></div></details>` : ''}
      </article>
      ${listMode ? `<section class="steplist">${steps.slice(0, nShow).map((s, i) => stepHTML(s, i, { inList: true })).join('')}${answerHTML(q, lastIsAns ? steps[n - 1] : null)}</section>`
        : `<section class="stepper">
        <div class="sp-head"><span class="sp-n">${done ? 'Answer' : `Step ${si + 1} of ${nShow}`}</span>
          <span class="dots">${Array.from({ length: nShow + 1 }, (_, i) => `<button type="button" class="dot${i === si ? ' on' : ''}${i < si ? ' past' : ''}${i === nShow ? ' ansdot' : ''}" data-step="${i}" aria-label="${i === nShow ? 'Answer' : 'Step ' + (i + 1)}"></button>`).join('')}</span></div>
        ${done ? answerHTML(q, lastIsAns ? steps[n - 1] : null) : stepHTML(steps[si], si)}
        <div class="sp-nav"><button class="btn" type="button" data-act="prev"${si === 0 ? ' disabled' : ''}>Back</button>
          ${done ? (entry.gen ? '<button class="btn pri" type="button" data-act="new">New tall wall question</button>' : '<button class="btn pri" type="button" data-act="nextq">Next question</button>') : `<button class="btn pri" type="button" data-act="next">${si === nShow - 1 ? 'Show the answer' : 'Next step'}</button>`}</div>
      </section>`}
      <div class="qfoot">
        ${entry.gen ? '' : `<span class="howgo">How did that go?</span><button class="btn sm${prog[key] === 'got' ? ' on' : ''}" type="button" data-act="got">Got it</button><button class="btn sm${prog[key] === 'again' ? ' on' : ''}" type="button" data-act="again">Review again later</button>`}
        <span class="grow"></span>
        <button class="linkbtn" type="button" data-act="mode">${listMode ? 'One step at a time' : 'Show all steps at once'}</button>
      </div>
    </div>`;
    wire(q, key, entry, nShow);
  }

  function wire(q, key, entry, nShow) {
    const card = $('.player', root);
    $$('.fld', card).forEach(fl => {
      const fi = +fl.dataset.fi; const inp = $('input,textarea', fl);
      if (inp) { inp.addEventListener('input', () => { tries[key][fi] = inp.value; fl.classList.remove('ok', 'bad'); }); inp.addEventListener('keydown', e => { if (e.key === 'Enter' && inp.tagName === 'INPUT') { e.preventDefault(); doCheck(); } }); }
      $$('.chip', fl).forEach(c => c.onclick = () => { tries[key][fi] = c.dataset.o; $$('.chip', fl).forEach(x => x.setAttribute('aria-pressed', x === c ? 'true' : 'false')); fl.classList.remove('ok', 'bad'); });
    });
    function doCheck() {
      const res = q.chk.map((f, fi) => checkField(f, tries[key][fi])); let right = 0, empty = 0, msg = '';
      $$('.fld', card).forEach((fl, fi) => { fl.classList.toggle('ok', res[fi].ok); fl.classList.toggle('bad', !res[fi].ok && !res[fi].empty); if (res[fi].ok) right++; if (res[fi].empty) empty++; if (!msg && res[fi].msg && !res[fi].ok && !res[fi].empty) msg = res[fi].msg; });
      const out = $('.res', card); const all = right === q.chk.length;
      if (empty === q.chk.length) { out.className = 'res'; out.textContent = 'Type an answer first.'; return; }
      out.className = 'res ' + (all ? 'ok' : 'bad');
      out.innerHTML = all ? 'Correct. Step through anyway to check your method.' : `${right} of ${q.chk.length} right. ${msg ? esc(msg) + ' ' : ''}Try again, or step through below.${q.chk.some(f => f.t === 'ideas') ? ' <button class="linkbtn" type="button" data-act="override">I said the same thing</button>' : ''}`;
      const ov = $('[data-act="override"]', out); if (ov) ov.onclick = (ev) => { ev.stopPropagation(); out.className = 'res ok'; out.textContent = 'Counted as right.'; mark(true); };
      mark(all);
    }
    function mark(all) {
      if (entry.gen) { if (!q._scored) { q._scored = true; drill.done++; if (all) { drill.right++; drill.streak++; drill.best = Math.max(drill.best, drill.streak); } else drill.streak = 0; store.set('asg:drill', drill); } return; }
      if (all && prog[key] !== 'got') { prog[key] = 'got'; saveProg(); }
    }
    const go = (d) => { const s = (stepAt[key] || 0) + d; stepAt[key] = Math.max(0, Math.min(nShow, s)); renderPlayer(); const sp = $('.stepper', root); if (sp && sp.getBoundingClientRect().top < 0) sp.scrollIntoView({ block: 'start', behavior: 'smooth' }); };
    card.addEventListener('click', e => {
      const z = e.target.closest('[data-zoomimg]'); if (z) { const tmp = h(`<img data-zoom="1" src="${imgSrc(z.dataset.zoomimg)}" alt="drawing">`); document.body.appendChild(tmp); tmp.click(); tmp.remove(); return; }
      const b = e.target.closest('[data-act],[data-go],[data-step]'); if (!b) return;
      if (b.dataset.go) { openSet(b.dataset.go); return; }
      if (b.dataset.step != null) { stepAt[key] = +b.dataset.step; renderPlayer(); return; }
      const act = b.dataset.act;
      if (act === 'check') doCheck();
      else if (act === 'next') go(1);
      else if (act === 'prev') go(-1);
      else if (act === 'home') { view = 'home'; store.set('asg:view', view); render(); window.scrollTo({ top: 0 }); }
      else if (act === 'all') openList();
      else if (act === 'mode') { listMode = !listMode; store.set('asg:list', listMode); renderPlayer(); }
      else if (act === 'new') { drillQ = ASG.gen[entry.gen](); renderPlayer(); }
      else if (act === 'nextq') move(1);
      else if (act === 'prevq') move(-1);
      else if (act === 'got' || act === 'again') { prog[key] = act; saveProg(); toast(act === 'got' ? 'Marked as got it' : 'Marked to review again'); renderPlayer(); }
    });
  }
  function move(d) {
    const list = flat[cur.set]; const n = cur.i + d;
    if (n >= 0 && n < list.length) cur.i = n;
    else if (d > 0) { const si = sets.findIndex(s => s.id === cur.set); if (si < sets.length - 1) cur = { set: sets[si + 1].id, i: 0 }; else view = 'home'; }
    else { const si = sets.findIndex(s => s.id === cur.set); if (si > 0) { const p = sets[si - 1].id; cur = { set: p, i: flat[p].length - 1 }; } }
    store.set('asg:cur', cur); store.set('asg:view', view); render(); window.scrollTo({ top: 0 });
  }
  function openList() {
    const set = sets.find(s => s.id === cur.set); let idx = 0;
    const body = set.groups.map(g => {
      let s = `<div class="lg"><div class="lgt">${esc(g.title)}</div><div class="qchips">`;
      if (g.gen) { s += `<button type="button" class="qchip drill${cur.i === idx ? ' on' : ''}" data-i="${idx}">Drill</button>`; idx++; }
      else g.qs.forEach(q => { const p = prog[keyOf(set, q)] || ''; s += `<button type="button" class="qchip ${p}${cur.i === idx ? ' on' : ''}" data-i="${idx}">${esc(String(q.label || q.n))}</button>`; idx++; });
      return s + '</div></div>';
    }).join('');
    const lb = h(`<div class="lb" role="dialog" aria-label="All questions"><div class="lbcard qlistcard" style="--tab:${tabVar(set.id)}"><h3>${esc(set.title)}</h3><p class="small muted keyrow"><span class="qchip got sample"></span> got it <span class="qchip again sample"></span> review again <span class="qchip seen sample"></span> seen</p>${body}</div><button type="button">Close</button></div>`);
    lb.addEventListener('click', ev => { const c = ev.target.closest('[data-i]'); if (c) { cur.i = +c.dataset.i; store.set('asg:cur', cur); lb.remove(); render(); window.scrollTo({ top: 0 }); return; } if (ev.target === lb || ev.target.tagName === 'BUTTON') lb.remove(); });
    document.body.appendChild(lb);
  }

  /* ---------- plan / tab list / checklist sheets ---------- */
  function openPB(which) {
    let inner = '';
    if (which === 'plan') inner = `<h3>3-day plan</h3><p class="small muted">Tick things off as you go.</p>` + ASG.plan.map((d, di) => `<div class="pday"><b>${esc(d.d)}</b>${d.items.map((it, ii) => { const k = di + '-' + ii; return `<label class="chk"><input type="checkbox" data-k="${k}"${planDone[k] ? ' checked' : ''}> ${esc(it)}</label>`; }).join('')}</div>`).join('');
    if (which === 'tabs') inner = `<h3>Tab these pages in your code book</h3><p class="small muted">2024 compendium, Volume 1, Division B, Part 9. For the span tables, the page shown is the one with the SPF rows.</p><div class="tabsheet">${ASG.tabs.map(t => `<div class="tabrow"><span class="tabpg">${esc(String(t[1]))}</span><span><b>${esc(t[0])}</b><small>${esc(t[2])}</small></span></div>`).join('')}</div>`;
    if (which === 'tw') { const r = ASG.rules.tall; inner = `<h3>${r.t}</h3>${r.b}<hr>${ASG.rules.tallRead.b}`; }
    const lb = h(`<div class="lb" role="dialog" aria-label="${which}"><div class="lbcard">${inner}<div class="row"><button class="btn sm" type="button" data-print="1">Print</button></div></div><button type="button">Close</button></div>`);
    lb.addEventListener('click', ev => {
      if (ev.target.dataset && ev.target.dataset.print) { document.body.classList.add('printing-lb'); window.print(); setTimeout(() => document.body.classList.remove('printing-lb'), 500); return; }
      if (ev.target === lb || (ev.target.tagName === 'BUTTON' && !ev.target.dataset.print)) lb.remove();
    });
    lb.addEventListener('change', ev => { const k = ev.target.dataset.k; if (k) { planDone[k] = ev.target.checked; store.set('asg:plan', planDone); if (view === 'home') { const pb = $('[data-pb="plan"] small', root); if (pb) pb.textContent = `${Object.values(planDone).filter(Boolean).length} of ${ASG.plan.reduce((n, d) => n + d.items.length, 0)} done`; } } });
    document.body.appendChild(lb);
  }

  document.addEventListener('keydown', e => {
    if (!root.classList.contains('on') || view !== 'player' || listMode) return;
    if (/INPUT|TEXTAREA|SELECT|SUMMARY/.test(e.target.tagName || '') || document.querySelector('.lb')) return;
    if (e.key === 'ArrowRight') { const b = $('.sp-nav [data-act="next"],.sp-nav [data-act="nextq"],.sp-nav [data-act="new"]', root); if (b) b.click(); }
    else if (e.key === 'ArrowLeft') { const b = $('[data-act="prev"]', root); if (b && !b.disabled) b.click(); }
  });
  ASG.go = openSet;
  ASG.home = () => { view = 'home'; store.set('asg:view', view); render(); window.scrollTo({ top: 0 }); };
  function render() { root.classList.toggle('isplayer', view === 'player'); if (view === 'player' && cur) renderPlayer(); else renderHome(); }
  render();
};
