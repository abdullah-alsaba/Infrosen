import { cn } from "@/lib/cn";

export function Card({ className, children, ...props }) {
  return (
    <div
      className={cn(
        "rounded-card border border-line-soft bg-surface p-6 text-ink",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
