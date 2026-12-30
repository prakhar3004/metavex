import { Component, EventEmitter, Output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PAGE_FAQS } from '../../content/aeo-geo.data';
import {
  ADS_ADDONS,
  AUTOMATION_PACKAGES,
  CARE_PACKAGES,
  CRM_AND_AI_ITEMS,
  DEV_SUPPORT_ITEMS,
  DIRECT_RUNNING_COSTS,
  GROWTH_BUNDLES,
  KEY_CONDITIONS,
  LAUNCH_OFFER,
  NEW_YEAR_OFFER,
  MARKET_COMPARISON,
  MARKET_POSITIONING,
  MARKET_SOURCES,
  META_ADS_PACKAGES,
  PRICING_PRINCIPLES,
  REFERRAL_OFFER,
  SOCIAL_ADDONS,
  SOCIAL_PACKAGES,
  STARTING_PRICES,
  STORE_PACKAGES,
  WEBSITE_ADDONS,
  WEBSITE_PACKAGES,
  WHATSAPP_ADDONS,
  WHATSAPP_PACKAGES
} from '../../content/pricing';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="pt-6 sm:pt-14 pb-12 sm:pb-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <!-- Centered Page Header (Cyber Sunset Light Theme) -->
        <div class="text-center max-w-4xl mx-auto mb-8 sm:mb-10">
          <nav aria-label="Breadcrumb" class="flex items-center justify-center gap-2 mb-3">
            <a routerLink="/" class="text-xs font-mono text-slate-500 hover:text-slate-900">Home</a>
            <span class="text-xs font-mono text-slate-400" aria-hidden="true">/</span>
            <span class="text-xs font-mono text-sunset-rose font-bold uppercase" aria-current="page">Pricing</span>
          </nav>

          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sunset-rose/10 border border-sunset-rose/25 text-sunset-rose text-xs font-mono font-bold uppercase tracking-wider mb-4">
            <span class="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-sunset-rose opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-sunset-rose"></span>
            </span>
            {{ offer.edition }}
          </div>

          <h1 class="font-heading text-3xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight mb-4">
            Clear Prices for Every Service.
            <span class="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-sunset-rose via-electric-violet to-cyber-cyan">
              Founding-Client Offers & Market Proof.
            </span>
          </h1>

          <p class="max-w-2xl mx-auto text-slate-600 text-sm sm:text-lg leading-relaxed">
            Every package is broken down feature by feature, alongside what Indian freelancers and agencies publicly charge (Dec 2026). Fixed prices in writing, no hidden costs, and every account stays in your name.
          </p>

          <div class="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
            <button
              type="button"
              (click)="openLeadModal.emit()"
              class="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sunset-rose via-electric-violet to-cyber-cyan text-white font-heading font-bold text-sm shadow-md hover:scale-105 active:scale-95 transition-all">
              Book Free 30-Min Growth Audit →
            </button>
            <a
              href="#justification"
              class="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white border border-slate-200 hover:border-sunset-rose/40 text-slate-800 font-heading font-bold text-sm hover:bg-slate-50 transition-all text-center">
              Why These Rates? ↓
            </a>
          </div>

          <p class="mt-3 text-xs sm:text-sm font-mono text-slate-600">{{ offer.gstNote }}</p>
        </div>

        <!-- New Year 2027 Offer (Non-stackable, Cyber Sunset Light Theme) -->
        <section id="new-year-offer" class="max-w-5xl mx-auto mb-6 scroll-mt-24" aria-labelledby="ny-heading">
          <div class="p-1 rounded-2xl sm:rounded-3xl gradient-border-wrapper shadow-md">
            <div class="gradient-border-inner p-5 sm:p-6 rounded-[14px] sm:rounded-[22px] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-2 mb-1.5">
                  <span class="px-2.5 py-1 rounded-full bg-gradient-to-r from-sunset-rose to-electric-violet text-white text-xs font-mono font-bold uppercase tracking-wider">{{ newYear.badge }} · {{ newYear.discount }}</span>
                  <span class="text-xs font-mono text-slate-600 font-semibold">Book by {{ newYear.validTill }}</span>
                </div>
                <h2 id="ny-heading" class="font-heading text-xl sm:text-2xl font-extrabold text-slate-900">{{ newYear.headline }}</h2>
                <p class="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">{{ newYear.summary }}</p>
                <p class="text-xs text-slate-600 mt-2 leading-relaxed">{{ newYear.terms }}</p>
              </div>
              <div class="flex flex-col gap-2 shrink-0 md:w-52">
                <button type="button" (click)="copyOfferCode()" [attr.aria-label]="'Copy offer code ' + newYear.code" class="min-h-11 px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-white border border-dashed border-electric-violet/60 text-slate-900 font-mono text-xs sm:text-sm font-bold tracking-wider">
                  {{ codeCopied() ? 'Copied!' : newYear.code }}
                </button>
                <button type="button" (click)="openLeadModal.emit()" class="min-h-11 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-950 text-white font-heading font-bold text-xs sm:text-sm">
                  Claim Offer →
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- Founding-Client Offer Banner (Cyber Sunset Light Gradient Border) -->
        <section class="max-w-5xl mx-auto mb-8 sm:mb-10" aria-labelledby="launch-offer-heading">
          <div class="p-1 rounded-2xl sm:rounded-3xl gradient-border-wrapper shadow-md">
            <div class="gradient-border-inner p-5 sm:p-7 rounded-[14px] sm:rounded-[22px]">
              <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                <div>
                  <span class="text-xs font-mono uppercase tracking-wider text-sunset-rose font-bold">Valid till {{ offer.validTill }}</span>
                  <h2 id="launch-offer-heading" class="font-heading text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                    Founding-Client Launch Rates ({{ offer.discountSummary }})
                  </h2>
                </div>
                <span class="inline-flex self-start md:self-center items-center px-3 py-1.5 rounded-full bg-sunset-rose/10 border border-sunset-rose/25 text-sunset-rose text-xs font-mono font-bold">
                  {{ offer.slots }}
                </span>
              </div>
              <p class="text-sm text-slate-600 leading-relaxed mb-4">
                As a growing startup, we price our first projects closer to freelancer bands to win long-term trust. Struck-out amounts show our standard rates applying from {{ offer.standardFrom }} (or once the 10 founding slots fill, whichever comes first).
              </p>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs sm:text-sm">
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <strong class="font-heading text-slate-900 block">7-Day One-Page</strong>
                  <span class="text-slate-600">Launch at ₹9,999 (std ₹13,499)</span>
                </div>
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <strong class="font-heading text-slate-900 block">Website Bonus</strong>
                  <span class="text-slate-600">1 free add-on worth up to ₹5,999 (Starter+)</span>
                </div>
                <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <strong class="font-heading text-slate-900 block">Free Ads Setup</strong>
                  <span class="text-slate-600">Worth ₹9,999 w/ 3-mo Growth or Scale</span>
                </div>
                <div id="referral-offer" class="p-3.5 rounded-xl bg-purple-50/70 border border-purple-200 scroll-mt-24">
                  <strong class="font-heading text-slate-900 block">{{ referral.badge }}</strong>
                  <span class="text-slate-700"><strong>{{ referral.discount }}</strong> (max 4 / 20% per invoice) or ₹2,500 on projects &gt;₹25k</span>
                </div>
              </div>
              <div class="mt-4 pt-4 border-t border-slate-200/90 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <strong class="font-heading font-bold text-slate-900">{{ referral.headline }}:</strong> {{ referral.summary }} <span class="text-slate-600">{{ referral.terms }}</span>
              </div>
            </div>
          </div>
        </section>

        <!-- Section Jump Navigation (Works without JS!) -->
        <nav aria-label="Jump to pricing section" class="flex flex-wrap justify-center gap-2 mb-10">
          @for (link of jumpLinks; track link.id) {
            <a [href]="'#' + link.id" class="px-3.5 py-2 rounded-full bg-white border border-slate-200 hover:border-sunset-rose/40 text-xs font-heading font-bold text-slate-700 hover:text-sunset-rose shadow-xs transition-colors">
              {{ link.label }}
            </a>
          }
        </nav>

        <!-- Quick Starting Prices Overview -->
        <section class="mb-12 sm:mb-16" aria-labelledby="quick-start-heading">
          <div class="text-center max-w-2xl mx-auto mb-6">
            <span class="text-xs font-mono uppercase tracking-wider text-sunset-rose font-bold">Quick Overview</span>
            <h2 id="quick-start-heading" class="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Starting Prices by Service</h2>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            @for (item of starting; track item.slug) {
              <article class="flex flex-col p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white border border-slate-200 shadow-sm hover:border-sunset-rose/40 transition-colors">
                <h3 class="font-heading font-bold text-base text-slate-900">
                  <a [routerLink]="['/services', item.slug]" class="hover:text-sunset-rose transition-colors">{{ item.name }} →</a>
                </h3>
                <div class="mt-3">
                  @if (item.standardFee) {
                    <span class="text-xs font-mono text-slate-500 line-through mr-1.5">{{ item.standardFee }}</span>
                  }
                  <span class="block font-heading text-2xl font-black text-slate-900">from {{ item.fee }}</span>
                  <span class="text-xs font-mono text-slate-600">{{ item.unit }}</span>
                </div>
                <p class="text-xs text-slate-600 leading-relaxed mt-3 flex-1">{{ item.scope }}</p>
                <p class="text-xs font-mono text-electric-violet mt-3 pt-2.5 border-t border-slate-100">Market: {{ item.marketRange }}</p>
              </article>
            }
          </div>
        </section>

        <!-- 01 · WEBSITES & ONLINE STORES -->
        <section id="websites" class="mb-14 sm:mb-16 scroll-mt-24" aria-labelledby="websites-heading">
          <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
            <div>
              <span class="text-xs font-mono uppercase tracking-wider text-sunset-rose font-bold">01 · Websites & Online Stores</span>
              <h2 id="websites-heading" class="font-heading text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1">Business Websites</h2>
              <p class="text-sm text-slate-600 mt-2 max-w-2xl">Every website includes SSL, mobile/tablet/desktop layouts, spam-protected contact form, WhatsApp click-to-chat, Maps, titles/sitemap, compressed images, privacy page template and full handover logins.</p>
            </div>
            <a routerLink="/services/website-development" class="text-xs sm:text-sm font-heading font-bold text-electric-violet hover:text-sunset-rose underline underline-offset-4 shrink-0">Website service details →</a>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
            @for (pkg of websites; track pkg.name) {
              <article class="flex flex-col p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border shadow-sm transition-all"
                [class.border-2]="pkg.recommended"
                [class.border-electric-violet]="pkg.recommended"
                [class.border-slate-200]="!pkg.recommended">
                @if (pkg.badge) {
                  <span class="self-start px-2.5 py-1 rounded-full bg-gradient-to-r from-sunset-rose to-electric-violet text-white text-xs font-mono font-bold uppercase tracking-wider mb-3">{{ pkg.badge }}</span>
                }
                <h3 class="font-heading font-bold text-xl text-slate-900">{{ pkg.name }}</h3>
                <p class="text-xs font-mono text-slate-600 mt-0.5">{{ pkg.subtitle }}</p>
                <div class="mt-4">
                  @if (pkg.standardFee) {
                    <span class="text-sm font-mono text-slate-500 line-through block">{{ pkg.standardFee }}</span>
                  }
                  <p class="font-heading text-3xl font-black text-slate-900">{{ pkg.fee }}</p>
                  <p class="text-xs font-mono text-slate-600">{{ pkg.unit }}</p>
                  @if (pkg.saving) {
                    <span class="mt-2 inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-semibold">{{ pkg.saving }}</span>
                  }
                </div>
                <ul class="mt-4 space-y-2 text-sm text-slate-700 flex-1">
                  @for (feat of pkg.features; track feat) {
                    <li class="flex items-start gap-2"><span class="text-emerald-700 font-bold shrink-0" aria-hidden="true">✓</span><span>{{ feat }}</span></li>
                  }
                </ul>
                <div class="mt-5 pt-4 border-t border-slate-100 text-xs font-mono text-slate-600 space-y-1">
                  <p><strong class="text-slate-900">Delivery:</strong> {{ pkg.delivery }}</p>
                  <p><strong class="text-slate-900">Indian market:</strong> {{ pkg.market }}</p>
                </div>
              </article>
            }
          </div>

          <div class="mt-5 p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 text-sm text-slate-800">
            <strong class="font-heading font-bold">Founding bonus (Starter Website and above):</strong>
            Choose one free — WhatsApp Business setup (₹2,999), first month of Essential Care (₹2,999), or Google Business Profile setup (₹5,999, Growth Website & above). Not applicable on the One-Page Website.
          </div>

          <!-- Online Stores, Revamps & Custom Apps -->
          <h3 class="font-heading text-xl sm:text-2xl font-extrabold text-slate-900 mt-10 mb-4">Online Stores, Revamps & Custom Web Apps</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
            @for (pkg of stores; track pkg.name) {
              <article class="flex flex-col p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border shadow-sm"
                [class.border-2]="pkg.recommended"
                [class.border-electric-violet]="pkg.recommended"
                [class.border-slate-200]="!pkg.recommended">
                @if (pkg.badge) {
                  <span class="self-start px-2.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-electric-violet text-xs font-mono font-bold mb-3">{{ pkg.badge }}</span>
                }
                <h4 class="font-heading font-bold text-lg text-slate-900">{{ pkg.name }}</h4>
                <p class="text-xs font-mono text-slate-600 mt-0.5">{{ pkg.subtitle }}</p>
                <div class="mt-3">
                  @if (pkg.standardFee) {
                    <span class="text-sm font-mono text-slate-500 line-through block">{{ pkg.standardFee }}</span>
                  }
                  <p class="font-heading text-2xl sm:text-3xl font-black text-slate-900">{{ pkg.fee }}</p>
                  <p class="text-xs font-mono text-slate-600">{{ pkg.unit }}</p>
                  @if (pkg.saving) {
                    <span class="mt-2 inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-semibold">{{ pkg.saving }}</span>
                  }
                </div>
                <ul class="mt-4 space-y-2 text-sm text-slate-700 flex-1">
                  @for (feat of pkg.features; track feat) {
                    <li class="flex items-start gap-2"><span class="text-emerald-700 font-bold shrink-0" aria-hidden="true">✓</span><span>{{ feat }}</span></li>
                  }
                </ul>
                <div class="mt-4 pt-3 border-t border-slate-100 text-xs font-mono text-slate-600 space-y-1">
                  <p><strong class="text-slate-900">Delivery:</strong> {{ pkg.delivery }}</p>
                  <p><strong class="text-slate-900">Market:</strong> {{ pkg.market }}</p>
                </div>
              </article>
            }
          </div>

          <details class="mt-6 rounded-2xl bg-white border border-slate-200 shadow-sm p-4 sm:p-6">
            <summary class="min-h-11 cursor-pointer font-heading text-base font-bold text-slate-900 py-1">Website features & add-ons, priced one by one (17 items)</summary>
            <div class="mt-4 overflow-x-auto">
              <table class="w-full text-left border-collapse text-sm">
                <thead>
                  <tr class="border-b border-slate-200 text-xs font-mono uppercase text-slate-600">
                    <th class="py-2.5 pr-4">Feature</th>
                    <th class="py-2.5 pr-4">Delivery</th>
                    <th class="py-2.5 pr-4">Market</th>
                    <th class="py-2.5 text-right">Our price</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  @for (item of websiteAddons; track item.name) {
                    <tr>
                      <td class="py-3 pr-4"><strong class="text-slate-900 block">{{ item.name }}</strong><span class="text-xs text-slate-600">{{ item.detail }}</span></td>
                      <td class="py-3 pr-4 text-xs font-mono text-slate-600 whitespace-nowrap">{{ item.delivery }}</td>
                      <td class="py-3 pr-4 text-xs font-mono text-slate-600 whitespace-nowrap">{{ item.market }}</td>
                      <td class="py-3 text-right whitespace-nowrap"><strong class="font-heading text-slate-900 block">{{ item.fee }}</strong><span class="text-xs text-slate-600">{{ item.unit }}</span></td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </details>
        </section>

        <!-- 02 · WEBSITE CARE & DEVELOPMENT -->
        <section id="care" class="mb-14 sm:mb-16 scroll-mt-24" aria-labelledby="care-heading">
          <div class="mb-6">
            <span class="text-xs font-mono uppercase tracking-wider text-sunset-rose font-bold">02 · Website Care & Development</span>
            <h2 id="care-heading" class="font-heading text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1">Keep It Fast, Safe & Updated</h2>
            <p class="text-sm text-slate-600 mt-2 max-w-2xl">Monthly care billed in advance (cancel with 30 days’ notice). Pay yearly for 1 month free. Hosting & domain fees are paid directly by you.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            @for (pkg of care; track pkg.name) {
              <article class="flex flex-col p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border shadow-sm"
                [class.border-2]="pkg.recommended"
                [class.border-electric-violet]="pkg.recommended"
                [class.border-slate-200]="!pkg.recommended">
                @if (pkg.badge) {
                  <span class="self-start px-2.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-electric-violet text-xs font-mono font-bold mb-3">{{ pkg.badge }}</span>
                }
                <h3 class="font-heading font-bold text-xl text-slate-900">{{ pkg.name }}</h3>
                <p class="text-xs font-mono text-slate-600 mt-0.5">{{ pkg.subtitle }}</p>
                <p class="font-heading text-3xl font-black text-slate-900 mt-4">{{ pkg.fee }}</p>
                <p class="text-xs font-mono text-slate-600">{{ pkg.unit }}</p>
                <ul class="mt-4 space-y-2 text-sm text-slate-700 flex-1">
                  @for (feat of pkg.features; track feat) {
                    <li class="flex items-start gap-2"><span class="text-emerald-700 font-bold shrink-0" aria-hidden="true">✓</span><span>{{ feat }}</span></li>
                  }
                </ul>
                <p class="mt-4 pt-3 border-t border-slate-100 text-xs font-mono text-slate-600"><strong class="text-slate-900">Market:</strong> {{ pkg.market }}</p>
              </article>
            }
          </div>
          <details class="mt-5 rounded-2xl bg-white border border-slate-200 shadow-sm p-4 sm:p-6">
            <summary class="min-h-11 cursor-pointer font-heading text-base font-bold text-slate-900 py-1">Dev hours, pay-as-you-go support & emergency recovery</summary>
            <div class="mt-4 overflow-x-auto">
              <table class="w-full text-left border-collapse text-sm">
                <thead><tr class="border-b border-slate-200 text-xs font-mono uppercase text-slate-600"><th class="py-2 pr-4">Service</th><th class="py-2 pr-4">Market</th><th class="py-2 text-right">Our price</th></tr></thead>
                <tbody class="divide-y divide-slate-100">
                  @for (item of devSupport; track item.name) {
                    <tr>
                      <td class="py-3 pr-4"><strong class="text-slate-900 block">{{ item.name }}</strong><span class="text-xs text-slate-600">{{ item.detail }}</span></td>
                      <td class="py-3 pr-4 text-xs font-mono text-slate-600 whitespace-nowrap">{{ item.market }}</td>
                      <td class="py-3 text-right whitespace-nowrap"><strong class="font-heading text-slate-900 block">{{ item.fee }}</strong><span class="text-xs text-slate-600">{{ item.unit }}</span></td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </details>
        </section>

        <!-- 03 · META ADS -->
        <section id="meta-ads" class="mb-14 sm:mb-16 scroll-mt-24" aria-labelledby="meta-ads-heading">
          <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
            <div>
              <span class="text-xs font-mono uppercase tracking-wider text-sunset-rose font-bold">03 · Meta Ads</span>
              <h2 id="meta-ads-heading" class="font-heading text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1">Facebook & Instagram Ads</h2>
              <p class="text-sm text-slate-600 mt-2 max-w-2xl">Ad spend is paid directly by you to Meta (card/UPI). Meta adds 18% GST on ad spend. Recommended test start: ₹15,000–₹25,000/month.</p>
            </div>
            <a routerLink="/services/meta-ads" class="text-xs sm:text-sm font-heading font-bold text-electric-violet hover:text-sunset-rose underline underline-offset-4 shrink-0">Meta Ads service details →</a>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            @for (pkg of metaAds; track pkg.name) {
              <article class="flex flex-col p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border shadow-sm"
                [class.border-2]="pkg.recommended"
                [class.border-electric-violet]="pkg.recommended"
                [class.border-slate-200]="!pkg.recommended">
                @if (pkg.badge) {
                  <span class="self-start px-2.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-electric-violet text-xs font-mono font-bold mb-3">{{ pkg.badge }}</span>
                }
                <h3 class="font-heading font-bold text-xl text-slate-900">{{ pkg.name }}</h3>
                <p class="text-xs font-mono text-slate-600 mt-0.5">{{ pkg.subtitle }}</p>
                <p class="font-heading text-3xl font-black text-slate-900 mt-4">{{ pkg.fee }}</p>
                <p class="text-xs font-mono text-slate-600">{{ pkg.unit }}</p>
                <ul class="mt-4 space-y-2 text-sm text-slate-700 flex-1">
                  @for (feat of pkg.features; track feat) {
                    <li class="flex items-start gap-2"><span class="text-emerald-700 font-bold shrink-0" aria-hidden="true">✓</span><span>{{ feat }}</span></li>
                  }
                </ul>
                <p class="mt-4 pt-3 border-t border-slate-100 text-xs font-mono text-slate-600"><strong class="text-slate-900">Market:</strong> {{ pkg.market }}</p>
              </article>
            }
          </div>

          <div class="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <h3 class="font-heading font-bold text-base text-slate-900 mb-2">Example: What One Month of Ads Growth Costs</h3>
              <p class="text-sm text-slate-700 leading-relaxed">
                <strong>₹75,000</strong> ad spend (to Meta) + <strong>₹13,500</strong> Meta 18% GST + <strong>₹17,999</strong> management fee = <strong>≈ ₹1,06,499</strong> total (+ GST on our fee where applicable).
              </p>
            </div>
            <div class="p-5 rounded-2xl bg-sky-50/70 border border-sky-200">
              <h3 class="font-heading font-bold text-base text-slate-900 mb-2">Ads That Follow Indian Rules</h3>
              <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Clinics/doctors (NMC 2026: no testimonials, before/after or guaranteed results) · Real estate (RERA registration number & website) · Coaching (CCPA 2024: no “100% selection” guarantees) · Weight-loss/cosmetic (18+, Meta rules).
              </p>
            </div>
          </div>

          <details class="mt-5 rounded-2xl bg-white border border-slate-200 shadow-sm p-4 sm:p-6">
            <summary class="min-h-11 cursor-pointer font-heading text-base font-bold text-slate-900 py-1">Ads setup & creative add-ons</summary>
            <div class="mt-4 overflow-x-auto">
              <table class="w-full text-left border-collapse text-sm">
                <thead><tr class="border-b border-slate-200 text-xs font-mono uppercase text-slate-600"><th class="py-2 pr-4">Service</th><th class="py-2 pr-4">Delivery</th><th class="py-2 pr-4">Market</th><th class="py-2 text-right">Our price</th></tr></thead>
                <tbody class="divide-y divide-slate-100">
                  @for (item of adsAddons; track item.name) {
                    <tr>
                      <td class="py-3 pr-4"><strong class="text-slate-900 block">{{ item.name }}</strong><span class="text-xs text-slate-600">{{ item.detail }}</span></td>
                      <td class="py-3 pr-4 text-xs font-mono text-slate-600 whitespace-nowrap">{{ item.delivery }}</td>
                      <td class="py-3 pr-4 text-xs font-mono text-slate-600 whitespace-nowrap">{{ item.market }}</td>
                      <td class="py-3 text-right whitespace-nowrap"><strong class="font-heading text-slate-900 block">{{ item.fee }}</strong><span class="text-xs text-slate-600">{{ item.unit }}</span></td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </details>
        </section>

        <!-- 04 · SOCIAL MEDIA & CONTENT -->
        <section id="social" class="mb-14 sm:mb-16 scroll-mt-24" aria-labelledby="social-heading">
          <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
            <div>
              <span class="text-xs font-mono uppercase tracking-wider text-sunset-rose font-bold">04 · Social Media & Content</span>
              <h2 id="social-heading" class="font-heading text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1">Social Media Management</h2>
              <p class="text-sm text-slate-600 mt-2 max-w-2xl">Founding prices stay locked for your first 6 months (while the plan runs continuously). 3-month minimum, then 30 days’ notice.</p>
            </div>
            <a routerLink="/services/social-media-content" class="text-xs sm:text-sm font-heading font-bold text-electric-violet hover:text-sunset-rose underline underline-offset-4 shrink-0">Social media details →</a>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            @for (pkg of social; track pkg.name) {
              <article class="flex flex-col p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border shadow-sm"
                [class.border-2]="pkg.recommended"
                [class.border-electric-violet]="pkg.recommended"
                [class.border-slate-200]="!pkg.recommended">
                @if (pkg.badge) {
                  <span class="self-start px-2.5 py-1 rounded-full bg-gradient-to-r from-sunset-rose to-electric-violet text-white text-xs font-mono font-bold mb-3">{{ pkg.badge }}</span>
                }
                <h3 class="font-heading font-bold text-xl text-slate-900">{{ pkg.name }}</h3>
                <p class="text-xs font-mono text-slate-600 mt-0.5">{{ pkg.subtitle }}</p>
                <div class="mt-4">
                  @if (pkg.standardFee) {
                    <span class="text-sm font-mono text-slate-500 line-through block">{{ pkg.standardFee }}</span>
                  }
                  <p class="font-heading text-3xl font-black text-slate-900">{{ pkg.fee }}</p>
                  <p class="text-xs font-mono text-slate-600">{{ pkg.unit }}</p>
                  @if (pkg.saving) {
                    <span class="mt-2 inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-semibold">{{ pkg.saving }}</span>
                  }
                </div>
                <ul class="mt-4 space-y-2 text-sm text-slate-700 flex-1">
                  @for (feat of pkg.features; track feat) {
                    <li class="flex items-start gap-2"><span class="text-emerald-700 font-bold shrink-0" aria-hidden="true">✓</span><span>{{ feat }}</span></li>
                  }
                </ul>
                <p class="mt-4 pt-3 border-t border-slate-100 text-xs font-mono text-slate-600"><strong class="text-slate-900">Market:</strong> {{ pkg.market }}</p>
              </article>
            }
          </div>
          <div class="mt-4 p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs sm:text-sm text-slate-800 space-y-1.5">
            <strong class="font-heading font-bold block">Shoot conditions (apply to Social Growth, Social Premium & à la carte shoots):</strong>
            <p>Shoot rates cover the primary shoot city confirmed in your written proposal; outside coverage area, travel, stay and local transport are billed at actual cost. Subject to crew availability and 48-hour rescheduling notice (late cancellations may incur non-recoverable booking charges). Shot list is approved before the shoot; studio rental, props, talent/models and extra hours are extra; raw footage is shared after payment; music uses licensed or in-app libraries only.</p>
          </div>
          <details class="mt-5 rounded-2xl bg-white border border-slate-200 shadow-sm p-4 sm:p-6">
            <summary class="min-h-11 cursor-pointer font-heading text-base font-bold text-slate-900 py-1">À la carte Reels, shoots, GBP & Local SEO</summary>
            <div class="mt-4 overflow-x-auto">
              <table class="w-full text-left border-collapse text-sm">
                <thead><tr class="border-b border-slate-200 text-xs font-mono uppercase text-slate-600"><th class="py-2 pr-4">Service</th><th class="py-2 pr-4">Delivery</th><th class="py-2 pr-4">Market</th><th class="py-2 text-right">Our price</th></tr></thead>
                <tbody class="divide-y divide-slate-100">
                  @for (item of socialAddons; track item.name) {
                    <tr>
                      <td class="py-3 pr-4"><strong class="text-slate-900 block">{{ item.name }}</strong><span class="text-xs text-slate-600">{{ item.detail }}</span></td>
                      <td class="py-3 pr-4 text-xs font-mono text-slate-600 whitespace-nowrap">{{ item.delivery }}</td>
                      <td class="py-3 pr-4 text-xs font-mono text-slate-600 whitespace-nowrap">{{ item.market }}</td>
                      <td class="py-3 text-right whitespace-nowrap"><strong class="font-heading text-slate-900 block">{{ item.fee }}</strong><span class="text-xs text-slate-600">{{ item.unit }}</span></td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </details>
        </section>

        <!-- 05 · WHATSAPP MARKETING & BOTS -->
        <section id="whatsapp" class="mb-14 sm:mb-16 scroll-mt-24" aria-labelledby="whatsapp-heading">
          <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
            <div>
              <span class="text-xs font-mono uppercase tracking-wider text-sunset-rose font-bold">05 · WhatsApp Marketing & Bots</span>
              <h2 id="whatsapp-heading" class="font-heading text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1">WhatsApp Setup, Bots & AI Assistant</h2>
              <p class="text-sm text-slate-600 mt-2 max-w-2xl">BSP platform and Meta per-message fees are billed directly to you at actual rates. All bots enforce opt-in and human handover rules.</p>
            </div>
            <a routerLink="/services/whatsapp-automation" class="text-xs sm:text-sm font-heading font-bold text-electric-violet hover:text-sunset-rose underline underline-offset-4 shrink-0">WhatsApp service details →</a>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
            @for (pkg of whatsapp; track pkg.name) {
              <article class="flex flex-col p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border shadow-sm"
                [class.border-2]="pkg.recommended"
                [class.border-electric-violet]="pkg.recommended"
                [class.border-slate-200]="!pkg.recommended">
                @if (pkg.badge) {
                  <span class="self-start px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-bold mb-3">{{ pkg.badge }}</span>
                }
                <h3 class="font-heading font-bold text-xl text-slate-900">{{ pkg.name }}</h3>
                <p class="text-xs font-mono text-slate-600 mt-0.5">{{ pkg.subtitle }}</p>
                <div class="mt-4">
                  @if (pkg.standardFee) {
                    <span class="text-sm font-mono text-slate-500 line-through block">{{ pkg.standardFee }}</span>
                  }
                  <p class="font-heading text-2xl sm:text-3xl font-black text-slate-900">{{ pkg.fee }}</p>
                  <p class="text-xs font-mono text-slate-600">{{ pkg.unit }}</p>
                  @if (pkg.saving) {
                    <span class="mt-2 inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-semibold">{{ pkg.saving }}</span>
                  }
                </div>
                <ul class="mt-4 space-y-2 text-sm text-slate-700 flex-1">
                  @for (feat of pkg.features; track feat) {
                    <li class="flex items-start gap-2"><span class="text-emerald-700 font-bold shrink-0" aria-hidden="true">✓</span><span>{{ feat }}</span></li>
                  }
                </ul>
                <div class="mt-4 pt-3 border-t border-slate-100 text-xs font-mono text-slate-600 space-y-1">
                  <p><strong class="text-slate-900">Delivery:</strong> {{ pkg.delivery }}</p>
                  <p><strong class="text-slate-900">Market:</strong> {{ pkg.market }}</p>
                </div>
              </article>
            }
          </div>
          <p class="mt-4 p-4 rounded-2xl bg-white border border-slate-200 text-sm text-slate-700">
            <strong>Example monthly running cost (clinic Booking Bot):</strong> BSP (₹1,500–₹2,999) + 600 utility reminders (≈ ₹90) + 2 offers to 1,000 opted-in contacts (≈ ₹2,180) + rule-based Bot care (₹2,999) = <strong>≈ ₹6,800–₹8,300/month</strong>. (Based on BSP-billed rates ≈ ₹0.145 utility / ≈ ₹1.09 marketing; 1,000 service replies free/month.)
          </p>
          <details class="mt-5 rounded-2xl bg-white border border-slate-200 shadow-sm p-4 sm:p-6">
            <summary class="min-h-11 cursor-pointer font-heading text-base font-bold text-slate-900 py-1">WhatsApp API add-ons & bot care plans</summary>
            <div class="mt-4 overflow-x-auto">
              <table class="w-full text-left border-collapse text-sm">
                <thead><tr class="border-b border-slate-200 text-xs font-mono uppercase text-slate-600"><th class="py-2 pr-4">Service</th><th class="py-2 pr-4">Delivery</th><th class="py-2 pr-4">Market</th><th class="py-2 text-right">Our price</th></tr></thead>
                <tbody class="divide-y divide-slate-100">
                  @for (item of whatsappAddons; track item.name) {
                    <tr>
                      <td class="py-3 pr-4"><strong class="text-slate-900 block">{{ item.name }}</strong><span class="text-xs text-slate-600">{{ item.detail }}</span></td>
                      <td class="py-3 pr-4 text-xs font-mono text-slate-600 whitespace-nowrap">{{ item.delivery }}</td>
                      <td class="py-3 pr-4 text-xs font-mono text-slate-600 whitespace-nowrap">{{ item.market }}</td>
                      <td class="py-3 text-right whitespace-nowrap"><strong class="font-heading text-slate-900 block">{{ item.fee }}</strong><span class="text-xs text-slate-600">{{ item.unit }}</span></td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </details>
        </section>

        <!-- 06 · AUTOMATION, ZOHO CRM & AI -->
        <section id="automation" class="mb-14 sm:mb-16 scroll-mt-24" aria-labelledby="automation-heading">
          <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
            <div>
              <span class="text-xs font-mono uppercase tracking-wider text-sunset-rose font-bold">06 · Automation, CRM & AI</span>
              <h2 id="automation-heading" class="font-heading text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1">Workflows, Zoho CRM & AI Agents</h2>
              <p class="text-sm text-slate-600 mt-2 max-w-2xl">Connect forms, ads and WhatsApp into one pipeline. AI handles repetitive FAQs with review & human handover — we never promise 100% accurate AI answers or legal/medical advice.</p>
            </div>
            <a routerLink="/services/business-automation" class="text-xs sm:text-sm font-heading font-bold text-electric-violet hover:text-sunset-rose underline underline-offset-4 shrink-0">Automation service details →</a>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            @for (pkg of automation; track pkg.name) {
              <article class="flex flex-col p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border shadow-sm"
                [class.border-2]="pkg.recommended"
                [class.border-electric-violet]="pkg.recommended"
                [class.border-slate-200]="!pkg.recommended">
                @if (pkg.badge) {
                  <span class="self-start px-2.5 py-1 rounded-full bg-gradient-to-r from-sunset-rose to-electric-violet text-white text-xs font-mono font-bold mb-3">{{ pkg.badge }}</span>
                }
                <h3 class="font-heading font-bold text-xl text-slate-900">{{ pkg.name }}</h3>
                <p class="text-xs font-mono text-slate-600 mt-0.5">{{ pkg.subtitle }}</p>
                <div class="mt-4">
                  @if (pkg.standardFee) {
                    <span class="text-sm font-mono text-slate-500 line-through block">{{ pkg.standardFee }}</span>
                  }
                  <p class="font-heading text-3xl font-black text-slate-900">{{ pkg.fee }}</p>
                  <p class="text-xs font-mono text-slate-600">{{ pkg.unit }}</p>
                  @if (pkg.saving) {
                    <span class="mt-2 inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-semibold">{{ pkg.saving }}</span>
                  }
                </div>
                <ul class="mt-4 space-y-2 text-sm text-slate-700 flex-1">
                  @for (feat of pkg.features; track feat) {
                    <li class="flex items-start gap-2"><span class="text-emerald-700 font-bold shrink-0" aria-hidden="true">✓</span><span>{{ feat }}</span></li>
                  }
                </ul>
                <div class="mt-4 pt-3 border-t border-slate-100 text-xs font-mono text-slate-600 space-y-1">
                  <p><strong class="text-slate-900">Delivery:</strong> {{ pkg.delivery }}</p>
                  <p><strong class="text-slate-900">Market:</strong> {{ pkg.market }}</p>
                </div>
              </article>
            }
          </div>
          <details class="mt-5 rounded-2xl bg-white border border-slate-200 shadow-sm p-4 sm:p-6">
            <summary class="min-h-11 cursor-pointer font-heading text-base font-bold text-slate-900 py-1">Zoho CRM, dashboards, care plans & AI chatbots / agents (13 items)</summary>
            <div class="mt-4 overflow-x-auto">
              <table class="w-full text-left border-collapse text-sm">
                <thead><tr class="border-b border-slate-200 text-xs font-mono uppercase text-slate-600"><th class="py-2 pr-4">Service</th><th class="py-2 pr-4">Delivery</th><th class="py-2 pr-4">Market</th><th class="py-2 text-right">Our price</th></tr></thead>
                <tbody class="divide-y divide-slate-100">
                  @for (item of crmAndAi; track item.name) {
                    <tr>
                      <td class="py-3 pr-4"><strong class="text-slate-900 block">{{ item.name }}</strong><span class="text-xs text-slate-600">{{ item.detail }}</span></td>
                      <td class="py-3 pr-4 text-xs font-mono text-slate-600 whitespace-nowrap">{{ item.delivery }}</td>
                      <td class="py-3 pr-4 text-xs font-mono text-slate-600 whitespace-nowrap">{{ item.market }}</td>
                      <td class="py-3 text-right whitespace-nowrap">
                        @if (item.standardFee) { <span class="text-xs font-mono text-slate-500 line-through block">{{ item.standardFee }}</span> }
                        <strong class="font-heading text-slate-900 block">{{ item.fee }}</strong>
                        <span class="text-xs text-slate-600">{{ item.unit }}</span>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </details>
        </section>

        <!-- 07 · GROWTH BUNDLES -->
        <section id="bundles" class="mb-14 sm:mb-16 scroll-mt-24" aria-labelledby="bundles-heading">
          <div class="mb-6">
            <span class="text-xs font-mono uppercase tracking-wider text-sunset-rose font-bold">07 · Growth Bundles</span>
            <h2 id="bundles-heading" class="font-heading text-2xl sm:text-4xl font-extrabold text-slate-900 mt-1">Everything Together, Priced Lower</h2>
            <p class="text-sm text-slate-600 mt-2 max-w-2xl">Savings compare each bundle against individual <strong>standard</strong> prices. Monthly plans in bundles have a 3-month minimum (then 30 days’ notice), 40/40/20 milestone split, priority start within 3 working days, and 12-month price lock.</p>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
            @for (bundle of bundles; track bundle.name) {
              <article class="flex flex-col p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white border shadow-sm"
                [class.border-2]="bundle.badge"
                [class.border-electric-violet]="bundle.badge"
                [class.border-slate-200]="!bundle.badge">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 class="font-heading font-bold text-xl sm:text-2xl text-slate-900">{{ bundle.name }}</h3>
                    <p class="text-xs font-mono text-slate-600 mt-0.5">Best for: {{ bundle.bestFor }}</p>
                  </div>
                  @if (bundle.badge) {
                    <span class="px-3 py-1 rounded-full bg-gradient-to-r from-sunset-rose to-electric-violet text-white text-xs font-mono font-bold uppercase">{{ bundle.badge }}</span>
                  }
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-slate-200 flex-1">
                  <div>
                    <p class="text-xs font-mono uppercase tracking-wider text-slate-600 font-bold mb-2">One-time setup (std)</p>
                    <ul class="space-y-1.5 text-sm text-slate-700">
                      @for (line of bundle.setupItems; track line.label) {
                        <li class="flex justify-between gap-2"><span>{{ line.label }}</span><span class="font-mono text-xs text-slate-500 shrink-0">{{ line.standard }}</span></li>
                      }
                    </ul>
                    <p class="mt-3 text-xs font-mono text-slate-500 line-through">Standard {{ bundle.setupStandard }}</p>
                    <p class="font-heading text-2xl font-black text-slate-900">{{ bundle.setupPrice }} <span class="text-xs font-mono font-normal text-slate-600">one-time</span></p>
                  </div>
                  <div>
                    <p class="text-xs font-mono uppercase tracking-wider text-slate-600 font-bold mb-2">Monthly (std)</p>
                    <ul class="space-y-1.5 text-sm text-slate-700">
                      @for (line of bundle.monthlyItems; track line.label) {
                        <li class="flex justify-between gap-2"><span>{{ line.label }}</span><span class="font-mono text-xs text-slate-500 shrink-0">{{ line.standard }}</span></li>
                      }
                    </ul>
                    @if (bundle.monthlyStandard) {
                      <p class="mt-3 text-xs font-mono text-slate-500 line-through">Standard {{ bundle.monthlyStandard }}</p>
                    }
                    <p class="font-heading text-2xl font-black text-slate-900 mt-1">{{ bundle.monthlyPrice }}</p>
                  </div>
                </div>
                <div class="mt-4 flex flex-wrap justify-between gap-2 text-xs font-mono font-semibold text-emerald-800">
                  <span>{{ bundle.setupSaving }}</span>
                  <span>{{ bundle.monthlyNote }}</span>
                </div>
              </article>
            }
          </div>
        </section>

        <!-- WHY THESE RATES? (JUSTIFICATION & MARKET BENCHMARKS) -->
        <section id="justification" class="mb-14 sm:mb-16 scroll-mt-24" aria-labelledby="justification-heading">
          <div class="text-center max-w-3xl mx-auto mb-8">
            <span class="text-xs font-mono uppercase tracking-wider text-sunset-rose font-bold">Rate Justification · Dec 2026 Research</span>
            <h2 id="justification-heading" class="font-heading text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2 mb-3">
              Why Are Our Rates Priced This Way?
            </h2>
            <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every fee reflects the exact scope, build/testing hours, ongoing optimisation effort and post-launch warranty — compared openly against published Indian freelancer and agency rate cards.
            </p>
          </div>

          <!-- 6 Pricing Principles -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            @for (principle of principles; track principle.title; let i = $index) {
              <article class="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <span class="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-sunset-rose/10 text-sunset-rose font-mono font-bold text-xs mb-3">0{{ i + 1 }}</span>
                <h3 class="font-heading font-bold text-base text-slate-900 mb-1.5">{{ principle.title }}</h3>
                <p class="text-sm text-slate-600 leading-relaxed">{{ principle.text }}</p>
              </article>
            }
          </div>

          <!-- Per-service Justification -->
          <div class="rounded-2xl sm:rounded-3xl bg-white border border-slate-200 shadow-sm p-5 sm:p-8 mb-8">
            <h3 class="font-heading text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">What Drives Each Service’s Rate</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              @for (item of starting; track item.slug) {
                <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <p class="font-heading font-bold text-sm text-slate-900">{{ item.name }} <span class="text-electric-violet">(from {{ item.fee }})</span></p>
                  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1.5">{{ item.whyThisRate }}</p>
                </div>
              }
            </div>
          </div>

          <!-- Positioning Table -->
          <div class="rounded-2xl sm:rounded-3xl bg-white border border-slate-200 shadow-sm p-5 sm:p-8 mb-8">
            <h3 class="font-heading text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">Freelancer vs Typical Agency vs YourGrowth</h3>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-sm">
                <thead>
                  <tr class="border-b border-slate-200 text-xs font-mono uppercase text-slate-600">
                    <th class="py-2.5 pr-4">Comparison</th>
                    <th class="py-2.5 pr-4">Freelancer</th>
                    <th class="py-2.5 pr-4">Typical agency</th>
                    <th class="py-2.5 text-electric-violet">YourGrowth</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  @for (pos of positioning; track pos.row) {
                    <tr>
                      <td class="py-3 pr-4 font-semibold text-slate-900">{{ pos.row }}</td>
                      <td class="py-3 pr-4 text-slate-600">{{ pos.freelancer }}</td>
                      <td class="py-3 pr-4 text-slate-600">{{ pos.agency }}</td>
                      <td class="py-3 font-semibold text-slate-900">{{ pos.yourgrowth }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>

          <!-- Full Indian Market Comparison Table -->
          <div class="rounded-2xl sm:rounded-3xl bg-white border border-slate-200 shadow-sm p-5 sm:p-8">
            <h3 class="font-heading text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">Indian Market Benchmark Table (Dec 2026)</h3>
            <p class="text-sm text-slate-600 mb-4">Typical published bands across Indian freelancers and agencies vs YourGrowth launch rates.</p>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-sm">
                <thead>
                  <tr class="border-b border-slate-200 text-xs font-mono uppercase text-slate-600">
                    <th class="py-2.5 pr-4">Service</th>
                    <th class="py-2.5 pr-4">Freelancers</th>
                    <th class="py-2.5 pr-4">Agencies</th>
                    <th class="py-2.5 text-electric-violet">YourGrowth launch</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  @for (row of marketComparison; track row.service) {
                    <tr>
                      <td class="py-3 pr-4 font-semibold text-slate-900">{{ row.service }}</td>
                      <td class="py-3 pr-4 text-slate-600 font-mono text-xs sm:text-sm">{{ row.freelancers }}</td>
                      <td class="py-3 pr-4 text-slate-600 font-mono text-xs sm:text-sm">{{ row.agencies }}</td>
                      <td class="py-3 font-heading font-bold text-slate-900 whitespace-nowrap">{{ row.yourgrowth }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
            <details class="mt-5 rounded-xl bg-slate-50 border border-slate-200 p-4">
              <summary class="min-h-11 cursor-pointer font-heading text-sm font-bold text-slate-900 py-1">Sources checked for these market ranges</summary>
              <dl class="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-600">
                @for (src of sources; track src.topic) {
                  <div><dt class="font-semibold text-slate-900">{{ src.topic }}</dt><dd>{{ src.sources }}</dd></div>
                }
              </dl>
              <p class="mt-3 text-xs text-slate-500">Published prices change often and vary by city, scope and quality. ‡ = estimate where no reliable published figure exists. This table is a guide, not a guarantee of any third party’s price.</p>
            </details>
          </div>
        </section>

        <!-- Direct Running Costs & Payment Terms -->
        <section class="mb-12 grid grid-cols-1 lg:grid-cols-2 gap-5" aria-label="Direct costs and payment terms">
          <div class="rounded-2xl sm:rounded-3xl bg-white border border-slate-200 p-5 sm:p-7 shadow-sm">
            <h2 class="font-heading font-bold text-xl text-slate-900 mb-3">Direct Running Costs (Zero Markup)</h2>
            <p class="text-sm text-slate-600 mb-4">You pay these directly to providers in your own account (approximate public Dec 2026 rates):</p>
            <dl class="divide-y divide-slate-100 text-xs sm:text-sm">
              @for (entry of runningCosts; track entry.item) {
                <div class="py-2 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt class="font-semibold text-slate-900">{{ entry.item }}</dt>
                  <dd class="sm:col-span-2 text-slate-600">{{ entry.cost }}</dd>
                </div>
              }
            </dl>
          </div>
          <div class="rounded-2xl sm:rounded-3xl bg-white border border-slate-200 p-5 sm:p-7 shadow-sm flex flex-col">
            <h2 class="font-heading font-bold text-xl text-slate-900 mb-3">Payment, Warranty & Terms</h2>
            <ul class="space-y-2.5 text-sm text-slate-700 flex-1">
              <li><strong class="text-slate-900">Up to ₹30,000:</strong> 50% to start, 50% before going live.</li>
              <li><strong class="text-slate-900">Above ₹30,000:</strong> 40% to start · 40% at design approval · 20% before going live.</li>
              <li><strong class="text-slate-900">Monthly plans:</strong> Billed in advance; ads, social & bundles have a 3-month minimum, then 30 days’ notice.</li>
              <li><strong class="text-slate-900">Extra revisions:</strong> As per package; extra rounds at ₹1,250/hour.</li>
              <li><strong class="text-slate-900">Bug-fix warranty:</strong> 15–60 days after launch by website package. Delay from our side? Next month of care free.</li>
              <li><strong class="text-slate-900">Payment & GST:</strong> UPI or bank transfer. Prices exclude GST (18% added where applicable).</li>
            </ul>
            <p class="mt-5 text-sm">
              <a routerLink="/terms" class="font-semibold text-electric-violet hover:text-sunset-rose underline underline-offset-4">Read full terms, cancellations & refunds →</a>
            </p>
          </div>
        </section>

        <!-- Important Conditions & Scope Boundaries -->
        <section class="mb-12" aria-labelledby="conditions-heading">
          <div class="rounded-2xl sm:rounded-3xl bg-white border border-slate-200 p-5 sm:p-8 shadow-sm">
            <span class="text-xs font-mono uppercase tracking-wider text-sunset-rose font-bold">Please Read Before Ordering</span>
            <h2 id="conditions-heading" class="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1 mb-5">Key Conditions & Scope Notes</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              @for (group of conditions; track group.title) {
                <article class="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200">
                  <h3 class="font-heading font-bold text-base text-slate-900 mb-2">{{ group.title }}</h3>
                  <ul class="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    @for (pt of group.points; track pt) {
                      <li class="flex items-start gap-2"><span class="text-sunset-rose font-bold shrink-0" aria-hidden="true">•</span><span>{{ pt }}</span></li>
                    }
                  </ul>
                </article>
              }
            </div>
          </div>
        </section>

        <!-- Pricing FAQs (mirrored verbatim in FAQPage schema) -->
        <section class="max-w-4xl mx-auto mb-12" aria-labelledby="pricing-faq-heading">
          <h2 id="pricing-faq-heading" class="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 text-center mb-6">Pricing & Payment Questions</h2>
          <div class="space-y-3">
            @for (faq of faqs; track faq.question) {
              <details class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                <summary class="min-h-11 cursor-pointer font-heading text-sm sm:text-base font-bold text-slate-900 leading-relaxed py-2">{{ faq.question }}</summary>
                <p class="pt-2 text-sm sm:text-base leading-relaxed text-slate-600">{{ faq.answer }}</p>
              </details>
            }
          </div>
        </section>

        <!-- Final CTA -->
        <div class="text-center rounded-2xl sm:rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm">
          <h2 class="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">Not Sure Where to Start?</h2>
          <p class="max-w-xl mx-auto text-sm sm:text-base text-slate-600 mt-2 mb-6">
            Book the free 30-minute growth audit. We review your website, Google profile, WhatsApp and ads, then send a written action list and fixed-price proposal within 48 hours.
          </p>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button type="button" (click)="openLeadModal.emit()" class="w-full sm:w-auto rounded-2xl bg-gradient-to-r from-sunset-rose via-electric-violet to-cyber-cyan text-white px-7 py-3.5 font-heading font-bold text-sm shadow-md hover:scale-105 active:scale-95 transition-all">
              Book Free 30-Min Growth Audit →
            </button>
            <a routerLink="/contact" class="w-full sm:w-auto rounded-2xl bg-slate-900 hover:bg-slate-950 text-white px-7 py-3.5 font-heading font-bold text-sm transition-colors">
              Call / WhatsApp +91 9026231351
            </a>
          </div>
        </div>

      </div>
    </div>
  `
})
export class PricingComponent {
  readonly offer = LAUNCH_OFFER;
  readonly newYear = NEW_YEAR_OFFER;
  readonly referral = REFERRAL_OFFER;
  readonly codeCopied = signal(false);

  public copyOfferCode() {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    void navigator.clipboard.writeText(this.newYear.code).then(() => {
      this.codeCopied.set(true);
      setTimeout(() => this.codeCopied.set(false), 2500);
    }).catch(() => {});
  }
  readonly starting = STARTING_PRICES;
  readonly websites = WEBSITE_PACKAGES;
  readonly stores = STORE_PACKAGES;
  readonly websiteAddons = WEBSITE_ADDONS;
  readonly care = CARE_PACKAGES;
  readonly devSupport = DEV_SUPPORT_ITEMS;
  readonly metaAds = META_ADS_PACKAGES;
  readonly adsAddons = ADS_ADDONS;
  readonly social = SOCIAL_PACKAGES;
  readonly socialAddons = SOCIAL_ADDONS;
  readonly whatsapp = WHATSAPP_PACKAGES;
  readonly whatsappAddons = WHATSAPP_ADDONS;
  readonly automation = AUTOMATION_PACKAGES;
  readonly crmAndAi = CRM_AND_AI_ITEMS;
  readonly bundles = GROWTH_BUNDLES;
  readonly principles = PRICING_PRINCIPLES;
  readonly positioning = MARKET_POSITIONING;
  readonly marketComparison = MARKET_COMPARISON;
  readonly sources = MARKET_SOURCES;
  readonly runningCosts = DIRECT_RUNNING_COSTS;
  readonly conditions = KEY_CONDITIONS;
  readonly faqs = PAGE_FAQS.pricing;
  readonly jumpLinks = [
    { id: 'websites', label: 'Websites & Stores' },
    { id: 'care', label: 'Care & Dev' },
    { id: 'meta-ads', label: 'Meta Ads' },
    { id: 'social', label: 'Social Media' },
    { id: 'whatsapp', label: 'WhatsApp' },
    { id: 'automation', label: 'Automation & AI' },
    { id: 'bundles', label: 'Bundles' },
    { id: 'justification', label: 'Why These Rates?' }
  ];

  @Output() openLeadModal = new EventEmitter<void>();
}
