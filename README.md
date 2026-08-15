# ZENZ

Considered tailoring for women who dress for how they move.

Scroll-driven animated brand site — a single continuous studio film revealed by proximity, with editorial collection, atelier, and lookbook sections.

- **Live site:** https://iampugazh78.github.io/zenz-fashion/
- **Stack:** TanStack Start (React 19 + Vite, SSR), Tailwind CSS v4, deployed to GitHub Pages as a static export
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

The app source in `app/` depends on private `@higgsfield/*` workspace
packages that exist only on the Higgsfield build platform, so it cannot be
installed standalone from this repo. The deployable artifact is the static
export in `docs/`; preview it locally with `npx serve docs`.

## Deploy

The site is statically exported and hosted on **GitHub Pages** at
https://iampugazh78.github.io/zenz-fashion/ — no external platform host.
The export lives in `docs/` and GitHub Pages serves it automatically from
the `main` branch.

**Vercel:** the same `docs/` export deploys to Vercel with no build step —
`vercel.json` at the repo root skips install/build and serves `docs/`,
rewriting the `/zenz-fashion/` asset prefix so the site also works at the
Vercel project's root URL. When importing the repo, leave the **Root
Directory** at the repo root (`.`) — do not point it at `app/`.