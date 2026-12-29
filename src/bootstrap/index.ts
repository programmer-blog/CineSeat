import type { FastifyInstance } from 'fastify';
import { setupCors } from './cors.js';
import type { Env } from './env.js';
import { setupErrorHandler } from './error-handler.js';
import { setupHelmet } from './helmet.js';
import { setupMongodb } from './mongodb.js';
import { setupRoutes } from './routes.js';
import { setupSwagger } from './swagger.js';
import { setupTelemetry } from './telemetry.js';

// Order matters. Routes come last.
export async function bootstrap(app: FastifyInstance, env: Env): Promise<void> {
  setupTelemetry(app, env);
  await setupHelmet(app);
  await setupCors(app, env);
  await setupSwagger(app);
  setupErrorHandler(app);
  const db = await setupMongodb(app, env);
  await setupRoutes(app, db);
}
