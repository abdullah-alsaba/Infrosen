import { Container } from "@/components/ui/Container";
import { PaymentLogo } from "@/components/ui/PaymentLogo";
import { Reveal } from "@/components/ui/Reveal";
import { gateways } from "@/lib/content";

/* Each gateway wall is a fixed row count in the design, so the column count
   matches the number of logos per row. */
const GRID_COLS = {
  paystation: "grid-cols-2 sm:grid-cols-4 lg:grid-cols-8",
  eps: "grid-cols-2 sm:grid-cols-4 lg:grid-cols-7",
};

const TILE_HATCH =
  "border border-line-soft/60 bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.05)_0px,rgb(255_255_255/0.05)_1px,transparent_1px,transparent_9px)]";

export function PaymentGateways() {
  return (
    <section id="gateways" className="relative overflow-hidden py-16 md:pb-section">
      <Container className="relative flex flex-col gap-16">
        {gateways.map((gateway) => (
          <Reveal key={gateway.id}>
            <div className="relative rounded-panel border border-line-soft px-5 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-12">
              <div className="absolute -top-4 left-6 flex items-center gap-3 bg-canvas px-4 sm:left-10">
                <span
                  className="text-xl font-bold sm:text-2xl"
                  style={{ color: gateway.prefixTone }}
                >
                  {gateway.prefix}
                </span>
                <span
                  className="text-2xl font-extrabold tracking-tight sm:text-3xl"
                  style={{ color: gateway.nameTone }}
                >
                  {gateway.name}
                </span>
              </div>

              <ul className={`grid gap-3 sm:gap-4 ${GRID_COLS[gateway.id]}`}>
                {gateway.methods.map((method) => (
                  <li
                    key={method}
                    className={`grid aspect-[3/2] place-items-center rounded-lg px-2 ${TILE_HATCH}`}
                  >
                    <PaymentLogo
                      id={method}
                      iconClassName="size-8 sm:size-10"
                      textClassName="text-center text-xs sm:text-sm"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
