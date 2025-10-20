import type { APIRoute } from 'astro';
import fs from 'node:fs';
import path from 'node:path';
import { getSessionUsernameFromRequest, hasPermission } from '../../../utils/auth';

function pagesDir() {
  return path.resolve(process.cwd(), 'src/pages/wiki');
}

function safeSlug(s: string): string | null {
  if (typeof s !== 'string') return null;
  const slug = s.toLowerCase().replace(/[^a-z0-9\-]/g, '');
  if (!slug) return null;
  return slug;
}

export const POST: APIRoute = async ({ request }) => {
  const me = getSessionUsernameFromRequest(request);
  if (!me) return new Response(JSON.stringify({ ok: false, error: 'Unauthorized' }), { status: 401 });
  if (!hasPermission(me, 'wiki.delete')) return new Response(JSON.stringify({ ok: false, error: 'Forbidden' }), { status: 403 });
  const body = await request.json().catch(() => ({} as any));
  const slug = safeSlug(body.slug || '');
  if (!slug) return new Response(JSON.stringify({ ok: false, error: 'Invalid slug' }), { status: 400 });
  const file = path.join(pagesDir(), `${slug}.astro`);
  if (!fs.existsSync(file)) return new Response(JSON.stringify({ ok: false, error: 'Not found' }), { status: 404 });
  fs.unlinkSync(file);
  return new Response(JSON.stringify({ ok: true }), { status: 200 });
};
