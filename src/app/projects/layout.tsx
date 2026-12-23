import { LanguageToggle, T } from '@/components/ui/language';
import { SearchButton } from '@/components/ui/portfolio-tools';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/theme-toggle';

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <main id="main-content" className="section-container project-route" tabIndex={-1}>
      <nav className="resume-toolbar" aria-label="Projects navigation">
        <Link className="button button-secondary" href="/#projects"><ArrowLeft size={17} /><T>{"Back to Portfolio"}</T></Link>
        <div><Link className="button button-secondary" href="/projects"><T>{"All Projects"}</T></Link><SearchButton /><LanguageToggle /><ThemeToggle /></div>
      </nav>
      {children}
    </main>
  );
}
