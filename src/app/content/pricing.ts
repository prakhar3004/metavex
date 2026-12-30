export interface StartingPriceItem {
  slug: string;
  name: string;
  fee: string;
  standardFee?: string;
  unit: string;
  scope: string;
  time: string;
  marketRange: string;
  whyThisRate: string;
}

export interface RatePackage {
  name: string;
  subtitle: string;
  fee: string;
  standardFee?: string;
  unit: string;
  saving?: string;
  recommended?: boolean;
  badge?: string;
  features: readonly string[];
  delivery: string;
  market: string;
  revisions?: string;
  warranty?: string;
}

export interface RateLineItem {
  name: string;
  detail: string;
  delivery: string;
  market: string;
  fee: string;
  unit: string;
  standardFee?: string;
}

export interface BundlePackage {
  name: string;
  bestFor: string;
  badge?: string;
  setupItems: readonly { label: string; standard: string }[];
  setupStandard: string;
  setupPrice: string;
  setupSaving: string;
  monthlyItems: readonly { label: string; standard: string }[];
  monthlyStandard?: string;
  monthlyPrice: string;
  monthlyNote: string;
}

export const LAUNCH_OFFER = {
  edition: 'Rate Card 2027 · Launch Edition',
  validTill: '31 March 2027',
  standardFrom: '1 April 2027',
  slots: 'First 10 founding clients',
  discountSummary: 'Up to ~26% off standard rates',
  auditLabel: 'Free 30-minute growth audit',
  proposalTurnaround: 'Written action list and fixed-price proposal within 48 hours',
  gstNote: 'All prices are in Indian rupees (₹), excluding GST. 18% GST is added where applicable.',
  referralNote: 'Refer a business: earn 5% additional discount per verified referral on your next eligible invoice (up to 4 referrals / 20% max per invoice), or ₹2,500 reward on signed projects above ₹25,000 — one benefit per referral.'
} as const;

export const REFERRAL_OFFER = {
  badge: 'Referral Offer',
  discount: '5% Additional Off / Referral',
  headline: 'Refer a Business, Get 5% Additional Discount Each Time',
  summary: 'For every business you refer that signs up and clears their first payment, you get an extra 5% discount on your next eligible YourGrowth service fee or invoice (capped at 4 referrals / 20% per invoice; extra referrals carry forward).',
  terms: 'One benefit per verified referral: choose either 5% additional discount OR the ₹2,500 cash reward (for projects above ₹25,000). No self-referrals. Applies to YourGrowth service fees only — excludes GST (18% where applicable), ad spend, hosting, domains, software/BSP licences and shoot travel/actual costs.'
} as const;

export const NEW_YEAR_OFFER = {
  badge: 'New Year 2027 Offer',
  discount: '20% OFF',
  code: 'NEWYEAR2027',
  validTill: '10 January 2027',
  headline: 'Start 2027 With 20% Off Standard Prices',
  summary: 'Apply code NEWYEAR2027 on eligible one-time projects (websites, online stores, WhatsApp bots, CRM & automation) or the first month of an eligible monthly retainer.',
  terms: 'Valid for new enquiries booked by 10 January 2027. Non-stackable with Founding-Client Launch Rates, website bonuses or bundle discounts — whichever single offer gives the lower price applies. Excludes GST (18% where applicable), ad spend, hosting, domains, BSP/software licences and shoot travel/actual costs.'
} as const;

export const STARTING_PRICES: readonly StartingPriceItem[] = [
  {
    slug: 'website-development',
    name: 'Websites & online stores',
    fee: '₹9,999',
    standardFee: '₹13,499',
    unit: 'one-time (One-Page)',
    scope: 'One-Page Website in 7 days (up to 6 sections, mobile-first, form, WhatsApp, Maps & basic SEO). 5-page Starter from ₹26,999; Growth CMS from ₹46,999.',
    time: '7 days (One-Page) · 2–3 weeks (5-page)',
    marketRange: '₹8k–₹60k (One-Page) · ₹15k–₹60k (5-page)',
    whyThisRate: 'Covers mobile-first engineering, spam-protected form, WhatsApp routing, metadata, SSL handover and a 15–60 day bug-fix warranty — closer to freelancer rates while keeping written scope and full ownership.'
  },
  {
    slug: 'meta-ads',
    name: 'Meta Ads management',
    fee: '₹8,999',
    unit: 'per month + ad spend',
    scope: 'Ads Starter: up to ₹50,000/mo spend, 1–2 campaigns, 2 ad creatives/mo, weekly optimisation, Sheet sync and monthly report. Ads Growth ₹17,999/mo; Scale 10% (min ₹24,999/mo).',
    time: '3–5 days setup',
    marketRange: '₹5k–₹30k/mo (Starter) · ₹15k–₹60k/mo (Growth)',
    whyThisRate: 'Fee scales with managed budget, campaign count, creative variations and optimisation cadence. Ad spend is paid directly to Meta with zero agency markup.'
  },
  {
    slug: 'whatsapp-automation',
    name: 'WhatsApp marketing & bots',
    fee: '₹2,999',
    unit: 'one-time (App setup)',
    scope: 'WhatsApp Business App setup (catalogue, quick replies, labels, 30-min training). API FAQ Bot ₹11,999; Booking Bot ₹21,999; AI WhatsApp Assistant from ₹59,999.',
    time: '1–2 days (Setup) · 1–3 weeks (Bots)',
    marketRange: '₹2k–₹5k (Setup) · ₹10k–₹40k (Bots)',
    whyThisRate: 'Separates simple Business App setup from API/BSP workflow engineering, slot logic, reminder templates and Hinglish AI guardrails so you only pay for the complexity you need.'
  },
  {
    slug: 'social-media-content',
    name: 'Social media & content',
    fee: '₹13,499',
    standardFee: '₹15,999',
    unit: 'per month',
    scope: 'Social Starter: 12 posts/mo (8 designs + 4 Reels from your clips), captions, hashtags, scheduling and monthly report. Launch price locked for 6 months.',
    time: 'Ongoing monthly calendar',
    marketRange: '₹10k–₹25k/mo (Starter) · ₹25k–₹70k/mo (Growth)',
    whyThisRate: 'Covers planning, design, editing, copy and scheduling. Higher tiers add professional shoots, scripted Reels, stories and weekday replies — labour-intensive work priced below typical agency retainers.'
  },
  {
    slug: 'business-automation',
    name: 'Automation, CRM & AI',
    fee: '₹9,999',
    standardFee: '₹11,999',
    unit: 'one-time',
    scope: 'Zoho CRM basic setup from ₹9,999 or Lead Capture Workflow (form/ads/WhatsApp → Sheet + alerts) at ₹11,999. 3-workflow bundle ₹31,999; Website AI chatbot ₹18,999.',
    time: '5–7 days (Basic) · 2–3 weeks (Bundle)',
    marketRange: '₹10k–₹25k (CRM basic) · ₹15k–₹50k (Workflow)',
    whyThisRate: 'Reflects cross-tool integration, deduplication, error alerts, testing with real edge cases and written handover — priced to save manual team hours without agency overhead.'
  }
];

