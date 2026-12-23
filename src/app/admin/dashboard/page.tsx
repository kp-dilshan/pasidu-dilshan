import Link from 'next/link';
import { redirect } from 'next/navigation';
import { signOut } from '../actions';
import { ownerSession } from '@/server/admin-auth';
import { adminSchema, adminTables, inquiryStatuses, isAdminTable } from '@/lib/admin-content';
import { Editor, UploadPanel } from './editor';

type DashboardQuery = { tab?: string; page?: string; q?: string; status?: string };
export default async function Dashboard({ searchParams }: { searchParams: Promise<DashboardQuery> }) {
  const session = await ownerSession();
  if (!session) redirect('/admin/login');
  const query = await searchParams;
  const tab = typeof query.tab === 'string' ? query.tab : '';
  const { client, user } = session;
  return <div className="admin-shell">
    <aside><details className="admin-nav" open><summary>Dashboard navigation</summary><nav aria-label="Admin">
      <Link href="/admin/dashboard" aria-current={!tab ? 'page' : undefined}>Overview</Link>
      {adminTables.map((table) => <Link key={table} aria-current={tab === table ? 'page' : undefined} href={`?tab=${table}`}>{adminSchema(table).label}</Link>)}
      <Link aria-current={tab === 'uploads' ? 'page' : undefined} href="?tab=uploads">File uploads</Link>
    </nav></details></aside>
    <main id="main-content" className="admin-main">
      <header className="admin-top"><Link href="/">View portfolio ↗</Link><details><summary>Owner account</summary><p>{user.email}</p><form action={signOut}><button>Sign out</button></form></details></header>
      {isAdminTable(tab) ? <Records tab={tab} client={client} query={query} /> : tab === 'uploads' ? <UploadPanel /> : <Overview client={client} />}
    </main>
  </div>;
}

type Client = NonNullable<Awaited<ReturnType<typeof ownerSession>>>['client'];
async function Records({ tab, client, query }: { tab: (typeof adminTables)[number]; client: Client; query: DashboardQuery }) {
  const key = tab === 'inquiries' ? 'created_at' : 'sort_order';
  const page = Math.min(10000,Math.max(1,Number.parseInt(query.page ?? '',10) || 1));
  const size = 100;
  const status = inquiryStatuses.find((entry) => entry === query.status) ?? '';
  const search = typeof query.q === 'string' ? query.q.trim().slice(0,120) : '';
  let request = client.from(tab).select('*',{ count:'exact' }).order(key,{ ascending: tab !== 'inquiries' });
  if (tab === 'inquiries' && status) request = request.eq('status',status);
  if (tab === 'inquiries' && search) {
    const pattern = JSON.stringify('%' + search.replace(/[\\_%]/g,'\\$&') + '%');
    request = request.or(['sender_name','email','description','project_type'].map((column) => column + '.ilike.' + pattern).join(','));
  }
  const result = await request.range((page-1)*size,page*size-1);
  const pageUrl = (value: number) => '?' + new URLSearchParams({ tab, page:String(value), ...(search ? {q:search} : {}), ...(status ? {status} : {}) });
  const pages = Math.max(1,Math.ceil((result.count ?? 0)/size));
  return <><h1>{adminSchema(tab).label}</h1>
    {tab === 'inquiries' && <form action="/admin/dashboard" className="admin-panel admin-actions">
      <input type="hidden" name="tab" value="inquiries" />
      <label>Search inquiries <input name="q" type="search" defaultValue={search} maxLength={120} /></label>
      <label>Status <select name="status" defaultValue={status}><option value="">All</option>{inquiryStatuses.map((item) => <option key={item}>{item}</option>)}</select></label>
      <button>Filter inquiries</button>
    </form>}
    {result.error
    ? <p role="alert">Could not load records. Check the database setup and try again.</p>
    : <Editor key={tab + ':' + page + ':' + status + ':' + search} table={tab} rows={result.data} />}
    {pages > 1 && <nav className="admin-actions" aria-label="Record pages">
      {page > 1 && <Link href={pageUrl(page-1)}>Previous</Link>}<span>Page {page} of {pages}</span>{page < pages && <Link href={pageUrl(page+1)}>Next</Link>}
    </nav>}
  </>;
}

async function Overview({ client }: { client: Client }) {
  const count = (table: string) => client.from(table).select('*', { count: 'exact', head: true });
  const labels = ['Published projects', 'Draft projects', 'Certificates', 'Skills', 'New inquiries', 'Total inquiries'];
  const [stats, recent] = await Promise.all([
    Promise.all([count('projects').eq('publication','published'), count('projects').eq('publication','draft'),
      count('certificates'), count('skills'), count('inquiries').eq('status','new'), count('inquiries')]),
    Promise.all(adminTables.filter((table) => table !== 'inquiries').map(async (table) => ({
      table, ...(await client.from(table).select('*').order('updated_at', { ascending: false }).limit(3)),
    }))),
  ]);
  const items = recent.flatMap(({ table, data }) => (data ?? []).map((row) => ({ table, row })))
    .sort((a,b) => String(b.row.updated_at).localeCompare(String(a.row.updated_at))).slice(0,6);
  return <><h1>Portfolio overview</h1><div className="admin-stats">{labels.map((label,index) =>
    <div className="admin-panel" key={label}><span>{label}</span><strong>{stats[index].error ? 'Unavailable' : stats[index].count ?? 'Unavailable'}</strong></div>)}</div>
    <section className="admin-panel"><h2>Recent content updates</h2>{recent.some((entry) => entry.error) && <p role="status">Some content could not be loaded.</p>}
      {items.length ? <ul>{items.map(({ table,row }) => <li key={table + ':' + (row.id ?? row.project_id + ':' + row.skill_id)}>
        <Link href={`?tab=${table}`}>{String(row.title ?? row.name ?? row.display_name ?? row.id ?? row.skill_id)}</Link> · <time dateTime={row.updated_at}>{String(row.updated_at).slice(0,10)}</time>
      </li>)}</ul> : <p>No recent updates.</p>}
    </section></>;
}
