"use client";

import { MotionConfig } from "framer-motion";

/**
 * Makes every Framer Motion animation on the page honour the
 * `prefers-reduced-motion` setting for the user.
 */
export function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
