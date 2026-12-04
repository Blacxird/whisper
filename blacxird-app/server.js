'use strict';
const express = require('express');
const path = require('path');
const PocketBase = require('pocketbase/cjs');

const PORT = process.env.PORT || 3000;
const PB_URL = process.env.PB_URL || 'http://127.0.0.1:8090';
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;
const SECURE = BASE_URL.startsWith('https');
const COOKIE = 'pb_token';
const ROLES = ['founder', 'manufacturer', 'investor']; // 'admin' is never self-assignable

// Collections exposed through the generic CRUD proxy. PocketBase API rules (pb_migrations) do the real authorization.
const COLS = {
  startups:      { search: ['title', 'description'], expand: 'industry,district,owner', owned: true },
  founders:      { search: ['title', 'description'], expand: 'industry,district,owner,startup', owned: true },
  investors:     { search: ['title', 'description', 'firm'], expand: 'industry,district,owner', owned: true },
  manufacturers: { search: ['title', 'description'], expand: 'industry,district,owner', owned: true },
  jobs:          { search: ['title', 'description', 'location'], expand: 'industry,district,owner,startup', owned: true },
  events:        { search: ['title', 'description', 'location'], expand: 'industry,district,owner', owned: true, sort: '-date' },
  needs:         { search: ['title', 'description'], expand: 'industry,district,owner', owned: true },
  industries:    { search: ['name', 'description'], expand: '' },
  districts:     { search: ['name', 'state', 'description'], expand: '' },
};
const RELATION_FILTERS = ['industry', 'district', 'owner', 'startup', 'kind', 'stage'];
const ROLE_COL = { founder: 'founders', investor: 'investors', manufacturer: 'manufacturers' };

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '100kb' }));

// ---------- helpers ----------
const cookies = req => Object.fromEntries((req.headers.cookie || '').split(';').filter(Boolean).map(c => {
  const i = c.indexOf('='); return [c.slice(0, i).trim(), decodeURIComponent(c.slice(i + 1))];
}));
const setCookie = (res, name, val, age = 14 * 86400) => res.append('Set-Cookie',
  `${name}=${encodeURIComponent(val)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${age}${SECURE ? '; Secure' : ''}`);
const pbFor = token => { const p = new PocketBase(PB_URL); p.autoCancellation(false); if (token) p.authStore.save(token, null); return p; };
const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(e => {
  if (e && e.status) {
    const fields = e.response && e.response.data ? Object.values(e.response.data).map(v => v.message).filter(Boolean) : [];
    return res.status(e.status === 0 ? 502 : e.status).json({ error: fields[0] || (e.response && e.response.message) || 'Request failed' });
  }
  console.error(e); res.status(500).json({ error: 'Server error' });
});
const slim = u => u && { id: u.id, name: u.name, email: u.email, role: u.role, bio: u.bio, onboarded: !!u.onboarded, created: u.created };

app.use((req, res, next) => {
  res.set({ 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'same-origin' });
  if (req.method !== 'GET' && req.method !== 'HEAD' && req.path.startsWith('/api/') && !req.is('application/json') && req.method !== 'DELETE')
    return res.status(415).json({ error: 'JSON required' });
  req.token = cookies(req)[COOKIE] || '';
  req.pb = pbFor(req.token);
  next();
});
// resolve current user (cached per request) via a token refresh, which also validates the token
const withUser = wrap(async (req, res, next) => {
  if (!req.token) return next();
  try {
    const r = await req.pb.collection('users').authRefresh();
    req.user = r.record; req.pb.authStore.save(r.token, r.record); setCookie(res, COOKIE, r.token);
  } catch (e) { if (e.status === 401 || e.status === 400 || e.status === 404) setCookie(res, COOKIE, '', 0); else throw e; }
  next();
});
app.use(withUser);
const need = (req, res, next) => req.user ? next() : res.status(401).json({ error: 'Login required' });

const hits = new Map();
const limit = (req, res, next) => {
  const now = Date.now(), a = (hits.get(req.ip) || []).filter(t => now - t < 60000); a.push(now); hits.set(req.ip, a);
  a.length > 20 ? res.status(429).json({ error: 'Too many attempts, try later' }) : next();
};
const track = (req, action, meta = {}) => req.pb.collection('activity_log').create({ user: req.user && req.user.id, action, meta }).catch(() => {});
const notify = (req, user, text, link = '') => req.pb.collection('notifications').create({ user, text, link, read: false }).catch(() => {});

