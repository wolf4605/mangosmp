import fs from 'node:fs';
import path from 'node:path';
import { g as getSessionUsernameFromRequest, h as hasPermission } from '../../../chunks/auth_CbNLuU5g.mjs';
export { renderers } from '../../../renderers.mjs';

function pagesDir() {
  return path.resolve(process.cwd(), "src/pages/wiki");
}
function safeSlug(s) {
  if (typeof s !== "string") return null;
  const slug = s.toLowerCase().replace(/[^a-z0-9\-]/g, "-").replace(/^-+|-+$/g, "");
  if (!slug) return null;
  return slug;
}
function template(title) {
  return `---
import Navigation from '../../components/Navigation.astro';
import Footer from '../../components/Footer.astro';
import { serverConfig } from '../../config/server';

export const metadata = {
  title: \`${title} - \${serverConfig.name} Wiki\`,
  description: \`${title} page on \${serverConfig.name} Wiki\`
};
---

<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{metadata.title}</title>
    <meta name="description" content={metadata.description} />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Bungee&family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/styles/main.css" />
  </head>
  <body>
    <header class="header">
      <nav class="nav">
        <div class="nav-container">
          <div class="nav-brand">
            <div class="logo">
              <img src="/logo_large.png" alt="Mango SMP Logo" class="logo-icon" loading="lazy" decoding="async">
              <span class="logo-text">{serverConfig.name}</span>
            </div>
          </div>
          <div class="nav-menu" id="nav-menu">
            <a href="/" class="nav-link">Home</a>
            <a href="/#features" class="nav-link">Features</a>
            <a href="/#rules" class="nav-link">Rules</a>
            <a href="/#community" class="nav-link">Community</a>
            <a href="/#join" class="nav-link">Join Server</a>
            <a href="/wiki" class="nav-link">Wiki</a>
            <a href="https://store.mangosmp.org" class="nav-link" target="_blank" rel="noopener noreferrer">Shop</a>
          </div>
          <div class="nav-toggle" id="nav-toggle">
            <span class="bar"></span><span class="bar"></span><span class="bar"></span>
          </div>
        </div>
      </nav>
    </header>

    <main class="container page-main">
      <nav class="breadcrumbs">
        <a href="/wiki">Wiki</a>
        <span>/</span>
        <span>${title}</span>
      </nav>

      <div class="wiki-card">
        <h1 class="section-title">${title}</h1>
        <p>Write your content here…</p>
      </div>
    </main>

    <Footer serverStatus={{ online: false, players: { online: 0, max: 0 }, version: serverConfig.version, motd: '', latency: undefined, lastUpdated: new Date() }} />

    <Navigation />
    <script type="module" src="/src/scripts/main.js"><\/script>
  </body>
</html>
`;
}
const POST = async ({ request }) => {
  const me = getSessionUsernameFromRequest(request);
  if (!me) return new Response(JSON.stringify({ ok: false, error: "Unauthorized" }), { status: 401 });
  if (!hasPermission(me, "wiki.create")) return new Response(JSON.stringify({ ok: false, error: "Forbidden" }), { status: 403 });
  const body = await request.json().catch(() => ({}));
  const title = String(body.title || "").trim();
  const slugIn = String(body.slug || "").trim();
  const slug = safeSlug(slugIn || title);
  if (!title || !slug) return new Response(JSON.stringify({ ok: false, error: "Missing title or slug" }), { status: 400 });
  const file = path.join(pagesDir(), `${slug}.astro`);
  if (fs.existsSync(file)) return new Response(JSON.stringify({ ok: false, error: "Page exists" }), { status: 409 });
  fs.writeFileSync(file, template(title));
  return new Response(JSON.stringify({ ok: true, slug }), { status: 200 });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
