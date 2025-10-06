# I Don't Talk To Pollsters — Vercel Package

A single-page site built with Vite + React + Tailwind.

## Quickstart (local)
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
# output in dist/
```

## Deploy to Vercel
1. Create a new project at https://vercel.com/new and import this repo (or drag-drop this folder in the Vercel dashboard).
2. Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Connect your domain `idonttalktopollsters.com` in **Settings → Domains** and follow DNS prompts.

## Notes
- The Join form currently shows a success state only. Connect it to your ESP (Beehiiv, ConvertKit, Mailchimp) by replacing the form with your provider's HTML form endpoint.
- TailwindCSS is pre-configured via PostCSS.
