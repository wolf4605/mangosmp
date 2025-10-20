import type { APIRoute } from 'astro';
import { validateCredentials, createSessionCookie } from '../../utils/auth';

export const POST: APIRoute = async ({ request }) => {
  try {
    const url = new URL(request.url);
    const accept = request.headers.get('accept') || '';
    const contentType = request.headers.get('content-type') || '';
    const referer = request.headers.get('referer') || '';
    let username = '';
    let password = '';
    let redirectTo = url.searchParams.get('redirect') || '';
    const debugMode = url.searchParams.get('debug') === '1';
    let parseMode = 'unknown';
    let rawTextSample = '';

    // Read body ONCE depending on content-type; otherwise, use raw text fallback
    if (contentType.includes('application/json')) {
      const data = await request.json().catch(() => ({} as any));
      username = String(data?.username || '').trim();
      password = String(data?.password || '');
      if (!redirectTo) redirectTo = String(data?.redirect || '');
      parseMode = 'json';
    } else if (contentType.includes('application/x-www-form-urlencoded') || contentType.includes('multipart/form-data')) {
      const form = await request.formData();
      username = String(form.get('username') || '').trim();
      password = String(form.get('password') || '');
      if (!redirectTo) redirectTo = String(form.get('redirect') || '');
      parseMode = 'form';
    } else {
      const text = await request.text().catch(() => '');
      if (text) {
        // Try JSON
        try {
          const data = JSON.parse(text);
          username = String(data?.username || '').trim();
          password = String(data?.password || '');
          if (!redirectTo) redirectTo = String(data?.redirect || '');
          parseMode = 'text-json';
        } catch {
          // Try URL-encoded
          const sp = new URLSearchParams(text);
          username = String(sp.get('username') || '').trim();
          password = String(sp.get('password') || '');
          if (!redirectTo) redirectTo = String(sp.get('redirect') || '');
          parseMode = 'text-urlencoded';
        }
        rawTextSample = text.slice(0, 300);
      }
    }

  // Fallback: allow credentials from query string if body parsing failed
  if (!username) username = String(url.searchParams.get('username') || '').trim();
  if (!password) password = String(url.searchParams.get('password') || '');

  const shouldRedirectOnError = !!redirectTo || accept.includes('text/html') || referer.includes('/staff');

    const wantsJson = accept.includes('application/json') && !accept.includes('text/html');
    if (!username || !password) {
      if (debugMode) {
        return new Response(JSON.stringify({ ok: false, error: 'Missing credentials', debug: { contentType, accept, referer, redirectTo, parseMode, username, passwordLength: (password||'').length, rawTextSample } }), { status: 400, headers: { 'Content-Type': 'application/json' } });
      }
      if (shouldRedirectOnError) {
        return new Response(null, { status: 303, headers: { 'Location': '/staff?login=missing' } });
      }
      return new Response(JSON.stringify({ ok: false, error: 'Missing credentials' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }
    if (!validateCredentials(username, password)) {
      if (debugMode) {
        return new Response(JSON.stringify({ ok: false, error: 'Invalid credentials', debug: { username, note: 'Username found? case-insensitive check applied', contentType, accept, referer, redirectTo, parseMode } }), { status: 401, headers: { 'Content-Type': 'application/json' } });
      }
      if (shouldRedirectOnError) {
        return new Response(null, { status: 303, headers: { 'Location': '/staff?login=failed' } });
      }
      return new Response(JSON.stringify({ ok: false, error: 'Invalid credentials' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
    }
    const setCookie = createSessionCookie(username);
    if (redirectTo) {
      return new Response(null, { status: 303, headers: { 'Set-Cookie': setCookie, 'Location': redirectTo } });
    }
    if (!wantsJson || accept === '' || accept === '*/*') {
      return new Response(null, { status: 303, headers: { 'Set-Cookie': setCookie, 'Location': '/admin' } });
    }
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Set-Cookie': setCookie, 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: 'Server error' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
};
