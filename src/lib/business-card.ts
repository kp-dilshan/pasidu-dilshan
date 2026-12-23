import { profile, socialLinks } from '../data/profile.ts';

export const portfolioUrl = 'https://pasidu-dilshan.vercel.app/';
export const githubUrl = socialLinks.find(({ platform }) => platform === 'GitHub')!.url;
const escapeVCard = (value: string) => value.replace(/[\\;,\r\n]/g, (char) => char === '\n' ? '\\n' : char === '\r' ? '' : '\\' + char);
export function createVCard(identity = profile) {
  return ['BEGIN:VCARD', 'VERSION:3.0', `FN:${escapeVCard(identity.fullName)}`,
    'N:Kariyawasam;Pasidu Dilshan;;;', `EMAIL;TYPE=INTERNET:${escapeVCard(identity.email)}`,
    `TITLE:${escapeVCard(identity.academic.specialization + ' ' + identity.academic.position)}`,
    `URL:${portfolioUrl}`, 'END:VCARD', ''].join('\r\n');
}
