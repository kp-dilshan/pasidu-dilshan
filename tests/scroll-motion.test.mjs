import assert from 'node:assert/strict';
import test from 'node:test';
import { focusedProjectProgress, progressBetween, projectRunway } from '../src/lib/scroll-motion.ts';

test('native document and section progress clamp both scroll boundaries', () => {
  assert.equal(progressBetween(-25, 0, 2400), 0);
  assert.equal(progressBetween(600, 0, 2400), .25);
  assert.equal(progressBetween(2510, 0, 2400), 1);
  assert.equal(progressBetween(25, 0, 0), 0);
});

test('gallery runway is bounded and keyboard destinations stay within it', () => {
  assert.equal(projectRunway(0), 0);
  assert.equal(projectRunway(600), 480);
  assert.equal(projectRunway(2500), 1100);
  assert.equal(projectRunway(9000), 1680);
  assert.equal(focusedProjectProgress(500, 2500), .2);
  assert.equal(focusedProjectProgress(2800, 2500), 1);
});
