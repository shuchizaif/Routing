const fs = require('fs');
const dotenv = require('dotenv');
const { Client } = require('pg');
const env = dotenv.parse(fs.readFileSync('.env'));
const client = new Client({ host: env.DB_HOST, port: Number(env.DB_PORT || 5432), user: env.DB_USER, password: env.DB_PASSWORD, database: env.DB_NAME, ssl: { rejectUnauthorized: false } });
(async () => {
  try {
    await client.connect();
    const queries = [
      "SELECT status, COUNT(*) AS count FROM route_tasks WHERE created_at >= (DATE '2026-09-30' - INTERVAL '5 hours 30 minutes') AND created_at < (DATE '2026-09-30' + INTERVAL '1 day' - INTERVAL '5 hours 30 minutes') GROUP BY status ORDER BY status LIMIT 20",
      "SELECT status, COUNT(*) AS count FROM routes WHERE created_at >= (DATE '2026-09-30' - INTERVAL '5 hours 30 minutes') AND created_at < (DATE '2026-09-30' + INTERVAL '1 day' - INTERVAL '5 hours 30 minutes') GROUP BY status ORDER BY status LIMIT 20",
      "SELECT COUNT(*) AS count FROM route_tasks WHERE created_at >= (DATE '2026-09-30' - INTERVAL '5 hours 30 minutes') AND created_at < (DATE '2026-09-30' + INTERVAL '1 day' - INTERVAL '5 hours 30 minutes') AND delivery_type = 1"
    ];
    for (const q of queries) {
      const res = await client.query(q);
      console.log('QUERY');
      console.log(q);
      console.log(JSON.stringify(res.rows, null, 2));
    }
  } catch (e) {
    console.error('ERR', e.message);
    process.exitCode = 1;
  } finally {
    await client.end();
  }
})();
