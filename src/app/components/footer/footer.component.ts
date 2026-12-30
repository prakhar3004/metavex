import { Component, EventEmitter, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILES } from '../../site.config';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="relative bg-gradient-to-b from-[#FAFBFC] via-slate-50 to-slate-100 border-t border-slate-200/90 pt-8 sm:pt-10 pb-24 overflow-hidden">

      <!-- Subtle Top Gradient Glow Accent -->
      <div class="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-sunset-rose/50 to-transparent" aria-hidden="true"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <!-- Compact Conversion Banner -->
        <div class="mb-7 sm:mb-9 p-5 sm:p-6 md:p-7 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6">
          <div class="max-w-xl">
            <h2 class="font-heading text-lg sm:text-2xl font-black tracking-tight text-slate-900 leading-snug">
              Your Next Customer Needs
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-sunset-rose via-electric-violet to-cyber-cyan">a Clear Path to You.</span>
            </h2>
            <p class="text-slate-600 text-xs sm:text-sm mt-1 leading-relaxed">
              Book a free 30-minute growth audit or share your challenge on WhatsApp.
            </p>
          </div>

          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <a
              href="https://wa.me/919026231351?text=Hi%20YourGrowth%20Team%2C%20I%20want%20to%20grow%20my%20business%20online.%20Can%20we%20connect%3F"
              target="_blank"
              rel="noopener noreferrer"
              class="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-heading font-bold text-xs sm:text-sm shadow-sm transition-colors inline-flex items-center justify-center gap-2">
              <svg aria-hidden="true" viewBox="0 0 24 24" class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
                <path d="M21 11.7a9 9 0 0 1-13.3 8L3 21l1.3-4.6a9 9 0 1 1 16.7-4.7Z"/>
              </svg>
              <span>WhatsApp</span>
            </a>

            <a
              routerLink="/contact"
              class="min-h-11 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-950 text-white font-heading font-bold text-xs sm:text-sm shadow-sm transition-colors inline-flex items-center justify-center gap-2">
              <span>Discuss My Project</span>
              <span class="text-rose-300" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <!-- Main Footer 4-Column Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-7 sm:gap-8 pb-7 border-b border-slate-200">

          <!-- Brand & Social Icons (Span 4) -->
          <div class="lg:col-span-4">
            <a routerLink="/" class="inline-flex items-center gap-2.5 mb-2.5">
              <img src="logo-72.png" alt="YourGrowth Logo" width="42" height="36" loading="lazy" decoding="async" class="h-8 w-auto shrink-0 object-contain">
              <span class="font-heading font-black text-lg text-slate-900 tracking-tight">YourGrowth</span>
            </a>

            <!-- Search engines often quote this sentence for brand and domain searches; keep it a plain definition. -->
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3 max-w-sm">
              YourGrowth (yourgrowth.digital) is an Indian digital services startup building websites, Meta ads, WhatsApp automation and workflows for growing businesses across India.
            </p>

            @if (profiles.length) {
              <div class="flex flex-wrap items-center gap-2.5" aria-label="Official social media profiles">
                @for (profile of profiles; track profile.url) {
                  <a
                    [href]="profile.url"
                    target="_blank"
                    rel="me noopener noreferrer"
                    [attr.aria-label]="'YourGrowth on ' + profile.name"
                    [attr.title]="profile.name"
                    class="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-slate-200 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
                    [class.text-[#1877F2]]="profile.name === 'Facebook'"
                    [class.hover:border-[#1877F2]]="profile.name === 'Facebook'"
                    [class.text-[#C13584]]="profile.name === 'Instagram'"
                    [class.hover:border-[#C13584]]="profile.name === 'Instagram'"
                    [class.text-[#0A66C2]]="profile.name === 'LinkedIn'"
                    [class.hover:border-[#0A66C2]]="profile.name === 'LinkedIn'">
                    @if (profile.name === 'Facebook') {
                      <svg aria-hidden="true" viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor">
                        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3Z"/>
                      </svg>
                    } @else if (profile.name === 'Instagram') {
                      <svg aria-hidden="true" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="5"/>
                        <circle cx="12" cy="12" r="4"/>
                        <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none"/>
                      </svg>
                    } @else if (profile.name === 'LinkedIn') {
                      <svg aria-hidden="true" viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor">
                        <path d="M6.9 8.6a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8ZM5.3 19.2v-9h3.2v9H5.3Zm5.2 0v-9h3.1v1.2h.1c.4-.8 1.5-1.6 3.1-1.6 3.3 0 3.9 2.2 3.9 5v4.4h-3.2v-3.9c0-.9 0-2.1-1.3-2.1s-1.5 1-1.5 2v4h-3.2Z"/>
                      </svg>
                    } @else {
                      <span class="text-xs font-bold">{{ profile.name[0] }}</span>
                    }
                  </a>
                }
                <a routerLink="/about" class="ml-1 text-xs font-semibold text-electric-violet hover:text-sunset-rose underline underline-offset-4">About us →</a>
              </div>
            }
          </div>

          <!-- Services Links (Span 3) -->
          <div class="lg:col-span-3">
            <h3 class="text-xs font-mono uppercase tracking-wider text-slate-900 mb-3 font-bold">Services</h3>
            <ul class="grid grid-cols-1 gap-1 text-xs sm:text-sm text-slate-600 font-medium">
              <li><a routerLink="/services/website-development" class="hover:text-sunset-rose transition-colors py-1 inline-block">Website Development</a></li>
              <li><a routerLink="/services/meta-ads" class="hover:text-sunset-rose transition-colors py-1 inline-block">Facebook & Instagram Ads</a></li>
              <li><a routerLink="/services/whatsapp-automation" class="hover:text-sunset-rose transition-colors py-1 inline-block">WhatsApp Automation</a></li>
              <li><a routerLink="/services/social-media-content" class="hover:text-sunset-rose transition-colors py-1 inline-block">Social Media & Reels</a></li>
              <li><a routerLink="/services/business-automation" class="hover:text-sunset-rose transition-colors py-1 inline-block">Workflow Automation</a></li>
            </ul>
          </div>

          <!-- Explore Navigation (Span 2) -->
          <div class="lg:col-span-2">
            <h3 class="text-xs font-mono uppercase tracking-wider text-slate-900 mb-3 font-bold">Explore</h3>
            <ul class="grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-600 font-medium">
              <li><a routerLink="/services" class="hover:text-sunset-rose transition-colors py-1 inline-block">All Services</a></li>
              <li><a routerLink="/pricing" class="hover:text-sunset-rose transition-colors py-1 inline-block">Pricing</a></li>
              <li><a routerLink="/comparison" class="hover:text-sunset-rose transition-colors py-1 inline-block">Customer Journey</a></li>
              <li><a routerLink="/calculator" class="hover:text-sunset-rose transition-colors py-1 inline-block">Growth Planner</a></li>
              <li><a routerLink="/case-studies" class="hover:text-sunset-rose transition-colors py-1 inline-block">Use Cases</a></li>
              <li><a routerLink="/process" class="hover:text-sunset-rose transition-colors py-1 inline-block">Process</a></li>
              <li><a routerLink="/guides" class="hover:text-sunset-rose transition-colors py-1 inline-block">Guides</a></li>
              <li><a routerLink="/contact" class="hover:text-sunset-rose transition-colors py-1 inline-block">Contact</a></li>
            </ul>
          </div>

          <!-- Direct Contact (Span 3) -->
          <div class="lg:col-span-3">
            <h3 class="text-xs font-mono uppercase tracking-wider text-slate-900 mb-3 font-bold">Contact</h3>
            <div class="space-y-2.5">
              <a
                href="tel:+919026231351"
                class="p-3 rounded-xl bg-white border border-slate-200/90 hover:border-emerald-600/50 hover:shadow-sm transition-all flex items-center gap-3 group">
                <span class="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0" aria-hidden="true">
                  <svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2.1Z"/>
                  </svg>
                </span>
                <span class="min-w-0">
                  <span class="text-xs font-mono text-slate-500 block">Call / WhatsApp</span>
                  <span class="text-xs sm:text-sm font-heading font-bold text-slate-900 group-hover:text-emerald-700 whitespace-nowrap">+91 9026231351</span>
                </span>
              </a>

              <a
                href="mailto:yourgrowthdigitally@gmail.com"
                class="p-3 rounded-xl bg-white border border-slate-200/90 hover:border-sunset-rose/50 hover:shadow-sm transition-all flex items-center gap-3 group">
                <span class="w-9 h-9 rounded-lg bg-rose-50 text-sunset-rose flex items-center justify-center shrink-0" aria-hidden="true">
                  <svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="m22 7-10 6L2 7"/>
                  </svg>
                </span>
                <span class="min-w-0">
                  <span class="text-xs font-mono text-slate-500 block">Email</span>
                  <span class="text-xs font-heading font-bold text-slate-900 group-hover:text-sunset-rose break-words">yourgrowthdigitally&#64;gmail.com</span>
                </span>
              </a>

              <p class="text-xs font-mono text-slate-500 pt-1">Serving businesses across India</p>
            </div>
          </div>

        </div>

        <!-- Clean Single Bottom Bar (No dangling bullets, consistent links) -->
        <div class="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-600">
          <p>© {{ currentYear }} YourGrowth (yourgrowth.digital)</p>
          <div class="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a routerLink="/privacy" class="hover:text-sunset-rose transition-colors py-1">Privacy Notice</a>
            <a routerLink="/terms" class="hover:text-sunset-rose transition-colors py-1">Terms & Refunds</a>
            <button type="button" class="hover:text-sunset-rose transition-colors py-1 text-left" (click)="trackingChoices.emit()">Tracking Choices</button>
          </div>
        </div>

      </div>
    </footer>
  `
})
export class FooterComponent {
  @Output() trackingChoices = new EventEmitter<void>();
  public readonly currentYear = new Date().getFullYear();
  public readonly profiles = PROFILES;
}
