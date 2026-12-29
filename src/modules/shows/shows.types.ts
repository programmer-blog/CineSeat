import type { Static } from 'typebox';
import type { showSchema } from './shows.schema.js';

export type Show = Static<typeof showSchema>;

export interface ShowDocument {
  _id: string;
  cinemaId: string;
  movieTitle: string;
  startsAt: Date;
  price: number;
  isActive: boolean;
}

export interface DateRange {
  from: Date;
  to: Date;
}

export interface ShowsRepository {
  findActiveByCinema(cinemaId: string, range?: DateRange): Promise<ShowDocument[]>;
}

export interface ShowsService {
  listByCinema(cinemaId: string, date?: string): Promise<Show[]>;
}
