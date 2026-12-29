import type { FastifyServerOptions } from 'fastify';
import type { Env } from './env.js';

export function loggerOptions(env: Env): FastifyServerOptions['logger'] {
  return { level: env.logLevel };
}
