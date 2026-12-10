import { Lock, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { affiliate } from "@/lib/content";
import { affiliateVisual } from "@/lib/images";

/** Small stand-in for the glossy 3D controller asset in the Figma frame. */
function ControllerBadge() {
  return (
    <span className="grid grid-cols-[auto_1fr_auto] items-center gap-2 rounded-2xl border border-white/12 bg-[#20242b] px-3 py-2.5 shadow-[0_18px_40px_rgb(0_0_0/0.5)]">
      <span className="flex flex-col gap-1.5">
        <span className="block size-1.5 rounded-full bg-orange-soft" />
        <span className="block size-1.5 rounded-full bg-orange-soft" />
      </span>
      <span className="grid size-8 place-items-center rounded-full bg-orange shadow-glow" />
      <span className="flex flex-col gap-1.5">
        <span className="block size-1.5 rounded-full bg-emerald-400" />
        <span className="block size-1.5 rounded-full bg-sky-400" />
      </span>
    </span>
  );
}

export function Affiliate() {
  return (
    <section id="affiliate" className="relative overflow-hidden py-20 md:py-section">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-2/3 bg-[radial-gradient(55%_60%_at_72%_50%,rgb(255_116_35/0.16),transparent_70%)]"
      />

      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-12">
          <div>
            <Reveal>
              <Eyebrow align="start">{affiliate.eyebrow}</Eyebrow>
            </Reveal>

            <Reveal
              as="h2"
              delay={0.05}
              className="mt-6 text-[2rem] font-extrabold leading-tight tracking-tight text-ink sm:text-[2.5rem]"
            >
              {affiliate.title[0]}
              <span className="brand-text">{affiliate.title[1]}</span>
            </Reveal>

            <Reveal as="p" delay={0.1} className="mt-6 max-w-xl text-[15px] leading-7 text-muted">
              {affiliate.body}
            </Reveal>

            <Reveal as="p" delay={0.15} className="mt-5 max-w-xl text-[15px] font-medium leading-7 text-ink">
              {affiliate.note}
            </Reveal>

            <Reveal delay={0.2} className="mt-9">
              <Button
                href={affiliate.cta.href}
                icon={<Lock className="size-4" aria-hidden="true" />}
              >
                {affiliate.cta.label}
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="relative mx-auto w-full max-w-md">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(circle_at_60%_40%,rgb(255_116_35/0.3),transparent_68%)] blur-2xl"
            />
            <div className="relative overflow-hidden rounded-panel bg-gradient-to-br from-orange-soft via-orange to-orange-deep">
              <img
                src={affiliateVisual}
                alt="Inforisen affiliate smiling beside floating network icons"
                width={768}
                height={1024}
                className="h-full w-full object-cover"
              />
            </div>

            <span className="absolute -right-2 top-10 grid size-14 place-items-center rounded-2xl border border-white/15 bg-[#3b2a6b]/80 backdrop-blur-sm sm:-right-4 sm:size-16">
              <Users className="size-7 text-orange-soft sm:size-8" aria-hidden="true" />
            </span>

            <span className="absolute -left-3 bottom-10 sm:-left-6">
              <ControllerBadge />
            </span>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
