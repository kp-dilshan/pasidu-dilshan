import 'server-only';
import { cache } from 'react';
import { profile as originalProfile, socialLinks as originalSocial } from '@/data/profile';
import { publicProjects as originalProjects, projectCategories as originalCategories, webProjects as originalWeb } from '@/data/projects';
import type { ShowcaseProject } from '@/data/projects';
import { skills as originalSkills, skillCategories as originalSkillCategories } from '@/data/skills';
import { education as originalEducation } from '@/data/education';
import { certificates as originalCertificates } from '@/data/credentials';
import { learning as originalLearning, resume as originalResume } from '@/data/resume';
import { safeAsset } from '@/lib/admin-content';
import { localCvFilename, localCvPath } from './local-cv';
import type { Certificate, Education, LearningRecord, LocalizedText, Profile, Project, ResumeContent, Skill, SkillCategory, SocialLink } from '@/types/portfolio';

type Row = Record<string, unknown>;
const object = (value: unknown): Row => value && typeof value === 'object' && !Array.isArray(value) ? value as Row : {};
const rows = (value: unknown): Row[] => Array.isArray(value) ? value.map(object) : [];
const str = (value: unknown, fallback = '') => typeof value === 'string' ? value : fallback;
const strings = (value: unknown): string[] => Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
const link = (value: unknown, fallback = '') => typeof value === 'string' && safeAsset(value) && !value.includes('/object/authenticated/') ? value : fallback;
const localized = (value: unknown, fallback = ''): LocalizedText => ({ en: str(object(value).en, fallback), si: str(object(value).si) || undefined });
const emptyResume: ResumeContent = { summary: { en: '' }, skillIds: [] };
const baseline = {
  profile: originalProfile, socialLinks: originalSocial, projects: originalProjects, categories: originalCategories,
  webProjects: originalWeb, skills: originalSkills, skillCategories: originalSkillCategories, education: originalEducation,
  certificates: originalCertificates, learning: originalLearning, resume: originalResume,
  settings: { title: '', description: '', introduction: { en: '' } as LocalizedText }, unavailable: false,
};
type SiteContent = {
  profile: Profile; socialLinks: readonly SocialLink[]; projects: readonly ShowcaseProject[]; categories: readonly string[];
  webProjects: readonly Project[]; skills: readonly Skill[]; skillCategories: readonly SkillCategory[]; education: readonly Education[];
  certificates: readonly Certificate[]; learning: readonly LearningRecord[]; resume: ResumeContent;
  settings: typeof baseline.settings; unavailable: boolean;
};
export const loadPublicContent = cache(async (): Promise<SiteContent> => {
  const localPdf = await localCvPath() ? {
    viewUrl: '/resume/cv', downloadUrl: '/resume/cv?download', filename: localCvFilename,
  } : undefined;
  if (process.env.PORTFOLIO_CONTENT_SOURCE !== 'supabase') return {
    ...baseline, resume: { ...originalResume, approvedPdf: localPdf },
  };
  const unavailable: SiteContent = { ...baseline, projects: [], categories: [], webProjects: [], skills: [], education: [], certificates: [], learning: [], resume: emptyResume, unavailable: true };
  try {
    const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) return unavailable;
    const response = await fetch(new URL('/rest/v1/rpc/portfolio_public_content',url), {
      headers: { apikey: key }, cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) return unavailable;
    const packet = object(await response.json());
    const settingsRows = rows(packet.site_settings);
    if (settingsRows.find((entry) => entry.id === 'content-source')?.value !== true) return unavailable;
    const row = rows(packet.profiles).find((entry) => entry.id === 'pasidu-dilshan');
    const profileBody = object(row?.content);
    const academic = object(profileBody.academic);
    const site = object(settingsRows.find((entry) => entry.id === 'website')?.value);
    const portrait = link(profileBody.heroPortrait, originalProfile.heroPortrait);
    const email = str(site.email) || str(profileBody.email, originalProfile.email);
    const profile: Profile = {
      ...originalProfile, fullName: str(row?.full_name, originalProfile.fullName), name: str(row?.display_name, originalProfile.name),
      heroPortrait: portrait, portrait: link(profileBody.portrait, portrait),
      academic: {
        university: str(academic.university, originalProfile.academic.university), faculty: str(academic.faculty, originalProfile.academic.faculty),
        degree: str(academic.degree, originalProfile.academic.degree), specialization: str(academic.specialization, originalProfile.academic.specialization),
        position: str(academic.position, originalProfile.academic.position),
      },
      biography: Array.isArray(profileBody.biography) ? profileBody.biography.map((paragraph) => localized(paragraph)) : [],
      city: str(profileBody.city, originalProfile.city), country: str(profileBody.country,originalProfile.country),
      footerDescription: str(profileBody.footerDescription, originalProfile.footerDescription), location: str(profileBody.location, originalProfile.location),
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : originalProfile.email,
      phone: str(site.phone) || str(profileBody.phone, originalProfile.phone),
      professionalTitle: localized(profileBody.professionalTitle), availability: localized(profileBody.availability),
      profileInterests: rows(profileBody.interests).map((item) => ({ area: localized(item.area), topics: localized(item.topics) })),
    };
    const social = site.socialLinks ?? profileBody.socialLinks;
    const socialLinks = Array.isArray(social) ? rows(social).flatMap((entry): SocialLink[] => {
      const platform = str(entry.platform) as SocialLink['platform'];
      const url = link(entry.url);
      return ['GitHub','LinkedIn','X','Dribbble','Behance'].includes(platform) && url ? [{ platform, url }] : [];
    }) : originalSocial;
    const categories = rows(packet.project_categories);
    const rawMedia = rows(packet.project_media);
    const visibleSkills = rows(packet.skills);
    const skillsSet = new Set(visibleSkills.map(({ id }) => str(id)));
    const associations = rows(packet.project_skills).filter((entry) => skillsSet.has(str(entry.skill_id)));
    const rawProjects = rows(packet.projects);
    const files = (id: unknown) => rawMedia.filter((entry) => entry.project_id === id && entry.kind === 'image')
      .map((entry) => ({ src: link(entry.url), alt: str(entry.alt_text) })).filter(({ src }) => src);
    const projects = rawProjects.filter((entry) => !entry.parent_id).map((entry): ShowcaseProject => {
      const body = object(entry.content);
      const [cover, ...gallery] = files(entry.id);
      const video = object(body.video);
      const videoMedia = rawMedia.find((file) => file.project_id === entry.id && file.kind === 'video');
      const videoSrc = link(video.src ?? videoMedia?.url);
      return {
        id: str(entry.id), slug: str(entry.slug), title: str(entry.title), summary: str(entry.summary),
        category: str(categories.find(({ id }) => id === entry.category_id)?.label), status: str(body.status, 'Published'),
        cover: cover ?? { src: '/logo192.png', alt: str(entry.title) }, gallery, tags: strings(body.tags),
        featured: body.featured === true, publication: 'public', relatedSkillIds: associations.filter((a) => a.project_id === entry.id).map((a) => str(a.skill_id)),
        sections: rows(body.sections).map((section) => ({ title: str(section.title), text: str(section.text) })),
        links: rows(body.links).map((item) => ({ label: str(item.label), url: link(item.url) })).filter(({ url }) => url),
        ...(videoSrc ? { video: { src: videoSrc, title: str(video.title, 'Project demonstration'), poster: link(video.poster),
          captions: link(video.captions) || undefined } } : {}),
      };
    });
    projects.sort((a,b) => Number(b.featured === true) - Number(a.featured === true));
    const webProjects = rawProjects.filter(({ parent_id }) => parent_id === 'web-development').map((entry): Project => {
      const body = object(entry.content);
      const links = rows(body.links);
      const projectLink = (label: string) => link(links.find((item) => item.label === label)?.url);
      return { id: str(entry.id), title: str(entry.title), description: str(entry.summary), tech: strings(body.tags), image: files(entry.id)[0]?.src ?? '/logo192.png',
        designUrl: projectLink('View on Behance'), demoUrl: projectLink('Live Demo'), repositoryUrl: projectLink('Source Code'), icon: 'Briefcase', color: '' };
    });
    const skillCategories: SkillCategory[] = [...originalSkillCategories];
    const skillSettings = rows(settingsRows.find(({ id }) => id === 'skill-categories')?.value);
    for (const item of skillSettings) {
      const id = str(item.id);
      const title = str(item.title);
      if (!id || !title) continue;
      const position = skillCategories.findIndex((category) => category.id === id);
      if (position >= 0) skillCategories[position] = { ...skillCategories[position], title };
      else skillCategories.push({ id, title, icon: 'CodeXml' });
    }
    const skills = visibleSkills.map((entry): Skill => {
      const category = str(entry.category);
      if (!skillCategories.some(({ id }) => id === category)) skillCategories.push({ id: category, title: category, icon: 'CodeXml' });
      const original = originalSkills.find(({ id }) => id === entry.id);
      const level = str(entry.proficiency) as Skill['status'];
      return { id: str(entry.id), name: str(entry.name), description: str(entry.description), category,
        status: level || undefined, icon: original?.icon ?? 'CodeXml', visibility: 'public',
        projectIds: associations.filter((a) => a.skill_id === entry.id).map((a) => str(a.project_id)), translations: original?.translations };
    });
    const education = rows(packet.education).map((entry): Education => {
      const body = object(entry.content);
      const icon = str(body.icon);
      const original = originalEducation.find(({ id }) => String(id) === entry.id);
      const si = object(object(body.translations).si);
      return { id: str(entry.id), title: str(entry.title), institution: str(entry.institution), period: str(entry.period) || undefined,
        details: strings(body.details), status: str(body.status) || undefined,
        translations: si.title ? { si: { title: str(si.title), details: strings(si.details) } } : undefined,
        icon: ['Book','Award','Code','Calendar','GraduationCap'].includes(icon) ? icon as Education['icon'] : original?.icon ?? 'GraduationCap' };
    });
    const certificates = rows(packet.certificates).map((entry): Certificate => ({
      id: str(entry.id), title: str(entry.title), issuer: str(entry.issuer), category: str(entry.category), issuedOn: str(entry.issued_on) || undefined,
      status: str(entry.credential_status, 'completed') as Certificate['status'], verificationUrl: link(entry.verification_url) || undefined,
      image: link(entry.image_url) || undefined, visibility: 'verified',
    }));
    const summary = object(settingsRows.find(({ id }) => id === 'resume')?.value);
    const cv = object(settingsRows.find(({ id }) => id === 'cv')?.value);
    const pdf = link(cv.url);
    const filename = str(cv.filename, 'portfolio-cv.pdf').replace(/[^a-zA-Z0-9_.-]/g, '-') || 'portfolio-cv.pdf';
    let managedPdf: ResumeContent['approvedPdf'];
    if (pdf && /\.pdf(?:\?|$)/i.test(pdf)) {
      if (/\/storage\/v1\/object\/public\/portfolio-public\//.test(pdf) && pdf.startsWith('https://')) {
        const asset = new URL(pdf);
        asset.searchParams.delete('download');
        const viewUrl = asset.href;
        asset.searchParams.set('download', filename);
        managedPdf = { viewUrl, downloadUrl: asset.href, filename };
      } else {
        managedPdf = { viewUrl: pdf, downloadUrl: pdf, filename };
      }
    }
    const project = object(summary.portfolioProject);
    const portfolioProject = str(project.title) && str(project.description)
      ? { title: str(project.title), description: str(project.description) } : undefined;
    const resume: ResumeContent = { summary: localized(summary.summary), skillIds: strings(summary.skillIds),
      approvedPdf: localPdf ?? managedPdf, portfolioProject };
    const learning = rows(settingsRows.find(({ id }) => id === 'learning')?.value).map((entry): LearningRecord => ({
      id: str(entry.id), title: localized(entry.title), status: 'Currently Learning', skillId: str(entry.skillId) || undefined,
    })).filter((entry) => !entry.skillId || skillsSet.has(entry.skillId));
    return { profile, socialLinks, projects, categories: categories.map(({ label }) => str(label)), webProjects, skills, skillCategories, education, certificates, learning, resume,
      settings: { title: str(site.title), description: str(site.description), introduction: localized(site.introduction) }, unavailable: false };
  } catch { return unavailable; }
});