export const PRICING_PRINCIPLES = [
  { title: 'Fixed price, in writing', text: 'Your proposal lists every deliverable and the final price. It changes only if you change the scope in writing.' },
  { title: 'You own everything', text: 'Domain, website code, ad accounts, pages, WhatsApp number and CRM stay in your name from day one.' },
  { title: 'Talk to the builder', text: 'No account managers or hand-offs. You speak directly with the developer and marketer doing the work.' },
  { title: 'Zero markup on running costs', text: 'Hosting, domains, ad spend, WhatsApp BSP and software fees are paid directly by you at actual provider prices.' },
  { title: 'Pay in milestones', text: 'Projects up to ₹30,000 use 50 / 50. Larger projects above ₹30,000 use 40 / 40 / 20. Monthly plans bill in advance.' },
  { title: 'Market-checked rates', text: 'Every rate was benchmarked against published Indian freelancer and agency rate cards (Dec 2026) so you see the exact spread.' }
] as const;

export const MARKET_POSITIONING = [
  { row: 'Typical price level', freelancer: 'Lowest', agency: 'Highest', yourgrowth: 'Close to freelancer (at launch)' },
  { row: 'Written scope & fixed price', freelancer: 'Rarely', agency: 'Yes', yourgrowth: 'Always' },
  { row: 'Website + ads + WhatsApp + automation', freelancer: 'Usually one skill', agency: 'Yes', yourgrowth: 'Yes' },
  { row: 'Who you talk to', freelancer: 'The freelancer', agency: 'Account manager', yourgrowth: 'The person building it' },
  { row: 'Accounts in your name', freelancer: 'Varies', agency: 'Often the agency’s', yourgrowth: 'Always yours' },
  { row: 'Support after launch', freelancer: 'Ad hoc', agency: 'Contract', yourgrowth: 'Care plans from ₹2,999/mo' }
] as const;

export const MARKET_COMPARISON = [
  { service: 'One-page website', freelancers: '₹4,800–₹10k (listing sites)', agencies: '₹15k–₹60k', yourgrowth: '₹9,999' },
  { service: 'Business website (5–10 pages)', freelancers: '₹15k–₹40k', agencies: '₹40k–₹1.5L (established ₹60k–₹2.5L)', yourgrowth: '₹26,999 / ₹46,999' },
  { service: 'Online store', freelancers: '₹35k–₹85k', agencies: '₹85k–₹3L', yourgrowth: '₹49,999 / ₹1,34,999' },
  { service: 'Website maintenance / month', freelancers: '₹2k–₹5k ‡', agencies: '₹5k–₹25k', yourgrowth: '₹2,999–₹18,999' },
  { service: 'Meta Ads management / month', freelancers: '₹5k–₹15k', agencies: '₹8k–₹40k or 10–20% of spend', yourgrowth: '₹8,999 / ₹17,999 / 10%' },
  { service: 'Social media management / month', freelancers: '₹8k–₹15k', agencies: '₹15k–₹35k std · ₹25k–₹70k growth', yourgrowth: '₹13,499 / ₹29,999 / ₹71,999' },
  { service: 'Reel editing, per Reel', freelancers: '₹800–₹2k ‡', agencies: '₹2k–₹6k', yourgrowth: '₹1,999 / ₹3,499' },
  { service: 'WhatsApp chatbot setup', freelancers: '₹10k–₹25k', agencies: '₹15k–₹60k', yourgrowth: '₹11,999–₹21,999' },
  { service: 'Zoho CRM implementation', freelancers: '₹10k–₹25k', agencies: '₹25k–₹1.5L', yourgrowth: '₹9,999–₹54,999' },
  { service: 'Developer time, per hour', freelancers: '₹500–₹1,500 (mid-level)', agencies: 'Up to ₹5,000', yourgrowth: '₹1,250' },
  { service: 'Full marketing package / month', freelancers: '—', agencies: '₹10k–₹25k starter · ₹25k–₹60k growth', yourgrowth: '₹30,999 (Lead Gen bundle)' }
] as const;

