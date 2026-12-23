import { T } from '@/components/ui/language';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProjectGallery } from '@/components/ui/project-gallery';
import { loadPublicContent } from '@/server/public-content';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { projects, profile } = await loadPublicContent();
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: `${project.title} | ${profile.name}`, description: project.summary } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { projects, skills } = await loadPublicContent();
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return (
    <article className="case-study">
      <header className="project-route-heading">
        <p className="showcase-eyebrow"><T>{project.category}</T> · <T>{project.status}</T></p>
        <h1>{project.title}</h1><p><T>{project.summary}</T></p>
        <ul className="project-stack">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
      </header>
      <div className="surface case-cover"><Image src={project.cover.src} unoptimized={project.cover.src.startsWith('https://')} alt={project.cover.alt} fill preload sizes="(min-width: 1200px) 1150px, 100vw" className="object-contain" /></div>
      <div className="case-sections">{project.sections?.map(({ title, text }) => (
        <section key={title} className="surface"><h2><T>{title}</T></h2><p><T>{text}</T></p></section>
      ))}</div>
      {project.gallery?.length ? <section className="case-gallery"><h2><T>{"Project gallery"}</T></h2><ProjectGallery images={project.gallery} /></section> : null}
      {project.video && <section className="case-gallery"><h2>{project.video.title}</h2><video controls preload="none" poster={project.video.poster} src={project.video.src}>
        {project.video.captions && <track kind="captions" srcLang="en" label="English" src={project.video.captions} />}
      </video></section>}
      {project.links?.map((link) => <a key={link.url} className="button button-secondary" href={link.url}>{link.label}</a>)}
      {skills.some(({ id }) => project.relatedSkillIds.includes(id)) && <section className="surface"><h2>Related skills</h2><ul className="project-stack">{skills.filter(({ id }) => project.relatedSkillIds.includes(id)).map((skill) => <li key={skill.id}>{skill.name}</li>)}</ul></section>}
      <Link className="button button-secondary case-back" href="/projects"><T>{"Back to Projects"}</T></Link>
    </article>
  );
}
