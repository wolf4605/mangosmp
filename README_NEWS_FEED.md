# News Feed System Guide

The news feed is an animated scrolling banner that appears under the navigation bar, displaying important messages, promotions, announcements, and updates.

## 📍 Overview

The news feed displays horizontally scrolling messages with different styling based on their tags. It provides a non-intrusive way to communicate important information to visitors.

**Location**: Appears below the navigation bar on all pages  
**Animation**: Smooth horizontal scrolling with infinite loop  
**Styling**: Tag-based color schemes and animations

---

## 🎨 Tag Types and Styling

Each news item can have a tag that determines its visual appearance:

### 1. `default`
- **Background**: Dark gray gradient
- **Use Case**: General messages, welcome text
- **Example**: "Welcome to Mango SMP!"

```typescript
{
  id: '1',
  message: 'Welcome to Mango SMP! Join our community today.',
  tag: 'default',
  active: true,
}
```

### 2. `promotion`
- **Background**: Gold/orange gradient
- **Use Case**: Sales, discounts, special offers
- **Example**: "🎉 50% off all donation ranks this week!"

```typescript
{
  id: '2',
  message: '🎉 Special Promotion: 50% off all ranks this week!',
  tag: 'promotion',
  link: '/donation-ranks',
  active: true,
}
```

### 3. `important`
- **Background**: Red gradient
- **Animation**: Pulsing effect
- **Use Case**: Urgent news, server downtime, critical announcements
- **Example**: "⚠️ Server maintenance scheduled for this weekend"

```typescript
{
  id: '3',
  message: '⚠️ Important: Server maintenance this weekend. Check Discord.',
  tag: 'important',
  link: 'https://discord.gg/mangosmp',
  active: true,
}
```

### 4. `announcement`
- **Background**: Blue gradient
- **Use Case**: New features, updates, general announcements
- **Example**: "📢 New Feature: Daily quests are now live!"

```typescript
{
  id: '4',
  message: '📢 New Feature: Daily quests are now live!',
  tag: 'announcement',
  link: '/wiki/daily-rewards',
  active: true,
}
```

### 5. `event`
- **Background**: Purple gradient
- **Use Case**: Events, competitions, community activities
- **Example**: "🏆 Weekend Build Competition - Sign up now!"

```typescript
{
  id: '5',
  message: '🏆 Event: Weekend Build Competition - Sign up now!',
  tag: 'event',
  link: 'https://discord.gg/mangosmp',
  active: true,
}
```

### 6. `update`
- **Background**: Green gradient
- **Use Case**: Updates, patches, plugin changes
- **Example**: "✨ Update: New plugin features added!"

```typescript
{
  id: '6',
  message: '✨ Update: New plugin features added!',
  tag: 'update',
  link: '/wiki',
  active: true,
}
```

---

## 📝 Configuration File

All news feed items are configured in `src/config/news_feed.ts`.

### File Structure

```typescript
export type NewsFeedTag = 'default' | 'promotion' | 'important' | 'announcement' | 'event' | 'update';

export interface NewsFeedItem {
  id: string;              // Unique identifier
  message: string;          // Message text
  tag: NewsFeedTag;         // Styling tag
  link?: string;           // Optional clickable link
  active: boolean;         // Show/hide toggle
}

export const newsFeedItems: NewsFeedItem[] = [
  // Your news items here
];
```

---

## ➕ Adding News Items

### Step-by-Step

1. **Open** `src/config/news_feed.ts`

2. **Add a new item** to the `newsFeedItems` array:

```typescript
{
  id: 'unique-id',           // Must be unique
  message: 'Your message here',
  tag: 'default',             // Choose appropriate tag
  link: '/optional-link',    // Optional
  active: true,              // Set to true to show
}
```

3. **Save the file**

4. **The feed will update** automatically (restart dev server if needed)

### Example: Adding a Promotion

```typescript
{
  id: 'black-friday-2024',
  message: '🛍️ Black Friday Sale: 60% off all ranks! Ends Sunday.',
  tag: 'promotion',
  link: '/store',
  active: true,
}
```

### Example: Adding an Important Alert

```typescript
{
  id: 'maintenance-alert',
  message: '🔴 Server maintenance from 2PM-4PM EST today',
  tag: 'important',
  link: 'https://discord.gg/mangosmp',
  active: true,
}
```

---

## 👁️ Showing/Hiding Items

### Hide an Item Temporarily

Set `active: false` - the item stays in config but won't display:

```typescript
{
  id: 'seasonal-promo',
  message: 'Winter Sale Coming Soon!',
  tag: 'promotion',
  active: false,  // Hidden but can be re-enabled later
}
```

### Show a Hidden Item

Set `active: true`:

