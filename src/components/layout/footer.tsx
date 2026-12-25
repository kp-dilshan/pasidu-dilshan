import { T } from '@/components/ui/language';
import { ArrowUp, ContactRound, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Brand } from '@/components/ui/brand';
import { loadPublicContent } from '@/server/public-content';
import { sections } from '@/lib/navigation';
import Link from 'next/link';

export async function Footer() {
  const { profile, socialLinks } = await loadPublicContent();
  return (
    <footer className="site-footer">
      <div className="section-container">
        <div className="footer-grid" data-reveal="rise">
          <div>
            <Brand name={profile.name} />
            <p className="footer-description"><T>{profile.footerDescription}</T></p>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map(({ platform, url }) => {
                const Icon = platform === 'GitHub' ? Github : Linkedin;
                return <a key={platform} href={url} aria-label={platform} className="button button-icon"><Icon size={18} aria-hidden /></a>;
              })}
            </div>
          </div>
          <nav aria-label="Quick links">
            <h2 className="footer-label"><T>{"Quick Links"}</T></h2>
            <ul className="footer-links">
              {sections.map(({ id, label }) => <li key={id}><a href={`#${id}`}><T>{label}</T></a></li>)}
              <li><Link href="/certificates"><T>Certificates</T></Link></li>
              <li><Link href="/github" prefetch={false}><T>GitHub Activity</T></Link></li>
            </ul>
            <Link href="/card" className="button button-secondary mt-3"><ContactRound size={17} aria-hidden /><T>Digital Business Card</T></Link>
          </nav>
          <div>
            <h2 className="footer-label"><T>{"Contact Info"}</T></h2>
            <ul className="footer-contact">
              <li><MapPin size={17} aria-hidden /><span>{profile.location}</span></li>
              <li><Phone size={17} aria-hidden /><a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></li>
              <li><Mail size={17} aria-hidden /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {profile.name}. <T>All rights reserved.</T></p>
          <a href="#home" className="button button-icon" aria-label="Back to top"><ArrowUp size={18} aria-hidden /></a>
        </div>
      </div>
    </footer>
  );
}
