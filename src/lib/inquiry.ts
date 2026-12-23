export const projectTypes = [
  'Website Development', 'Embedded Systems', 'IoT Projects', 'Industrial Automation',
  'PCB Design', 'Creative Design', 'Internship Opportunity', 'Collaboration', 'Other',
] as const;

export const inquiryLimits = { name: 100, email: 254, budget: 80, timeline: 100, message: 2500, bodyBytes: 12288 };
export type Inquiry = {
  name: string;
  email: string;
  projectType: typeof projectTypes[number];
  budget: string | null;
  timeline: string | null;
  message: string;
};
export type InquiryResult = 'saved' | 'duplicate' | 'rate_limited' | 'unavailable';
export type InquiryCode = InquiryResult | 'invalid' | 'forbidden' | 'too_large';

export function validateInquiry(value: unknown): Inquiry | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  function field(key: string, max: number, required = false, multiline = false) {
    const raw = input[key];
    if (!required && (raw === undefined || raw === null)) return '';
    if (typeof raw !== 'string') return null;
    const text = raw.trim();
    const controls = multiline ? /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/ : /[\u0000-\u001f\u007f]/;
    if ((required && !text) || text.length > max || controls.test(text)) return null;
    return text;
  }
  if (input.website !== undefined && input.website !== '') return null;
  const name = field('name', inquiryLimits.name, true);
  const email = field('email', inquiryLimits.email, true)?.toLowerCase();
  const budget = field('budget', inquiryLimits.budget);
  const timeline = field('timeline', inquiryLimits.timeline);
  const message = field('message', inquiryLimits.message, true, true);
  const projectType = projectTypes.find((type) => type === input.projectType);
  if (!name || !email || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)
    || !projectType || budget === null || timeline === null || !message || message.length < 10) return null;
  return { name, email, projectType, budget: budget || null, timeline: timeline || null, message };
}
