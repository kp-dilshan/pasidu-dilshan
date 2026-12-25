import { createVCard } from '@/lib/business-card';
import { loadPublicContent } from '@/server/public-content';

export async function GET() {
  const { profile, socialLinks } = await loadPublicContent();
  return new Response(createVCard(profile, socialLinks), {
    headers: { 'Content-Type': 'text/vcard; charset=utf-8', 'Content-Disposition': 'attachment; filename="pasidu-dilshan.vcf"' },
  });
}
