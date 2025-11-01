# Mango SMP Website

A modern, feature-rich landing page and wiki system for the Mango SMP Minecraft server, built with [Astro](https://astro.build/).

## 🌟 Features

### Core Website Features
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Real-time Server Status**: Live server status with player count, version, and connection details
- **Dynamic Navigation**: Smooth scrolling navigation with active section highlighting
- **News Feed**: Animated scrolling news feed with tag-based styling (promotions, announcements, events)
- **SEO Optimized**: Meta tags, structured data, and optimized performance
- **Fast Performance**: Server-side rendering with Astro for optimal load times

### Wiki System
- **Markdown-Based**: Write wiki pages in Markdown with full HTML/CSS/JavaScript support
- **Table of Contents**: Automatic TOC generation from headings with smooth scrolling
- **Sidebar Navigation**: Organized wiki sidebar with categories and search
- **Code Styling**: Custom inline code and code block styling with syntax highlighting
- **Frontmatter Support**: YAML frontmatter for metadata (title, category, weight, tags)
- **Admin Interface**: Create, edit, and delete wiki pages through the admin panel

### Additional Features
- **Admin Panel**: Secure admin interface for managing wiki content
- **Staff Dashboard**: Role-based staff management system
- **Rules Page**: Dedicated rules page with comprehensive server rules
- **404 Page**: Minecraft-themed 404 error pages with random messages
- **Ko-fi Integration**: Donation buttons in footer and sidebar
- **Social Links**: Integration with Discord, YouTube, Reddit, TikTok

## 🚀 Quick Start

### Prerequisites
- Node.js 18.0.0 or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mangosmp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure the project**
   - Edit `src/config/server.ts` to set your server information
   - See [README_CONFIG.md](./README_CONFIG.md) for detailed configuration guide

4. **Start development server**
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:3000`

5. **Build for production**
   ```bash
   npm run build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
mangosmp/
├── public/                 # Static assets
│   ├── icons/             # Icon files
│   ├── images/            # Image assets
│   └── styles/            # Global CSS files
├── src/
│   ├── components/        # Astro components
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── Navigation.astro
│   │   ├── NewsFeed.astro
│   │   └── ...
│   ├── config/            # Configuration files
│   │   ├── server.ts      # Server configuration
│   │   └── news_feed.ts   # News feed configuration
│   ├── pages/             # Page routes
│   │   ├── index.astro    # Homepage
│   │   ├── wiki.astro     # Wiki listing page
│   │   ├── wiki/[slug].astro  # Individual wiki pages
│   │   └── api/           # API endpoints
│   ├── utils/             # Utility functions
│   │   ├── markdownRenderer.ts
│   │   ├── serverStatus.ts
│   │   └── wikiHelpers.ts
│   └── wiki_details/      # Wiki markdown files
│       ├── getting-started.md
│       ├── commands.md
│       └── ...
├── astro.config.mjs       # Astro configuration
├── package.json           # Dependencies
└── README.md             # This file
```

## 🛠️ Configuration

The project uses centralized configuration files for easy customization:

- **Server Config** (`src/config/server.ts`): Server information, social links, features
- **News Feed** (`src/config/news_feed.ts`): News feed messages and styling tags

See the detailed guides:
- [Config Guide](./README_CONFIG.md)
- [News Feed Guide](./README_NEWS_FEED.md)
- [Markdown/Wiki Guide](./README_MARKDOWN.md)

## 📝 Wiki System

The wiki system allows you to create documentation pages using Markdown. Each page supports:

- Markdown syntax with GitHub Flavored Markdown (GFM)
- Raw HTML, CSS, and JavaScript embedding
- Frontmatter metadata (title, category, weight, tags)
- Automatic table of contents generation
- Custom code styling

### Creating Wiki Pages

1. Create a new `.md` file in `src/wiki_details/`
2. Add frontmatter at the top:
   ```yaml
   ---
   title: Your Page Title
   weight: 50
   category: gameplay
   tags: feature, guide
   description: Brief description
   ---
   ```
3. Write your content in Markdown
4. Access the page at `/wiki/your-file-name`

For detailed instructions, see [README_MARKDOWN.md](./README_MARKDOWN.md).

## 🎨 Customization

### Styling
- Global styles: `public/styles/main.css`
- Layout styles: `public/styles/layout.css`
- Component styles: Inline styles in `.astro` files

### Components
All components are in `src/components/`. They're built with Astro and can be easily modified.

### Colors and Themes
CSS custom properties (variables) are used throughout:
- `--color-primary`: Primary brand color
- `--color-secondary`: Secondary brand color
- `--font-display`: Display font family

## 🌐 Deployment

The project is configured for deployment on Vercel:

1. **Connect your repository** to Vercel
2. **Set build command**: `npm run build`
3. **Set output directory**: `dist`
4. **Deploy!**

The `vercel.json` and `astro.config.mjs` are already configured for Vercel.

## 📚 Documentation

- [Config Guide](./README_CONFIG.md) - Detailed guide on configuration files
- [News Feed Guide](./README_NEWS_FEED.md) - How to manage the news feed
- [Markdown/Wiki Guide](./README_MARKDOWN.md) - Creating and managing wiki pages

## 🧪 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run Astro type checking
- `npm run format` - Format code with Prettier

### Code Structure

- **Astro Components**: Use `.astro` files for server-side rendered components
- **TypeScript**: Type safety throughout the project
- **CSS**: Modular CSS with custom properties
- **API Routes**: Server endpoints in `src/pages/api/`

## 🔒 Security

- Authentication system for admin panel
- Secure API endpoints
- Input validation and sanitization
- CSRF protection for forms

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - See LICENSE file for details

## 🆘 Support

For issues, questions, or contributions:
- Discord: [Join our Discord](https://discord.gg/mangosmp)
- Website: [mangosmp.org](https://mangosmp.org)

## 🙏 Acknowledgments

- Built with [Astro](https://astro.build/)
- Deployed on [Vercel](https://vercel.com)
- Icons and assets from various sources

---

**Made with ❤️ by the Mango SMP Team**

