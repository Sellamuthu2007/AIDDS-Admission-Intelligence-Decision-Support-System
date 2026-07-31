import { NextRequest } from 'next/server';
import { ok, simulateLatency } from '@/lib/http';
import { getSummary } from '@/services/analytics';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  await simulateLatency();
  const year = req.nextUrl.searchParams.get('academicYear') ?? undefined;
  return ok(getSummary(year));
}
