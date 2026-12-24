import { Pool } from 'pg';
import { env } from '@/lib/env';

declare global {
  // eslint-disable-next-line no-var
  var __mbarayaPgPool: Pool | undefined;
}

export function getDbPool(): Pool {
  if (!globalThis.__mbarayaPgPool) {
    globalThis.__mbarayaPgPool = new Pool({
      host: env.dbHost,
      port: env.dbPort,
      database: env.dbName,
      user: env.dbUser,
      password: env.dbPassword,
      ssl: env.dbSsl ? { rejectUnauthorized: false } : false,
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
    });
  }

  return globalThis.__mbarayaPgPool;
}
