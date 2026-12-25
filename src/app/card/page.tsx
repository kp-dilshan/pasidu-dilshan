import type { Metadata } from 'next';
import Script from 'next/script';
import { createElement } from 'react';
import { SmartRoute } from '@/components/ui/smart-route';
import { T } from '@/components/ui/language';
import { profile, socialLinks } from '@/data/profile';
import { portfolioUrl } from '@/lib/business-card';

const cardUrl = new URL('card', portfolioUrl).href;
const description = 'Save Pasidu’s contact details or explore his instrumentation, automation and web projects.';

export const metadata: Metadata = {
  title: 'Digital Business Card | Pasidu Dilshan',
  description,
  alternates: { canonical: cardUrl },
  openGraph: {
    title: `${profile.fullName} | Digital Business Card`,
    description,
    url: cardUrl,
    images: [{ url: new URL('pdk-card/PDK_Business_Card.png', portfolioUrl).href, width: 2160, height: 1200, alt: `${profile.fullName} business card` }],
  },
};

export default function DigitalCard() {
  return <SmartRoute>
    <header className="project-route-heading"><h1><T>Digital Business Card</T></h1></header>
    {createElement('pdk-business-card', { embedded: '' }, (
      <section className="card-fallback surface" aria-label="Contact details">
        <h2>{profile.fullName}</h2>
        <p>{profile.academic.specialization} {profile.academic.position} · {profile.academic.university}</p>
        <p><a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></p>
        <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
        <div className="project-actions">
          <a className="button button-primary" href="/card/contact" download><T>Save contact</T></a>
          <a className="button button-secondary" href="/pdk-card/PDK_Business_Card_Both_Sides.zip" download="PDK_Business_Card_Both_Sides.zip" title="Download business card (front and back PNGs in one ZIP)"><T>Download business card</T></a>
          {socialLinks.map(({ platform, url }) => <a className="button button-secondary" key={platform} href={url}>{platform}</a>)}
        </div>
      </section>
    ))}
    <Script src="/pdk-card/card.js" strategy="afterInteractive" />
  </SmartRoute>;
}
