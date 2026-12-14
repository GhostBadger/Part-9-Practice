/* ===== boot: tabs + hash routing ===== */
$$('.tab').forEach(t => t.onclick = () => show(t.dataset.v));
(function () { const hsh = location.hash.slice(1); const start = VIEWS.includes(hsh) ? hsh : store.get('view', 'asg'); show(start); })();
window.addEventListener('hashchange', () => { const v = location.hash.slice(1); if (VIEWS.includes(v)) show(v); });
