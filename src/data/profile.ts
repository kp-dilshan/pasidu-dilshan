import type { Profile, SocialLink } from '../types/portfolio.ts';

export const profile: Profile = {
  name: 'Pasidu Dilshan',
  fullName: 'Pasidu Dilshan Kariyawasam',
  shortName: 'P.D. Kariyawasam',
  country: 'Sri Lanka',
  city: 'Galle',
  academic: {
    university: 'University of Colombo',
    faculty: 'Faculty of Technology',
    degree: 'Bachelor of Engineering Technology Honours',
    specialization: 'Instrumentation and Automation',
    position: 'Undergraduate',
    semesterSnapshot: { asOf: '2026-11', year: 2, semester: 1 },
  },
  biography: [
    { en: 'I build practical solutions that bring hardware and software together. My interests span electronics, embedded systems, industrial automation, IoT and software development.' },
    { en: 'Alongside my engineering studies, I explore cloud computing, engineering design, creative technology and AI-assisted development. I aim to build reliable tools while developing my engineering and software skills.' },
  ],
  profileInterests: [
    { area: { en: 'Engineering' }, topics: { en: 'Electronics, embedded systems, IoT and industrial automation.' } },
    { area: { en: 'Software development' }, topics: { en: 'Responsive websites, UI/UX and mobile application development.' } },
    { area: { en: 'Creative technology' }, topics: { en: 'Vector graphics, visual storytelling and AI-assisted creative tools.' } },
  ],
  footerDescription: 'Instrumentation and Automation undergraduate exploring electronics, software and creative technology.',
  portrait: '/bg.png',
  heroPortrait: '/images/hero-portrait.webp',
  email: 'kariyawasampasidu@gmail.com',
  phone: '+94 756438176',
  location: 'Udagedara Wattha, Galle, Sri Lanka',
};

export const socialLinks: readonly SocialLink[] = [
  { platform: 'GitHub', url: 'https://github.com/kp-dilshan' },
  { platform: 'LinkedIn', url: 'https://lk.linkedin.com/in/kariyawasam-pasidu-3b7167338' },
];
