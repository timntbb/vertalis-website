"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Limit motion to editorial blocks and rows. Never animate entire page sections,
// sticky rails, forms, expanded answers, or the skyline and logo components.
const targets = [
  "[data-reveal]",
  ".practice-grid > details > summary",
  ".service-matters > a",
  ".practice-context > section",
  ".practice-reading > h2, .practice-reading > a",
  ".offering-grid > article > *, .offering-grid > aside > section",
  ".offering-question, #questions-title",
  ".topic-introduction__prose, .topic-navigation, .topic-section-heading",
  ".topic-editorial-block, .topic-resource, .topic-resources__heading",
  ".tim-editorial-bio :is(.editorial-title, .statement-copy, .story-content, .focus-head, .practice-row, .bio-stripe-copy, .credentials-grid, .final-copy)",
  ".tim-editorial-bio :is(.story-image, .stripe-image)",
  ".insights-featured, .insight-entry, .insights-glossary-callout",
  ".insight-reading h2, .insight-related h2, .insight-related .architectural-card, .insight-related-services",
  ".glossary-letter-group, .glossary-related-insight, [aria-labelledby=related-glossary-service-heading]",
].join(",");

export default function ScrollReveals() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/consultation" || !window.IntersectionObserver || !Element.prototype.animate) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const playing = new Map<Element, Animation>();
    const observer = new IntersectionObserver(entries => {
      const groups = new Map<Element | null, number>();
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const node = entry.target;
        observer.unobserve(node);
        if (motion.matches || node.matches(":focus-within, :target") || node.closest(":target")) continue;

        const panel = node.matches(".practice-grid summary");
        const group = panel ? node.closest(".practice-grid") : node.parentElement;
        const index = groups.get(group) ?? 0;
        groups.set(group, index + 1);
        const photo = node.matches(".story-image, .stripe-image");
        // Keep the clickable area stationary as each practice comes into view.
        const from = panel ? "0 0" : photo ? "-12px 0" : "0 10px";
        // Hold the first frame briefly at the viewport edge. Fade through the
        // middle of the scroll instead of front-loading most of the opacity.
        const leadIn = panel ? 0 : 80;
        const stagger = Math.min(index, panel ? 4 : 2) * 120;
        const animation = node.animate(
          [{ opacity: panel ? .35 : .03, translate: from }, { offset: 1 }],
          {
            id: "vertalis-reveal",
            duration: 1100,
            delay: leadIn + stagger,
            easing: "cubic-bezier(.36,.04,.32,1)",
            fill: "backwards",
          },
        );
        playing.set(node, animation);
        animation.onfinish = animation.oncancel = () => playing.delete(node);
      }
    });

    const frame = requestAnimationFrame(() => {
      const main = document.querySelector("main#main-content");
      if (!main) return;
      for (const node of main.querySelectorAll(targets)) {
        // The five directory choices also get a stagger on first load.
        // Skip first-screen copy, restored scroll positions and hidden results.
        const rect = node.getBoundingClientRect();
        if (!rect.height || rect.bottom <= 0) continue;
        if (rect.top < innerHeight && !(node.matches(".practice-grid summary") && scrollY === 0)) continue;
        observer.observe(node);
      }
    });

    function skipOnInteraction(event: Event) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      for (const [node, animation] of playing) {
        if (node.contains(target)) animation.cancel();
      }
    }
    function stop() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      playing.forEach(animation => animation.cancel());
    }
    motion.addEventListener("change", stop);
    document.addEventListener("focusin", skipOnInteraction);
    document.addEventListener("pointerdown", skipOnInteraction);
    return () => {
      stop();
      motion.removeEventListener("change", stop);
      document.removeEventListener("focusin", skipOnInteraction);
      document.removeEventListener("pointerdown", skipOnInteraction);
    };
  }, [pathname]);

  return null;
}
