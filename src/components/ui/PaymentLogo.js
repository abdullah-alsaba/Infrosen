import { FaCcAmex, FaCcMastercard, FaCcVisa } from "react-icons/fa6";
import { cn } from "@/lib/cn";

/* Brands with a real icon glyph available. */
const ICONS = {
  visa: { Glyph: FaCcVisa, color: "#1434CB" },
  mastercard: { Glyph: FaCcMastercard, color: "#EB001B" },
  amex: { Glyph: FaCcAmex, color: "#006FCF" },
};

/* Local wallets, banks and gateways rendered as stylised wordmarks. */
const WORDMARKS = {
  unionpay: { label: "UnionPay", color: "#00447c" },
  bkash: { label: "bKash", color: "#e2136e" },
  nagad: { label: "Nagad", color: "#e2231a" },
  upay: { label: "upay", color: "#0f5fb0" },
  rocket: { label: "Rocket", color: "#8c3494" },
  tap: { label: "Tap", color: "#0f9d58" },
  nexus: { label: "Nexus", color: "#00a94f" },
  beng: { label: "Beng", color: "#2b2f8f" },
  ok: { label: "OK", color: "#f5b301" },
  dmoney: { label: "Dmoney", color: "#f5a623" },
  mcash: { label: "MCash", color: "#00a651" },
  mtb: { label: "MTB", color: "#e01f26" },
  cellfin: { label: "CellFin", color: "#00a94f" },
  islamicwallet: { label: "Islamic Wallet", color: "#0aa04f" },
  citytouch: { label: "citytouch", color: "#e01f26" },
  meghnapay: { label: "meghna pay", color: "#00b0f0" },
  bank: { label: "Bangladesh Bank", color: "#1f4e9c" },
};

/**
 * Brand mark for a payment method id. Callers own the sizing so the same mark
 * works inside the orbit badges and the gateway logo tiles. `label` / `tone`
 * from the content module override the built-in wordmark.
 */
export function PaymentLogo({ id, label, tone, iconClassName, textClassName }) {
  const icon = ICONS[id];

  if (icon) {
    const { Glyph, color } = icon;
    return <Glyph aria-hidden="true" style={{ color }} className={iconClassName} />;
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
