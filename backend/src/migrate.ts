import { connectDatabase } from './db';

async function migrate() {
  const db = await connectDatabase();
  await db.synchronize();
  await db.destroy();
  console.log('[migrate] schema synchronized');
}

migrate().catch((error) => {
  console.error(error);
  process.exit(1);
});
