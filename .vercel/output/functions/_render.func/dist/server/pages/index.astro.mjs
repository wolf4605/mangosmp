import { e as createComponent, f as createAstro, m as maybeRenderHead, h as addAttribute, r as renderTemplate, k as renderComponent, o as defineScriptVars, n as renderHead } from '../chunks/astro/server_BsxYSM0h.mjs';
import 'kleur/colors';
import { s as serverConfig, g as getServerAddress, c as getBedrockPort, $ as $$Navigation, a as $$Footer } from '../chunks/Footer_0C1zGwVt.mjs';
import 'clsx';
export { renderers } from '../renderers.mjs';

function formatPlayerCount(online, max) {
  return `${online}/${max}`;
}
function getStatusIndicatorClass(status) {
  if (status.online) {
    if (status.players.online >= status.players.max * 0.9) {
      return "status-full";
    } else if (status.players.online >= status.players.max * 0.7) {
      return "status-busy";
    } else {
      return "status-online";
    }
  }
  return "status-offline";
}
function getStatusText(status) {
  if (status.online) {
    return `${formatPlayerCount(status.players.online, status.players.max)} players online`;
  }
  return "Server offline";
}

const $$Astro$2 = createAstro();
const $$Hero = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Hero;
  const { serverStatus } = Astro2.props;
  return renderTemplate`<!-- Hero Section -->${maybeRenderHead()}<section id="home" class="hero"> <div class="hero-background"> <img src="/banner.webp" alt="Mango SMP Banner" class="hero-banner" loading="eager" decoding="async"> </div> <div class="hero-container"> <div class="hero-content"> <!-- Main heading with server name --> <h1 class="hero-title">
Welcome to <span class="highlight">${serverConfig.name}</span> </h1> <!-- Hero subtitle --> <p class="hero-subtitle">
The ultimate Minecraft survival experience where creativity meets community. 
        Build, explore, and create lasting memories with players from around the world on both Java and Bedrock Edition.
</p> <!-- Server status indicator with live data --> <div class="server-status"> <div${addAttribute(`status-indicator ${getStatusIndicatorClass(serverStatus)}`, "class")}></div> <span class="status-text"> ${getStatusText(serverStatus)} </span> ${serverStatus.lastUpdated && renderTemplate`<span class="status-updated">
Last updated: ${serverStatus.lastUpdated.toLocaleTimeString()} </span>`} </div> <!-- Call-to-action buttons --> <div class="hero-buttons"> <a href="#join" class="btn btn-primary"> <span class="btn-icon"> <img src="/icons/join.svg" alt="Join" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline';"> <span class="btn-icon-fallback" style="display: none;">🎮</span> </span>
Join Server
</a> <a${addAttribute(serverConfig.discord, "href")} class="btn btn-secondary" target="_blank" rel="noopener noreferrer"> <span class="btn-icon"> <img src="/Discord-Symbol-White.svg" alt="Discord" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline';"> <span class="btn-icon-fallback" style="display: none;">💬</span> </span>
Join Discord
</a> </div> <!-- Server IP display --> <div class="server-ip"> <div class="ip-box"> <span class="ip-label">Java/Bedrock IP:</span> <code class="ip-address" id="server-ip-address">${getServerAddress()}</code> <button class="copy-btn" onclick="copyTextWithTooltip(this, 'mangosmp.org')" title="Copy IP">
📋
</button> </div> <div class="ip-box"> <span class="ip-label">Bedrock Port:</span> <code class="ip-address" id="server-port-bedrock">${getBedrockPort()}</code> <button class="copy-btn"${addAttribute(`copyTextWithTooltip(this, '${getBedrockPort()}')`, "onclick")} title="Copy Bedrock Port">
📋
</button> </div> </div> </div> <!-- Hero visual element --> <div class="hero-visual"> <div class="server-logo-display"> <img src="/MC_Play_together.png" alt="Mango SMP Play Together" class="hero-logo triangle-logo" loading="lazy" decoding="async"> </div> </div> </div> </section>`;
}, "E:/mangosmp.github.io/src/components/Hero.astro", void 0);

