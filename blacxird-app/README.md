# Blacxird OS (Node.js + PocketBase)

Rebuild of blacxird.in: Express web app on top of a PocketBase backend (auth, database, API rules).

## Run locally
```bash
npm install
npm run pb                      # terminal 1: downloads PocketBase, applies pb_migrations/, serves :8090
bin/pocketbase superuser upsert you@example.com 'a-long-password' --dir=pb_data   # once
cp .env.example .env            # fill PB_ADMIN_EMAIL / PB_ADMIN_PASSWORD (used only by the scripts)
npm run seed                    # industries + Tamil Nadu districts
npm start                       # terminal 2: app on :3000
npm run make-admin -- you@example.com   # after you sign up in the app
```
PocketBase dashboard: http://127.0.0.1:8090/_/

## Pages
Public: `/`, `/login`, `/signup`, `/privacy`, `/terms` (`/landing` redirects to `/`).
Members: `/dashboard`, `/onboarding`, `/ecosystem/startups[/:id]`, `/jobs[/:id]`, `/events[/:id]`, `/needs[/:id]`,
`/founders/:id`, `/investors/:id`, `/manufacturers/:id`, `/industries/:id`, `/districts/:id`, `/profile/:id`,
`/messages`, `/notifications`, `/ai-workspace`, `/analytics`, `/settings`, `/admin` (admins only).

## Security model
- The browser never talks to PocketBase. Express keeps the user's PocketBase token in an HttpOnly cookie and calls PocketBase *as that user*, so the API rules in `pb_migrations/` are the authorization layer.
- `admin` can't be chosen at signup (blocked in Express **and** in PocketBase's users create rule). Use `make-admin`.
- Only admins can set `manufacturers.verified`, change roles, or read the activity log.
- Keep PocketBase on localhost/private network in production; expose only the Node app.

## Google sign-in
Enable the Google provider on the `users` collection in the PocketBase dashboard (OAuth2 tab) and add
`<BASE_URL>/auth/callback` as the authorised redirect URI in Google Cloud. Until then the button shows a "not configured" message.

## Still stubbed
- `/api/ai/report` returns a placeholder; plug an LLM provider into that route.
- Privacy/terms pages are placeholders; paste the final legal text.
