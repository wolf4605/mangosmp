import { e as createComponent, r as renderTemplate, k as renderComponent, n as renderHead, h as addAttribute } from '../../chunks/astro/server_BsxYSM0h.mjs';
import 'kleur/colors';
import { $ as $$Navigation, a as $$Footer, s as serverConfig } from '../../chunks/Footer_0C1zGwVt.mjs';
export { renderers } from '../../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const metadata = {
  title: `Getting Started - ${serverConfig.name} Wiki`,
  description: `How to connect and begin playing on ${serverConfig.name}.`
};
const $$GettingStarted = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a || (_a = __template(['<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>', '</title><meta name="description"', '><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Bungee&family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"><link rel="stylesheet" href="/styles/main.css">', '</head> <body> <header class="header"> <nav class="nav"> <div class="nav-container"> <div class="nav-brand"> <div class="logo"> <img src="/logo_large.png" alt="Mango SMP Logo" class="logo-icon" loading="lazy" decoding="async"> <span class="logo-text">', '</span> </div> </div> <div class="nav-menu" id="nav-menu"> <a href="/" class="nav-link">Home</a> <a href="/#features" class="nav-link">Features</a> <a href="/#rules" class="nav-link">Rules</a> <a href="/#community" class="nav-link">Community</a> <a href="/#join" class="nav-link">Join Server</a> <a href="/wiki" class="nav-link">Wiki</a> <a href="https://store.mangosmp.org" class="nav-link" target="_blank" rel="noopener noreferrer">Shop</a> </div> <div class="nav-toggle" id="nav-toggle"> <span class="bar"></span><span class="bar"></span><span class="bar"></span> </div> </div> </nav> </header> <main class="container page-main"> <nav class="breadcrumbs"> <a href="/wiki">Wiki</a> <span>/</span> <span>Getting Started</span> </nav> <div class="wiki-card"> <h1 class="section-title">Getting Started</h1> <p>Welcome to ', '! This quick guide helps you connect and play.</p> <h3>1. Copy the Server IP</h3> <p>Copy the IP below and add it to your server list.\n<code class="ip-address">mangosmp.org</code> </p> <h3>2. Add to Server List</h3> <p>\nJava: Multiplayer &gt; Add Server.<br>\nBedrock: Servers &gt; Add Server.<br> <span class="wiki-note">If on console, follow this guide: <a href="https://www.youtube.com/watch?v=pPTwHZMJKbg&t=214s" target="_blank" rel="noopener noreferrer">YouTube Tutorial</a>.</span><br>\nCrossplay is supported.\n</p> <h3>3. Start Playing</h3> <p>Jump in and enjoy survival with the community. Make sure to review the Rules section.</p> </div> </main> ', " ", ' <script type="module" src="/src/scripts/main.js"><\/script> </body> </html>'])), metadata.title, addAttribute(metadata.description, "content"), renderHead(), serverConfig.name, serverConfig.name, renderComponent($$result, "Footer", $$Footer, { "serverStatus": { online: false, players: { online: 0, max: 0 }, version: serverConfig.version, motd: "", latency: void 0, lastUpdated: /* @__PURE__ */ new Date() } }), renderComponent($$result, "Navigation", $$Navigation, {}));
}, "E:/mangosmp.github.io/src/pages/wiki/getting-started.astro", void 0);

const $$file = "E:/mangosmp.github.io/src/pages/wiki/getting-started.astro";
const $$url = "/wiki/getting-started";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$GettingStarted,
  file: $$file,
  metadata,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
