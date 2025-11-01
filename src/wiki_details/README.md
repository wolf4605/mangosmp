---
title: Wiki Documentation Guide
weight: 999
hidden: true
---

# Wiki Documentation Guide

This guide explains how to add and manage wiki pages in the markdown-based wiki system.

## Creating a New Wiki Page

### Step 1: Create a Markdown File

Create a new `.md` file in the `src/wiki_details/` directory with a descriptive filename using kebab-case (lowercase with hyphens).

**Example:** `my-new-feature.md`

### Step 2: Add Frontmatter

Every wiki page must start with frontmatter (YAML metadata) enclosed in `---` markers. The frontmatter controls how your page appears in the wiki navigation.

```markdown
---
title: My New Feature
weight: 50
category: gameplay
tags: feature, guide, tutorial
description: Learn how to use the new feature on our server
---

# My New Feature

Your content goes here...
```

### Step 3: Write Your Content

After the frontmatter, write your content using standard Markdown syntax. You can also use HTML, CSS, and JavaScript for advanced features.

## Frontmatter Fields

### Required Fields

- **`title`** (string) - The display name of your page in the sidebar and breadcrumbs
  - Example: `title: Getting Started`

### Optional Fields

- **`weight`** (number) - Controls the sort order in the sidebar. Lower numbers appear first.
  - Default: `1000` (appears last)
  - Example: `weight: 1` (appears first)
  
- **`category`** (string) - Groups pages together (for future filtering)
  - Common categories: `basics`, `economy`, `gameplay`, `rewards`, `social`
  - Example: `category: gameplay`

- **`tags`** (array or comma-separated string) - Keywords for searching/filtering
  - Array format: `tags: [beginner, guide, tutorial]`
  - String format: `tags: beginner, guide, tutorial`
  - Example: `tags: commands, reference`

- **`description`** (string) - Meta description for SEO and page summaries
  - Example: `description: Learn how to use commands on our server`

- **`hidden`** (boolean) - Hide the page from the sidebar navigation
  - Set to `true` to hide the page (useful for drafts or special pages)
  - Example: `hidden: false` or `hidden: true`

## Weight Guidelines

Use these weight ranges to organize pages by priority and category:

- **1-10**: Basics (Getting Started, Rules, Commands)
- **20-30**: Economy & Trading
- **30-40**: Gameplay & Progression
- **40-50**: Rewards & Free Perks
- **50-70**: Travel & Navigation
- **60-70**: Gameplay Features
- **90-100**: Social & Cosmetics

## Content Guidelines

### Markdown Syntax

You can use all standard Markdown features:

```markdown
# Heading 1
## Heading 2
### Heading 3

**Bold text** and *italic text*

- Bullet point lists
- Multiple items

1. Numbered lists
2. Second item

[Link text](/wiki/other-page)

`inline code`

> Blockquote text
```

### HTML Support

You can use HTML directly in your markdown:

```markdown
<div style="background: rgba(255, 107, 53, 0.1); padding: 1rem; border-radius: 8px;">
    <strong>Custom styled box</strong>
</div>
```

### CSS Support

Add custom CSS using `<style>` tags:

```markdown
<style>
.custom-class {
    color: var(--primary-color);
    padding: 1rem;
    border-radius: 8px;
}
</style>

<div class="custom-class">
    Styled content
</div>
```

### JavaScript Support

Add interactive elements using `<script>` tags:

```markdown
<script>
document.addEventListener('DOMContentLoaded', function() {
    // Your JavaScript code here
    console.log('Page loaded!');
});
</script>
```

## Complete Example

Here's a complete example of a wiki page:

```markdown
---
title: Advanced Trading Guide
weight: 25
category: economy
tags: trading, advanced, strategy
description: Master advanced trading techniques and maximize your profits
---

# Advanced Trading Guide

This guide covers advanced strategies for trading on our server.

## Market Analysis

Understanding market trends is crucial for success.

<style>
.tip-box {
    background: rgba(255, 107, 53, 0.1);
    border-left: 4px solid var(--primary-color);
    padding: 1rem;
    margin: 1rem 0;
    border-radius: 4px;
}
</style>

<div class="tip-box">
    <strong>💡 Pro Tip:</strong> Monitor auction prices daily to spot trends.
</div>

## Strategies

1. **Buy Low, Sell High**
   - Watch for price drops
   - Buy in bulk
   - Sell during peak demand

2. **Player Shops**
   - Create shops in high-traffic areas
   - Set competitive prices
   - Advertise your location

## Commands

- `/ah` - Open auction house
- `/qs price <amount>` - Set shop price
- `/balance` - Check your money
```

## Linking to Other Pages

Use relative paths to link to other wiki pages:

```markdown
[Link to Getting Started](/wiki/getting-started)
[Economy Guide](/wiki/economy-trading)
```

## Best Practices

1. **Use descriptive filenames**: `advanced-trading.md` not `page1.md`
2. **Set appropriate weights**: Place important pages first (low numbers)
3. **Add categories**: Help organize content logically
4. **Include tags**: Makes content searchable
5. **Write clear descriptions**: Help users understand what the page covers
6. **Use headings properly**: H1 for title, H2 for main sections, H3+ for subsections
7. **Test your page**: Make sure links work and formatting looks good

## File Naming Convention

- Use kebab-case (lowercase with hyphens)
- Be descriptive but concise
- Examples:
  - ✅ `getting-started.md`
  - ✅ `advanced-trading.md`
  - ✅ `player-warps.md`
  - ❌ `page1.md`
  - ❌ `Getting Started.md`
  - ❌ `advanced_trading.md`

## Common Categories

Here are the standard categories you can use:

- `basics` - Essential information for new players
- `economy` - Money, trading, shops, auctions
- `gameplay` - Game mechanics, features, progression
- `rewards` - Daily rewards, voting, crates
- `social` - Cosmetics, chat, social features

## Troubleshooting

### Page Not Appearing in Sidebar

- Check that `hidden: true` is not set
- Verify the file is in `src/wiki_details/` directory
- Ensure frontmatter is properly formatted (must start and end with `---`)

### Tags Showing in Content

- Make sure frontmatter is properly closed with `---`
- Check that there are no syntax errors in frontmatter

### Links Not Working

- Use relative paths starting with `/wiki/`
- Verify the target page exists
- Use kebab-case in URLs (matches filename)

## Need Help?

If you need assistance creating wiki pages, refer to existing pages in this directory for examples, or contact the development team.

