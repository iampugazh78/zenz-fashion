"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * ZENZ scroll layer — Lenis smooth scroll bridged to GSAP ScrollTrigger,
 * plus scroll-driven motion for the sections below the film journey:
 * parallax drift, rising reveals, and a craft-band zoom.
 *
 * SSR-safe (effects only), fully disabled under prefers-reduced-motion,
 * transform-only (nothing waits at opacity 0, so every section stays
 * visible in a full-page screenshot).
 */
export function ZenzMotion() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ autoRaf: false, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Rising reveals — elements glide up into place as they enter.
      gsap.utils.toArray<HTMLElement>("[data-zenz='rise']").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 46 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              end: "top 55%",
              scrub: true,
            },
          }
        );
      });

      // Parallax drift — tiles travel at their own pace through the scroll.
      gsap.utils.toArray<HTMLElement>("[data-zenz='parallax']").forEach((el) => {
        const amount = parseFloat(el.dataset.zenzAmount ?? "0.05");
        gsap.fromTo(
          el,
          { yPercent: -amount * 60 },
          {
            yPercent: amount * 60,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      // Craft band zoom — the full-bleed still settles from a slow push-in.
      gsap.utils.toArray<HTMLElement>("[data-zenz='zoom']").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.1 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom 60%",
              scrub: true,
            },
          }
        );
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}