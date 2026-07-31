import { NextRequest } from 'next/server';
import { fail, ok, simulateLatency } from '@/lib/http';
import { createSession, findUser } from '@/services/auth';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  await simulateLatency(650);
  let body: { email?: string; password?: string; remember?: boolean };
  try {
    body = await req.json();
  } catch {
    return fail('Invalid request body', 400, 'INVALID_BODY');
  }

  const email = body.email?.trim().toLowerCase();
  const password = body.password ?? '';

  if (!email || !password) {
    return fail('Email and password are required', 422, 'VALIDATION_ERROR');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return fail('Enter a valid email address', 422, 'VALIDATION_ERROR');
  }

  const user = findUser(email, password);
  if (!user) {
    return fail('Invalid email or password', 401, 'INVALID_CREDENTIALS');
  }

  const session = createSession(user);
  return ok({ ...session, remember: body.remember ?? false });
}
