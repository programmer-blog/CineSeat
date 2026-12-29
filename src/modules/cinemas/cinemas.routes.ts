import type { FastifyPluginAsyncTypebox } from '@fastify/type-provider-typebox';
import { listCinemasSchema } from './cinemas.schema.js';
import type { CinemasService } from './cinemas.types.js';

export function cinemasRoutes(service: CinemasService): FastifyPluginAsyncTypebox {
  return async (app) => {
    app.get('/cities/:cityId/cinemas', { schema: listCinemasSchema }, (request) =>
      service.listByCity(request.params.cityId),
    );
  };
}
