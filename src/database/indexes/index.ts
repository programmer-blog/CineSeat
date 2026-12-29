import type { Db } from 'mongodb';

// Safe to run again: MongoDB skips an index that already exists.
export async function createIndexes(db: Db): Promise<void> {
  await db.collection('cinemas').createIndex({ cityId: 1, isActive: 1 });
  await db.collection('shows').createIndex({ cinemaId: 1, isActive: 1, startsAt: 1 });
}
