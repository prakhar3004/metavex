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
import { GUIDES } from '../../pages/guides/guides.data';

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
          <p class="max-w-2xl text-slate-600 text-base sm:text-lg font-normal leading-relaxed mb-6 sm:mb-7 px-1 sm:px-0">
            Getting clicks, but too few customers? Make the next step easier. YourGrowth builds fast websites, runs Meta ads, and connects WhatsApp follow-ups so interested people can explore your offer, get answers, and reach your team.
          </p>

          <!-- Dual Magnetic CTAs -->
          <div class="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-8 sm:mb-10 w-full sm:w-auto px-2 sm:px-0">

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

            <!-- Secondary Explore Services CTA -->
            <a
              routerLink="/services"
              class="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-3.5 rounded-2xl bg-white/90 hover:bg-white border border-slate-200/90 hover:border-sunset-rose/40 text-slate-800 hover:text-slate-950 font-heading font-bold text-xs sm:text-sm tracking-wide backdrop-blur-xl shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2">
              <span>Find the Right Service</span>
              <span class="text-xs font-mono text-sunset-rose">→</span>
            </a>

          </div>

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
              <span class="text-xl sm:text-2xl block mb-1.5">⚡</span>
              <span class="font-heading font-bold text-xs sm:text-sm text-slate-900 block group-hover:text-sunset-rose">Services</span>
              <span class="text-[9px] sm:text-[10px] font-mono text-slate-500">Find your fit</span>
            </a>

            <a routerLink="/comparison" class="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-sunset-rose/40 text-center transition-all hover:shadow-md group flex flex-col items-center justify-center">
              <span class="text-xl sm:text-2xl block mb-1.5">⚖️</span>
              <span class="font-heading font-bold text-xs sm:text-sm text-slate-900 block group-hover:text-sunset-rose">Comparison</span>
              <span class="text-[9px] sm:text-[10px] font-mono text-slate-500">Spot the gaps</span>
            </a>

            <a routerLink="/calculator" class="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-sunset-rose/40 text-center transition-all hover:shadow-md group flex flex-col items-center justify-center">
              <span class="text-xl sm:text-2xl block mb-1.5">📊</span>
              <span class="font-heading font-bold text-xs sm:text-sm text-slate-900 block group-hover:text-sunset-rose">Growth Planner</span>
              <span class="text-[9px] sm:text-[10px] font-mono text-slate-500">Try a scenario</span>
            </a>

            <a routerLink="/case-studies" class="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-sunset-rose/40 text-center transition-all hover:shadow-md group flex flex-col items-center justify-center">
              <span class="text-xl sm:text-2xl block mb-1.5">📁</span>
              <span class="font-heading font-bold text-xs sm:text-sm text-slate-900 block group-hover:text-sunset-rose">Use Cases</span>
              <span class="text-[9px] sm:text-[10px] font-mono text-slate-500">Example solutions</span>
            </a>

            <a routerLink="/process" class="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-sunset-rose/40 text-center transition-all hover:shadow-md group flex flex-col items-center justify-center">
              <span class="text-xl sm:text-2xl block mb-1.5">🛣️</span>
              <span class="font-heading font-bold text-xs sm:text-sm text-slate-900 block group-hover:text-sunset-rose">Our Process</span>
              <span class="text-[9px] sm:text-[10px] font-mono text-slate-500">Plan to launch</span>
            </a>

            <a routerLink="/contact" class="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-sunset-rose/40 text-center transition-all hover:shadow-md group flex flex-col items-center justify-center">
              <span class="text-xl sm:text-2xl block mb-1.5">📞</span>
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

      <!-- 5. INTERACTIVE ROI CALCULATOR -->
      <app-roi-calculator (claimBlueprint)="onClaimBlueprint($event)"></app-roi-calculator>

      <!-- 6. ILLUSTRATIVE USE CASES -->
      <app-case-studies></app-case-studies>

      <!-- 7. PROJECT PROCESS -->
      <app-blueprint></app-blueprint>

      <!-- 8. WORKING PRINCIPLES -->
      <app-social-proof></app-social-proof>

      <!-- 9. PRACTICAL GUIDES HUB -->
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
  public readonly guides = GUIDES;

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
