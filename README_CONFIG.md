# Configuration Guide

This guide explains how to configure the Mango SMP website through the configuration files.

## 📁 Configuration Files

The project uses centralized configuration files located in `src/config/`:

- **`server.ts`**: Main server configuration
- **`news_feed.ts`**: News feed messages and styling

---

## 🔧 Server Configuration (`src/config/server.ts`)

This is the main configuration file that controls all server-related settings.

### Basic Server Information

```typescript
export const serverConfig = {
  // Server name (appears throughout the site)
  name: "Mango SMP",
  
  // Minecraft version
  version: "1.21.8",
  
  // Maximum players
  maxPlayers: 50,
  
  // Server IP address
  serverIP: "mangosmp.org",
  
  // Ports
  javaPort: 25565,      // Java Edition port
  bedrockPort: 19132,   // Bedrock Edition port
  serverPort: 19132,    // Default port (for UI display)
}
```

### Social Links

Configure all social media and community links:

```typescript
discord: "https://discord.gg/mangosmp",
website: "https://mangosmp.org",
youtube: "https://youtube.com/@mangosmp",
reddit: "https://reddit.com/r/mangosmp",
tiktok: "https://www.tiktok.com/@ludwigmango/",
koFi: "https://ko-fi.com/mangosmp",  // Donation link
```

### SEO and Metadata

```typescript
description: "Join Mango SMP, the most welcoming Minecraft survival server...",
keywords: "Minecraft, SMP, Survival, Multiplayer, Server, Community...",
site: "https://mangosmp.org",  // Website URL for SEO
```

### Server Features

Add or modify features displayed on the homepage:

```typescript
features: [
  {
    icon: "MC_Survival.png",  // Icon file in /public
    title: "Survival Mode",
    description: "Classic survival gameplay with enhanced features..."
  },
  // Add more features...
]
```

**Note**: Icons should be placed in the `/public` directory. The component will use emoji fallbacks if an icon is missing.

### Additional Features

Secondary features displayed in the features grid:

```typescript
featuresAdditional: [
  {
    icon: "server_map.png",
    title: "Server Map",
    description: "Get a live view of the world..."
  },
  // Add more features...
]
```

### Server Rules

Edit the rules displayed on the rules page:

```typescript
rules: [
  "Be respectful to all players and staff members",
  "No griefing, stealing, or destroying others' builds",
  "No cheating, hacking, or using exploits",
  // Add more rules...
]
```

### Technical Details

Server technical information shown in the Server Info section:

```typescript
technicalDetails: {
  gameMode: "Survival",
  difficulty: "Normal",
  pvp: "Toggleable",
  crossplay: "Enabled",
  plugins: [
    "WorldGuard",
    "EssentialsX",
    "LuckPerms",
    // Add more plugins...
  ]
}
```

### Status Update Interval

Control how often the server status is updated (in milliseconds):

```typescript
statusUpdateInterval: 60000,  // 60 seconds
```

### 404 Error Messages

Customize the random 404 error messages (Minecraft-themed):

```typescript
errorMessages404: [
  "This chunk failed to load! The page you're looking for...",
  "Error 404: Block not found. This page doesn't exist...",
  // Add more creative error messages...
]
```

---

## 📰 News Feed Configuration (`src/config/news_feed.ts`)

The news feed displays scrolling messages under the navigation bar.

### News Feed Item Structure

```typescript
export interface NewsFeedItem {
  id: string;              // Unique identifier
  message: string;          // The message to display
  tag: NewsFeedTag;         // Styling tag (see below)
  link?: string;           // Optional clickable link
  active: boolean;         // Whether to show this item
}
```

### Available Tags

Each tag has different styling:

- **`default`**: Standard gray background
- **`promotion`**: Gold/orange gradient for promotions
- **`important`**: Red gradient with pulsing animation for urgent news
- **`announcement`**: Blue gradient for announcements
- **`event`**: Purple gradient for events
- **`update`**: Green gradient for updates

### Adding News Items

```typescript
export const newsFeedItems: NewsFeedItem[] = [
  {
    id: '1',
    message: 'Welcome to Mango SMP! Join our community today.',
    tag: 'default',
    active: true,
  },
  {
    id: '2',
    message: '🎉 Special Promotion: 50% off all ranks this week!',
    tag: 'promotion',
    link: '/donation-ranks',  // Optional: makes message clickable
    active: true,
  },
  {
    id: '3',
    message: '⚠️ Important: Server maintenance this weekend.',
    tag: 'important',
    link: 'https://discord.gg/mangosmp',
    active: true,
  },
  // Add more items...
];
```

### Managing News Items

**To add a new item:**
1. Add a new object to the `newsFeedItems` array
2. Give it a unique `id`
3. Set `active: true` to display it
4. Choose an appropriate `tag` for styling
5. Optionally add a `link` to make it clickable

**To hide an item:**
Set `active: false` - it will remain in the config but won't be displayed.

**To remove an item:**
Delete the entire object from the array.

### Examples

**Promotion Example:**
```typescript
{
  id: 'promo-1',
  message: '🏆 Weekend Sale: All ranks 30% off!',
  tag: 'promotion',
  link: '/store',
  active: true,
}
```

**Important Announcement:**
```typescript
{
  id: 'important-1',
  message: '🔴 Server will be down for maintenance on Saturday 2PM EST',
  tag: 'important',
  link: 'https://discord.gg/mangosmp',
  active: true,
}
```

**Event Example:**
```typescript
{
  id: 'event-1',
  message: '🎮 Join our Build Competition! Sign up in Discord.',
  tag: 'event',
  link: 'https://discord.gg/mangosmp',
  active: true,
}
```

---

## 🔄 After Making Changes

1. **Save the file**
2. **Restart the dev server** if running:
   ```bash
   # Stop the server (Ctrl+C)
   npm run dev
   ```
3. **Rebuild for production**:
   ```bash
   npm run build
   ```

---

## 💡 Tips

### Server Configuration

- Keep `serverIP` as just the hostname (e.g., `"mangosmp.org"`) - ports are handled separately
- Icons for features should be in `/public` directory
- Use descriptive feature descriptions (keep them concise)
- Update `maxPlayers` to match your actual server capacity

### News Feed

- Keep messages short (they scroll continuously)
- Use emojis to make messages more visually appealing
- Set `active: false` for seasonal/limited-time messages instead of deleting them
- Use appropriate tags - important news should use `important` tag
- Add links for important announcements (Discord, wiki pages, etc.)

### Best Practices

- **Version Control**: Commit config changes separately from code changes
- **Backup**: Keep backups of working configurations
- **Testing**: Test changes in development before deploying
- **Documentation**: Document any custom changes you make

---

## 🐛 Troubleshooting

### Server status not updating
- Check `statusUpdateInterval` is set correctly (milliseconds)
- Verify `serverIP` is correct and accessible

### News feed not showing
- Ensure at least one item has `active: true`
- Check browser console for JavaScript errors
- Verify the NewsFeed component is imported in Navigation.astro

### Links not working
- Use full URLs for external links (include `https://`)
- Use relative paths for internal links (e.g., `/wiki/commands`)
- Check that the link destination exists

### Icons not displaying
- Ensure icon files are in `/public` directory
- Check file names match exactly (case-sensitive)
- The component will show emoji fallbacks if icons are missing

---

For more information, see:
- [Main README](./README.md)
- [News Feed Guide](./README_NEWS_FEED.md)
- [Markdown/Wiki Guide](./README_MARKDOWN.md)

