/// <reference path="../pb_data/types.d.ts" />
// Blacxird OS schema. Applied automatically when PocketBase starts (--migrationsDir).
migrate((app) => {
  const AUTH = '@request.auth.id != ""';
  const OWNER = '@request.auth.id != "" && owner = @request.auth.id';
  const ADMIN = '@request.auth.role = "admin"';
  const own = `${OWNER} || ${ADMIN}`;

  // ---- users: add role + profile fields, lock down self-service ----
  const users = app.findCollectionByNameOrId('users');
  users.fields.add(new SelectField({ name: 'role', maxSelect: 1, values: ['founder', 'manufacturer', 'investor', 'admin'] }));
  users.fields.add(new TextField({ name: 'bio', max: 1000 }));
  users.fields.add(new BoolField({ name: 'onboarded' }));
  users.listRule = AUTH;
  users.viewRule = AUTH;
  users.createRule = '@request.body.role != "admin" && @request.body.onboarded:isset = false';
  users.updateRule = `(id = @request.auth.id && @request.body.role:isset = false) || ${ADMIN}`;
  users.deleteRule = `id = @request.auth.id || ${ADMIN}`;
  app.save(users);

  const rel = (name, coll, extra = {}) => ({ type: 'relation', name, collectionId: coll.id, maxSelect: 1, cascadeDelete: false, ...extra });
  const text = (name, extra = {}) => ({ type: 'text', name, ...extra });
  const base = (name, fields, rules = {}) => {
    const c = new Collection({
      type: 'base', name,
      fields: [...fields, { type: 'autodate', name: 'created', onCreate: true }, { type: 'autodate', name: 'updated', onCreate: true, onUpdate: true }],
      listRule: AUTH, viewRule: AUTH,
      createRule: `${AUTH} && @request.body.owner = @request.auth.id`,
      updateRule: own, deleteRule: own,
      indexes: [], ...rules,
    });
    app.save(c);
    return app.findCollectionByNameOrId(name);
  };

  const industries = base('industries', [text('name', { required: true }), text('description', { max: 2000 })],
    { createRule: ADMIN, updateRule: ADMIN, deleteRule: ADMIN });
  const districts = base('districts', [text('name', { required: true }), text('state'), text('description', { max: 2000 })],
    { createRule: ADMIN, updateRule: ADMIN, deleteRule: ADMIN });

  const common = [rel('owner', users, { required: true }), rel('industry', industries), rel('district', districts)];

  const startups = base('startups', [
    text('title', { required: true, max: 150 }), text('description', { max: 5000 }),
    { type: 'json', name: 'tags', maxSize: 2000 }, text('website'),
    { type: 'select', name: 'stage', maxSelect: 1, values: ['idea', 'prototype', 'seed', 'growth', 'scale'] },
    ...common,
  ]);
  base('founders', [text('title', { required: true, max: 150 }), text('description', { max: 5000 }),
    { type: 'json', name: 'tags', maxSize: 2000 }, rel('startup', startups), ...common]);
  base('investors', [text('title', { required: true, max: 150 }), text('description', { max: 5000 }),
    { type: 'json', name: 'tags', maxSize: 2000 }, text('firm'), text('ticket'), ...common]);
  base('manufacturers', [text('title', { required: true, max: 150 }), text('description', { max: 5000 }),
    { type: 'json', name: 'tags', maxSize: 2000 }, { type: 'bool', name: 'verified' }, ...common],
    // only admins may set/flip `verified`
    { createRule: `${AUTH} && @request.body.owner = @request.auth.id && (@request.body.verified:isset = false || ${ADMIN})`,
      updateRule: `(${OWNER} && @request.body.verified:isset = false) || ${ADMIN}` });
  base('jobs', [text('title', { required: true, max: 150 }), text('description', { max: 5000 }),
    { type: 'json', name: 'tags', maxSize: 2000 }, text('location'),
    { type: 'select', name: 'kind', maxSelect: 1, values: ['full-time', 'part-time', 'contract', 'internship', 'cofounder'] },
    rel('startup', startups), ...common]);
  base('events', [text('title', { required: true, max: 150 }), text('description', { max: 5000 }),
    { type: 'json', name: 'tags', maxSize: 2000 }, { type: 'date', name: 'date' }, text('location'), ...common]);
  base('needs', [text('title', { required: true, max: 150 }), text('description', { max: 5000 }),
    { type: 'json', name: 'tags', maxSize: 2000 },
    { type: 'select', name: 'kind', maxSelect: 1, values: ['funding', 'manufacturing', 'talent', 'mentorship', 'other'] }, ...common]);

  // ---- private per-user collections ----
  const mine = (f) => `@request.auth.id != "" && ${f} = @request.auth.id`;
  base('messages', [rel('from', users, { required: true }), rel('to', users, { required: true }),
    text('body', { required: true, max: 5000 })],
    { listRule: `${mine('from')} || ${mine('to')}`, viewRule: `${mine('from')} || ${mine('to')}`,
      createRule: `${AUTH} && @request.body.from = @request.auth.id`, updateRule: null, deleteRule: mine('from') });
  base('notifications', [rel('user', users, { required: true }), text('text', { required: true }), text('link'),
    { type: 'bool', name: 'read' }],
    { listRule: mine('user'), viewRule: mine('user'),
      createRule: AUTH, // any member can notify another (e.g. on message); tighten later if abused
      updateRule: mine('user'), deleteRule: mine('user') });
  base('ai_reports', [rel('user', users, { required: true }), text('kind'), text('idea', { max: 2000 }), text('output', { max: 20000 })],
    { listRule: mine('user'), viewRule: mine('user'), createRule: `${AUTH} && @request.body.user = @request.auth.id`,
      updateRule: null, deleteRule: mine('user') });
  base('activity_log', [rel('user', users), text('action'), { type: 'json', name: 'meta', maxSize: 5000 }],
    { listRule: ADMIN, viewRule: ADMIN, createRule: AUTH, updateRule: null, deleteRule: ADMIN });
}, (app) => {
  for (const n of ['activity_log', 'ai_reports', 'notifications', 'messages', 'needs', 'events', 'jobs', 'manufacturers',
    'investors', 'founders', 'startups', 'districts', 'industries']) {
    try { app.delete(app.findCollectionByNameOrId(n)); } catch (_) {}
  }
});
