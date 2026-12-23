import type { LearningRecord, ResumeContent } from '../types/portfolio.ts';

export const learning: readonly LearningRecord[] = [
  { id: 'industrial-plc', title: { en: 'Industrial PLC Programming' }, status: 'Currently Learning', skillId: 'plc-programming' },
  { id: 'aws-cloud', title: { en: 'AWS Cloud Computing' }, status: 'Currently Learning', skillId: 'aws-fundamentals' },
  { id: 'aws-prep', title: { en: 'AWS Certified Cloud Practitioner preparation' }, status: 'Currently Learning', skillId: 'aws-practitioner-prep' },
  { id: 'mobile-apps', title: { en: 'Mobile Application Development' }, status: 'Currently Learning', skillId: 'mobile-development' },
  { id: 'engineering-studies', title: { en: 'Engineering and Automation studies' }, status: 'Currently Learning' },
];

export const resume: ResumeContent = {
  summary: { en: 'Interested in practical engineering projects that combine electronics, automation and software. Areas of interest include embedded systems, IoT, PCB design and responsive web development.' },
  skillIds: [
    'react', 'tailwind', 'responsive-web', 'html5', 'css3', 'javascript', 'git',
    'c-cpp', 'instrumentation', 'control-systems', 'iot', 'pcb-layout', 'solidworks', 'autocad',
  ],
};
