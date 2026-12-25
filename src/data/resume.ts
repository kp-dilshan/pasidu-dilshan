import type { LearningRecord, ResumeContent } from '../types/portfolio.ts';

export const learning: readonly LearningRecord[] = [
  { id: 'industrial-plc', title: { en: 'Industrial PLC Programming' }, status: 'Currently Learning', skillId: 'plc-programming' },
  { id: 'aws-cloud', title: { en: 'AWS Cloud Computing' }, status: 'Currently Learning', skillId: 'aws-fundamentals' },
  { id: 'aws-prep', title: { en: 'AWS Certified Cloud Practitioner preparation' }, status: 'Currently Learning', skillId: 'aws-practitioner-prep' },
  { id: 'mobile-apps', title: { en: 'Mobile Application Development' }, status: 'Currently Learning', skillId: 'mobile-development' },
  { id: 'engineering-studies', title: { en: 'Engineering and Automation studies' }, status: 'Currently Learning' },
];

export const resume: ResumeContent = {
  summary: { en: 'I program microcontrollers and build web dashboards to control hardware. My interests include IoT, PLC programming and web design.' },
  portfolioProject: {
    title: 'Personal portfolio website',
    description: 'Individual project. I built this searchable, responsive portfolio with Next.js and TypeScript. Contact inquiries are stored in Supabase for review in the admin dashboard.',
  },
  skillIds: [
    'react', 'tailwind', 'responsive-web', 'html5', 'css3', 'javascript', 'git',
    'c-cpp', 'instrumentation', 'control-systems', 'iot', 'pcb-layout', 'solidworks', 'autocad',
  ],
};
