'use server';
import { redirect } from 'next/navigation';
import { adminClient } from '@/server/admin-auth';

export async function signIn(_previous: string, form: FormData) {
  const email = form.get('email');
  const password = form.get('password');
  if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password || email.length > 254 || password.length > 256) {
    return 'Enter your email and password.';
  }
  try {
    const client = await adminClient();
    if (!client) return 'Authentication is unavailable. Check the server configuration.';
    const { error } = await client.auth.signInWithPassword({ email: email.trim(), password });
    if (error) return 'Could not sign in. Check your credentials or try again later.';
    const owner = await client.rpc('is_portfolio_owner');
    if (owner.error || owner.data !== true) {
      await client.auth.signOut({ scope: 'local' });
      return 'This account cannot access the dashboard.';
    }
  } catch {
    return 'Authentication is unavailable. Try again later.';
  }
  redirect('/admin/dashboard');
}

export async function signOut() {
  const client = await adminClient();
  await client?.auth.signOut({ scope: 'local' });
  redirect('/admin/login');
}
