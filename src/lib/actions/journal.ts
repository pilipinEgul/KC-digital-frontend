'use server';

import { revalidatePath } from 'next/cache';
import { createJournalEntry, type NewJournalInput } from '@/lib/server/journal';

export interface PostEntryResult {
  ok: boolean;
  error?: string;
}

/** Post a journal entry to the API, then refresh the journal + payroll pages. */
export async function createJournalEntryAction(input: NewJournalInput): Promise<PostEntryResult> {
  const result = await createJournalEntry(input);
  if (!result.ok) {
    const firstFieldError = result.errors ? Object.values(result.errors)[0]?.[0] : undefined;
    return { ok: false, error: firstFieldError ?? result.error ?? 'Could not post the entry.' };
  }
  revalidatePath('/portal/admin/journal');
  revalidatePath('/portal/admin/payroll');
  return { ok: true };
}
