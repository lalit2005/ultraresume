// Creates the tables in Turso (TURSO_DATABASE_URL + TURSO_AUTH_TOKEN) or in a
// local SQLite file. Safe to re-run: existing tables are left untouched.
// It does not alter existing tables when the schema changes.
import { readFile } from 'node:fs/promises';
import { createClient } from '@libsql/client';

const url = process.env.TURSO_DATABASE_URL || 'file:./local.db';
const sql = (
  await readFile(new URL('../prisma/schema.sql', import.meta.url), 'utf8')
)
  .replace(/CREATE TABLE "/g, 'CREATE TABLE IF NOT EXISTS "')
  .replace(/CREATE UNIQUE INDEX "/g, 'CREATE UNIQUE INDEX IF NOT EXISTS "')
  .replace(/CREATE INDEX "/g, 'CREATE INDEX IF NOT EXISTS "');

const db = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });
await db.executeMultiple(sql);
const { rows } = await db.execute(
  "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'",
);
console.log(
  `${url.startsWith('file:') ? url : 'Turso'}: ${rows.map((r) => r.name).join(', ')}`,
);
db.close();
