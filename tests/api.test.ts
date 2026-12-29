import type { FastifyInstance } from 'fastify';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';
import { loadEnv } from '../src/bootstrap/env.js';

// Read only. Needs a running MongoDB. No network port is opened.
describe('read APIs', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp({ ...loadEnv(), logLevel: 'silent' });
  });

  afterAll(async () => {
    await app?.close();
  });

  it.each([
    ['/health', 200],
    ['/api/v1/cities', 200],
    ['/api/v1/cities/no-such-city/cinemas', 404],
    ['/api/v1/cities/BAD_ID/cinemas', 400],
    ['/api/v1/cinemas/no-such-cinema/shows', 404],
    ['/api/v1/cinemas/no-such-cinema/shows?date=tomorrow', 400],
  ])('GET %s returns %i', async (url, status) => {
    const response = await app.inject({ method: 'GET', url });
    expect(response.statusCode).toBe(status);
  });
});