```typescript
{
  id: 'seasonal-promo',
  message: 'Winter Sale Coming Soon!',
  tag: 'promotion',
  active: true,  // Now visible
}
```

### Remove an Item Permanently

Delete the entire object from the array.

---

## 🔗 Adding Links

Make news items clickable by adding a `link` property:

### Internal Links

Link to pages on your website:

```typescript
{
  id: 'wiki-link',
  message: '📖 Check out our new wiki pages!',
  tag: 'announcement',
  link: '/wiki',           // Internal link
  active: true,
}
```

### External Links

Link to external sites (include `https://`):

```typescript
{
  id: 'discord-link',
  message: '💬 Join our Discord server!',
  tag: 'default',
  link: 'https://discord.gg/mangosmp',  // External link
  active: true,
}
```

### No Link

Omit the `link` property for non-clickable messages:

```typescript
{
  id: 'info-only',
  message: 'Server is online and running smoothly!',
  tag: 'default',
  // No link property = not clickable
  active: true,
}
```

---

## 💡 Best Practices

### Message Writing

- **Keep it short**: Messages scroll continuously, long text is hard to read
- **Use emojis**: Make messages more visually appealing
- **Be clear**: Get your point across quickly
- **Call to action**: Tell users what to do if needed

**Good Examples:**
- ✅ "🎉 50% off all ranks this week! Click to learn more."
- ✅ "⚠️ Maintenance: Server down 2PM-4PM EST today"
- ✅ "📢 New plugin update! Check wiki for details."

**Bad Examples:**
- ❌ "This is a very long message that contains too much information and will be hard to read as it scrolls across the screen and users won't be able to see it all before it disappears..."
- ❌ "sale"
- ❌ "IMPORTANT READ THIS NOW"

### Tag Selection

- **`important`**: Use sparingly - only for urgent/critical news
- **`promotion`**: For sales, discounts, special offers
- **`announcement`**: General news and feature announcements
- **`event`**: Community events and competitions
- **`update`**: Plugin updates and changes
- **`default`**: General messages and welcome text

### Active Items

- **Limit active items**: 4-6 items is ideal (too many can be overwhelming)
- **Seasonal items**: Use `active: false` for out-of-season messages
- **Priority**: Keep most important items active

### Links

- **Always link important announcements**: Help users take action
- **Internal links**: Use relative paths (e.g., `/wiki/commands`)
- **External links**: Always include `https://`
- **Discord links**: Great for announcements that need discussion

---

## 🎬 Animation Details

The news feed uses hardware-accelerated CSS transforms for smooth scrolling:

- **Speed**: Consistent animation speed regardless of message length
- **Infinite Loop**: Seamless looping without gaps
- **Pause on Hover**: Users can pause to read messages
- **Performance**: Optimized for smooth 60fps animation

---

## 🔧 Technical Details

### Component Location

- **Component**: `src/components/NewsFeed.astro`
- **Configuration**: `src/config/news_feed.ts`
- **Import**: Included in `src/components/Navigation.astro`

### Styling

Styles are defined in the `NewsFeed.astro` component:
- Tag-based CSS classes
- Animation keyframes
- Responsive design

### Customization

To modify styling:
1. Open `src/components/NewsFeed.astro`
2. Edit the `<style>` section
3. Adjust colors, animations, or spacing

---

## 🐛 Troubleshooting

### News feed not showing

1. **Check configuration**: Ensure at least one item has `active: true`
2. **Verify import**: NewsFeed should be imported in Navigation.astro
3. **Check console**: Look for JavaScript errors in browser console
4. **Restart dev server**: Sometimes needed after config changes

### Animation stuttering

- The animation uses hardware acceleration
- Check browser performance (disable extensions if needed)
- Ensure the page isn't being throttled

### Links not working

- **Internal links**: Use relative paths starting with `/`
- **External links**: Must include `https://` or `http://`
- **Check destination**: Verify the link target exists

### Messages overlapping

- This shouldn't happen - the animation handles spacing automatically
- If it occurs, check for CSS conflicts
- Verify NewsFeed component is working correctly

---

## 📚 Related Documentation

- [Main README](./README.md) - Project overview
- [Config Guide](./README_CONFIG.md) - General configuration
- [Markdown/Wiki Guide](./README_MARKDOWN.md) - Wiki documentation

---

## 🎯 Quick Reference

**File**: `src/config/news_feed.ts`

**Available Tags**: `default`, `promotion`, `important`, `announcement`, `event`, `update`

**Required Fields**: `id`, `message`, `tag`, `active`

**Optional Fields**: `link`

**Toggle Visibility**: Set `active: true` or `active: false`

**Add New Item**: Add object to `newsFeedItems` array

---

For more help, check the [Config Guide](./README_CONFIG.md) or open an issue on the repository.

