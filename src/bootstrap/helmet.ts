import helmet from '@fastify/helmet';
import type { FastifyInstance } from 'fastify';

export async function setupHelmet(app: FastifyInstance): Promise<void> {
  await app.register(helmet);
}
