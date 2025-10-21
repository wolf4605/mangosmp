import { e as createComponent, r as renderTemplate, k as renderComponent, n as renderHead, h as addAttribute } from '../chunks/astro/server_BsxYSM0h.mjs';
import 'kleur/colors';
import { s as serverConfig, $ as $$Navigation, a as $$Footer } from '../chunks/Footer_0C1zGwVt.mjs';
export { renderers } from '../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const metadata = {
  title: `${serverConfig.name} Wiki`,
  description: `Documentation, guides, and info about ${serverConfig.name}`
};
const $$Wiki = createComponent(($$result, $$props, $$slots) => {
  const clientCfg = {
    serverIP: serverConfig.serverIP,
    serverPort: serverConfig.serverPort,
    javaPort: serverConfig.javaPort,
    bedrockPort: serverConfig.bedrockPort
  };
  JSON.stringify(clientCfg);
  return renderTemplate(_a || (_a = __template(['<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover"><title>', '</title><meta name="description"', '><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Bungee&family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="/styles/main.css">', '</head> <body> <header class="header"> <nav class="nav" role="navigation" aria-label="Main Navigation"> <div class="nav-container"> <div class="nav-brand"> <div class="logo"> <img src="/logo_large.png" alt="Mango SMP Logo" class="logo-icon"> <span class="logo-text">', '</span> </div> </div> <div class="nav-menu" id="nav-menu" role="menubar"> <a href="/" class="nav-link">Home</a> <a href="/#features" class="nav-link">Features</a> <a href="/#rules" class="nav-link">Rules</a> <a href="/#community" class="nav-link">Community</a> <a href="/#join" class="nav-link">Join Server</a> <a href="/wiki" class="nav-link">Wiki</a> <a href="https://store.mangosmp.org" class="nav-link" target="_blank" rel="noopener noreferrer">Shop</a> </div> <div class="nav-toggle" id="nav-toggle"> <span class="bar"></span> <span class="bar"></span> <span class="bar"></span> </div> </div> </nav> </header> <main> <section class="hero"> <div class="hero-background"> <img src="/banner.webp" alt="Mango SMP Banner" class="hero-banner" loading="eager" decoding="async"> </div> <div class="hero-container"> <div class="hero-content"> <h1 class="hero-title">Mango SMP <span class="highlight">Wiki</span></h1> <p class="hero-subtitle">Guides, setup instructions, commands, and community knowledge for your adventure.</p> </div> <div class="hero-visual"> <div class="server-logo-display"> <img src="/MC_Play_together.png" alt="Mango SMP Play Together" class="hero-logo triangle-logo" loading="lazy" decoding="async"> </div> </div> </div> </section> <section class="container wiki-browse"> <div class="section-header"> <h2 class="section-title">Browse Topics</h2> <p class="section-subtitle">Jump into the most useful sections of the wiki.</p> </div> <div class="features-grid"> <div class="feature-card"> <div class="feature-icon"> <img src="/MC_Play_together.png" alt="Getting Started" loading="lazy" decoding="async"> </div> <h3 class="feature-title">Getting Started</h3> <p class="feature-description">Connect to the server, learn the basics, and understand the rules.</p> <a href="/wiki/getting-started" class="btn btn-secondary" style="margin-top: var(--space-lg);">Open</a> </div> <div class="feature-card"> <div class="feature-icon"> <img src="/icons/join.svg" alt="Commands & Permissions" loading="lazy" decoding="async"> </div> <h3 class="feature-title">Commands & Permissions</h3> <p class="feature-description">Useful commands, permission groups, and staff tools.</p> <a href="/wiki/commands" class="btn btn-secondary" style="margin-top: var(--space-lg);">Open</a> </div> </div> </section> </main> ', " ", ` <script>
      window.serverConfig = Object.assign({}, window.serverConfig || {}, JSON.parse('{clientCfgJSON}'));
    <\/script> <script type="module" src="/src/scripts/main.js" defer><\/script> </body> </html>`])), metadata.title, addAttribute(metadata.description, "content"), renderHead(), serverConfig.name, renderComponent($$result, "Footer", $$Footer, { "serverStatus": { online: false, players: { online: 0, max: 0 }, version: serverConfig.version, motd: "", latency: void 0, lastUpdated: /* @__PURE__ */ new Date() } }), renderComponent($$result, "Navigation", $$Navigation, {}));
}, "E:/mangosmp.github.io/src/pages/wiki.astro", void 0);

const $$file = "E:/mangosmp.github.io/src/pages/wiki.astro";
const $$url = "/wiki";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Wiki,
  file: $$file,
  metadata,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
