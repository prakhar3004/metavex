import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SITE } from '../../site.config';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="pt-6 sm:pt-14 pb-12 sm:pb-16">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        <!-- Centered Page Header (Previous Cyber Sunset Theme) -->
        <div class="text-center mb-8 sm:mb-10">
          <nav aria-label="Breadcrumb" class="flex items-center justify-center gap-2 mb-3">
            <a routerLink="/" class="text-xs font-mono text-slate-500 hover:text-slate-900">Home</a>
            <span class="text-xs font-mono text-slate-400" aria-hidden="true">/</span>
            <span class="text-xs font-mono text-sunset-rose font-bold uppercase" aria-current="page">{{ privacy ? 'Privacy Notice' : 'Terms & Refunds' }}</span>
          </nav>

          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sunset-rose/10 border border-sunset-rose/25 text-sunset-rose text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider mb-4">
            YourGrowth · 30 December 2026
          </div>

          <h1 class="font-heading text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            {{ privacy ? 'Privacy' : 'Terms and' }}
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-sunset-rose via-electric-violet to-cyber-cyan">
              {{ privacy ? 'notice' : 'refunds' }}
            </span>
          </h1>
        </div>

        <!-- Policy Card -->
        <article class="rounded-2xl sm:rounded-3xl bg-white border border-slate-200 p-5 sm:p-9 shadow-sm policy-body">
          @if (privacy) {
            <h2 class="first">What you share</h2>
            <p>We use your name, business, phone number, optional email, project details and the page you contacted us from to answer your enquiry, prepare a proposal and follow up about that work. A request ID helps prevent duplicate submissions.</p>
            <p>The Growth Planner runs in your browser. If you start a brief from it, the review includes your scenario unless you select “Prefer Not to Share”. That option removes the planner figures from the form submission and both contact drafts. Check anything you type yourself before sending.</p>
            <h2>Where your information goes</h2>
            <p>Sending a brief passes it through our hosting provider, Vercel, and a Google Apps Script integration to a private Google Sheet. We use a temporary code derived from the network address to limit spam. Hosting logs may include network and device information. Google Fonts serves our typefaces.</p>
            <p>Opening a WhatsApp or email draft passes the displayed details to that service or app via a link. The link may remain in browser history. You decide whether to send the message. We do not sell enquiry details.</p>
            <h2>Optional measurement</h2>
            <p>With your permission, Google Analytics and Meta Pixel measure page views, brief starts, successful submissions and contact clicks. They may use cookies, device identifiers and network information to measure visits and advertising. We exclude form answers and message links from our event data.</p>
            <p>Use “Tracking choices” in the footer to change your choice at any time. Refusing optional tracking does not affect the form. Your browser stores your choice and sound preference locally. Clear site data to remove existing browser storage.</p>
            <h2>Access and retention</h2>
            <p>We keep enquiries for follow-up and ongoing work, then remove details when they are no longer needed, subject to record-keeping obligations. Contact us to request access, correction or deletion, withdraw permission for follow-up or raise a concern. We may ask you to confirm your identity.</p>
          } @else {
            <h2 class="first">Consultation and proposal</h2>
            <p>The first 30-minute growth audit is free. Sending an enquiry does not place an order. Within 48 hours of our call, you receive a written action list and fixed-price proposal setting the scope, revision rounds, dates, taxes and third-party charges. The price never changes unless we confirm a scope change in writing first.</p>
            <h2>Payment and handover</h2>
            <p>Projects up to ₹30,000 are usually paid 50% to start and 50% before going live. Projects above ₹30,000 use three milestones: 40% to start, 40% at design approval and 20% before going live. Monthly plans are paid in advance; Meta ads, social media and bundle plans carry a 3-month minimum term, followed by 30 days’ notice to cancel. Payment is via UPI or bank transfer. All prices exclude GST; 18% GST is added where applicable. An agreed written schedule takes priority.</p>
            <p>After payment, we hand over the agreed files, handover video and access. You retain your domain, code, ad accounts, pages and data from day one. Third-party software, fonts and stock assets remain subject to their own licences.</p>
            <h2>Timing, warranty and launch offers</h2>
            <p>Delivery estimates begin when the first milestone payment, content (within 7 days), access and approvals are in place. Delayed feedback or platform reviews can move dates. Extra revision rounds beyond your package are billed at ₹1,250/hour. Website packages include a 15–60 day post-launch bug-fix warranty; if a launch delay is from our side, the next month of care is free. Sales, rankings, lead counts and advertising returns are never guaranteed.</p>
            <p>Founding-client launch prices apply to our first 10 signed clients or orders signed by 31 March 2027 (whichever comes first); standard prices apply from 1 April 2027. The New Year 2027 offer (code <strong>NEWYEAR2027</strong>, 20% off standard prices on eligible projects or the first month of an eligible monthly retainer) applies to new enquiries booked by 10 January 2027 and does not stack with Founding-Client Launch Rates, bonuses or bundle discounts (the single lower price applies). One free website bonus applies per Starter+ order (not One-Page), cannot be exchanged for cash and does not stack with bundle discounts. Free ads setup requires a 3-month Growth/Scale plan (50% off with 3-month Starter). Social price lock lasts 6 months continuously. For each verified referral (after the referred client’s first payment clears; no self-referrals), choose either a <strong>5% additional discount</strong> on your next eligible YourGrowth service fee (up to 4 referrals / 20% max per invoice; excess carries forward) OR a ₹2,500 cash reward on signed projects above ₹25,000 — not both for the same referral, and excluding GST and third-party costs.</p>
            <h2>Shoot & platform conditions</h2>
            <p>Photo/video shoot rates apply within the primary shoot city confirmed in your written proposal; outside coverage area, travel, stay and local transport are billed at actual cost. Studio rental, props, talent/models and extra hours are quoted separately. Rescheduling requires at least 48 hours’ notice; late cancellations may incur non-recoverable booking charges. Raw footage is shared after full payment for the shoot.</p>
            <p>WhatsApp Business API verification, template approvals, Meta ad reviews, payment gateway KYC and Google Business Profile verification are solely platform decisions; approval timelines and ongoing platform policy/rate changes are outside our control. Regulated businesses (such as healthcare under NMC guidelines, real estate under RERA, or coaching under CCPA rules) must supply accurate licences and disclosures before campaigns go live. AI assistants use client-supplied content and never replace human review or provide medical, legal or financial advice.</p>
            <h2>Cancellation and refunds</h2>
            <p>Email us with your project name to cancel. Before work starts, we refund the service advance in full. Once work starts, we itemise work completed and approved non-recoverable expenses, then refund any unused balance. The same approach applies if we cannot finish the work.</p>
            <p>After any applicable 3-month minimum term, cancel monthly services with 30 days’ notice to stop renewal. We aim to initiate approved refunds to the original payment method within seven working days. Bank processing may take longer. Ad spend already used and charges paid directly to providers follow their policies. Your statutory rights remain unaffected.</p>
          }

          <div class="mt-8 pt-6 border-t border-slate-200">
            <h2 class="first">Contact YourGrowth</h2>
            <p class="mt-2"><a [href]="'mailto:' + email">{{ email }}</a> · <a href="tel:+919026231351">+91 9026231351</a></p>
            <div class="mt-4 flex flex-wrap gap-3">
              <a routerLink="/pricing" class="inline-flex items-center px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 hover:border-sunset-rose/40 text-xs font-heading font-bold text-slate-900 no-underline-btn">Service pricing →</a>
              <a [routerLink]="privacy ? '/terms' : '/privacy'" class="inline-flex items-center px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 hover:border-sunset-rose/40 text-xs font-heading font-bold text-slate-900 no-underline-btn">{{ privacy ? 'Terms and refunds' : 'Privacy notice' }} →</a>
            </div>
          </div>
        </article>

      </div>
    </div>
  `,
  styles: [`
    .policy-body h2 { font: 700 1.35rem/1.35 'Space Grotesk', sans-serif; color: #0f172a; margin-top: 2rem; }
    .policy-body h2.first { margin-top: 0; }
    .policy-body p { color: #334155; line-height: 1.75; margin-top: .75rem; font-size: .95rem; }
    .policy-body a { color: #6d28d9; text-decoration: underline; text-underline-offset: .2em; font-weight: 600; }
    .policy-body a:hover { color: #ce1b4e; }
    .policy-body a.no-underline-btn { color: #0f172a; text-decoration: none; }
    .policy-body a.no-underline-btn:hover { color: #ce1b4e; }
  `]
})
export class PolicyComponent {
  readonly privacy = inject(ActivatedRoute).snapshot.routeConfig?.path === 'privacy';
  readonly email = SITE.email;
}
