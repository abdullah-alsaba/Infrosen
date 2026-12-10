/**
 * Landing page content.
 *
 * Copy taken from the Figma screens. Per-platform showcase copy is placeholder
 * wording that follows the Facebook entry's structure — replace it (or send the
 * matching frames) and nothing else needs to change.
 */

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Service", href: "#services" },
  { label: "API", href: "#api" },
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
  { label: "Blog", href: "#blog" },
];

export const hero = {
  eyebrow: "World's #1 SMM PANEL",
  title: ["World's Best and ", "Cheapest SMM Panel", " Services Provider"],
  lead: "4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K. Orders begin in 1 minute.",
  offer: "Special Offer: Deposit $100 and get a 5% Bonus instantly.",
};

export const achievements = {
  eyebrow: "Global Leader in SMM",
  title: "#1 Global Growth Platform",
  headline: "Join us today, and let's take your social media expertise to the next level!",
  body: "We started as a wholesale SMM panel built for resellers. We grew into a platform trusted by creators, agencies, and brands across 20+ countries, with one dashboard, fast delivery, and pricing that actually leaves room for profit.",
  cta: { label: "Get In Touch", href: "#contact" },
  stats: [
    { id: "active-users", icon: "users", label: "Total Active Users", value: "13,485" },
    { id: "services", icon: "target", label: "Total Services", value: "4,298" },
    { id: "users", icon: "user", label: "Total Users", value: "13,590" },
    { id: "orders", icon: "orders", label: "Total Orders", value: "13,90,199" },
    { id: "completed", icon: "package", label: "Total Completed Orders", value: "11,09,869" },
    { id: "tickets", icon: "ticket", label: "Total Ticket", value: "10,561" },
  ],
  priceCta: { label: "Starting Prices", href: "#services" },
};

export const services = {
  eyebrow: "SMM Panel Services",
  title: ["Our Affordable ", "SMM Panel Services", " for Your Brand Success"],
  body: "Our social media marketing panel services cover every major platform at prices starting at $0.01. Resellers, creators, and businesses use our panel to grow their follower base, increase engagement, and drive conversions without overspending on social media marketing.",
  cta: { label: "View More Services & Prices", href: "#services" },
  platforms: [
    {
      id: "facebook",
      name: "Facebook",
      title: "Best SMM Panel for Facebook",
      body: "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
    },
    {
      id: "instagram",
      name: "Instagram",
      title: "Best SMM Panel for Instagram",
      body: "Use our Instagram SMM panel to grow followers, likes, views, and story engagement at prices that leave room for reselling. Delivery spreads naturally so your profile keeps momentum when it matters most.",
    },
    {
      id: "youtube",
      name: "YouTube",
      title: "Best SMM Panel for YouTube",
      body: "Use our YouTube SMM panel to grow watch time, subscribers, likes, and views across long form videos, Shorts, and live streams. Choose a provider that protects your channel and keeps growth consistent.",
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      title: "Best SMM Panel for LinkedIn",
      body: "Use our LinkedIn SMM panel to build authority with followers, post likes, comments, and connection requests. Ideal for founders, agencies, and B2B teams that need credible social proof.",
    },
    {
      id: "x",
      name: "X (Twitter)",
      title: "Best SMM Panel for X",
      body: "Use our X SMM panel to increase impressions, reposts, likes, and followers. Start campaigns instantly and keep your posts visible during launches, drops, and announcements.",
    },
    {
      id: "tiktok",
      name: "TikTok",
      title: "Best SMM Panel for TikTok",
      body: "Use our TikTok SMM panel to scale views, likes, shares, and followers with fast, drip fed delivery. Built for creators pushing a new sound, trend, or product drop.",
    },
    {
      id: "telegram",
      name: "Telegram",
      title: "Best SMM Panel for Telegram",
      body: "Use our Telegram SMM panel to grow channel members and post views with stable, non drop delivery. Perfect for communities, broadcasts, and private groups that need healthy numbers.",
    },
    {
      id: "spotify",
      name: "Spotify",
      title: "Best SMM Panel for Spotify",
      body: "Use our Spotify SMM panel to increase plays, monthly listeners, followers, and playlist placements. Delivery is spread over time so every release keeps looking organic.",
    },
    {
      id: "soundcloud",
      name: "Sound Cloud",
      title: "Best SMM Panel for Sound Cloud",
      body: "Use our Sound Cloud SMM panel to push plays, likes, reposts, and followers. A reliable way for producers and labels to get new tracks noticed early.",
    },
    {
      id: "threads",
      name: "Threads",
      title: "Best SMM Panel for Threads",
      body: "Use our Threads SMM panel to grow followers, likes, and reposts with quick start times. Keep your text first content in front of new audiences every day.",
    },
    {
      id: "discord",
      name: "Discord",
      title: "Best SMM Panel for Discord",
      body: "Use our Discord SMM panel to add server members and boost online counts. Built for communities that need an active lobby before a launch.",
    },
    {
      id: "traffic",
      name: "Traffic",
      title: "Best SMM Panel for Website Traffic",
      body: "Use our traffic panel to send targeted visits from search, social, and direct sources. Control volume, geography, and delivery speed from a single dashboard.",
    },
    {
      id: "shopee",
      name: "Shopee",
      title: "Best SMM Panel for Shopee",
      body: "Use our Shopee SMM panel to increase product views, favourites, and shop followers. Built for sellers who want listings to rank and convert faster.",
    },
  ],
};

