import { cn } from "@/lib/cn";

function Diamond({ className }) {
  return (
    <svg viewBox="0 0 12 12" className={className} fill="currentColor" aria-hidden="true">
      <path d="M6 0.7 11.1 6 6 11.3 0.9 6 6 0.7Z" />
    </svg>
  );
}

export function Eyebrow({ children, className, align = "center" }) {
  return (
    <div className={cn(align === "center" ? "flex justify-center" : "flex", className)}>
      <div className="flex flex-col items-center">
        <span className="mb-3 flex items-center gap-1 text-white/90">
          <Diamond className="size-2" />
          <Diamond className="size-2.5" />
          <Diamond className="size-2" />
          <Diamond className="size-1.5" />
        </span>
        <span className="inline-flex rounded-button border border-line-soft bg-canvas-raised px-3.5 py-1 text-xs font-medium text-ink">
          {children}
        </span>
      </div>
    </div>
  );
}
