"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/**
 * Lenis smooth scrolling for the whole site. Skipped entirely when the visitor
 * prefers reduced motion. In-page `#anchor` links are smoothed too, offset to
 * clear the floating navbar.
 */
export function SmoothScroll() {
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      anchors: { offset: -96 },
      // Never hijack scrolling inside the quote dialog.
      prevent: (node) => node.closest("dialog") !== null,
    });

    return () => lenis.destroy();
  }, []);

  return null;
}
