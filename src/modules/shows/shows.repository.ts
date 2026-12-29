import type { Db } from 'mongodb';
import type { ShowDocument, ShowsRepository } from './shows.types.js';

export function createShowsRepository(db: Db): ShowsRepository {
  const collection = db.collection<ShowDocument>('shows');

  return {
    findActiveByCinema: (cinemaId, range) =>
      collection
        .find({
          cinemaId,
          isActive: true,
          ...(range && { startsAt: { $gte: range.from, $lt: range.to } }),
        })
        .sort({ startsAt: 1 })
        .toArray(),
  };
}