// ---------- auth ----------
app.post('/api/auth/signup', limit, wrap(async (req, res) => {
  const { name, email, password, role } = req.body || {};
  if (!name || !email || !password) return res.status(400).json({ error: 'Name, email and password are required' });
  if (!ROLES.includes(role)) return res.status(400).json({ error: 'Invalid role' });
  if (String(password).length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters' });
  const pb = pbFor();
  await pb.collection('users').create({ name: String(name).slice(0, 100), email, password, passwordConfirm: password, role, emailVisibility: false });
  const a = await pb.collection('users').authWithPassword(email, password);
  setCookie(res, COOKIE, a.token); res.json({ user: slim(a.record) });
}));
app.post('/api/auth/login', limit, wrap(async (req, res) => {
  const { email, password } = req.body || {};
  try {
    const a = await pbFor().collection('users').authWithPassword(String(email || ''), String(password || ''));
    setCookie(res, COOKIE, a.token); res.json({ user: slim(a.record) });
  } catch (e) { if (e.status === 400) return res.status(401).json({ error: 'Invalid email or password' }); throw e; }
}));
app.post('/api/auth/logout', (req, res) => { setCookie(res, COOKIE, '', 0); res.json({ ok: true }); });

// Google sign-in via PocketBase OAuth2 (enable the Google provider in the PocketBase dashboard)
app.get('/api/auth/google', wrap(async (req, res) => {
  const methods = await pbFor().collection('users').listAuthMethods();
  const p = (methods.oauth2 && methods.oauth2.providers || []).find(x => x.name === 'google');
  if (!p) return res.redirect('/login?error=' + encodeURIComponent('Google sign-in is not configured yet'));
  setCookie(res, 'oauth_state', JSON.stringify({ state: p.state, verifier: p.codeVerifier }), 600);
  res.redirect(p.authURL + encodeURIComponent(`${BASE_URL}/auth/callback`));
}));
app.get('/auth/callback', wrap(async (req, res) => {
  try {
    const s = JSON.parse(cookies(req).oauth_state || '{}');
    if (!s.state || s.state !== req.query.state) throw new Error('state');
    const a = await pbFor().collection('users').authWithOAuth2Code('google', String(req.query.code), s.verifier,
      `${BASE_URL}/auth/callback`, { role: 'founder' });
    setCookie(res, COOKIE, a.token); setCookie(res, 'oauth_state', '', 0);
    res.redirect(a.record.onboarded ? '/dashboard' : '/onboarding');
  } catch (e) { res.redirect('/login?error=' + encodeURIComponent('Google sign-in failed')); }
}));

app.get('/api/me', wrap(async (req, res) => {
  if (!req.user) return res.json({ user: null });
  const n = await req.pb.collection('notifications').getList(1, 1, { filter: 'read = false' });
  res.json({ user: slim(req.user), unread: n.totalItems });
}));

// ---------- onboarding / settings ----------
app.post('/api/onboarding', need, wrap(async (req, res) => {
  const col = ROLE_COL[req.user.role];
  if (!col) return res.status(400).json({ error: 'Admins have no profile' });
  const { title, description, tags, industry, district, firm, ticket, bio } = req.body || {};
  if (!title) return res.status(400).json({ error: 'Title is required' });
  const rec = { title, description, tags: tags || [], owner: req.user.id, industry: industry || '', district: district || '' };
  if (col === 'investors') Object.assign(rec, { firm, ticket });
  await req.pb.collection(col).create(rec);
  const u = await req.pb.collection('users').update(req.user.id, { onboarded: true, bio: bio || '' });
  track(req, 'onboarded'); res.json({ user: slim(u) });
}));
app.patch('/api/settings', need, wrap(async (req, res) => {
  const { name, bio } = req.body || {};
  const u = await req.pb.collection('users').update(req.user.id, { name: String(name || req.user.name).slice(0, 100), bio: String(bio || '').slice(0, 1000) });
  res.json({ user: slim(u) });
}));
app.post('/api/settings/password', need, limit, wrap(async (req, res) => {
  const { oldPassword, password } = req.body || {};
  if (!password || String(password).length < 8) return res.status(400).json({ error: 'New password must be at least 8 characters' });
  await req.pb.collection('users').update(req.user.id, { oldPassword, password, passwordConfirm: password });
  const a = await pbFor().collection('users').authWithPassword(req.user.email, password); // old tokens are invalidated
  setCookie(res, COOKIE, a.token); res.json({ ok: true });
}));

// ---------- generic collection proxy ----------
const colOf = (req, res) => COLS[req.params.col] ? COLS[req.params.col] : (res.status(404).json({ error: 'Unknown collection' }), null);
app.get('/api/c/:col', need, wrap(async (req, res) => {
  const cfg = colOf(req, res); if (!cfg) return;
  const parts = [], params = {};
  if (req.query.q) { parts.push('(' + cfg.search.map(f => `${f} ~ {:q}`).join(' || ') + ')'); params.q = String(req.query.q).slice(0, 100); }
  RELATION_FILTERS.forEach(f => { if (req.query[f] && /^[\w-]+$/.test(req.query[f])) { parts.push(`${f} = {:${f}}`); params[f] = req.query[f]; } });
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const r = await req.pb.collection(req.params.col).getList(page, Math.min(50, parseInt(req.query.perPage) || 24), {
    filter: parts.length ? req.pb.filter(parts.join(' && '), params) : '', sort: cfg.sort || '-created', expand: cfg.expand || undefined });
  res.json(r);
}));
app.get('/api/c/:col/:id', need, wrap(async (req, res) => {
  const cfg = colOf(req, res); if (!cfg) return;
  res.json(await req.pb.collection(req.params.col).getOne(req.params.id, { expand: cfg.expand || undefined }));
}));
app.post('/api/c/:col', need, wrap(async (req, res) => {
  const cfg = colOf(req, res); if (!cfg) return;
  const body = { ...req.body }; if (cfg.owned) body.owner = req.user.id;
  const rec = await req.pb.collection(req.params.col).create(body);
  track(req, `create:${req.params.col}`, { id: rec.id }); res.status(201).json(rec);
}));
app.patch('/api/c/:col/:id', need, wrap(async (req, res) => {
  const cfg = colOf(req, res); if (!cfg) return;
  const body = { ...req.body }; delete body.owner;
  res.json(await req.pb.collection(req.params.col).update(req.params.id, body));
}));
app.delete('/api/c/:col/:id', need, wrap(async (req, res) => {
  const cfg = colOf(req, res); if (!cfg) return;
  await req.pb.collection(req.params.col).delete(req.params.id); res.json({ ok: true });
}));

// ---------- profiles ----------
app.get('/api/profile/:id', need, wrap(async (req, res) => {
  const user = await req.pb.collection('users').getOne(req.params.id);
  const f = req.pb.filter('owner = {:id}', { id: user.id });
  const get = c => req.pb.collection(c).getFullList({ filter: f, sort: '-created', expand: 'industry,district' });
  const [startups, founders, investors, manufacturers, jobs] = await Promise.all(['startups', 'founders', 'investors', 'manufacturers', 'jobs'].map(get));
  res.json({ user: slim(user), startups, founders, investors, manufacturers, jobs });
}));

// ---------- messages & notifications ----------
app.get('/api/messages', need, wrap(async (req, res) => {
  const all = await req.pb.collection('messages').getFullList({ sort: '-created', expand: 'from,to', perPage: 200 });
  const threads = new Map();
  for (const m of all) {
    const other = m.from === req.user.id ? m.expand.to : m.expand.from;
    if (other && !threads.has(other.id)) threads.set(other.id, { user: slim(other), last: m.body, at: m.created });
  }
  res.json([...threads.values()]);
}));
app.get('/api/messages/with/:uid', need, wrap(async (req, res) => {
  const f = req.pb.filter('(from = {:me} && to = {:o}) || (from = {:o} && to = {:me})', { me: req.user.id, o: req.params.uid });
  const [msgs, other] = await Promise.all([req.pb.collection('messages').getFullList({ filter: f, sort: 'created' }), req.pb.collection('users').getOne(req.params.uid)]);
  res.json({ user: slim(other), messages: msgs });
}));
app.post('/api/messages', need, wrap(async (req, res) => {
  const { to, body } = req.body || {};
  if (!to || !body || to === req.user.id) return res.status(400).json({ error: 'Recipient and message are required' });
  const m = await req.pb.collection('messages').create({ from: req.user.id, to, body: String(body).slice(0, 5000) });
  notify(req, to, `New message from ${req.user.name}`, `/messages?with=${req.user.id}`); res.status(201).json(m);
}));
app.get('/api/notifications', need, wrap(async (req, res) => res.json(await req.pb.collection('notifications').getFullList({ sort: '-created', perPage: 100 }))));
app.post('/api/notifications/read-all', need, wrap(async (req, res) => {
  const unread = await req.pb.collection('notifications').getFullList({ filter: 'read = false' });
  await Promise.all(unread.map(n => req.pb.collection('notifications').update(n.id, { read: true }))); res.json({ ok: true });
}));

// ---------- AI workspace (stub: plug an LLM provider in here) ----------
app.post('/api/ai/report', need, wrap(async (req, res) => {
  const { kind, idea } = req.body || {};
  if (!idea) return res.status(400).json({ error: 'Describe your idea' });
  const output = `[Stub] ${kind || 'validation'} report for: "${String(idea).slice(0, 120)}".\nConnect an LLM provider in server.js (POST /api/ai/report) to generate real output.`;
  res.json(await req.pb.collection('ai_reports').create({ user: req.user.id, kind: kind || 'validation', idea: String(idea).slice(0, 2000), output }));
}));
app.get('/api/ai/reports', need, wrap(async (req, res) => res.json(await req.pb.collection('ai_reports').getFullList({ sort: '-created', perPage: 50 }))));

// ---------- stats / analytics / admin ----------
const COUNTED = ['startups', 'founders', 'investors', 'manufacturers', 'jobs', 'events', 'needs'];
app.get('/api/stats', need, wrap(async (req, res) => {
  const out = {};
  await Promise.all([...COUNTED, 'users'].map(async c => { out[c] = (await req.pb.collection(c).getList(1, 1)).totalItems; }));
  res.json(out);
}));
app.get('/api/analytics', need, wrap(async (req, res) => {
  const counts = {}, monthly = {};
  await Promise.all(COUNTED.concat('users').map(async c => {
    const r = await req.pb.collection(c).getList(1, 500, { fields: 'created', sort: '-created' });
    counts[c] = r.totalItems;
    for (const x of r.items) { const m = x.created.slice(0, 7); (monthly[m] = monthly[m] || {})[c] = (monthly[m][c] || 0) + 1; }
  }));
  const byRole = {};
  (await req.pb.collection('users').getFullList({ fields: 'role' })).forEach(u => { byRole[u.role || 'none'] = (byRole[u.role || 'none'] || 0) + 1; });
  res.json({ counts, monthly, byRole });
}));
const isAdmin = (req, res, next) => req.user.role === 'admin' ? next() : res.status(403).json({ error: 'Admins only' });
app.get('/api/admin/users', need, isAdmin, wrap(async (req, res) =>
  res.json((await req.pb.collection('users').getFullList({ sort: '-created' })).map(slim))));
app.patch('/api/admin/users/:id', need, isAdmin, wrap(async (req, res) => {
  const role = req.body && req.body.role;
  if (![...ROLES, 'admin'].includes(role)) return res.status(400).json({ error: 'Invalid role' });
  res.json({ user: slim(await req.pb.collection('users').update(req.params.id, { role })) });
}));
app.get('/api/admin/activity', need, isAdmin, wrap(async (req, res) =>
  res.json(await req.pb.collection('activity_log').getList(1, 100, { sort: '-created', expand: 'user' }))));

// ---------- pages ----------
const PUB = path.join(__dirname, 'public');
app.use(express.static(PUB, { extensions: ['html'], index: 'index.html' }));
app.get('/landing', (req, res) => res.redirect(301, '/'));
const APP_ROUTES = ['/dashboard', '/ai-workspace', '/analytics', '/admin', '/onboarding', '/settings', '/messages', '/notifications',
  '/ecosystem/startups', '/ecosystem/startups/:id', '/jobs', '/jobs/:id', '/events', '/events/:id', '/needs', '/needs/:id',
  '/founders/:id', '/investors/:id', '/manufacturers/:id', '/industries/:id', '/districts/:id', '/profile/:id'];
app.get(APP_ROUTES, (req, res) => req.user ? res.sendFile(path.join(PUB, 'app.html')) : res.redirect('/login'));
app.use((req, res) => res.status(404).sendFile(path.join(PUB, '404.html')));

app.listen(PORT, () => console.log(`Blacxird OS on ${BASE_URL}  (PocketBase: ${PB_URL})`));
