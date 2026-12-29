import Fastify, { type FastifyInstance } from 'fastify';
import { bootstrap } from './bootstrap/index.js';
import type { Env } from './bootstrap/env.js';
import { loggerOptions } from './bootstrap/logger.js';

export async function buildApp(env: Env): Promise<FastifyInstance> {
  const app = Fastify({ logger: loggerOptions(env) });
  await bootstrap(app, env);
  return app;
}
