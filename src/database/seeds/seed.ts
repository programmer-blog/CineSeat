import { MongoClient, type Db } from 'mongodb';
import { loadEnv } from '../../bootstrap/env.js';
import type { CinemaDocument } from '../../modules/cinemas/cinemas.types.js';
import type { CityDocument } from '../../modules/cities/cities.types.js';
import type { ShowDocument } from '../../modules/shows/shows.types.js';
import { createIndexes } from '../indexes/index.js';
import cinemas from './data/cinemas.json' with { type: 'json' };
import cities from './data/cities.json' with { type: 'json' };
import shows from './data/shows.json' with { type: 'json' };

// Only inserts or updates. It never deletes, and never reactivates an inactive record.
async function upsert<T extends { _id: string }>(
  db: Db,
  name: string,
  records: Omit<T, 'isActive'>[],
): Promise<void> {
  const collection = db.collection<{ _id: string }>(name);
  for (const { _id, ...fields } of records) {
    await collection.updateOne(
      { _id },
      { $set: fields, $setOnInsert: { isActive: true } },
      { upsert: true },
    );
  }
  console.log(`${name}: ${records.length}`);
}

function startTime(daysFromToday: number, timeUtc: string): Date {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + daysFromToday);
  return new Date(`${date.toISOString().slice(0, 10)}T${timeUtc}:00Z`);
}

if (process.env.NODE_ENV === 'production') {
  throw new Error('Seeding is not allowed in production');
}

const env = loadEnv();
const client = new MongoClient(env.mongodbUri, { serverSelectionTimeoutMS: 5000 });

try {
  await client.connect();
  const db = client.db(env.mongodbDb);

  await createIndexes(db);
  await upsert<CityDocument>(db, 'cities', cities);
  await upsert<CinemaDocument>(db, 'cinemas', cinemas);
  await upsert<ShowDocument>(
    db,
    'shows',
    shows.map(({ daysFromToday, timeUtc, ...show }) => ({
      ...show,
      startsAt: startTime(daysFromToday, timeUtc),
    })),
  );
} finally {
  await client.close();
}
