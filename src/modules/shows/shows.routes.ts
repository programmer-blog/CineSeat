import type { FastifyPluginAsyncTypebox } from '@fastify/type-provider-typebox';
import { listShowsSchema } from './shows.schema.js';
import type { ShowsService } from './shows.types.js';

export function showsRoutes(service: ShowsService): FastifyPluginAsyncTypebox {
  return async (app) => {
    app.get('/cinemas/:cinemaId/shows', { schema: listShowsSchema }, (request) =>
      service.listByCinema(request.params.cinemaId, request.query.date),
    );
  };
}