const $$Features = createComponent(($$result, $$props, $$slots) => {
  function getFeatureEmoji(iconName) {
    const emojiMap = {
      "MC_Survival.png": "\u{1F3D7}\uFE0F",
      "MC_Play_together.png": "\u{1F465}",
      "MC_Wave.png": "\u{1F6E1}\uFE0F",
      survival: "\u{1F3D7}\uFE0F",
      community: "\u{1F465}",
      protection: "\u{1F6E1}\uFE0F",
      performance: "\u26A1",
      plugins: "\u{1F3AE}",
      crossplay: "\u{1F4F1}"
    };
    return emojiMap[iconName] || "\u2B50";
  }
  return renderTemplate`<!-- Features Section -->${maybeRenderHead()}<section id="features" class="features"> <div class="container"> <div class="section-header"> <h2 class="section-title">Explore Our Features</h2> <p class="section-subtitle">
Discover what makes our server the perfect place for your Minecraft adventures
</p> </div> <div class="features-grid"> ${serverConfig.features.map((feature, index) => renderTemplate`<div class="feature-card"> <div class="feature-icon"> <img${addAttribute(`/${feature.icon}`, "src")}${addAttribute(feature.title, "alt")} loading="lazy" decoding="async" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"> <div class="feature-icon-fallback" style="display: none;">${getFeatureEmoji(feature.icon)}</div> </div> <h3 class="feature-title">${feature.title}</h3> <p class="feature-description">${feature.description}</p> </div>`)} </div> </div> </section>`;
}, "E:/mangosmp.github.io/src/components/Features.astro", void 0);

const $$Astro$1 = createAstro();
const $$ServerInfo = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$ServerInfo;
  const { serverStatus } = Astro2.props;
  return renderTemplate`<!-- Server Information Section -->${maybeRenderHead()}<section class="server-info"> <div class="container"> <div class="info-grid"> <div class="info-card"> <h3>Server Details</h3> <ul class="info-list"> <li><strong>Version:</strong> <span id="server-version">${serverStatus.version}</span></li> <li><strong>Max Players:</strong> <span id="max-players">${serverStatus.players.max}</span></li> <li><strong>Current Players:</strong> <span id="current-players">${serverStatus.players.online}</span></li> <li><strong>Game Mode:</strong> ${serverConfig.technicalDetails.gameMode}</li> <li><strong>Difficulty:</strong> ${serverConfig.technicalDetails.difficulty}</li> <li><strong>PvP:</strong> ${serverConfig.technicalDetails.pvp}</li> <li><strong>Crossplay:</strong> ${serverConfig.technicalDetails.crossplay}</li> <li><strong>Bedrock Port:</strong> ${getBedrockPort()}</li> </ul> </div> <div class="info-card"> <h3>Quick Connect</h3> <div class="connect-info"> <p>Copy the IP and port below:</p> <div class="ip-display" style="margin-bottom: .75rem;"> <code class="ip-address">${getServerAddress()}</code> <button class="copy-btn" onclick="copyTextWithTooltip(this, 'mangosmp.org')" title="Copy IP">Copy</button> </div> <div class="ip-display"> <code class="ip-address">Bedrock: ${getBedrockPort()}</code> <button class="copy-btn"${addAttribute(`copyTextWithTooltip(this, '${getBedrockPort()}')`, "onclick")} title="Copy Bedrock Port">Copy</button> </div> </div> </div> </div> </div> </section>`;
}, "E:/mangosmp.github.io/src/components/ServerInfo.astro", void 0);

const $$Rules = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<!-- Rules Section -->${maybeRenderHead()}<section id="rules" class="rules-section"> <div class="container"> <div class="section-header"> <h2 class="section-title">Server Rules</h2> <p class="section-subtitle">
Please read and follow these rules to ensure a positive experience for everyone
</p> </div> <div class="rules-container"> <div class="rules-list"> ${serverConfig.rules.map((rule, index) => renderTemplate`<div class="rule-item"> <span class="rule-number">${index + 1}</span> <span class="rule-text">${rule}</span> </div>`)} </div> <div class="rules-note"> <h4>Important Note</h4> <p>
Breaking any of these rules may result in warnings, temporary bans, or permanent bans.
          Our staff reserves the right to enforce these rules at their discretion.
