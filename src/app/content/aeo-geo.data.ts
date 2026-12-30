// Shared factual content for UI sections and matching JSON-LD schema (HowTo, ItemList, FAQPage).
// Only state verified facts about YourGrowth; never add unverified results, ratings or guarantees.

export interface ProcessStep {
  stepNumber: string;
  duration: string;
  title: string;
  tagline: string;
  shortDesc: string;
  strategicFocus: string;
  deliverables: { text: string; badge: string }[];
  techUsed: string[];
  themeColor: string;
  icon: string;
  kpiHighlight: string;
  kpiLabel: string;
}

export interface BusinessUseCase {
  id: string;
  category: string;
  title: string;
  challenge: string;
  approach: string;
  steps: string[];
  measures: string;
  tags: string[];
  color: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    stepNumber: '01',
    duration: 'Discovery',
    title: 'Understand Your Business',
    tagline: 'Find the Most Useful Starting Point',
    icon: '01',
    shortDesc: 'We look at your offer, website, marketing, and inquiry process. You tell us what is working, what is difficult, and what you want to improve.',
    strategicFocus: 'Identify the priority, the information we need, and what a useful outcome would look like.',
    deliverables: [
      { text: 'Review of your current website and customer journey', badge: 'Review' },
      { text: 'Discussion of your offer, audience, and goals', badge: 'Context' },
      { text: 'List of practical priorities', badge: 'Priorities' },
      { text: 'Proposed scope, costs, and milestones', badge: 'Proposal' }
    ],
    techUsed: ['Website Review', 'Journey Mapping', 'Business Discussion'],
    themeColor: '#BE185D',
    kpiHighlight: 'Clear Priorities',
    kpiLabel: 'Know what to work on first'
  },
  {
    stepNumber: '02',
    duration: 'Design & Build',
    title: 'Build Around the Agreed Goal',
    tagline: 'Turn the Plan Into Something You Can Review',
    icon: '02',
    shortDesc: 'We create the pages, campaign assets, or workflows included in your scope. You review the direction and share feedback at the agreed milestones.',
    strategicFocus: 'Make your offer easy to understand and the next customer action easy to take.',
    deliverables: [
      { text: 'Page layouts and copy for the agreed scope', badge: 'Website' },
      { text: 'Inquiry or payment flow where needed', badge: 'Customer Flow' },
      { text: 'Campaign creatives where included', badge: 'Content' },
      { text: 'Workflow setup matched to your tools', badge: 'Automation' }
    ],
    techUsed: ['Web Development', 'Content Design', 'Payment Tools', 'Workflow Setup'],
    themeColor: '#7C3AED',
    kpiHighlight: 'Useful by Design',
    kpiLabel: 'Built around your customers and team'
  },
  {
    stepNumber: '03',
    duration: 'Connect & Test',
    title: 'Check the Whole Customer Journey',
    tagline: 'Make Sure the Pieces Work Together',
    icon: '03',
    shortDesc: 'We test the agreed inquiry flows, tracking, and integrations. Campaign and WhatsApp launches depend on account access and any required platform approvals.',
    strategicFocus: 'Check what the customer sees, where an inquiry goes, and how your team takes over.',
    deliverables: [
      { text: 'Mobile layout and inquiry flow checks', badge: 'Testing' },
      { text: 'Tracking checks where included', badge: 'Analytics' },
      { text: 'Automated reply and team handover checks', badge: 'WhatsApp' },
      { text: 'Lead routing checks in your selected tools', badge: 'Lead Flow' }
    ],
    techUsed: ['Mobile Testing', 'Tracking Tools', 'WhatsApp Business API', 'CRM or Sheets'],
    themeColor: '#0369A1',
    kpiHighlight: 'Connected Steps',
    kpiLabel: 'Test the path from visit to follow-up'
  },
  {
    stepNumber: '04',
    duration: 'Launch & Handover',
    title: 'Launch With a Clear Next Step',
    tagline: 'Help Your Team Use What We Build',
    icon: '04',
    shortDesc: 'We review the setup with you, share the agreed handover materials, and discuss what to monitor after launch. Ongoing support is defined in your project plan.',
    strategicFocus: 'Give your team the information and access needed to manage the agreed setup.',
    deliverables: [
      { text: 'Launch review and agreed final checks', badge: 'Launch' },
      { text: 'Account access and source file handover as agreed', badge: 'Handover' },
      { text: 'Walkthrough for your team', badge: 'Guidance' },
      { text: 'Reporting and support plan where included', badge: 'Next Steps' }
    ],
    techUsed: ['Team Walkthrough', 'Project Notes', 'Analytics Review'],
    themeColor: '#047857',
    kpiHighlight: 'Ready to Use',
    kpiLabel: 'Handover and support agreed in advance'
  }
];

