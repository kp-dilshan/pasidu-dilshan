import 'server-only';
import { githubResponse } from '@/lib/github-response';

const base = 'https://api.github.com/users/kp-dilshan';
export interface GithubProfile { login: string; name: string | null; bio: string | null; followers: number; public_repos: number }
export interface GithubRepo { id: number; name: string; description: string | null; language: string | null; html_url: string; stargazers_count: number; forks_count: number; fork: boolean; archived: boolean }
export interface GithubEvent { id: string; type: string; repo: { name: string }; created_at: string; public: boolean }

export async function githubPublic<T>(suffix = ''): Promise<T|null> {
  return githubResponse<T>(() => fetch(base + suffix, {
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(5000),
      headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
  }));
}
