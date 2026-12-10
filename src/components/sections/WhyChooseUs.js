import { Star } from "lucide-react";
import { FaFacebook } from "react-icons/fa6";
import { SiTrustpilot } from "react-icons/si";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { whyChooseUs } from "@/lib/content";

const GOOGLE_LETTERS = [
  ["G", "#4285F4"],
  ["o", "#EA4335"],
  ["o", "#FBBC05"],
  ["g", "#4285F4"],
  ["l", "#34A853"],
  ["e", "#EA4335"],
];

function ReviewWordmark({ platform }) {
  if (platform === "google") {
    return (
      <span aria-hidden="true" className="text-3xl font-bold tracking-tight sm:text-4xl">
        {GOOGLE_LETTERS.map(([letter, color], index) => (
          <span key={index} style={{ color }}>
            {letter}
          </span>
        ))}
      </span>
    );
  }

  if (platform === "trustpilot") {
    return (
      <span aria-hidden="true" className="flex items-center gap-2">
        <SiTrustpilot className="size-7 sm:size-8" style={{ color: "#00b67a" }} />
        <span className="text-2xl font-bold text-ink sm:text-3xl">Trustpilot</span>
      </span>
    );
  }

  return (
    <span aria-hidden="true" className="flex items-center gap-2">
      <FaFacebook className="size-7 sm:size-8" style={{ color: "#1877F2" }} />
      <span className="text-2xl font-bold sm:text-3xl" style={{ color: "#1877F2" }}>
        facebook
      </span>
    </span>
  );
}

export function WhyChooseUs() {
  return (
    <section id="reviews" className="relative overflow-hidden py-20 md:py-section">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(55%_100%_at_50%_0%,rgb(255_116_35/0.12),transparent_72%)]"
      />

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{whyChooseUs.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-[1.75rem] font-extrabold tracking-tight text-ink sm:text-[2.25rem]">
            {whyChooseUs.title}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {whyChooseUs.cards.map((card, index) => (
            <Reveal key={card.id} delay={index * 0.08} className="h-full">
              <article
                aria-label={`Rated ${card.rating} out of 5 on ${card.name}`}
                className="surface-card relative flex h-full flex-col items-center justify-center gap-5 overflow-hidden rounded-card px-6 py-12"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-6 bottom-0 h-32 w-32 rotate-[35deg] bg-[linear-gradient(90deg,rgb(255_116_35/0.4),transparent)] blur-xl"
                />
                <ReviewWordmark platform={card.platform} />
                <span className="flex items-center gap-1.5" aria-hidden="true">
                  {Array.from({ length: card.rating }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      className="size-5 text-orange"
                      fill="currentColor"
                      strokeWidth={0}
                    />
                  ))}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
