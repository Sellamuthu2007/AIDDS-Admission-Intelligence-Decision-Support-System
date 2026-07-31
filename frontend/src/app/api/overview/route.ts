import { NextRequest } from 'next/server';
import { ok, simulateLatency } from '@/lib/http';
import { getOverview } from '@/services/analytics';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  await simulateLatency();
  const sp = req.nextUrl.searchParams;
  const year = sp.get('academicYear') ?? undefined;
  const round = sp.get('round') ?? undefined;
  return ok(getOverview(year, round));
}
