/**
 * Scene data for the scroll-scrub journey — THE file filled in per build.
 *
 * Single-shot (the default): ONE entry in `scenes`, whose `clip` is the single
 * continuous film. Chapter copy still comes from `chapters` below, rendered as
 * semantic sections over that one clip.
 */
import type {
  ScrollScrubScene,
  ScrollScrubTheme,
} from "@/components/scroll-scrub/scroll-scrub";

/** Brand tokens for the journey layer — ZENZ fashion-editorial palette. */
export const scrollScrubTheme: ScrollScrubTheme = {
  accent: "#C0254A",
  background: "#F4F4F5",
  ink: "#17171A",
  muted: "#6E6E76",
};

export const scrollScrubScenes: ScrollScrubScene[] = [
  {
    align: "left",
    body: "Structural tailoring in wool and silk, cut to hold its shape and move with you.",
    clip: "/assets/world/scene-01.mp4",
    id: "the-film",
    kicker: "Autumn / Winter 2026",
    label: "The edit",
    mobileClip: "/assets/world/scene-01-mobile.mp4",
    mobilePoster: "/assets/world/scene-01-mobile-poster.png",
    poster: "/assets/world/scene-01-poster.png",
    tags: ["Wool + silk", "Cut in-house", "Made to order"],
    title: "The cut is the statement.",
  },
];