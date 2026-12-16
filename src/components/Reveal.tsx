"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type Tag = "div" | "li" | "p" | "figure" | "article";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before the animation starts (use for staggering siblings). */
  delay?: number;
  /** Starting vertical offset in px. */
  y?: number;
  as?: Tag;
  /** Animate on page load instead of when scrolled into view (for above-the-fold content). */
  immediate?: boolean;
}

/**
 * Fades and slides content up once, when it scrolls into view.
 *
 * Reduced motion is handled globally by `<MotionProvider>` (transforms snap to their
 * end state), so the markup is identical on server and client.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  as = "div",
  immediate = false,
}: RevealProps) {
  const Component = motion[as];
  const target = { opacity: 1, y: 0 };

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: { once: true, margin: "0px 0px -80px 0px" } })}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
