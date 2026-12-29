import type { CitiesRepository, CitiesService } from './cities.types.js';

export function createCitiesService(repository: CitiesRepository): CitiesService {
  return {
    async list() {
      const cities = await repository.findActive();
      return cities.map((city) => ({ id: city._id, name: city.name }));
    },
  };
}
