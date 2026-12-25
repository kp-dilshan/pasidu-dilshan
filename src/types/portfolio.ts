export interface LocalizedText {
  en: string;
  si?: string;
}

export interface AcademicIdentity {
  university: string;
  faculty: string;
  degree: string;
  specialization: string;
  position: string;
  /** Historical snapshot. Public views use the stable position. */
  semesterSnapshot?: { asOf: string; year: number; semester: number };
}

export interface Profile {
  name: string;
  fullName: string;
  shortName: string;
  country: string;
  city: string;
  academic: AcademicIdentity;
  biography: readonly LocalizedText[];
  professionalTitle?: LocalizedText;
  availability?: LocalizedText;
  profileInterests: readonly { area: LocalizedText; topics: LocalizedText }[];
  footerDescription: string;
  portrait: string;
  heroPortrait: string;
  email: string;
  phone: string;
  location: string;
}

export type SkillCategoryId = string;
export type SkillIcon = 'CircuitBoard' | 'Gauge' | 'CodeXml' | 'DraftingCompass' | 'Cloud' | 'Palette' | 'Github';
export type SkillStatus = 'Applied in Projects' | 'Working Knowledge' | 'Fundamentals' | 'Currently Learning';

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  icon: SkillIcon;
  translations?: { si?: { title: string } };
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategoryId;
  description: string;
  /** Undefined when the level needs evidence. */
  status?: SkillStatus;
  icon: SkillIcon;
  projectIds: readonly string[];
  visibility: 'public' | 'draft';
  translations?: { si?: { name: string; description: string } };
}

export interface LearningRecord {
  id: string;
  title: LocalizedText;
  status: 'Currently Learning';
  skillId?: string;
}

export interface Education {
  id: number | string;
  period?: string;
  title: string;
  institution: string;
  icon: 'Book' | 'Award' | 'Code' | 'Calendar' | 'GraduationCap';
  details: readonly string[];
  status?: string;
  ownerReview?: string;
  translations?: { si?: { title: string; details: readonly string[] } };
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: readonly string[];
  image: string;
  icon: 'ShoppingBag' | 'Briefcase' | 'Plane' | 'BookOpen' | 'GraduationCap' | 'Scissors';
  designUrl: string;
  demoUrl?: string;
  repositoryUrl?: string;
  color: string;
  verified?: { summary: string; evidenceUrl: string; technologies: readonly string[] };
}

export interface Certificate {
  id: string;
  category?: string;
  title: string;
  issuer: string;
  issuedOn?: string;
  credentialId?: string;
  verificationUrl?: string;
  image?: string;
  status: 'planned' | 'in-progress' | 'completed' | 'participated';
  visibility: 'draft' | 'verified';
}

export interface Service {
  title: string;
  description: string;
}

export interface SocialLink {
  platform: 'GitHub' | 'LinkedIn' | 'X' | 'Dribbble' | 'Behance';
  url: string;
}

export interface ResumeContent {
  summary: LocalizedText;
  skillIds: readonly string[];
  approvedPdf?: { viewUrl: string; downloadUrl: string; filename: string };
  portfolioProject?: { title: string; description: string };
}
