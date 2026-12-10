import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-button font-semibold transition-[background-color,border-color,color,box-shadow,transform,filter] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const VARIANTS = {
  primary:
    "brand-gradient border border-orange/60 text-white shadow-glow hover:brightness-110",
  secondary:
    "border border-white/25 bg-white/5 text-ink backdrop-blur-sm hover:border-white/45 hover:bg-white/10",
  accent:
    "border border-line-strong bg-transparent text-orange hover:bg-orange/10 hover:border-orange",
  ghost: "border border-transparent text-ink hover:text-orange",
};

const SIZES = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-5 text-[15px]",
  lg: "h-13 px-6 text-[15px]",
  xl: "h-14 px-7 text-base",
};

/**
 * Single button primitive for links and actions.
 * Renders an <a> when `href` is given, otherwise a <button>.
 */
export function Button({
  variant = "primary",
  size = "lg",
  href,
  arrow = false,
  icon = null,
  className,
  children,
  type = "button",
  ...props
}) {
  const classes = cn(BASE, VARIANTS[variant], SIZES[size], className);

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
