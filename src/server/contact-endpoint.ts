import { inquiryLimits, validateInquiry, type Inquiry, type InquiryCode, type InquiryResult } from '../lib/inquiry.ts';

type Save = (inquiry: Inquiry, request: Request) => Promise<InquiryResult>;
function reply(code: InquiryCode, status: number) {
  return Response.json({ code }, { status, headers: { 'Cache-Control': 'no-store', ...(status === 429 ? { 'Retry-After': '900' } : {}) } });
}

export async function handleInquiry(request: Request, save: Save): Promise<Response> {
  const origin = request.headers.get('origin');
  const fetchSite = request.headers.get('sec-fetch-site');
  // Next.js can normalize the request URL to its internal listener hostname.
  if (fetchSite === 'cross-site' || (fetchSite !== 'same-origin' && origin && origin !== new URL(request.url).origin)) {
    return reply('forbidden', 403);
  }
  if (!/^application\/json(?:\s*;|\s*$)/i.test(request.headers.get('content-type') ?? '') || !request.body) return reply('invalid', 400);
  if (Number(request.headers.get('content-length')) > inquiryLimits.bodyBytes) return reply('too_large', 413);

  let raw = '';
  let size = 0;
  const reader = request.body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let payload: unknown;
  try {
    for (;;) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > inquiryLimits.bodyBytes) {
        await reader.cancel();
        return reply('too_large', 413);
      }
      raw += decoder.decode(chunk.value, { stream: true });
    }
    payload = JSON.parse(raw + decoder.decode());
  } catch {
    return reply('invalid', 400);
  } finally {
    reader.releaseLock();
  }
  const inquiry = validateInquiry(payload);
  if (!inquiry) return reply('invalid', 400);

  try {
    const result = await save(inquiry, request);
    if (result === 'saved') return reply(result, 201);
    if (result === 'duplicate') return reply(result, 409);
    if (result === 'rate_limited') return reply(result, 429);
  } catch {
    // Avoid logging payloads, credentials or provider errors that may contain PII.
  }
  return reply('unavailable', 503);
}
