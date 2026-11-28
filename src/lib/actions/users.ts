'use server';

import { revalidatePath } from 'next/cache';
import { createUser, updateUser, deleteUser } from '@/lib/server/users';

const USERS_PATH = '/portal/admin/users';

export interface CreateUserState {
  ok?: boolean;
  error?: string;
}

/** Create a user (used with useActionState in the create form). */
export async function createUserAction(
  _prev: CreateUserState,
  formData: FormData,
): Promise<CreateUserState> {
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  const role = String(formData.get('role') ?? '');

  if (!name || !email || !password || !role) {
    return { error: 'All fields are required.' };
  }

  const result = await createUser({ name, email, password, role });
  if (!result.ok) {
    const firstFieldError = result.errors ? Object.values(result.errors)[0]?.[0] : undefined;
    return { error: firstFieldError ?? result.error ?? 'Could not create the user.' };
  }

  revalidatePath(USERS_PATH);
  return { ok: true };
}

/** Update a user's role and/or active status (plain row-action form). */
export async function updateUserAction(formData: FormData): Promise<void> {
  const id = String(formData.get('id') ?? '');
  if (!id) return;

  const patch: { role?: string; is_active?: boolean } = {};
  const role = formData.get('role');
  if (role) patch.role = String(role);
  const isActive = formData.get('is_active');
  if (isActive !== null) patch.is_active = String(isActive) === '1';

  await updateUser(id, patch);
  revalidatePath(USERS_PATH);
}

/** Delete (soft) a user (plain row-action form). */
export async function deleteUserAction(formData: FormData): Promise<void> {
  const id = String(formData.get('id') ?? '');
  if (!id) return;
  await deleteUser(id);
  revalidatePath(USERS_PATH);
}
