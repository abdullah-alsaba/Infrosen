import { CircleDollarSign, Clock, Flame, Globe, HandCoins, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { advantages } from "@/lib/content";

const ADVANTAGE_ICONS = {
  coins: CircleDollarSign,
  card: Smartphone,
  flame: Flame,
  clock: Clock,
  refund: HandCoins,
  globe: Globe,
};

export function Advantages() {
  return (
    <section id="advantages" className="relative overflow-hidden py-20 md:py-section">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-y-0 left-0 w-1/3 bg-[radial-gradient(60%_50%_at_0%_50%,rgb(255_116_35/0.22),transparent_70%)]" />
        <div className="absolute inset-y-0 right-0 w-1/3 bg-[radial-gradient(60%_50%_at_100%_50%,rgb(255_116_35/0.22),transparent_70%)]" />
      </div>

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{advantages.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-[2.25rem]">
            {advantages.title[0]}
            <span className="brand-text">{advantages.title[1]}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-muted">
            {advantages.body}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {advantages.items.map((item, index) => {
            const Icon = ADVANTAGE_ICONS[item.icon] ?? Globe;

            return (
              <Reveal key={item.id} delay={(index % 3) * 0.08} className="h-full">
                <article className="surface-card flex h-full flex-col rounded-card p-8">
                  <span className="grid size-16 place-items-center rounded-2xl border border-line-soft bg-surface-2/50">
                    <Icon className="size-8 text-orange" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3 className="mt-7 text-xl font-bold leading-snug text-orange">{item.title}</h3>
                  <p className="mt-4 text-[15px] leading-7 text-muted">{item.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-14 flex justify-center">
          <Reveal>
            <Button href={advantages.cta.href} arrow size="xl">
              {advantages.cta.label}
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
