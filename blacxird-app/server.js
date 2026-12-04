'use strict';
const express = require('express');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const DB_FILE = path.join(__dirname, 'data', 'db.json');
// NOTE: 'admin' is deliberately NOT self-assignable (the original site allowed it).
const ROLES = ['founder', 'manufacturer', 'investor'];
const COLLECTIONS = ['startups', 'jobs', 'events', 'needs'];

// ---------- tiny JSON "database" (swap for PocketBase/SQLite later) ----------
let db = { users: [], startups: [], founders: [], investors: [], manufacturers: [],
  jobs: [], events: [], needs: [], ai_reports: [], activity_log: [] };
if (fs.existsSync(DB_FILE)) db = { ...db, ...JSON.parse(fs.readFileSync(DB_FILE, 'utf8')) };
const save = () => fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
const id = () => crypto.randomBytes(8).toString('hex');
const log = (user, action, meta = {}) => { db.activity_log.push({ id: id(), user, action, meta, at: new Date().toISOString() }); };

// ---------- auth helpers (scrypt + HMAC-signed cookie) ----------
const hash = (pw, salt = crypto.randomBytes(16).toString('hex')) =>
  `${salt}:${crypto.scryptSync(pw, salt, 64).toString('hex')}`;
const verify = (pw, stored) => {
  const [salt, h] = stored.split(':');
  return crypto.timingSafeEqual(Buffer.from(h, 'hex'), crypto.scryptSync(pw, salt, 64));
};
const sign = v => { const b = Buffer.from(v).toString('base64url');
  return `${b}.${crypto.createHmac('sha256', SECRET).update(b).digest('base64url')}`; };
const unsign = t => { const [b, s] = (t || '').split('.'); if (!b || !s) return null;
  const e = crypto.createHmac('sha256', SECRET).update(b).digest('base64url');
  return s.length === e.length && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(e))
    ? Buffer.from(b, 'base64url').toString() : null; };
const cookies = req => Object.fromEntries((req.headers.cookie || '').split(';').filter(Boolean)
  .map(c => { const i = c.indexOf('='); return [c.slice(0, i).trim(), decodeURIComponent(c.slice(i + 1))]; }));
const publicUser = u => u && ({ id: u.id, name: u.name, email: u.email, role: u.role, created: u.created });

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '100kb' }));
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  const uid = unsign(cookies(req).session);
  req.user = uid ? db.users.find(u => u.id === uid) : null;
  next();
});
const need = (req, res, next) => req.user ? next() : res.status(401).json({ error: 'Login required' });

// simple rate limit for auth endpoints
const hits = new Map();
const limit = (req, res, next) => {
  const k = req.ip, now = Date.now(), arr = (hits.get(k) || []).filter(t => now - t < 60000);
  arr.push(now); hits.set(k, arr);
  return arr.length > 15 ? res.status(429).json({ error: 'Too many attempts, try later' }) : next();
};
const setSession = (res, uid) => res.setHeader('Set-Cookie',
  `session=${encodeURIComponent(sign(uid))}; HttpOnly; SameSite=Lax; Path=/; Max-Age=604800`);

// ---------- auth API ----------
app.post('/api/auth/signup', limit, (req, res) => {
  const { name, email, password, role } = req.body || {};
  if (!name || !email || !password) return res.status(400).json({ error: 'Name, email and password are required' });
  if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: 'Invalid email' });
  if (password.length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters' });
  if (!ROLES.includes(role)) return res.status(400).json({ error: 'Invalid role' });
  if (db.users.some(u => u.email === email.toLowerCase())) return res.status(409).json({ error: 'Email already registered' });
  const user = { id: id(), name: String(name).slice(0, 100), email: email.toLowerCase(), role,
    password: hash(password), created: new Date().toISOString() };
  db.users.push(user); log(user.id, 'signup'); save();
  setSession(res, user.id); res.json({ user: publicUser(user) });
});
app.post('/api/auth/login', limit, (req, res) => {
  const { email, password } = req.body || {};
  const user = db.users.find(u => u.email === String(email || '').toLowerCase());
  if (!user || !verify(String(password || ''), user.password)) return res.status(401).json({ error: 'Invalid email or password' });
  log(user.id, 'login'); save(); setSession(res, user.id); res.json({ user: publicUser(user) });
});
app.post('/api/auth/logout', (req, res) => {
  res.setHeader('Set-Cookie', 'session=; HttpOnly; Path=/; Max-Age=0'); res.json({ ok: true });
});
app.get('/api/me', (req, res) => res.json({ user: publicUser(req.user) }));

// ---------- generic collections: startups / jobs / events / needs ----------
for (const c of COLLECTIONS) {
  app.get(`/api/${c}`, need, (req, res) => {
    const q = String(req.query.q || '').toLowerCase();
    res.json(db[c].filter(r => !q || JSON.stringify(r).toLowerCase().includes(q)).reverse());
  });
  app.get(`/api/${c}/:rid`, need, (req, res) => {
    const r = db[c].find(x => x.id === req.params.rid);
    r ? res.json(r) : res.status(404).json({ error: 'Not found' });
  });
  app.post(`/api/${c}`, need, (req, res) => {
    const { title, description, tags } = req.body || {};
    if (!title) return res.status(400).json({ error: 'Title is required' });
    const rec = { id: id(), title: String(title).slice(0, 150), description: String(description || '').slice(0, 5000),
      tags: Array.isArray(tags) ? tags.slice(0, 10).map(String) : [], owner: req.user.id,
      ownerName: req.user.name, created: new Date().toISOString() };
    db[c].push(rec); log(req.user.id, `create:${c}`, { id: rec.id }); save(); res.status(201).json(rec);
  });
  app.delete(`/api/${c}/:rid`, need, (req, res) => {
    const i = db[c].findIndex(x => x.id === req.params.rid);
    if (i < 0) return res.status(404).json({ error: 'Not found' });
    if (db[c][i].owner !== req.user.id) return res.status(403).json({ error: 'Not yours' });
    db[c].splice(i, 1); save(); res.json({ ok: true });
  });
}

// ---------- AI workspace (placeholder: plug in an LLM provider here) ----------
app.post('/api/ai/report', need, (req, res) => {
  const { kind, idea } = req.body || {};
  if (!idea) return res.status(400).json({ error: 'Describe your idea' });
  const report = { id: id(), user: req.user.id, kind: kind || 'validation', idea: String(idea).slice(0, 2000),
    output: `[Stub] ${kind || 'validation'} report for: "${String(idea).slice(0, 120)}".\n` +
      'Connect an LLM provider in server.js (POST /api/ai/report) to generate real pitches and market research.',
    created: new Date().toISOString() };
  db.ai_reports.push(report); save(); res.json(report);
});
app.get('/api/ai/reports', need, (req, res) => res.json(db.ai_reports.filter(r => r.user === req.user.id).reverse()));

app.get('/api/stats', need, (req, res) => res.json({
  startups: db.startups.length, jobs: db.jobs.length, events: db.events.length, needs: db.needs.length, users: db.users.length }));

// ---------- pages ----------
app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'] }));
const spa = ['/dashboard', '/ai-workspace', '/ecosystem/startups', '/jobs', '/events', '/needs'];
app.get(spa, (req, res) => req.user ? res.sendFile(path.join(__dirname, 'public', 'app.html')) : res.redirect('/login'));
app.use((req, res) => res.status(404).sendFile(path.join(__dirname, 'public', '404.html')));

app.listen(PORT, () => console.log(`Blacxird OS running on http://localhost:${PORT}`));
