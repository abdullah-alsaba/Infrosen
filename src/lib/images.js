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

/** Testimonial author headshots, keyed by the id used in `testimonials.items`. */
export const testimonialAvatars = {
  zinMinKhant: asset(
    "Studio headshot portrait of a smiling young Southeast Asian man with short black hair wearing a white shirt, warm orange circular backdrop, soft studio lighting, sharp focus, high detail",
    "square",
  ),
  emily: asset(
    "Studio headshot portrait of a smiling young woman with long dark hair wearing a mustard yellow sweater, warm orange circular backdrop, soft studio lighting, sharp focus, high detail",
    "square",
  ),
  daniel: asset(
    "Studio headshot portrait of a confident Black man with a short beard wearing a dark grey shirt, warm orange circular backdrop, soft studio lighting, sharp focus, high detail",
    "square",
  ),
  ayesha: asset(
    "Studio headshot portrait of a smiling South Asian woman wearing a hijab and a teal blouse, warm orange circular backdrop, soft studio lighting, sharp focus, high detail",
    "square",
  ),
  marcus: asset(
    "Studio headshot portrait of a smiling Asian man with wavy hair wearing a black t-shirt, warm orange circular backdrop, soft studio lighting, sharp focus, high detail",
    "square",
  ),
};

/** FAQ backdrop: dark, moody hero illustration sitting behind the accordion. */
export const faqBackdrop = asset(
  "Dark moody cinematic illustration of a masked hero in a black tactical suit standing with arms crossed, deep teal and crimson rim lighting, floating particles, near-black background, wide composition, high detail",
  "landscape_16_9",
);

/** Blog card artwork, keyed by the id used in `blog.items`. */
export const blogVisuals = {
  brain: asset(
    "3D render of a glossy purple human brain floating on a soft violet and lilac gradient background, minimal studio lighting, pastel colour grade, high detail",
    "landscape_4_3",
  ),
  cubes: asset(
    "3D render of three glossy pastel pink and mauve geometric cubes arranged in a row on a soft lavender gradient background, minimal studio lighting, high detail",
    "landscape_4_3",
  ),
  eth: asset(
    "3D render of a glossy iridescent Ethereum crystal logo floating above a dark purple and blue gradient horizon, neon glow, minimal studio lighting, high detail",
    "landscape_4_3",
  ),
};
