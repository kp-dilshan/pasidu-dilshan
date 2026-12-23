import { T } from '@/components/ui/language';
import { Award, Book, Calendar, Code, GraduationCap } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';
import { loadPublicContent } from '@/server/public-content';
import type { CSSProperties } from 'react';

const icons = { Award, Book, Calendar, Code, GraduationCap };

export async function Education() {
  const { education } = await loadPublicContent();
  return (
    <section id="education" className="portfolio-section" tabIndex={-1}>
      <div className="section-container">
        <SectionHeading title="Education & Journey" description="My path of learning and growth." />
        <ol className="education-list">
          {education.map((entry, index) => {
            const Icon = icons[entry.icon];
            return (
              <li key={entry.id} className="education-entry">
                <div className="education-date"><span className="education-icon"><Icon size={17} aria-hidden /></span><T>{entry.period ?? entry.status ?? ''}</T></div>
                <div data-reveal="rise" style={{ '--reveal-index': index } as CSSProperties}>
                  <h3><T si={entry.translations?.si?.title}>{entry.title}</T></h3>
                  <p className="education-school">{entry.institution}</p>
                  {entry.period && entry.status && <p className="education-status"><T>{entry.status}</T> · current status to confirm</p>}
                  <ul>{entry.details.map((detail,index) => <li key={detail}><T si={entry.translations?.si?.details[index]}>{detail}</T></li>)}</ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
