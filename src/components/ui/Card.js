import { cn } from "@/lib/cn";

/**
 * Card surface used by the stat tiles, step cards and showcase panels.
 * `glow` switches on the orange bloom that runs along the bottom edge.
 */
export function Card({ glow = true, className, children, ...props }) {
  return (
    <div
      className={cn(
        "rounded-card p-6 text-ink",
        glow ? "surface-card" : "border border-line-soft bg-surface",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
