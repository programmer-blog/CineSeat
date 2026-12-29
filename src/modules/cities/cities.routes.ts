import type { FastifyPluginAsyncTypebox } from '@fastify/type-provider-typebox';
import { listCitiesSchema } from './cities.schema.js';
import type { CitiesService } from './cities.types.js';

export function citiesRoutes(service: CitiesService): FastifyPluginAsyncTypebox {
  return async (app) => {
    app.get('/cities', { schema: listCitiesSchema }, () => service.list());
  };
}
