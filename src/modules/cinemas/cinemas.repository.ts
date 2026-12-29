import type { Db } from 'mongodb';
import type { CinemaDocument, CinemasRepository } from './cinemas.types.js';

export function createCinemasRepository(db: Db): CinemasRepository {
  const collection = db.collection<CinemaDocument>('cinemas');

  return {
    findActiveByCity: (cityId) =>
      collection.find({ cityId, isActive: true }).sort({ name: 1 }).toArray(),
    exists: async (id) => (await collection.countDocuments({ _id: id, isActive: true })) > 0,
  };
}
