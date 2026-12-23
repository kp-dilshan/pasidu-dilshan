import type { ShowcaseProject } from '../data/projects.ts';

export function filterProjects(items: readonly ShowcaseProject[], query: string, category: string, tag: string) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return items.filter((item) => item.publication === 'public' && (!category || item.category === category)
    && (!tag || item.tags.includes(tag))
    && terms.every((word) => [item.title, item.summary, item.category, ...item.tags].join(' ').toLowerCase().includes(word)));
}
