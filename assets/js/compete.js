/* ===== Section 5: Competition (one shared screen) ===== */
INIT.compete = (root) => {
  const G = { players: store.get('players', ['George', 'Player 2']).map(n => ({ name: n, score: 0 })), round: 0, src: store.get('csrc', { build: true, code: true }), group: 'All', target: 0, q: null, solved: false, t0: 0, tick: null, log: [] };
  root.innerHTML = `<div class="head"><h2><small>Section 5 · Competition mode</small>First to solve it</h2>
    <p>One screen, everyone with their own code book. When someone has the answer, click their name and type it in. Right = 1 point. Wrong = back to solving.</p></div><div id="cp-body"></div>`;
  const body = $('#cp-body', root);
  const savePlayers = () => store.set('players', G.players.map(p => p.name));

  function setup() {
    clearInterval(G.tick);
    body.innerHTML = `<div class="split" style="max-width:980px">
      <div class="sheet pad" style="display:grid;gap:12px">
        <h3>Players</h3>
        <form class="row" id="cp-add"><input class="field grow" id="cp-name" placeholder="Player name" maxlength="20" aria-label="Player name"><button class="btn" type="submit">Add</button></form>
        <div class="row" id="cp-list"></div>
        <p class="tiny muted">Names are remembered in this browser.</p>
      </div>
      <div class="sheet pad" style="display:grid;gap:12px">
        <h3>Questions</h3>
        <div class="row"><label class="row small"><input type="checkbox" id="cp-src-build" ${G.src.build ? 'checked' : ''}> Building section questions (with drawing)</label></div>
        <div class="row"><label class="row small"><input type="checkbox" id="cp-src-code" ${G.src.code ? 'checked' : ''}> Code lookups &amp; SB-1</label></div>
        <label class="small">Topic <select class="field" id="cp-group">${['All', ...GROUPS.slice(0, 7)].map(g => `<option ${g === G.group ? 'selected' : ''}>${g}</option>`).join('')}</select></label>
        <label class="small">Play to <select class="field" id="cp-target"><option value="0">No limit</option><option value="5">5 points</option><option value="10">10 points</option><option value="15">15 points</option></select></label>
        <button class="btn pri" id="cp-start" type="button">Start the game</button>
      </div></div>`;
    const list = $('#cp-list', body);
    const drawList = () => {
      list.innerHTML = G.players.map((p, i) => `<span class="chip" style="display:inline-flex;gap:6px;align-items:center" aria-pressed="false">${esc(p.name)} <button type="button" data-rm="${i}" aria-label="Remove ${esc(p.name)}" style="border:0;background:none;cursor:pointer;color:var(--red);font-weight:700">✕</button></span>`).join('') || '<span class="muted small">Add at least two players.</span>';
      $$('[data-rm]', list).forEach(b => b.onclick = () => { G.players.splice(+b.dataset.rm, 1); savePlayers(); drawList(); });
    };
    drawList();
    $('#cp-add', body).onsubmit = e => { e.preventDefault(); const n = $('#cp-name', body).value.trim(); if (!n) return; if (G.players.length >= 10) return toast('10 players max'); G.players.push({ name: n, score: 0 }); savePlayers(); $('#cp-name', body).value = ''; drawList(); };
    $('#cp-target', body).value = String(G.target);
    $('#cp-start', body).onclick = () => {
      G.src = { build: $('#cp-src-build', body).checked, code: $('#cp-src-code', body).checked }; store.set('csrc', G.src);
      if (!G.src.build && !G.src.code) return toast('Pick at least one question type');
      if (G.players.length < 1) return toast('Add a player first');
      G.group = $('#cp-group', body).value; G.target = +$('#cp-target', body).value;
      G.players.forEach(p => p.score = 0); G.round = 0; G.log = [];
      game(); nextQ();
    };
  }

  function makeQ() {
    const useBuild = G.src.build && (!G.src.code || Math.random() < 0.6) && G.group !== 'Code lookup';
    if (useBuild) {
      for (let k = 0; k < 20; k++) {
        const sc = ENG.genScenario(); const qs = ENG.buildQuestions(sc).filter(q => G.group === 'All' || q.group === G.group);
        if (qs.length) return qs[Math.floor(Math.random() * qs.length)];
      }
    }
    if (Math.random() < 0.2) return ENG.cityQuestions();
    const bank = ENG.codeBank(); const q = bank[Math.floor(Math.random() * bank.length)]; q.group = 'Code lookup'; return q;
  }

  function game() {
    body.innerHTML = `<div class="row" style="margin-bottom:12px"><span class="eyebrow">Round</span><b class="mono" id="cp-round">1</b><span class="timer" id="cp-time">0:00</span><span class="grow"></span><button class="btn sm ghost" id="cp-end" type="button">End game</button></div>
      <div class="players" id="cp-players" style="margin-bottom:14px"></div>
      <div id="cp-q"></div>`;
    $('#cp-end', body).onclick = finish;
  }
  function drawPlayers() {
    const max = Math.max(...G.players.map(p => p.score));
    const box = $('#cp-players', body);
    box.innerHTML = G.players.map((p, i) => `<div class="pcard ${max > 0 && p.score === max ? 'lead' : ''} ${p.missed ? 'missed' : ''}" data-i="${i}">
      <div class="row"><span class="pname grow">${esc(p.name)}</span><span class="pscore">${p.score}</span></div>
      <button class="btn ${G.solved ? 'ghost' : 'pri'}" type="button" data-got="${i}" ${G.solved ? 'disabled' : ''}>${p.missed ? 'Try again' : 'Got it!'}</button></div>`).join('');
    $$('[data-got]', box).forEach(b => b.onclick = () => answerPanel(+b.dataset.got));
  }
  function nextQ() {
    G.round++; G.solved = false; G.players.forEach(p => p.missed = false);
    const q = makeQ(); G.q = q;
    $('#cp-round', body).textContent = G.round;
    G.t0 = Date.now(); clearInterval(G.tick);
    G.tick = setInterval(() => { const el = $('#cp-time', body); if (!el) return clearInterval(G.tick); const s = (Date.now() - G.t0) / 1000; el.textContent = fmtClock(s); el.classList.toggle('slow', s > 150); }, 500);
    const qbox = $('#cp-q', body);
    const sc = q.sc;
    qbox.innerHTML = `<div class="${sc ? 'layout-2 l2c' : ''}">
      ${sc ? `<div>${scenarioPanel(sc)}</div>` : ''}
      <div class="sheet pad" style="display:grid;gap:12px;align-content:start">
        <div class="row"><span class="tag ref">${esc(q.group || 'Code lookup')}</span>${q.ref && !sc ? '' : ''}</div>
        <h3 style="font-size:1.6rem;line-height:1.2;font-family:var(--f-body);font-weight:600">${q.prompt}</h3>
        <div id="cp-ans"></div>
        <div class="row"><button class="btn" id="cp-sol" type="button">Show solution</button><button class="btn ghost" id="cp-skip" type="button">Skip →</button></div>
        <div id="cp-solbox"></div>
      </div></div>`;
    $('#cp-sol', qbox).onclick = () => { const b = $('#cp-solbox', qbox); if (b.innerHTML) { b.innerHTML = ''; return; } b.innerHTML = solHTML(q); if (!G.solved) { G.solved = true; drawPlayers(); $('#cp-ans', qbox).innerHTML = '<p class="muted small">Solution shown – no point this round.</p>'; $('#cp-skip', qbox).textContent = 'Next question →'; clearInterval(G.tick); } };
    $('#cp-skip', qbox).onclick = () => { if (checkWin()) return; nextQ(); };
    drawPlayers();
  }
  function answerPanel(i) {
    const p = G.players[i]; const box = $('#cp-ans', body);
    box.innerHTML = `<form class="callout blue" style="display:grid;gap:8px" id="cp-form"><b>${esc(p.name)}'s answer</b>
      <div class="row"><input class="field grow" id="cp-input" autocomplete="off" spellcheck="false" placeholder="${esc(G.q.ph || G.q.unit || (G.q.kind === 'yn' ? 'yes / no' : ''))}" aria-label="Answer">${G.q.unit && G.q.kind === 'num' ? `<span class="small muted">${esc(G.q.unit)}</span>` : ''}
      <button class="btn pri" type="submit">Submit</button><button class="btn ghost" type="button" id="cp-cancel">Cancel</button></div></form>`;
    $('#cp-input', box).focus();
    $('#cp-cancel', box).onclick = () => box.innerHTML = '';
    $('#cp-form', box).onsubmit = e => {
      e.preventDefault();
      const val = $('#cp-input', box).value; const r = ENG.checkAnswer(G.q, val);
      if (r.empty) return toast('Type the answer first');
      if (r.ok) award(i, val);
      else {
        p.missed = true; drawPlayers();
        box.innerHTML = `<div class="callout"><b>✗ Not it, ${esc(p.name)}.</b> ${r.msg ? esc(r.msg) + ' ' : ''}Everyone keep solving. <button class="btn sm ghost" type="button" id="cp-override" title="Use if the answer was right but typed in a way the checker missed">Count it anyway</button></div>`;
        $('#cp-override', box).onclick = () => award(i, val);
      }
    };
  }
  function award(i, val) {
    const p = G.players[i]; p.score++; G.solved = true; clearInterval(G.tick);
    G.log.push({ r: G.round, who: p.name, secs: (Date.now() - G.t0) / 1000 });
    drawPlayers();
    const card = $(`.pcard[data-i="${i}"]`, body); if (card) card.classList.add('flash');
    $('#cp-ans', body).innerHTML = `<div class="callout blue"><b class="ok">✓ ${esc(p.name)} got it</b> in ${fmtClock((Date.now() - G.t0) / 1000)}: <span class="ansline">${esc(G.q.ans)}</span></div>`;
    $('#cp-skip', body).textContent = 'Next question →';
    if (G.target && p.score >= G.target) setTimeout(finish, 900);
  }
  function checkWin() { if (G.target && G.players.some(p => p.score >= G.target)) { finish(); return true; } return false; }
  function finish() {
    clearInterval(G.tick);
    const ranked = G.players.slice().sort((a, b) => b.score - a.score);
    const fast = G.log.slice().sort((a, b) => a.secs - b.secs)[0];
    body.innerHTML = `<div class="sheet pad" style="max-width:640px;display:grid;gap:12px">
      <span class="eyebrow">Final standings · ${G.round} round${G.round === 1 ? '' : 's'}</span>
      <h3 style="font-size:2rem">${ranked[0] && ranked[0].score ? esc(ranked[0].name) + ' wins' : 'No points scored'}</h3>
      <ol style="margin:0;padding-left:20px;display:grid;gap:4px">${ranked.map(p => `<li><b>${esc(p.name)}</b> – <span class="mono">${p.score}</span></li>`).join('')}</ol>
      ${fast ? `<p class="small muted">Fastest answer: ${esc(fast.who)} in ${fmtClock(fast.secs)} (round ${fast.r}).</p>` : ''}
      <div class="row"><button class="btn pri" id="cp-again" type="button">Play again</button><button class="btn ghost" id="cp-setup" type="button">Change players</button></div></div>`;
    $('#cp-again', body).onclick = () => { G.players.forEach(p => p.score = 0); G.round = 0; G.log = []; game(); nextQ(); };
    $('#cp-setup', body).onclick = setup;
  }
  setup();
};

