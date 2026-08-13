import { createFileRoute } from "@tanstack/react-router";

import { NewsletterForm } from "@/components/newsletter-form";
import { ZenzMotion } from "@/components/zenz-motion";
import { ScrollScrub } from "@/components/scroll-scrub/scroll-scrub";
import { scrollScrubScenes, scrollScrubTheme } from "@/scroll-scrub-scenes";

export const Route = createFileRoute("/")({
  component: Index,
});

/* ------------------------------------------------------------------ *
 * Data — a quiet, catalogue-factual voice. No invented social proof.  *
 * ------------------------------------------------------------------ */
const COOKIE = "The Sharp Shoulder";
const COOKIE_NOTE = "Oversized wool blazer, sharp set-in shoulder";
const COOKIE_PRICE = "$540";
const SLIP = "The Quiet Slip";
const SLIP_NOTE = "Bias-cut silk slip dress, bound edges";
const SLIP_PRICE = "$380";

const VALUES = [
  {
    term: "Natural fibres",
    line: "Wool, silk and linen, traced to the mill yard from which they are cut.",
  },
  {
    term: "Cut in-house",
    line: "Patterns are drafted, graded and finished in a single atelier.",
  },
  {
    term: "Made to order",
    line: "Cut from the roll when you order. Nothing is run ahead of demand.",
  },
] as const;

const LOOKBOOK = [
  { src: "/assets/lookbook-05.png", name: "Study 05, profile" },
  { src: "/assets/detail-02.png", name: "Study 02, the lapel" },
  { src: "/assets/collection-03.png", name: "Study 03, the slip" },
  { src: "/assets/collection-01.png", name: "Study 01, the shoulder" },
] as const;

const FOOTER_COLS = [
  { head: "House", links: ["The edit", "The atelier", "Stores"] },
  { head: "Collections", links: ["Sharp Shoulder", "Quiet Slip", "Wide Leg"] },
  { head: "Contact", links: ["studio@zenz.estate", "Press"] },
] as const;

function siteWordmark() {
  return (
    <a href="#top" className="font-serif text-2xl leading-none tracking-tight text-ink">
      ZENZ
      <span className="text-zenz">.</span>
    </a>
  );
}

/* ------------------------------------------------------------------ *
 * Header — one line, height capped, one CTA intent (Shop the collection). *
 * ------------------------------------------------------------------ */
function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-6 px-5 md:h-[72px] md:px-8"
      >
        {siteWordmark()}
        <div className="flex items-center gap-6 md:gap-8">
          <div className="hidden items-center gap-6 zi-microlabel uppercase tracking-[0.18em] text-mute md:flex lg:gap-8">
            <a className="transition-colors hover:text-ink" href="#collection">
              Collections
            </a>
            <a className="transition-colors hover:text-ink" href="#craft">
              Craft
            </a>
            <a className="transition-colors hover:text-ink" href="#lookbook">
              Lookbook
            </a>
          </div>
          <a
            className="border border-ink px-5 py-2 zi-microlabel uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-paper active:-translate-y-px"
            href="#list"
          >
            Shop the collection
          </a>
        </div>
      </nav>
    </header>
  );
}

/* ------------------------------------------------------------------ *
 * The journey — the scroll-scrub film is the hero mechanic.          *
 * ------------------------------------------------------------------ */
function Journey() {
  return (
    <ScrollScrub
      onActiveSectionChange={() => undefined}
      scenes={scrollScrubScenes}
      theme={scrollScrubTheme}
    />
  );
}

/* ------------------------------------------------------------------ *
 * Collection — asymmetric editorial grid (no three-equal cards).      *
 * ------------------------------------------------------------------ */
