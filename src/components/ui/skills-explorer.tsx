'use client';

import { T, useTranslate } from '@/components/ui/language';


import { useId, useState } from 'react';
import { ArrowUpRight, ChevronDown, CircuitBoard, Cloud, CodeXml, DraftingCompass, Gauge, Github, Palette, Search } from 'lucide-react';
import { filterSkills, type CategoryFilter } from '@/lib/skills';
import type { Skill, SkillCategory } from '@/types/portfolio';

const icons = { CircuitBoard, Cloud, CodeXml, DraftingCompass, Gauge, Github, Palette };
type ProjectEvidence = Record<string, { title: string; url: string }>;

function SkillList({ items, evidence }: { items: readonly Skill[]; evidence: ProjectEvidence }) {
  return (
    <ul className="explorer-skill-list">
      {items.map((skill) => {
        const Icon = icons[skill.icon];
        return (
          <li key={skill.id}>
            <details className="explorer-skill">
              <summary>
                <Icon size={18} aria-hidden />
                <span>{skill.name}<small><T>{skill.status ?? 'Unrated'}</T></small></span>
                <ChevronDown size={16} className="skill-chevron" aria-hidden />
              </summary>
              <div className="skill-detail">
                <p><T>{skill.description}</T></p>
                {skill.projectIds.map((id) => evidence[id] && (
                  <a key={id} href={evidence[id].url} className="profile-text-link">
                    {evidence[id].title} <ArrowUpRight size={15} aria-hidden />
                  </a>
                ))}
              </div>
            </details>
          </li>
        );
      })}
    </ul>
  );
}

export function SkillsExplorer({ items, categories, evidence }: {
  items: readonly Skill[];
  categories: readonly SkillCategory[];
  evidence: ProjectEvidence;
}) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const t = useTranslate();
  const [query, setQuery] = useState('');
  const resultId = useId();
  const filtered = filterSkills(items, category, query, t);
  const groups = categories.map((group) => ({ ...group, items: filtered.filter((skill) => skill.category === group.id) }))
    .filter((group) => group.items.length);
  const browsingAll = category === 'all' && !query.trim();

  function reset() {
    setCategory('all');
    setQuery('');
  }

  return (
    <div className="skills-explorer">
      <div className="surface explorer-controls">
        <label>
          <T>Search skills</T>
          <span className="explorer-search">
            <Search size={18} aria-hidden />
            <input className="contact-field" type="search" placeholder={t('Search by name or topic')}
              aria-controls={resultId} value={query} onChange={(event) => setQuery(event.target.value)} />
          </span>
        </label>
        <label>
          <T>Category</T>
          <select className="contact-field" aria-controls={resultId} value={category}
            onChange={(event) => setCategory(event.target.value as CategoryFilter)}>
            <option value="all">{t('All categories')}</option>
            {categories.map((group) => <option key={group.id} value={group.id}>{t(group.title)}</option>)}
          </select>
        </label>
      </div>
      <p className="explorer-count" role="status">{filtered.length} {t(filtered.length === 1 ? 'skill' : 'skills')} {t('across')} {groups.length} {t(groups.length === 1 ? 'category' : 'categories')}</p>
      <div className="explorer-grid" id={resultId}>
        {groups.map((group) => {
          const Icon = icons[group.icon];
          const preview = browsingAll ? group.items.slice(0, 4) : group.items;
          const rest = group.items.slice(preview.length);
          return (
            <article className="surface explorer-group" key={group.id}>
              <h3><Icon aria-hidden size={22} /><T>{group.title}</T></h3>
              <SkillList items={preview} evidence={evidence} />
              {rest.length > 0 && (
                <details className="explorer-more">
                  <summary>{t('Show')} {rest.length} {t('more')} <ChevronDown size={17} className="skill-chevron" aria-hidden /></summary>
                  <SkillList items={rest} evidence={evidence} />
                </details>
              )}
            </article>
          );
        })}
        {groups.length === 0 && (
          <div className="surface explorer-empty">
            <h3><T>{"No matching skills"}</T></h3>
            <p><T>{"Try a shorter search term or choose another category."}</T></p>
            <button type="button" className="button button-secondary" onClick={reset}><T>{"Clear search and filters"}</T></button>
          </div>
        )}
      </div>
    </div>
  );
}
