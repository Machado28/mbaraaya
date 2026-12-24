import type { PoolClient, QueryResult, QueryResultRow } from 'pg';
import { getDbPool } from './pool';
import { prisma } from './prisma';

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[],
): Promise<QueryResult<T>> {
  return getDbPool().query<T>(text, params);
}

export async function withTransaction<T>(
  handler: (client: PoolClient) => Promise<T>,
): Promise<T> {
  const client = await getDbPool().connect();
  try {
    await client.query('BEGIN');
    const result = await handler(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

export async function checkDatabaseHealth(): Promise<{
  ok: boolean;
  database: string;
  version?: string;
  error?: string;
}> {
  try {
    const rows = await prisma.$queryRaw<
      Array<{ current_database: string; version: string }>
    >`SELECT current_database(), version()`;
    const row = rows[0];
    return {
      ok: true,
      database: row.current_database,
      version: row.version,
    };
  } catch (error) {
    return {
      ok: false,
      database: process.env.DB_NAME ?? 'mbaraya',
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

export { getDbPool } from './pool';
export { prisma } from './prisma';
