"use client";

import { useRef, useState } from "react";
import { Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/lib/content";
import { testimonialAvatars } from "@/lib/images";

const TICKS = [20, 40, 60, 80];

export function Testimonials() {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;

    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? Math.min(track.scrollLeft / max, 1) : 0);
  }

  function seekTo(event) {
    const track = trackRef.current;
    if (!track) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
    track.scrollTo({ left: ratio * (track.scrollWidth - track.clientWidth), behavior: "smooth" });
  }

  return (
    <section id="testimonials" className="relative overflow-hidden py-20 md:py-section">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(55%_100%_at_50%_0%,rgb(255_116_35/0.12),transparent_72%)]"
      />

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{testimonials.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-[2.25rem]">
            {testimonials.title[0]}
            <span className="brand-text">{testimonials.title[1]}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-muted">
            {testimonials.body}
          </p>
        </Reveal>
      </Container>

      <Reveal delay={0.1} className="mt-14">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          role="region"
          aria-label="Client testimonials"
          tabIndex={0}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-2 sm:px-6 lg:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.items.map((item) => {
            const avatar = testimonialAvatars[item.avatar];

            return (
              <div
                key={item.id}
                className="flex shrink-0 basis-[86%] snap-center flex-col sm:basis-[64%] lg:basis-[46%]"
              >
                <article
                  aria-label={`${item.name}, rated ${item.rating} out of 5`}
                  className="surface-card flex flex-1 flex-col rounded-card p-8"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex w-fit items-center gap-1 rounded-lg border border-line-soft/60 bg-white/5 px-3 py-2"
                  >
                    {Array.from({ length: item.rating }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="size-4 text-ink"
                        fill="currentColor"
                        strokeWidth={0}
                      />
                    ))}
                  </span>
                  <p className="mt-6 text-[15px] leading-7 text-muted">{item.quote}</p>
                </article>

                <span
                  aria-hidden="true"
                  className="mx-auto block h-0 w-0 border-x-[10px] border-t-[12px] border-x-transparent border-t-[color:var(--card-from)]"
                />

                <div className="mt-6 flex items-center gap-4 px-2">
                  <img
                    src={avatar}
                    alt=""
                    width={112}
                    height={112}
                    className="size-14 shrink-0 rounded-full object-cover ring-2 ring-orange/70"
                  />
                  <div>
                    <p className="font-bold text-orange">{item.name}</p>
                    <p className="text-sm text-muted">{item.role}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>

      <Container className="relative">
        <button
          type="button"
          onClick={seekTo}
          aria-label="Scroll testimonials"
          className="mt-12 block h-5 w-full cursor-pointer"
        >
          <span aria-hidden="true" className="relative block h-full w-full">
            <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/20" />
            {TICKS.map((tick) => (
              <span
                key={tick}
                style={{ left: `${tick}%` }}
                className="absolute top-1/2 h-3 w-px -translate-y-1/2 bg-white/25"
              />
            ))}
            <span
              style={{ width: `${Math.max(progress, 0.04) * 100}%` }}
              className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-[linear-gradient(90deg,#22c55e_0%,#fbbf24_55%,#ff7423_100%)]"
            />
            <span
              style={{ left: `calc(${progress * 100}% - 0.5rem)` }}
              className="absolute top-1/2 size-4 -translate-y-1/2 rounded-full bg-white ring-2 ring-[#8b5cf6]"
            />
          </span>
        </button>
      </Container>
    </section>
  );
}
