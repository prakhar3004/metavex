import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PAGE_FAQS } from '../../content/aeo-geo.data';
import { SERVICE_PAGES } from '../service-detail/service-pages.data';
import { GUIDES } from './guides.data';

@Component({
  selector: 'app-guides-index-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="pt-6 sm:pt-14 pb-12 sm:pb-16">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-12 text-center">
        <nav aria-label="Breadcrumb" class="flex items-center justify-center gap-2 mb-3">
          <a routerLink="/" class="text-xs font-mono text-slate-500 hover:text-slate-900">Home</a>
          <span class="text-xs font-mono text-slate-400" aria-hidden="true">/</span>
          <span class="text-xs font-mono text-sunset-rose font-bold uppercase" aria-current="page">Guides</span>
        </nav>
        <h1 class="font-heading text-2xl xs:text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mb-4">Guides for Growing Indian Businesses</h1>
        <p class="max-w-2xl mx-auto text-slate-600 text-sm sm:text-base leading-relaxed">Practical, sourced answers about websites, Facebook and Instagram ads, and WhatsApp for business, written by the YourGrowth team and updated when platform rules change.</p>
      </div>

      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-12">
        @for (guide of guides; track guide.slug) {
          <article class="flex flex-col p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-slate-200 shadow-sm hover:border-sunset-rose/30 hover:shadow-md transition-all">
            <h2 class="font-heading font-bold text-base sm:text-lg text-slate-900 mb-2 leading-snug">
              <a [routerLink]="'/guides/' + guide.slug" class="hover:text-sunset-rose transition-colors">{{ guide.title }}</a>
            </h2>
            <p class="text-sm leading-relaxed text-slate-600 mb-4 flex-1">{{ guide.summary }}</p>
            <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs font-mono text-slate-500">
              <span>Updated <time [attr.datetime]="guide.updated">{{ guide.updated }}</time></span>
              <a [routerLink]="'/guides/' + guide.slug" class="font-heading font-bold text-electric-violet hover:text-sunset-rose">{{ guide.readMinutes }} min →</a>
            </div>
          </article>
        }
      </div>

      <!-- Related services -->
      <section class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12" aria-labelledby="guides-services-heading">
        <div class="rounded-2xl sm:rounded-3xl bg-white border border-slate-200 p-5 sm:p-7 shadow-sm">
          <h2 id="guides-services-heading" class="font-heading text-lg sm:text-2xl font-extrabold text-slate-900 mb-2">Explore Matching YourGrowth Services</h2>
          <p class="text-sm text-slate-600 mb-4">Looking for help putting these steps into place for your business?</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            @for (service of services; track service.slug) {
              <a [routerLink]="'/services/' + service.slug" class="p-3.5 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-sunset-rose/40 transition-all group">
                <span class="text-lg block mb-1" aria-hidden="true">{{ service.icon }}</span>
                <span class="font-heading font-bold text-xs sm:text-sm text-slate-900 group-hover:text-sunset-rose block">{{ service.label }} →</span>
              </a>
            }
          </div>
        </div>
      </section>

      <!-- FAQs (mirrored in FAQPage schema) -->
      <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8" aria-labelledby="faq-heading">
        <h2 id="faq-heading" class="font-heading text-xl sm:text-2xl font-extrabold text-slate-900 text-center mb-5">Questions About Our Guides</h2>
        <div class="space-y-3">
          @for (faq of faqs; track faq.question) {
            <details class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <summary class="min-h-11 cursor-pointer font-heading text-sm sm:text-base font-bold text-slate-900 leading-relaxed py-2">{{ faq.question }}</summary>
              <p class="pt-2 text-sm sm:text-base leading-relaxed text-slate-600">{{ faq.answer }}</p>
            </details>
          }
        </div>
      </section>

      <p class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 text-sm text-slate-600 text-center">Have a question we have not answered? <a routerLink="/contact" class="font-semibold text-electric-violet underline underline-offset-4">Ask the YourGrowth team.</a></p>
    </div>
  `
})
export class GuidesIndexPageComponent {
  public readonly guides = GUIDES;
  public readonly services = SERVICE_PAGES;
  public readonly faqs = PAGE_FAQS.guides;
}
