import { T } from '@/components/ui/language';
import { DownloadCv } from '@/components/ui/download-cv';
import { ArrowDown, Github, Linkedin } from 'lucide-react';
import { HeroBackground } from '@/components/hero/hero-background';
import { HeroMotion } from '@/components/hero/hero-motion';
import { HeroPortrait } from '@/components/hero/hero-portrait';
import { MagneticLink } from '@/components/hero/magnetic-link';
import { RotatingInterests } from '@/components/hero/rotating-interests';
import { heroContent } from '@/data/hero';
import { loadPublicContent } from '@/server/public-content';
import type { Profile } from '@/types/portfolio';

function HeroTypography({ profile }: { profile: Profile }) {
  const [givenName, ...remainingName] = profile.name.split(' ');
  const { specialization, position, university } = profile.academic;
  return (
    <div className="cinematic-title">
      <p className="cinematic-discipline hero-reveal"><T>{profile.professionalTitle?.en || specialization.replace(' and ', ' & ')}</T></p>
      <h1><span className="hero-reveal">{givenName}</span>{' '}<span className="hero-reveal">{remainingName.join(' ')}<b>.</b></span></h1>
      <div className="hero-academic hero-reveal">
        <p><T>{specialization.replace(' and ', ' & ')}</T> <T>{position}</T></p>
        <p>{university}</p>
      </div>
    </div>
  );
}

export async function Hero() {
  const { profile, socialLinks, settings, resume } = await loadPublicContent();
  return (
      <HeroMotion>
      <HeroBackground />
      <div className="section-container cinematic-layout">
        <HeroTypography profile={profile} />
        <div className="cinematic-visual hero-reveal">
          <HeroPortrait name={profile.name} src={profile.heroPortrait} />
        </div>
        <div className="cinematic-details">
          <p className="cinematic-description hero-reveal"><T>{settings.introduction.en || heroContent.description}</T></p>
          <RotatingInterests interests={heroContent.interests} />
          <div className="cinematic-actions hero-reveal">
            <MagneticLink href="#projects" variant="primary">Explore My Work</MagneticLink>
            <MagneticLink href="#contact" variant="secondary">Let&apos;s Talk</MagneticLink>
            <DownloadCv pdf={resume.approvedPdf} />
          </div>
          <div className="hero-socials" aria-label="Social links">
            {socialLinks.map(({ platform, url }) => {
              const Icon = platform === 'GitHub' ? Github : Linkedin;
              return <a key={platform} href={url} aria-label={platform} className="button button-icon"><Icon size={18} aria-hidden /></a>;
            })}
          </div>
        </div>
        <a href="#skills" className="hero-scroll"><ArrowDown size={16} aria-hidden /> <span><T>{"Scroll to skills"}</T></span></a>
      </div>
      </HeroMotion>
  );
}
