'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, BookOpen, Search, X } from 'lucide-react';
import { searchCommands, type Command } from '@/lib/command-search';
import { themeChangeEvent, themeStorageKey } from '@/lib/theme';
import { T } from './language';

const openPalette = 'pdk-open-palette';

export function SearchButton() {
  return <button className="button button-icon" type="button" aria-label="Search portfolio" title="Search portfolio"
    aria-keyshortcuts="Control+k Meta+k" onClick={(event) => window.dispatchEvent(new CustomEvent(openPalette, { detail: event.currentTarget }))}><Search size={18} aria-hidden /></button>;
}

export function PortfolioTools({ commandEntries, guideEntries }: {
  commandEntries: readonly Command[];
  guideEntries: readonly { question: string; answer: string; href: string; label: string }[];
}) {
  const admin = usePathname()?.startsWith('/admin');
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const origin = useRef<HTMLElement>(null);
  const [guide, setGuide] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const id = useId();
  const results = searchCommands(commandEntries, query);

  function show(localGuide: boolean, trigger?: HTMLElement) {
    if (!dialog.current) return;
    if (!dialog.current.open) {
      origin.current = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      dialog.current.showModal();
    }
    setGuide(localGuide);
    setQuery('');
    setIndex(0);
    if (!localGuide) requestAnimationFrame(() => input.current?.focus());
  }

  useEffect(() => {
    if (admin) return;
    const open = (event?: Event) => show(false, event instanceof CustomEvent && event.detail instanceof HTMLElement ? event.detail : undefined);
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !event.altKey) {
        event.preventDefault();
        open();
      }
    }
    window.addEventListener(openPalette, open);
    window.addEventListener('keydown', shortcut);
    return () => {
      window.removeEventListener(openPalette, open);
      window.removeEventListener('keydown', shortcut);
    };
  }, [admin]);

  function activate(command: Command) {
    if (command.href) origin.current = null;
    dialog.current?.close();
    if (command.href) window.location.assign(command.href);
    if (command.action === 'theme') {
      const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem(themeStorageKey, next); } catch {}
      window.dispatchEvent(new Event(themeChangeEvent));
    }
  }

  if (admin) return null;
  return (
    <>
      <div className="section-container guide-dock"><button type="button" className="button button-secondary guide-launch" onClick={(event) => show(true, event.currentTarget)}>
        <BookOpen size={17} aria-hidden /> <T>Portfolio guide</T>
      </button></div>
      <dialog className="surface smart-dialog" ref={dialog} aria-labelledby={`${id}-heading`} onClose={() => origin.current?.focus()}>
        <div className="gallery-toolbar"><h2 id={`${id}-heading`}>{guide ? 'Local portfolio guide' : 'Search portfolio'}</h2>
          <button className="button button-icon" type="button" aria-label="Close" onClick={() => dialog.current?.close()}><X size={18} /></button>
        </div>
        {guide ? (
          <>
            <p><T>Answers come from this portfolio’s published information.</T></p>
            {guideEntries.map((entry) => <details key={entry.question}><summary>{entry.question}</summary>
              <p>{entry.answer}</p><a href={entry.href} className="profile-text-link" onClick={() => {
                origin.current = null;
                dialog.current?.close();
              }}>{entry.label} <ArrowUpRight size={15} /></a>
            </details>)}
            <button className="button button-secondary" onClick={() => show(false)}><T>Search portfolio</T></button>
          </>
        ) : (
          <>
            <input className="contact-field" type="search" ref={input} role="combobox" aria-expanded="true"
              aria-controls={`${id}-results`} aria-label={'Search portfolio'} placeholder={'Search pages, projects and settings'}
              aria-activedescendant={results.length ? `${id}-option-${index}` : undefined}
              value={query} onChange={(event) => { setQuery(event.target.value); setIndex(0); }}
              onKeyDown={(event) => {
                if (!results.length) return;
                if (event.key === 'Enter') { event.preventDefault(); activate(results[index]); }
                if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                  event.preventDefault();
                  const next = (index + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length;
                  setIndex(next);
                  document.getElementById(`${id}-option-${next}`)?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
                }
              }} />
            <div id={`${id}-results`} className="smart-results" role="listbox" aria-label={'Results'}>
              {results.map((command, i) => <button className="smart-result" type="button" role="option"
                tabIndex={-1} id={`${id}-option-${i}`} key={command.label} aria-selected={index === i}
                onPointerMove={() => setIndex(i)} onClick={() => activate(command)}>{command.label} <ArrowUpRight size={15} /></button>)}
            </div>
            <button className="button button-secondary" onClick={() => show(true)}>Portfolio guide</button>
            {!results.length && <p role="status"><T>No matching pages or projects</T></p>}
          </>
        )}
      </dialog>
    </>
  );
}
