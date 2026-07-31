import type { AuthSession, Role, User } from '@/types';
import { hashSeed, mulberry32 } from '@/utils/random';

interface MockUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  title: string;
}

const MOCK_USERS: MockUser[] = [
  {
    id: 'usr-ahod-01',
    name: 'R. Kavitha',
    email: 'ahod@cit.edu',
    password: 'ahod123',
    role: 'AHOD',
    title: 'Assistant Head of Department',
  },
  {
    id: 'usr-hod-01',
    name: 'Dr. S. Murugan',
    email: 'hod@cit.edu',
    password: 'hod123',
    role: 'HOD',
    title: 'Head of Department',
  },
];

export function findUser(email: string, password: string): User | null {
  const found = MOCK_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!found) return null;

  const rand = mulberry32(hashSeed('avatar', found.id));
  const palette = ['#6366f1', '#0ea5e9', '#10b981', '#f59e0b', '#8b5cf6', '#f43f5e'];
  const initials = found.name
    .replace(/^Dr\.\s+/, '')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return {
    id: found.id,
    name: found.name,
    email: found.email,
    role: found.role,
    department: 'Computer Science Engineering',
    title: found.title,
    initials,
    avatarColor: palette[Math.floor(rand() * palette.length)],
  };
}

export function issueToken(user: User): string {
  const payload = {
    sub: user.id,
    role: user.role,
    name: user.name,
    iat: Date.now(),
    exp: Date.now() + 12 * 3600 * 1000,
  };
  return Buffer.from(JSON.stringify(payload)).toString('base64url');
}

export function decodeToken(token: string): { sub: string; role: Role; name: string } | null {
  try {
    const payload = JSON.parse(Buffer.from(token, 'base64url').toString());
    if (!payload.exp || payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export function createSession(user: User): AuthSession {
  return {
    user,
    token: issueToken(user),
    expiresAt: new Date(Date.now() + 12 * 3600 * 1000).toISOString(),
  };
}
