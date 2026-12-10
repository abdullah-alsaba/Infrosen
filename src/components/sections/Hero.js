"use client";

import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { hero } from "@/lib/content";
import { heroVisual } from "@/lib/images";
import { EASE_OUT, fadeUp, stagger } from "@/lib/motion";

const HERO_PLATFORMS = ["facebook", "instagram", "linkedin", "spotify", "telegram", "tiktok"];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-30rem] h-[56rem] w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_116_35/0.3)_0%,transparent_62%)] blur-2xl" />
        <div className="dot-field absolute -right-40 top-10 h-[38rem] w-[38rem] rounded-full opacity-70 [mask-image:radial-gradient(circle,black_30%,transparent_70%)]" />
        <div className="absolute -left-56 bottom-[-16rem] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgb(255_116_35/0.16)_0%,transparent_65%)] blur-2xl" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
          <motion.div variants={stagger(0.1)} initial="hidden" animate="show">
            <motion.div variants={fadeUp}>
              <Eyebrow align="start">{hero.eyebrow}</Eyebrow>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-6 text-[2.25rem] font-extrabold leading-[1.14] tracking-tight text-ink sm:text-[2.75rem] lg:text-display"
            >
              {hero.title[0]}
              <span className="brand-text">{hero.title[1]}</span>
              {hero.title[2]}
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-6 max-w-xl text-[15px] leading-7 text-muted">
              {hero.lead}
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-3 max-w-xl text-[15px] font-medium leading-7 text-ink"
            >
              {hero.offer}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="#sign-in" icon={<Lock className="size-4" aria-hidden="true" />}>
                Sign In
              </Button>
              <Button href="#sign-up" variant="secondary">
                Create An Account
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE_OUT }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-8 rounded-full bg-[radial-gradient(circle_at_60%_45%,rgb(255_116_35/0.35),transparent_65%)] blur-2xl"
            />
            <div className="relative overflow-hidden rounded-panel border border-line-soft bg-[radial-gradient(120%_90%_at_50%_0%,rgb(255_116_35/0.22),transparent_68%)]">
              <img
                src={heroVisual}
                alt="Social media growth specialist standing behind the Inforisen panel"
                className="mx-auto h-auto w-full max-w-md object-contain"
              />
            </div>
            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-black/55 p-4 backdrop-blur-md sm:inset-x-6 sm:bottom-6">
              <p className="text-center text-sm font-semibold text-white">Inforisen</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {HERO_PLATFORMS.map((platform) => (
                  <BrandIcon key={platform} platform={platform} size="md" />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
