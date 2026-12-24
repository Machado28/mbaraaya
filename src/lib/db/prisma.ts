import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { getDbPool } from './pool';

declare global {
  // eslint-disable-next-line no-var
  var __mbarayaPrisma: PrismaClient | undefined;
}

function createPrismaClient(): PrismaClient {
  const adapter = new PrismaPg(getDbPool());
  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  });
}

export const prisma: PrismaClient =
  globalThis.__mbarayaPrisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalThis.__mbarayaPrisma = prisma;
}
