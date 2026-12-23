import { T } from '@/components/ui/language';
import type { Metadata } from 'next';
import { ProjectExplorer } from '@/components/ui/project-explorer';
import { loadPublicContent } from '@/server/public-content';

export const metadata: Metadata = { title: 'Projects | Pasidu Dilshan' };
export default async function ProjectsPage() {
  const { projects: publicProjects, categories: projectCategories } = await loadPublicContent();
  return (
    <>
      <header className="project-route-heading"><h1><T>{"All projects"}</T></h1><p><T>{"Browse web design work and university engineering projects."}</T></p></header>
      <ProjectExplorer items={publicProjects} categories={projectCategories} />
    </>
  );
}