export const MARKET_SOURCES = [
  { topic: 'Website build ranges', sources: 'nuwizo.com · neweb.ai · brixial.net · gitinfosys.com · zethic.com · hostinger.com/in' },
  { topic: 'Feature add-ons', sources: 'glamark.in · ciphercup.com · digitalfixaters.com · spideryweb.com · gotoclan.com' },
  { topic: 'E-commerce & Shopify', sources: 'hostinger.com/in · buildbyravirai.com · abbacustechnologies.com · shopify.com/in/pricing' },
  { topic: 'Maintenance / AMC', sources: 'upgrowth.in · noirandblanco.com · codingclave.com' },
  { topic: 'Meta Ads fees', sources: 'townmedialabs.com · internetmavens.com · ibact.digital · nmnvisuals.com' },
  { topic: 'Social media & agency bands', sources: 'nicodigital.com · lapaone.com · upgrowth.in · digitalberries.co.in · owntechnologies.in · firstthought.in · socialorange.in' },
  { topic: 'Reels & shoot rates', sources: '2026 editor rate guides · freelancer.in bids · DOP day-rate guides · IndiaMART' },
  { topic: 'WhatsApp bots & BSP plans', sources: 'amwhiz.com · sagemedia.in · ideiosoft.com · medkon.in · AiSensy / Interakt / Wati pricing' },
  { topic: 'Zoho CRM & automation', sources: 'zoho.com (INR) · codroiditlabs.com · aaxonix.com · letsautomation.com · avokaraai.com' },
  { topic: 'Freelancer & dev rates', sources: 'dev.to city-rate guide · secondtalent.com · xflowpay.com · upwork.com' },
  { topic: 'Hosting, domains & payments', sources: 'Hostinger India price pages · razorpay.com · IndiaMART / ExportersIndia listings' }
] as const;

export const WEBSITE_PACKAGES: readonly RatePackage[] = [
  {
    name: 'One-Page Website',
    subtitle: 'Go live in 7 days',
    fee: '₹9,999',
    standardFee: '₹13,499',
    saving: 'Save ₹3,500',
    unit: 'one-time',
    features: ['1 long scrolling page, up to 6 sections', 'Mobile-first conversion layout', 'Contact form + WhatsApp button', 'Google Maps & basic SEO', '1 revision round · 15-day bug-fix warranty'],
    delivery: '7 days',
    market: '₹8k–₹60k',
    revisions: '1 round',
    warranty: '15 days'
  },
  {
    name: 'Starter Website',
    subtitle: 'Small businesses & consultants',
    fee: '₹26,999',
    standardFee: '₹34,999',
    saving: 'Save ₹8,000',
    unit: 'one-time',
    features: ['Up to 5 pages', 'Custom-styled design', 'Contact form + WhatsApp button', 'Google Maps & basic SEO', '2 revision rounds · 30-day bug-fix warranty'],
    delivery: '2–3 weeks',
    market: '₹15k–₹60k',
    revisions: '2 rounds',
    warranty: '30 days'
  },
  {
    name: 'Growth Website',
    subtitle: 'Lead-generation businesses',
    fee: '₹46,999',
    standardFee: '₹59,999',
    saving: 'Save ₹13,000',
    unit: 'one-time',
    recommended: true,
    badge: 'Recommended',
    features: ['Up to 10 pages', 'Custom design + editable CMS', 'Blog + SEO foundation', 'GA4 + Meta Pixel tracking', '2 revision rounds · 30-day bug-fix warranty'],
    delivery: '3–5 weeks',
    market: '₹40k–₹1.5L',
    revisions: '2 rounds',
    warranty: '30 days'
  },
  {
    name: 'Premium Website',
    subtitle: 'Brands that need to stand out',
    fee: '₹1,09,999',
    standardFee: '₹1,34,999',
    saving: 'Save ₹25,000',
    unit: 'one-time',
    features: ['Up to 20 pages', 'Bespoke UI design + motion', 'Full CMS with user roles', 'Advanced SEO + schema', 'Pixel + Conversions API · 60-day warranty'],
    delivery: '6–10 weeks',
    market: '₹1.5L–₹5L',
    revisions: '3 rounds',
    warranty: '60 days'
  }
];

export const STORE_PACKAGES: readonly RatePackage[] = [
  {
    name: 'Store Starter',
    subtitle: 'First online store',
    fee: '₹49,999',
    standardFee: '₹64,999',
    saving: 'Save ₹15,000',
    unit: 'one-time',
    features: ['Shopify or WooCommerce', 'Up to 50 products uploaded', 'UPI, cards & COD setup', 'Shipping & GST configuration', 'Order emails + WhatsApp alerts'],
    delivery: '3–4 weeks',
    market: '₹35k–₹1.5L'
  },
  {
    name: 'Store Pro',
    subtitle: 'Growing D2C brands',
    fee: '₹1,34,999',
    standardFee: '₹1,59,999',
    saving: 'Save ₹25,000',
    unit: 'one-time',
    recommended: true,
    badge: 'Recommended',
    features: ['Up to 300 products', 'Premium custom theme', 'Filters, reviews & wishlists', 'Abandoned-cart recovery', 'Pixel + catalogue for ads'],
    delivery: '6–8 weeks',
    market: '₹85k–₹3L'
  },
  {
    name: 'Website Revamp',
    subtitle: 'Fix the site you already have',
    fee: 'from ₹17,999',
    standardFee: '₹21,999',
    saving: 'Save ₹4,000',
    unit: 'one-time',
    features: ['New look on existing content', 'Mobile & speed fixes', 'WhatsApp + form upgrades', 'Basic SEO clean-up', 'No rebuild from zero'],
    delivery: '2–4 weeks',
    market: '₹15k–₹1L'
  },
  {
    name: 'Custom Web App',
    subtitle: 'Portals, dashboards & booking engines',
    fee: 'from ₹2,50,000',
    badge: 'Free discovery workshop',
    unit: 'one-time',
    features: ['Logins & user dashboards', 'Booking / quotation engines', 'Admin panel & reports', 'API integrations', 'Free discovery workshop (launch)'],
    delivery: '8–16 weeks',
    market: '₹1.5L–₹15L'
  }
];

