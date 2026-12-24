import fs from 'node:fs/promises';
import path from 'node:path';
import { getDbPool } from '../src/lib/db/pool';

async function main() {
  const schemaPath = path.resolve(process.cwd(), 'database/schema.sql');
  const sql = await fs.readFile(schemaPath, 'utf8');
  const pool = getDbPool();

  try {
    await pool.query(sql);
    console.log('✅ Schema applied successfully to database "mbaraya".');
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error('❌ Failed to run database migration:', err);
  process.exit(1);
});
