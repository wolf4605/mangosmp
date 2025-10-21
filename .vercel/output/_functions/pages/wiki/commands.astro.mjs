import { e as createComponent, r as renderTemplate, k as renderComponent, n as renderHead, h as addAttribute } from '../../chunks/astro/server_BsxYSM0h.mjs';
import 'kleur/colors';
import { $ as $$Navigation, a as $$Footer, s as serverConfig } from '../../chunks/Footer_0C1zGwVt.mjs';
export { renderers } from '../../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const metadata = {
  title: `Commands & Permissions - ${serverConfig.name} Wiki`,
  description: `Useful commands and permission groups on ${serverConfig.name}.`
};
const $$Commands = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a || (_a = __template(['<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>', '</title><meta name="description"', '><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Bungee&family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="/styles/main.css">', '</head> <body> <header class="header"> <nav class="nav"> <div class="nav-container"> <div class="nav-brand"> <div class="logo"> <img src="/logo_large.png" alt="Mango SMP Logo" class="logo-icon" loading="lazy" decoding="async"> <span class="logo-text">', '</span> </div> </div> <div class="nav-menu" id="nav-menu"> <a href="/" class="nav-link">Home</a> <a href="/#features" class="nav-link">Features</a> <a href="/#rules" class="nav-link">Rules</a> <a href="/#community" class="nav-link">Community</a> <a href="/#join" class="nav-link">Join Server</a> <a href="/wiki" class="nav-link">Wiki</a> <a href="https://store.mangosmp.org" class="nav-link" target="_blank" rel="noopener noreferrer">Shop</a> </div> <div class="nav-toggle" id="nav-toggle"> <span class="bar"></span><span class="bar"></span><span class="bar"></span> </div> </div> </nav> </header> <main class="container page-main"> <nav class="breadcrumbs"> <a href="/wiki">Wiki</a> <span>/</span> <span>Commands & Permissions</span> </nav> <div class="wiki-card"> <h1 class="section-title">Commands & Permissions</h1> <p>Here are some handy commands for players. Availability may depend on your rank.</p> <ul class="info-list"> <li><strong>/spawn</strong><span>Return to spawn point</span></li> <li><strong>/sethome</strong><span>Set your home location</span></li> <li><strong>/home</strong><span>Teleport to your home</span></li> <li><strong>/tpa &lt;player&gt;</strong><span>Request to teleport to a player</span></li> <li><strong>/msg &lt;player&gt;</strong><span>Send a private message</span></li> </ul> </div> </main> ', " ", ' <script type="module" src="/src/scripts/main.js"><\/script> </body> </html>'])), metadata.title, addAttribute(metadata.description, "content"), renderHead(), serverConfig.name, renderComponent($$result, "Footer", $$Footer, { "serverStatus": { online: false, players: { online: 0, max: 0 }, version: serverConfig.version, motd: "", latency: void 0, lastUpdated: /* @__PURE__ */ new Date() } }), renderComponent($$result, "Navigation", $$Navigation, {}));
}, "E:/mangosmp.github.io/src/pages/wiki/commands.astro", void 0);

const $$file = "E:/mangosmp.github.io/src/pages/wiki/commands.astro";
const $$url = "/wiki/commands";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Commands,
  file: $$file,
  metadata,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
