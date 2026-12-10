"use client";

import { motion } from "framer-motion";
import { EASE_OUT, viewportOnce } from "@/lib/motion";

/**
 * Scroll reveal wrapper. Every section uses it so entrance motion is identical
 * across the page and only ever plays once.
 */
export function Reveal({
  children,
  as = "div",
  delay = 0,
  y = 24,
  className,
  ...props
}) {
  const Component = motion[as] ?? motion.div;

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.6, delay, ease: EASE_OUT }}
      {...props}
    >
      {children}
    </Component>
  );
}
