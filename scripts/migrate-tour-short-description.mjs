import { neon } from '@neondatabase/serverless';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error('DATABASE_URL is not set!');
  process.exit(1);
}

const sql = neon(databaseUrl);

async function main() {
  console.log('Adding short_description to tours table...');
  await sql`
    ALTER TABLE tours 
    ADD COLUMN IF NOT EXISTS short_description TEXT;
  `;
  console.log('Migration successful: short_description added to tours table!');
}

main().catch(err => {
  console.error('Migration error:', err);
  process.exit(1);
});
