import { ok, simulateLatency } from '@/lib/http';
import { getReports } from '@/services/analytics';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  await simulateLatency();
  return ok(getReports());
}
