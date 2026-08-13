# ZENZ — design brief

## Design read
A premium women's ready-to-wear brand site for a style-conscious customer,
edited with the quiet confidence of the top fashion houses (Zara, COS,
Net-A-Porter, SSENSE): near-monochrome editorial minimalism, high-contrast
serif display type, generous negative space, hairline details, and products
shown worn and in motion rather than on a mannequin.

## Concept spine
"The house dressing table mirrored in light" — the site reads as a slow,
single photographic session: one model, one garment world, one continuous
camera move, and everything the brand believes (fit, hand, detail, restraint)
revealed by coming closer. The scroll is the camera. Nothing shouts; proximity
is the drama.

## Delivery tier
`cinema` — Lenis smooth scroll bridged to GSAP, animated-website scroll-scrub
journey as the Tier-1 hero mechanic, scroll-chapter reveals, editorial
typography.

## Locked palette
- `paper` `#F4F4F5` — cold off-white, the gallery wall. (Cool neutral, not the
  banned warm-cream premium family.)
- `ink` `#17171A` — near-black, text and hairlines.
- `muted` `#6E6E76` — secondary text.
- `accent` `#C0254A` — a single poppy/berry red, used sparingly per
  fashion-editorial convention (one small mark, one underline, one CTA). One
  accent, locked page-wide.

Defense: monochrome + one saturated pop, taken straight from the researched
top-brands DNA (neutral gallery canvas; the garment and the one red mark carry
the color). Not the beige+brass, near-black+orange, or AI-purple families.

## Locked type
- Display / wordmark: **Playfair Display** — high-contrast fashion serif.
  Justification: this is a genuinely editorial/luxury fashion brand; the
  high-contrast serif wordmark and chapter headlines mirror Zara's serif logo
  and Net-A-Porter / SSENSE editorial display type. Bold display weights,
  tight tracking on headlines.
- Body / UI: **Outfit** — clean geometric grotesque, wide-tracked uppercase for
  tiny labels and nav (the Sans companion the fashion houses use for their UI).
- Pairing: Playfair Display + Outfit. Self-hosted via `@fontsource`.

## Animation mode: animated-website
Intake: user chose **Animated (recommended)**.

Journey shape: **single-shot** — ONE continuous ~15s film, scrubbed end to end,
no seams.

Journey: the one film is a single studio session with the model revealed ever
more closely: (1) full-body establishing pose on seamless grey; (2) push-in,
torso turn; (3) fabric catch-light, head toward camera; (4) collar/lapel
detail, quiet expression; (5) satin fold + earring macro. These five beats are
mapped onto the content chapters below (Silhouette, Motion, Craft, Detail),
each a full-bleed frame from the film's stills.

World grammar (byte-identical look across film + stills): seamless pale warm-grey
studio, one model, sculptural monochrome tailoring, soft diffused key light from
upper-left, locked exposure, editorial high-fashion lens, monochrome palette.

Camera architecture: single continuous slow push-in with a faint orbit, no cuts,
no camera shake, slow steady motion, no on-screen text.

Mobile framing: subjects kept center-safe for the cover-cropped 9:16 encode;
chapter copy reads over the film's darker/busier-free zones; lighter mobile
encode at ≤16 MiB.

Enacts the spine by: scroll = camera proximity, which is the whole message.

## Section plan (after the journey)
1. **Hero / journey** — ScrollScrub film (layout family: fixed-media scrub).
2. **Collection** — asymmetric editorial grid of generated lookbook stills
   (family: asymmetric collage).
3. **Craft / materials** — full-width editorial band, big serif pull-quote over
   a detail still (family: full-bleed quote).
4. **Values** — split text + still, one line each (family: split).
5. **Lookbook / campaign** — horizontal scroll-snap of stills (family: h-scroll
   band).
6. **Stay in touch** — centered newsletter (family: centered form).
7. **Footer** — hairlines + columns.

Byline budget: < ceil(7/3)=3 eyebrows; I'll use at most 1 (a tiny shop toggle in
nav is an eyebrow-equivalent; hero gets none).

## Asset plan
- 16:9 storyboard (Phase 1, one image).
- The single-shot film (~15s, 16:9, silent) + mobile + poster frames, from
  Seedance 2.0 driven by the storyboard reference.
- 4-5 editorial stills (collection, craft, lookbook) matching world grammar.
- Launch cover + OG + favicon via `generate_app_branding` (photo route, fashion
  editorial, no text), submitted once alongside the film.
- Favicon = the brand mark.

## CTA inventory
- Nav + hero path: `Shop the collection` (one intent, reused as the single
  primary everywhere).
- `Explore the campaign` (secondary, distinct interaction).
- Newsletter: `Join the list` and `Subscribe` (single form submit intent).
No two CTAs share an intent, no two share a button style.

## Copy register
Terse, factual, fashion-editorial. No filler verbs. Zero em/en-dashes.
Prices/specs are catalog data (kept plausible + internally consistent), no
invented social-proof stats, no section numbering, no scroll cues, no locale
strips.