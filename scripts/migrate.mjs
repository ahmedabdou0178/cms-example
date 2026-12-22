// Creates tables and the first admin user. Safe to run repeatedly.
// Usage: npm run db:migrate   (reads DATABASE_URL, ADMIN_USERNAME, ADMIN_PASSWORD)
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import pg from 'pg';
import bcrypt from 'bcryptjs';

const here = path.dirname(fileURLToPath(import.meta.url));

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set');
  process.exit(1);
}

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_SSL === 'false' ? false : { rejectUnauthorized: false },
  max: 1,
});

try {
  const schema = await readFile(path.join(here, '..', 'db', 'schema.sql'), 'utf8');
  await pool.query(schema);
  console.log('Schema applied.');

  const { rows } = await pool.query('select count(*)::int as n from admin_users');
  const username = process.env.ADMIN_USERNAME?.trim();
  const password = process.env.ADMIN_PASSWORD ?? '';

  if (rows[0].n === 0) {
    if (!username || password.length < 12) {
      console.error('No admin exists. Set ADMIN_USERNAME and ADMIN_PASSWORD (password >= 12 chars) and re-run.');
      process.exit(1);
    }
    const hash = await bcrypt.hash(password, 12);
    await pool.query('insert into admin_users (username, password_hash) values ($1, $2)', [username, hash]);
    console.log(`Admin user "${username}" created.`);
  } else {
    console.log('Admin user already exists, skipping.');
  }
} catch (err) {
  console.error('Migration failed:', err.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
