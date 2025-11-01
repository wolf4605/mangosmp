/**
 * Astro Configuration for Mango SMP Landing Page
 * 
 * This configuration file sets up Astro with optimizations for the Mango SMP
 * Minecraft server landing page, including build settings and integrations.
 * 
 * @file astro.config.mjs
 * @author Mango SMP Team
 * @version 1.0.0
 */

import { defineConfig } from "astro/config";
import vercel from '@astrojs/vercel';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  adapter: vercel({
    webAnalytics: {
      enabled: false,
    },
  }),
  // Use server output so API routes under src/pages/api work on Vercel Functions
  output: 'server',
  integrations: [react()],
  // Disable the Astro Dev Toolbar across this project
  devToolbar: {
    enabled: false,
  },
  // Site configuration for SEO and social sharing
  site: "https://mangosmp.org",
  
  // Build configuration for optimized production builds
  build: {
    // Output directory for built files
    assets: "assets",
    // Enable inline stylesheets for better performance
    inlineStylesheets: "auto",
  },
  
  // Development server configuration
  server: {
    // Port for development server
    port: 3000,
    // Host for development server (0.0.0.0 allows external access)
    host: true
  },
  
  // Using default static output with API routes support
  
  // Vite configuration for build optimizations
  vite: {
    // Build optimizations
    build: {
      // Enable CSS code splitting for better caching
      cssCodeSplit: true,
      // Optimize chunks for better loading performance
      rollupOptions: {
        output: {
          // Manual chunk splitting for better caching
          manualChunks: {
            // Separate vendor chunks for better caching
            vendor: ['astro']
          }
        }
      }
    },
    
    // CSS configuration
    css: {
      // Enable CSS preprocessing if needed
      preprocessorOptions: {
        // Add SCSS support if needed in the future
        // scss: {
        //   additionalData: `@import "./src/styles/variables.scss";`
        // }
      }
    }
  },
  
  // Image optimization settings
  image: {
    // Enable image optimization
    service: {
      entrypoint: "astro/assets/services/sharp"
    }
  },
  
  // Security headers for production
  security: {
    // Content Security Policy
    checkOrigin: true
  }
});