/* ===== Assignments view: one question at a time, steps revealed one by one ===== */
INIT.asg = (root) => {
  const E = window.ENG;
  const sets = ASG.sets.slice().sort((a, b) => (a.order == null ? 9 : a.order) - (b.order == null ? 9 : b.order));
  const prog = store.get('asg:prog', {});
  const saveProg = () => store.set('asg:prog', prog);
  const keyOf = (set, q) => set.id + '-' + q.n;
  let showAll = store.get('asg:showAll', false);
  const revealed = {};            // key -> number of steps shown
  const tries = {};               // key -> field values typed
  let drillQ = null;              // current generated question
  const drill = store.get('asg:drill', { done: 0, right: 0, streak: 0, best: 0 });

  /* flatten for navigation */
  const flat = {};
  sets.forEach(set => {
    flat[set.id] = [];
    set.groups.forEach((g, gi) => {
      if (g.gen) flat[set.id].push({ set, g, gi, gen: g.gen });
      else g.qs.forEach(q => flat[set.id].push({ set, g, gi, q }));
    });
  });
  let cur = store.get('asg:cur', { set: sets[0].id, i: 0 });
  if (!flat[cur.set]) cur = { set: sets[0].id, i: 0 };

  root.innerHTML = `
    <div class="head"><h2><small>Start here</small>Assignments, step by step</h2>
      <p>Every question from the assignments, worked the way the answer keys do it: what to read, where it is in the code book, the exact line or table cell, and the math. Try it first if you want, then reveal one step at a time.</p></div>
    <div class="planbar"></div>
    <div class="asg">
      <aside class="asg-nav">
        <div class="setlist" role="tablist" aria-label="Assignment sets"></div>
        <details class="qgridwrap"${window.innerWidth > 900 ? ' open' : ''}><summary>Questions</summary><div class="qgrid"></div></details>
        <div class="asg-opts">
          <label class="chk"><input type="checkbox" id="asg-all"> Show all steps at once</label>
          <button class="btn ghost sm" id="asg-reset" type="button">Reset progress</button>
        </div>
      </aside>
      <div class="asg-main">
        <div class="sethead"></div>
        <div class="givenbox"></div>
        <div class="qhost"></div>
        <div class="qnav"><button class="btn" id="asg-prev" type="button">← Prev<span class="lg">ious</span></button><span class="qpos"></span><button class="btn pri" id="asg-next" type="button">Next<span class="lg"> question</span> →</button></div>
      </div>
    </div>`;

  const elSets = $('.setlist', root), elGrid = $('.qgrid', root), elHead = $('.sethead', root), elGiven = $('.givenbox', root), elQ = $('.qhost', root);
  $('#asg-all', root).checked = showAll;
  $('#asg-all', root).onchange = e => { showAll = e.target.checked; store.set('asg:showAll', showAll); renderQ(); };
  $('#asg-reset', root).onclick = () => { if (!confirmReset()) return; Object.keys(prog).forEach(k => delete prog[k]); saveProg(); renderAll(); };
  function confirmReset() {
    const b = $('#asg-reset', root);
    if (b.dataset.armed) { delete b.dataset.armed; b.textContent = 'Reset progress'; return true; }
    b.dataset.armed = '1'; b.textContent = 'Click again to reset'; setTimeout(() => { delete b.dataset.armed; b.textContent = 'Reset progress'; }, 2500); return false;
  }
  $('#asg-prev', root).onclick = () => move(-1);
  $('#asg-next', root).onclick = () => move(1);
  document.addEventListener('keydown', e => {
    if (!root.classList.contains('on') && !root.closest('.view.on')) return;
    if (/INPUT|TEXTAREA|SELECT/.test((e.target.tagName || ''))) return;
    if (e.key === 'ArrowRight') move(1); else if (e.key === 'ArrowLeft') move(-1);
  });

  function move(d) {
    const list = flat[cur.set]; const n = cur.i + d;
    if (n >= 0 && n < list.length) { cur.i = n; }
    else if (d > 0) { const si = sets.findIndex(s => s.id === cur.set); if (si < sets.length - 1) cur = { set: sets[si + 1].id, i: 0 }; }
    else { const si = sets.findIndex(s => s.id === cur.set); if (si > 0) { const p = sets[si - 1].id; cur = { set: p, i: flat[p].length - 1 }; } }
    store.set('asg:cur', cur); renderAll(); scrollTopOfQ();
  }
  function scrollTopOfQ() { const y = elHead.getBoundingClientRect().top + window.scrollY - 90; if (window.scrollY > y) window.scrollTo({ top: Math.max(0, y) }); }
  function goSet(id, i = 0) { cur = { set: id, i }; store.set('asg:cur', cur); renderAll(); scrollTopOfQ(); }
  ASG.go = goSet;

  /* ---------- left nav ---------- */
  function setStats(set) {
    const list = flat[set.id].filter(x => x.q);
    const got = list.filter(x => prog[keyOf(set, x.q)] === 'got').length;
    return { got, total: list.length };
  }
  function renderSets() {
    elSets.innerHTML = sets.map(set => {
      const st = setStats(set); const pct = st.total ? Math.round(st.got / st.total * 100) : 0;
      return `<button class="setbtn${set.badge ? ' hot' : ''}" role="tab" aria-selected="${set.id === cur.set}" data-set="${set.id}">
        <span class="sc">${esc(set.code)}</span><span class="st"><b>${esc(set.title)}</b>${set.badge ? `<em class="badge">${esc(set.badge)}</em>` : ''}<span class="tiny muted">${st.got} / ${st.total} got it</span><span class="bar"><i style="width:${pct}%"></i></span></span></button>`;
    }).join('');
    $$('.setbtn', elSets).forEach(b => b.onclick = () => goSet(b.dataset.set));
  }
  function renderGrid() {
    const set = sets.find(s => s.id === cur.set);
    let html = '', idx = 0;
    set.groups.forEach((g, gi) => {
      html += `<div class="qg"><div class="qgt">${esc(g.title)}</div><div class="qchips">`;
      if (g.gen) { html += `<button class="qchip drill${cur.i === idx ? ' on' : ''}" data-i="${idx}" title="Drill">★ Drill</button>`; idx++; }
      else g.qs.forEach(q => {
        const st = prog[keyOf(set, q)] || '';
        html += `<button class="qchip ${st}${q.test ? ' t' : ''}${cur.i === idx ? ' on' : ''}" data-i="${idx}" aria-label="Question ${q.n}${st ? ' (' + st + ')' : ''}">${q.n}</button>`; idx++;
      });
      html += '</div></div>';
    });
    elGrid.innerHTML = html + `<p class="tiny muted legend"><span class="qchip got">✓</span> got it <span class="qchip again">↺</span> review again <span class="qchip seen">·</span> seen <span class="qchip t">!</span> test topic</p>`;
    $$('.qchip[data-i]', elGrid).forEach(b => b.onclick = () => { cur.i = +b.dataset.i; store.set('asg:cur', cur); renderAll(); scrollTopOfQ(); });
    $('.qgridwrap summary', root).textContent = `Questions · ${set.code}`;
  }

  /* ---------- main column ---------- */
  function renderHead() {
    const set = sets.find(s => s.id === cur.set); const st = setStats(set);
    elHead.innerHTML = `<div class="sh"><div><h3>${esc(set.code)} · ${esc(set.title)} ${set.badge ? `<span class="badge">${esc(set.badge)}</span>` : ''}</h3><p class="muted small">${esc(set.sub)}</p><p class="tiny muted">Source: ${esc(set.src)}</p></div>
      <div class="shr"><span class="num">${st.got}/${st.total}</span><span class="bar"><i style="width:${st.total ? st.got / st.total * 100 : 0}%"></i></span>
      ${set.id === 'tw' ? '<button class="btn sm red" type="button" id="asg-cl">8-step checklist</button>' : ''}</div></div>`;
    const cl = $('#asg-cl', elHead);
    if (cl) cl.onclick = () => { const r = ASG.rules.tall; zoomHTML(`<h3>${r.t}</h3>${r.b}<hr>${ASG.rules.tallRead.b}`); };
  }
  function zoomHTML(inner) {
    const lb = h(`<div class="lb" role="dialog" aria-label="Checklist"><div class="lbcard">${inner}</div><button type="button">Close ✕</button></div>`);
    lb.addEventListener('click', ev => { if (ev.target === lb || ev.target.tagName === 'BUTTON') lb.remove(); });
    document.body.appendChild(lb);
  }
  function renderGiven(entry) {
    const g = entry.g;
    if (!g.given && !g.intro && !g.img) { elGiven.innerHTML = ''; return; }
    elGiven.innerHTML = `<details class="given-d" open><summary><span class="eyebrow">${g.given ? 'Given' : 'About this part'}</span> <b>${esc(g.title)}</b></summary>
      <div class="gv${g.imgWide ? ' wide' : ''}">${g.given ? `<ul class="given">${g.given.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      ${g.img ? `<div class="gimg">${imgTag(g.img)}</div>` : ''}</div>
      ${g.intro ? `<p class="callout blue small">${g.intro}</p>` : ''}</details>`;
  }

  function stepHTML(st, i) {
    let b = '';
    if (st.t) b += `<div>${st.t}</div>`;
    if (st.idx) b += `<div class="idx"><span class="eyebrow">Index · back of Volume 1</span>${st.idx.map(([hw, sub]) => `<div><b>${esc(hw)}</b> → ${esc(sub)}</div>`).join('')}${st.pg ? `<div class="pgline">→ turn to <b>page ${st.pg}</b></div>` : ''}</div>`;
    else if (st.pg && !st.quote) b += `<div class="pgline"><span class="eyebrow">Code book</span> page <b>${st.pg}</b></div>`;
    if (st.quote) b += `<blockquote class="cq"><div class="cqref">OBC ${esc(st.quote.ref)}${st.quote.pg ? ` · p. ${st.quote.pg}` : ''}</div><div>${st.quote.x}</div></blockquote>`;
    if (st.calc) b += `<div class="calc">${st.calc.map(c => `<div>${c}</div>`).join('')}</div>`;
    if (st.tbl) b += renderTable(st.tbl);
    if (st.img) b += `<div class="simg">${imgTag(st.img)}</div>`;
    if (st.rule && ASG.rules[st.rule]) { const r = ASG.rules[st.rule]; b += `<details class="rulecard"><summary><span class="eyebrow">Rule card</span> ${esc(r.t)}</summary><div class="rb">${r.b}</div></details>`; }
    if (st.tip) b += `<p class="tip">${st.tip}</p>`;
    return `<li class="wstep"><b class="wnum">${i + 1}</b><div class="wbody"><h4>${esc(st.h || '')}</h4>${b}</div></li>`;
  }

  function fieldHTML(f, fi, val) {
    const v = val == null ? '' : val;
    if (f.t === 'yn' || f.t === 'pick') {
      const opts = f.t === 'yn' ? ['Yes', 'No'] : f.opts;
      return `<div class="fld" data-fi="${fi}">${f.l ? `<span class="fl">${esc(f.l)}</span>` : ''}<div class="opts">${opts.map(o => `<button type="button" class="chip" aria-pressed="${String(v).toLowerCase() === String(o).toLowerCase()}" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`;
    }
    if (f.t === 'ideas') return `<div class="fld wide" data-fi="${fi}"><span class="fl">${esc(f.hint || 'Your answer')}</span><textarea class="field" rows="2" placeholder="Type your answer">${esc(v)}</textarea></div>`;
    const ph = f.t === 'mem' ? 'e.g. 2x10 @ 16, 3-2x10, 80 x 228, N/A' : f.unit === 'ft' ? 'e.g. 9.79 or 9\'-9 1/2"' : 'number';
    return `<label class="fld" data-fi="${fi}"><span class="fl">${esc(f.l || 'answer')}</span><input class="field" type="text" inputmode="${f.t === 'mem' ? 'text' : 'decimal'}" autocomplete="off" spellcheck="false" placeholder="${esc(ph)}" value="${esc(v)}"></label>`;
  }
  function checkField(f, val) {
    const s = String(val == null ? '' : val).trim();
    if (!s) return { ok: false, empty: true };
    if (f.t === 'num') {
      const exp = Array.isArray(f.v) ? f.v : [f.v];
      const tol = f.tol == null ? Math.max(0.011, Math.abs(exp[0]) * 0.005) : f.tol;
      return { ok: exp.some(e => E.checkNum(s, e, tol, f.unit).ok) };
    }
    if (f.t === 'nums') {
      const found = (s.replace(/,/g, '').match(/\d+(?:\.\d+)?/g) || []).map(Number);
      return { ok: f.v.every(e => { const alts = Array.isArray(e) ? e : [e]; return alts.some(a => found.some(x => Math.abs(x - a) <= Math.max(0.011, a * 0.005))); }) };
    }
    if (f.t === 'mem') { const r = E.checkMember(s, f.v); return { ok: r.ok, msg: r.msg }; }
    if (f.t === 'yn' || f.t === 'pick') return { ok: s.toLowerCase() === String(f.v).toLowerCase() };
    if (f.t === 'ideas') return { ok: f.ideas.every(grp => grp.some(rx => new RegExp(rx, 'i').test(s))) };
    return { ok: false };
  }

  function renderQ() {
    const entry = flat[cur.set][cur.i];
    renderGiven(entry);
    const set = entry.set, total = flat[cur.set].length;
    $('.qpos', root).textContent = `${cur.i + 1} / ${total}`;
    let q = entry.q, key;
    if (entry.gen) {
      if (!drillQ) drillQ = ASG.gen[entry.gen]();
      q = drillQ; key = 'drill-' + (q._id || (q._id = Date.now()));
    } else key = keyOf(set, q);
    if (!entry.gen && !prog[key]) { prog[key] = 'seen'; saveProg(); }
    const nSteps = q.steps.length;
    if (revealed[key] == null) revealed[key] = showAll ? nSteps : 0;
    if (showAll) revealed[key] = nSteps;
    const vals = tries[key] || (tries[key] = q.chk ? q.chk.map(() => '') : []);
    const shown = revealed[key];
    const done = shown >= nSteps;
    const st = prog[key];
    elQ.innerHTML = `<article class="qcard${q.test ? ' test' : ''}">
      <div class="qtop"><span class="eyebrow">${esc(set.code)} · ${entry.gen ? 'Drill' : 'Question ' + q.n}</span>${q.topic ? `<span class="tag">${esc(q.topic)}</span>` : ''}${q.test ? '<span class="tag test">On the real test</span>' : ''}${entry.gen ? `<span class="tag ref">${drill.right}/${drill.done} right · streak ${drill.streak} · best ${drill.best}</span>` : ''}</div>
      <h3 class="qtext">${entry.gen ? q.q : esc(q.q).replace(/&lt;b&gt;|&lt;\/b&gt;/g, m => m.includes('/') ? '</b>' : '<b>')}</h3>
      ${q.chk ? `<div class="try"><div class="eyebrow">Try it first (optional)</div><div class="fields">${q.chk.map((f, fi) => fieldHTML(f, fi, vals[fi])).join('')}</div>
        <div class="row"><button class="btn pri sm" type="button" data-act="check">Check</button><span class="res" aria-live="polite"></span></div></div>` : ''}
      <ol class="wsteps">${q.steps.slice(0, shown).map(stepHTML).join('')}</ol>
      <div class="row stepbtns">${done ? '' : `<button class="btn ${shown ? '' : 'pri'}" type="button" data-act="step">${shown ? 'Next step' : 'Show step 1'} <span class="tiny">(${shown + 1} of ${nSteps})</span></button><button class="btn ghost" type="button" data-act="all">Show all steps</button>`}
        ${entry.gen ? '<button class="btn red" type="button" data-act="new">New tall wall question</button>' : ''}</div>
      <div class="answer"${done ? '' : ' hidden'}>
        <div class="ansrow"><span class="eyebrow">Answer key</span> <span class="ansline">${q.ans}</span> ${q.ref ? `<span class="tag ref">${esc(q.ref)}</span>` : ''}</div>
        ${q.trap ? `<div class="note trap"><b>Trap</b> ${q.trap}</div>` : ''}
        ${q.real ? `<div class="note real"><b>Real world</b> ${q.real}</div>` : ''}
        ${q.key ? `<div class="note keyn"><b>About the key</b> ${q.key}</div>` : ''}
        ${q.see && q.see !== cur.set ? `<button class="btn sm red" type="button" data-go="${q.see}">Full tall-wall walkthrough →</button>` : ''}
      </div>
      ${entry.gen ? '' : `<div class="row mark"><span class="tiny muted">How did it go?</span><button class="btn sm${st === 'got' ? ' pri' : ''}" type="button" data-act="got">✓ Got it</button><button class="btn sm${st === 'again' ? ' pri' : ''}" type="button" data-act="again">↺ Review again</button></div>`}
    </article>`;
    wireQ(q, key, entry);
  }

  function wireQ(q, key, entry) {
    const card = $('.qcard', elQ);
    $$('.fld', card).forEach(fl => {
      const fi = +fl.dataset.fi;
      const inp = $('input,textarea', fl);
      if (inp) {
        inp.addEventListener('input', () => { tries[key][fi] = inp.value; fl.classList.remove('ok', 'bad'); });
        inp.addEventListener('keydown', e => { if (e.key === 'Enter' && inp.tagName === 'INPUT') { e.preventDefault(); doCheck(); } });
      }
      $$('.chip', fl).forEach(c => c.onclick = () => { tries[key][fi] = c.dataset.o; $$('.chip', fl).forEach(x => x.setAttribute('aria-pressed', x === c ? 'true' : 'false')); fl.classList.remove('ok', 'bad'); });
    });
    function doCheck() {
      const res = q.chk.map((f, fi) => checkField(f, tries[key][fi]));
      let right = 0, empty = 0, msgs = [];
      $$('.fld', card).forEach((fl, fi) => { fl.classList.toggle('ok', res[fi].ok); fl.classList.toggle('bad', !res[fi].ok && !res[fi].empty); if (res[fi].ok) right++; if (res[fi].empty) empty++; if (res[fi].msg && !res[fi].ok && !res[fi].empty) msgs.push(res[fi].msg); });
      const out = $('.res', card); const all = right === q.chk.length;
      const hasIdeas = q.chk.some(f => f.t === 'ideas');
      if (empty === q.chk.length) { out.className = 'res'; out.textContent = 'Type an answer first.'; return; }
      out.className = 'res ' + (all ? 'ok' : 'bad');
      out.innerHTML = all ? 'Correct ✓ Read the steps anyway to check your method.' : `${right} of ${q.chk.length} right.${msgs.length ? ' ' + esc(msgs[0]) : ''} Fix it, or step through below.${hasIdeas ? ' <button class="btn sm ghost" type="button" data-act="override">I said the same thing, count it</button>' : ''}`;
      const ov = $('[data-act="override"]', out);
      if (ov) ov.onclick = () => { out.className = 'res ok'; out.textContent = 'Counted ✓'; markResult(true); };
      markResult(all);
    }
    function markResult(all) {
      if (entry.gen) {
        if (!q._scored) { q._scored = true; drill.done++; if (all) { drill.right++; drill.streak++; drill.best = Math.max(drill.best, drill.streak); } else drill.streak = 0; store.set('asg:drill', drill); }
        return;
      }
      if (all && prog[key] !== 'got') { prog[key] = 'got'; saveProg(); renderSets(); renderGrid(); renderHead(); }
    }
    card.addEventListener('click', e => {
      const b = e.target.closest('[data-act],[data-go]'); if (!b) return;
      const act = b.dataset.act;
      if (b.dataset.go) { goSet(b.dataset.go); return; }
      if (act === 'check') doCheck();
      else if (act === 'step') { revealed[key] = (revealed[key] || 0) + 1; renderQ(); const steps = $$('.wstep', elQ); const last = steps[steps.length - 1]; if (last) last.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
      else if (act === 'all') { revealed[key] = q.steps.length; renderQ(); }
      else if (act === 'new') { drillQ = ASG.gen[entry.gen](); renderQ(); }
      else if (act === 'got' || act === 'again') { prog[key] = act; saveProg(); renderSets(); renderGrid(); renderHead(); renderQ(); if (act === 'got') toast('Marked: got it'); }
    });
  }

  /* ---------- plan bar: countdown, 3-day plan, code book tab list ---------- */
  const planDone = store.get('asg:plan', {});
  function daysLeft() {
    const t = new Date(ASG.testDate + 'T00:00:00'); const now = new Date(); const d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((t - d0) / 86400000);
  }
  function renderPlanBar() {
    const el = $('.planbar', root); const dl = daysLeft();
    const total = ASG.plan.reduce((n, d) => n + d.items.length, 0), done = Object.values(planDone).filter(Boolean).length;
    const when = dl > 1 ? `in <b>${dl} days</b>` : dl === 1 ? '<b>tomorrow</b>' : dl === 0 ? '<b>today</b>' : 'done';
    el.innerHTML = `<div class="pb"><span class="eyebrow">Test 1 · Wed Dec 16</span><span>${when}</span><span class="tiny muted">plan ${done}/${total}</span>
      <button class="btn sm" type="button" data-pb="plan">3-day plan</button><button class="btn sm" type="button" data-pb="tabs">Code book tab list</button><button class="btn sm red" type="button" data-pb="tw">Tall wall checklist</button></div>`;
    $$('[data-pb]', el).forEach(b => b.onclick = () => openPB(b.dataset.pb));
  }
  function openPB(which) {
    let inner = '';
    if (which === 'plan') inner = `<h3>3-day plan</h3><p class="small muted">Tick things off as you go. Saved on this device.</p>` + ASG.plan.map((d, di) => `<div class="pday"><b>${esc(d.d)}</b>${d.items.map((it, ii) => { const k = di + '-' + ii; return `<label class="chk"><input type="checkbox" data-k="${k}"${planDone[k] ? ' checked' : ''}> ${esc(it)}</label>`; }).join('')}</div>`).join('');
    if (which === 'tabs') inner = `<h3>Tab these pages in your code book</h3><p class="small muted">Page numbers are from the 2024 compendium, Volume 1, Division B, Part 9. The span tables have the SPF rows on the page shown.</p><div class="tscroll"><table class="ct tabl"><tr><th>Tab</th><th>Page</th><th>What it\'s for</th></tr>${ASG.tabs.map(t => `<tr><td class="rh">${esc(t[0])}</td><td>${esc(String(t[1]))}</td><td style="text-align:left;white-space:normal">${esc(t[2])}</td></tr>`).join('')}</table></div>`;
    if (which === 'tw') { const r = ASG.rules.tall; inner = `<h3>${r.t}</h3>${r.b}<hr>${ASG.rules.tallRead.b}`; }
    const lb = h(`<div class="lb" role="dialog" aria-label="${which}"><div class="lbcard">${inner}<div class="row"><button class="btn sm" type="button" data-print="1">Print</button></div></div><button type="button">Close ✕</button></div>`);
    lb.addEventListener('click', ev => {
      if (ev.target.dataset && ev.target.dataset.print) { document.body.classList.add('printing-lb'); window.print(); setTimeout(() => document.body.classList.remove('printing-lb'), 500); return; }
      if (ev.target === lb || (ev.target.tagName === 'BUTTON' && !ev.target.dataset.print)) lb.remove();
    });
    lb.addEventListener('change', ev => { const k = ev.target.dataset.k; if (k) { planDone[k] = ev.target.checked; store.set('asg:plan', planDone); renderPlanBar(); } });
    document.body.appendChild(lb);
  }

  function renderAll() { renderPlanBar(); renderSets(); renderGrid(); renderHead(); renderQ(); }
  renderAll();
};
