"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/lib/content";
import { facebookServiceVisual, platformServiceVisual } from "@/lib/images";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/cn";

const CHIP_ROWS = [services.platforms.slice(0, 6), services.platforms.slice(6)];

function PlatformChip({ platform, active, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(platform.id)}
      aria-pressed={active}
      className={cn(
        "flex h-13 flex-1 basis-[9rem] items-center justify-center gap-2.5 rounded-button border px-4 text-[15px] font-semibold transition-all duration-200",
        active
          ? "brand-gradient border-orange/60 text-white shadow-glow"
          : "border-line-soft bg-surface/70 text-ink hover:border-line-strong hover:bg-surface",
      )}
    >
      <BrandIcon platform={platform.id} />
      <span className="truncate">{platform.name}</span>
    </button>
  );
}

export function Services() {
  const [activeId, setActiveId] = useState(services.platforms[0].id);
  const active =
    services.platforms.find((platform) => platform.id === activeId) ?? services.platforms[0];
  const visual = active.id === "facebook" ? facebookServiceVisual : platformServiceVisual;

  return (
    <section id="services" className="relative overflow-hidden py-20 md:py-section">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[36rem] bg-[radial-gradient(55%_100%_at_50%_0%,rgb(255_116_35/0.1),transparent_72%)]"
      />

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{services.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-[2.25rem]">
            {services.title[0]}
            <span className="brand-text">{services.title[1]}</span>
            {services.title[2]}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-muted">
            {services.body}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 space-y-3">
          {CHIP_ROWS.map((row, index) => (
            <div key={index} className="flex flex-wrap justify-center gap-3">
              {row.map((platform) => (
                <PlatformChip
                  key={platform.id}
                  platform={platform}
                  active={platform.id === active.id}
                  onSelect={setActiveId}
                />
              ))}
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.15} className="mt-14">
          <div className="surface-card overflow-hidden rounded-card p-6 sm:p-8 lg:p-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12"
              >
                <div className="relative overflow-hidden rounded-2xl border border-line-soft">
                  <img
                    src={visual}
                    alt={`${active.name} SMM panel service preview`}
                    width={1024}
                    height={768}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-2xl font-bold leading-snug sm:text-[1.75rem]">
                    <span className="brand-text">{active.title}</span>
                  </h3>
                  <p className="mt-5 text-[15px] leading-7 text-muted">{active.body}</p>
                  <Button className="mt-8" href={`#${active.id}`} arrow>
                    Our {active.name} Service
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        <div className="mt-14 flex justify-center">
          <Reveal>
            <Button href={services.cta.href} arrow size="xl">
              {services.cta.label}
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
