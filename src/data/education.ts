import type { Education } from '../types/portfolio.ts';
import { profile } from './profile.ts';

export const education: readonly Education[] = [
  {
    id: 1,
    period: '2018–2020',
    title: 'GCE Ordinary Level',
    institution: 'N. Vijitha College',
    icon: 'Book',
    details: [
      'Completed Ordinary Level examinations',
      'Mathematics — B',
      'Science — B',
      'English — C',
    ],
  },
  {
    id: 2,
    period: '2020–2023',
    title: 'GCE Advanced Level',
    institution: 'Nagoda Royal College',
    icon: 'Award',
    details: [
      'Technology stream',
      'Science for Technology — A',
      'Information and Communication Technology — A',
      'Engineering Technology — B',
      'District Rank — 32',
    ],
  },
  {
    id: 3,
    period: '2023–2024',
    title: 'Advanced Diploma in Web Development',
    institution: 'IJSE',
    icon: 'Code',
    details: [
      'Comprehensive web development program',
      'Full-stack development training',
      'Industry-focused curriculum',
      'Practical project experience',
    ],
  },
  {
    id: 4,
    period: '2025–Present (last recorded)',
    title: 'AutoCAD and Revit Course',
    institution: 'Dream Cad Academy',
    icon: 'Calendar',
    status: 'Last recorded as ongoing',
    ownerReview: 'Confirm current completion status and Revit learning level.',
    details: ['Six-month architecture course focused on AutoCAD, Revit and civil architecture'],
  },
  {
    id: 5,
    period: 'July 2025–Present · Expected graduation 2029',
    title: profile.academic.degree,
    institution: profile.academic.university,
    icon: 'GraduationCap',
    status: profile.academic.position,
    details: [
      profile.academic.faculty,
      `Specialization in ${profile.academic.specialization}`,
      'Focus on instrumentation, automation, control systems and industrial technologies',
    ],
  },
];
