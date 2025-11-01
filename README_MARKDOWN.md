# Markdown/Wiki System Guide

This guide explains how to create and manage wiki pages using Markdown files.

## 📍 Overview

The wiki system allows you to create documentation pages using Markdown files. Each page can include:
- Standard Markdown syntax
- GitHub Flavored Markdown (GFM)
- Raw HTML, CSS, and JavaScript
- Frontmatter metadata
- Automatic table of contents

**File Location**: `src/wiki_details/*.md`  
**URL Structure**: `/wiki/{filename}` (without `.md` extension)

---

## 📄 Creating a New Wiki Page

### Step 1: Create the Markdown File

1. **Navigate** to `src/wiki_details/`
2. **Create** a new file: `your-page-name.md`
3. **Use hyphens** for multiple words: `getting-started.md`, `daily-rewards.md`

**File Naming Rules:**
- Use lowercase letters
- Use hyphens instead of spaces (`my-page.md` not `my page.md`)
- No special characters except hyphens and underscores

### Step 2: Add Frontmatter

Add YAML frontmatter at the very top of the file (before any content):

```yaml
---
title: Your Page Title
weight: 50
category: gameplay
tags: feature, guide, tutorial
description: Brief description for SEO and previews
---
```

**Frontmatter Fields:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | No | Page title (defaults to filename) |
| `weight` | number | No | Sort order (lower = first, default: 1000) |
| `category` | string | No | Category for sidebar grouping (default: "Other") |
| `tags` | string/array | No | Comma-separated tags for search |
| `description` | string | No | Meta description for SEO |
| `hidden` | boolean | No | Hide from sidebar (default: false) |

**Example Frontmatter:**

```yaml
---
title: Getting Started Guide
weight: 1
category: basics
tags: beginner, guide, tutorial, connect
description: Learn how to connect and begin playing on our server
---
```

### Step 3: Write Your Content

Write your content in Markdown below the frontmatter:

```markdown
---
title: My New Page
weight: 50
category: gameplay
---

# My New Page

This is the content of my wiki page.

## Section 1

Some content here.

## Section 2

More content here.
```

### Step 4: Access Your Page

Your page will be available at:
- **URL**: `/wiki/your-page-name`
- **Sidebar**: Appears in the wiki sidebar (if not hidden)

---

## ✍️ Markdown Syntax

The wiki supports standard Markdown and GitHub Flavored Markdown (GFM).

### Headings

```markdown
# Heading 1 (Page Title)
## Heading 2 (Major Section)
### Heading 3 (Subsection)
#### Heading 4
##### Heading 5
###### Heading 6
```

**Note**: Headings automatically get IDs for anchor links and appear in the table of contents.

### Text Formatting

```markdown
**bold text**
*italic text*
***bold and italic***
~~strikethrough~~
`inline code`
```

### Lists

**Unordered Lists:**
```markdown
- Item 1
- Item 2
  - Nested item
  - Another nested item
- Item 3
```

**Ordered Lists:**
```markdown
1. First item
2. Second item
   1. Nested item
   2. Another nested item
3. Third item
```

### Links

```markdown
[Link text](https://example.com)
[Internal link](/wiki/commands)
[Link with title](https://example.com "Tooltip text")
```

### Images

```markdown
![Alt text](/path/to/image.png)
![Alt text](/path/to/image.png "Image title")
```

### Code Blocks

**Inline Code:**
```markdown
Use `code` for inline code snippets.
```

**Code Blocks:**
````markdown
```javascript
function example() {
  console.log("Hello, world!");
}
```
````

**Language-specific syntax highlighting** is supported:
- `javascript`, `typescript`, `python`, `java`, `cpp`, `css`, `html`, etc.

### Tables

```markdown
| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Row 1    | Data     | Data     |
| Row 2    | Data     | Data     |
```

### Blockquotes

```markdown
> This is a blockquote
> It can span multiple lines
```

### Horizontal Rules

```markdown
---
```

### Task Lists (GFM)

```markdown
- [x] Completed task
- [ ] Incomplete task
- [x] Another completed task
```

---

## 🎨 HTML, CSS, and JavaScript

You can embed raw HTML, CSS, and JavaScript directly in your Markdown files!

### Adding Styles

Use `<style>` tags to add custom CSS:

```markdown
---
title: Styled Page
---

<style>
.my-custom-class {
  color: #ff6b6b;
  font-weight: bold;
}

.highlight-box {
  background: #f0f0f0;
  padding: 1rem;
  border-radius: 8px;
  border-left: 4px solid #4ecdc4;
}
</style>

# My Styled Page

<div class="highlight-box">
This is a custom styled box!
</div>

<p class="my-custom-class">This text is styled.</p>
```

**Important**: Styles are automatically extracted and injected into the page head.

### Adding HTML

Use raw HTML anywhere in your markdown:

```markdown
<div class="info-box">
  <h3>Important Note</h3>
  <p>This is an important message displayed in a custom HTML structure.</p>
</div>
```

