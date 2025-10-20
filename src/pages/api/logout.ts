import type { APIRoute } from 'astro';
import { clearSessionCookie } from '../../utils/auth';

export const POST: APIRoute = async () => {
  const clr = clearSessionCookie();
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Set-Cookie': clr, 'Content-Type': 'application/json' },
  });
};
