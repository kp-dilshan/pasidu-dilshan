import { T } from '@/components/ui/language';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ShowcaseProject } from '@/data/projects';

export function ShowcaseCard({ project }: { project: ShowcaseProject }) {
  return (
    <article className="surface project-card" data-reveal="image">
      <div className="project-image"><Image src={project.cover.src} alt={project.cover.alt} fill unoptimized={project.cover.src.startsWith('https://')}
        sizes="(min-width: 1024px) 750px, (min-width: 768px) 50vw, 100vw" className="object-cover" /></div>
      <div className="project-card-body">
        <p className="showcase-eyebrow"><T>{project.category}</T> · <T>{project.status}</T></p>
        <h3>{project.title}</h3>
        <p><T>{project.summary}</T></p>
        <ul className="project-stack">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        <div className="project-actions">
          <Link className="button button-secondary" href={`/projects/${project.slug}`}
            aria-label={`${project.slug === 'web-development' ? 'Explore Projects' : 'View Project'} — ${project.title}`}>
            <T>{project.slug === 'web-development' ? 'Explore Projects' : 'View Project'}</T> <ArrowUpRight size={17} aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