export const steps = {
  eyebrow: "How does SMM Panel Work?",
  title: ["Want To Start Placing Orders On Our Panel?", "Follow These Easy Steps."],
  items: [
    {
      id: "sign-up",
      numeral: "I",
      title: "Sign Up",
      body: "Sign up with your email in under 2 minutes. No verification delays, no setup fees.",
      cta: { label: "Sign Up Now", href: "#sign-up", icon: "lock" },
    },
    {
      id: "add-funds",
      numeral: "II",
      title: "Add Funds",
      body: "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.",
      cta: { label: "Check Payment Methods", href: "#payments", variant: "accent" },
    },
    {
      id: "browse-services",
      numeral: "III",
      title: "Browse Our Services",
      body: "4,562+ services across 12 platforms — find the right service for your campaign.",
      cta: { label: "Check Our Service", href: "#services", variant: "accent" },
    },
    {
      id: "place-order",
      numeral: "IV",
      title: "Place Your Order",
      body: "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.",
      cta: { label: "Sign Up Now", href: "#sign-up", variant: "accent" },
    },
    {
      id: "get-result",
      numeral: "V",
      title: "Get Result",
      body: "Small orders start within 1 minute. Track live delivery status directly from your dashboard.",
      cta: { label: "Sign Up Now", href: "#sign-up", variant: "accent" },
    },
  ],
};

export const story = {
  eyebrow: "SMM Panel Services Provider",
  title: ["The Story Behind ", "Inforisen"],
  paragraphs: [
    "Inforisen started in 2020 after our founder experienced overpriced panels, frequent scams, slow delivery, and poor refunds firsthand. So we built what the market was missing.",
    "Today, a team of 10 runs the platform 24/7, delivering 2.4M+ orders across 20+ countries, including the USA, UK, India, Thailand, Philippines, and Nigeria. We never ask for your password or bank details. Our Trade License is publicly listed, and every transaction runs through verified payment gateways.",
    "We exist because resellers, creators, and businesses deserve a panel they can actually trust.",
  ],
  cta: { label: "Sign Up for Free", href: "#sign-up", icon: "lock" },
};

export const features = {
  eyebrow: "Key Features",
  title: ["Key Features of ", "Our SMM Panel"],
  body: "From API integration to drip-feed control, every feature in our SMM panel is built to give resellers, creators, and agencies full control over how their orders run.",
  items: [
    {
      id: "api-integration",
      icon: "api",
      title: "API Integration",
      body: "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.",
    },
    {
      id: "mass-order",
      icon: "mass",
      title: "Mass Order",
      body: "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign, the more you save.",
    },
    {
      id: "drip-feed",
      icon: "drip",
      title: "Drip Feed System",
      body: "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
    },
  ],
};

export const payments = {
  eyebrow: "Payment Methods",
  title: ["10+ Payment Methods ", "Available"],
  subtitle: "For International User and Local Users",
  body: "Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL Nexus, and MeghnaPlay — all accepted. Every transaction is verified through Pay Station and EPS gateways.",
  cta: { label: "Create An Account", href: "#sign-up" },
  methods: [
    { id: "amex", label: "American Express", kind: "icon" },
    { id: "mastercard", label: "Mastercard", kind: "icon" },
    { id: "visa", label: "Visa", kind: "icon" },
    { id: "unionpay", label: "UnionPay", kind: "text", tone: "#e21836" },
    { id: "bkash", label: "bKash", kind: "text", tone: "#e2136e" },
    { id: "nagad", label: "Nagad", kind: "text", tone: "#e2231a" },
    { id: "upay", label: "Upay", kind: "text", tone: "#0f5fb0" },
    { id: "rocket", label: "Rocket", kind: "text", tone: "#8c3494" },
    { id: "tap", label: "Tap", kind: "text", tone: "#0f9d58" },
  ],
};
