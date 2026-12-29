import { NotFoundError } from '../../shared/errors/not-found.error.js';
import type { CinemasRepository } from '../cinemas/cinemas.types.js';
import type { DateRange, ShowsRepository, ShowsService } from './shows.types.js';

const DAY_MS = 24 * 60 * 60 * 1000;

function utcDay(date: string): DateRange {
  const from = new Date(`${date}T00:00:00Z`);
  return { from, to: new Date(from.getTime() + DAY_MS) };
}

export function createShowsService(
  repository: ShowsRepository,
  cinemas: CinemasRepository,
): ShowsService {
  return {
    async listByCinema(cinemaId, date) {
      if (!(await cinemas.exists(cinemaId))) throw new NotFoundError('Cinema');

      const range = date ? utcDay(date) : undefined;
      const shows = await repository.findActiveByCinema(cinemaId, range);
      return shows.map(({ _id, movieTitle, startsAt, price }) => ({
        id: _id,
        cinemaId,
        movieTitle,
        startsAt: startsAt.toISOString(),
        price,
      }));
    },
  };
}
