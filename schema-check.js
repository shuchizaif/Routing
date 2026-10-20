const fs = require('fs');
const dotenv = require('dotenv');
const { Client } = require('pg');
const env = dotenv.parse(fs.readFileSync('.env'));
const client = new Client({
  host: env.DB_HOST,
  port: Number(env.DB_PORT || 5432),
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
  ssl: { rejectUnauthorized: false }
});
(async () => {
  try {
    await client.connect();
    const q1 = "SELECT column_name FROM information_schema.columns WHERE table_name = 'route_tasks' ORDER BY ordinal_position";
    const res1 = await client.query(q1);
    console.log('route_tasks columns:');
    console.log(JSON.stringify(res1.rows.map(r => r.column_name), null, 2));
    const q2 = "SELECT column_name FROM information_schema.columns WHERE table_name = 'routes' ORDER BY ordinal_position";
    const res2 = await client.query(q2);
    console.log('routes columns:');
    console.log(JSON.stringify(res2.rows.map(r => r.column_name), null, 2));
  } catch (e) {
    console.error('ERR', e.message);
    process.exitCode = 1;
  } finally {
    await client.end();
  }
})();
