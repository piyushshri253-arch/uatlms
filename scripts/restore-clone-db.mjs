import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { PrismaClient } from '@prisma/client';

function loadEnvIfNeeded() {
  const envPath = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

async function main() {
  loadEnvIfNeeded();
  const backupDir = path.resolve(process.cwd(), 'db-backup');
  const manifestPath = path.join(backupDir, 'manifest.json');

  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Missing backup manifest at ${manifestPath}`);
  }

  const dbUrl = process.env.DATABASE_URL || '';
  if (!dbUrl || dbUrl.includes('REPLACE_WITH_NEW_CLONE_DATABASE_URL')) {
    throw new Error('Please set your new isolated DATABASE_URL in .env before running restore-clone-db.mjs');
  }

  const prisma = new PrismaClient();

  console.log('1) Generating PostgreSQL DDL from prisma/schema.prisma...');
  const rawSql = execSync(
    'npx prisma migrate diff --from-empty --to-schema-datamodel prisma/schema.prisma --script',
    { cwd: process.cwd(), encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 }
  );

  const statements = rawSql
    .replace(/CREATE TABLE "([^"]+)"/g, 'CREATE TABLE IF NOT EXISTS "$1"')
    .replace(/CREATE UNIQUE INDEX "([^"]+)" ON "([^"]+)"/g, 'CREATE UNIQUE INDEX IF NOT EXISTS "$1" ON "$2"')
    .replace(/CREATE INDEX "([^"]+)" ON "([^"]+)"/g, 'CREATE INDEX IF NOT EXISTS "$1" ON "$2"')
    .split(/;\r?\n/)
    .map((s) => s.trim())
    .filter((s) => s && !s.split(/\r?\n/).every((l) => l.trim().startsWith('--') || !l.trim()));

  console.log(`Applying ${statements.length} schema DDL statements to new DB...`);
  for (const stmt of statements) {
    try {
      await prisma.$executeRawUnsafe(stmt);
    } catch (err) {
      if (!err.message?.includes('already exists') && !err.message?.includes('42710') && !err.message?.includes('42P07')) {
        throw err;
      }
    }
  }

  console.log('2) Restoring cloned data...');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  let restoredTotal = 0;

  for (const entry of manifest.tables) {
    const filePath = path.join(backupDir, entry.fileName);
    if (!fs.existsSync(filePath)) continue;

    const { table, columns, rows } = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    if (!rows.length) continue;

    const colNames = columns.map((c) => c.column_name);
    const colTypes = new Map(columns.map((c) => [c.column_name, c.data_type]));
    const quotedCols = colNames.map((c) => `"${c}"`).join(', ');

    // Insert in small batches (1 row at a time for large media payloads to avoid PgBouncer/packet limits)
    const batchSize = table === 'MediaAsset' ? 1 : 25;
    for (let i = 0; i < rows.length; i += batchSize) {
      const chunk = rows.slice(i, i + batchSize);
      const values = [];
      const rowPlaceholders = [];

      for (const row of chunk) {
        const ph = [];
        for (const col of colNames) {
          let val = row[col];
          const dt = colTypes.get(col) || '';
          if (val !== null && val !== undefined && (dt.includes('timestamp') || dt === 'date')) {
            val = new Date(val);
          } else if (val !== null && val !== undefined && dt === 'bytea' && val.type === 'Buffer') {
            val = Buffer.from(val.data);
          }
          values.push(val);
          ph.push(`$${values.length}`);
        }
        rowPlaceholders.push(`(${ph.join(', ')})`);
      }

      const sql = `INSERT INTO "${table}" (${quotedCols}) VALUES ${rowPlaceholders.join(', ')} ON CONFLICT DO NOTHING`;
      await prisma.$executeRawUnsafe(sql, ...values);
    }

    restoredTotal += rows.length;
    console.log(`   Restored ${rows.length} rows -> "${table}"`);
  }

  console.log(`Done! Total restored rows in isolated clone DB: ${restoredTotal}`);
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