function Collection() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-24 pt-20 md:px-8 md:pt-28" id="collection">
      <div className="max-w-2xl" data-zenz="rise">
        <h2 className="font-serif text-4xl leading-[1.02] tracking-tight text-ink md:text-6xl">
          The first cut, and the second.
        </h2>
        <p className="mt-5 max-w-md text-mute">
          A tight edit of tailored shapes. Two silhouettes, cut again and again until
          the line is right.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
        <figure className="group sm:col-span-2 lg:col-span-7" data-zenz="parallax" data-zenz-amount="0.05">
          <div className="overflow-hidden bg-ink/5">
            <img
              alt={`${COOKIE}: ${COOKIE_NOTE}`}
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              decoding="async"
              loading="lazy"
              src="/assets/collection-01.png"
            />
          </div>
          <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-ink/10 pt-3">
            <span className="text-sm text-ink">{COOKIE}</span>
            <span className="text-sm text-mute">{COOKIE_PRICE}</span>
          </figcaption>
        </figure>

        <figure className="group sm:col-span-1 lg:col-span-5 lg:pt-20" data-zenz="parallax" data-zenz-amount="0.08">
          <div className="overflow-hidden bg-ink/5">
            <img
              alt="The Satin Lapel: hand-finished collar detail"
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              decoding="async"
              loading="lazy"
              src="/assets/detail-02.png"
            />
          </div>
          <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-ink/10 pt-3">
            <span className="text-sm text-ink">The Satin Lapel</span>
            <span className="text-sm text-mute">Detail</span>
          </figcaption>
        </figure>

        <figure className="group sm:col-span-2 lg:col-span-6 lg:col-start-3 lg:mb-10" data-zenz="parallax" data-zenz-amount="0.06">
          <div className="overflow-hidden bg-ink/5">
            <img
              alt={`${SLIP}: ${SLIP_NOTE}`}
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              decoding="async"
              loading="lazy"
              src="/assets/collection-03.png"
            />
          </div>
          <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-ink/10 pt-3">
            <span className="text-sm text-ink">{SLIP}</span>
            <span className="text-sm text-mute">{SLIP_PRICE}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Craft — full-bleed band, the serif statement set over the still.    *
 * ------------------------------------------------------------------ */
