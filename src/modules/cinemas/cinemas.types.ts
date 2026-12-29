import type { Static } from 'typebox';
import type { cinemaSchema } from './cinemas.schema.js';

export type Cinema = Static<typeof cinemaSchema>;

export interface CinemaDocument {
  _id: string;
  cityId: string;
  name: string;
  address: string;
  isActive: boolean;
}

export interface CinemasRepository {
  findActiveByCity(cityId: string): Promise<CinemaDocument[]>;
  exists(id: string): Promise<boolean>;
}

export interface CinemasService {
  listByCity(cityId: string): Promise<Cinema[]>;
}