</p> </div> </div> </div> </section>`;
}, "E:/mangosmp.github.io/src/components/Rules.astro", void 0);

const $$Community = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<!-- Community Section -->${maybeRenderHead()}<section id="community" class="community-section"> <div class="container"> <div class="section-header"> <h2 class="section-title">Join Our Community</h2> <p class="section-subtitle">
Connect with other players, share your builds, and stay updated with server news
</p> </div> <div class="community-links"> <a${addAttribute(serverConfig.discord, "href")} class="community-link discord" target="_blank" rel="noopener noreferrer"> <div class="link-icon"> <img src="/Discord-Symbol-White.svg" alt="Discord" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"> <div class="link-icon-fallback" style="display: none;">💬</div> </div> <div class="link-content"> <h3>Discord Server</h3> <p>Chat with players, get support, and participate in community events</p> </div> </a> <a${addAttribute(serverConfig.tiktok, "href")} class="community-link tiktok" target="_blank" rel="noopener noreferrer"> <div class="link-icon"> <img src="/tiktok_logo.png" alt="YouTube" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"> <div class="link-icon-fallback" style="display: none;">📺</div> </div> <div class="link-content"> <h3>TikTok</h3> <p>Watch server highlights, tutorials, and community showcases</p> </div> </a> <a${addAttribute(serverConfig.reddit, "href")} class="community-link reddit" target="_blank" rel="noopener noreferrer"> <div class="link-icon"> <img src="/Reddit_Icon.svg" alt="Reddit" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"> <div class="link-icon-fallback" style="display: none;">🔗</div> </div> <div class="link-content"> <h3>Reddit</h3> <p>Share screenshots, discuss server updates, and connect with the community</p> </div> </a> </div> </div> </section>`;
}, "E:/mangosmp.github.io/src/components/Community.astro", void 0);