function Craft() {
  return (
    <section className="relative overflow-hidden bg-ink/5" id="craft">
      <img
        alt="A model in profile on the seamless grey studio, negative space left"
        className="min-h-[70vh] w-full object-cover md:min-h-[85vh]"
        data-zenz="zoom"
        decoding="async"
        loading="lazy"
        src="/assets/craft-04.png"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-ink/40 via-ink/15 to-transparent"
      />
      <div className="absolute inset-0 flex items-center">
        <div className="w-full max-w-2xl px-5 md:px-14" data-zenz="rise">
          <h2 className="font-serif text-3xl leading-[1.05] tracking-tight text-paper md:text-5xl">
            Cut, lined and finished in one atelier.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-paper/90 md:text-base">
            Every piece passes through a single pair of hands on its way from the
            cutting table to the rail. That is how the shape stays true.
          </p>
          <a
            className="mt-8 inline-block border border-paper px-5 py-2 zi-microlabel uppercase tracking-[0.18em] text-paper transition-colors hover:bg-paper hover:text-ink active:-translate-y-px"
            href="#collection"
          >
            Shop the collection
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Atelier — the craft process strip: cloth, cut, stitch.              *
 * ------------------------------------------------------------------ */
function Atelier() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-8 md:py-28" id="atelier">
      <div className="max-w-2xl" data-zenz="rise">
        <h2 className="font-serif text-4xl leading-[1.02] tracking-tight text-ink md:text-6xl">
          From the roll to the rail.
        </h2>
        <p className="mt-5 max-w-md text-mute">
          Three pairs of hands, three quiet steps. The cloth, the cut, the stitch.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-3">
        {[
          {
            line: "Wool and silk, checked by hand before it is cut.",
            name: "The cloth",
            src: "/assets/atelier-fabric.png",
          },
          {
            line: "One pattern, drafted, graded and cut to order.",
            name: "The cut",
            src: "/assets/atelier-cut.png",
          },
          {
            line: "Bound seams, finished by hand in the atelier.",
            name: "The stitch",
            src: "/assets/atelier-stitch.png",
          },
        ].map((step) => (
          <figure key={step.name} className="group" data-zenz="rise">
            <div className="overflow-hidden bg-ink/5">
              <img
                alt={`${step.name}: ${step.line}`}
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                decoding="async"
                loading="lazy"
                src={step.src}
              />
            </div>
            <figcaption className="mt-3 border-t border-ink/10 pt-3">
              <span className="text-sm text-ink">{step.name}</span>
              <p className="mt-1 text-sm text-mute">{step.line}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Values — text rows on hairlines, not cards.                         *
 * ------------------------------------------------------------------ */
function Values() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-8 md:py-32" id="values">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5" data-zenz="rise">
          <h2 className="font-serif text-3xl leading-[1.05] tracking-tight text-ink md:text-4xl">
            Slow where it counts.
          </h2>
        </div>
        <dl className="lg:col-span-7">
          {VALUES.map((item) => (
            <div key={item.term} className="border-t border-ink/10 py-6 md:py-7" data-zenz="rise">
              <dt className="font-serif text-xl text-ink md:text-2xl">{item.term}</dt>
              <dd className="mt-2 max-w-md text-mute">{item.line}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Lookbook — a horizontal scroll-snap band of the campaign studies.   *
 * ------------------------------------------------------------------ */
function Lookbook() {
  return (
    <section className="border-t border-ink/10 py-20 md:py-24" id="lookbook">
      <div className="mx-auto flex max-w-[1400px] items-end justify-between gap-6 px-5 md:px-8" data-zenz="rise">
        <h2 className="font-serif text-3xl leading-[1.02] tracking-tight text-ink md:text-5xl">
          Study one series.
        </h2>
        <a
          className="hidden shrink-0 zi-microlabel uppercase tracking-[0.18em] text-ink underline decoration-zenz decoration-2 underline-offset-4 transition-opacity hover:opacity-70 md:inline-block"
          href="#list"
        >
          Explore the campaign
        </a>
      </div>

      <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 md:px-8">
        {LOOKBOOK.map((shot) => (
          <figure key={shot.name} className="group w-[72vw] shrink-0 snap-start sm:w-[44vw] lg:w-[30vw]" data-zenz="parallax" data-zenz-amount="0.04">
            <div className="overflow-hidden bg-ink/5">
              <img
                alt={shot.name}
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                decoding="async"
                loading="lazy"
                src={shot.src}
              />
            </div>
            <figcaption className="mt-3 text-sm text-mute">{shot.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Newsletter — the second, distinct CTA intent (join the list).       *
 * ------------------------------------------------------------------ */
function Newsletter() {
  return (
    <section className="border-t border-ink/10 px-5 py-24 text-center md:py-32" data-zenz="rise" id="list">
      <h2 className="font-serif text-3xl leading-[1.05] tracking-tight text-ink md:text-5xl">
        The edit, by email.
      </h2>
      <p className="mx-auto mt-4 max-w-md text-mute">
        One note each release. Sizes, new cuts, and the occasional studio film.
      </p>
      <div className="mt-10" data-zenz="rise">
        <NewsletterForm />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Footer.                                                             *
 * ------------------------------------------------------------------ */
function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 bg-paper">
      <div className="mx-auto max-w-[1400px] px-5 py-12 md:px-8 md:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            {siteWordmark()}
            <p className="mt-4 max-w-xs text-sm text-mute">
              Considered tailoring for women who dress for how they move.
            </p>
          </div>
          {FOOTER_COLS.map((col) => (
            <div key={col.head} className="md:col-span-2">
              <h3 className="zi-microlabel uppercase tracking-[0.18em] text-mute">{col.head}</h3>
              <ul className="mt-4 space-y-2 text-sm text-ink">
                {col.links.map((link) => (
                  <li key={link}>
                    <a className="transition-opacity hover:opacity-70" href="#top">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-ink/10 pt-6 text-xs text-mute sm:flex-row">
          <p>© 2026 ZENZ. All rights reserved.</p>
          <p>Studio collection · Made to order</p>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="bg-paper font-sans text-ink">
      <SiteHeader />
      <Journey />
      <ZenzMotion />
      <Collection />
      <Craft />
      <Atelier />
      <Values />
      <Lookbook />
      <Newsletter />
      <SiteFooter />
    </main>
  );
}