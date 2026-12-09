import 'server-only';

const API_BASE = process.env.KC_API_URL ?? 'http://127.0.0.1:8000';
const ADMIN_TOKEN = process.env.ADMIN_API_TOKEN ?? '';

export interface CustomField {
  label: string;
  type: 'text' | 'textarea';
  required: boolean;
}

export interface Answer {
  label: string;
  value: string;
}

export type ApplicationStatus = 'new' | 'reviewing' | 'shortlisted' | 'hired' | 'rejected';

export interface Application {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  location: string | null;
  portfolio_url: string | null;
  facebook_url: string | null;
  resume_url: string | null;
  experience: string | null;
  expected_salary: string | null;
  available_from: string | null;
  message: string | null;
  answers: Answer[] | null;
  status: ApplicationStatus;
  created_at: string;
}

export interface Vacancy {
  id: number;
  title: string;
  slug: string;
  department: string | null;
  location: string;
  employment_type: string;
  description: string;
  /** Newline-separated requirement lines. */
  requirements: string | null;
  /** Admin-defined extra questions rendered on the apply form. */
  custom_fields: CustomField[] | null;
  status: 'open' | 'closed';
  applications_count?: number;
  created_at?: string;
}

/** Demo vacancies so careers pages render while the API is offline. */
const demoVacancies: Vacancy[] = [
  {
    id: 1,
    title: 'Social Media Manager',
    slug: 'social-media-manager-demo01',
    department: 'Marketing',
    location: 'Surallah HQ / Remote',
    employment_type: 'Full-time',
    description:
      'Own content calendars and daily storytelling for a portfolio of KC brand clients across Facebook, Instagram, and TikTok.',
    requirements:
      '1+ year social media management experience\nStrong copywriting in English & Filipino\nCanva / basic design skills\nComfortable with posting schedules & community management',
    custom_fields: null,
    status: 'open',
  },
  {
    id: 2,
    title: 'Video Editor (Reels & TikTok)',
    slug: 'video-editor-demo02',
    department: 'Production',
    location: 'Remote',
    employment_type: 'Project-based',
    description:
      'Cut scroll-stopping short-form video for creator campaigns and client ads — hooks, captions, sound design.',
    requirements:
      'Portfolio of short-form edits\nCapCut / Premiere proficiency\nFast turnaround discipline',
    custom_fields: null,
    status: 'open',
  },
];

const json = { 'Content-Type': 'application/json', Accept: 'application/json' };

export async function listOpenVacancies(): Promise<{ vacancies: Vacancy[]; live: boolean }> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/vacancies`, {
      headers: json,
      cache: 'no-store',
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) throw new Error(String(res.status));
    const body = (await res.json()) as { data: Vacancy[] };
    return { vacancies: body.data, live: true };
  } catch {
    return { vacancies: demoVacancies, live: false };
  }
}

export async function getVacancy(slug: string): Promise<{ vacancy: Vacancy | null; live: boolean }> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/vacancies/${encodeURIComponent(slug)}`, {
      headers: json,
      cache: 'no-store',
      signal: AbortSignal.timeout(6000),
    });
    if (res.status === 404) return { vacancy: null, live: true };
    if (!res.ok) throw new Error(String(res.status));
    const body = (await res.json()) as { data: Vacancy };
    return { vacancy: body.data, live: true };
  } catch {
    return { vacancy: demoVacancies.find((v) => v.slug === slug) ?? null, live: false };
  }
}

export async function adminListVacancies(): Promise<{ vacancies: Vacancy[]; live: boolean }> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/admin/vacancies`, {
      headers: { ...json, 'X-Admin-Token': ADMIN_TOKEN },
      cache: 'no-store',
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) throw new Error(String(res.status));
    const body = (await res.json()) as { data: Vacancy[] };
    return { vacancies: body.data, live: true };
  } catch {
    return {
      vacancies: demoVacancies.map((v) => ({ ...v, applications_count: 0 })),
      live: false,
    };
  }
}

type WriteResult = { ok: boolean; error?: string; vacancy?: Vacancy };

/** Writes fail honestly when the API is unreachable (no fake success). */
async function adminWrite(path: string, method: string, payload?: unknown): Promise<WriteResult> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/admin/${path}`, {
      method,
      headers: { ...json, 'X-Admin-Token': ADMIN_TOKEN },
      body: payload ? JSON.stringify(payload) : undefined,
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    const body = (await res.json().catch(() => null)) as
      | { data?: Vacancy; message?: string }
      | null;
    if (res.ok) return { ok: true, vacancy: body?.data };
    return { ok: false, error: body?.message ?? `Request failed (${res.status}).` };
  } catch {
    return { ok: false, error: 'The hiring API is unreachable right now.' };
  }
}

export const createVacancy = (payload: {
  title: string;
  department?: string;
  location?: string;
  employment_type?: string;
  description: string;
  requirements?: string;
  custom_fields?: CustomField[];
}) => adminWrite('vacancies', 'POST', payload);

export const setVacancyStatus = (slug: string, status: 'open' | 'closed') =>
  adminWrite(`vacancies/${encodeURIComponent(slug)}`, 'PATCH', { status });

/** Admin: list applications for a vacancy. */
export async function adminListApplications(
  slug: string,
): Promise<{ applications: Application[]; error?: string }> {
  try {
    const res = await fetch(
      `${API_BASE}/api/v1/admin/vacancies/${encodeURIComponent(slug)}/applications`,
      {
        headers: { ...json, 'X-Admin-Token': ADMIN_TOKEN },
        cache: 'no-store',
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!res.ok) throw new Error(String(res.status));
    const body = (await res.json()) as { data: Application[] };
    return { applications: body.data };
  } catch {
    return { applications: [], error: 'Could not load applicants (is the API running?).' };
  }
}

/** Admin: move an application through the pipeline. */
export async function setApplicationStatus(
  slug: string,
  id: number,
  status: ApplicationStatus,
): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(
      `${API_BASE}/api/v1/admin/vacancies/${encodeURIComponent(slug)}/applications/${id}`,
      {
        method: 'PATCH',
        headers: { ...json, 'X-Admin-Token': ADMIN_TOKEN },
        body: JSON.stringify({ status }),
        cache: 'no-store',
        signal: AbortSignal.timeout(8000),
      },
    );
    if (res.ok) return { ok: true };
    return { ok: false, error: `Update failed (${res.status}).` };
  } catch {
    return { ok: false, error: 'The hiring API is unreachable right now.' };
  }
}

export async function applyToVacancy(
  slug: string,
  payload: {
    name: string;
    email: string;
    phone?: string;
    location?: string;
    portfolio_url?: string;
    facebook_url?: string;
    resume_url?: string;
    experience?: string;
    expected_salary?: string;
    available_from?: string;
    message?: string;
    answers?: Answer[];
  },
): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(
      `${API_BASE}/api/v1/vacancies/${encodeURIComponent(slug)}/applications`,
      {
        method: 'POST',
        headers: json,
        body: JSON.stringify(payload),
        cache: 'no-store',
        signal: AbortSignal.timeout(8000),
      },
    );
    if (res.status === 201) return { ok: true };
    const body = (await res.json().catch(() => null)) as { message?: string } | null;
    return { ok: false, error: body?.message ?? `Application failed (${res.status}).` };
  } catch {
    return {
      ok: false,
      error:
        'Applications are temporarily unavailable. Please try again shortly or email kcdigitalmarketingservices@gmail.com.',
    };
  }
}
