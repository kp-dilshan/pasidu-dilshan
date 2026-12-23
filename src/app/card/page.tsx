import Image from 'next/image';
import { SmartRoute } from '@/components/ui/smart-route';
import { CardActions } from '@/components/ui/card-actions';
import { T } from '@/components/ui/language';
import { loadPublicContent } from '@/server/public-content';
import { portfolioUrl } from '@/lib/business-card';

export const metadata = { title: 'Digital Business Card | Pasidu Dilshan' };

export default async function DigitalCard() {
  const { profile, socialLinks } = await loadPublicContent();
  return <SmartRoute>
    <header className="project-route-heading"><h1><T>Digital Business Card</T></h1></header>
    <article className="surface digital-card">
      <Image src={profile.heroPortrait} unoptimized={profile.heroPortrait.startsWith('https://')} width={230} height={288} alt={profile.fullName} className="digital-portrait" />
      <div>
        <h2>{profile.fullName}</h2>
        <p><T>{profile.academic.specialization}</T> · <T>{profile.academic.position}</T></p>
        <p>{profile.academic.university}</p>
        <div className="project-actions">
          {socialLinks.map((link) => <a className="button button-secondary" key={link.platform} href={link.url}>{link.platform}</a>)}
          <a className="button button-secondary" href={`mailto:${profile.email}`}><T>Email</T></a>
        </div>
        <CardActions portfolioUrl={portfolioUrl} />
      </div>
      <div className="digital-qr">
        <Image src="/images/portfolio-qr.png" alt="QR code for the production portfolio" width={160} height={160} />
        <a href={portfolioUrl}>{portfolioUrl}</a>
      </div>
    </article>
  </SmartRoute>;
}
