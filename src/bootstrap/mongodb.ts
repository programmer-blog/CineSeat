import type { FastifyInstance } from 'fastify';
import { MongoClient, type Db } from 'mongodb';
import type { Env } from './env.js';

export async function setupMongodb(app: FastifyInstance, env: Env): Promise<Db> {
  const client = new MongoClient(env.mongodbUri, { serverSelectionTimeoutMS: 5000 });
  await client.connect();
  app.addHook('onClose', async () => {
    await client.close();
  });
  return client.db(env.mongodbDb);
}
