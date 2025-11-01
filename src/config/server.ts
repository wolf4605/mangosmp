/**
 * Global Server Configuration for Mango SMP
 * 
 * This file contains all the server-related configuration settings that can be
 * easily modified without touching the main code files. Update these values
 * to customize the server information, features, and community links.
 * 
 * @file src/config/server.ts
 * @author Mango SMP Team
 * @version 1.0.0
 */

// Server Information Configuration
export const serverConfig = {
  // Basic server details
  name: "Mango SMP",
  version: "1.21.8",
  maxPlayers: 50,
  serverIP: "mangosmp.org", // Server hostname
  // Protocol-specific ports
  javaPort: 25565,    // Default Java Edition port
  bedrockPort: 19132, // Default Bedrock Edition port
  // Back-compat single port used in UI (keep Bedrock visible to players)
  serverPort: 19132,
  
  
  // Community and social links
  discord: "https://discord.gg/mangosmp",
  website: "https://mangosmp.org",
  youtube: "https://youtube.com/@mangosmp",
  reddit: "https://reddit.com/r/mangosmp",
  tiktok: "https://www.tiktok.com/@ludwigmango/",
  koFi: "https://ko-fi.com/mangosmp", // Ko-fi donation link

  // SEO and metadata
  description: "Join Mango SMP, the most welcoming Minecraft survival server. Build, explore, and create lasting friendships in our vibrant community.",
  keywords: "Minecraft, SMP, Survival, Multiplayer, Server, Community, Mango SMP",
  site: "https://mangosmp.org", // Website URL for SEO and social sharing
  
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

  // Additional showcase features (added from admin) — these will show in the features grid
  // Icons can be swapped with proper image assets under /public when available.
  // Note: the Features component uses a fallback emoji if the image isn't found.
  featuresAdditional: [
    {
      icon: "server_map.png",
      title: "Server Map",
      description: "Get a live view of the world. See other players and builds in real time."
    },
    {
      icon: "graves.png",
      title: "Graves",
      description: "Keep your items safe after death. Graves last 1 hour and protect your loot."
    },
    {
      icon: "crates.png",
      title: "Crates",
      description: "Earn crate keys by voting, donating and key-alls. Open crates for special rewards."
    },
    {
      icon: "pets.png",
      title: "Pets",
      description: "Companion mobs that fight alongside you, carry items, and level up with you."
    },
    {
      icon: "daily_quests.png",
      title: "Daily Quests",
      description: "Complete 3 random quests every day to receive rewards like claim blocks and money."
    },
    {
      icon: "donation_ranks.png",
      title: "Donation Ranks",
      description: "Support the server via the store. Only cosmetics require donations."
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
    crossplay: "Enabled",
    plugins: [
      "WorldGuard",
      "EssentialsX", 
      "LuckPerms",
      "Dynmap",
      "CoreProtect",
      "GeyserMC"
    ] // Note: This is a static list for display - not fetched from API
  },
  
  // Status/cache preferences (ms)
  statusUpdateInterval: 60000,
  
  // 404 Error Messages - Minecraft themed error messages that are randomly displayed
  errorMessages404: [
    "This chunk failed to load! The page you're looking for seems to have been mined away by a creeper. Maybe try checking your coordinates?",
    "Error 404: Block not found. This page doesn't exist in our world—it might have been removed with a diamond pickaxe!",
    "Oops! Looks like you fell into the void. This page isn't in our dimension. Try using an ender pearl to teleport back!",
    "404: Texture missing! This page block hasn't been rendered yet. It might still be generating in the world...",
    "The page you're searching for has despawned! Just like items on the ground, after 5 minutes... wait, that's not how pages work!",
    "Entity not found: This page appears to have wandered off or been struck by lightning. Try looking for it in a different biome!",
    "404: Structure not generated. The page you're trying to access hasn't been built yet. Perhaps the server needs a restart?",
    "This page is missing! It's like trying to craft a diamond sword without diamonds. You'll need to find the right recipe (URL)!",
    "Chunk error: The page failed to generate. This might be because it's in an unloaded chunk—try moving closer to spawn!",
    "404: Biome not found! This page doesn't exist in any biome we know of. Maybe you're looking for something in a modded dimension?"
  ],
  
};

// Server status interface for TypeScript
export interface ServerStatus {
  online: boolean;
  players: {
    online: number;
    max: number;
  };
  version: string;
  motd: string;
  latency?: number;
  lastUpdated?: Date;
}

// Helper function to get full server address
export function getServerAddress(): string {
  return `${serverConfig.serverIP}`;
}
export function getServerPort(): string {
    return `${serverConfig.serverPort}`
}
export function getJavaPort(): number {
  return serverConfig.javaPort;
}
export function getBedrockPort(): number {
  return serverConfig.bedrockPort;
}
