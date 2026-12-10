import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function Section({
  id,
  eyebrow,
  title,
  description,
  align = "center",
  className,
  children,
}) {
  const centered = align === "center";

  return (
    <section id={id} className={cn("py-16 md:py-section", className)}>
      <Container>
        {eyebrow || title || description ? (
          <div className={cn("mb-12 max-w-3xl", centered && "mx-auto text-center")}>
            {eyebrow ? <Eyebrow align={align}>{eyebrow}</Eyebrow> : null}
            {title ? (
              <h2 className="mt-5 text-3xl font-bold tracking-tight text-ink sm:text-section">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{description}</p>
            ) : null}
          </div>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
