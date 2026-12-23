import type { Certificate, Service } from '../types/portfolio.ts';

export const certificates: readonly Certificate[] = [
  { id: 'aws-iot', title: 'Getting Started with AWS IoT', issuer: 'AWS Training & Certification',
    issuedOn: '2026-12-20', category: 'Cloud & IoT', image: '/images/certificates/aws-iot.webp', status: 'completed', visibility: 'verified' },
  { id: 'uom-python', title: 'Python for Beginners', issuer: 'University of Moratuwa · CODL',
    issuedOn: '2022-09-30', category: 'Programming', verificationUrl: 'https://open.uom.lk/verify', status: 'participated', visibility: 'draft' },
  { id: 'uom-web', title: 'Web Design for Beginners', issuer: 'University of Moratuwa · CODL',
    category: 'Web Design', verificationUrl: 'https://open.uom.lk/verify', status: 'participated', visibility: 'draft' },
];
export const services: readonly Service[] = [];
