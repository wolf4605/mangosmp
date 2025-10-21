import { e as createComponent, f as createAstro, r as renderTemplate, k as renderComponent, h as addAttribute, l as renderScript, n as renderHead } from '../chunks/astro/server_BsxYSM0h.mjs';
import 'kleur/colors';
import { $ as $$Navigation, a as $$Footer, g as getServerAddress, b as getServerPort, s as serverConfig } from '../chunks/Footer_0C1zGwVt.mjs';
import { g as getSessionUsernameFromRequest } from '../chunks/auth_CbNLuU5g.mjs';
export { renderers } from '../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const metadata = {
  title: `${serverConfig.name} \u2022 Staff Control`,
  description: `Quick tools and links for ${serverConfig.name} staff.`
};
const $$Staff = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Staff;
  const username = getSessionUsernameFromRequest(Astro2.request);
  return renderTemplate(_a || (_a = __template(['<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover"><title>', '</title><meta name="description"', '><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Bungee&family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="/styles/main.css">', '</head> <body> <header class="header"> <nav class="nav" role="navigation" aria-label="Main Navigation"> <div class="nav-container"> <div class="nav-brand"> <div class="logo"> <img src="/logo_large.png" alt="{serverConfig.name} Logo" class="logo-icon"> <span class="logo-text">', '</span> </div> </div> <div class="nav-menu" id="nav-menu" role="menubar"> <a href="/" class="nav-link">Home</a> <a href="/#features" class="nav-link">Features</a> <a href="/#rules" class="nav-link">Rules</a> <a href="/#community" class="nav-link">Community</a> <a href="/#join" class="nav-link">Join Server</a> <a href="/wiki" class="nav-link">Wiki</a> <a href="https://store.mangosmp.org" class="nav-link" target="_blank" rel="noopener noreferrer">Shop</a> </div> <div class="nav-toggle" id="nav-toggle" aria-controls="nav-menu" aria-expanded="false" aria-label="Toggle navigation" role="button" tabindex="0"> <span class="bar"></span> <span class="bar"></span> <span class="bar"></span> </div> </div> </nav> </header> <main class="page-main"> <section class="container"> <nav class="breadcrumbs"> <a href="/">Home</a> <span>/</span> <span>Staff Control</span> </nav> ', " </section> </main> ", " ", ' <script type="module" src="/src/scripts/main.js" defer><\/script> </body> </html>'])), metadata.title, addAttribute(metadata.description, "content"), renderHead(), serverConfig.name, username ? renderTemplate`<article class="wiki-card"> <h2 class="section-title">Staff Control</h2> <p class="section-subtitle" style="text-align:left; margin: 0 0 var(--space-xl) 0;">
Signed in as <strong>${username}</strong>.
</p> <div style="display:flex; gap: var(--space-md); margin-bottom: var(--space-xl);"> <button class="btn btn-secondary" onclick="fetch('/api/logout', {method:'POST'}).then(()=>location.reload())">Sign out</button> </div> <h3>Quick Actions</h3> <div class="server-ip" style="margin-bottom: var(--space-xl);"> <div class="ip-box"> <span class="ip-label">Server IP:</span> <code class="ip-address">${getServerAddress()}</code> <button class="copy-btn" onclick="copyTextWithTooltip(this, 'mangosmp.org')" title="Copy IP">📋</button> </div> <div class="ip-box"> <span class="ip-label">Port:</span> <code class="ip-address">${getServerPort()}</code> <button class="copy-btn"${addAttribute(`copyTextWithTooltip(this, '${getServerPort()}')`, "onclick")} title="Copy Port">📋</button> </div> </div> <div style="display:flex; flex-wrap:wrap; gap: var(--space-md);"> <a href="/wiki/commands" class="btn btn-secondary">Commands Reference</a> <a href="/wiki" class="btn btn-secondary">Wiki Home</a> <a href="{serverConfig.discord}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Open Discord</a> </div> <h3 style="margin-top: var(--space-2xl);">Users & Roles</h3> <div id="staff-users" style="margin-bottom: var(--space-xl);"></div> ${renderScript($$result, "E:/mangosmp.github.io/src/pages/staff.astro?astro&type=script&index=0&lang.ts")} <h3 style="margin-top: var(--space-2xl);">Guidelines</h3> <ul style="margin-left: 1.25rem; color: var(--text-secondary);"> <li>Handle reports respectfully and keep records where appropriate.</li> <li>Use warnings before punitive actions when reasonable.</li> <li>Follow the server rules and escalation policy.</li> </ul> </article>` : renderTemplate`<article class="wiki-card"> <h2 class="section-title">Staff Login</h2> <form action="/api/login?redirect=/admin" method="POST" style="display:grid; gap: var(--space-md); max-width: 420px;"> <label> <span style="display:block; margin-bottom:.25rem;">Username</span> <input type="text" name="username" required autocomplete="username" style="width:100%; padding:.6rem; border-radius:8px; border:1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);"> </label> <label> <span style="display:block; margin-bottom:.25rem;">Password</span> <input type="password" name="password" required autocomplete="current-password" style="width:100%; padding:.6rem; border-radius:8px; border:1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);"> </label> <button type="submit" class="btn btn-primary">Sign in</button> <p id="login-error" style="color: var(--warning-color); display:none;"></p> </form> ${renderScript($$result, "E:/mangosmp.github.io/src/pages/staff.astro?astro&type=script&index=1&lang.ts")} </article>`, renderComponent($$result, "Footer", $$Footer, { "serverStatus": { online: false, players: { online: 0, max: serverConfig.maxPlayers }, version: serverConfig.version, motd: "", latency: void 0, lastUpdated: /* @__PURE__ */ new Date() } }), renderComponent($$result, "Navigation", $$Navigation, {}));
}, "E:/mangosmp.github.io/src/pages/staff.astro", void 0);

const $$file = "E:/mangosmp.github.io/src/pages/staff.astro";
const $$url = "/staff";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Staff,
  file: $$file,
  metadata,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
