import { readFile } from 'node:fs/promises';
import { localCvFilename, localCvPath } from '@/server/local-cv';

export async function GET(request: Request) {
  const path = await localCvPath();
  if (!path) return new Response(null, { status: 404 });

  try {
    const pdf = await readFile(path);
    if (pdf.subarray(0, 5).toString() !== '%PDF-') return new Response(null, { status: 404 });
    const disposition = new URL(request.url).searchParams.has('download') ? 'attachment' : 'inline';
    return new Response(new Uint8Array(pdf), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `${disposition}; filename="${localCvFilename}"`,
        'Cache-Control': 'private, no-store',
        'X-Content-Type-Options': 'nosniff',
        'X-Robots-Tag': 'noindex',
      },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}
