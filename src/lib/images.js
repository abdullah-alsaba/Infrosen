/**
 * Visual assets — the real Figma exports from `public/`.
 *
 * Every consumer reads from this module, so swapping artwork stays a
 * single-file change. Paths are absolute so they resolve from the site root.
 */

/* Hero — the operator standing behind the Inforisen panel. */
export const heroVisual = "/428_character.svg";

/* Services showcase visuals. */
export const facebookServiceVisual =
  "/freepik_i-want-this-character-happily-hold-a-laptop_0001_1.png";
export const platformServiceVisual = "/3d-target-with-arrow-precision-success-icon_1.png";

/* Affiliate panel. */
export const affiliateVisual = "/Character_2.png";

/* Feature card 3D icons, keyed by `features.items[].icon`. */
export const featureIcons = {
  api: "/27_api_integration_smm_panel.svg",
  mass: "/36_massorder_smm_panel.svg",
  drip: "/45_3d_refresh_clock_icon_ecommerce_update_concept_1.svg",
};

/* Advantage card 3D icons, keyed by `advantages.items[].icon`. */
export const advantageIcons = {
  coins: "/268_cost_effective_smm_services.svg",
  card: "/276_ten_methods_payment_system.svg",
  flame: "/284_order_start_in_1_minute.svg",
  clock: "/294_avg_response_under_5_minutes.svg",
  refund: "/302_refund_opportunity.svg",
  globe: "/310_country_specific_services.svg",
};

/* Testimonial author headshots, keyed by `testimonials.items[].avatar`. */
export const testimonialAvatars = {
  zinMinKhant: "/88_image.svg",
  emily: "/64_image.svg",
  daniel: "/112_image.svg",
  ayesha: "/64_image.svg",
  marcus: "/88_image.svg",
};

/* FAQ backdrop illustration. */
export const faqBackdrop = "/46_faq.svg";

/* Blog card artwork, keyed by `blog.items[].visual`. */
export const blogVisuals = {
  brain: "/41_card.svg",
  cubes: "/33_photo.svg",
  eth: "/42_img.svg",
};

/* Country flags, keyed by `countries.items[].id`. */
export const countryFlags = {
  usa: "/27_usa_1.svg",
  india: "/28_india_1.svg",
  bangladesh: "/29_bd_flag_2.svg",
  uk: "/30_england_1.svg",
};

/* Review platform wordmarks, keyed by `whyChooseUs.cards[].platform`. */
export const reviewWordmarks = {
  google: "/474_google_1_1_1.svg",
  facebook: "/533_facebook_5_1.svg",
};

/* Story section centre glyph. */
export const storyBitcoin = "/96_bxl_bitcoin_logo.svg";

/* Payment + gateway brand marks, keyed by method id. */
export const paymentLogos = {
  visa: "/73_visa.svg",
  mastercard: "/144_mastercard_modern_design__1.svg",
  amex: "/69_american_express.svg",
  unionpay: "/32_unionpay_1.svg",
  bkash: "/82_bkash.svg",
  nagad: "/96_nagad.svg",
  upay: "/79_upay.svg",
  citytouch: "/116_city_touch.svg",
  nexus: "/43_nexus_pay.svg",
  rocket: "/182_vecteezy_rocket_color_logo_mobile_banking_icon_68706013_1.svg",
  eps: "/129_eps.svg",
};