### Adding JavaScript

Use `<script>` tags to add interactive functionality:

```markdown
---
title: Interactive Page
---

<script>
document.addEventListener('DOMContentLoaded', function() {
  const button = document.getElementById('my-button');
  button.addEventListener('click', function() {
    alert('Button clicked!');
  });
});
</script>

<button id="my-button">Click Me!</button>
```

**Important**: Scripts are automatically extracted and injected at the end of the page body.

### Complete Example

```markdown
---
title: Interactive Example
---

<style>
.counter-box {
  text-align: center;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 12px;
  margin: 2rem 0;
}

.counter-button {
  background: white;
  color: #667eea;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 1.1rem;
  cursor: pointer;
  margin: 0 0.5rem;
}

.counter-button:hover {
  background: #f0f0f0;
}
</style>

<script>
let count = 0;

function updateCounter() {
  document.getElementById('counter').textContent = count;
}

function increment() {
  count++;
  updateCounter();
}

function decrement() {
  count--;
  updateCounter();
}

document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('increment-btn').addEventListener('click', increment);
  document.getElementById('decrement-btn').addEventListener('click', decrement);
});
</script>

# Interactive Counter

<div class="counter-box">
  <h2>Counter: <span id="counter">0</span></h2>
  <button id="decrement-btn" class="counter-button">-</button>
  <button id="increment-btn" class="counter-button">+</button>
</div>
```

---

## 🏷️ Code Styling

The wiki system includes custom styling for inline code and code blocks.

### Inline Code

Inline code uses the `wiki-inline-code` class automatically. You can also use it manually:

```html
<span class="wiki-inline-code">command-name</span>
```

Or use standard Markdown backticks:
```markdown
Use `command-name` in your messages.
```

### Code Blocks

Code blocks automatically get the `wiki-code-block` class. You can also wrap code in a `<pre><code>` block:

```html
<pre class="wiki-code-block">
Your code here
</pre>
```

Or use standard Markdown code fences:
````markdown
```
Your code here
```
````

---

## 📋 Frontmatter Reference

### Complete Frontmatter Example

```yaml
---
title: Advanced Commands Guide
weight: 25
category: gameplay
tags: commands, advanced, tutorial, reference
description: Learn about advanced commands and their usage
hidden: false
---
```

### Field Details

#### `title`
- **Type**: string
- **Required**: No
- **Default**: Filename (auto-formatted)
- **Example**: `"Getting Started Guide"`

#### `weight`
- **Type**: number
- **Required**: No
- **Default**: 1000
- **Usage**: Lower numbers appear first in sidebar
- **Example**: `1` (appears first), `100` (appears later)

#### `category`
- **Type**: string
- **Required**: No
- **Default**: "Other"
- **Usage**: Groups pages in sidebar
- **Examples**: `"basics"`, `"gameplay"`, `"social"`, `"economy"`

#### `tags`
- **Type**: string or array
- **Required**: No
- **Default**: Empty array
- **Usage**: Comma-separated tags for search/filtering
- **Examples**: 
  - `tags: beginner, guide` (string)
  - `tags: [beginner, guide, tutorial]` (array)

#### `description`
- **Type**: string
- **Required**: No
- **Default**: Empty string
- **Usage**: Meta description for SEO and previews
- **Example**: `"Learn how to connect and play on our server"`

#### `hidden`
- **Type**: boolean
- **Required**: No
- **Default**: false
- **Usage**: Hide page from sidebar (but still accessible via URL)
- **Example**: `true` (hidden), `false` (visible)

---

## 🗂️ Organizing Pages

### Categories

Use the `category` field to organize pages in the sidebar:

**Common Categories:**
- `basics` - Getting started, beginner guides
- `gameplay` - Gameplay features, mechanics
- `social` - Community features, chat, friends
- `economy` - Economy, shops, trading
- `commands` - Command references
- `other` - Miscellaneous

**Example:**
```yaml
---
category: basics
---
```

### Sorting

Pages are sorted by:
1. **Weight** (ascending)
2. **Title** (alphabetical)

**Example Sorting:**
```yaml
# Page 1
weight: 1
title: Getting Started  # Appears first (lowest weight)

# Page 2
weight: 10
title: Commands  # Appears second

# Page 3
weight: 10
title: Advanced Features  # Appears after Commands (same weight, alphabetical)
```

---

## 📑 Table of Contents

The table of contents (TOC) is automatically generated from headings.

### How It Works

- **Location**: Left sidebar (on wiki pages)
- **Auto-generated**: Based on `#`, `##`, `###` headings in your markdown
- **Clickable**: Each heading is a link that scrolls to that section
- **Nested**: Shows hierarchy based on heading levels

### Customizing Headings

```markdown
# Main Title (Level 1 - appears as top-level in TOC)
## Section (Level 2 - nested under Level 1)
### Subsection (Level 3 - nested under Level 2)
#### Detail (Level 4 - nested under Level 3)
```