export const WEBSITE_ADDONS: readonly RateLineItem[] = [
  { name: 'Extra page', detail: 'Same style as rest of site', delivery: '1–2 days', market: '₹1.5k–₹5k ‡', fee: '₹2,500', unit: 'per page' },
  { name: 'Website copywriting', detail: 'Conversion-focused copy, 400–600 words/page', delivery: '2 days', market: '₹1k–₹6k', fee: '₹1,999', unit: 'per page' },
  { name: 'Blog / news section', detail: 'Categories, author pages, easy editor', delivery: '3 days', market: '₹4k–₹20k', fee: '₹7,499', unit: 'one-time' },
  { name: 'City / location page', detail: 'Local landing page with map and schema', delivery: '1–2 days', market: '₹2k–₹6k ‡', fee: '₹2,999', unit: 'per page' },
  { name: 'Extra language', detail: 'Hindi or regional language with switcher', delivery: '1 week', market: '₹12k–₹15k', fee: '₹11,999', unit: 'per language' },
  { name: 'Product upload', detail: 'Titles, prices, variants, basic descriptions', delivery: '1 day', market: '₹1k–₹3k ‡', fee: '₹1,499', unit: 'per 10 products' },
  { name: 'Payment gateway', detail: 'Razorpay / PayU / Cashfree (UPI, cards, net banking)', delivery: '3 days', market: '₹3k–₹30k', fee: '₹7,999', unit: 'one-time' },
  { name: 'Booking system — standard', detail: 'Slots, calendar, confirmations, admin view', delivery: '1 week', market: '₹10k–₹40k', fee: '₹14,999', unit: 'one-time' },
  { name: 'Booking system — advanced', detail: 'Multi-staff / branch, reminders, deposits', delivery: '3 weeks', market: '₹40k–₹60k', fee: '₹39,999', unit: 'one-time' },
  { name: 'Member / customer login', detail: 'Accounts, profiles, gated content', delivery: '2 weeks', market: '₹5k–₹25k', fee: '₹24,999', unit: 'one-time' },
  { name: 'Searchable catalogue', detail: 'Filters by category, size, grade, price', delivery: '1 week', market: '₹10k–₹30k ‡', fee: '₹14,999', unit: 'one-time' },
  { name: 'Bulk quote (RFQ) builder', detail: 'Multi-item enquiry cart for B2B buyers', delivery: '1–2 weeks', market: '₹15k–₹40k ‡', fee: '₹17,999', unit: 'one-time' },
  { name: 'Forms → Sheets / CRM', detail: 'Every enquiry lands in Google Sheets or Zoho', delivery: '2 days', market: '₹6k–₹12k', fee: '₹5,999', unit: 'one-time' },
  { name: 'Live chat widget', detail: 'On-site chat that routes to WhatsApp', delivery: '1 day', market: '₹3k–₹15k', fee: '₹4,999', unit: 'one-time' },
  { name: 'Tracking setup', detail: 'GA4 + Tag Manager + Pixel + Conversions API', delivery: '2–3 days', market: '₹5k–₹20k ‡', fee: '₹8,999', unit: 'one-time' },
  { name: 'Advanced SEO setup', detail: 'Schema, sitemap, meta, Search Console', delivery: '3 days', market: '₹7.5k–₹10k', fee: '₹7,999', unit: 'one-time' },
  { name: 'Speed optimisation', detail: 'Core Web Vitals: images, caching, code', delivery: '2 days', market: '₹6k–₹15k', fee: '₹5,999', unit: 'one-time' }
];

export const CARE_PACKAGES: readonly RatePackage[] = [
  {
    name: 'Essential Care',
    subtitle: 'Starter & one-page sites',
    fee: '₹2,999',
    unit: 'per month',
    badge: 'Pay yearly: 1 month free',
    features: ['Hosting & SSL management', 'Updates + weekly backups', 'Uptime & security monitoring', '1 hour of changes / month', 'Reply within 2 business days'],
    delivery: 'Monthly',
    market: '₹2k–₹8k'
  },
  {
    name: 'Business Care',
    subtitle: 'Growth & lead-gen sites',
    fee: '₹6,499',
    unit: 'per month',
    recommended: true,
    badge: 'Recommended',
    features: ['Everything in Essential', 'Daily backups', '3 hours of changes / month', 'Form, WhatsApp & pixel checks', 'Monthly health report'],
    delivery: 'Monthly',
    market: '₹8k–₹25k'
  },
  {
    name: 'Commerce Care',
    subtitle: 'Online stores',
    fee: '₹18,999',
    unit: 'per month',
    badge: 'Pay yearly: 1 month free',
    features: ['Everything in Business', '8 hours of changes / month', 'Up to 50 product uploads', 'Checkout & payment monitoring', 'Same-day response'],
    delivery: 'Monthly',
    market: '₹15k–₹50k'
  }
];

export const DEV_SUPPORT_ITEMS: readonly RateLineItem[] = [
  { name: 'Pay-as-you-go support', detail: 'Fixes and small changes, billed in 30-min blocks', delivery: '—', market: '₹1k–₹2.5k', fee: '₹1,250', unit: 'per hour' },
  { name: 'Dev hours — 10 hrs', detail: 'New features/pages after launch · valid 3 months', delivery: '—', market: '₹8k–₹25k', fee: '₹11,999', unit: 'per pack' },
  { name: 'Dev hours — 20 hrs', detail: 'Planned round of improvements · valid 4 months', delivery: '—', market: '₹16k–₹50k', fee: '₹22,999', unit: 'per pack' },
  { name: 'Developer retainer (40 hrs)', detail: 'Ongoing product work + roadmap call', delivery: '—', market: '₹40k–₹1.2L', fee: '₹46,999', unit: 'per month' },
  { name: 'Emergency recovery', detail: 'Site down or hacked: clean-up, restore, hardening', delivery: '24–48 hrs', market: '₹4k–₹15k ‡', fee: 'from ₹5,999', unit: 'one-time' }
];

