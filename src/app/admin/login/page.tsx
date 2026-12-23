import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ownerSession } from '@/server/admin-auth';
import { LoginForm } from './form';

export default async function AdminLogin() {
  if (await ownerSession()) redirect('/admin/dashboard');
  return <main id="main-content" className="admin-login">
    <Link href="/">← Portfolio</Link>
    <div className="admin-panel"><h1>Portfolio sign in</h1><p>Sign in with your portfolio owner account.</p><LoginForm /></div>
  </main>;
}
