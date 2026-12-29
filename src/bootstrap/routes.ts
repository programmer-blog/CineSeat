import type { FastifyInstance } from 'fastify';
import type { Db } from 'mongodb';
import { createCinemasRepository } from '../modules/cinemas/cinemas.repository.js';
import { cinemasRoutes } from '../modules/cinemas/cinemas.routes.js';
import { createCinemasService } from '../modules/cinemas/cinemas.service.js';
import { createCitiesRepository } from '../modules/cities/cities.repository.js';
import { citiesRoutes } from '../modules/cities/cities.routes.js';
import { createCitiesService } from '../modules/cities/cities.service.js';
import { createShowsRepository } from '../modules/shows/shows.repository.js';
import { showsRoutes } from '../modules/shows/shows.routes.js';
import { createShowsService } from '../modules/shows/shows.service.js';

export async function setupRoutes(app: FastifyInstance, db: Db): Promise<void> {
  const cities = createCitiesRepository(db);
  const cinemas = createCinemasRepository(db);
  const shows = createShowsRepository(db);
  const prefix = '/api/v1';

  app.get('/health', async () => ({ status: 'ok' }));

  await app.register(citiesRoutes(createCitiesService(cities)), { prefix });
  await app.register(cinemasRoutes(createCinemasService(cinemas, cities)), { prefix });
  await app.register(showsRoutes(createShowsService(shows, cinemas)), { prefix });
}
