import { T } from '@/components/ui/language';
import { SearchButton } from '@/components/ui/portfolio-tools';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, FileText } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { PrintResume } from '@/components/ui/print-resume';
import { DownloadCv } from '@/components/ui/download-cv';
import { loadPublicContent } from '@/server/public-content';

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await loadPublicContent();
  return {
  title: `${profile.fullName} | Résumé`,
  description: `Résumé of ${profile.fullName}, an Instrumentation and Automation undergraduate at ${profile.academic.university}.`,
  };
}

export default async function ResumePage() {
  const { profile, socialLinks, projects, education, learning, resume, skills } = await loadPublicContent();
  const universityProjects = projects.filter((item) => item.id !== 'web-development' && item.sections?.length);
  const selectedSkills = skills.filter(({ id, visibility }) => visibility === 'public' && resume.skillIds.includes(id));
  const academic = profile.academic;

  return (
    <main id="main-content" className="resume-page section-container" tabIndex={-1}>
      <nav className="resume-toolbar" aria-label="Résumé controls">
        <Link href="/" className="button button-secondary"><ArrowLeft size={18} aria-hidden /><T>{"Back to Portfolio"}</T></Link>
        <div>
          <ThemeToggle />
          <SearchButton />
          <PrintResume />
          {resume.approvedPdf && <a className="button button-secondary" href={resume.approvedPdf.viewUrl} target="_blank" rel="noopener noreferrer">
            <FileText size={17} aria-hidden /><T>View CV</T>
          </a>}
          <DownloadCv pdf={resume.approvedPdf} />
        </div>
      </nav>
      <article className="surface resume-sheet">
        <header className="resume-heading">
          <h1>{profile.fullName}</h1>
          <p>{academic.specialization} {academic.position} · {academic.university}</p>
          <address className="resume-links">
            <span>{profile.city}, {profile.country}</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            {socialLinks.map(({ platform, url }) => <a key={platform} href={url}>{platform}</a>)}
          </address>
          <p className="resume-summary"><T>{resume.summary.en}</T></p>
        </header>
        <div className="resume-content">
          <section>
            <h2><T>{"Academic background"}</T></h2>
            <ul className="resume-education">{[...education].reverse().map((entry) => (
              <li key={entry.id}>
                <strong>{entry.title}</strong>
                <span>{[entry.institution, entry.period].filter(Boolean).join(' · ')}</span>
                {entry.status && <span><T>{entry.status}</T></span>}
              </li>
            ))}</ul>
          </section>
          <section>
            <h2><T>{"Technical skills"}</T></h2>
            <ul className="resume-skills">{selectedSkills.map((skill) => (
              <li key={skill.id}>{skill.name}{skill.status && <small><T>{skill.status}</T></small>}</li>
            ))}</ul>
          </section>
          <section>
            <h2><T>{resume.portfolioProject ? 'Selected projects' : 'University projects'}</T></h2>
            {universityProjects.map((project) => (
              <div className="resume-project" key={project.id}>
                <h3>{project.title}</h3>
                {project.sections?.filter(({ title }) => title === 'My contribution').map(({ title, text }) =>
                  <p key={title}><T>{text}</T></p>
                )}
                <Link href={`/projects/${project.slug}`}><T>{"View project"}</T><ArrowUpRight size={15} aria-hidden /></Link>
              </div>
            ))}
            {resume.portfolioProject && <div className="resume-project">
              <h3><T>{resume.portfolioProject.title}</T></h3>
              <p><T>{resume.portfolioProject.description}</T></p>
            </div>}
          </section>
          <section>
            <h2><T>{"Current learning"}</T></h2>
            <ul className="resume-learning">{learning.map((item) => <li key={item.id}><T>{item.title.en}</T></li>)}</ul>
          </section>
        </div>
      </article>
    </main>
  );
}
