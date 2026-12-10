/**
 * Visual assets.
 *
 * These are generated stand-ins so the layout can be built and reviewed at the
 * right aspect ratios. Swap each export for the real Figma export once the
 * source assets are provided — every consumer reads from this module.
 */

const ENDPOINT = "/api/ide/v1/text_to_image";

function asset(prompt, size) {
  return `${ENDPOINT}?prompt=${encodeURIComponent(prompt)}&image_size=${size}`;
}

/** Hero: confident operator in an orange blazer against a dark data backdrop. */
export const heroVisual = asset(
  "Editorial photograph of a confident smiling businesswoman in a bright orange blazer giving a double thumbs up, standing beside a floating analytics dashboard with orange bar charts, dark charcoal background with a glowing orange dotted world map, dramatic rim lighting, sharp focus, high detail, cinematic",
  "portrait_4_3",
);

/** Services showcase: the Facebook panel hero image. */
export const facebookServiceVisual = asset(
  "Editorial photograph of a smiling woman in an orange blazer holding a laptop, standing beside a large glossy blue Facebook logo disc, surrounded by orange 3D target and rocket illustrations, dark charcoal background, warm orange rim light, high detail, cinematic product photography",
  "landscape_4_3",
);

/** Services showcase: generic panel visual reused for the remaining platforms. */
export const platformServiceVisual = asset(
  "Bold 3D render of an orange and white rocket launching past a large orange archery target with an arrow in the bullseye, glossy orange geometric shapes, dark charcoal background with soft orange glow, isometric composition, studio lighting, high detail",
  "landscape_4_3",
);

/** Affiliate panel: operator on an orange backdrop with floating network icons. */
export const affiliateVisual = asset(
  "Editorial photograph of a cheerful businesswoman in an orange blazer giving a double thumbs up against a warm solid orange studio background, floating glossy 3D purple user-network icons beside her, high detail, cinematic product photography",
  "portrait_4_3",
);
