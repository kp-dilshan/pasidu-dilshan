import { handleInquiry } from '@/server/contact-endpoint';
import { saveInquiry } from '@/server/supabase-inquiries';

export const runtime = 'nodejs';

export function POST(request: Request) {
  return handleInquiry(request, saveInquiry);
}
