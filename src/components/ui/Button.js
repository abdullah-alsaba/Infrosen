import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

const variants = {
  primary:
    "border border-orange bg-orange text-white shadow-glow hover:border-orange-soft hover:bg-orange-soft",
  outline:
    "border border-orange/80 bg-transparent text-orange hover:bg-orange/10",
  dark: "border border-white/15 bg-canvas-raised text-ink hover:border-white/30",
  ghost: "border border-transparent bg-transparent text-ink hover:text-orange",
};

export function Button({
  variant = "primary",
  href,
  arrow = false,
  icon = null,
  className,
  children,
  type = "button",
  ...props
}) {
  const classes = cn(
    "inline-flex h-11 items-center justify-center gap-2 rounded-button px-5 text-[15px] font-semibold transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
    variants[variant],
    className,
  );

  const content = (
    <>
      {icon}
      <span>{children}</span>
      {arrow ? <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" /> : null}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}