export const META_ADS_PACKAGES: readonly RatePackage[] = [
  {
    name: 'Ads Starter',
    subtitle: 'Ad spend up to ₹50,000 / month',
    fee: '₹8,999',
    unit: 'per month + ad spend',
    badge: 'Setup 50% off (3-mo)',
    features: ['1–2 campaigns', '2 ad creatives / month', 'Weekly optimisation', 'Leads synced to Google Sheet', 'Monthly report'],
    delivery: '3-mo min recommended',
    market: '₹5k–₹30k'
  },
  {
    name: 'Ads Growth',
    subtitle: 'Ad spend ₹50,000 – ₹2,00,000 / mo',
    fee: '₹17,999',
    unit: 'per month + ad spend',
    recommended: true,
    badge: 'Recommended · Setup FREE (3-mo)',
    features: ['Up to 4 campaigns + retargeting', '4 ad creatives / month', 'Twice-weekly optimisation', 'CRM lead tagging & cost per lead', 'Monthly review call'],
    delivery: '3-mo min',
    market: '₹15k–₹60k'
  },
  {
    name: 'Ads Scale',
    subtitle: 'Ad spend above ₹2,00,000 / mo',
    fee: '10% of spend',
    unit: 'min ₹24,999 / month',
    badge: 'Setup FREE (3-mo)',
    features: ['Full-funnel structure', 'Creative testing roadmap', 'Catalogue & dynamic ads', 'Weekly report + call', 'Quarterly strategy review'],
    delivery: '3-mo min',
    market: '10–25% of spend'
  }
];

export const ADS_ADDONS: readonly RateLineItem[] = [
  { name: 'Ads foundation setup', detail: 'Business Manager, ad account, domain verify, Pixel + CAPI, events', delivery: '3–5 days', market: '₹5k–₹20k ‡', fee: '₹9,999', unit: 'one-time' },
  { name: 'Lead form + Sheet / CRM sync', detail: 'Instant form with qualifying questions', delivery: '2 days', market: '₹3k–₹10k ‡', fee: '₹3,999', unit: 'one-time' },
  { name: 'Catalogue & retargeting', detail: 'Product catalogue, dynamic ads, warm audiences', delivery: '3 days', market: '₹5k–₹15k ‡', fee: '₹5,999', unit: 'one-time' },
  { name: 'Static ad creative', detail: 'Designed ad image + 3 copy variants', delivery: '2 days', market: '₹0.5k–₹3k ‡', fee: '₹999', unit: 'per creative' },
  { name: 'Carousel ad creative', detail: '3–6 cards with one storyline', delivery: '3 days', market: '₹1.5k–₹5k ‡', fee: '₹2,499', unit: 'per creative' },
  { name: 'Video ad edit', detail: 'Vertical edit with hook, captions & CTA', delivery: '3 days', market: '₹2k–₹5k', fee: '₹2,499', unit: 'per video' }
];

export const SOCIAL_PACKAGES: readonly RatePackage[] = [
  {
    name: 'Social Starter',
    subtitle: 'Stay active & consistent',
    fee: '₹13,499',
    standardFee: '₹15,999',
    saving: 'Save ₹2,500 · locked 6 mo',
    unit: 'per month',
    features: ['12 posts / month (FB + IG)', '8 designs + 4 Reels from your clips', 'Captions, hashtags & scheduling', 'Monthly content calendar', 'Monthly report'],
    delivery: 'Monthly',
    market: '₹10k–₹25k'
  },
  {
    name: 'Social Growth',
    subtitle: 'Build local trust with video',
    fee: '₹29,999',
    standardFee: '₹34,999',
    saving: 'Save ₹5,000 · locked 6 mo',
    unit: 'per month',
    recommended: true,
    badge: 'Recommended',
    features: ['16 posts / month incl. 6 Reels', '1 half-day shoot every month', 'Weekly stories', 'Monthly strategy call + report', 'Best Reels ready for ads'],
    delivery: 'Monthly',
    market: '₹25k–₹70k'
  },
  {
    name: 'Social Premium',
    subtitle: 'Be the brand everyone sees',
    fee: '₹71,999',
    standardFee: '₹84,999',
    saving: 'Save ₹13,000 · locked 6 mo',
    unit: 'per month',
    features: ['24 posts / month incl. 12 scripted Reels', '2 half-day shoots every month', 'Comment & DM replies on weekdays', 'YouTube Shorts + weekly GBP posts', 'Dedicated monthly strategy'],
    delivery: 'Monthly',
    market: '₹45k–₹1.5L'
  }
];

