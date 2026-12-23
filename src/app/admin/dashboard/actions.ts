'use server';
import { revalidatePath } from 'next/cache';
import { ownerSession } from '@/server/admin-auth';
import { adminValues, isAdminTable, keyFields } from '@/lib/admin-content';

export type AdminResult = { message: string; ok: boolean };

export async function mutate(_previous: AdminResult, form: FormData): Promise<AdminResult> {
  const session = await ownerSession();
  if (!session) return { ok: false, message: 'Owner access is required. Sign in again.' };
  const table = String(form.get('table') ?? '');
  const operation = String(form.get('operation') ?? 'save');
  const editing = form.get('editing') === 'yes';
  if (!isAdminTable(table) || !['save','delete'].includes(operation) || (!editing && (operation === 'delete' || table === 'inquiries'))) return { ok: false, message: 'Invalid operation.' };
  const keys = Object.fromEntries(keyFields(table).map((key) => [key, String(form.get('key_' + key) ?? '')]));
  if (editing && Object.values(keys).some((key) => !key || key.length > 100)) return { ok: false, message: 'Invalid record.' };
  try {
    const relation = session.client.from(table);
    const result = operation === 'delete'
      ? await relation.delete().match(keys).select(keyFields(table).join(','))
      : editing
        ? await relation.update(adminValues(table, form, true)).match(keys).select(keyFields(table).join(','))
        : await relation.insert(adminValues(table, form, false)).select(keyFields(table).join(','));
    if (result.error || result.data?.length !== 1) {
      return { ok: false, message: result.error?.code === '23503' ? 'This record has linked content. Check its references first.'
        : result.error?.code === '23505' ? 'This ID or slug already exists.' : 'The database did not save the change.' };
    }
    revalidatePath('/admin/dashboard');
    if (table !== 'inquiries') revalidatePath('/', 'layout');
    return { ok: true, message: operation === 'delete' ? 'Record deleted.' : 'Changes saved.' };
  } catch (error) {
    return { ok: false, message: error instanceof Error ? error.message : 'The record could not be saved.' };
  }
}
