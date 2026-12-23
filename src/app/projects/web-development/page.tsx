import { T } from '@/components/ui/language';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { loadPublicContent } from '@/server/public-content';
import { notFound } from 'next/navigation';

export const metadata: Metadata = { title: 'Web Development Projects | Pasidu Dilshan' };

export default async function WebDevelopmentPage() {
  const { webProjects, projects } = await loadPublicContent();
  const collection = projects.find(({ id }) => id === 'web-development');
  if (!collection) notFound();
  return (
    <>
      <header className="project-route-heading"><h1>{collection.title}</h1><p><T>{collection.summary}</T></p></header>
      <div className="explorer-grid">{webProjects.map((project) => (
        <article className="project-card surface" id={project.id} key={project.id}>
          <div className="project-image"><Image src={project.image} alt="" fill unoptimized sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" /></div>
          <div className="project-card-body">
            <h2>{project.title}</h2>
            <p className="showcase-eyebrow"><T>{"Original project brief"}</T></p><p><T>{project.description}</T></p>
            <div className="project-actions">
              {project.designUrl && <a className="button button-secondary" href={project.designUrl}
                aria-label={`View on Behance — ${project.title}`}><T>View on Behance</T><ArrowUpRight size={17} /></a>}
              {project.demoUrl && <a className="button button-secondary" href={project.demoUrl}><T>Live Demo</T></a>}
              {project.repositoryUrl && <a className="button button-secondary" href={project.repositoryUrl}><T>Source Code</T></a>}
            </div>
          </div>
        </article>
      ))}</div>
    </>
  );
}
