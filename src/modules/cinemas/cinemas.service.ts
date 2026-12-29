import { NotFoundError } from '../../shared/errors/not-found.error.js';
import type { CitiesRepository } from '../cities/cities.types.js';
import type { CinemasRepository, CinemasService } from './cinemas.types.js';

export function createCinemasService(
  repository: CinemasRepository,
  cities: CitiesRepository,
): CinemasService {
  return {
    async listByCity(cityId) {
      if (!(await cities.exists(cityId))) throw new NotFoundError('City');

      const cinemas = await repository.findActiveByCity(cityId);
      return cinemas.map(({ _id, name, address }) => ({ id: _id, cityId, name, address }));
    },
  };
}