const $$Join = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<!-- Join Server Section -->${maybeRenderHead()}<section id="join" class="join-section"> <div class="container"> <div class="section-header"> <h2 class="join-title">Ready to Start Your Adventure?</h2> <p class="join-subtitle">
Join Mango SMP today and become part of our amazing community of builders and explorers!
</p> <div class="join-steps"> <div class="step"> <div class="step-number">1</div> <div class="step-content"> <h3>Copy Server IP</h3> <p>Copy the server IP address: <code class="ip-address">${getServerAddress()}</code></p> </div> </div> <div class="step"> <div class="step-number">2</div> <div class="step-content"> <h3>Add to Server List</h3> <p><strong>Java Edition:</strong> Add to multiplayer list<br> <strong>Bedrock Edition:</strong> Add to server list (crossplay enabled)</p> </div> </div> <div class="step"> <div class="step-number">3</div> <div class="step-content"> <h3>Start Playing</h3> <p>Connect and begin your survival journey with players from both editions!</p> </div> </div> </div> <div class="join-buttons"> <button class="btn btn-primary btn-large copy-btn" onclick="copyTextWithTooltip(this, 'mangosmp.org')"> <span class="btn-icon"> <img src="/icons/copy.svg" alt="Copy" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline';"> <span class="btn-icon-fallback" style="display: none;">📋</span> </span>
Copy Server IP
</button> <a${addAttribute(serverConfig.discord, "href")} class="btn btn-secondary btn-large" target="_blank" rel="noopener noreferrer"> <span class="btn-icon"> <img src="/Discord-Symbol-White.svg" alt="Discord" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline';"> <span class="btn-icon-fallback" style="display: none;">💬</span> </span>
Join Discord
</a> </div> </div> </div> </section>`;
}, "E:/mangosmp.github.io/src/components/Join.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const metadata = {
  title: `${serverConfig.name} - Your Ultimate Minecraft Survival Experience`,
  description: serverConfig.description,
  keywords: serverConfig.keywords,
  author: "Mango SMP Team",
  og: {
    title: `${serverConfig.name} - Your Ultimate Minecraft Survival Experience`,
    description: serverConfig.description,
    image: "/images/mango-smp-banner.jpg",
    type: "website"
  }
};
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  const serverStatus = {
    online: false,
    players: {
      online: 0,
      max: serverConfig.maxPlayers
    },
    version: serverConfig.version,
    motd: `${serverConfig.name} - Loading...`,
    latency: void 0,
    lastUpdated: /* @__PURE__ */ new Date()
  };
  return renderTemplate(_a || (_a = __template(['<html lang="en"> <head><!-- Essential meta tags for responsive design and SEO --><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover"><meta name="generator"', "><title>", '</title><meta name="description"', '><meta name="keywords"', '><meta name="author"', '><!-- Open Graph / Facebook --><meta property="og:type"', '><meta property="og:url"', '><meta property="og:title"', '><meta property="og:description"', '><meta property="og:image"', '><!-- Twitter --><meta property="twitter:card" content="summary_large_image"><meta property="twitter:url"', '><meta property="twitter:title"', '><meta property="twitter:description"', '><meta property="twitter:image"', '><!-- Favicon and app icons --><link rel="icon" type="image/png" href="/logo.png"><link rel="apple-touch-icon" sizes="180x180" href="/logo.png"><link rel="icon" type="image/png" sizes="32x32" href="/logo.png"><link rel="icon" type="image/png" sizes="16x16" href="/logo.png"><!-- Google Fonts for modern typography --><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Bungee&family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet"><!-- Main stylesheet --><link rel="stylesheet" type="text/css" href="/styles/main.css">', '</head> <body> <!-- Navigation Header --> <header class="header"> <nav class="nav" role="navigation" aria-label="Main Navigation"> <div class="nav-container"> <!-- Logo and server name --> <div class="nav-brand"> <div class="logo"> <img src="/logo_large.png" alt="Mango SMP Logo" class="logo-icon"> <span class="logo-text">', '</span> </div> </div> <!-- Navigation menu --> <div class="nav-menu" id="nav-menu" role="menubar"> <a href="#home" class="nav-link">Home</a> <a href="#features" class="nav-link">Features</a> <a href="#rules" class="nav-link">Rules</a> <a href="#community" class="nav-link">Community</a> <a href="#join" class="nav-link">Join Server</a> <!-- New shortcuts --> <a href="/wiki" class="nav-link">Wiki</a> <a href="https://store.mangosmp.org" class="nav-link" target="_blank" rel="noopener noreferrer">Shop</a> </div> <!-- Mobile menu toggle --> <div class="nav-toggle" id="nav-toggle" aria-controls="nav-menu" aria-expanded="false" aria-label="Toggle navigation" role="button" tabindex="0"> <span class="bar"></span> <span class="bar"></span> <span class="bar"></span> </div> </div> </nav> </header> <!-- Main Content --> <main> <!-- Use Hero component --> ', " <!-- Use Features component --> ", " <!-- Use ServerInfo component --> ", " <!-- Use Rules component --> ", " <!-- Use Community component --> ", " <!-- Use Join component --> ", " </main> <!-- Use Footer component --> ", " <!-- JavaScript for interactive functionality --> <script>(function(){", '\n      // Make server config available to client-side JavaScript\n      window.serverConfig = {\n        serverIP: serverIP,\n        serverPort: serverPort,\n        javaPort: javaPort,\n        bedrockPort: bedrockPort\n      };\n    })();<\/script> <!-- Load main JavaScript file --> <script src="/src/scripts/main.js" defer><\/script> <!-- Client-side navigation handler --> ', " </body></html>"])), addAttribute(Astro2.generator, "content"), metadata.title, addAttribute(metadata.description, "content"), addAttribute(metadata.keywords, "content"), addAttribute(metadata.author, "content"), addAttribute(metadata.og.type, "content"), addAttribute(serverConfig.site, "content"), addAttribute(metadata.og.title, "content"), addAttribute(metadata.og.description, "content"), addAttribute(metadata.og.image, "content"), addAttribute(serverConfig.site, "content"), addAttribute(metadata.og.title, "content"), addAttribute(metadata.og.description, "content"), addAttribute(metadata.og.image, "content"), renderHead(), serverConfig.name, renderComponent($$result, "Hero", $$Hero, { "serverStatus": serverStatus }), renderComponent($$result, "Features", $$Features, {}), renderComponent($$result, "ServerInfo", $$ServerInfo, { "serverStatus": serverStatus }), renderComponent($$result, "Rules", $$Rules, {}), renderComponent($$result, "Community", $$Community, {}), renderComponent($$result, "Join", $$Join, {}), renderComponent($$result, "Footer", $$Footer, { "serverStatus": serverStatus }), defineScriptVars({ serverIP: serverConfig.serverIP, serverPort: serverConfig.serverPort, bedrockPort: serverConfig.bedrockPort }), renderComponent($$result, "Navigation", $$Navigation, {}));
}, "E:/mangosmp.github.io/src/pages/index.astro", void 0);

const $$file = "E:/mangosmp.github.io/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  metadata,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
