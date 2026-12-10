import { Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { steps } from "@/lib/content";

export function Steps() {
  return (
    <section id="how-it-works" className="relative overflow-hidden py-20 md:py-section">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(50%_100%_at_50%_0%,rgb(255_116_35/0.12),transparent_72%)]"
      />

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{steps.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-[2.25rem]">
            {steps.title[0]}
            <br />
            <span className="brand-text">{steps.title[1]}</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {steps.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="h-full">
              <article className="surface-card relative flex h-full flex-col rounded-card px-8 py-9 sm:px-10">
                <span className="absolute left-0 top-10 grid size-7 -translate-x-1/2 place-items-center rounded-md border border-line-strong bg-canvas text-xs font-bold text-orange">
                  {item.numeral}
                </span>
                <h3 className="text-2xl font-bold text-ink">{item.title}</h3>
                <p className="mt-4 max-w-md text-[15px] leading-7 text-muted">{item.body}</p>
                <Button
                  className="mt-8 self-start"
                  href={item.cta.href}
                  variant={item.cta.variant ?? "primary"}
                  icon={item.cta.icon === "lock" ? <Lock className="size-4" aria-hidden="true" /> : null}
                >
                  {item.cta.label}
                </Button>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
