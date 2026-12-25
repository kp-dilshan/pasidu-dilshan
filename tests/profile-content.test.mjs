import assert from 'node:assert/strict';
import test from 'node:test';
import { profile } from '../src/data/profile.ts';
import { education } from '../src/data/education.ts';
import { projects } from '../src/data/projects.ts';
import { learning, resume } from '../src/data/resume.ts';
import { skills, skillCategories } from '../src/data/skills.ts';
import { filterSkills } from '../src/lib/skills.ts';

test('skills search combines words and category and excludes drafts', () => {
  const draft = { ...skills[0], id: 'draft-copy', visibility: 'draft' };
  assert.equal(filterSkills(skills, 'all', '').length, 48);
  assert.deepEqual(filterSkills([...skills, draft], 'all', '  ESP32  ').map(({ id }) => id), ['esp32']);
  assert.deepEqual(filterSkills(skills, 'automation', 'control fundamentals').map(({ id }) => id), ['control-systems']);
  assert.equal(filterSkills(skills, 'cloud-ai', 'esp32').length, 0);
});

test('skills and resume references resolve to unique approved records', () => {
  const categories = new Set(skillCategories.map(({ id }) => id));
  const ids = new Set(skills.map(({ id }) => id));
  assert.equal(ids.size, skills.length);
  assert.equal(new Set(projects.map(({ id }) => id)).size, projects.length);
  assert.ok(resume.skillIds.every((id) => skills.some((skill) => skill.id === id && skill.visibility === 'public')));
  assert.ok(learning.every(({ status, skillId }) => status === 'Currently Learning' && (
    !skillId || skills.some((skill) => skill.id === skillId && skill.status === status)
  )));
  for (const skill of skills) {
    assert.ok(categories.has(skill.category));
    assert.equal(Object.hasOwn(skill, 'progress'), false);
    if (skill.status === 'Applied in Projects') assert.ok(skill.projectIds.length);
    assert.ok(skill.projectIds.every((id) => projects.some((project) => project.id === id && project.publication === "public")));
  }
});

test('public academic data preserves five records and marks graduation as expected', () => {
  const university = education.find(({ id }) => id === 5);
  assert.equal(education.length, 5);
  assert.equal(university?.title, profile.academic.degree);
  assert.equal(university?.status, 'Undergraduate');
  assert.equal(university?.period, 'July 2025–Present · Expected graduation 2029');
  assert.equal(profile.academic.semesterSnapshot?.asOf, '2026-11');
  assert.match(education.find(({ id }) => id === 4)?.status, /last recorded as ongoing/i);
  assert.equal(skills.find(({ id }) => id === 'revit')?.status, undefined);
});