export const SOCIAL_ADDONS: readonly RateLineItem[] = [
  { name: 'Reel edit (your footage)', detail: '30–60 sec: hook, captions, music, CTA', delivery: '2–3 days', market: '₹1k–₹4k', fee: '₹1,999', unit: 'per Reel' },
  { name: 'Reel — idea to edit', detail: 'Hook, script and shot list, then edit', delivery: '4–5 days', market: '₹2k–₹6k', fee: '₹3,499', unit: 'per Reel' },
  { name: 'Static post design', detail: 'Branded post with caption & hashtags', delivery: '1–2 days', market: '₹0.5k–₹2k ‡', fee: '₹999', unit: 'per post' },
  { name: 'Carousel post', detail: '5–8 slides on a service, offer or FAQ', delivery: '2 days', market: '₹1.5k–₹4k ‡', fee: '₹1,999', unit: 'per post' },
  { name: 'Story set (5)', detail: 'Offer, poll, FAQ or behind-the-scenes', delivery: '1 day', market: '₹1k–₹2.5k ‡', fee: '₹1,199', unit: 'per set' },
  { name: 'Half-day shoot (4 hrs)', detail: '1 videographer; 6–10 Reels’ footage (travel extra outside base area)', delivery: 'on booking', market: '₹5k–₹25k', fee: '₹8,999', unit: 'per shoot' },
  { name: 'Full-day shoot (8 hrs)', detail: 'Videographer + assistant (travel extra outside base area)', delivery: 'on booking', market: '₹8k–₹35k', fee: '₹15,999', unit: 'per shoot' },
  { name: 'Profile setup & optimisation', detail: 'Bio, highlights, link-in-bio, contact buttons', delivery: '2 days', market: '₹3k–₹10k ‡', fee: '₹4,999', unit: 'one-time' },
  { name: 'Google Business Profile setup', detail: 'Categories, services, photos, posts, Q&A', delivery: '3 days', market: '₹5k–₹12k', fee: '₹5,999', unit: 'one-time' },
  { name: 'Local SEO (1 location)', detail: 'GBP posts, citations, local pages, rank tracking', delivery: 'ongoing', market: '₹8k–₹25k', fee: '₹9,999', unit: 'per month' }
];

export const WHATSAPP_PACKAGES: readonly RatePackage[] = [
  {
    name: 'WhatsApp Setup',
    subtitle: 'WhatsApp Business App',
    fee: '₹2,999',
    unit: 'one-time',
    badge: 'Free w/ Starter+ website',
    features: ['WhatsApp Business App setup', 'Catalogue + quick replies', 'Greeting & away messages', 'Labels for leads', '30-min team training'],
    delivery: '1–2 days',
    market: '₹2k–₹5k'
  },
  {
    name: 'FAQ Bot',
    subtitle: 'API (BSP) · Instant answers 24/7',
    fee: '₹11,999',
    standardFee: '₹14,999',
    saving: 'Save ₹3,000',
    unit: 'one-time',
    features: ['Menu buttons & FAQs', 'Brochure / price list sharing', 'Lead capture to Sheet', 'Human handover', 'Up to 10 flows'],
    delivery: '1–2 weeks',
    market: '₹10k–₹40k'
  },
  {
    name: 'Booking Bot',
    subtitle: 'Clinics, salons & coaching',
    fee: '₹21,999',
    standardFee: '₹26,999',
    saving: 'Save ₹5,000',
    unit: 'one-time',
    recommended: true,
    badge: 'Recommended',
    features: ['Everything in FAQ Bot', 'Slot booking & confirmations', 'Automatic reminders', 'Reschedule / cancel flow', 'Daily booking sheet'],
    delivery: '2–3 weeks',
    market: '₹15k–₹40k'
  },
  {
    name: 'AI WhatsApp Assistant',
    subtitle: 'Hinglish-ready AI assistant',
    fee: 'from ₹59,999',
    standardFee: '₹69,999',
    saving: 'Save ₹10,000',
    unit: 'one-time',
    features: ['Answers from your documents', 'English, Hindi & Hinglish', 'Lead scoring + CRM sync', 'Booking / payment links', 'Monthly quality review'],
    delivery: '4–6 weeks',
    market: '₹40k–₹2L'
  }
];

export const WHATSAPP_ADDONS: readonly RateLineItem[] = [
  { name: 'WhatsApp API onboarding', detail: 'Meta verification, number, display name, BSP setup (approval is Meta’s decision)', delivery: '1–2 weeks', market: '₹10k–₹20k', fee: '₹7,999', unit: 'one-time' },
  { name: 'Commerce bot', detail: 'Catalogue, cart, payment link, order & dispatch updates', delivery: '3–5 weeks', market: '₹50k–₹3L', fee: '₹54,999', unit: 'one-time' },
  { name: 'Template pack (10)', detail: 'Utility & marketing templates written and submitted', delivery: '3 days', market: '₹2k–₹6k ‡', fee: '₹3,499', unit: 'one-time' },
  { name: 'Broadcast campaign', detail: 'Opted-in segment, template, schedule, report', delivery: '1 day', market: '₹1k–₹5k ‡', fee: '₹1,999', unit: 'per campaign' },
  { name: 'Bot care — rule-based', detail: 'Monitoring, flow tweaks, new FAQs', delivery: 'ongoing', market: '₹2k–₹15k', fee: '₹2,999', unit: 'per month' },
  { name: 'Bot care — AI assistant', detail: 'Knowledge updates, answer reviews, tuning', delivery: 'ongoing', market: '₹5k–₹25k ‡', fee: '₹7,499', unit: 'per month' }
];

export const AUTOMATION_PACKAGES: readonly RatePackage[] = [
  {
    name: 'Lead Capture Workflow',
    subtitle: 'Never lose an enquiry',
    fee: '₹11,999',
    standardFee: '₹14,999',
    saving: 'Save ₹3,000',
    unit: 'one-time',
    features: ['Form / ads / WhatsApp → Sheet', 'Instant staff alert', 'Auto WhatsApp confirmation', 'Day-1 follow-up reminder', 'Error alerts'],
    delivery: '1 week',
    market: '₹15k–₹50k'
  },
  {
    name: 'Automation Bundle (3)',
    subtitle: 'Capture, follow-up & reminders',
    fee: '₹31,999',
    standardFee: '₹39,999',
    saving: 'Save ₹8,000',
    unit: 'one-time',
    recommended: true,
    badge: 'Recommended',
    features: ['Three connected workflows', 'Day-1/3/7 follow-ups', 'Appointment / renewal reminders', 'Owner summary on WhatsApp', 'Handover guide'],
    delivery: '2–3 weeks',
    market: '₹45k–₹1.5L'
  },
  {
    name: 'Sales Pipeline System',
    subtitle: 'Run sales on one screen',
    fee: '₹64,999',
    standardFee: '₹79,999',
    saving: 'Save ₹15,000',
    unit: 'one-time',
    features: ['All lead sources in one pipeline', 'Auto-assignment to staff', 'Follow-up & stage automation', 'Owner dashboard', 'Team training'],
    delivery: '4–6 weeks',
    market: '₹60k–₹1.8L'
  }
];

