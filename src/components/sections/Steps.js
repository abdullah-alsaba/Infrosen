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
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="dot-field absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 [mask-image:radial-gradient(circle,black_25%,transparent_68%)]" />
        <div className="absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line-soft/40 [transform:translate(-50%,-50%)_scaleY(0.42)]" />
      </div>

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
                <span className="absolute left-0 top-10 grid size-7 -translate-x-1/2 place-items-center rounded-md brand-gradient text-xs font-bold text-white shadow-glow">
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
