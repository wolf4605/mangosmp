# Mango SMP Landing Page

A modern, responsive landing page for the Mango SMP Minecraft server built with Astro.

## 🎮 Features

- **Modern Design**: Clean, professional design with Minecraft-inspired theming
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Interactive Elements**: Smooth animations, hover effects, and interactive components
- **Real Server Status**: Live server data fetched from MCAPI.us when users visit the page
- **Crossplay Support**: Java Edition server with Bedrock Edition crossplay via GeyserMC
- **Global Configuration**: Easy-to-edit configuration system for all server settings
- **Server Information**: Live player count, latency, and connection details
- **Community Integration**: Links to Discord, YouTube, and other social platforms
- **SEO Optimized**: Proper meta tags, Open Graph, and Twitter Card support
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support
- **Performance**: Optimized for fast loading with modern web standards
- **Real-time Data**: Actual server information from MCAPI.us service

## 🚀 Quick Start

### Prerequisites

- Node.js 18.0.0 or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mango-smp-landing
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
## 🚢 Deployment

This project is configured to run as a Node server using the Astro Node adapter. You can deploy it anywhere that can run Node or Docker.

### Option A: Docker (recommended)

1. Build and run locally
   ```bash
   docker build -t mangosmp .
   docker run -e PORT=8080 -e AUTH_SECRET="your-strong-secret" -p 8080:8080 mangosmp
   ```

2. Or with Compose (persists wiki pages you create via Admin)
   ```bash
   docker compose up --build
   ```

The app listens on PORT (default 8080). Set `AUTH_SECRET` for secure admin sessions.

### Option B: Node runtime (Render/Railway/Fly/Heroku)

1. Install and build
   ```bash
   npm ci
   npm run build
   ```
2. Start
   ```bash
   PORT=8080 AUTH_SECRET="your-strong-secret" npm start
   ```

### CI/CD

- GitHub Actions workflow at `.github/workflows/ci.yml` builds the app and pushes a Docker image to GHCR: `ghcr.io/<owner>/mangosmp:latest` on pushes to main.
- Configure your deployment platform to pull this image and run `node dist/server/entry.mjs` with `PORT` and `AUTH_SECRET` set.

### Persistence note

The Admin panel’s Wiki editor writes `.astro` files under `src/pages/wiki`. In Docker, mount a volume to persist edits:

```
volumes:
  - ./src/pages/wiki:/app/src/pages/wiki
```

If deploying to a platform without a writable filesystem, you’ll need an external storage mechanism or disable on-server editing.

   Navigate to `http://localhost:3000` to view the landing page.

## 📁 Project Structure

```
mango-smp-landing/
├── public/                 # Static assets
│   ├── favicon.ico        # Site favicon
│   ├── apple-touch-icon.png # iOS app icon
│   └── robots.txt         # SEO robots file
├── src/
│   ├── components/        # Reusable Astro components
│   ├── layouts/          # Page layouts
│   ├── pages/            # Route pages
│   │   └── index.astro   # Main landing page
│   └── styles/           # CSS stylesheets
│       └── main.css      # Main stylesheet
├── astro.config.mjs      # Astro configuration
├── package.json          # Project dependencies
├── tsconfig.json         # TypeScript configuration
└── README.md            # This file
```

## 🎨 Customization

### Global Configuration

**All server settings are now centralized in `src/config/server.ts`** for easy editing:

```typescript
export const serverConfig = {
  name: "Mango SMP",
  version: "1.21.8",
  maxPlayers: 50,
  serverIP: "mangosmp.org",
  discord: "https://discord.gg/mangosmp",
  // ... all other settings
};
```

**See `CONFIGURATION.md` for detailed customization guide.**

### Styling

The main stylesheet is located at `src/styles/main.css`. Key customization areas:

- **Color Scheme**: Update CSS custom properties in `:root`
- **Typography**: Modify font families and sizes
- **Layout**: Adjust spacing, grid layouts, and responsive breakpoints
- **Animations**: Customize transitions and keyframe animations

### Content

- **Features**: Update the features array in `src/config/server.ts`
- **Rules**: Modify the server rules list in `src/config/server.ts`
- **Community Links**: Update social media and community platform links in `src/config/server.ts`
- **Server Status**: Configure live status fetching in `src/config/server.ts`

## 🛠️ Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run Astro's built-in linter
- `npm run format` - Format code with Prettier

## 🎯 Key Sections

### Hero Section
- Server name and tagline
- **Real server status from MCAPI.us**
- **Live player count and server version**
- **Crossplay support for Java and Bedrock players**
- Call-to-action buttons
- Server IP with copy functionality

### Features Section
- Six key server features with icons
- Hover animations and effects
- Responsive grid layout

### Server Information
- **Real technical server details from MCAPI.us**
- **Live player count, max players, and latency**
- Quick connection instructions
- IP address display with copy button

### Rules Section
- Server rules and guidelines
- Important notices and policies
- Clean, readable layout

### Community Section
- Links to Discord, YouTube, Reddit
- Platform-specific styling
- Hover effects and animations

### Join Section
- Step-by-step connection guide
- Prominent call-to-action buttons
- Clear instructions for new players

## 📱 Responsive Design

The landing page is fully responsive with breakpoints at:

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- High contrast mode support
- Reduced motion preferences

## 🚀 Performance Optimizations

- CSS and JavaScript minification
- Image optimization
- Lazy loading for non-critical content
- Efficient animations with CSS transforms
- Optimized font loading with preconnect

## 🔧 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support and questions:

- **Discord**: [Join our Discord server](https://discord.gg/mangosmp)
- **Email**: support@mangosmp.com
- **Issues**: Create an issue on GitHub

## 🙏 Acknowledgments

- Built with [Astro](https://astro.build/)
- Icons from [Emoji](https://emojipedia.org/)
- Fonts from [Google Fonts](https://fonts.google.com/)
- Inspired by modern Minecraft server designs

---

**Made with ❤️ for the Mango SMP community**
