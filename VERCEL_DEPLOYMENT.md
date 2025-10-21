Vercel deployment guide for mangosmp

This repository is an Astro static site. The provided `vercel.json` config uses Vercel's `@vercel/static-build` builder and expects the static output to live in `dist/` (Astro's default).

Quick deploy (recommended)

1. Connect your GitHub repo to Vercel (or import it via the dashboard).
2. In Vercel project settings, set the Framework Preset to "Other" or "Astro".
3. Set the Build Command to:

   npm run build

4. Set the Output Directory to:

   dist

5. (Optional) Set Environment variables if your site depends on any (none are required for a static build by default).
6. Deploy — Vercel will run the build and deploy `dist/`.

Notes and API routes

- This config assumes a static output. There are API routes under `src/pages/api/*` in the source tree. Those are Node/Serverless endpoints and will NOT work when deploying as a plain static site.

- If you need the API routes (login, staff, wiki), either:
  - Use the Astro Vercel adapter (serverless) and change the build to produce a serverless deployment, or
  - Move server API handlers to Vercel Functions (in `/api`) and adapt the code to Vercel's serverless function format, or
  - Host the API separately (e.g., on another server or platform) and point the site to those endpoints.

Switching to serverless (Astro Vercel adapter)

1. Install the adapter in your development environment:

   npm install @astrojs/vercel

2. Update `astro.config.mjs` to use the adapter (example):

   import vercel from '@astrojs/vercel/serverless';
   export default {
     adapter: vercel(),
   };

3. Remove `vercel.json` static-build config or change it to the default Vercel behavior and deploy. This will enable API routes but changes the hosting model and may have different cold-start characteristics.

Making `npm start` run preview (optional)

If you'd like `npm start` to run a production preview locally (handy for testing), update `package.json`:

  "start": "astro preview"

Then run:

  npm run build
  npm start

Troubleshooting

- If your site looks correct locally but 404s on Vercel, ensure the `dist/` output is configured correctly and that `vercel.json` routes aren't forcing wrong behavior.
- For server-side features, prefer the adapter approach or separate API hosting.

That's it — deploy normally via the Vercel dashboard or Git integration. If you'd like, I can add an `astro.config.mjs` adapter snippet or update `package.json` to change `start` behavior.
