import { cn } from "@/lib/cn";

function Sparkle({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 0.6c1.1 6 3.3 8.2 9.3 9.3-6 1.1-8.2 3.3-9.3 9.3-1.1-6-3.3-8.2-9.3-9.3C8.7 8.8 10.9 6.6 12 0.6Z" />
    </svg>
  );
}

/**
 * Section eyebrow: a sparkle cluster above a bordered pill label.
 */
export function Eyebrow({ children, className, align = "center" }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center" : "items-start",
        className,
      )}
    >
      <span className="flex items-center gap-1.5">
        <Sparkle className="size-2 text-white/70" />
        <Sparkle className="size-3 text-white/90" />
        <Sparkle className="size-4 text-orange" />
        <Sparkle className="size-2.5 text-white/80" />
        <Sparkle className="size-2 text-white/60" />
      </span>
      <span className="inline-flex rounded-button border border-line-strong bg-canvas-raised/80 px-4 py-1.5 text-xs font-semibold tracking-wide text-ink backdrop-blur-sm">
        {children}
      </span>
    </div>
  );
}
