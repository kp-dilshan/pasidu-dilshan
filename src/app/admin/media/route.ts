import { ownerSession } from '@/server/admin-auth';
import { mediaTypes } from '@/lib/admin-content';

const maxSize = 25 * 1024 * 1024;
const keyPattern = /^uploads\/[a-f0-9-]{36}\.(jpg|png|webp|avif|mp4|webm|pdf)$/;
function json(value: object, status: number) {
  return Response.json(value, { status, headers: { 'Cache-Control': 'private, no-store' } });
}
export async function POST(request: Request) {
  const site = request.headers.get('sec-fetch-site');
  if (site === 'cross-site' || (site !== 'same-origin' && request.headers.get('origin') !== new URL(request.url).origin)) {
    return json({ error: 'Invalid origin.' }, 403);
  }
  const session = await ownerSession();
  if (!session) return json({ error: 'Owner access is required.' }, 403);
  const length = Number(request.headers.get('content-length'));
  if (!Number.isInteger(length) || length < 1 || length > 4096) return json({ error: 'Invalid upload request.' }, 413);
  try {
    const input = await request.json();
    if (!input || typeof input !== 'object') return json({ error: 'Invalid upload request.' }, 400);
    const privateBucket = session.client.storage.from('portfolio-private');
    const publicBucket = session.client.storage.from('portfolio-public');
    if (input.intent === 'prepare') {
      const { mime, size, approved } = input;
      if (typeof mime !== 'string' || !Object.hasOwn(mediaTypes,mime) || !Number.isInteger(size) || size < 1 || size > maxSize) {
        return json({ error: 'Upload an approved image, MP4, WebM, or PDF within 25 MiB.' }, 400);
      }
      const key = `uploads/${crypto.randomUUID()}.${mediaTypes[mime as keyof typeof mediaTypes]}`;
      const target = approved === true ? publicBucket : privateBucket;
      const result = await target.createSignedUploadUrl(key);
      if (result.error) return json({ error: 'Storage could not authorize the upload.' }, 502);
      return json({ key, signedUrl: result.data.signedUrl }, 200);
    }
    if (typeof input.key !== 'string' || !keyPattern.test(input.key)) return json({ error: 'Invalid asset key.' }, 400);
    if (input.intent === 'publish') {
      const result = await privateBucket.move(input.key,input.key,{ destinationBucket: 'portfolio-public' });
      if (result.error) return json({ error: 'Could not publish the private file.' }, 502);
      return json({ key: input.key, url: publicBucket.getPublicUrl(input.key).data.publicUrl, public: true }, 200);
    }
    if (input.intent === 'withdraw') {
      const result = await publicBucket.move(input.key,input.key,{ destinationBucket: 'portfolio-private' });
      if (result.error) return json({ error: 'Could not move the public file to private storage.' }, 502);
      return json({ key: input.key, public: false }, 200);
    }
    if (input.intent === 'verify' || input.intent === 'preview') {
      if (input.intent === 'verify' && input.approved === true) {
        const result = await publicBucket.info(input.key);
        if (result.error) return json({ error: 'Could not verify the public file.' }, 502);
        return json({ key: input.key, url: publicBucket.getPublicUrl(input.key).data.publicUrl, public: true }, 200);
      }
      const preview = await privateBucket.createSignedUrl(input.key,120);
      if (preview.error) return json({ error: 'Private file could not be opened.' }, 502);
      return json({ key: input.key, preview: preview.data.signedUrl, public: false }, 200);
    }
    return json({ error: 'Invalid upload request.' }, 400);
  } catch {
    return json({ error: 'Storage request could not be completed.' }, 503);
  }
}
