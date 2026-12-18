import { neon } from '@neondatabase/serverless';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error('DATABASE_URL is not set!');
  process.exit(1);
}

const sql = neon(databaseUrl);

async function main() {
  console.log('Adding is_active column to testimonials table...');
  await sql`
    ALTER TABLE testimonials 
    ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true;
  `;
  console.log('Migration successful: is_active added to testimonials table!');
}

main().catch(err => {
  console.error('Migration error:', err);
  process.exit(1);
});
