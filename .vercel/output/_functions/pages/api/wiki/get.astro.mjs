import fs from 'node:fs';
import path from 'node:path';
import { g as getSessionUsernameFromRequest, h as hasPermission } from '../../../chunks/auth_CbNLuU5g.mjs';
export { renderers } from '../../../renderers.mjs';

function pagesDir() {
  return path.resolve(process.cwd(), "src/pages/wiki");
}
function safeSlug(s) {
  if (typeof s !== "string") return null;
  const slug = s.toLowerCase().replace(/[^a-z0-9\-]/g, "");
  if (!slug) return null;
  return slug;
}
const GET = async ({ request }) => {
  const me = getSessionUsernameFromRequest(request);
  if (!me) return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), { status: 401 });
  if (!hasPermission(me, "wiki.view")) return new Response(JSON.stringify({ ok: false, error: "Forbidden" }), { status: 403 });
  const url = new URL(request.url);
  const slug = safeSlug(url.searchParams.get("slug") || "");
  if (!slug) return new Response(JSON.stringify({ ok: false, error: "Invalid slug" }), { status: 400 });
  const file = path.join(pagesDir(), `${slug}.astro`);
  if (!fs.existsSync(file)) return new Response(JSON.stringify({ ok: false, error: "Not found" }), { status: 404 });
  const content = fs.readFileSync(file, "utf8");
  const titleMatch = content.match(/title:\s*`?([^`\n]+)`?/);
  const title = titleMatch ? titleMatch[1].replace(/\${[^}]+}/g, "").trim() : slug;
  return new Response(JSON.stringify({ ok: true, slug, title, content }), { status: 200 });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
