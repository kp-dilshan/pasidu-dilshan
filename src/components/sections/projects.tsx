import Link from 'next/link';
import { T } from '@/components/ui/language';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';
import { ShowcaseCard } from '@/components/ui/showcase-card';
import { loadPublicContent } from '@/server/public-content';

export async function Projects() {
  const { projects: publicProjects } = await loadPublicContent();
  return (
    <section id="projects" className="portfolio-section project-section" tabIndex={-1}>
      <div className="section-container">
        <div className="showcase-heading">
          <SectionHeading title="Selected projects" description="University engineering projects and web design work." />
          <Link href="/projects" className="button button-secondary"><T>All Projects</T> <ArrowUpRight size={17} aria-hidden /></Link>
        </div>
        {publicProjects.length ? <div data-showcase className="project-showcase">
          <div className="showcase-sticky">
            <div className="showcase-toolbar">
              <div className="showcase-position">
                <span><strong className="showcase-current">01</strong> / {String(publicProjects.length).padStart(2, '0')}</span>
                <div className="showcase-meter" aria-hidden="true"><div /></div>
              </div>
              <div className="showcase-buttons">
                <button type="button" className="button button-icon" data-project-step="-1" aria-label="Previous project" aria-disabled="true"><ArrowLeft size={18} aria-hidden /></button>
                <button type="button" className="button button-icon" data-project-step="1" aria-label="Next project"><ArrowRight size={18} aria-hidden /></button>
              </div>
            </div>
            <div className="showcase-window">
              <div className="bento-grid bento-featured showcase-track">
                {publicProjects.map((project) => <ShowcaseCard key={project.id} project={project} />)}
              </div>
            </div>
          </div>
        </div> : <p><T>No published projects are available.</T></p>}
      </div>
    </section>
  );
}
