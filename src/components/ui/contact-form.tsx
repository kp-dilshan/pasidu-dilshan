'use client';

import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { T, useTranslate } from '@/components/ui/language';
import { contactDraft } from '@/lib/contact';
import { inquiryLimits, projectTypes, type InquiryCode } from '@/lib/inquiry';

const messages: Record<InquiryCode, string> = {
  saved: 'Your inquiry was saved.',
  invalid: 'Check your details and include at least 10 characters in your project description.',
  forbidden: 'Open the portfolio directly and try again.',
  too_large: 'The inquiry is too long. Shorten your project description.',
  duplicate: 'This inquiry was recently received. Please wait before submitting it again.',
  rate_limited: 'Too many inquiries. Try again in 15 minutes or use email.',
  unavailable: 'The inquiry service is unavailable. Your details are still in the form. You can use email instead.',
};

export function ContactForm({ email }: { email: string }) {
  const t = useTranslate();
  const formRef = useRef<HTMLFormElement>(null);
  const busy = useRef(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<InquiryCode | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    busy.current = true;
    setSubmitting(true);
    setStatus(null);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(12000),
      });
      const result: { code?: InquiryCode } = await response.json();
      if (response.status === 201 && result.code === 'saved') {
        form.reset();
        setStatus('saved');
      } else {
        setStatus(result.code && result.code !== 'saved' && Object.hasOwn(messages, result.code) ? result.code : 'unavailable');
      }
    } catch {
      setStatus('unavailable');
    } finally {
      busy.current = false;
      setSubmitting(false);
    }
  }

  function openEmailDraft() {
    if (!formRef.current) return;
    const data = new FormData(formRef.current);
    const field = (key: string) => String(data.get(key) ?? '');
    const body = [
      field('projectType') && `${t('Project type')}: ${t(field('projectType'))}`,
      field('budget') && `${t('Budget range (optional)')}: ${field('budget')}`,
      field('timeline') && `${t('Timeline (optional)')}: ${field('timeline')}`,
      field('message'),
    ].filter(Boolean).join('\n');
    window.location.href = contactDraft(email, field('name'), field('email'), body);
  }

  return (
    <form ref={formRef} onSubmit={submit} method="post" action="/api/contact" className="surface contact-form" aria-busy={submitting}
      onInputCapture={(event) => {
        const field = event.target;
        if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) field.setCustomValidity('');
      }}
      onInvalidCapture={(event) => {
        const field = event.target;
        if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
          field.setCustomValidity(t(field.validity.valueMissing ? 'Complete this field.' : field.validity.typeMismatch
            ? 'Enter a valid email address.' : 'Check the length and format of this field.'));
        }
      }}>
      <p><T>Send a project inquiry or contact me directly by email.</T>{' '}<a href={`mailto:${email}`}>{email}</a>.</p>
      <fieldset disabled={submitting} className="inquiry-fields">
        <div className="contact-form-row" data-reveal="rise">
          <label><T>Full name</T><input className="contact-field" name="name" autoComplete="name" required maxLength={inquiryLimits.name} /></label>
          <label><T>Email address</T><input className="contact-field" name="email" type="email" autoComplete="email" required maxLength={inquiryLimits.email} /></label>
        </div>
        <label data-reveal="rise"><T>Project type</T><select className="contact-field" name="projectType" required defaultValue="">
          <option value="" disabled>{t('Select a project type')}</option>
          {projectTypes.map((type) => <option value={type} key={type}>{t(type)}</option>)}
        </select></label>
        <div className="contact-form-row" data-reveal="rise">
          <label><T>Budget range (optional)</T><input className="contact-field" name="budget" maxLength={inquiryLimits.budget} /></label>
          <label><T>Timeline (optional)</T><input className="contact-field" name="timeline" maxLength={inquiryLimits.timeline} /></label>
        </div>
        <label data-reveal="rise"><T>Project description</T>
          <textarea className="contact-field" name="message" rows={5} required minLength={10} maxLength={inquiryLimits.message} />
        </label>
        <div className="inquiry-trap" aria-hidden="true">
          <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </fieldset>
      <div className="inquiry-actions">
        <button type="submit" className="button button-primary" disabled={submitting}>
          {t(submitting ? 'Sending inquiry…' : 'Send inquiry')} <ArrowUpRight size={18} aria-hidden />
        </button>
        <button type="button" className="button button-secondary" disabled={submitting} onClick={openEmailDraft}>
          <Mail size={17} aria-hidden /> <T>Open Email Draft</T>
        </button>
      </div>
      <p className="inquiry-status" role="status" aria-live="polite">{status ? t(messages[status]) : ''}</p>
    </form>
  );
}
