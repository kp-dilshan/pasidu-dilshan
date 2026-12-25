import { profile, socialLinks } from '../data/profile.ts';

export const portfolioUrl = 'https://pasidu-dilshan.vercel.app/';
export const githubUrl = socialLinks.find(({ platform }) => platform === 'GitHub')!.url;
const escapeVCard = (value: string) => value.replace(/[\\;,\r\n]/g, (char) => char === '\n' ? '\\n' : char === '\r' ? '' : '\\' + char);
export function createVCard(identity = profile, profileLinks = socialLinks) {
  const phone = identity.phone.replace(/[^\d+]/g, '');
  const contactLinks = profileLinks.filter(({ platform }) => platform === 'LinkedIn' || platform === 'GitHub');
  return ['BEGIN:VCARD', 'VERSION:3.0', `FN:${escapeVCard(identity.fullName)}`,
    'N:Kariyawasam;Pasidu;Dilshan;;', `EMAIL;TYPE=INTERNET:${escapeVCard(identity.email)}`,
    ...(/^\+?\d{7,15}$/.test(phone) ? [`TEL;TYPE=CELL:${phone}`] : []),
    `ORG:${escapeVCard(identity.academic.university)};${escapeVCard(identity.academic.faculty)}`,
    `TITLE:${escapeVCard(identity.academic.specialization + ' ' + identity.academic.position)}`,
    `URL:${portfolioUrl}`,
    ...contactLinks.map(({ platform, url }) => `X-SOCIALPROFILE;TYPE=${platform.toLowerCase()}:${escapeVCard(url)}`),
    'END:VCARD', ''].join('\r\n');
}
