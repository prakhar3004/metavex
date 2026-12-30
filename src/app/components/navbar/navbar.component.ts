import { Component, EventEmitter, HostListener, Output, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ModalDirective } from '../../directives/modal.directive';
import { SoundService } from '../../services/sound.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, ModalDirective],
  template: `
    <header class="relative w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-xl shadow-[0_4px_24px_rgba(15,23,42,0.04)]">
      <!-- Signature Cyber Sunset hairline accent -->
      <div class="h-[2px] w-full bg-gradient-to-r from-sunset-rose via-electric-violet to-cyber-cyan opacity-90" aria-hidden="true"></div>

      <nav aria-label="Main navigation" class="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-3.5 py-2.5 sm:px-6 lg:px-8">
        <!-- Brand lockup -->
        <a routerLink="/" (click)="closeMobileMenu()" aria-label="YourGrowth home" class="inline-flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3 group">
          <img src="logo-72.png" alt="" width="42" height="36" class="h-9 w-auto shrink-0 object-contain transition-transform duration-200 group-hover:scale-105" />
          <span class="min-w-0 leading-tight">
            <span class="block font-heading text-base font-black tracking-tight text-slate-900 sm:text-lg">YourGrowth</span>
            <span class="hidden font-mono text-[11px] font-medium tracking-wide text-slate-600 md:block">Websites · Ads · Automation</span>
          </span>
        </a>

        <!-- Desktop pill navigation rail -->
        <div class="hidden min-w-0 items-center gap-0.5 rounded-full border border-slate-200/90 bg-slate-50/90 p-1 shadow-xs xl:flex">
          @for (link of links; track link.path) {
            <a
              [routerLink]="link.path"
              routerLinkActive="bg-white text-slate-950 shadow-sm ring-1 ring-slate-200/80"
              ariaCurrentWhenActive="page"
              (click)="sound.playClick()"
              class="rounded-full px-3.5 py-2 text-xs font-heading font-bold text-slate-700 transition-all hover:bg-white/80 hover:text-sunset-rose whitespace-nowrap">
              {{ link.label }}
            </a>
          }
        </div>

        <!-- Primary action & mobile drawer trigger -->
        <div class="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            (click)="onOpenLeadModal()"
            class="min-h-11 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sunset-rose via-electric-violet to-cyber-cyan px-4 py-2 font-heading text-xs sm:text-sm font-bold text-white shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap sm:px-5">
            <span class="hidden sm:inline">Discuss My Business</span>
            <span class="sm:hidden">Let’s Talk</span>
            <span aria-hidden="true" class="hidden sm:inline">→</span>
          </button>

          <button
            type="button"
            (click)="toggleMobileMenu()"
            [attr.aria-expanded]="mobileMenuOpen()"
            aria-controls="mobile-navigation"
            aria-label="Open navigation menu"
            class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-xs hover:border-sunset-rose/40 hover:text-sunset-rose transition-colors xl:hidden">
            <svg aria-hidden="true" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </div>
      </nav>
    </header>

    @if (mobileMenuOpen()) {
      <dialog appModal (dismiss)="closeMobileMenu()" id="mobile-navigation" aria-labelledby="navigation-title" class="modal-overlay items-start px-3 pb-3 pt-6 sm:px-6">
        <div class="modal-panel w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6">
          <div class="mb-4 flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <h2 id="navigation-title" class="font-heading text-lg font-bold text-slate-900">Explore YourGrowth</h2>
            <button type="button" (click)="closeMobileMenu()" aria-label="Close navigation menu" class="h-11 w-11 shrink-0 rounded-full bg-slate-100 hover:bg-slate-200 text-lg text-slate-700">✕</button>
          </div>
          <nav aria-label="Mobile navigation" class="flex flex-col gap-1">
            @for (link of links; track link.path) {
              <a [routerLink]="link.path" routerLinkActive="bg-slate-100 ring-1 ring-slate-200/80" ariaCurrentWhenActive="page" (click)="closeMobileMenu()" class="min-w-0 rounded-xl px-3.5 py-3 hover:bg-slate-50 transition-colors">
                <span class="block font-heading text-sm font-bold text-slate-900">{{ link.label }}</span>
                <span class="mt-0.5 block text-xs leading-relaxed text-slate-600">{{ link.description }}</span>
              </a>
            }
          </nav>
          <button type="button" (click)="onOpenLeadModal()" class="mt-5 w-full min-h-11 rounded-xl bg-gradient-to-r from-sunset-rose via-electric-violet to-cyber-cyan px-4 py-3.5 font-heading text-sm font-bold text-white shadow-sm">Discuss My Business →</button>
          <button type="button" (click)="sound.toggleMute()" [attr.aria-pressed]="!sound.isMuted()" class="mt-2 w-full min-h-11 rounded-xl px-4 py-3 text-xs font-semibold text-slate-600 hover:bg-slate-50">{{ sound.isMuted() ? 'Enable interface sounds' : 'Mute interface sounds' }}</button>
        </div>
      </dialog>
    }
  `
})
export class NavbarComponent {
  public readonly sound = inject(SoundService);
  public readonly mobileMenuOpen = signal(false);
  @Output() openLeadModal = new EventEmitter<void>();
  public readonly links = [
    { path: '/services', label: 'Services', description: 'Find help for your current business challenge.' },
    { path: '/pricing', label: 'Pricing', description: 'Compare starting prices, bundles, and market rates.' },
    { path: '/calculator', label: 'Growth Planner', description: 'Explore a scenario using your own assumptions.' },
    { path: '/case-studies', label: 'Use Cases', description: 'Picture practical solutions for different businesses.' },
    { path: '/process', label: 'Process', description: 'Understand how we plan, build, and launch.' },
    { path: '/guides', label: 'Guides', description: 'Practical answers about websites, ads, and WhatsApp.' },
    { path: '/contact', label: 'Contact', description: 'Share your requirements and start a conversation.' }
  ];
  public toggleMobileMenu() {
    this.sound.playClick();
    this.mobileMenuOpen.update(open => !open);
  }
  public closeMobileMenu() {
    this.mobileMenuOpen.set(false);
  }
  @HostListener('window:resize')
  public onResize() {
    if (window.innerWidth >= 1280) this.closeMobileMenu();
  }
  public onOpenLeadModal() {
    this.closeMobileMenu();
    this.openLeadModal.emit();
  }
}
