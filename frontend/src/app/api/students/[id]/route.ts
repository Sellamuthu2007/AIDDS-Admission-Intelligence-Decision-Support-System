import { NextRequest } from 'next/server';
import { fail, ok, simulateLatency } from '@/lib/http';
import { getStudentById, buildStudentProfile } from '@/services/analytics';

export const runtime = 'nodejs';

export async function GET(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> },
) {
  await simulateLatency(200);
  const { id } = await ctx.params;
  const student = getStudentById(id);
  if (!student) return fail('Student not found', 404, 'NOT_FOUND');
  return ok(buildStudentProfile(student));
}
