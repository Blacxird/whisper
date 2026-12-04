const $ = s => document.querySelector(s), main = $('#main');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const api = (u, o) => fetch(u, o).then(r => r.json());
const post = (u, b) => api(u, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
const COL = { '/ecosystem/startups': ['startups', 'Startups'], '/jobs': ['jobs', 'Jobs'], '/events': ['events', 'Events'], '/needs': ['needs', 'Needs'] };
document.querySelectorAll('#nav a').forEach(a => a.pathname === location.pathname && a.classList.add('active'));
$('#out').onclick = async e => { e.preventDefault(); await post('/api/auth/logout'); location.href = '/'; };

async function dashboard() {
  const [{ user }, s] = await Promise.all([api('/api/me'), api('/api/stats')]);
  main.innerHTML = `<h1>Welcome, ${esc(user.name)}</h1><p class="sub" style="text-align:left">Role: ${esc(user.role)}</p>
  <div class="stats">${['startups', 'jobs', 'events', 'needs', 'users'].map(k => `<div class="card"><b>${s[k]}</b>${k}</div>`).join('')}</div>`;
}
async function collection(c, title) {
  main.innerHTML = `<div class="row"><h1>${title}</h1><input id="q" placeholder="Search…" style="max-width:240px"></div>
  <form id="nf" class="card" style="margin:16px 0"><input name="title" placeholder="Title" required>
  <textarea name="description" placeholder="Description" rows="2" style="margin-top:8px"></textarea>
  <input name="tags" placeholder="tags, comma separated" style="margin-top:8px"><button class="btn" style="margin-top:10px">Add</button></form>
  <div id="list" class="grid" style="padding:0"></div>`;
  const load = async () => {
    const rows = await api(`/api/${c}?q=${encodeURIComponent($('#q').value)}`);
    $('#list').innerHTML = rows.map(r => `<div class="card"><h3>${esc(r.title)}</h3><p>${esc(r.description)}</p>
      ${r.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}<p style="margin-top:10px;font-size:13px">by ${esc(r.ownerName)}</p>
      <a href="#" data-del="${r.id}" style="font-size:13px">delete</a></div>`).join('') || '<p class="sub">Nothing yet.</p>';
    document.querySelectorAll('[data-del]').forEach(a => a.onclick = async e => { e.preventDefault();
      await api(`/api/${c}/${a.dataset.del}`, { method: 'DELETE' }); load(); });
  };
  $('#q').oninput = load;
  $('#nf').onsubmit = async e => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target));
    await post(`/api/${c}`, { ...f, tags: f.tags.split(',').map(t => t.trim()).filter(Boolean) }); e.target.reset(); load(); };
  load();
}
async function ai() {
  main.innerHTML = `<h1>AI Workspace</h1><form id="af" class="card"><label>Type</label><select name="kind"><option>validation</option><option>pitch</option><option>market research</option></select>
  <label>Your idea</label><textarea name="idea" rows="4" required></textarea><button class="btn" style="margin-top:12px">Generate</button></form><div id="out2"></div>`;
  $('#af').onsubmit = async e => { e.preventDefault(); const r = await post('/api/ai/report', Object.fromEntries(new FormData(e.target)));
    $('#out2').innerHTML = `<pre>${esc(r.output || r.error)}</pre>`; };
}
const p = location.pathname;
(p === '/ai-workspace' ? ai : COL[p] ? () => collection(...COL[p]) : dashboard)();
