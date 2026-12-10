"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { benefit } from "@/lib/content";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/cn";

const CONTOURS = [
  "M-120 540 C 240 380 440 720 780 560 S 1240 340 1560 520",
  "M-120 630 C 240 470 440 810 780 650 S 1240 430 1560 610",
  "M-120 450 C 240 290 440 630 780 470 S 1240 250 1560 430",
  "M-120 720 C 240 560 440 900 780 740 S 1240 520 1560 700",
  "M-120 360 C 240 200 440 540 780 380 S 1240 160 1560 340",
  "M-120 810 C 240 650 440 990 780 830 S 1240 610 1560 790",
];

function ContourLines() {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <g fill="none" stroke="rgb(255 116 35 / 0.16)" strokeWidth="1.2">
        {CONTOURS.map((d, index) => (
          <path key={index} d={d} />
        ))}
      </g>
    </svg>
  );
}

export function Benefit() {
  const [openId, setOpenId] = useState(benefit.items[0].id);

  return (
    <section id="who-can-benefit" className="relative overflow-hidden py-20 md:py-section">
      <ContourLines />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-[radial-gradient(50%_60%_at_20%_50%,rgb(255_116_35/0.1),transparent_70%)]"
      />

      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="lg:pt-6">
            <Reveal>
              <Eyebrow align="start">{benefit.eyebrow}</Eyebrow>
            </Reveal>

            <Reveal
              as="h2"
              delay={0.05}
              className="mt-6 text-[2rem] font-extrabold leading-tight tracking-tight text-ink sm:text-[2.5rem]"
            >
              <span className="brand-text">{benefit.title[1]}</span>
              {benefit.title[2]}
            </Reveal>

            <Reveal as="p" delay={0.1} className="mt-6 max-w-md text-[15px] leading-7 text-muted">
              {benefit.body}
            </Reveal>

            <Reveal delay={0.15} className="mt-9">
              <Button href={benefit.cta.href} arrow>
                {benefit.cta.label}
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div>
              {benefit.items.map((item) => {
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
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
