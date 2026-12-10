import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PaymentLogo } from "@/components/ui/PaymentLogo";
import { Reveal } from "@/components/ui/Reveal";
import { payments } from "@/lib/content";

/* Badges are placed on an ellipse; the centre badge sits on the inner ring. */
const CENTER_ID = "unionpay";
const RING = [
  { id: "amex", angle: -155 },
  { id: "rocket", angle: -115 },
  { id: "mastercard", angle: -65 },
  { id: "upay", angle: -25 },
  { id: "nagad", angle: 25 },
  { id: "tap", angle: 65 },
  { id: "bkash", angle: 115 },
  { id: "visa", angle: 155 },
];

function positionFor(id) {
  if (id === CENTER_ID) return { x: 50, y: 52 };

  const entry = RING.find((item) => item.id === id);
  if (!entry) return { x: 50, y: 52 };

  const rad = (entry.angle * Math.PI) / 180;
  return { x: 50 + 44 * Math.cos(rad), y: 52 + 34 * Math.sin(rad) };
}

function MethodBadge({ method }) {
  return (
    <span className="grid size-12 place-items-center rounded-full bg-white shadow-[0_12px_30px_rgb(0_0_0/0.5)] ring-1 ring-black/5 sm:size-16 lg:size-20">
      <PaymentLogo
        id={method.id}
        label={method.label}
        tone={method.tone}
        iconClassName="size-7 sm:size-9 lg:size-11"
        textClassName="px-1 text-center text-[0.55rem] sm:text-xs lg:text-sm"
      />
    </span>
  );
}

export function Payments() {
  return (
    <section id="payments" className="relative overflow-hidden py-20 md:py-section">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(55%_100%_at_50%_0%,rgb(255_116_35/0.1),transparent_72%)]"
      />

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{payments.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-[2.25rem]">
            <span className="brand-text">
              {payments.title[0]}
              {payments.title[1]}
            </span>
            <br />
            {payments.subtitle}
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-[15px] leading-7 text-muted">
            {payments.body}
          </p>
          <div className="mt-9 flex justify-center">
            <Button href={payments.cta.href} arrow>
              {payments.cta.label}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1} aria-hidden="true" className="relative mt-12">
          <div className="relative mx-auto h-[18rem] w-full max-w-5xl sm:h-[24rem] lg:h-[28rem]">
            <div className="absolute inset-[18%_6%] rounded-[50%] border border-line-soft/30" />
            <div className="absolute inset-[30%_16%] rounded-[50%] border border-dashed border-line-soft/50" />
            <div className="absolute inset-[62%_38%_10%_38%] rounded-[50%] border border-line-soft/25" />

            {payments.methods.map((method) => {
              const { x, y } = positionFor(method.id);

              return (
                <span
                  key={method.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  <MethodBadge method={method} />
                </span>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
