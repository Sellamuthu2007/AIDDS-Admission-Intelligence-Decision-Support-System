import { NextRequest } from 'next/server';
import { ok, simulateLatency } from '@/lib/http';
import { searchStudents } from '@/services/analytics';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  await simulateLatency();
  const sp = req.nextUrl.searchParams;
  const params: Record<string, string> = {};
  for (const key of [
    'page',
    'pageSize',
    'sortBy',
    'sortDir',
    'search',
    'district',
    'community',
    'status',
    'gender',
  ]) {
    const value = sp.get(key);
    if (value) params[key] = value;
  }
  return ok(searchStudents(params));
}
