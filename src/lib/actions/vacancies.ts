'use server';

import { revalidatePath } from 'next/cache';
import {
  adminListApplications,
  applyToVacancy,
  createVacancy,
  setApplicationStatus,
  setVacancyStatus,
  type Answer,
  type ApplicationStatus,
  type CustomField,
} from '@/lib/server/vacancies';

export async function createVacancyAction(payload: {
  title: string;
  department?: string;
  location?: string;
  employment_type?: string;
  description: string;
  requirements?: string;
  custom_fields?: CustomField[];
}) {
  if (!payload.title?.trim() || !payload.description?.trim()) {
    return { ok: false as const, error: 'Title and description are required.' };
  }
  const res = await createVacancy(payload);
  if (res.ok) {
    revalidatePath('/careers');
    revalidatePath('/portal/admin/hiring');
  }
  return res;
}

export async function toggleVacancyAction(slug: string, status: 'open' | 'closed') {
  const res = await setVacancyStatus(slug, status);
  if (res.ok) {
    revalidatePath('/careers');
    revalidatePath(`/careers/${slug}`);
    revalidatePath('/portal/admin/hiring');
  }
  return res;
}

export async function listApplicationsAction(slug: string) {
  return adminListApplications(slug);
}

export async function setApplicationStatusAction(
  slug: string,
  id: number,
  status: ApplicationStatus,
) {
  const res = await setApplicationStatus(slug, id, status);
  if (res.ok) revalidatePath('/portal/admin/hiring');
  return res;
}

export async function applyVacancyAction(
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
) {
  if (!payload.name?.trim() || !payload.email?.includes('@')) {
    return { ok: false as const, error: 'Please provide your name and a valid email.' };
  }
  return applyToVacancy(slug, payload);
}
