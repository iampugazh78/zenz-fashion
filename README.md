# ZENZ

Considered tailoring for women who dress for how they move.

Scroll-driven animated brand site — a single continuous studio film revealed by proximity, with editorial collection, atelier, and lookbook sections.

- **Live site:** https://zenz-fashion.higgsfield.app
- **Stack:** TanStack Start (React 19 + Vite, SSR), Tailwind CSS v4, deployed as one Cloudflare Worker
- **Design:** Playfair Display + Outfit, palette `paper #F4F4F5 / ink #17171A / muted #6E6E76 / accent #C0254A`, single-shot scroll-scrub film hero

## Structure

```
app/
  src/routes/index.tsx    landing page (scroll-scrub journey + editorial sections)
  src/components/         UI + zenz-motion + scroll-scrub
  src/scroll-scrub-scenes.ts  film scene map
  public/assets/          film stills, lookbook, atelier imagery
public/                   shared public assets
```

## Local development

Run from `app/`:

```bash
bun install
bun run dev        # local dev server
bun run build      # type-check + SSR production build
```

## Deploy

The production site deploys automatically from the main branch of the source
pipeline (Cloudflare Workers build). GitHub Pages hosts a static preview
redirect to the live site.