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
  cta: { label: "Get Started", href: "#sign-up" },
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

export const affiliate = {
  eyebrow: "Affiliate & Child Panel",
  title: ["Want To Earn Money With ", "Affiliate & Child Panel In Bangladesh?"],
  body: "If you're interested in partnering with us and starting to earn through our Affiliate or Child Panel program, this is the perfect opportunity for you. We provide high profit margins, a private child panel setup, and a super easy earning system — even if you have no technical skills.",
  note: "Contact Us Now & Start Earning Instantly (Limited Offer).",
  cta: { label: "Sign Up for Free", href: "#sign-up", icon: "lock" },
};

export const whyChooseUs = {
  eyebrow: "Why Choose Us",
  title: "Why Users Choose Us?",
  cards: [
    { id: "google", platform: "google", name: "Google", rating: 5 },
    { id: "trustpilot", platform: "trustpilot", name: "Trustpilot", rating: 5 },
    { id: "facebook", platform: "facebook", name: "Facebook", rating: 5 },
  ],
};

export const benefit = {
  eyebrow: "Who can benefit",
  title: ["", "Who Can Benefit", " From Our SMM Services?"],
  body: "From solo creators to large agencies, our panel serves anyone who needs faster, more reliable social media growth at a price that makes sense for their budget.",
  cta: { label: "Don't Wait", href: "#sign-up" },
  items: [
    {
      id: "agencies",
      title: "Digital Marketing Agencies",
      body: "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.",
    },
    {
      id: "ecommerce",
      title: "E-commerce & Local Businesses",
      body: "E-commerce and local businesses use our panel to lift product views, shop follows, and listing engagement. Keep every storefront and social page active without hiring an agency or waiting on ad approvals.",
    },
    {
      id: "creators",
      title: "Influencers & Content Creators",
      body: "Creators use our panel to stay consistent between uploads, grow followers, and keep engagement healthy. Fast start times mean a new post never sits quiet for long.",
    },
    {
      id: "musicians",
      title: "Musicians & Artists",
      body: "Musicians and artists use our panel to push plays, listeners, and followers across Spotify, SoundCloud, and YouTube, so a new release reaches the charts with momentum behind it.",
    },
    {
      id: "startups",
      title: "Startups & New Brands",
      body: "New brands use our panel to build credible social proof from day one. Warm up launch posts, grow the follower base, and look established before the first big spend.",
    },
    {
      id: "nonprofits",
      title: "Non-Profits & Event Organisers",
      body: "Non-profits and event organisers use our panel to spread a message and fill seats. Grow reach across platforms so fundraisers and campaigns find the audience they need.",
    },
  ],
};

export const advantages = {
  eyebrow: "The key Power",
  title: ["Advantages of Using ", "Our Top SMM Panels Services"],
  body: "Every order you place on our premium SMM panel comes backed by quality delivery, competitive pricing, and support that keeps your campaigns running without interruption.",
  cta: { label: "Buy Now", href: "#services" },
  items: [
    {
      id: "cost-effective",
      icon: "coins",
      title: "Cost-Effective SMM Services (From $0.01)",
      body: "You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.",
    },
    {
      id: "payment-systems",
      icon: "card",
      title: "10+ methods Payment Systems",
      body: "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.",
    },
    {
      id: "fast-start",
      icon: "flame",
      title: "Orders start in 1 minute",
      body: "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.",
    },
    {
      id: "support",
      icon: "clock",
      title: "Avg response under 5 minutes (24/7 Support)",
      body: "Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.",
    },
    {
      id: "refund",
      icon: "refund",
      title: "Refund Opportunity",
      body: "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.",
    },
    {
      id: "country",
      icon: "globe",
      title: "Country-Specific Services",
      body: "Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.",
    },
  ],
};

