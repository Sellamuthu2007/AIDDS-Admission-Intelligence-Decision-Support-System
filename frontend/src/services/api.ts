import { getQueryString } from '@/services/mock-data';
import type {
  AnalyticsPayload,
  ApplicationsPayload,
  ApplicationsQuery,
  HodPayload,
  OverviewPayload,
  ReportsPayload,
  SeatAnalysisPayload,
  StudentProfile,
  StudentSearchPayload,
  StudentSearchQuery,
  SummaryPayload,
  TrendsPayload,
} from '@/types';

export class ApiError extends Error {
  status: number;
  code: string;

  constructor(message: string, status = 500, code = 'UNKNOWN_ERROR') {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    const message =
      body && typeof body === 'object' && 'message' in body
        ? String((body as { message: string }).message)
        : 'Something went wrong';
    const code =
      body && typeof body === 'object' && 'code' in body
        ? String((body as { code: string }).code)
        : 'UNKNOWN_ERROR';
    throw new ApiError(message, res.status, code);
  }
  return body as T;
}

export interface LoginResponse {
  user: import('@/types').User;
  token: string;
  expiresAt: string;
  remember: boolean;
}

export const api = {
  login: (email: string, password: string, remember: boolean) =>
    request<LoginResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, remember }),
    }),

  getOverview: (year?: string, round?: string) =>
    request<OverviewPayload>(`/api/overview${getQueryString({ academicYear: year, round })}`),

  getApplications: (q: ApplicationsQuery) =>
    request<ApplicationsPayload>(`/api/applications${getQueryString({ ...q })}`),

  getAnalytics: (filters: { academicYear?: string; round?: string; community?: string; gender?: string }) =>
    request<AnalyticsPayload>(`/api/analytics${getQueryString({ ...filters })}`),

  getSeats: (academicYear?: string, round?: string) =>
    request<SeatAnalysisPayload>(`/api/seats${getQueryString({ academicYear, round })}`),

  getTrends: (academicYear?: string, round?: string) =>
    request<TrendsPayload>(`/api/trends${getQueryString({ academicYear, round })}`),

  searchStudents: (q: StudentSearchQuery) =>
    request<StudentSearchPayload>(`/api/students${getQueryString({ ...q })}`),

  getStudent: (id: string) => request<StudentProfile>(`/api/students/${id}`),

  getReports: () => request<ReportsPayload>('/api/reports'),

  getHod: (academicYear?: string) =>
    request<HodPayload>(`/api/hod${getQueryString({ academicYear })}`),

  getSummary: (academicYear?: string) =>
    request<SummaryPayload>(`/api/summary${getQueryString({ academicYear })}`),
};
