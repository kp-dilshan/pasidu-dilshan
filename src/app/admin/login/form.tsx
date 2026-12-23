'use client';
import { useActionState } from 'react';
import { signIn } from '../actions';

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, '');
  return <form action={action} className="admin-fields">
    <label>Email<input name="email" type="email" required autoComplete="username" maxLength={254} /></label>
    <label>Password<input name="password" type="password" required autoComplete="current-password" maxLength={256} /></label>
    <button disabled={pending}>{pending ? 'Signing in…' : 'Sign in'}</button>
    {state && <p role="alert">{state}</p>}
  </form>;
}
