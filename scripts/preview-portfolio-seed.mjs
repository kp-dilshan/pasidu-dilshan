import { writeFileSync } from 'node:fs';
import { profile, socialLinks } from '../src/data/profile.ts';
import { projectCategories, publicProjects, webProjects } from '../src/data/projects.ts';
import { skills, skillCategories } from '../src/data/skills.ts';
import { education } from '../src/data/education.ts';
import { certificates } from '../src/data/credentials.ts';
import { learning, resume } from '../src/data/resume.ts';

const quote = (value) => "'" + String(value).replaceAll("'", "''") + "'";
const json = (value) => quote(JSON.stringify(value)) + '::jsonb';
const nullable = (value) => value == null ? 'null' : quote(value);
const managed = process.argv.includes('--managed');
const statements = ['begin;', 'set local standard_conforming_strings = on;'];
const insert = (table, columns, values, order = 0) => {
  statements.push(`insert into public.${table} (${columns}, publication, sort_order) values (${values.join(', ')}, 'published', ${order}) on conflict do nothing;`);
};

const { university, faculty, degree, specialization, position } = profile.academic;
const academic = { university, faculty, degree, specialization, position };
insert('profiles', 'id, full_name, display_name, content', [
  quote('pasidu-dilshan'), quote(profile.fullName), quote(profile.name),
  json({ academic, country: profile.country, city: profile.city, biography: profile.biography, email: profile.email,
    heroPortrait: profile.heroPortrait, portrait: profile.portrait, interests: profile.profileInterests, socialLinks,
    phone: profile.phone, location: profile.location, footerDescription: profile.footerDescription }),
]);
const categoryIds = ['web-development', 'robotics-embedded', 'electronics-instrumentation'];
projectCategories.forEach((label, index) => insert('project_categories', 'id, label', [quote(categoryIds[index]), quote(label)], index));
const media = (projectId, item, index) => insert('project_media', 'id, project_id, kind, url, alt_text', [
  quote(`${projectId}-image-${index + 1}`), quote(projectId), quote('image'), quote(item.src), quote(item.alt),
], index);
publicProjects.forEach((project, index) => {
  insert('projects', 'id, slug, title, category_id, summary, content', [
    quote(project.id), quote(project.slug), quote(project.title), quote(categoryIds[projectCategories.indexOf(project.category)]),
    quote(project.summary), json({ status: project.status, tags: project.tags, sections: project.sections, links: project.links, video: project.video }),
  ], index);
  [project.cover, ...(project.gallery ?? [])].forEach((image, i) => media(project.id, image, i));
});
webProjects.forEach((project, index) => {
  insert('projects', 'id, slug, title, category_id, parent_id, summary, content', [
    quote(project.id), quote(project.id), quote(project.title), quote(categoryIds[0]), quote('web-development'),
    quote(project.description), json({ status: 'Design brief', links: [{ label: 'View on Behance', url: project.designUrl }] }),
  ], index);
  media(project.id, { src: project.image, alt: project.title }, 0);
});
const publicSkills = skills.filter((skill) => skill.visibility === 'public');
publicSkills.forEach((skill, index) => insert('skills', 'id, name, category, description, proficiency', [
  quote(skill.id), quote(skill.name), quote(skill.category), quote(skill.description), nullable(skill.status),
], index));
publicProjects.forEach((project) => project.relatedSkillIds.forEach((id, index) => {
  if (publicSkills.some((skill) => skill.id === id)) insert('project_skills', 'project_id, skill_id', [quote(project.id), quote(id)], index);
}));
education.forEach(({ id, title, institution, period, details, status, icon, translations }, index) => insert('education', 'id, title, institution, period, content', [
  quote(id), quote(title), quote(institution), nullable(period), json({ details, status, icon, translations }),
], index));
certificates.filter((item) => item.visibility === 'verified').forEach((item, index) => insert('certificates', 'id, title, issuer, issued_on, credential_status, verification_url, image_url' + (managed ? ', category' : ''), [
  quote(item.id), quote(item.title), quote(item.issuer), nullable(item.issuedOn), quote(item.status), nullable(item.verificationUrl), nullable(item.image), ...(managed ? [nullable(item.category)] : []),
], index));
insert('site_settings', 'id, value', [quote('learning'), json(learning)]);
insert('site_settings', 'id, value', [quote('resume'), json(resume)]);
if (managed) {
  insert('site_settings', 'id, value', [quote('skill-categories'), json(skillCategories)]);
  insert('site_settings', 'id, value', [quote('website'), json({ title: '', description: '', introduction: { en: '', si: '' } })]);
  insert('site_settings', 'id, value', [quote('content-source'), json(true)]);
}
statements.push('commit;');
const sql = statements.join('\n') + '\n';
const output = process.argv.indexOf('--output');
if (output === -1) {
  process.stdout.write(sql);
} else {
  const filename = process.argv[output + 1];
  if (!filename || filename.startsWith('--')) throw new Error('Pass the output SQL path after --output.');
  writeFileSync(filename, sql, { encoding: 'utf8' });
}
