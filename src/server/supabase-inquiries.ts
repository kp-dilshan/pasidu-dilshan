import 'server-only';

import { createHmac } from 'node:crypto';
import { isIP } from 'node:net';
import type { Inquiry, InquiryResult } from '@/lib/inquiry';

export async function saveInquiry(inquiry: Inquiry, request: Request): Promise<InquiryResult> {
  const base = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  const secret = process.env.CONTACT_RATE_LIMIT_SECRET;
  if (!base || !key || !secret || secret.length < 32) return 'unavailable';

  try {
    const url = new URL(base);
    const local = process.env.NODE_ENV !== 'production' && ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname);
    if (url.username || url.password || (url.protocol !== 'https:' && !(local && url.protocol === 'http:'))) return 'unavailable';

    // Only trust the platform-owned header on Vercel. Other hosts share a conservative bucket.
    const edgeIp = process.env.VERCEL === '1' ? request.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim() : undefined;
    const client = edgeIp && isIP(edgeIp) ? edgeIp.toLowerCase() : 'shared';
    const digest = (domain: string, value: string) => createHmac('sha256', secret).update(domain + ':' + value).digest('hex');
    const fingerprint = JSON.stringify([inquiry.email, inquiry.projectType, inquiry.budget, inquiry.timeline,
      inquiry.message.replace(/\s+/g, ' ')]);
    const response = await fetch(new URL('/rest/v1/rpc/submit_portfolio_inquiry', url), {
      method: 'POST',
      cache: 'no-store',
      headers: {
        apikey: key,
        'Content-Type': 'application/json',
        ...(key.startsWith('eyJ') ? { Authorization: `Bearer ${key}` } : {}),
      },
      signal: AbortSignal.timeout(6000),
      body: JSON.stringify({
        p_name: inquiry.name, p_email: inquiry.email, p_project_type: inquiry.projectType,
        p_budget: inquiry.budget, p_timeline: inquiry.timeline, p_description: inquiry.message,
        p_rate_key: digest('rate', client), p_duplicate_key: digest('duplicate', fingerprint),
      }),
    });
    if (!response.ok) return 'unavailable';
    const result: unknown = await response.json();
    return result === 'saved' || result === 'duplicate' || result === 'rate_limited' ? result : 'unavailable';
  } catch {
    return 'unavailable';
  }
}
