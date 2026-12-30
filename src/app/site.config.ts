// Official profiles the owner controls. They feed Organization `sameAs`, the footer and the About page.
export const PROFILES: readonly { name: string; url: string }[] = [
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61595820420995' },
  { name: 'Instagram', url: 'https://www.instagram.com/yourgrowthdigitally/' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/company/yourgrowthdigital/' }
];

export const SITE = {
  url: 'https://yourgrowth.digital',
  name: 'YourGrowth',
  phone: '+919026231351',
  email: 'yourgrowthdigitally@gmail.com',
  language: 'en-IN',
  // Other names people search for. Google reads these from WebSite/Organization schema for the site name.
  alternateNames: ['Your Growth', 'YOURGROWTH', 'yourgrowth.digital', 'YourGrowth India'],
  description: 'YourGrowth is an Indian digital services startup that builds websites, runs Facebook and Instagram ads, and sets up WhatsApp follow-ups and business automation.',
  socialImage: { path: '/og-image.png', width: 1200, height: 630, alt: 'YourGrowth: websites, Meta ads and WhatsApp automation' },
  sameAs: PROFILES.map(profile => profile.url) as string[]
} as const;

// Service names, pages and FAQs live in src/app/pages/service-detail/service-pages.data.ts.
