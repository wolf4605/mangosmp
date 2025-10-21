import { e as createComponent, f as createAstro, r as renderTemplate, k as renderComponent, l as renderScript, h as addAttribute, n as renderHead } from '../chunks/astro/server_BsxYSM0h.mjs';
import 'kleur/colors';
import { s as serverConfig, $ as $$Navigation, a as $$Footer } from '../chunks/Footer_0C1zGwVt.mjs';
import { g as getSessionUsernameFromRequest, a as getUserRoles } from '../chunks/auth_CbNLuU5g.mjs';
export { renderers } from '../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const metadata = {
  title: `${serverConfig.name} \u2022 Admin Control Panel`,
  description: `Manage wiki pages and staff users for ${serverConfig.name}.`
};
const $$Admin = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Admin;
  const username = getSessionUsernameFromRequest(Astro2.request);
  const roles = username ? getUserRoles(username) : [];
  const canManageWiki = roles.includes("Founder") || roles.includes("Admin");
  return renderTemplate(_a || (_a = __template(['<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover"><title>', '</title><meta name="description"', '><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Bungee&family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="/styles/main.css">', '</head> <body> <header class="header"> <nav class="nav" role="navigation" aria-label="Main Navigation"> <div class="nav-container"> <div class="nav-brand"> <div class="logo"> <img src="/logo_large.png" alt="{serverConfig.name} Logo" class="logo-icon"> <span class="logo-text">', '</span> </div> </div> <div class="nav-menu" id="nav-menu" role="menubar"> <a href="/" class="nav-link">Home</a> <a href="/wiki" class="nav-link">Wiki</a> <a href="/staff" class="nav-link">Staff</a> </div> <div class="nav-toggle" id="nav-toggle" aria-controls="nav-menu" aria-expanded="false" aria-label="Toggle navigation" role="button" tabindex="0"> <span class="bar"></span> <span class="bar"></span> <span class="bar"></span> </div> </div> </nav> </header> <main class="page-main"> <section class="container"> <nav class="breadcrumbs"> <a href="/">Home</a> <span>/</span> <span>Admin</span> </nav> ', " </section> </main> ", " ", ' <script type="module" src="/src/scripts/main.js" defer><\/script> </body> </html>'])), metadata.title, addAttribute(metadata.description, "content"), renderHead(), serverConfig.name, username ? renderTemplate`<article class="wiki-card"> <h2 class="section-title">Admin Control Panel</h2> <p class="section-subtitle" style="margin:0 0 var(--space-xl) 0;">Signed in as <strong>${username}</strong> — Roles: ${roles.length ? roles.map((r) => renderTemplate`<span class="role-badge"${addAttribute(r, "data-role")} style="margin-right:.35rem;">${r}</span>`) : "None"}</p> <div style="display:flex; gap: var(--space-md); margin-bottom: var(--space-xl);"> <button class="btn btn-secondary" onclick="fetch('/api/logout', {method:'POST'}).then(()=>location.href='/staff')">Sign out</button> </div> <div class="tabs" style="display:flex; gap: var(--space-md); margin-bottom: var(--space-md);"> <button class="btn btn-secondary" data-tab="wiki">Wiki Manager</button> <button class="btn btn-secondary" data-tab="users">User Manager</button> <button class="btn btn-secondary" data-tab="roles">Roles & Permissions</button> </div> <div id="tab-wiki" style="display:block;"> ${canManageWiki ? renderTemplate`<div> <div style="display:flex; gap:.5rem; flex-wrap:wrap; align-items:flex-end; margin-bottom: .75rem;"> <div> <label>New page title<br><input id="new-title" placeholder="My Page" style="padding:.5rem; border-radius:8px; border:1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);"></label> </div> <div> <label>Slug<br><input id="new-slug" placeholder="my-page" style="padding:.5rem; border-radius:8px; border:1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);"></label> </div> <button class="btn btn-primary" id="btn-create">Create Page</button> </div> <div style="display:flex; gap:1rem; flex-wrap:wrap;"> <div style="flex: 1 1 260px; min-width:260px;"> <h3>Existing Pages</h3> <ul id="wiki-list" class="info-list"></ul> </div> <div style="flex: 3 1 480px; min-width:320px;"> <h3 id="editor-title">Editor</h3> <textarea id="wiki-content" style="width:100%; min-height:320px; padding:.75rem; border-radius:8px; border:1px solid var(--border-color); background: var(--bg-tertiary); color: var(--text-primary);"></textarea> <div style="display:flex; gap:.5rem; margin-top:.5rem; align-items:center; flex-wrap:wrap;"> <button id="btn-save" class="btn btn-primary" disabled>Save</button> <button id="btn-delete" class="btn btn-secondary" disabled>Delete</button> <label style="display:inline-flex; align-items:center; gap:.35rem; margin-left:.25rem;"> <input type="checkbox" id="toggle-preview"> Show Preview
</label> <button id="btn-open" class="btn btn-secondary" disabled>Open Page</button> <span id="wiki-msg" style="color: var(--text-secondary);"></span> </div> <iframe id="wiki-preview" title="Wiki Preview" style="display:none; width:100%; height:55vh; margin-top:.75rem; border:1px solid var(--border-color); border-radius:10px; background: var(--bg-tertiary);"></iframe> </div> </div> </div>` : renderTemplate`<p style="color: var(--text-secondary);">You don’t have permission to manage wiki pages.</p>`} </div> <div id="tab-users" style="display:none;"> <div id="users-panel">Loading…</div> </div> <div id="tab-roles" style="display:none;"> <div id="roles-panel">Loading…</div> </div> ${renderScript($$result, "E:/mangosmp.github.io/src/pages/admin.astro?astro&type=script&index=0&lang.ts")} </article>` : renderTemplate`<article class="wiki-card"> <h2 class="section-title">Admin Login Required</h2> <p style="color: var(--text-secondary);">Please go to the <a href="/staff">Staff page</a> and sign in.</p> </article>`, renderComponent($$result, "Footer", $$Footer, { "serverStatus": { online: false, players: { online: 0, max: 0 }, version: serverConfig.version, motd: "", latency: void 0, lastUpdated: /* @__PURE__ */ new Date() } }), renderComponent($$result, "Navigation", $$Navigation, {}));
}, "E:/mangosmp.github.io/src/pages/admin.astro", void 0);

const $$file = "E:/mangosmp.github.io/src/pages/admin.astro";
const $$url = "/admin";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Admin,
  file: $$file,
  metadata,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
