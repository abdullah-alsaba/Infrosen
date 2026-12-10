import {
  FaDiscord,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaSoundcloud,
  FaSpotify,
  FaTelegram,
  FaThreads,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { SiShopee } from "react-icons/si";
import { Globe } from "lucide-react";
import { cn } from "@/lib/cn";

const GLYPHS = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  youtube: FaYoutube,
  linkedin: FaLinkedinIn,
  x: FaXTwitter,
  tiktok: FaTiktok,
  telegram: FaTelegram,
  spotify: FaSpotify,
  soundcloud: FaSoundcloud,
  threads: FaThreads,
  discord: FaDiscord,
  traffic: Globe,
  shopee: SiShopee,
};

/* Brand tile colour + glyph colour, matching the Figma platform chips. */
const TILES = {
  facebook: { background: "#1877F2", color: "#ffffff" },
  instagram: {
    background: "linear-gradient(45deg, #f9ce34 0%, #ee2a7b 52%, #6228d7 100%)",
    color: "#ffffff",
  },
  youtube: { background: "#FF0000", color: "#ffffff" },
  linkedin: { background: "#0A66C2", color: "#ffffff" },
  x: { background: "#151515", color: "#ffffff", ring: true },
  tiktok: { background: "#151515", color: "#ffffff", ring: true },
  telegram: { background: "#26A5E4", color: "#ffffff" },
  spotify: { background: "#1DB954", color: "#0b0b0b" },
  soundcloud: { background: "#FF5500", color: "#ffffff" },
  threads: { background: "#151515", color: "#ffffff", ring: true },
  discord: { background: "#5865F2", color: "#ffffff" },
  traffic: { background: "#f4f4f5", color: "#17110d" },
  shopee: { background: "#EE4D2D", color: "#ffffff" },
};

const SIZES = {
  sm: { tile: "size-7 rounded-lg", glyph: "size-3.5" },
  md: { tile: "size-9 rounded-xl", glyph: "size-4" },
  lg: { tile: "size-12 rounded-2xl", glyph: "size-5" },
};

/**
 * Rounded brand tile for a platform id, e.g. `<BrandIcon platform="facebook" />`.
 */
export function BrandIcon({ platform, size = "sm", className }) {
  const Glyph = GLYPHS[platform] ?? Globe;
  const tile = TILES[platform] ?? TILES.traffic;
  const scale = SIZES[size] ?? SIZES.sm;

  return (
    <span
      aria-hidden="true"
      style={{ background: tile.background, color: tile.color }}
      className={cn(
        "grid shrink-0 place-items-center",
        scale.tile,
        tile.ring && "ring-1 ring-white/25",
        className,
      )}
    >
      <Glyph className={scale.glyph} />
    </span>
  );
}