export const USE_CASES: readonly BusinessUseCase[] = [
  {
    id: 'retail',
    category: 'Product Brands & Retail',
    color: '#FF2E63',
    title: 'Help Shoppers Move From Browsing to an Inquiry',
    challenge: 'People ask about sizes, pricing, and delivery across different chats. Your team repeats the same answers while shoppers wait.',
    approach: 'A clear mobile catalog with a direct WhatsApp inquiry and useful product details.',
    steps: [
      'Organise product information, options, and common questions on mobile-friendly pages.',
      'Add product-specific WhatsApp inquiries so your team knows what the shopper is asking about.',
      'Plan catalog replies and follow-up reminders around your ordering process.'
    ],
    measures: 'Product inquiries, reply time, completed orders, and questions that still need a manual answer.',
    tags: ['Mobile Catalog', 'WhatsApp Inquiries', 'Follow-Ups']
  },
  {
    id: 'b2b',
    category: 'Manufacturers & B2B Suppliers',
    color: '#7C3AED',
    title: 'Make Quote Requests Easier to Handle',
    challenge: 'Buyers need specifications and prices, but inquiries arrive without the details your sales team needs to prepare a quote.',
    approach: 'A searchable product catalog and a short inquiry flow that collects relevant requirements.',
    steps: [
      'Present specifications and downloadable product information in a clear catalog.',
      'Collect the product, quantity, and requirement through a focused inquiry form or WhatsApp flow.',
      'Send inquiry details to a shared lead list with an owner and a next action.'
    ],
    measures: 'Complete quote requests, time to prepare a reply, follow-up status, and sales conversations.',
    tags: ['Product Specifications', 'Quote Requests', 'Lead Tracking']
  },
  {
    id: 'appointments',
    category: 'Clinics & Appointment Businesses',
    color: '#0284C7',
    title: 'Make Booking Details Easier to Find',
    challenge: 'People need service information, directions, and appointment availability. Staff answer the same questions while managing bookings.',
    approach: 'Clear service pages, a booking inquiry, and reminders linked to your agreed appointment process.',
    steps: [
      'Explain services, location, and how to request an appointment on a mobile-friendly page.',
      'Collect preferred times and route the inquiry to the team for availability confirmation.',
      'Plan confirmation and reminder messages with a way to reschedule or speak to staff.'
    ],
    measures: 'Booking inquiries, confirmed appointments, attendance, and staff time spent on routine questions.',
    tags: ['Service Pages', 'Booking Inquiries', 'Reminders']
  },
  {
    id: 'property',
    category: 'Property & Consultation Businesses',
    color: '#10B981',
    title: 'Give Your Sales Team More Useful Inquiry Details',
    challenge: 'Inquiries arrive with little context, so your team spends time finding out the budget, location, and requirement before a useful conversation can start.',
    approach: 'A focused landing page and a short inquiry flow that asks the questions your team actually needs.',
    steps: [
      'Match the landing page to the specific offer promoted in the ad.',
      'Ask for the customer’s requirement, preferred location, and budget range where relevant.',
      'Share suitable information and route the inquiry to a team member for a personal follow-up.'
    ],
    measures: 'Relevant inquiries, contact rate, scheduled conversations, and follow-up completion.',
    tags: ['Focused Landing Page', 'Inquiry Questions', 'Team Handover']
  }
];

