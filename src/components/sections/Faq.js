import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { faq } from "@/lib/content";
import { faqBackdrop } from "@/lib/images";

export function Faq() {
  return (
    <section id="faq" className="relative overflow-hidden py-20 md:py-section">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img src={faqBackdrop} alt="" className="h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--canvas)_0%,transparent_50%,var(--canvas)_100%)]" />
        <div className="absolute inset-0 bg-canvas/50" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,transparent,var(--canvas))]" />
      </div>

      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="lg:pt-6">
            <Reveal>
              <Eyebrow align="start">{faq.eyebrow}</Eyebrow>
            </Reveal>

            <Reveal
              as="h2"
              delay={0.05}
              className="mt-6 text-[2rem] font-extrabold leading-tight tracking-tight text-ink sm:text-[2.5rem]"
            >
              <span className="brand-text">{faq.title[0]}</span>
              {faq.title[1]}
            </Reveal>

            <Reveal as="p" delay={0.1} className="mt-6 max-w-sm text-[15px] leading-7 text-muted">
              {faq.body}
            </Reveal>

            <Reveal delay={0.15} className="mt-9">
              <Button href={faq.cta.href} arrow>
                {faq.cta.label}
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <Accordion items={faq.items} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
