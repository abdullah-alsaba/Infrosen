import { Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { story } from "@/lib/content";
import { storyBitcoin } from "@/lib/images";

/** Decorative hand-drawn swirl arrow, mirrors the sketch arrows in the Figma frame. */
function SwirlArrow({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <path
        d="M6 44c14-22 34-30 50-26"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="2 7"
      />
      <path
        d="M44 12c6 3 9 6 12 12"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Story() {
  return (
    <section id="story" className="relative overflow-hidden py-20 md:py-section">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-2/3 bg-[radial-gradient(60%_60%_at_70%_50%,rgb(255_116_35/0.14),transparent_70%)]"
      />

      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-10">
          <div>
            <Reveal>
              <Eyebrow align="start">{story.eyebrow}</Eyebrow>
            </Reveal>

            <Reveal
              as="h2"
              delay={0.05}
              className="mt-6 text-[2rem] font-extrabold tracking-tight text-ink sm:text-[2.5rem]"
            >
              {story.title[0]}
              <span className="brand-text">{story.title[1]}</span>
            </Reveal>

            <div className="mt-7 space-y-5">
              {story.paragraphs.map((paragraph, index) => (
                <Reveal
                  as="p"
                  key={index}
                  delay={0.1 + index * 0.05}
                  className="max-w-xl text-[15px] leading-7 text-muted"
                >
                  {paragraph}
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.25} className="mt-9">
              <Button
                href={story.cta.href}
                icon={<Lock className="size-4" aria-hidden="true" />}
              >
                {story.cta.label}
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="relative mx-auto w-full max-w-lg">
            <div className="relative aspect-square">
              <div
                aria-hidden="true"
                className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgb(255_116_35/0.22),transparent_62%)] blur-2xl"
              />

              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-line-soft/40"
              />
              <span
                aria-hidden="true"
                className="absolute inset-[14%] rounded-full border border-dashed border-line-soft/60"
              />
              <span
                aria-hidden="true"
                className="absolute inset-[28%] rounded-full border border-line-soft/80"
              />

              <span className="absolute inset-[38%] grid place-items-center rounded-full bg-orange shadow-[0_0_60px_rgb(255_116_35/0.55)]">
                <img src={storyBitcoin} alt="" aria-hidden="true" className="size-[52%] object-contain" />
              </span>

              <SwirlArrow className="absolute -top-2 right-4 size-16 text-orange/70" />
              <SwirlArrow className="absolute bottom-2 left-2 size-14 rotate-180 text-orange/60" />

              <span
                aria-hidden="true"
                className="absolute left-[8%] top-[52%] size-2 rounded-full bg-orange"
              />
              <span
                aria-hidden="true"
                className="absolute right-[12%] top-[30%] size-1.5 rounded-full bg-orange/70"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
