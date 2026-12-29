import type { Static } from 'typebox';
import type { citySchema } from './cities.schema.js';

export type City = Static<typeof citySchema>;

export interface CityDocument {
  _id: string;
  name: string;
  isActive: boolean;
}

export interface CitiesRepository {
  findActive(): Promise<CityDocument[]>;
  exists(id: string): Promise<boolean>;
}

export interface CitiesService {
  list(): Promise<City[]>;
}
