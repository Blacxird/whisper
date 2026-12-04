// Seeds reference data (industries, districts). Idempotent. Usage: npm run seed
const { superuser } = require('./lib');
const INDUSTRIES = ['Agritech', 'Healthtech', 'Fintech', 'EV & Mobility', 'Textiles & Apparel', 'Food Processing', 'Electronics Manufacturing',
  'Renewable Energy', 'Edtech', 'SaaS & AI', 'Logistics', 'Aerospace & Defence'];
const DISTRICTS = [['Chennai', 'Tamil Nadu'], ['Coimbatore', 'Tamil Nadu'], ['Madurai', 'Tamil Nadu'], ['Tiruchirappalli', 'Tamil Nadu'],
  ['Salem', 'Tamil Nadu'], ['Tiruppur', 'Tamil Nadu'], ['Erode', 'Tamil Nadu'], ['Vellore', 'Tamil Nadu'], ['Hosur', 'Tamil Nadu']];
(async () => {
  const pb = await superuser();
  const have = async (c, name) => (await pb.collection(c).getList(1, 1, { filter: pb.filter('name = {:n}', { n: name }) })).totalItems > 0;
  let n = 0;
  for (const name of INDUSTRIES) if (!(await have('industries', name))) { await pb.collection('industries').create({ name, description: `${name} companies and talent in the Blacxird ecosystem.` }); n++; }
  for (const [name, state] of DISTRICTS) if (!(await have('districts', name))) { await pb.collection('districts').create({ name, state, description: `${name}, ${state}.` }); n++; }
  console.log(`Seeded ${n} new records.`);
})().catch(e => { console.error(e.message); process.exit(1); });
