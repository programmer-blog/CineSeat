import cors from '@fastify/cors';
import type { FastifyInstance } from 'fastify';
import type { Env } from './env.js';

export async function setupCors(app: FastifyInstance, env: Env): Promise<void> {
  await app.register(cors, { origin: env.corsOrigin });
}
