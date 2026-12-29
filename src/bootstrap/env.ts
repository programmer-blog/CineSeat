export interface Env {
  host: string;
  port: number;
  logLevel: string;
  mongodbUri: string;
  mongodbDb: string;
  corsOrigin: string;
  telemetryEnabled: boolean;
}

export function loadEnv(source: NodeJS.ProcessEnv = process.env): Env {
  const port = Number(source.PORT ?? 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be a number from 1 to 65535');
  }

  return {
    host: source.HOST ?? '127.0.0.1',
    port,
    logLevel: source.LOG_LEVEL ?? 'info',
    mongodbUri: source.MONGODB_URI ?? 'mongodb://127.0.0.1:27017',
    mongodbDb: source.MONGODB_DB ?? 'bookmyshow',
    corsOrigin: source.CORS_ORIGIN ?? 'http://localhost:5173',
    telemetryEnabled: source.TELEMETRY_ENABLED === 'true',
  };
}
