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
const POST = async ({ request }) => {
  const me = getSessionUsernameFromRequest(request);
  if (!me) return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), { status: 401 });
  if (!hasPermission(me, "wiki.edit")) return new Response(JSON.stringify({ ok: false, error: "Forbidden" }), { status: 403 });
  const body = await request.json().catch(() => ({}));
  const slug = safeSlug(body.slug || "");
  const content = String(body.content || "");
  if (!slug) return new Response(JSON.stringify({ ok: false, error: "Invalid slug" }), { status: 400 });
  const file = path.join(pagesDir(), `${slug}.astro`);
  if (!fs.existsSync(file)) return new Response(JSON.stringify({ ok: false, error: "Not found" }), { status: 404 });
  if (!content.includes("---")) return new Response(JSON.stringify({ ok: false, error: "Content must include Astro frontmatter (---)" }), { status: 400 });
  fs.writeFileSync(file, content);
  return new Response(JSON.stringify({ ok: true }), { status: 200 });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