**Best Practice**: Use `#` for page title, `##` for main sections, `###` for subsections.

---

## 🔗 Internal Links

Link to other wiki pages:

```markdown
[Commands Guide](/wiki/commands)
[Getting Started](/wiki/getting-started)
```

**Note**: Use the filename (without `.md`) in the URL.

### Linking to Sections

Link to specific sections on the same page or other pages:

```markdown
[Commands Section](#commands)
[Another Page's Section](/wiki/commands#advanced-commands)
```

**Note**: Section IDs are auto-generated from heading text (lowercase, hyphens).

---

## 📝 Examples

### Simple Page

```markdown
---
title: Simple Page
weight: 50
category: other
---

# Simple Page

This is a simple wiki page with basic content.

## Section 1

Content here.

## Section 2

More content.
```

### Page with Custom Styling

```markdown
---
title: Styled Page
weight: 30
category: gameplay
---

<style>
.info-box {
  background: #e3f2fd;
  padding: 1rem;
  border-left: 4px solid #2196f3;
  margin: 1rem 0;
}
</style>

# Styled Page

<div class="info-box">
This is an information box with custom styling.
</div>
```

### Page with Code Examples

```markdown
---
title: Commands Reference
weight: 20
category: commands
tags: commands, reference
---

# Commands Reference

## Basic Commands

Use `/help` to see all commands.

### Teleport Commands

`/tp [player]` - Teleport to a player

`/home` - Go to your home

### Economy Commands

```
/balance - Check your balance
/pay [player] [amount] - Pay another player
/shop - Open the shop menu
```
```

### Page with Interactive Elements

```markdown
---
title: Interactive Features
---

<style>
.interactive-demo {
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 8px;
  margin: 1rem 0;
}
</style>

<script>
document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('demo-button').addEventListener('click', function() {
    alert('Interactive demo works!');
  });
});
</script>

# Interactive Features

<div class="interactive-demo">
  <button id="demo-button">Try Me!</button>
</div>
```

---

## 🚀 Editing Existing Pages

1. **Find the file** in `src/wiki_details/`
2. **Edit** the markdown file
3. **Save** - changes appear immediately in dev mode
4. **Refresh** the browser to see changes

---

## 🗑️ Deleting Pages

1. **Delete** the `.md` file from `src/wiki_details/`
2. **Rebuild** the site: `npm run build`
3. The page will be removed from the wiki

**Note**: Make sure no other pages link to the deleted page.

---

## 💡 Best Practices

### Content Organization

- **Use clear headings**: Make sections easy to navigate
- **Keep it focused**: One topic per page
- **Link related pages**: Help users discover content
- **Use categories**: Group related pages together

### Writing Style

- **Be concise**: Get to the point quickly
- **Use examples**: Show, don't just tell
- **Format code properly**: Use code blocks for commands
- **Add screenshots**: Visual aids help understanding

### Technical

- **Test your HTML/CSS/JS**: Make sure embedded code works
- **Validate links**: Check that internal links point to existing pages
- **Optimize images**: Use appropriate sizes and formats
- **Mobile-friendly**: Ensure your custom styling works on mobile

### Frontmatter

- **Choose appropriate weights**: Lower numbers for important pages
- **Use consistent categories**: Stick to a set of categories
- **Add descriptions**: Help with SEO and search
- **Tag properly**: Use relevant tags for discoverability

---

## 🐛 Troubleshooting

### Page not showing in sidebar

- **Check `hidden` field**: Make sure it's `false` or not set
- **Check filename**: Ensure it matches the URL slug
- **Restart dev server**: Sometimes needed after creating new files

### Styles/scripts not working

- **Check syntax**: Ensure `<style>` and `<script>` tags are properly closed
- **Check browser console**: Look for JavaScript errors
- **Verify extraction**: Styles/scripts are automatically extracted

### Links not working

- **Check URL format**: Use `/wiki/filename` (no `.md`)
- **Check section IDs**: Heading IDs are auto-generated from text
- **Verify file exists**: Make sure the linked page exists

### Code blocks not rendering

- **Check syntax**: Use triple backticks with language identifier
- **Check escaping**: Ensure code blocks aren't being parsed as markdown

---

## 📚 Related Documentation

- [Main README](./README.md) - Project overview
- [Config Guide](./README_CONFIG.md) - Configuration files
- [News Feed Guide](./README_NEWS_FEED.md) - News feed system

---

## 🎯 Quick Reference

**File Location**: `src/wiki_details/*.md`

**URL Format**: `/wiki/{filename}` (without `.md`)

**Required**: None (page works without frontmatter)

**Optional Frontmatter**: `title`, `weight`, `category`, `tags`, `description`, `hidden`

**Supported**: Markdown, GFM, HTML, CSS, JavaScript

**TOC**: Auto-generated from headings

---

For more help, check the [Main README](./README.md) or open an issue on the repository.

