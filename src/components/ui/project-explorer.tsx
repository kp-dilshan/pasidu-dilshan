'use client';

import { T, useTranslate } from '@/components/ui/language';


import { useState } from 'react';
import { ShowcaseCard } from './showcase-card';
import type { ShowcaseProject } from '@/data/projects';
import { filterProjects } from '@/lib/projects';

export function ProjectExplorer({ items, categories }: { items: readonly ShowcaseProject[]; categories: readonly string[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [tag, setTag] = useState('');
  const t = useTranslate();
  const tags = [...new Set(items.filter((item) => !category || item.category === category).flatMap((item) => item.tags))].sort();
  const results = filterProjects(items, query, category, tag, t);
  return (
    <>
      <div className="surface explorer-controls project-filters">
        <label><T>{"Search projects"}</T><input type="search" className="contact-field" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        <label><T>{"Category"}</T><select className="contact-field" value={category} onChange={(event) => { setCategory(event.target.value); setTag(''); }}>
          <option value="">{t('All Projects')}</option>{categories.map((name) => <option key={name} value={name}>{t(name)}</option>)}
        </select></label>
        <label><T>{"Technology or topic"}</T><select className="contact-field" value={tag} onChange={(event) => setTag(event.target.value)}>
          <option value=""><T>{"All topics"}</T></option>{tags.map((name) => <option key={name}><T>{name}</T></option>)}
        </select></label>
      </div>
      <p className="explorer-count" role="status">{results.length} {t(results.length === 1 ? 'project' : 'projects')}</p>
      <div className="explorer-grid">
        {results.map((project) => <ShowcaseCard key={project.id} project={project} />)}
        {!results.length && <div className="surface explorer-empty"><h2><T>{"No matching projects"}</T></h2><p><T>{"Try a different search or clear the filters."}</T></p>
          <button className="button button-secondary" onClick={() => { setQuery(''); setCategory(''); setTag(''); }}><T>{"Clear filters"}</T></button>
        </div>}
      </div>
    </>
  );
}
