"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/cn";

/**
 * Orange accordion shared by the "Who Can Benefit" and FAQ sections.
 * One row is open at a time; the open row switches to the brand gradient.
 */
export function Accordion({ items, defaultOpenId = items[0]?.id ?? null }) {
  const [openId, setOpenId] = useState(defaultOpenId);

  return (
    <div>
      {items.map((item) => {
        const open = item.id === openId;

        return (
          <div
            key={item.id}
            className={cn(
              "overflow-hidden",
              open ? "rounded-2xl brand-gradient" : "border-b border-line-soft/60",
            )}
          >
            <button
              type="button"
              onClick={() => setOpenId(open ? null : item.id)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left sm:px-7"
            >
              <span
                className={cn(
                  "text-lg font-bold leading-snug sm:text-xl",
                  open ? "text-white" : "text-ink",
                )}
              >
                {item.title}
              </span>
              <span
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-md transition-colors",
                  open ? "bg-white/25 text-white" : "brand-gradient text-white",
                )}
              >
                {open ? (
                  <Minus className="size-4" aria-hidden="true" />
                ) : (
                  <Plus className="size-4" aria-hidden="true" />
                )}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {open ? (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-7 text-[15px] leading-7 text-white/90 sm:px-7">
                    {item.body}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
