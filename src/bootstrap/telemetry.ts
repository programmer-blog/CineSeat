import type { FastifyInstance } from 'fastify';
import type { Env } from './env.js';

// Off by default. No exporter is set up, so nothing is sent anywhere.
// A real exporter must load before Fastify and MongoDB (node --import).
export function setupTelemetry(app: FastifyInstance, env: Env): void {
  if (env.telemetryEnabled) {
    app.log.warn('TELEMETRY_ENABLED is true, but telemetry is not implemented yet');
  }
}
