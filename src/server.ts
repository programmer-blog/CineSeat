import { buildApp } from './app.js';
import { loadEnv } from './bootstrap/env.js';

const env = loadEnv();
const app = await buildApp(env);

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, () => {
    void app.close();
  });
}

await app.listen({ host: env.host, port: env.port });
