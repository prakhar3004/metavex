import { afterNextRender, inject, Injectable, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { SITE } from '../site.config';

const GA = 'G-EQYFWNN3M3';
const GA_DISABLE = `ga-disable-${GA}` as const;
const PIXEL = '2303224483598325';
const STORAGE = 'yg.measurement.v1';
const events = {
  page_view: 'PageView',
  brief_start: 'BriefStart',
  generate_lead: 'Lead',
  whatsapp_click: 'Contact',
  phone_click: 'Contact',
  email_click: 'Contact',
} as const;
type EventName = keyof typeof events;
type Tag = (...args: unknown[]) => void;
type Pixel = Tag & { queue: unknown[][]; callMethod?: Tag; push?: Pixel; version?: string; loaded?: boolean };
type TagWindow = Window & {
  dataLayer?: IArguments[];
  gtag?: Tag;
  fbq?: Pixel;
  _fbq?: Pixel;
  [GA_DISABLE]?: boolean;
};

@Injectable({ providedIn: 'root' })
export class MeasurementService {
  readonly choosing = signal(false);
  private readonly router = inject(Router);
  private enabled = false;
  private initialized = false;
  private lastPath = '';

  constructor() {
    afterNextRender(() => {
      this.router.events.subscribe(event => {
        if (event instanceof NavigationEnd) queueMicrotask(() => this.track('page_view'));
      });
      let choice: string | null = null;
      try { choice = localStorage.getItem(STORAGE); } catch { /* Storage is optional. */ }
      if (choice === 'yes') this.enable();
      else if (choice !== 'no') this.choosing.set(true);
    });
  }

  choose(allow: boolean) {
    this.choosing.set(false);
    try { localStorage.setItem(STORAGE, allow ? 'yes' : 'no'); } catch { /* This visit only. */ }
    if (allow) return this.enable();
    this.enabled = false;
    this.lastPath = '';
    if (!this.initialized) return;
    const w = window as TagWindow;
    w[GA_DISABLE] = true;
    w.gtag?.('consent', 'update', { analytics_storage: 'denied' });
    w.fbq?.('consent', 'revoke');
  }

  private enable() {
    // Local builds and previews may exercise the queues, but never load vendor scripts.
    const w = window as TagWindow;
    w[GA_DISABLE] = false;
    this.enabled = true;
    if (!this.initialized) {
      this.initialized = true;
      w.dataLayer ??= [];
      w.gtag = function () { w.dataLayer!.push(arguments); };
      w.gtag('consent', 'default', {
        analytics_storage: 'granted', ad_storage: 'denied',
        ad_user_data: 'denied', ad_personalization: 'denied'
      });
      w.gtag('js', new Date());
      w.gtag('config', GA, {
        send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
        page_location: SITE.url + location.pathname, page_referrer: this.referrer()
      });

      const fbq: Pixel = Object.assign((...args: unknown[]) => {
        if (fbq.callMethod) fbq.callMethod(...args);
        else fbq.queue.push(args);
      }, { queue: [] as unknown[][], version: '2.0', loaded: true });
      fbq.push = fbq;
      w.fbq = w._fbq = fbq;
      fbq('set', 'autoConfig', false, PIXEL);
      fbq('init', PIXEL);
      if (location.origin === SITE.url) {
        for (const src of [
          'https://www.googletagmanager.com/gtag/js?id=' + GA,
          'https://connect.facebook.net/en_US/fbevents.js',
        ]) {
          const script = document.createElement('script');
          script.async = true;
          script.src = src;
          script.referrerPolicy = 'origin';
          document.head.append(script);
        }
      }
    } else {
      w.gtag?.('consent', 'update', { analytics_storage: 'granted' });
      w.fbq?.('consent', 'grant');
    }
    this.track('page_view');
  }

  private referrer() {
    try { return new URL(document.referrer).origin; } catch { return ''; }
  }

  contact(event: MouseEvent) {
    const link = event.target instanceof Element ? event.target.closest('a') : null;
    if (!link) return;
    if (link.hostname === 'wa.me') this.track('whatsapp_click');
    else if (link.protocol === 'tel:') this.track('phone_click');
    else if (link.protocol === 'mailto:') this.track('email_click');
  }

  track(name: EventName) {
    if (!this.enabled) return;
    const path = location.pathname;
    if (this.router.routerState.snapshot.root.firstChild?.routeConfig?.path === '**') return;
    if (name === 'page_view') {
      if (this.lastPath === path) return;
      this.lastPath = path;
    }
    // Never pass draft URLs, form fields, DOM text, query parameters or lead IDs.
    const w = window as TagWindow;
    w.gtag?.('event', name, {
      page_location: SITE.url + path, page_title: document.title, page_referrer: this.referrer()
    });
    const params = name.endsWith('_click') ? { channel: name.split('_')[0] } : {};
    w.fbq?.(name === 'brief_start' ? 'trackCustom' : 'track', events[name], params);
  }
}
