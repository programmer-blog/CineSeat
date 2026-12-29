import type { FastifyError, FastifyInstance } from 'fastify';

export function setupErrorHandler(app: FastifyInstance): void {
  app.setErrorHandler((error: FastifyError, request, reply) => {
    const statusCode = error.statusCode ?? 500;

    if (statusCode >= 500) {
      request.log.error(error);
      return reply.status(statusCode).send({ message: 'Internal server error' });
    }

    return reply.status(statusCode).send({ message: error.message });
  });
}
