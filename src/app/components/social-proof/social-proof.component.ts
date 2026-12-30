import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface SpotlightProject {
  mark: string;
  name: string;
  detail: string;
  service: string;
  idea: string;
  url?: string;
  domain?: string;
  slug?: string;
  status?: 'Under development';
}

@Component({
  selector: 'app-social-proof',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section aria-labelledby="project-heading" class="relative py-10 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div class="text-center max-w-2xl mx-auto mb-8">
        <span class="text-xs font-mono uppercase tracking-wider text-sunset-rose font-bold">Project Spotlight</span>
        <h2 id="project-heading" class="font-heading text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3 mb-4">
          Businesses and Project Ideas
        </h2>
        <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
          Explore two live sites, two preview builds under development, and two project profiles. Each service idea illustrates a possible next step for that business.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        @for (project of projects; track project.name) {
          <article class="flex flex-col p-5 sm:p-6 bg-white border border-slate-200 rounded-2xl sm:rounded-3xl shadow-sm hover:border-sunset-rose/40 hover:shadow-md transition-all">
            @if (project.status) {
              <span class="self-start mb-3 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-mono font-semibold">
                {{ project.status }}
              </span>
            } @else if (project.url) {
              <span class="self-start mb-3 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-semibold">
                Live website
              </span>
            } @else {
              <span class="self-start mb-3 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono font-semibold">
                Project profile
              </span>
            }
            <div class="flex items-center gap-3 min-w-0 mb-4">
              <span aria-hidden="true" class="inline-flex items-center justify-center shrink-0 w-11 h-11 rounded-xl bg-sunset-rose/10 border border-sunset-rose/20 text-sunset-rose font-mono font-bold text-sm">
                {{ project.mark }}
              </span>
              <div class="min-w-0">
                <h3 class="font-heading font-bold text-lg text-slate-900 leading-snug">{{ project.name }}</h3>
                <p class="text-xs text-slate-600 font-medium">{{ project.detail }}</p>
              </div>
            </div>

            <p class="text-sm leading-relaxed text-slate-600 mb-5 flex-1">
              <strong class="text-electric-violet font-semibold">{{ project.service }} idea.</strong> {{ project.idea }}
            </p>

            @if (project.url) {
              <a [href]="project.url" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-sm font-heading font-bold text-electric-violet hover:text-sunset-rose underline underline-offset-4 transition-colors break-words">
                <span>{{ project.status ? 'Preview ' : 'Visit ' }}{{ project.domain }}</span>
                <span aria-hidden="true">↗</span>
              </a>
            } @else {
              <a [routerLink]="['/services', project.slug]" class="inline-flex items-center gap-1.5 text-sm font-heading font-bold text-electric-violet hover:text-sunset-rose underline underline-offset-4 transition-colors">
                <span>Explore {{ project.service }}</span>
                <span aria-hidden="true">→</span>
              </a>
            }
          </article>
        }
      </div>

      <div class="text-center mt-8">
        <a routerLink="/case-studies" class="inline-flex items-center justify-center rounded-2xl bg-slate-900 hover:bg-slate-950 text-white px-6 py-3.5 font-heading font-bold text-sm shadow-md hover:scale-105 active:scale-95 transition-all">
          See More Example Solutions →
        </a>
      </div>
    </section>
  `
})
export class SocialProofComponent {
  readonly projects: readonly SpotlightProject[] = [
    {
      mark: 'BS',
      name: 'BuilderSetu',
      detail: 'Residential construction software',
      service: 'Workflow automation',
      idea: 'Route a demo request to the right person based on whether the visitor is a builder or a homeowner.',
      url: 'https://buildersetu.com/',
      domain: 'buildersetu.com'
    },
    {
      mark: 'BC',
      name: 'Baba Construction Material',
      detail: 'Construction material supply · Kanpur',
      service: 'Website & WhatsApp',
      idea: 'List cement, sand, aggregate and steel grades clearly so contractors can send quantity enquiries on WhatsApp in one tap.',
      url: 'https://baba-construction-material.vercel.app',
      domain: 'baba-construction-material.vercel.app',
      status: 'Under development'
    },
    {
      mark: 'SR',
      name: 'SR Metals',
      detail: 'Precision metal engineering',
      service: 'Website & B2B enquiries',
      idea: 'Present capabilities, materials and tolerances clearly with a quick RFQ form for industrial buyers.',
      url: 'https://srmetals.vercel.app',
      domain: 'srmetals.vercel.app',
      status: 'Under development'
    },
    {
      mark: 'LC',
      name: 'Laser Cutting Hub',
      detail: 'Raman Sharma · Custom cutting',
      service: 'WhatsApp automation',
      idea: 'Collect material, thickness, dimensions and quantity in one conversation so the team can prepare a quote.',
      slug: 'whatsapp-automation'
    },
    {
      mark: 'RG',
      name: 'Randheer Kumar Gautam',
      detail: 'Website in development',
      service: 'Meta ads',
      idea: 'Test two versions of the launch message and compare how many visitors request a callback.',
      slug: 'meta-ads',
      status: 'Under development'
    },
    {
      mark: 'KC',
      name: 'Krishna Construction',
      detail: 'Naveen Kumar · Home builder',
      service: 'Website design',
      idea: 'Show a family the stages of a turnkey build, then let them request a site discussion with their plot location.',
      url: 'https://www.krishnaaconstruction.com/',
      domain: 'krishnaaconstruction.com'
    }
  ];
}
