import { NextResponse } from 'next/server';
import { checkDatabaseHealth } from '@/lib/db';

export const runtime = 'nodejs';

export async function GET() {
  const health = await checkDatabaseHealth();
  return NextResponse.json(health, { status: health.ok ? 200 : 503 });
}
