import { sections } from '../lib/navigation.ts';
import { publicProjects, webProjects } from './projects.ts';
import { certificates } from './credentials.ts';
import { profile } from './profile.ts';

import type { Command } from '../lib/command-search.ts';
export const commandEntries: readonly Command[] = [
  ...sections.map(({ id, label }) => ({ label, href: `/#${id}`, keywords: id === 'skills' ? 'technical skills' : id === 'about' ? 'about me' : id })),
  { label: 'All Projects', href: '/projects', keywords: 'browse search explorer' },
  ...publicProjects.map(({ title, slug, tags }) => ({ label: title, href: `/projects/${slug}`, keywords: tags.join(' ') })),
  ...webProjects.map(({ title, id }) => ({ label: title, href: `/projects/web-development#${id}` })),
  { label: 'Resume', href: '/resume', keywords: 'cv print' },
  { label: 'Digital Business Card', href: '/card', keywords: 'contact share qr vcard' },
  { label: 'GitHub Activity', href: '/github', keywords: 'repositories public activity' },
  ...certificates.some((item) => item.visibility === 'verified') ? [{ label: 'Certificates', href: '/certificates', keywords: 'credentials awards courses' }] : [],
  { label: 'Switch theme', action: 'theme', keywords: 'dark light settings' },
  { label: 'Switch language', action: 'language', keywords: 'English Sinhala settings' },
];
export const guideEntries = [
  { question: 'What is your engineering background?', answer: `${profile.academic.specialization} · ${profile.academic.position} · ${profile.academic.faculty}, ${profile.academic.university}`, href: '/#about', label: 'About' },
  { question: 'Where can I see your academic qualifications?', answer: 'The education timeline and résumé list academic records and current learning.', href: '/#education', label: 'Education' },
  { question: 'Which technical topics are listed?', answer: 'Browse electronics, automation, software, engineering design, cloud and creative technology.', href: '/#skills', label: 'Skills' },
  { question: 'Where can I find published projects?', answer: 'Browse the web collection and three university case studies.', href: '/projects', label: 'All Projects' },
  { question: 'How can I contact you?', answer: 'Use the public email link or prepare a draft from the contact form.', href: '/#contact', label: 'Contact' },
] as const;
