import type { Db } from 'mongodb';
import type { CitiesRepository, CityDocument } from './cities.types.js';

export function createCitiesRepository(db: Db): CitiesRepository {
  const collection = db.collection<CityDocument>('cities');

  return {
    findActive: () => collection.find({ isActive: true }).sort({ name: 1 }).toArray(),
    exists: async (id) => (await collection.countDocuments({ _id: id, isActive: true })) > 0,
  };
}
