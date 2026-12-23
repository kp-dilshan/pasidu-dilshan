import Link from 'next/link';
import { LanguageToggle, T } from './language';
import { SearchButton } from './portfolio-tools';
import { ThemeToggle } from './theme-toggle';

export function SmartRoute({ children }: { children: React.ReactNode }) {
  return <main id="main-content" className="section-container project-route" tabIndex={-1}>
    <nav className="resume-toolbar" aria-label="Portfolio">
      <Link href="/" className="button button-secondary"><T>Back to Portfolio</T></Link>
      <div><SearchButton /><LanguageToggle /><ThemeToggle /></div>
    </nav>
    {children}
  </main>;
}
