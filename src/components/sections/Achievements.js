import {
  ClipboardList,
  PackageCheck,
  Settings,
  Ticket,
  UserRound,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { achievements } from "@/lib/content";

const STAT_ICONS = {
  users: Users,
  user: UserRound,
  target: Settings,
  orders: ClipboardList,
  package: PackageCheck,
  ticket: Ticket,
};

function StatCard({ stat, delay }) {
  const Icon = STAT_ICONS[stat.icon] ?? Settings;

  return (
    <Reveal delay={delay} className="h-full">
      <div className="surface-card flex h-full flex-col items-center gap-3 rounded-card px-6 py-8 text-center">
        <Icon className="size-9 text-orange" strokeWidth={1.6} aria-hidden="true" />
        <p className="text-sm text-muted">{stat.label}</p>
        <p className="text-[2rem] font-bold leading-none text-orange">{stat.value}</p>
      </div>
    </Reveal>
  );
}

export function Achievements() {
  const [primary, secondary] = [
    achievements.stats.slice(0, 4),
    achievements.stats.slice(4),
  ];

  return (
    <section id="about" className="relative overflow-hidden py-20 md:py-section">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(60%_100%_at_50%_0%,rgb(255_116_35/0.12),transparent_70%)]"
      />

      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow align="start">{achievements.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal
              as="h2"
              delay={0.05}
              className="mt-6 text-[2rem] font-extrabold tracking-tight sm:text-[2.5rem]"
            >
              <span className="brand-text">{achievements.title}</span>
            </Reveal>
            <Reveal
              as="p"
              delay={0.1}
              className="mt-5 max-w-xl text-2xl font-bold leading-[1.35] text-ink sm:text-[1.75rem]"
            >
              {achievements.headline}
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:pt-2">
            <p className="max-w-xl text-[15px] leading-7 text-muted">{achievements.body}</p>
            <Button className="mt-8" href={achievements.cta.href} arrow>
              {achievements.cta.label}
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {primary.map((stat, index) => (
            <StatCard key={stat.id} stat={stat} delay={index * 0.06} />
          ))}
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:mx-auto lg:max-w-[41.5rem]">
          {secondary.map((stat, index) => (
            <StatCard key={stat.id} stat={stat} delay={index * 0.06} />
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Reveal>
            <Button href={achievements.priceCta.href} arrow size="xl">
              {achievements.priceCta.label}
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
