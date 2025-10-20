# Icon Images Guide

This guide explains how to add your custom images to replace the emoji icons throughout the website.

## 📁 Required Directory Structure

Create the following directory structure in your `public` folder:

```
public/
├── icons/
│   ├── survival.png      # Feature: Survival Mode
│   ├── community.png     # Feature: Active Community  
│   ├── protection.png    # Feature: Grief Protection
│   ├── performance.png   # Feature: High Performance
│   ├── plugins.png       # Feature: Custom Plugins
│   ├── crossplay.png     # Feature: Cross-Platform
│   ├── discord.png       # Community: Discord
│   ├── youtube.png       # Community: YouTube
│   ├── reddit.png        # Community: Reddit
│   ├── join.png          # Button: Join Server
│   └── copy.png          # Button: Copy IP
├── logo.png              # Main logo (already exists)
├── logo_large.png        # Large logo (already exists)
└── banner.webp           # Banner image (already exists)
```

## 🎨 Icon Specifications

### Feature Icons (64x64px recommended)
- **survival.png**: Building/construction icon
- **community.png**: People/group icon
- **protection.png**: Shield/security icon
- **performance.png**: Lightning/speed icon
- **plugins.png**: Puzzle piece/gear icon
- **crossplay.png**: Mobile/device icon

### Community Icons (48x48px recommended)
- **discord.png**: Discord logo
- **youtube.png**: YouTube logo
- **reddit.png**: Reddit logo

### Button Icons (24x24px recommended)
- **join.png**: Game controller/play icon
- **copy.png**: Copy/clipboard icon

## 🔄 Fallback System

The website includes a fallback system:
- If an image doesn't exist, it will show the original emoji
- Images should be in PNG format for best compatibility
- Use transparent backgrounds for better integration

## 📝 How to Add Icons

1. **Create the icons directory**:
   ```bash
   mkdir public/icons
   ```

2. **Add your icon images** to the `public/icons/` folder with the exact filenames listed above

3. **Test the website** - if an image is missing, you'll see the emoji fallback

## 🎯 Current Status

✅ **Already implemented**:
- Logo image system (using `/logo.png`)
- Fallback system for all icons
- CSS styling for image icons

⏳ **Need to add**:
- Icon images in `public/icons/` directory
- Specific icon files for each feature/button

## 💡 Tips

- Use consistent styling across all icons
- Keep file sizes small for fast loading
- Use PNG format with transparent backgrounds
- Test on both light and dark themes
- Ensure icons are readable at small sizes

## 🔧 Customization

You can modify the icon filenames in:
- `src/config/server.ts` - Feature icons
- `src/pages/index.astro` - Button and community icons

Just update the `src` attributes to match your preferred filenames.
