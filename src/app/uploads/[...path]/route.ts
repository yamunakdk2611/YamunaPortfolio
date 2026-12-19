import { readFile } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { uploadsPath } from '@/lib/uploads';

const TYPES: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
};

export async function GET(request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const segments = (await params).path;
  const filename = segments.length === 1 ? segments[0] : '';
  const type = TYPES[extname(filename).toLowerCase()];
  if (!/^[a-zA-Z0-9._-]+$/.test(filename) || !type) return new Response('Not found', { status: 404 });
  const download = type === 'application/pdf' && new URL(request.url).searchParams.get('download') === '1';
  try {
    const file = await readFile(resolve(uploadsPath(), filename));
    return new Response(new Uint8Array(file), {
      headers: {
        'Content-Type': type,
        'Content-Disposition': download ? 'attachment' : 'inline',
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
