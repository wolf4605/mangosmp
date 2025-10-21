import fs from 'node:fs';
import path from 'node:path';
import { g as getSessionUsernameFromRequest, h as hasPermission } from '../../../chunks/auth_CbNLuU5g.mjs';
export { renderers } from '../../../renderers.mjs';

function pagesDir() {
  return path.resolve(process.cwd(), "src/pages/wiki");
}
const GET = async ({ request }) => {
  const me = getSessionUsernameFromRequest(request);
  if (!me) return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), { status: 401 });
  if (!hasPermission(me, "wiki.view")) return new Response(JSON.stringify({ ok: false, error: "Forbidden" }), { status: 403 });
  const dir = pagesDir();
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".astro"));
  const pages = files.map((f) => {
    const full = path.join(dir, f);
    const content = fs.readFileSync(full, "utf8");
    const titleMatch = content.match(/title:\s*`?([^`\n]+)`?/);
    const title = titleMatch ? titleMatch[1].replace(/\${[^}]+}/g, "").trim() : f.replace(/\.astro$/, "");
    return { slug: f.replace(/\.astro$/, ""), title };
  });
  return new Response(JSON.stringify({ ok: true, pages }), { status: 200 });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
