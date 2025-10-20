# Mango SMP Configuration Guide

This guide explains how to easily customize the Mango SMP landing page by editing the configuration files.

## 📁 Configuration Files

### Main Configuration: `src/config/server.ts`

This is the **primary file** you'll edit to customize your server information. All server details, features, rules, and community links are defined here.

#### Server Information
```typescript
export const serverConfig = {
  name: "Mango SMP",                    // Your server name
  version: "1.21.8",                    // Minecraft version
  maxPlayers: 50,                       // Maximum players
  serverIP: "mangosmp.org",             // Server IP address
  serverPort: 19132,                    // Server port
  // ... more settings
};
```

#### Features Section
Edit the `features` array to customize what's displayed in the features section:

```typescript
features: [
  {
    icon: "🏗️",                        // Emoji icon
    title: "Survival Mode",             // Feature title
    description: "Classic survival..."  // Feature description
  },
  // Add more features here
]
```

#### Server Rules
Modify the `rules` array to update server rules:

```typescript
rules: [
  "Be respectful to all players and staff members",
  "No griefing, stealing, or destroying others' builds",
  // Add or modify rules here
]
```

#### Community Links
Update social media and community platform links:

```typescript
discord: "https://discord.gg/mangosmp",
youtube: "https://youtube.com/@mangosmp",
reddit: "https://reddit.com/r/mangosmp",
```

## 🔧 Quick Customization Examples

### Change Server Name
1. Open `src/config/server.ts`
2. Find `name: "Mango SMP"`
3. Change to your server name: `name: "Your Server Name"`

### Update Server IP
1. Open `src/config/server.ts`
2. Find `serverIP: "mangosmp.org"`
3. Change to your IP: `serverIP: "your.server.ip"`

### Add New Feature
1. Open `src/config/server.ts`
2. Find the `features` array
3. Add a new feature object:
```typescript
{
  icon: "🎯",
  title: "Your New Feature",
  description: "Description of your feature"
}
```

### Update Discord Link
1. Open `src/config/server.ts`
2. Find `discord: "https://discord.gg/mangosmp"`
3. Change to your Discord invite: `discord: "https://discord.gg/yourinvite"`

## 🎨 Styling Customization

### Colors
Edit `src/styles/main.css` and modify the CSS custom properties:

```css
:root {
  --primary-color: #ff6b35;        /* Main brand color */
  --secondary-color: #2c3e50;      /* Secondary color */
  --accent-color: #f39c12;         /* Accent color */
  /* ... more colors */
}
```

### Fonts
Change the font families in the same file:

```css
:root {
  --font-primary: 'Inter', sans-serif;     /* Body text */
  --font-display: 'Orbitron', sans-serif;  /* Headings */
}
```

## 🚀 Server Status Configuration

### Server Status
The server status is fetched **once when a user visits the page** using the MCAPI.us service:

```typescript
// Real server data fetched from MCAPI.us API
// Fetches: version, player count, max players, latency, online status
// API: https://mcapi.us/server/status?ip=SERVER_IP&port=SERVER_PORT
// Supports: Java Edition server with Bedrock crossplay via GeyserMC
```

**Note**: Server status is fetched once per page visit using multiple APIs (MCAPI.us, MCSrvStat, MCStatus) for better accuracy. Third-party APIs may have slight delays or caching issues, so the player count might not be 100% accurate. Users can manually refresh the status using the refresh button (🔄) next to the status indicator.

### Real-time Status
Server status is fetched once when a user visits the page:

```typescript
// Real server data from MCAPI.us
// Updates: version, player count, max players, latency, online status
// Static data: game mode, difficulty, PvP, crossplay, plugins list
// No update intervals - single fetch per page visit
```

### Fallback Status
Configure what to show when the server is offline:

```typescript
fallbackStatus: {
  online: false,
  players: { online: 0, max: 50 },
  version: "1.21.8",
  motd: "Mango SMP - Currently Offline"
}
```

## 📝 Content Updates

### Page Title and Description
Edit the metadata in `src/pages/index.astro`:

```typescript
export const metadata = {
  title: `${serverConfig.name} - Your Ultimate Minecraft Survival Experience`,
  description: serverConfig.description,
  // ... more metadata
};
```

### Hero Section Text
The hero section text is hardcoded in the HTML. To change it:

1. Open `src/pages/index.astro`
2. Find the hero section
3. Update the text content

## 🔄 After Making Changes

1. **Save all files**
2. **Restart the development server**:
   ```bash
   npm run dev
   ```
3. **Refresh your browser** to see changes

## 📋 Configuration Checklist

- [ ] Server name and IP address
- [ ] Minecraft version and max players
- [ ] Discord and social media links
- [ ] Server features list
- [ ] Server rules
- [ ] Color scheme (if desired)
- [ ] Server status API endpoint

## 🆘 Need Help?

If you need help customizing the landing page:

1. Check the comments in the configuration files
2. Refer to the main README.md for setup instructions
3. Look at the Astro documentation for advanced customization

## 📁 File Structure

```
src/
├── config/
│   └── server.ts          # Main configuration file
├── utils/
│   └── serverStatus.ts    # Server status utilities
├── pages/
│   ├── index.astro        # Main landing page
│   └── api/
│       └── server-status.ts # API endpoint
└── styles/
    └── main.css           # Styling and colors
```

Remember: Most changes only require editing `src/config/server.ts`!
