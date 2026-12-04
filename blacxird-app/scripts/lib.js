const PocketBase = require('pocketbase/cjs');
// Superuser client for one-off admin scripts. Credentials come from env, never from code.
exports.superuser = async () => {
  const { PB_URL = 'http://127.0.0.1:8090', PB_ADMIN_EMAIL, PB_ADMIN_PASSWORD } = process.env;
  if (!PB_ADMIN_EMAIL || !PB_ADMIN_PASSWORD) throw new Error('Set PB_ADMIN_EMAIL and PB_ADMIN_PASSWORD (a PocketBase superuser)');
  const pb = new PocketBase(PB_URL); pb.autoCancellation(false);
  await pb.collection('_superusers').authWithPassword(PB_ADMIN_EMAIL, PB_ADMIN_PASSWORD);
  return pb;
};