export const CRM_AND_AI_ITEMS: readonly RateLineItem[] = [
  { name: 'Zoho CRM — basic setup', detail: 'Up to 5 users, modules, pipeline, roles, web form', delivery: '5–7 days', market: '₹10k–₹25k', fee: '₹9,999', standardFee: '₹11,999', unit: 'one-time' },
  { name: 'Zoho CRM — standard', detail: 'Up to 10 users, workflows, WhatsApp & email sync, training', delivery: '2 weeks', market: '₹25k–₹50k', fee: '₹23,999', standardFee: '₹27,999', unit: 'one-time' },
  { name: 'Zoho CRM — advanced', detail: 'Custom modules, Blueprint, API integrations, 15+ users', delivery: '3–6 weeks', market: '₹50k–₹1.5L', fee: 'from ₹54,999', unit: 'one-time' },
  { name: 'Owner dashboard', detail: 'Leads, conversions, pending follow-ups at a glance', delivery: '1 week', market: '₹8k–₹25k', fee: '₹9,999', unit: 'one-time' },
  { name: 'Data migration', detail: 'Excel / old CRM import with clean-up, per 5,000 records', delivery: '2–3 days', market: '₹3k–₹15k', fee: '₹4,999', unit: 'one-time' },
  { name: 'Team training', detail: '2-hour remote session + written guide', delivery: '—', market: '₹2k–₹8k', fee: '₹3,499', unit: 'per session' },
  { name: 'Automation care — 5 workflows', detail: 'Monitoring, fixes, small changes', delivery: 'ongoing', market: '₹3k–₹15k', fee: '₹3,999', unit: 'per month' },
  { name: 'Automation care — 15 workflows', detail: 'Above + 3 hours of new changes', delivery: 'ongoing', market: '₹8k–₹20k', fee: '₹8,499', unit: 'per month' },
  { name: 'CRM admin', detail: 'Users, fields, reports, workflow changes', delivery: 'ongoing', market: '₹5k–₹20k', fee: '₹6,499', unit: 'per month' },
  { name: 'Website AI chatbot', detail: 'Trained on your site, brochures & FAQs; hands over to WhatsApp', delivery: '1–2 weeks', market: '₹10k–₹2L', fee: '₹18,999', standardFee: '₹24,999', unit: 'one-time' },
  { name: 'AI lead agent', detail: 'Qualifies enquiries on web + WhatsApp, scores & routes hot leads', delivery: '3–5 weeks', market: '₹60k–₹3L', fee: 'from ₹54,999', standardFee: '₹64,999', unit: 'one-time' },
  { name: 'Multi-step AI agent', detail: 'Books, follows up, collects docs, updates CRM across steps', delivery: '6–10 weeks', market: '₹1L–₹7L', fee: 'from ₹1,29,999', unit: 'one-time' },
  { name: 'AI chatbot care', detail: 'Knowledge updates, monthly answer review', delivery: 'ongoing', market: '₹3k–₹25k', fee: '₹3,999', unit: 'per month' }
];

export const GROWTH_BUNDLES: readonly BundlePackage[] = [
  {
    name: 'Online Presence Kit',
    bestFor: 'New & local businesses',
    setupItems: [
      { label: 'Starter Website', standard: '₹34,999' },
      { label: 'Google Business Profile setup', standard: '₹5,999' },
      { label: 'WhatsApp Setup', standard: '₹2,999' },
      { label: 'Tracking setup', standard: '₹8,999' }
    ],
    setupStandard: '₹52,996',
    setupPrice: '₹39,999',
    setupSaving: 'Save ₹12,997 (24%) on setup',
    monthlyItems: [{ label: 'Essential Care', standard: '₹2,999' }],
    monthlyPrice: '₹2,999/month',
    monthlyNote: 'First month of care free'
  },
  {
    name: 'Lead Generation System',
    bestFor: 'Clinics · Coaching · Real estate · Salons',
    badge: 'Best Value',
    setupItems: [
      { label: 'Growth Website', standard: '₹59,999' },
      { label: 'Ads foundation setup', standard: '₹9,999' },
      { label: 'Booking Bot', standard: '₹26,999' },
      { label: 'Lead Capture Workflow', standard: '₹14,999' }
    ],
    setupStandard: '₹1,11,996',
    setupPrice: '₹86,999',
    setupSaving: 'Save ₹24,997 (22%) on setup',
    monthlyItems: [
      { label: 'Ads Starter', standard: '₹8,999' },
      { label: 'Social Starter', standard: '₹15,999' },
      { label: 'Business Care', standard: '₹6,499' },
      { label: 'Bot care — rule-based', standard: '₹2,999' }
    ],
    monthlyStandard: '₹34,496',
    monthlyPrice: '₹30,999/month',
    monthlyNote: 'Save ₹3,497 every month'
  },
  {
    name: 'E-commerce Launch System',
    bestFor: 'Retail · D2C · Local brands',
    setupItems: [
      { label: 'Store Starter', standard: '₹64,999' },
      { label: 'Commerce bot', standard: '₹54,999' },
      { label: 'Ads foundation setup', standard: '₹9,999' },
      { label: 'Catalogue & retargeting', standard: '₹5,999' }
    ],
    setupStandard: '₹1,35,996',
    setupPrice: '₹1,04,999',
    setupSaving: 'Save ₹30,997 (22%) on setup',
    monthlyItems: [
      { label: 'Ads Growth', standard: '₹17,999' },
      { label: 'Social Growth', standard: '₹34,999' },
      { label: 'Commerce Care', standard: '₹18,999' }
    ],
    monthlyStandard: '₹71,997',
    monthlyPrice: '₹64,999/month',
    monthlyNote: 'Save ₹6,998 every month'
  },
  {
    name: 'Complete Growth Engine',
    bestFor: 'Scaling & multi-location teams',
    setupItems: [
      { label: 'Premium Website', standard: '₹1,34,999' },
      { label: 'AI WhatsApp Assistant', standard: '₹69,999' },
      { label: 'Sales Pipeline System', standard: '₹79,999' },
      { label: 'Zoho CRM — standard', standard: '₹27,999' },
      { label: 'Ads foundation setup', standard: '₹9,999' }
    ],
    setupStandard: '₹3,22,995',
    setupPrice: '₹2,57,999',
    setupSaving: 'Save ₹64,996 (20%) on setup',
    monthlyItems: [
      { label: 'Ads Growth', standard: '₹17,999' },
      { label: 'Social Growth', standard: '₹34,999' },
      { label: 'Business Care', standard: '₹6,499' },
      { label: 'Automation care — 15 workflows', standard: '₹8,499' },
      { label: 'Bot care — AI assistant', standard: '₹7,499' }
    ],
    monthlyStandard: '₹75,495',
    monthlyPrice: '₹67,999/month',
    monthlyNote: 'Save ₹7,496 every month'
  }
];

