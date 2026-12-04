const $ = s => document.querySelector(s), main = $('#main');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const J = { 'Content-Type': 'application/json' };
async function api(u, method = 'GET', body) {
  const r = await fetch(u, { method, headers: body ? J : undefined, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (r.status === 401) location.href = '/login';
  if (!r.ok) throw new Error(j.error || 'Request failed');
  return j;
}
const tags = t => (Array.isArray(t) ? t : []).map(x => `<span class="tag">${esc(x)}</span>`).join('');
const date = d => d ? new Date(d).toLocaleDateString() : '';
const fmtErr = el => e => { el.textContent = e.message; };
let ME;

const SINGULAR = { startups: '/ecosystem/startups', jobs: '/jobs', events: '/events', needs: '/needs', founders: '/founders', investors: '/investors', manufacturers: '/manufacturers' };
const link = (col, id) => `${SINGULAR[col]}${col === 'startups' ? '' : ''}/${id}`;
const chips = r => [r.expand?.industry && `<a class="tag" href="/industries/${r.expand.industry.id}">${esc(r.expand.industry.name)}</a>`,
  r.expand?.district && `<a class="tag" href="/districts/${r.expand.district.id}">${esc(r.expand.district.name)}</a>`].filter(Boolean).join('');
const card = (col, r) => `<a class="card" href="${link(col, r.id)}"><h3>${esc(r.title)} ${r.verified ? '<span class="verified">✔ verified</span>' : ''}</h3>
  <p>${esc((r.description || '').slice(0, 140))}</p>${tags(r.tags)}<div class="muted" style="font-size:13px;margin-top:8px">${esc(r.expand?.owner?.name || '')} ${r.date ? '· ' + date(r.date) : ''}</div></a>`;

// ---------- pages ----------
async function dashboard() {
  const s = await api('/api/stats');
  main.innerHTML = `<h1>Welcome, ${esc(ME.name)}</h1><p class="muted">Role: ${esc(ME.role)} · <a href="/profile/${ME.id}">My profile</a></p>
  <div class="stats">${Object.entries(s).map(([k, v]) => `<div class="card"><b>${v}</b>${k}</div>`).join('')}</div>`;
}
const FORMS = {
  startups: [['title', 'Name'], ['description', 'Description', 'ta'], ['website', 'Website'], ['stage', 'Stage', ['idea', 'prototype', 'seed', 'growth', 'scale']]],
  jobs: [['title', 'Title'], ['description', 'Description', 'ta'], ['location', 'Location'], ['kind', 'Type', ['full-time', 'part-time', 'contract', 'internship', 'cofounder']]],
  events: [['title', 'Title'], ['description', 'Description', 'ta'], ['date', 'Date', 'date'], ['location', 'Location']],
  needs: [['title', 'Title'], ['description', 'Description', 'ta'], ['kind', 'Kind', ['funding', 'manufacturing', 'talent', 'mentorship', 'other']]],
};
const field = ([n, l, t], v = '') => `<label>${l}</label>` + (t === 'ta' ? `<textarea name="${n}" rows="3">${esc(v)}</textarea>`
  : Array.isArray(t) ? `<select name="${n}"><option value="">—</option>${t.map(o => `<option ${o === v ? 'selected' : ''}>${o}</option>`).join('')}</select>`
  : `<input name="${n}" type="${t === 'date' ? 'date' : 'text'}" value="${esc(v)}" ${n === 'title' ? 'required' : ''}>`);
async function refSelects(sel = {}) {
  const [i, d] = await Promise.all([api('/api/c/industries?perPage=50'), api('/api/c/districts?perPage=50')]);
  const mk = (n, l, items, cur) => `<label>${l}</label><select name="${n}"><option value="">—</option>${items.map(x => `<option value="${x.id}" ${x.id === cur ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select>`;
  return mk('industry', 'Industry', i.items, sel.industry) + mk('district', 'District', d.items, sel.district);
}
async function collection(col, title) {
  let page = 1, q = '';
  main.innerHTML = `<div class="row"><h1>${title}</h1><input id="q" placeholder="Search…" style="max-width:240px"></div>
  <details class="card" style="margin:16px 0"><summary>＋ Add</summary><form id="nf">${FORMS[col].map(f => field(f)).join('')}${await refSelects()}
  <label>Tags (comma separated)</label><input name="tags"><button class="btn" style="margin-top:12px">Create</button><div class="err2" id="e"></div></form></details>
  <div id="list" class="grid" style="padding:0"></div><div class="pager" id="pg"></div>`;
  const load = async () => {
    const r = await api(`/api/c/${col}?page=${page}&q=${encodeURIComponent(q)}`);
    $('#list').innerHTML = r.items.map(x => card(col, x)).join('') || '<p class="muted">Nothing yet.</p>';
    $('#pg').innerHTML = r.totalPages > 1 ? `<button class="btn ghost" ${page <= 1 ? 'disabled' : ''} id="pv">Prev</button> ${page}/${r.totalPages} <button class="btn ghost" ${page >= r.totalPages ? 'disabled' : ''} id="nx">Next</button>` : '';
    $('#pv') && ($('#pv').onclick = () => { page--; load(); }); $('#nx') && ($('#nx').onclick = () => { page++; load(); });
  };
  $('#q').oninput = e => { q = e.target.value; page = 1; load(); };
  $('#nf').onsubmit = async e => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target));
    f.tags = (f.tags || '').split(',').map(t => t.trim()).filter(Boolean); if (!f.date) delete f.date;
    for (const k of ['industry', 'district', 'stage', 'kind']) if (!f[k]) delete f[k];
    try { await api(`/api/c/${col}`, 'POST', f); e.target.reset(); load(); } catch (er) { fmtErr($('#e'))(er); } };
  load();
}
async function detail(col, id) {
  const r = await api(`/api/c/${col}/${id}`);
  const mine = r.owner === ME.id || ME.role === 'admin';
  const related = col === 'startups' ? await api(`/api/c/jobs?startup=${id}`) : null;
  main.innerHTML = `<p><a href="${col === 'startups' ? '/ecosystem/startups' : '/' + col}">← Back</a></p>
  <div class="card"><h1>${esc(r.title)} ${r.verified ? '<span class="verified">✔ verified</span>' : ''}</h1>
  <p class="muted">${chips(r)} ${r.stage ? `<span class="tag">${esc(r.stage)}</span>` : ''} ${r.kind ? `<span class="tag">${esc(r.kind)}</span>` : ''}
  ${r.date ? `<span class="tag">${date(r.date)}</span>` : ''} ${r.location ? `<span class="tag">📍 ${esc(r.location)}</span>` : ''}</p>
  <p style="white-space:pre-wrap">${esc(r.description)}</p>${r.website ? `<p><a href="${esc(r.website)}" rel="noopener nofollow" target="_blank">${esc(r.website)}</a></p>` : ''}
  ${r.firm ? `<p>Firm: ${esc(r.firm)} ${r.ticket ? '· Ticket: ' + esc(r.ticket) : ''}</p>` : ''}${tags(r.tags)}
  <p class="muted" style="margin-top:14px">Posted by <a href="/profile/${r.owner}">${esc(r.expand?.owner?.name || 'member')}</a> · ${date(r.created)}</p>
  ${r.owner !== ME.id ? `<a class="btn" href="/messages?with=${r.owner}">Message</a>` : ''}
  ${mine && col !== 'industries' ? `<button class="btn ghost" id="del">Delete</button>` : ''}
  ${col === 'manufacturers' && ME.role === 'admin' ? `<button class="btn ghost" id="ver">${r.verified ? 'Unverify' : 'Verify'}</button>` : ''}</div>
  ${related ? `<h2>Open roles</h2><div class="grid" style="padding:0">${related.items.map(x => card('jobs', x)).join('') || '<p class="muted">None.</p>'}</div>` : ''}`;
  $('#del') && ($('#del').onclick = async () => { if (confirm('Delete this record?')) { await api(`/api/c/${col}/${id}`, 'DELETE'); history.back(); } });
  $('#ver') && ($('#ver').onclick = async () => { await api(`/api/c/${col}/${id}`, 'PATCH', { verified: !r.verified }); detail(col, id); });
}
async function directory(kind, id) { // industries / districts
  const col = kind === 'industry' ? 'industries' : 'districts';
  const [info, ...lists] = await Promise.all([api(`/api/c/${col}/${id}`), ...['startups', 'founders', 'investors', 'manufacturers', 'jobs'].map(c => api(`/api/c/${c}?${kind}=${id}&perPage=12`))]);
  const names = ['startups', 'founders', 'investors', 'manufacturers', 'jobs'];
  main.innerHTML = `<h1>${esc(info.name)}</h1><p class="muted">${esc(info.state || '')} ${esc(info.description)}</p>` +
    lists.map((l, i) => l.items.length ? `<h2>${names[i]}</h2><div class="grid" style="padding:0">${l.items.map(x => card(names[i], x)).join('')}</div>` : '').join('') || '';
}
async function profile(id) {
  const p = await api(`/api/profile/${id}`);
  const sec = (n, items) => items.length ? `<h2>${n}</h2><div class="grid" style="padding:0">${items.map(x => card(n, x)).join('')}</div>` : '';
  main.innerHTML = `<div class="card"><h1>${esc(p.user.name)}</h1><p class="muted">${esc(p.user.role || '')} · joined ${date(p.user.created)}</p><p>${esc(p.user.bio)}</p>
  ${p.user.id !== ME.id ? `<a class="btn" href="/messages?with=${p.user.id}">Message</a>` : '<a class="btn ghost" href="/settings">Edit</a>'}</div>` +
    ['startups', 'founders', 'investors', 'manufacturers', 'jobs'].map(n => sec(n, p[n])).join('');
}
async function ai() {
  const reports = await api('/api/ai/reports');
  main.innerHTML = `<h1>AI Workspace</h1><form id="af" class="card"><label>Type</label><select name="kind"><option>validation</option><option>pitch</option><option>market research</option></select>
  <label>Your idea</label><textarea name="idea" rows="4" required></textarea><button class="btn" style="margin-top:12px">Generate</button><div class="err2" id="e"></div></form>
  <div id="out2"></div><h2>History</h2><div id="hist">${reports.map(r => `<div class="card" style="margin-bottom:10px"><b>${esc(r.kind)}</b> · ${date(r.created)}<pre>${esc(r.output)}</pre></div>`).join('') || '<p class="muted">No reports yet.</p>'}</div>`;
  $('#af').onsubmit = async e => { e.preventDefault(); try { const r = await api('/api/ai/report', 'POST', Object.fromEntries(new FormData(e.target)));
    $('#out2').innerHTML = `<pre>${esc(r.output)}</pre>`; } catch (er) { fmtErr($('#e'))(er); } };
}
async function analytics() {
  const a = await api('/api/analytics');
  const months = Object.keys(a.monthly).sort().slice(-6), sum = m => Object.values(a.monthly[m]).reduce((x, y) => x + y, 0), max = Math.max(1, ...months.map(sum));
  main.innerHTML = `<h1>Analytics</h1><div class="stats">${Object.entries(a.counts).map(([k, v]) => `<div class="card"><b>${v}</b>${k}</div>`).join('')}</div>
  <h2>New records per month</h2><div class="card"><div class="bars" style="padding-bottom:22px">${months.map(m => `<div style="height:${sum(m) / max * 100}%" title="${sum(m)}"><span>${m.slice(2)}</span></div>`).join('') || '<p class="muted">No data yet.</p>'}</div></div>
  <h2>Members by role</h2><div class="stats">${Object.entries(a.byRole).map(([k, v]) => `<div class="card"><b>${v}</b>${esc(k)}</div>`).join('')}</div>`;
}
async function admin() {
  if (ME.role !== 'admin') { main.innerHTML = '<h1>Admins only</h1>'; return; }
  const [users, act, man] = await Promise.all([api('/api/admin/users'), api('/api/admin/activity'), api('/api/c/manufacturers?perPage=50')]);
  main.innerHTML = `<h1>Admin</h1><h2>Users</h2><div class="card"><table><tr><th>Name</th><th>Email</th><th>Role</th></tr>${users.map(u => `<tr><td><a href="/profile/${u.id}">${esc(u.name)}</a></td>
  <td>${esc(u.email || '—')}</td><td><select data-u="${u.id}">${['founder', 'manufacturer', 'investor', 'admin'].map(r => `<option ${r === u.role ? 'selected' : ''}>${r}</option>`).join('')}</select></td></tr>`).join('')}</table></div>
  <h2>Manufacturers</h2><div class="card"><table>${man.items.map(m => `<tr><td><a href="/manufacturers/${m.id}">${esc(m.title)}</a></td><td>${m.verified ? '<span class="verified">✔ verified</span>' : 'unverified'}</td>
  <td><button class="btn ghost" data-v="${m.id}" data-s="${m.verified}">${m.verified ? 'Unverify' : 'Verify'}</button></td></tr>`).join('') || '<tr><td>None</td></tr>'}</table></div>
  <h2>Industries &amp; districts</h2><form id="ref" class="card row"><select name="c"><option value="industries">industry</option><option value="districts">district</option></select><input name="name" placeholder="Name" required><button class="btn">Add</button></form>
  <h2>Recent activity</h2><div class="card"><table>${act.items.map(a => `<tr><td>${new Date(a.created).toLocaleString()}</td><td>${esc(a.expand?.user?.name || '—')}</td><td>${esc(a.action)}</td></tr>`).join('')}</table></div>`;
  document.querySelectorAll('[data-u]').forEach(s => s.onchange = () => api(`/api/admin/users/${s.dataset.u}`, 'PATCH', { role: s.value }).catch(e => alert(e.message)));
  document.querySelectorAll('[data-v]').forEach(b => b.onclick = async () => { await api(`/api/c/manufacturers/${b.dataset.v}`, 'PATCH', { verified: b.dataset.s !== 'true' }); admin(); });
  $('#ref').onsubmit = async e => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); await api(`/api/c/${f.c}`, 'POST', { name: f.name }); e.target.reset(); alert('Added'); };
}
async function onboarding() {
  if (ME.role === 'admin') return (location.href = '/dashboard');
  main.innerHTML = `<h1>Set up your ${esc(ME.role)} profile</h1><form id="of" class="card" style="max-width:560px"><label>${ME.role === 'founder' ? 'Headline (e.g. "CEO at …")' : ME.role === 'investor' ? 'Name / fund' : 'Company name'}</label>
  <input name="title" required><label>About</label><textarea name="description" rows="3"></textarea>
  ${ME.role === 'investor' ? '<label>Firm</label><input name="firm"><label>Typical ticket size</label><input name="ticket">' : ''}
  ${await refSelects()}<label>Tags (comma separated)</label><input name="tags"><label>Short bio (shown on your profile)</label><textarea name="bio" rows="2"></textarea>
  <button class="btn" style="margin-top:12px">Finish</button><div class="err2" id="e"></div></form>`;
  $('#of').onsubmit = async e => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); f.tags = (f.tags || '').split(',').map(t => t.trim()).filter(Boolean);
    try { await api('/api/onboarding', 'POST', f); location.href = '/dashboard'; } catch (er) { fmtErr($('#e'))(er); } };
}
async function settings() {
  main.innerHTML = `<h1>Settings</h1><form id="sf" class="card" style="max-width:520px"><label>Name</label><input name="name" value="${esc(ME.name)}" required>
  <label>Bio</label><textarea name="bio" rows="3">${esc(ME.bio)}</textarea><button class="btn" style="margin-top:12px">Save</button><div id="m1"></div></form>
  <h2>Change password</h2><form id="pf" class="card" style="max-width:520px"><label>Current password</label><input name="oldPassword" type="password" required>
  <label>New password (min 8)</label><input name="password" type="password" minlength="8" required><button class="btn" style="margin-top:12px">Update</button><div id="m2"></div></form>`;
  const msg = (el, ok, t) => { el.className = ok ? 'ok' : 'err2'; el.textContent = t; };
  $('#sf').onsubmit = async e => { e.preventDefault(); try { await api('/api/settings', 'PATCH', Object.fromEntries(new FormData(e.target))); msg($('#m1'), 1, 'Saved'); } catch (er) { msg($('#m1'), 0, er.message); } };
  $('#pf').onsubmit = async e => { e.preventDefault(); try { await api('/api/settings/password', 'POST', Object.fromEntries(new FormData(e.target))); e.target.reset(); msg($('#m2'), 1, 'Password updated'); } catch (er) { msg($('#m2'), 0, er.message); } };
}
async function notifications() {
  const n = await api('/api/notifications');
  main.innerHTML = `<div class="row"><h1>Notifications</h1><button class="btn ghost" id="ra">Mark all read</button></div>` +
    (n.map(x => `<a class="card ${x.read ? '' : 'unread'}" href="${esc(x.link || '#')}" style="margin-bottom:10px">${esc(x.text)}<div class="muted" style="font-size:12px">${new Date(x.created).toLocaleString()}</div></a>`).join('') || '<p class="muted">Nothing yet.</p>');
  $('#ra').onclick = async () => { await api('/api/notifications/read-all', 'POST', {}); notifications(); setBadge(0); };
}
async function messages() {
  const withId = new URLSearchParams(location.search).get('with');
  const threads = await api('/api/messages');
  main.innerHTML = `<h1>Messages</h1><div class="two"><div class="card" id="th">${threads.map(t => `<a class="thread" href="/messages?with=${t.user.id}"><b>${esc(t.user.name)}</b><div class="muted" style="font-size:13px">${esc(t.last.slice(0, 40))}</div></a>`).join('') || '<p class="muted">No conversations yet. Open a profile and press Message.</p>'}</div><div class="card" id="cv">Select a conversation.</div></div>`;
  if (!withId) return;
  const draw = async () => {
    const c = await api(`/api/messages/with/${withId}`);
    $('#cv').innerHTML = `<h3>${esc(c.user.name)}</h3><div class="chat" id="chat">${c.messages.map(m => `<div class="msg ${m.from === ME.id ? 'me' : ''}">${esc(m.body)}</div>`).join('')}</div>
    <form id="mf" class="row" style="flex-wrap:nowrap"><input name="body" placeholder="Write a message…" required autocomplete="off"><button class="btn">Send</button></form>`;
    $('#chat').scrollTop = 1e9;
    $('#mf').onsubmit = async e => { e.preventDefault(); await api('/api/messages', 'POST', { to: withId, body: new FormData(e.target).get('body') }); draw(); };
  };
  draw();
}
const setBadge = n => { $('#badge').innerHTML = n ? `<span class="badge">${n}</span>` : ''; };

// ---------- router ----------
(async () => {
  const me = await api('/api/me'); ME = me.user; if (!ME) return (location.href = '/login');
  setBadge(me.unread); if (ME.role === 'admin') $('#adminlink').hidden = false;
  document.querySelectorAll('#nav a').forEach(a => a.pathname === location.pathname && a.classList.add('active'));
  $('#out').onclick = async e => { e.preventDefault(); await api('/api/auth/logout', 'POST', {}); location.href = '/'; };
  const p = location.pathname;
  if (!ME.onboarded && ME.role !== 'admin' && p !== '/onboarding' && p !== '/settings') return (location.href = '/onboarding');
  const m = re => p.match(re);
  try {
    let x;
    if ((x = m(/^\/ecosystem\/startups\/([\w-]+)$/))) return await detail('startups', x[1]);
    if ((x = m(/^\/(jobs|events|needs|founders|investors|manufacturers)\/([\w-]+)$/))) return await detail(x[1], x[2]);
    if ((x = m(/^\/industries\/([\w-]+)$/))) return await directory('industry', x[1]);
    if ((x = m(/^\/districts\/([\w-]+)$/))) return await directory('district', x[1]);
    if ((x = m(/^\/profile\/([\w-]+)$/))) return await profile(x[1]);
    const routes = { '/dashboard': dashboard, '/ecosystem/startups': () => collection('startups', 'Startups'), '/jobs': () => collection('jobs', 'Jobs'),
      '/events': () => collection('events', 'Events'), '/needs': () => collection('needs', 'Needs'), '/ai-workspace': ai, '/analytics': analytics,
      '/admin': admin, '/onboarding': onboarding, '/settings': settings, '/notifications': notifications, '/messages': messages };
    await (routes[p] || dashboard)();
  } catch (e) { main.innerHTML = `<h1>Something went wrong</h1><p class="err2">${esc(e.message)}</p>`; }
})();
