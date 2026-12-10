"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Lock, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { navLinks } from "@/lib/content";
import { EASE_OUT } from "@/lib/motion";

const THEME_KEY = "inforisen-theme";

function AppearanceToggle({ className }) {
  const [light, setLight] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.dataset.theme === "light");
  }, []);

  function toggle() {
    const next = light ? "dark" : "light";
    setLight(!light);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* storage can be blocked (private mode); the switch still works for this session */
    }
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={light}
      aria-label="Light appearance"
      onClick={toggle}
      className={cn(
        "brand-gradient relative h-7 w-14 shrink-0 rounded-full border border-orange/50 transition-[border-color] hover:border-orange",
        className,
      )}
    >
      <span
        className={cn(
          "absolute top-1/2 size-5 -translate-y-1/2 rounded-full bg-white shadow-[0_2px_8px_rgb(0_0_0/0.35)] transition-transform duration-300 ease-out",
          light ? "translate-x-8" : "translate-x-1",
        )}
      />
    </button>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-line-soft bg-[var(--nav-bg)] backdrop-blur-xl"
          : "border-transparent",
      )}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-6">
          <a
            href="#home"
            className="text-xl font-bold tracking-tight text-ink transition-opacity hover:opacity-80"
          >
            Inforisen
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[15px] text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <Button
              href="#sign-up"
              size="sm"
              icon={<Lock className="size-3.5" aria-hidden="true" />}
            >
              Sign Up
            </Button>
            <AppearanceToggle />
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-button border border-line-soft text-ink transition-colors hover:border-orange lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="overflow-hidden border-t border-line-soft bg-[var(--nav-bg)] backdrop-blur-xl lg:hidden"
          >
            <Container>
              <nav aria-label="Mobile" className="flex flex-col py-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 text-base text-muted transition-colors hover:bg-white/5 hover:text-ink"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-4 flex items-center gap-4 px-3">
                  <Button
                    href="#sign-up"
                    size="md"
                    className="flex-1"
                    icon={<Lock className="size-4" aria-hidden="true" />}
                  >
                    Sign Up
                  </Button>
                  <AppearanceToggle />
                </div>
              </nav>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
