'use client';

import { useEffect, useState } from 'react';
import { sections } from '@/lib/navigation';
import { focusedProjectProgress, heroScroll, progressBetween, projectRunway, scrollMotion } from '@/lib/scroll-motion';

export function useScrollExperience() {
  const [active, setActive] = useState<string>('home');

  useEffect(() => {
    const root = document.documentElement;
    const progress = document.querySelector<HTMLElement>('.document-progress');
    const reduce = window.matchMedia(scrollMotion.reduced);
    const desktop = window.matchMedia(scrollMotion.desktopProjects);
    const hero = document.querySelector<HTMLElement>('#home');
    const gallery = document.querySelector<HTMLElement>('[data-showcase]');
    const sticky = gallery?.querySelector<HTMLElement>('.showcase-sticky');
    const clip = gallery?.querySelector<HTMLElement>('.showcase-window');
    const track = gallery?.querySelector<HTMLElement>('.showcase-track');
    const output = gallery?.querySelector<HTMLElement>('.showcase-current');
    const previous = gallery?.querySelector<HTMLButtonElement>('[data-project-step="-1"]');
    const next = gallery?.querySelector<HTMLButtonElement>('[data-project-step="1"]');
    const cards = track ? [...track.querySelectorAll<HTMLElement>('.project-card')] : [];
    const timeline = document.querySelector<HTMLOListElement>('.education-list');
    const contact = document.querySelector<HTMLElement>('#contact');
    const milestones = timeline ? [...timeline.querySelectorAll<HTMLElement>('.education-entry')] : [];
    const sectionNodes = sections.flatMap(({ id }) => {
      const element = document.getElementById(id);
      return element ? [{ id, element }] : [];
    });

    let frame = 0;
    let needsMeasure = true;
    let maxScroll = 0;
    let currentSection = 'home';
    let heroEnd = 0;
    let sectionOffsets: { id: string; top: number }[] = [];
    let timelineTop = 0;
    let timelineEnd = 0;
    let markerOffsets: number[] = [];
    let currentMarker = -1;
    let travel = 0;
    let runway = 0;
    let projectStart = 0;
    let cardOffsets: number[] = [];
    let currentProject = -1;
    let lastProjectProgress = -1;
    let lastLineProgress = -1;

    const documentTop = (element: Element) => element.getBoundingClientRect().top + window.scrollY;

    function updateProject(position: number) {
      const index = cardOffsets.reduce((nearest, offset, candidate) =>
        Math.abs(offset - position) < Math.abs(cardOffsets[nearest] - position) ? candidate : nearest, 0);
      const last = cardOffsets.length - 1;
      const newIndex = position >= travel - 1 ? last : index;
      if (newIndex === currentProject) return;
      currentProject = newIndex;
      if (output) output.textContent = String(newIndex + 1).padStart(2, '0');
      if (previous) previous.setAttribute('aria-disabled', String(newIndex <= 0));
      if (next) next.setAttribute('aria-disabled', String(newIndex >= last));
      cards.forEach((card, i) => card.toggleAttribute('data-showcase-current', i === newIndex));
    }

    function measure() {
      const enhanced = desktop.matches && !reduce.matches && Boolean(gallery && sticky && clip && track);
      if (gallery) {
        const downstreamTop = contact?.getBoundingClientRect().top;
        const downstreamVisible = gallery.getBoundingClientRect().bottom < 110 && downstreamTop !== undefined;
        gallery.toggleAttribute('data-showcase-enabled', enhanced);
        travel = enhanced && track && clip ? Math.max(0, track.scrollWidth - clip.clientWidth) : 0;
        runway = projectRunway(travel);
        gallery.style.setProperty('--showcase-runway', `${runway}px`);
        lastProjectProgress = -1;
        if (enhanced && sticky) {
          const stickyTop = parseFloat(getComputedStyle(sticky).top) || 0;
          projectStart = documentTop(gallery) - stickyTop;
          cardOffsets = cards.map((card) => Math.min(travel, card.offsetLeft));
        } else {
          gallery.style.removeProperty('--showcase-x');
          gallery.style.removeProperty('--showcase-progress');
        }
        if (downstreamVisible && contact) {
          const correction = contact.getBoundingClientRect().top - downstreamTop;
          if (Math.abs(correction) > 1) window.scrollBy({ top: correction, behavior: 'instant' });
        }
      }
      sectionOffsets = sectionNodes.map(({ id, element }) => ({ id, top: documentTop(element) }));
      maxScroll = Math.max(0, root.scrollHeight - window.innerHeight);
      heroEnd = (hero?.offsetHeight ?? 0) * scrollMotion.heroExitFraction;
      markerOffsets = milestones.map((entry) => documentTop(entry));
      timelineTop = markerOffsets[0] ?? 0;
      timelineEnd = markerOffsets.at(-1) ?? 0;
    }

    function update() {
      frame = 0;
      if (document.hidden) return;
      if (needsMeasure) {
        needsMeasure = false;
        measure();
      }
      const y = Math.max(0, window.scrollY);
      const atEnd = maxScroll > 0 && y >= maxScroll - 1;
      progress?.style.setProperty('--document-progress', String(atEnd ? 1 : progressBetween(y, 0, maxScroll)));
      const guide = y + window.innerHeight * scrollMotion.activeViewportFraction;
      const nextSection = atEnd
        ? sectionOffsets.at(-1)?.id
        : sectionOffsets.findLast((section) => section.top <= guide)?.id;
      if (nextSection && nextSection !== currentSection) {
        currentSection = nextSection;
        setActive(nextSection);
      }

      if (hero && (reduce.matches || hero.dataset.running === 'true')) {
        const exit = reduce.matches ? 0 : progressBetween(y, 0, heroEnd);
        if (heroScroll.current !== exit) {
          heroScroll.current = exit;
          hero.style.setProperty('--hero-exit', String(exit));
        }
      }

      if (timeline) {
        const lineProgress = reduce.matches ? 1 : progressBetween(guide, timelineTop, timelineEnd);
        if (lineProgress !== lastLineProgress) {
          lastLineProgress = lineProgress;
          timeline.style.setProperty('--timeline-progress', String(lineProgress));
        }
        const marker = reduce.matches ? -1 : markerOffsets.findLastIndex((offset) => offset <= guide);
        if (marker !== currentMarker) {
          milestones[currentMarker]?.removeAttribute('data-timeline-active');
          milestones[marker]?.setAttribute('data-timeline-active', '');
          currentMarker = marker;
        }
      }

      if (gallery && runway) {
        const trackProgress = progressBetween(y, projectStart, projectStart + runway);
        if (trackProgress !== lastProjectProgress) {
          lastProjectProgress = trackProgress;
          gallery.style.setProperty('--showcase-x', `${-trackProgress * travel}px`);
          gallery.style.setProperty('--showcase-progress', String(trackProgress));
          updateProject(trackProgress * travel);
        }
      }
    }

    function schedule() {
      if (!frame && !document.hidden) frame = requestAnimationFrame(update);
    }

    function invalidate() {
      needsMeasure = true;
      schedule();
    }

    function goToProject(index: number) {
      if (!runway || index < 0 || index >= cards.length) return;
      window.scrollTo({ top: projectStart + focusedProjectProgress(cardOffsets[index], travel) * runway, behavior: 'instant' });
      schedule();
    }

    function focusProject(event: FocusEvent) {
      if (!runway || !(event.target instanceof Element)) return;
      const card = event.target.closest<HTMLElement>('.project-card');
      const index = card ? cards.indexOf(card) : -1;
      if (index === -1) return;
      const cardBounds = card?.getBoundingClientRect();
      const view = clip?.getBoundingClientRect();
      if (cardBounds && view && (cardBounds.left < view.left - 1 || cardBounds.right > view.right + 1)) goToProject(index);
    }

    const stepBack = () => goToProject(currentProject - 1);
    const stepForward = () => goToProject(currentProject + 1);
    previous?.addEventListener('click', stepBack);
    next?.addEventListener('click', stepForward);
    track?.addEventListener('focusin', focusProject);

    const observer = new ResizeObserver(invalidate);
    observer.observe(document.body);
    if (clip) observer.observe(clip);
    const heroObserver = new MutationObserver(schedule);
    if (hero) heroObserver.observe(hero, { attributes: true, attributeFilter: ['data-running'] });

    const reveals = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
    const revealObserver = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        if (!reduce.matches) target.setAttribute('data-revealed', '');
        revealObserver.unobserve(target);
      }
    }, { threshold: scrollMotion.revealThreshold });
    for (const element of reveals) revealObserver.observe(element);

    const events = new AbortController();
    const options = { passive: true, signal: events.signal };
    window.addEventListener('scroll', schedule, options);
    window.addEventListener('resize', invalidate, options);
    window.addEventListener('pageshow', invalidate, options);
    document.addEventListener('visibilitychange', schedule, options);
    reduce.addEventListener('change', invalidate, options);
    desktop.addEventListener('change', invalidate, options);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      events.abort();
      observer.disconnect();
      heroObserver.disconnect();
      revealObserver.disconnect();
      previous?.removeEventListener('click', stepBack);
      next?.removeEventListener('click', stepForward);
      track?.removeEventListener('focusin', focusProject);
      gallery?.removeAttribute('data-showcase-enabled');
      hero?.style.removeProperty('--hero-exit');
      progress?.style.removeProperty('--document-progress');
      heroScroll.current = 0;
    };
  }, []);

  return active;
}
