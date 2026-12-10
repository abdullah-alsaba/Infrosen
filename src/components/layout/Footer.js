import { BrandIcon } from "@/components/ui/BrandIcon";
import { Container } from "@/components/ui/Container";
import { footer } from "@/lib/content";

/** Outlined wordmark used for the brand lockup and the oversized base mark. */
function OutlinedWordmark({ children, className, style }) {
  return (
    <span
      className={`block font-extrabold leading-none tracking-tight text-transparent ${className}`}
      style={style}
    >
      {children}
    </span>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-line-soft/60 pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[26rem] bg-[radial-gradient(50%_100%_at_50%_0%,rgb(255_116_35/0.12),transparent_72%)]"
      />

      <Container className="relative">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <div className="max-w-xl">
            <OutlinedWordmark
              className="text-[2.25rem] sm:text-[3rem]"
              style={{ WebkitTextStroke: "1.5px rgb(255 145 80 / 0.75)" }}
            >
              {footer.wordmark}
            </OutlinedWordmark>
            <p className="mt-6 text-[15px] leading-7 text-muted">{footer.blurb}</p>
          </div>

          <div className="shrink-0 lg:text-right">
            <p className="text-base font-semibold text-orange">{footer.socialLabel}</p>
            <ul className="mt-5 flex flex-wrap gap-3 lg:justify-end">
              {footer.socials.map((platform) => (
                <li key={platform}>
                  <a
                    href={`#${platform}`}
                    aria-label={platform}
                    className="grid size-11 place-items-center rounded-xl border border-line-strong transition-colors hover:border-orange"
                  >
                    <BrandIcon platform={platform} size="sm" className="rounded-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="mt-14 border-line-soft/50" />

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {footer.columns.map((column) => (
            <div key={column.id}>
              <h2 className="text-lg font-bold text-orange">{column.title}</h2>

              {column.body ? (
                <p className="mt-5 text-[15px] leading-7 text-muted">{column.body}</p>
              ) : null}

              {column.email ? (
                <>
                  <h2 className="mt-6 text-lg font-bold text-orange">{column.emailLabel}</h2>
                  <a
                    href={`mailto:${column.email}`}
                    className="mt-4 block text-[15px] text-muted transition-colors hover:text-ink"
                  >
                    {column.email}
                  </a>
                </>
              ) : null}

              {column.links ? (
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[15px] text-muted transition-colors hover:text-orange"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line-soft/50 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">{footer.copyright}</p>
          <div className="flex gap-8">
            {footer.legal.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-muted transition-colors hover:text-orange"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </Container>

      <div className="relative mt-10 select-none" aria-hidden="true">
        <OutlinedWordmark
          className="text-center text-[clamp(2.75rem,10vw,11rem)]"
          style={{
            WebkitTextStroke: "1.5px rgb(255 138 66 / 0.55)",
            maskImage: "linear-gradient(180deg, black 0%, black 55%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(180deg, black 0%, black 55%, transparent 100%)",
          }}
        >
          {footer.wordmark}
        </OutlinedWordmark>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44">
          <div className="absolute inset-x-0 bottom-24 h-px bg-[linear-gradient(90deg,transparent,rgb(255_116_35/0.25),transparent)]" />
          <div className="absolute inset-x-0 bottom-14 h-px bg-[linear-gradient(90deg,transparent,rgb(255_190_140/0.35),transparent)]" />
          <div className="absolute inset-x-0 bottom-8 h-px bg-[linear-gradient(90deg,transparent,rgb(255_116_35/0.5),transparent)]" />
          <div className="absolute bottom-0 left-1/2 h-40 w-[60%] -translate-x-1/2 translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(255_116_35/0.35),transparent)] blur-2xl" />
        </div>
      </div>
    </footer>
  );
}
