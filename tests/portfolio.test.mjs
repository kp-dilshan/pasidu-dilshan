import assert from 'node:assert/strict';
import test from 'node:test';
import { education } from '../src/data/education.ts';
import { profile, socialLinks } from '../src/data/profile.ts';
import { projects, webProjects } from '../src/data/projects.ts';
import { skillCategories } from '../src/data/skills.ts';
import { sections } from '../src/lib/navigation.ts';
import { contactDraft } from '../src/lib/contact.ts';

test('preserves the public section anchors and original content counts', () => {
  assert.deepEqual(sections.map(({ id }) => id), ['home', 'about', 'skills', 'education', 'projects', 'contact']);
  assert.equal(education.length, 5);
  assert.ok(education.some(({ institution }) => institution === 'University of Colombo'));
  assert.equal(skillCategories.length, 6);
  assert.equal(projects.length, 4);
  assert.equal(profile.portrait, '/bg.png');
});

test('keeps all Behance links and uses GitHub as a profile link', () => {
  const ids = webProjects.map(({ designUrl }) => {
    const url = new URL(designUrl);
    assert.equal(url.hostname, 'www.behance.net');
    return url.pathname.split('/')[2];
  });
  assert.deepEqual(ids, ['214733815', '214734343']);
  assert.equal(socialLinks.find(({ platform }) => platform === 'GitHub')?.url, 'https://github.com/kp-dilshan');
  assert.ok(webProjects.every(({ repositoryUrl, demoUrl }) => !repositoryUrl && !demoUrl));
});

test('puts visitor fields in the encoded draft body', () => {
  const draft = new URL(contactDraft(profile.email, 'A & B', 'visitor@example.com', 'First line\n?subject=other'));
  assert.equal(draft.protocol, 'mailto:');
  assert.equal(draft.pathname, profile.email);
  assert.deepEqual([...draft.searchParams.keys()], ['subject', 'body']);
  assert.equal(draft.searchParams.get('body'), 'Name: A & B\nReply email: visitor@example.com\n\nFirst line\n?subject=other');
});
