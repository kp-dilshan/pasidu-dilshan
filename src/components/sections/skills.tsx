import { T } from '@/components/ui/language';
import { BookOpen } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';
import { SkillsExplorer } from '@/components/ui/skills-explorer';
import { loadPublicContent } from '@/server/public-content';


export async function Skills() {
  const { skills, skillCategories, learning, projects, webProjects } = await loadPublicContent();
  const evidence = Object.fromEntries([
    ...projects.map(({ id, title, slug }) => [id,{ title, url: `/projects/${slug}` }] as const),
    ...webProjects.map(({ id, title }) => [id,{ title, url: `/projects/web-development#${id}` }] as const),
  ]);
  return (
    <section id="skills" className="portfolio-section skills-transition" tabIndex={-1}>
      <svg className="skills-trace" viewBox="0 0 540 126" fill="none" aria-hidden="true">
        <path pathLength="1" data-reveal="path" d="M530 0v19l-52 52H307l-32 32H108" />
        <path pathLength="1" data-reveal="path" d="M390 1v22l-28 28H211l-38 38H41" />
        <circle cx="105" cy="103" r="3" /><circle cx="38" cy="89" r="3" />
      </svg>
      <div className="section-container">
        <SectionHeading title="Technical skills" description="Explore areas of practice, foundational knowledge and current study. Unrated entries have no confirmed proficiency level." />
        <SkillsExplorer items={skills.filter(({ visibility }) => visibility === 'public')} categories={skillCategories} evidence={evidence} />
        <section id="learning" className="learning-panel surface" tabIndex={-1} aria-labelledby="learning-title" data-reveal="rise">
          <div>
            <BookOpen size={25} aria-hidden />
            <h3 id="learning-title"><T>{"Currently learning"}</T></h3>
          </div>
          <ul>{learning.map((item) => <li key={item.id}><span><T si={item.title.si}>{item.title.en}</T></span><small><T>{item.status}</T></small></li>)}</ul>
        </section>
      </div>
    </section>
  );
}
