// Promote a registered user to admin. Usage: npm run make-admin -- user@example.com
const { superuser } = require('./lib');
(async () => {
  const email = process.argv[2]; if (!email) throw new Error('Usage: npm run make-admin -- <email>');
  const pb = await superuser();
  const u = await pb.collection('users').getFirstListItem(pb.filter('email = {:e}', { e: email }));
  await pb.collection('users').update(u.id, { role: 'admin', onboarded: true });
  console.log(`${email} is now an admin.`);
})().catch(e => { console.error(e.message); process.exit(1); });
