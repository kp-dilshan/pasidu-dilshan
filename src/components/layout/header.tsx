'use client';

import { useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Brand } from '@/components/ui/brand';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { SearchButton } from '@/components/ui/portfolio-tools';
import { LanguageToggle, T } from '@/components/ui/language';
import { sections } from '@/lib/navigation';
import { useScrollExperience } from '@/components/animations/scroll-experience';

export function Header({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const active = useScrollExperience();

  return (
    <>
    <div className="document-progress" aria-hidden="true"><div /></div>
    <header className="site-header">
      <nav aria-label="Main navigation" className="nav-shell"
        onKeyDown={(event) => {
          if (open && event.key === 'Escape') {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest('a')) setOpen(false);
        }}>
        <div className="nav-row">
          <Brand name={name} />
          <div className="nav-links">
            {sections.map(({ id, label }) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}><T>{label}</T></a>)}
          </div>
          <div className="nav-actions">
            <ThemeToggle />
            <SearchButton />
            <LanguageToggle />
            <button ref={toggle} type="button" aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}
              className="button button-icon menu-toggle">
              {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
            </button>
          </div>
        </div>
        <div id="mobile-navigation" hidden={!open} className="mobile-nav">
          {sections.map(({ id, label }) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}><T>{label}</T></a>)}
        </div>
      </nav>
    </header>
    </>
  );
}
