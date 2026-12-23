import type { Skill, SkillCategoryId } from '../types/portfolio.ts';

export type CategoryFilter = 'all' | SkillCategoryId;

export function filterSkills(
  items: readonly Skill[],
  category: CategoryFilter,
  query: string,
  translate = (value: string) => value,
): Skill[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return items.filter((skill) => {
    if (skill.visibility !== 'public' || (category !== 'all' && skill.category !== category)) return false;
    const searchable = `${skill.name} ${skill.description} ${translate(skill.description)} ${skill.status ?? ''}`.toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });
}
