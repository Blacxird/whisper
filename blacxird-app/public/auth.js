const mode = document.currentScript.dataset.mode;
document.getElementById('f').addEventListener('submit', async e => {
  e.preventDefault();
  const body = Object.fromEntries(new FormData(e.target));
  const r = await fetch('/api/auth/' + mode, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json();
  if (r.ok) location.href = '/dashboard'; else document.getElementById('e').textContent = j.error;
});
const qe = new URLSearchParams(location.search).get('error'); if (qe) document.getElementById('e').textContent = qe;
