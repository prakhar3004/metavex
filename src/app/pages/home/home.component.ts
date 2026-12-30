import { afterNextRender, Component, Output, EventEmitter, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroCanvasComponent } from '../../components/hero-canvas/hero-canvas.component';
import { BeforeAfterComponent } from '../../components/before-after/before-after.component';
import { ServicesBentoComponent } from '../../components/services-bento/services-bento.component';
import { RoiCalculatorComponent, CalculatorMetrics } from '../../components/roi-calculator/roi-calculator.component';
import { CaseStudiesComponent } from '../../components/case-studies/case-studies.component';
import { BlueprintComponent } from '../../components/blueprint/blueprint.component';
import { SocialProofComponent } from '../../components/social-proof/social-proof.component';
import { FaqComponent } from '../../components/faq/faq.component';
import { NEW_YEAR_OFFER, REFERRAL_OFFER, STARTING_PRICES } from '../../content/pricing';
import { GUIDES } from '../guides/guides.data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    HeroCanvasComponent,
    BeforeAfterComponent,
    ServicesBentoComponent,
    RoiCalculatorComponent,
    CaseStudiesComponent,
    BlueprintComponent,
    SocialProofComponent,
    FaqComponent
  ],
  template: `
    <div>
      <!-- ========================================== -->
      <!-- HERO SECTION: "The Digital Metamorphosis" -->
      <!-- ========================================== -->
      <section id="hero" class="relative pt-6 sm:pt-12 pb-8 sm:pb-12 px-3.5 sm:px-6 lg:px-8 overflow-hidden max-w-full">

        <!-- 3D WebGL Interactive Three.js Canvas (Absolute Background) -->
        <div aria-hidden="true" class="absolute inset-0 z-0 opacity-35 pointer-events-none hidden lg:block">
          @if (showHeroAnimation()) { @defer (on idle) { <app-hero-canvas></app-hero-canvas> } }
        </div>

        <!-- Ambient Gradient Overlays for High-Contrast Text Legibility (Refined Light Mode) -->
        <div class="absolute inset-0 bg-radial-vignette pointer-events-none z-10"></div>
        <div class="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-[#FAFBFC] pointer-events-none z-10"></div>

        <!-- Hero Foreground Content -->
        <div class="relative z-20 max-w-5xl mx-auto text-center flex flex-col items-center">

          <!-- Live Status Pill - Cyber Sunset Light -->
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 border border-sunset-rose/30 backdrop-blur-xl shadow-xs mb-3.5 sm:mb-4 animate-float-slow max-w-full">
            <span class="relative flex h-2 w-2 shrink-0">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-sunset-rose opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-sunset-rose"></span>
            </span>
            <span class="text-[10px] sm:text-xs font-mono font-medium text-slate-700 text-center">
              <strong class="text-slate-900 font-bold">YourGrowth</strong> • <span class="hidden sm:inline">Websites, Ads & Automation • </span><strong class="text-sunset-rose font-bold">Built for India 🇮🇳</strong>
            </span>
          </div>

          <!-- Main Headline (Brand + Core Services + India) -->
          <h1 class="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 leading-[1.15] sm:leading-[1.1] mb-3 sm:mb-4">
            Websites, Meta Ads & WhatsApp Automation
            <span class="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-sunset-rose via-electric-violet to-cyber-cyan drop-shadow-[0_4px_25px_rgba(255,46,99,0.22)]">
              Built by YourGrowth for Indian Businesses.
            </span>
          </h1>

          <!-- High-Conversion Subtitle: Direct Fayda / Benefit -->
          <p class="max-w-2xl text-slate-600 text-base sm:text-lg font-normal leading-relaxed mb-5 sm:mb-6 px-1 sm:px-0">
            Getting clicks, but too few customers? Make the next step easier. YourGrowth builds fast websites, runs Meta ads, and connects WhatsApp follow-ups so interested people can explore your offer, get answers, and reach your team.
          </p>

          <!-- Dual Magnetic CTAs -->
          <div class="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-3 w-full sm:w-auto px-2 sm:px-0">

            <!-- Primary CTA Button - Cyber Sunset -->
            <button
              type="button"
              (click)="onOpenAudit()"
              class="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-3.5 rounded-2xl bg-gradient-to-r from-sunset-rose via-electric-violet to-cyber-cyan text-white font-heading font-extrabold text-xs sm:text-sm tracking-wide shadow-neon-rose hover:shadow-neon-cyan/50 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2.5 sm:gap-3 group">
              <span>Discuss My Business</span>
              <svg aria-hidden="true" focusable="false" class="w-3.5 h-3.5 text-white group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>

            <!-- Secondary Starting Prices CTA -->
            <a
              routerLink="/pricing"
              class="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-3.5 rounded-2xl bg-white/90 hover:bg-white border border-slate-200/90 hover:border-sunset-rose/40 text-slate-800 hover:text-slate-950 font-heading font-bold text-xs sm:text-sm tracking-wide backdrop-blur-xl shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2">
              <span>See Starting Prices</span>
              <span class="text-xs font-mono text-sunset-rose">→</span>
            </a>

          </div>

          <p class="text-xs sm:text-sm font-mono text-slate-600 mb-7 sm:mb-9">
            Free 30-minute growth audit • Founding launch rates till 31 March 2027 • Excl. GST
          </p>

          <!-- Micro Trust Signals Bar - Grounded & Believable -->
          <div class="w-full max-w-4xl p-1 rounded-2xl gradient-border-wrapper shadow-lg">
            <div class="gradient-border-inner p-3 sm:p-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 text-center">

              <div class="p-1">
                <p class="font-heading font-extrabold text-lg sm:text-2xl text-slate-900">Mobile First</p>
                <p class="text-[9px] sm:text-[11px] font-mono text-slate-500 uppercase mt-0.5 font-bold tracking-wider">Easy to browse</p>
              </div>

              <div class="p-1">
                <p class="font-heading font-extrabold text-lg sm:text-2xl text-sunset-rose">Goal Focused</p>
                <p class="text-[9px] sm:text-[11px] font-mono text-slate-500 uppercase mt-0.5 font-bold tracking-wider">Ads with a purpose</p>
              </div>

              <div class="p-1">
                <p class="font-heading font-extrabold text-lg sm:text-2xl text-cyber-cyan">Less Repetition</p>
                <p class="text-[9px] sm:text-[11px] font-mono text-slate-500 uppercase mt-0.5 font-bold tracking-wider">Practical automation</p>
              </div>

              <div class="p-1">
                <p class="font-heading font-extrabold text-lg sm:text-2xl text-electric-violet">Stay Connected</p>
                <p class="text-[9px] sm:text-[11px] font-mono text-slate-500 uppercase mt-0.5 font-bold tracking-wider">Clearer follow-ups</p>
              </div>

            </div>
          </div>

        </div>

      </section>

      <!-- NEW YEAR 2027 OFFER BANNER (Cyber Sunset Light Theme) -->
      <section class="py-4 sm:py-6 px-3.5 sm:px-6 lg:px-8 max-w-7xl mx-auto" aria-labelledby="new-year-offer-heading">
        <div class="p-1 rounded-2xl sm:rounded-3xl gradient-border-wrapper shadow-md">
          <div class="gradient-border-inner rounded-[14px] sm:rounded-[22px] p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div class="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 min-w-0">
              <div class="inline-flex flex-col items-center justify-center shrink-0 w-24 h-24 rounded-2xl bg-gradient-to-br from-sunset-rose via-electric-violet to-cyber-cyan text-white shadow-md">
                <span class="font-heading text-2xl font-black leading-none">20%</span>
                <span class="font-mono text-xs font-bold uppercase tracking-wider mt-1">OFF</span>
              </div>
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-2 mb-1.5">
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sunset-rose/10 border border-sunset-rose/25 text-sunset-rose text-xs font-mono font-bold uppercase tracking-wider">
                    {{ newYear.badge }}
                  </span>
                  <span class="text-xs font-mono text-slate-600 font-semibold">Valid till {{ newYear.validTill }}</span>
                </div>
                <h2 id="new-year-offer-heading" class="font-heading text-xl sm:text-2xl font-extrabold text-slate-900">
                  {{ newYear.headline }}
                </h2>
                <p class="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed max-w-2xl">
                  {{ newYear.summary }}
                </p>
                <p class="text-xs text-slate-600 mt-2 leading-relaxed">
                  Non-stackable with Founding-Client Launch Rates or bundles — whichever single offer is lower applies. Excl. GST &amp; direct third-party costs.
                </p>
                <p class="text-xs text-electric-violet font-semibold mt-2 leading-relaxed">
                  + {{ referral.badge }}: <strong class="text-slate-900">{{ referral.discount }}</strong> (verified referral, max 20%/invoice) · <a routerLink="/pricing" fragment="referral-offer" class="underline underline-offset-2 hover:text-sunset-rose">Details</a>
                </p>
              </div>
            </div>
            <div class="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-stretch gap-2.5 shrink-0 lg:w-60">
              <button
                type="button"
                (click)="copyOfferCode()"
                [attr.aria-label]="'Copy offer code ' + newYear.code"
                class="min-h-11 px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-white border border-dashed border-electric-violet/60 text-slate-900 font-mono text-xs sm:text-sm font-bold tracking-wider transition-colors">
                {{ codeCopied() ? 'Copied: ' + newYear.code : 'Code: ' + newYear.code }}
              </button>
              <button
                type="button"
                (click)="onOpenAudit()"
                class="min-h-11 px-5 py-3 rounded-xl bg-gradient-to-r from-sunset-rose via-electric-violet to-cyber-cyan text-white font-heading font-bold text-xs sm:text-sm shadow-sm hover:opacity-95 transition-opacity">
                Claim 20% Offer →
              </button>
              <a
                routerLink="/pricing"
                fragment="new-year-offer"
                class="text-center text-xs font-semibold text-electric-violet hover:text-sunset-rose underline underline-offset-4 py-1">
                Read offer conditions
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. QUICK NAVIGATION PORTAL (Browse Dedicated Pages) -->
      <section class="py-6 sm:py-8 px-3.5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div class="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div class="text-center max-w-2xl mx-auto mb-5 sm:mb-6">
            <span class="text-xs font-mono text-sunset-rose uppercase tracking-wider font-bold">Start With Your Challenge</span>
            <h2 class="font-heading text-lg sm:text-2xl font-extrabold text-slate-900 mt-1">
              What Would You Like to Improve?
            </h2>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
            <a routerLink="/services" class="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-sunset-rose/40 text-center transition-all hover:shadow-md group flex flex-col items-center justify-center">
              <span class="text-xl sm:text-2xl block mb-1.5" aria-hidden="true">⚡</span>
              <span class="font-heading font-bold text-xs sm:text-sm text-slate-900 block group-hover:text-sunset-rose">Services</span>
              <span class="text-[9px] sm:text-[10px] font-mono text-slate-500">Find your fit</span>
            </a>

            <a routerLink="/pricing" class="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-sunset-rose/40 text-center transition-all hover:shadow-md group flex flex-col items-center justify-center">
              <span class="text-xl sm:text-2xl block mb-1.5" aria-hidden="true">₹</span>
              <span class="font-heading font-bold text-xs sm:text-sm text-slate-900 block group-hover:text-sunset-rose">Pricing</span>
              <span class="text-[9px] sm:text-[10px] font-mono text-slate-500">Starting fees</span>
            </a>

            <a routerLink="/calculator" class="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-sunset-rose/40 text-center transition-all hover:shadow-md group flex flex-col items-center justify-center">
              <span class="text-xl sm:text-2xl block mb-1.5" aria-hidden="true">🧮</span>
              <span class="font-heading font-bold text-xs sm:text-sm text-slate-900 block group-hover:text-sunset-rose">Growth Planner</span>
              <span class="text-[9px] sm:text-[10px] font-mono text-slate-500">Try a scenario</span>
            </a>

            <a routerLink="/case-studies" class="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-sunset-rose/40 text-center transition-all hover:shadow-md group flex flex-col items-center justify-center">
              <span class="text-xl sm:text-2xl block mb-1.5" aria-hidden="true">📁</span>
              <span class="font-heading font-bold text-xs sm:text-sm text-slate-900 block group-hover:text-sunset-rose">Use Cases</span>
              <span class="text-[9px] sm:text-[10px] font-mono text-slate-500">Example solutions</span>
            </a>

            <a routerLink="/process" class="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-sunset-rose/40 text-center transition-all hover:shadow-md group flex flex-col items-center justify-center">
              <span class="text-xl sm:text-2xl block mb-1.5" aria-hidden="true">🛣️</span>
              <span class="font-heading font-bold text-xs sm:text-sm text-slate-900 block group-hover:text-sunset-rose">Our Process</span>
              <span class="text-[9px] sm:text-[10px] font-mono text-slate-500">Plan to launch</span>
            </a>

            <a routerLink="/contact" class="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-sunset-rose/40 text-center transition-all hover:shadow-md group flex flex-col items-center justify-center">
              <span class="text-xl sm:text-2xl block mb-1.5" aria-hidden="true">📞</span>
              <span class="font-heading font-bold text-xs sm:text-sm text-slate-900 block group-hover:text-sunset-rose">Contact Us</span>
              <span class="text-[9px] sm:text-[10px] font-mono text-slate-500">Start a conversation</span>
            </a>
          </div>
        </div>
      </section>

      <!-- 3. BEFORE vs AFTER COMPARISON HIGHLIGHT -->
      <app-before-after></app-before-after>

      <!-- 4. CORE SERVICES BENTO GRID -->
      <app-services-bento></app-services-bento>

      <!-- 5. STARTING PRICES STRIP (Previous Light Cyber Sunset Theme) -->
      <section class="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" aria-labelledby="home-pricing-heading">
        <div class="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
            <div>
              <span class="text-xs font-mono uppercase tracking-wider text-sunset-rose font-bold">Transparent Starting Fees</span>
              <h2 id="home-pricing-heading" class="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Where Do You Need Help?
              </h2>
            </div>
            <a routerLink="/pricing" class="text-xs sm:text-sm font-heading font-bold text-electric-violet hover:text-sunset-rose underline underline-offset-4 transition-colors shrink-0">
              Compare inclusions & timelines →
            </a>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            @for (service of prices; track service.slug) {
              <a [routerLink]="['/services', service.slug]" class="flex flex-col justify-between p-4 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-sunset-rose/40 hover:shadow-md transition-all group">
                <div>
                  <h3 class="font-heading font-bold text-sm text-slate-900 group-hover:text-sunset-rose transition-colors leading-snug">{{ service.name }}</h3>
                  <p class="text-[11px] font-mono text-slate-500 mt-1">{{ service.time }}</p>
                </div>
                <div class="mt-4 pt-3 border-t border-slate-200/80 flex items-baseline justify-between gap-2">
                  <div>
                    <span class="text-xs font-mono uppercase text-slate-500 block">From @if (service.standardFee) { <span class="line-through ml-1">{{ service.standardFee }}</span> }</span>
                    <span class="font-heading font-black text-lg text-slate-900">{{ service.fee }}</span>
                    <span class="text-xs text-slate-600 block">{{ service.unit }}</span>
                  </div>
                  <span class="text-electric-violet font-bold text-base group-hover:translate-x-0.5 transition-transform" aria-hidden="true">→</span>
                </div>
              </a>
            }
          </div>
          <p class="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
            Founding-client rates (first 10 clients or till 31 March 2027), excl. GST. Ad spend, hosting, domains, BSP & software paid directly by you. <a routerLink="/pricing" fragment="justification" class="font-semibold text-electric-violet hover:text-sunset-rose underline underline-offset-4">Why these rates? Compare market benchmarks →</a>
          </p>
        </div>
      </section>

      <!-- 6. INTERACTIVE ROI CALCULATOR -->
      <app-roi-calculator (claimBlueprint)="onClaimBlueprint($event)"></app-roi-calculator>

      <!-- 7. ILLUSTRATIVE USE CASES -->
      <app-case-studies></app-case-studies>

      <!-- 8. PROJECT PROCESS -->
      <app-blueprint></app-blueprint>

      <!-- 9. BUSINESSES & PROJECT IDEAS (Light Cyber Sunset Theme) -->
      <app-social-proof></app-social-proof>

      <!-- 10. PRACTICAL GUIDES HUB -->
      <section class="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" aria-labelledby="home-guides-heading">
        <div class="text-center max-w-2xl mx-auto mb-7">
          <span class="text-xs font-mono uppercase tracking-wider text-sunset-rose font-bold">Sourced Guides</span>
          <h2 id="home-guides-heading" class="font-heading text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2 mb-3">Practical Guides From YourGrowth</h2>
          <p class="text-sm sm:text-base text-slate-600 leading-relaxed">Clear answers on business websites, Facebook and Instagram ads, and WhatsApp Business API rules in India.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          @for (guide of guides; track guide.slug) {
            <article class="flex flex-col p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-slate-200 shadow-sm hover:border-sunset-rose/35 hover:shadow-md transition-all">
              <h3 class="font-heading font-bold text-base sm:text-lg text-slate-900 mb-2 leading-snug">
                <a [routerLink]="'/guides/' + guide.slug" class="hover:text-sunset-rose transition-colors">{{ guide.title }}</a>
              </h3>
              <p class="text-sm leading-relaxed text-slate-600 mb-4 flex-1">{{ guide.keyTakeaways[0] }}</p>
              <a [routerLink]="'/guides/' + guide.slug" class="text-xs font-heading font-bold text-electric-violet hover:text-sunset-rose transition-colors">Read Guide ({{ guide.readMinutes }} min) →</a>
            </article>
          }
        </div>
        <p class="mt-6 text-center text-sm text-slate-600"><a routerLink="/guides" class="font-semibold text-electric-violet underline underline-offset-4">Browse all YourGrowth guides →</a></p>
      </section>

      <app-faq></app-faq>

    </div>
  `
})
export class HomeComponent {
  public readonly showHeroAnimation = signal(false);
  public readonly codeCopied = signal(false);
  public readonly newYear = NEW_YEAR_OFFER;
  public readonly referral = REFERRAL_OFFER;
  public readonly prices = STARTING_PRICES;
  public readonly guides = GUIDES;

  public copyOfferCode() {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    void navigator.clipboard.writeText(this.newYear.code).then(() => {
      this.codeCopied.set(true);
      setTimeout(() => this.codeCopied.set(false), 2500);
    }).catch(() => {});
  }

  constructor() {
    afterNextRender(() => this.showHeroAnimation.set(
      window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)').matches
    ));
  }

  @Output() openLeadModal = new EventEmitter<CalculatorMetrics | undefined>();

  public onOpenAudit() {
    this.openLeadModal.emit();
  }

  public onClaimBlueprint(metrics: CalculatorMetrics) {
    this.openLeadModal.emit(metrics);
  }
}
