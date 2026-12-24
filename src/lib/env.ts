export const env = {
  dbHost: process.env.DB_HOST ?? 'localhost',
  dbPort: Number(process.env.DB_PORT ?? '5432'),
  dbName: process.env.DB_NAME ?? 'mbaraya',
  dbUser: process.env.DB_USER ?? 'postgres',
  dbPassword: process.env.DB_PASSWORD ?? 'machado',
  dbSsl: process.env.DB_SSL === 'true',
  databaseUrl:
    process.env.DATABASE_URL ??
    `postgresql://${process.env.DB_USER ?? 'postgres'}:${process.env.DB_PASSWORD ?? 'machado'}@${process.env.DB_HOST ?? 'localhost'}:${process.env.DB_PORT ?? '5432'}/${process.env.DB_NAME ?? 'mbaraya'}`,
} as const;
