import { neon } from '@neondatabase/serverless';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error('DATABASE_URL is not set!');
  process.exit(1);
}

const sql = neon(databaseUrl);

async function main() {
  console.log('Adding not_suitable_for, not_allowed, and know_before_you_go to tours table...');
  await sql`
    ALTER TABLE tours 
    ADD COLUMN IF NOT EXISTS not_suitable_for TEXT,
    ADD COLUMN IF NOT EXISTS not_allowed TEXT,
    ADD COLUMN IF NOT EXISTS know_before_you_go TEXT;
  `;
  console.log('Migration successful: columns added to tours table!');
}

main().catch(err => {
  console.error('Migration error:', err);
  process.exit(1);
});
