import { T } from '@/components/ui/language';
import { ArrowDownRight, ArrowUpRight, CircuitBoard, CodeXml, FileText, GraduationCap, Palette } from 'lucide-react';
import Link from 'next/link';
import { SectionHeading } from '@/components/ui/section-heading';
import { loadPublicContent } from '@/server/public-content';

const interestIcons = [CircuitBoard, CodeXml, Palette] as const;

export async function About() {
  const { profile, resume } = await loadPublicContent();
  const academic = profile.academic;

  return (
    <section id="about" className="portfolio-section profile-section" tabIndex={-1}>
      <div className="section-container">
        <SectionHeading title="About me" description="Engineering and software for practical problems." />
        <div className="profile-bento">
          <article className="surface profile-intro" data-reveal="rise">
            <h3>{profile.fullName}</h3>
            {profile.availability?.en && <p><T si={profile.availability.si}>{profile.availability.en}</T></p>}
            {profile.biography.map((paragraph) => <p key={paragraph.en}><T si={paragraph.si}>{paragraph.en}</T></p>)}
          </article>
          <article className="surface profile-academic" data-reveal="rise">
            <GraduationCap size={24} aria-hidden />
            <h3><T>{academic.position}</T></h3>
            <p>{academic.degree}</p>
            <p><T>{academic.specialization}</T></p>
            <p>{academic.faculty}, {academic.university} · {profile.country}</p>
          </article>
          {profile.profileInterests.map((interest, index) => {
            const Icon = interestIcons[index % interestIcons.length];
            return (
              <article className="surface profile-interest" key={interest.area.en} data-reveal="rise">
                <Icon size={21} aria-hidden />
                <h3><T>{interest.area.en}</T></h3>
                <p><T>{interest.topics.en}</T></p>
              </article>
            );
          })}
          <article className="surface profile-actions" data-reveal="rise">
            <div>
              <h3><T>{"Currently learning"}</T></h3>
              <a className="profile-text-link" href="#learning"><T>{"Explore current studies"}</T><ArrowDownRight size={17} aria-hidden /></a>
            </div>
            <div>
              <h3><T>{"Professional résumé"}</T></h3>
              <Link className="button button-primary" href="/resume"><FileText size={17} aria-hidden /><T>{"View Resume"}</T><ArrowUpRight size={17} aria-hidden /></Link>
              {resume.approvedPdf && <a className="button button-secondary" href={resume.approvedPdf.url} download={resume.approvedPdf.filename}><T>{"Download CV"}</T></a>}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
