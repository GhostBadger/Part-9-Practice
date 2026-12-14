/* ===== boot: tabs + hash routing ===== */
$$('.tab').forEach(t => t.onclick = () => { const again = t.getAttribute('aria-selected') === 'true'; show(t.dataset.v); if (again && t.dataset.v === 'asg' && ASG.home) ASG.home(); });
{ const br = $('.brand'); if (br) br.addEventListener('click', e => { e.preventDefault(); show('asg'); if (ASG.home) ASG.home(); }); }
(function () { const hsh = location.hash.slice(1); const start = VIEWS.includes(hsh) ? hsh : store.get('view', 'asg'); show(start); })();
window.addEventListener('hashchange', () => { const v = location.hash.slice(1); if (VIEWS.includes(v)) show(v); });