export const DIRECT_RUNNING_COSTS = [
  { item: '.com domain', cost: '≈ ₹1,499 / year at renewal (first-year offers are lower)' },
  { item: '.in domain', cost: 'from ≈ ₹599 / year' },
  { item: 'Shared hosting', cost: '≈ ₹69–₹449 / month depending on plan and term' },
  { item: 'Business email', cost: '≈ ₹29–₹69 / mailbox / month · Google Workspace ≈ ₹679 / user / month' },
  { item: 'Shopify Basic', cost: '≈ ₹1,499 / month billed yearly (₹1,994 monthly)' },
  { item: 'Payment gateway (Razorpay)', cost: 'Standard 2% + 18% GST per domestic transaction, no setup fee' },
  { item: 'Meta Ads GST', cost: 'Meta adds 18% GST on ad spend paid directly from your card/UPI' },
  { item: 'WhatsApp BSP platform', cost: 'AiSensy Basic ≈ ₹1,500 · Interakt Growth ≈ ₹2,799 · Wati Growth ≈ ₹2,999 / month' },
  { item: 'Meta WhatsApp messages', cost: 'Marketing ≈ ₹0.86 · utility ≈ ₹0.12 list rate (BSPs often bill ≈ ₹1.09 / ₹0.145); 1,000 service replies free/mo' },
  { item: 'Zoho CRM licence', cost: 'Standard ₹800 · Professional ₹1,400 / user / month billed yearly (free up to 3 users)' },
  { item: 'Automation & AI usage', cost: 'Self-hosted n8n ≈ ₹400–₹1,500/mo · Zapier from $19.99/mo · AI API ≈ ₹1,000–₹5,000/mo' }
] as const;

export const KEY_CONDITIONS = [
  {
    title: 'Photo & video shoots',
    points: [
      'Shoot rates apply inside the primary shoot city confirmed in your written proposal; outside coverage area, travel, stay and local transport are billed at actual cost.',
      'Booking is subject to crew availability and advance confirmation. Rescheduling needs at least 48 hours’ notice; late cancellations may incur non-recoverable crew or rental charges.',
      'Extra shoot hours, props, studio rental, talent/models and paid music licences are extra and quoted in advance. Shot list is approved before the shoot; raw footage is shared after payment.'
    ]
  },
  {
    title: '“From” prices, scope & delivery',
    points: [
      'Items marked “from” (Revamp, Custom Web App, Zoho CRM Advanced, AI agents, Emergency recovery) depend on discovery scope and are fixed in writing before work begins.',
      'Delivery timelines start only once the first milestone payment, content (within 7 days), logins and approvals are in place. Third-party delays (Meta, Google, payment gateway KYC, DNS) extend dates.',
      'Bug-fix warranty (15–60 days by website package) covers defects within agreed scope only — not new features, client edits or third-party plugin/platform updates. Extra revisions: ₹1,250/hr.'
    ]
  },
  {
    title: 'Meta Ads, WhatsApp API & Local SEO',
    points: [
      'Account/business verification, display name, template approvals, ad reviews and Google Business Profile verification are solely platform decisions — approval timelines are outside our control.',
      'No lead count, sales, ROAS, follower count or Google/AI ranking is guaranteed. Regulated sectors (NMC 2026, RERA, CCPA 2024, cosmetic/weight-loss) must supply required disclosures before ads go live.',
      'Direct third-party rates (Meta ad spend + 18% GST, BSP fees, WhatsApp per-message charges, AI token usage) change periodically and are paid directly by you.'
    ]
  },
  {
    title: 'Launch offers, bundles & referrals',
    points: [
      'Founding-client prices apply to our first 10 signed clients or orders signed by 31 March 2027 (whichever comes first); standard rates apply from 1 April 2027.',
      'One free website bonus applies on Starter Website and above (not One-Page); cannot be converted to cash or stacked on top of bundle discounts.',
      'Bundle savings compare against individual standard rates. Referral benefit: choose either 5% additional discount per verified referral on YourGrowth fees (max 4 referrals / 20% per invoice; excess carries forward) OR ₹2,500 cash reward on projects above ₹25,000 — paid/applied after the referred client’s first payment clears (no self-referrals).',
      'Market ranges marked ‡ are estimates; third-party prices vary by city, scope and quality and are a guide, not a guarantee.'
    ]
  }
] as const;