export const testimonials = {
  eyebrow: "Testimonial",
  title: ["Client feedback on our ", "Cheap SMM Panel Services"],
  body: "Nothing speaks louder than the voices of satisfied customers. At Inforisen, we pride ourselves on the positive impacts we've made on our clients.",
  items: [
    {
      id: "zin-min-khant",
      name: "Zin Min Khant",
      role: "Business Owner",
      rating: 5,
      avatar: "zinMinKhant",
      quote: "I've been using Inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    },
    {
      id: "emily",
      name: "Emily Carter",
      role: "Social Media Influencer",
      rating: 5,
      avatar: "emily",
      quote: "Orders start within a minute, every single time. I schedule a campaign before a post goes live and the numbers are already moving by the time I check back. It is the only panel I recommend to other creators now.",
    },
    {
      id: "daniel",
      name: "Daniel Okoye",
      role: "E-commerce Seller",
      rating: 5,
      avatar: "daniel",
      quote: "Bulk ordering across five client stores used to eat my whole afternoon. With mass order and the API, everything is submitted in one go at wholesale pricing, and my margins have never looked better.",
    },
    {
      id: "ayesha",
      name: "Ayesha Rahman",
      role: "Agency Founder",
      rating: 5,
      avatar: "ayesha",
      quote: "Deposits are instant, support replies in minutes, and refunds land in my balance without an argument. Those three things alone make running an agency on Inforisen completely painless.",
    },
    {
      id: "marcus",
      name: "Marcus Lee",
      role: "Content Creator",
      rating: 5,
      avatar: "marcus",
      quote: "The drip feed system is what sold me. Delivery is spread so naturally that my growth looks completely organic, and I have never had a single order flagged on any platform.",
    },
  ],
};

export const countries = {
  eyebrow: "SMM Panel Provider",
  title: ["Best SMM Panel Provider ", "By Countries"],
  body: "The best SMM panel provider by country varies based on specific needs and preferences, but several stand out in key regions",
  note: {
    lead: "These providers excel in their respective countries by offering tailored solutions, understanding local dynamics, and delivering results that meet the unique needs of businesses and individuals in the ",
    highlight: "UK, USA, India, and Bangladesh",
    tail: ".",
  },
  flags: ["usa", "india", "bangladesh", "uk"],
  items: [
    {
      id: "usa",
      title: "Best SMM Panel in the USA",
      body: "YouTube dominates social media growth in the US market. Inforisen covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.",
    },
    {
      id: "india",
      title: "Best SMM Panel in India",
      body: "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. Inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
    },
    {
      id: "bangladesh",
      title: "Best SMM Panel in Bangladesh",
      body: "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.",
    },
    {
      id: "uk",
      title: "Best SMM Panel in the UK",
      body: "Facebook remains the dominant platform for UK businesses and brands. Inforisen provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.",
    },
  ],
};

export const faq = {
  eyebrow: "Frequently Asked Question",
  title: ["Most Asked Questions ", "On Our SMM Panel"],
  body: "See our replies to some of the most asked questions about SMM panels.",
  cta: { label: "Contact Us", href: "#contact" },
  items: [
    {
      id: "what-is",
      title: "What is an SMM panel?",
      body: "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.",
    },
    {
      id: "account-safety",
      title: "Is my account safe? Do you need my password?",
      body: "We never ask for your password, two-factor codes, or bank details. Every order runs against your public profile link using the platform's own interfaces, so nothing about your login is ever exposed to us. Your account stays entirely in your control at all times.",
    },
    {
      id: "delivery-speed",
      title: "How fast does delivery start?",
      body: "Most services start within 1 minute of placement, and the exact start time is listed on every service page before you order. Larger or drip-fed orders spread delivery over a longer window so growth still looks natural.",
    },
    {
      id: "refills",
      title: "Do you offer refills?",
      body: "Yes. Services marked with a refill guarantee can be topped up free of charge if the count drops inside the coverage window. Submit a refill request straight from your order history and we handle the rest.",
    },
    {
      id: "refund",
      title: "Can I get a refund?",
      body: "If an order fails, delivers partially, or you cannot find a working service for your requirement, you are eligible for a refund. Send the request from the dashboard or contact support, and the amount is credited back to your panel balance within 12 hours.",
    },
    {
      id: "drip-feed",
      title: "What is drip feed delivery?",
      body: "Drip feed splits a single order into smaller batches that are delivered gradually over time instead of all at once. It keeps growth looking organic and avoids sudden spikes that could draw attention to your account.",
    },
    {
      id: "minimum-order",
      title: "What is the minimum order?",
      body: "Our services start at $0.01 per 1,000 units with a minimum order of 100 units. That means you can test any service on the panel for a few cents before committing to a larger campaign.",
    },
  ],
};

export const blog = {
  eyebrow: "Our Blogs",
  title: ["Recently Posted ", "Blog"],
  body: "This section addresses frequently asked questions to help you better understand our services, times, and how we deliver consistent, high-quality results.",
  cta: { label: "View Our All Blog Post", href: "#blog" },
  readMore: "Read More",
  items: [
    {
      id: "what-is-smm-panel",
      date: "Sunday, 08 Mar 2026",
      category: "Smm Panel",
      visual: "brain",
      title: "What is SMM Panel? Why SMM Panels are important in 2024?",
      excerpt:
        "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a...",
    },
    {
      id: "tiktok-thailand",
      date: "Sunday, 08 Mar 2026",
      category: "Marketing",
      visual: "cubes",
      title: "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from",
      excerpt:
        "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments...",
    },
    {
      id: "facebook-bangladesh",
      date: "Sunday, 08 Mar 2026",
      category: "Smm Panel",
      visual: "eth",
      title: "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
      excerpt:
        "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...",
    },
  ],
};

export const gateways = [
  {
    id: "paystation",
    prefix: "Verified by",
    prefixTone: "#e5e5e5",
    name: "Pay station",
    nameTone: "#8b5cf6",
    methods: [
      "visa",
      "mastercard",
      "amex",
      "unionpay",
      "bkash",
      "nagad",
      "upay",
      "beng",
      "ok",
      "tap",
      "islamicwallet",
      "cellfin",
      "mtb",
      "citytouch",
      "dmoney",
      "mcash",
    ],
  },
  {
    id: "eps",
    prefix: "Pay With",
    prefixTone: "#22c55e",
    name: "EPS",
    nameTone: "#e11d48",
    methods: [
      "visa",
      "mastercard",
      "amex",
      "nexus",
      "unionpay",
      "citytouch",
      "ok",
      "bank",
      "tap",
      "meghnapay",
      "nagad",
      "mcash",
      "beng",
      "cellfin",
    ],
  },
];

export const footer = {
  blurb:
    "We are the World's best and cheapest wholesale SMM Panel services provider. All of our panels are cost-effective and genuine, with no bots or fake content.",
  socialLabel: "Follow Us On Social Media",
  socials: ["facebook", "instagram", "linkedin", "x", "telegram", "tiktok"],
  columns: [
    {
      id: "address",
      title: "Address",
      body: "Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh",
      emailLabel: "Email",
      email: "info@dummy.com",
    },
    {
      id: "quick-links",
      title: "Quick Links",
      links: [
        { label: "Home", href: "#home" },
        { label: "Services", href: "#services" },
        { label: "Sign Up", href: "#sign-up" },
      ],
    },
    {
      id: "help",
      title: "Help",
      links: [
        { label: "API", href: "#api" },
        { label: "Payment Method", href: "#payments" },
        { label: "Blog", href: "#blog" },
        { label: "Tutorial Video", href: "#tutorial" },
      ],
    },
    {
      id: "our-services",
      title: "Our Services",
      links: [
        { label: "Facebook SMM Panel", href: "#services" },
        { label: "Youtube SMM Channel", href: "#services" },
        { label: "TikTok SMM Channel", href: "#services" },
        { label: "X(Twitter) SMM Channel", href: "#services" },
        { label: "Telegram SMM Channel", href: "#services" },
        { label: "Spotify SMM Channel", href: "#services" },
      ],
    },
    {
      id: "service-area",
      title: "Service Area",
      links: [
        { label: "SMM Panel BD", href: "#countries" },
        { label: "SMM Panel UK", href: "#countries" },
        { label: "SMM Panel India", href: "#countries" },
        { label: "SMM Panel Indonesia", href: "#countries" },
        { label: "SMM Panel Thailand", href: "#countries" },
        { label: "SMM Panel Pakistan", href: "#countries" },
      ],
    },
  ],
  copyright: "© Copyright 2026 Inforisen | Owned and Operated by IT-ORM | Trade License (TRAD/CHTG/001212/2025)",
  legal: [
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Terms & Conditions", href: "#terms" },
  ],
  wordmark: "Inforisen",
};
