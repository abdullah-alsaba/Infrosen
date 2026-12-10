import { cn } from "@/lib/cn";
import { paymentLogos } from "@/lib/images";

/* Wallets, banks and gateways that ship without a standalone logo export. */
const WORDMARKS = {
  tap: { label: "Tap", color: "#0f9d58" },
  beng: { label: "Beng", color: "#2b2f8f" },
  ok: { label: "OK", color: "#f5b301" },
  dmoney: { label: "Dmoney", color: "#f5a623" },
  mcash: { label: "MCash", color: "#00a651" },
  mtb: { label: "MTB", color: "#e01f26" },
  cellfin: { label: "CellFin", color: "#00a94f" },
  islamicwallet: { label: "Islamic Wallet", color: "#0aa04f" },
  meghnapay: { label: "meghna pay", color: "#00b0f0" },
  bank: { label: "Bangladesh Bank", color: "#1f4e9c" },
};

/**
 * Brand mark for a payment method id. Callers own the sizing so the same mark
 * works inside the orbit badges and the gateway logo tiles. `label` / `tone`
 * from the content module override the built-in wordmark.
 */
export function PaymentLogo({ id, label, tone, iconClassName, textClassName }) {
  const src = paymentLogos[id];

  if (src) {
    return (
      <img src={src} alt="" aria-hidden="true" className={cn("object-contain", iconClassName)} />
    );
  }

  const fallback = WORDMARKS[id] ?? { label: id, color: "currentColor" };

  return (
    <span
      aria-hidden="true"
      style={{ color: tone ?? fallback.color }}
      className={cn("font-extrabold leading-none tracking-tight", textClassName)}
    >
      {label ?? fallback.label}
    </span>
  );
}
