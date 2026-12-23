import { connection } from 'next/server';
import { SmartRoute } from '@/components/ui/smart-route';
import { T } from '@/components/ui/language';
import { githubUrl } from '@/lib/business-card';
import { githubPublic, type GithubEvent, type GithubProfile, type GithubRepo } from '@/server/github';

export const metadata = { title: 'GitHub Activity | Pasidu Dilshan' };
const actions: Record<string,string> = { PushEvent: 'Push', CreateEvent: 'Created', IssuesEvent: 'Issue activity', PullRequestEvent: 'Pull request activity', ReleaseEvent: 'Release' };

export default async function GithubPage() {
  await connection();
  const [account, repoData, eventData] = await Promise.all([
    githubPublic<GithubProfile>(),
    githubPublic<GithubRepo[]>('/repos?type=owner&sort=updated&per_page=12'),
    githubPublic<GithubEvent[]>('/events/public?per_page=15'),
  ]);
  const repositories = repoData?.filter((repo) => !repo.fork && !repo.archived).slice(0,6);
  const events = eventData?.filter((event) => event.public && Object.hasOwn(actions,event.type)).slice(0,5);
  return <SmartRoute>
    <header className="project-route-heading"><h1><T>GitHub Activity</T></h1>
      {account && <><p>{account.name ?? account.login} · @{account.login}</p>
        {account.bio && <p>{account.bio}</p>}
        <p>{account.public_repos} <T>public repositories</T> · {account.followers} <T>followers</T></p></>}
      <a className="button button-secondary" href={githubUrl}><T>Open GitHub profile</T></a>
    </header>
    <section className="case-gallery">
      <h2><T>Recent repositories</T></h2>
      <div className="explorer-grid">{repositories?.map((repo) => <article className="surface explorer-group" key={repo.id}>
        <h3><a href={repo.html_url}>{repo.name}</a></h3>
        {repo.description && <p>{repo.description}</p>}
        <p>{repo.language && <>{repo.language} · </>}{repo.stargazers_count} <T>stars</T> · {repo.forks_count} <T>forks</T></p>
      </article>)}</div>
      {!repositories?.length && <p><T>{repoData ? 'No repositories to display.' : 'GitHub data is temporarily unavailable.'}</T></p>}
    </section>
    <section className="case-gallery">
      <h2><T>Recent public activity</T></h2>
      {events?.length ? <ul>{events.map((event) => <li key={event.id}>
        <time dateTime={event.created_at}>{event.created_at.slice(0,10)}</time> · <T>{actions[event.type]}</T> · <a href={`https://github.com/${event.repo.name}`}>{event.repo.name}</a>
      </li>)}</ul> : <p><T>{eventData ? 'No recent public activity to display.' : 'Public activity is temporarily unavailable.'}</T></p>}
    </section>
  </SmartRoute>;
}
