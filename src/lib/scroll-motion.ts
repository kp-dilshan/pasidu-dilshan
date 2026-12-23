export const scrollMotion = {
  desktopProjects: '(min-width: 1024px) and (min-height: 690px)',
  reduced: '(prefers-reduced-motion: reduce)',
  activeViewportFraction: .34,
  heroExitFraction: .87,
  projectDistanceRatio: .44,
  projectRunwayMin: 480,
  projectRunwayMax: 1680,
  revealThreshold: .08,
} as const;

export function clampProgress(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function progressBetween(value: number, start: number, end: number) {
  return end > start ? clampProgress((value - start) / (end - start)) : 0;
}

export function projectRunway(travel: number) {
  return travel <= 0 ? 0 : Math.round(Math.min(scrollMotion.projectRunwayMax,
    Math.max(scrollMotion.projectRunwayMin, travel * scrollMotion.projectDistanceRatio)));
}

export function focusedProjectProgress(offset: number, travel: number) {
  return progressBetween(offset, 0, travel);
}

/** Sampled by the signal render loop without putting scroll frames in React state. */
export const heroScroll = { current: 0 };
