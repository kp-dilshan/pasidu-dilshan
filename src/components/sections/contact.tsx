import { SectionHeading } from '@/components/ui/section-heading';
import { ContactForm } from '@/components/ui/contact-form';
import { loadPublicContent } from '@/server/public-content';

export async function Contact() {
  const { profile } = await loadPublicContent();
  return (
    <section id="contact" className="portfolio-section contact-transition" tabIndex={-1}>
      <div className="section-container contact-layout">
        <SectionHeading title="Let's Build Something Amazing" description="Have a project in mind or just want to say hi? Feel free to reach out." />
        <ContactForm email={profile.email} />
      </div>
    </section>
  );
}