export const PAGE_FAQS: Record<'services' | 'about' | 'process' | 'guides' | 'pricing', readonly FaqEntry[]> = {
  services: [
    {
      question: 'Which YourGrowth service should a business start with?',
      answer: 'Start with the main gap slowing down inquiries. Choose Website Development if visitors struggle to understand your offer or reach you, Meta Ads when your offer is clear and you want targeted traffic, WhatsApp Automation when repeat questions delay replies, or Business Automation when leads are scattered across chats and sheets.'
    },
    {
      question: 'Can YourGrowth combine a website, Meta ads, and WhatsApp automation?',
      answer: 'Yes. Many projects connect mobile-first landing pages, Meta Pixel or conversion tracking, and WhatsApp inquiry flows so clicks, messages, and follow-ups work together under one agreed scope.'
    },
    {
      question: 'Are ad spend and third-party platform fees included in your quote?',
      answer: 'No. Your monthly Meta ad budget, hosting, domain renewal, and any WhatsApp Business API or software subscription charges are paid directly to the respective providers and listed separately from YourGrowth fees in your written proposal.'
    }
  ],
  about: [
    {
      question: 'Who is YourGrowth and where do you serve?',
      answer: 'YourGrowth (yourgrowth.digital) is an Indian digital services startup serving small and growing businesses across India. Reach our team directly by call or WhatsApp on +91 9026231351 or email yourgrowthdigitally@gmail.com.'
    },
    {
      question: 'Why does YourGrowth not list a street address or office map?',
      answer: 'YourGrowth operates as a service-area business across India without a walk-in office. Project discovery, reviews, and support happen via WhatsApp, phone, email, and scheduled online calls.'
    },
    {
      question: 'How do pricing and written proposals work at YourGrowth?',
      answer: 'The pricing page shows launch fees (excl. GST) and published Indian market benchmarks for every service. After a free 30-minute growth audit, you receive a written proposal within 48 hours covering deliverables, milestones (50/50 or 40/40/20), our fixed fee, and direct third-party costs.'
    }
  ],
  process: [
    {
      question: 'How are project timelines decided?',
      answer: 'Timelines depend on your agreed scope, content readiness, integrations, account access, and any required platform approvals such as WhatsApp Business API templates. Milestones are agreed in writing before work begins.'
    },
    {
      question: 'What happens before any build or ad campaign starts?',
      answer: 'Every project begins with a discovery review of your website, offer, and inquiry flow, followed by a written scope detailing deliverables, responsibilities, costs, and milestones for your approval.'
    },
    {
      question: 'Who owns the domain, website files, and Meta ad accounts?',
      answer: 'Your business owns its domain, website files, Meta Business ad accounts, and customer data. Account access and handover deliverables are defined in your proposal and reviewed together at launch.'
    }
  ],
  guides: [
    {
      question: 'Who are the YourGrowth business guides written for?',
      answer: 'These guides are written for owners, founders, and sales teams at small and growing Indian businesses who want practical, factual answers before choosing a website build, Meta ad campaign, or WhatsApp setup.'
    },
    {
      question: 'How often are the guides updated?',
      answer: 'Each guide lists its update date and official sources from Meta, Google, and Indian policy notifications so details reflect platform pricing and rules at the date checked.'
    },
    {
      question: 'Can YourGrowth implement what is covered in these guides?',
      answer: 'Yes. Each guide links directly to the matching YourGrowth service — website development, Meta ads management, or WhatsApp Business automation — or you can call or WhatsApp +91 9026231351.'
    }
  ],
  pricing: [
    {
      question: 'Are YourGrowth prices inclusive of GST?',
      answer: 'No. All published prices are in Indian rupees (₹) and exclude GST. 18% GST is added where applicable, and Meta also adds 18% GST on ad spend paid directly to Meta.'
    },
    {
      question: 'How do payment milestones work?',
      answer: 'Projects up to ₹30,000 are paid 50% to start and 50% before going live. Projects above ₹30,000 follow 40% to start, 40% at design approval and 20% before going live. Monthly ads, social media and bundle plans are billed in advance with a 3-month minimum, then 30 days’ notice.'
    },
    {
      question: 'How long are the founding-client launch prices valid?',
      answer: 'Founding-client launch prices apply to our first 10 signed clients or new orders signed by 31 March 2027, whichever comes first. Standard prices apply from 1 April 2027. Social media plans lock your launch price for 6 continuous months, and bundles lock it for 12 months.'
    },
    {
      question: 'Are ad spend, hosting, domains and software included in your fee?',
      answer: 'No. Ad spend, domain renewals, hosting, Shopify, Razorpay transaction charges, WhatsApp BSP/per-message fees, Zoho licences, automation tools and AI API usage are paid directly by you to each provider with zero markup from YourGrowth.'
    }
  ]
};
