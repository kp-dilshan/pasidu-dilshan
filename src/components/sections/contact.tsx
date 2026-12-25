import { SectionHeading } from '@/components/ui/section-heading';
import { ContactForm } from '@/components/ui/contact-form';
import { loadPublicContent } from '@/server/public-content';
import Link from 'next/link';
import { ContactRound } from 'lucide-react';
import { T } from '@/components/ui/language';

export async function Contact() {
  const { profile } = await loadPublicContent();
  return (
    <section id="contact" className="portfolio-section contact-transition" tabIndex={-1}>
      <div className="section-container contact-layout">
        <div>
          <SectionHeading title="Let's Build Something Amazing" description="Have a project in mind or just want to say hi? Feel free to reach out." />
          <Link href="/card" className="button button-secondary"><ContactRound size={18} aria-hidden /><T>Digital Business Card</T></Link>
        </div>
        <ContactForm email={profile.email} />
      </div>
    </section>
  );
}
