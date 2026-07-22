# Caleb & Shaun — Wedding Invitation

A luxury, interactive wedding invitation website for **Caleb Alicabo** and **Shaun Trisha Joy Balansag**, built as a fully static site.

Opens like a real printed invitation: an animated kraft-paper envelope with a wax seal, which breaks open on click to reveal the invitation, countdown, timeline, venue map, dress code, our story, photo gallery, RSVP, gift note, and a closing thank-you.

## Tech Stack

- Next.js 15 (App Router, static export)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React icons
- Self-hosted fonts via `@fontsource` (Great Vibes, Cormorant Garamond, Poppins) — no runtime calls to Google Fonts
- Netlify Forms for RSVP (no backend, no database)

No server, no API routes, no database, no auth — 100% static HTML/CSS/JS.

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing Your Wedding Details

Everything editable lives in **one file**: `src/data/wedding.ts`.

Update names, dates, venues, timeline, dress code, "our story", gallery image paths, gift/GCash info, social links, and the hashtag there. Nothing else needs to change.

### Images

Drop your photos into:

- `public/images/gallery/photo-1.jpg` … `photo-6.jpg` (or update the paths/count in `src/data/wedding.ts`)
- `public/images/icons/gcash-qr.png` (optional, used if you wire it into `GiftNote.tsx`)

The gallery and thank-you photo gracefully show a placeholder icon if an image is missing, so the site never breaks — but add real photos before launch.

### Music

Add a royalty-free song at `public/music/song.mp3`. Music never autoplays on load — it only starts after the guest opens the envelope, and only if their browser allows it (some mobile browsers still require a tap). Play/pause and mute controls float in the bottom-right corner.

## Build for Production

```bash
npm run build
```

This generates a static `/out` folder — that's your entire deployable site.

## Deploying to Netlify (Free Tier)

**Option A — Drag and drop**
1. Run `npm run build`
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `out` folder in

**Option B — Git-connected (recommended, supports RSVP form submissions in your Netlify dashboard)**
1. Push this project to a GitHub/GitLab/Bitbucket repo
2. In Netlify: **Add new site → Import an existing project**
3. Build command: `npm run build`
4. Publish directory: `out`
5. Deploy

`netlify.toml` is already configured with the build command, publish directory, and caching headers, so Netlify will pick these up automatically.

### RSVP Form (Netlify Forms)

The visible RSVP form only renders after a guest opens the envelope (it's client-rendered for the reveal animation), so a **hidden static duplicate form** is included in `src/app/layout.tsx` purely so Netlify's build-time HTML parser can detect and register the `rsvp` form. Don't remove it — without it, form submissions will fail with a 404.

Once deployed, RSVP submissions will appear in **Netlify → Site → Forms**. You can turn on email notifications there.

## Project Structure

```
src/
  app/            # Root layout, global styles, single page route
  components/     # All UI sections (Envelope, RSVP, Gallery, Timeline, etc.)
  hooks/          # useCountdown, useBackgroundMusic
  lib/            # Small utilities (maps URLs, calendar URL, class merging)
  data/           # wedding.ts — all editable content lives here
  types/          # TypeScript types for the wedding data shape
public/
  images/         # gallery, icons, monogram, flowers
  music/          # background song
```

## Notes

- **Static export**: `next.config.ts` sets `output: "export"` and `images.unoptimized: true`, required for Netlify's free static hosting (no Next.js image optimization server).
- **Accessibility**: semantic sections, labelled form fields, keyboard-navigable gallery lightbox (Esc/←/→), alt text on all images, focus rings on interactive elements.
- **Responsive**: designed mobile-first and tested down to 320px width up through desktop.
- **Fonts are self-hosted** (via `@fontsource`) rather than loaded from Google Fonts at runtime, so the site has one less external dependency and loads faster.
