import { Contact } from '@/components/sections/contact';
import { Education } from '@/components/sections/education';
import { Hero } from '@/components/sections/hero';
import { Projects } from '@/components/sections/projects';
import { Skills } from '@/components/sections/skills';
import { About } from '@/components/sections/about';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { loadPublicContent } from '@/server/public-content';

export default async function HomePage() {
  const { profile, unavailable } = await loadPublicContent();
  return (
    <>
      <Header name={profile.name} />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        {unavailable && <p className="section-container" role="status">Some portfolio content is temporarily unavailable.</p>}
        <About />
        <Skills />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
