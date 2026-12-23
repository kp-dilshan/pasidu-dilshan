import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { publicProjects, universityProjects, webProjects } from '../src/data/projects.ts';
import { filterProjects } from '../src/lib/projects.ts';

test('showcase publishes one collection and the three university routes', () => {
  assert.deepEqual(publicProjects.map(({slug})=>slug), ['web-development','titanx-autonomous-sumo-robot','4-bit-sar-adc','ne555-signal-generator']);
  assert.equal(webProjects.length,2);
  for (const project of universityProjects) {
    assert.equal(project.cover.src, `/images/projects/${project.slug}/front.webp`);
    for(const image of [project.cover,...project.gallery]) assert.ok(existsSync('public'+image.src),image.src);
  }
});

test('search and filters compose and removed legacy titles are not searchable', () => {
  assert.equal(filterProjects(publicProjects,'SAR','Electronics & Instrumentation','PCB')[0]?.slug,'4-bit-sar-adc');
  assert.equal(filterProjects(publicProjects,'SAR','Web Development','').length,0);
  assert.equal(filterProjects(publicProjects,'Salon','','').length,0);
  assert.equal(filterProjects(publicProjects,'','','NE555').length,1);
});
