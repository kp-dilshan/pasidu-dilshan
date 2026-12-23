import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { loadPublicContent } from '@/server/public-content';
import { themeBootstrap } from '@/lib/theme';
import { languageBootstrap } from '@/lib/language';
import { PortfolioTools } from '@/components/ui/portfolio-tools';
import { commandEntries, guideEntries } from '@/data/guide';
import { T } from '@/components/ui/language';
import '@/styles/globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const { profile, settings } = await loadPublicContent();
  return {
    title: settings.title || `${profile.name} | Portfolio`,
    description: settings.description || `Explore ${profile.name}’s projects, skills and ${profile.academic.specialization} studies at the ${profile.academic.university}.`,
    icons: { icon: '/favicon.ico', apple: '/logo192.png' }, manifest: '/manifest.json',
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const { projects, webProjects, certificates, profile } = await loadPublicContent();
  const commands = [
    ...commandEntries.filter(({ href }) => !(href?.startsWith('/projects/') || href === '/certificates')),
    ...projects.map(({ title, slug, tags }) => ({ label: title, href: `/projects/${slug}`, keywords: tags.join(' ') })),
    ...webProjects.map(({ title, id }) => ({ label: title, href: `/projects/web-development#${id}` })),
    ...(certificates.some(({ visibility }) => visibility === 'verified') ? [{ label: 'Certificates', href: '/certificates' }] : []),
  ];
  const guide = guideEntries.map((entry,index) => index === 0 ? { ...entry, answer: `${profile.academic.specialization} · ${profile.academic.position} · ${profile.academic.faculty}, ${profile.academic.university}` } : entry);
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Restore the user's choice before the first paint. */}
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap + '\n' + languageBootstrap }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content"><T>Skip to content</T></a>
        {children}
        <PortfolioTools commandEntries={commands} guideEntries={guide} />
      </body>
    </html>
  );
}
