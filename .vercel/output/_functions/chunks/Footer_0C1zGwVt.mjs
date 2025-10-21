import { e as createComponent, l as renderScript, r as renderTemplate, f as createAstro, m as maybeRenderHead, h as addAttribute } from './astro/server_BsxYSM0h.mjs';
import 'kleur/colors';
import 'clsx';

const $$Navigation = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderScript($$result, "E:/mangosmp.github.io/src/components/Navigation.astro?astro&type=script&index=0&lang.ts")}`;
}, "E:/mangosmp.github.io/src/components/Navigation.astro", void 0);

const serverConfig = {
  // Basic server details
  name: "Mango SMP",
  version: "1.21.8",
  maxPlayers: 50,
  serverIP: "mangosmp.org",
  // Server hostname
  // Protocol-specific ports
  bedrockPort: 19132,
  // Default Bedrock Edition port
  // Back-compat single port used in UI (keep Bedrock visible to players)
  serverPort: 19132,
  // Community and social links
  discord: "https://discord.gg/mangosmp",
  youtube: "https://youtube.com/@mangosmp",
  reddit: "https://reddit.com/r/mangosmp",
  tiktok: "https://www.tiktok.com/@ludwigmango/",
  // SEO and metadata
  description: "Join Mango SMP, the most welcoming Minecraft survival server. Build, explore, and create lasting friendships in our vibrant community.",
  keywords: "Minecraft, SMP, Survival, Multiplayer, Server, Community, Mango SMP",
  site: "https://mangosmp.org",
  // Website URL for SEO and social sharing
  // Server features configuration
  features: [
    {
      icon: "MC_Survival.png",
      title: "Survival Mode",
      description: "Classic survival gameplay with enhanced features and quality-of-life improvements."
    },
    {
      icon: "MC_Play_together.png",
      title: "Active Community",
      description: "Join a welcoming community of builders, explorers, and adventurers from around the world."
    },
    {
      icon: "MC_Wave.png",
      title: "Grief Protection",
      description: "Advanced protection systems to keep your builds safe from griefers and unwanted visitors."
    },
    {
      icon: "MC_Survival.png",
      title: "High Performance",
      description: "Optimized server with minimal lag and 99.9% uptime for the best gaming experience."
    },
    {
      icon: "MC_Play_together.png",
      title: "Custom Plugins",
      description: "Carefully selected plugins that enhance gameplay without breaking the vanilla feel."
    },
    {
      icon: "MC_Wave.png",
      title: "Cross-Platform",
      description: "Play on both Java Edition and Bedrock Edition with full crossplay support via GeyserMC."
    }
  ],
  // Server rules configuration
  rules: [
    "Be respectful to all players and staff members",
    "No griefing, stealing, or destroying others' builds",
    "No cheating, hacking, or using exploits",
    "Keep chat appropriate and family-friendly",
    "Follow staff instructions and decisions",
    "Report any issues to staff members"
  ],
  // Server technical details
  technicalDetails: {
    gameMode: "Survival",
    difficulty: "Normal",
    pvp: "Toggleable",
    crossplay: "Enabled"}};
function getServerAddress() {
  return `${serverConfig.serverIP}`;
}
function getServerPort() {
  return `${serverConfig.serverPort}`;
}
function getBedrockPort() {
  return serverConfig.bedrockPort;
}

const $$Astro = createAstro();
const $$Footer = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Footer;
  const { serverStatus } = Astro2.props;
  return renderTemplate`<!-- Footer -->${maybeRenderHead()}<footer class="footer"> <div class="container"> <div class="footer-content"> <div class="footer-section"> <div class="footer-logo"> <img src="/logo_large.png" alt="Mango SMP Logo" class="logo-icon" loading="lazy" decoding="async"> <span class="logo-text">${serverConfig.name}</span> </div> <p class="footer-description"> ${serverConfig.description} </p> </div> <div class="footer-section"> <h4>Quick Links</h4> <ul class="footer-links"> <li><a href="#home">Home</a></li> <li><a href="#features">Features</a></li> <li><a href="#server-info">Server Info</a></li> <li><a href="#rules">Rules</a></li> <li><a href="#community">Community</a></li> <li><a href="/staff">Staff Control</a></li> </ul> </div> <div class="footer-section"> <h4>Connect</h4> <ul class="footer-links"> <li><a${addAttribute(serverConfig.discord, "href")} target="_blank" rel="noopener noreferrer">Discord</a></li> <li><a${addAttribute(serverConfig.youtube, "href")} target="_blank" rel="noopener noreferrer">YouTube</a></li> <li><a${addAttribute(serverConfig.reddit, "href")} target="_blank" rel="noopener noreferrer">Reddit</a></li> </ul> </div> <div class="footer-section"> <h4>Server Info</h4> <ul class="footer-links"> <li>IP: ${getServerAddress()}</li> <li>Version: <span id="footer-version">${serverStatus.version}</span></li> <li>Max Players: <span id="footer-max-players">${serverStatus.players.max}</span></li> <li>Game Mode: ${serverConfig.technicalDetails.gameMode}</li> </ul> </div> </div> <div class="footer-bottom"> <p>&copy; 2025 ${serverConfig.name}. All rights reserved. Not affiliated with Mojang Studios.</p> </div> </div> </footer>`;
}, "E:/mangosmp.github.io/src/components/Footer.astro", void 0);

export { $$Navigation as $, $$Footer as a, getServerPort as b, getBedrockPort as c, getServerAddress as g, serverConfig as s };
