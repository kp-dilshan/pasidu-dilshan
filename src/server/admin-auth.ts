import 'server-only';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function adminClient() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  const store = await cookies();
  return createServerClient(url, key, {
    cookieOptions: { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' },
    global: { fetch: (input, init) => fetch(input, { ...init, cache: 'no-store', signal: init?.signal ?? AbortSignal.timeout(10000) }) },
    cookies: {
      getAll: () => store.getAll(),
      setAll(values) {
        try {
          for (const { name, value, options } of values) store.set(name, value, options);
        } catch {
          // The admin proxy handles refresh when rendering a Server Component.
        }
      },
    },
  });
}

export async function ownerSession() {
  try {
    const client = await adminClient();
    if (!client) return null;
    const { data: { user }, error } = await client.auth.getUser();
    if (error || !user) return null;
    const owner = await client.rpc('is_portfolio_owner');
    return !owner.error && owner.data === true ? { client, user } : null;
  } catch {
    return null;
  }
}
