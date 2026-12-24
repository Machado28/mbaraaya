import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  serverExternalPackages: ['pg', 'exceljs', '@prisma/client', '@prisma/adapter-pg'],
};

export default nextConfig;
