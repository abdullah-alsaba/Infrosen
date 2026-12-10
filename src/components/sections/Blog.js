import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { blog } from "@/lib/content";
import { blogVisuals } from "@/lib/images";

export function Blog() {
  return (
    <section id="blog" className="relative overflow-hidden py-20 md:py-section">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(55%_100%_at_50%_0%,rgb(255_116_35/0.1),transparent_72%)]"
      />

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{blog.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-[2.25rem]">
            {blog.title[0]}
            <span className="brand-text">{blog.title[1]}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-muted">{blog.body}</p>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blog.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="h-full">
              <article className="flex h-full flex-col">
                <div className="relative overflow-hidden rounded-card">
                  <img
                    src={blogVisuals[item.visual]}
                    alt=""
                    width={1024}
                    height={768}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <span className="absolute bottom-4 right-4 rounded-button brand-gradient px-4 py-1.5 text-xs font-semibold text-white">
                    {item.category}
                  </span>
                </div>

                <p className="mt-6 text-sm font-medium text-orange">{item.date}</p>
                <h3 className="mt-3 text-xl font-bold leading-snug text-ink">
                  <a href={`#${item.id}`} className="transition-colors hover:text-orange">
                    {item.title}
                  </a>
                </h3>
                <p className="mt-4 text-[15px] leading-7 text-muted">{item.excerpt}</p>

                <a
                  href={`#${item.id}`}
                  className="mt-6 inline-flex w-fit items-center gap-2 text-[15px] font-semibold text-orange transition-opacity hover:opacity-80"
                >
                  {blog.readMore}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Reveal>
            <Button href={blog.cta.href} arrow size="xl">
              {blog.cta.label}
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
