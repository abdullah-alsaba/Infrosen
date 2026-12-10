"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, ScrollText, Timer } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { features } from "@/lib/content";

function FeatureIcon({ kind }) {
  if (kind === "api") {
    return (
      <span className="grid size-10 place-items-center rounded-full bg-[#3b82f6] text-[0.65rem] font-extrabold tracking-wide text-white">
        API
      </span>
    );
  }

  if (kind === "mass") {
    return <ScrollText className="size-8 text-ink" strokeWidth={1.6} aria-hidden="true" />;
  }

  return <Timer className="size-8 text-orange" strokeWidth={1.8} aria-hidden="true" />;
}

export function Features() {
  const trackRef = useRef(null);

  function scrollByCard(direction) {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector("[data-feature-card]");
    const step = card ? card.getBoundingClientRect().width + 24 : track.clientWidth * 0.8;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  return (
    <section id="features" className="relative overflow-hidden py-20 md:py-section">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(55%_100%_at_50%_0%,rgb(255_116_35/0.1),transparent_72%)]"
      />

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{features.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-[2.25rem]">
            {features.title[0]}
            <span className="brand-text">{features.title[1]}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-muted">
            {features.body}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <div
            ref={trackRef}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {features.items.map((item) => (
              <article
                key={item.id}
                data-feature-card
                className="surface-card flex shrink-0 basis-full snap-start flex-col rounded-card p-8 sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]"
              >
                <span className="grid size-16 place-items-center rounded-2xl border border-line-soft bg-surface-2/50">
                  <FeatureIcon kind={item.icon} />
                </span>
                <h3 className="mt-7 text-xl font-bold text-orange">{item.title}</h3>
                <p className="mt-4 text-[15px] leading-7 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous feature"
            className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:text-orange"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <span aria-hidden="true" className="h-1 w-10 rounded-full brand-gradient" />
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next feature"
            className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:text-orange"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-12 flex justify-center">
          <Reveal>
            <Button href={features.cta.href} arrow size="xl">
              {features.cta.label}
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
