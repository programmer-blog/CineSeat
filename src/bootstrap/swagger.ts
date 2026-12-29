import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import type { FastifyInstance } from 'fastify';

// Must run before the routes are registered, so it can collect them.
export async function setupSwagger(app: FastifyInstance): Promise<void> {
  await app.register(swagger, {
    openapi: { info: { title: 'bookmyshow API', version: '0.1.0' } },
  });
  await app.register(swaggerUi, { routePrefix: '/docs', staticCSP: true });
}
