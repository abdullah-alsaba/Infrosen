import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { countries } from "@/lib/content";
import { countryFlags } from "@/lib/images";
import { cn } from "@/lib/cn";

function Flag({ code }) {
  const src = countryFlags[code];
  if (!src) return null;

  return (
    <span className="overflow-hidden rounded-md ring-1 ring-white/20">
      <img src={src} alt="" aria-hidden="true" className="block h-8 w-12 object-cover" />
    </span>
  );
}

export function Countries() {
  return (
    <section id="countries" className="relative overflow-hidden py-20 md:py-section">
      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{countries.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-[2.25rem]">
            {countries.title[0]}
            <span className="brand-text">{countries.title[1]}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-muted">
            {countries.body}
          </p>
        </Reveal>

        <div className="relative mt-16">
          <span
            aria-hidden="true"
            className="absolute left-4 top-0 h-full w-px bg-[linear-gradient(180deg,transparent,rgb(255_116_35/0.6),transparent)] lg:left-1/2"
          />

          <div className="lg:grid lg:grid-cols-2 lg:gap-20">
            {countries.items.map((item, index) => {
              const onLeft = index % 2 === 0;

              return (
                <Reveal
                  key={item.id}
                  delay={index * 0.06}
                  className={cn(
                    "relative pb-10 pl-12 lg:pb-16 lg:pl-0",
                    onLeft ? "lg:col-start-1" : "lg:col-start-2",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-4 top-10 size-3 -translate-x-1/2 rounded-full brand-gradient shadow-glow lg:top-1/2 lg:-translate-y-1/2",
                      onLeft ? "lg:left-[calc(100%+2.5rem)]" : "lg:left-[-2.5rem]",
                    )}
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-10 hidden w-10 border-t border-dashed border-line-strong lg:top-1/2 lg:block",
                      onLeft ? "lg:left-full" : "lg:right-full",
                    )}
                  />

                  <article className="surface-card relative rounded-panel p-7 sm:p-8">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute -top-3 size-16 rounded-[2rem] border-orange/35",
                        onLeft ? "-left-3 border-l border-t" : "-right-3 border-r border-t",
                      )}
                    />
                    <h3 className="text-lg font-bold text-orange sm:text-xl">{item.title}</h3>
                    <p className="mt-4 text-[15px] leading-7 text-muted">{item.body}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.1} className="mt-6">
          <div className="mx-auto max-w-4xl rounded-panel border border-line-soft bg-surface/60 px-6 py-8 text-center sm:px-10">
            <p className="text-[15px] leading-7 text-muted">
              {countries.note.lead}
              <span className="text-orange">{countries.note.highlight}</span>
              {countries.note.tail}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {countries.flags.map((code) => (
                <Flag key={code} code={code} />
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
