import { Component, ElementRef, EventEmitter, HostListener, Output, ViewChild, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NEW_YEAR_OFFER } from '../../content/pricing';
import { SITE } from '../../site.config';

type BusinessType = 'local' | 'clinic' | 'realestate' | 'ecommerce' | 'b2b' | 'service';
type BudgetBand = 'under15' | '15to35' | '35to75' | '75to150' | 'over150';

interface ChatOption {
  label: string;
  action: 'business' | 'budget';
  value: BusinessType | BudgetBand;
}

interface ChatMessage {
  id: number;
  sender: 'bot' | 'user';
  text: string;
  options?: readonly ChatOption[];
  link?: { label: string; path: string; fragment?: string };
  openBrief?: boolean;
  whatsAppHref?: string;
}

const BUSINESS_OPTIONS: readonly ChatOption[] = [
  { label: 'New / Local shop', action: 'business', value: 'local' },
  { label: 'Clinic / Salon / Coaching', action: 'business', value: 'clinic' },
  { label: 'Real estate / Builder', action: 'business', value: 'realestate' },
  { label: 'Online store / D2C', action: 'business', value: 'ecommerce' },
  { label: 'B2B / Factory / Supplier', action: 'business', value: 'b2b' },
  { label: 'Service / Consultant', action: 'business', value: 'service' }
];

const BUDGET_OPTIONS: readonly ChatOption[] = [
  { label: 'Under ₹15,000', action: 'budget', value: 'under15' },
  { label: '₹15,000 – ₹35,000', action: 'budget', value: '15to35' },
  { label: '₹35,000 – ₹75,000', action: 'budget', value: '35to75' },
  { label: '₹75,000 – ₹1.5 Lakh', action: 'budget', value: '75to150' },
  { label: 'Above ₹1.5 Lakh', action: 'budget', value: 'over150' }
];

const BUSINESS_LABELS: Record<BusinessType, string> = {
  local: 'New / Local business',
  clinic: 'Clinic / Salon / Coaching',
  realestate: 'Real estate / Builder',
  ecommerce: 'Online store / D2C',
  b2b: 'B2B / Factory / Supplier',
  service: 'Service / Consultant'
};

const BUDGET_LABELS: Record<BudgetBand, string> = {
  under15: 'Under ₹15,000',
  '15to35': '₹15,000 – ₹35,000',
  '35to75': '₹35,000 – ₹75,000',
  '75to150': '₹75,000 – ₹1.5 Lakh',
  over150: 'Above ₹1.5 Lakh'
};

const QUICK_PROMPTS = [
  { label: 'Suggest plan', query: 'Suggest plan by budget' },
  { label: '20% offer', query: 'New Year 20% offer' },
  { label: 'Websites', query: 'Website prices' },
  { label: 'Meta Ads', query: 'Meta Ads cost' },
  { label: 'WhatsApp', query: 'WhatsApp bot' },
  { label: 'Social & shoots', query: 'Social & shoots' },
  { label: 'CRM & AI', query: 'Automation & CRM' },
  { label: 'Bundles', query: 'Growth bundles' },
  { label: 'Terms', query: 'Payment & refunds' }
] as const;

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [FormsModule, RouterLink],
  styles: [`
    .chat-scroll {
      scrollbar-width: thin;
      scrollbar-color: #cbd5e1 transparent;
    }
    .chat-scroll::-webkit-scrollbar { width: 5px; height: 5px; }
    .chat-scroll::-webkit-scrollbar-track { background: transparent; }
    .chat-scroll::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 9999px; }
    .chat-scroll::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
    .chat-chip {
      min-height: 32px;
      padding: 0.3rem 0.65rem;
      line-height: 1.25;
      white-space: nowrap;
    }
    @media (pointer: coarse) {
      .chat-chip { min-height: 36px; padding: 0.375rem 0.7rem; }
    }
  `],
  template: `
    @if (open()) {
      <section
        id="yg-chatbot-panel"
        aria-label="YourGrowth quick assistant"
        class="chatbot-panel fixed right-3 bottom-3 left-3 sm:left-auto sm:right-4 sm:bottom-4 sm:w-[24rem] z-40 flex flex-col rounded-2xl sm:rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden max-h-[78dvh]">

        <!-- Header (Cyber Sunset Gradient) -->
        <div class="flex items-center justify-between gap-2 px-4 py-3 bg-gradient-to-r from-sunset-rose via-electric-violet to-cyber-cyan text-white shrink-0">
          <div class="min-w-0">
            <h2 class="font-heading font-bold text-sm leading-tight">YourGrowth Assistant</h2>
            <p class="text-xs text-white/90 leading-tight">Plan advisor · Best offer for your budget</p>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <a
              [href]="defaultWhatsApp"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat directly on WhatsApp"
              class="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors">
              <svg aria-hidden="true" viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
                <path d="M21 11.7a9 9 0 0 1-13.3 8L3 21l1.3-4.6a9 9 0 1 1 16.7-4.7Z"/>
              </svg>
            </a>
            <button
              type="button"
              (click)="close()"
              aria-label="Close assistant"
              class="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white text-sm font-bold transition-colors">
              ✕
            </button>
          </div>
        </div>

        <!-- Messages Log -->
        <div #scrollBox role="log" aria-live="polite" class="chat-scroll flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#FAFBFC]">
          @for (msg of messages(); track msg.id) {
            <div class="flex" [class.justify-end]="msg.sender === 'user'">
              <div
                class="max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line"
                [class.bg-slate-900]="msg.sender === 'user'"
                [class.text-white]="msg.sender === 'user'"
                [class.rounded-br-md]="msg.sender === 'user'"
                [class.bg-white]="msg.sender === 'bot'"
                [class.text-slate-800]="msg.sender === 'bot'"
                [class.border]="msg.sender === 'bot'"
                [class.border-slate-200]="msg.sender === 'bot'"
                [class.shadow-xs]="msg.sender === 'bot'"
                [class.rounded-bl-md]="msg.sender === 'bot'">
                <p>{{ msg.text }}</p>
                @if (msg.options?.length) {
                  <div class="mt-2.5 flex flex-wrap gap-1.5">
                    @for (opt of msg.options; track opt.value) {
                      <button
                        type="button"
                        (click)="pickOption(opt)"
                        class="chat-chip rounded-xl bg-slate-50 hover:bg-purple-50 border border-slate-200 hover:border-electric-violet/50 text-xs font-heading font-bold text-slate-800 hover:text-electric-violet transition-colors">
                        {{ opt.label }}
                      </button>
                    }
                  </div>
                }
                @if (msg.link || msg.openBrief || msg.whatsAppHref) {
                  <div class="mt-2.5 flex flex-wrap gap-2">
                    @if (msg.link) {
                      <a [routerLink]="msg.link.path" [fragment]="msg.link.fragment" (click)="close()" class="inline-flex items-center px-3 py-1.5 rounded-lg bg-purple-50 border border-purple-200 text-electric-violet text-xs font-heading font-bold hover:border-sunset-rose/40 hover:text-sunset-rose">
                        {{ msg.link.label }} →
                      </a>
                    }
                    @if (msg.openBrief) {
                      <button type="button" (click)="startBrief()" class="chat-chip inline-flex items-center rounded-lg bg-slate-900 hover:bg-slate-950 text-white text-xs font-heading font-bold">
                        Start Brief →
                      </button>
                    }
                    @if (msg.whatsAppHref) {
                      <a [href]="msg.whatsAppHref" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-heading font-bold">
                        WhatsApp Team ↗
                      </a>
                    }
                  </div>
                }
              </div>
            </div>
          }
        </div>

        <!-- Quick Prompts (clean wrapped pills, zero right-edge clipping) -->
        <div class="px-3 py-2.5 border-t border-slate-200 bg-white shrink-0" aria-label="Suggested questions">
          <div class="flex flex-wrap gap-1.5">
            @for (chip of chips; track chip.label) {
              <button
                type="button"
                (click)="ask(chip.query)"
                class="chat-chip rounded-full bg-slate-50 hover:bg-purple-50 border border-slate-200 hover:border-electric-violet/45 text-xs font-semibold text-slate-700 hover:text-electric-violet transition-colors">
                {{ chip.label }}
              </button>
            }
          </div>
        </div>

        <!-- Composer -->
        <form (ngSubmit)="submit()" class="p-2.5 border-t border-slate-200 bg-white flex items-center gap-2 shrink-0">
          <label for="yg-chat-input" class="sr-only">Ask a question or type your business and budget</label>
          <input
            id="yg-chat-input"
            name="question"
            type="text"
            maxlength="240"
            [(ngModel)]="draft"
            placeholder="e.g. clinic 30k / Hindi or EN"
            class="flex-1 min-w-0 min-h-11 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-500 focus:bg-white focus:border-sunset-rose focus:outline-none" />
          <button
            type="submit"
            [disabled]="!draft.trim()"
            aria-label="Send message"
            class="min-h-11 px-4 rounded-xl bg-gradient-to-r from-sunset-rose to-electric-violet text-white font-heading font-bold text-xs disabled:opacity-40 shrink-0">
            Send
          </button>
        </form>
      </section>
    } @else {
      <div class="floating-chat fixed right-4 bottom-4 z-30 flex items-center gap-2">
        <a
          [href]="defaultWhatsApp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message YourGrowth on WhatsApp"
          class="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-700 hover:bg-emerald-800 text-white shadow-lg transition-colors">
          <svg aria-hidden="true" viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
            <path d="M21 11.7a9 9 0 0 1-13.3 8L3 21l1.3-4.6a9 9 0 1 1 16.7-4.7Z"/>
            <path fill="currentColor" stroke="none" d="M8 7c.4-.4 1.4-.5 1.6.1l1 2.2c.2.5-.6 1.1-1 1.6.6 1.5 1.9 2.5 3.4 3.1l1.3-1.5 2.7 1.3c.5 1.8-1.5 3.1-3.3 2.6C10.6 15.6 7 12.2 7 9.4 7 8.4 7.4 7.6 8 7Z"/>
          </svg>
        </a>
        <button
          type="button"
          (click)="openChat()"
          [attr.aria-expanded]="open()"
          aria-controls="yg-chatbot-panel"
          aria-label="Open YourGrowth quick assistant"
          class="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-sunset-rose via-electric-violet to-cyber-cyan px-4 text-white font-heading font-bold text-xs sm:text-sm shadow-lg hover:scale-105 active:scale-95 transition-transform">
          <svg aria-hidden="true" viewBox="0 0 24 24" class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>
          </svg>
          <span class="hidden sm:inline">Find My Plan</span>
          <span class="sm:hidden">Chat</span>
        </button>
      </div>
    }
  `
})
export class ChatbotComponent {
  @Output() openLeadModal = new EventEmitter<void>();
  @ViewChild('scrollBox') private scrollBox?: ElementRef<HTMLElement>;

  readonly open = signal(false);
  readonly chips = QUICK_PROMPTS;
  readonly defaultWhatsApp = `https://wa.me/${SITE.phone.replace('+', '')}?text=${encodeURIComponent('Hi YourGrowth, I have a quick question about your services.')}`;
  draft = '';
  private nextId = 2;
  private selectedBusiness: BusinessType | null = null;
  private selectedBudget: BudgetBand | null = null;

  readonly messages = signal<ChatMessage[]>([
    {
      id: 1,
      sender: 'bot',
      text: `Hi! Tell me your business type and budget — I’ll suggest the best-fit package & compare our Founding Launch Rate vs New Year 20% offer (${NEW_YEAR_OFFER.code}) to show the lowest single price.\n\nNo personal data is stored by this chat.`,
      options: BUSINESS_OPTIONS
    }
  ]);

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.open()) this.close();
  }

  openChat() {
    this.open.set(true);
    this.scrollToBottom();
  }

  close() {
    this.open.set(false);
  }

  startBrief() {
    this.close();
    this.openLeadModal.emit();
  }

  pickOption(opt: ChatOption) {
    const userMsg: ChatMessage = { id: this.nextId++, sender: 'user', text: opt.label };
    if (opt.action === 'business') {
      this.selectedBusiness = opt.value as BusinessType;
      const reply: ChatMessage = this.selectedBudget
        ? { id: this.nextId++, sender: 'bot', ...this.recommend(this.selectedBusiness, this.selectedBudget) }
        : {
            id: this.nextId++,
            sender: 'bot',
            text: `Got it — ${BUSINESS_LABELS[this.selectedBusiness]}.\nWhat’s your approximate budget for setup / first project (excl. GST & ad spend)?`,
            options: BUDGET_OPTIONS
          };
      this.messages.update(list => [...list, userMsg, reply]);
      this.scrollToBottom();
      return;
    }

    this.selectedBudget = opt.value as BudgetBand;
    const reply: ChatMessage = this.selectedBusiness
      ? { id: this.nextId++, sender: 'bot', ...this.recommend(this.selectedBusiness, this.selectedBudget) }
      : {
          id: this.nextId++,
          sender: 'bot',
          text: `Great — budget ${BUDGET_LABELS[this.selectedBudget]}.\nWhich type of business do you run?`,
          options: BUSINESS_OPTIONS
        };
    this.messages.update(list => [...list, userMsg, reply]);
    this.scrollToBottom();
  }

  submit() {
    const q = this.draft.trim();
    if (!q) return;
    this.draft = '';
    this.ask(q);
  }

  ask(question: string) {
    const userMsg: ChatMessage = { id: this.nextId++, sender: 'user', text: question };
    const reply = this.answerFor(question);
    this.messages.update(list => [...list, userMsg, { id: this.nextId++, sender: 'bot', ...reply }]);
    this.scrollToBottom();
  }

  private scrollToBottom() {
    if (typeof setTimeout === 'undefined') return;
    setTimeout(() => {
      const el = this.scrollBox?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    }, 0);
  }

  private wa(text: string) {
    return `https://wa.me/${SITE.phone.replace('+', '')}?text=${encodeURIComponent(text)}`;
  }

  private detectBusiness(q: string): BusinessType | null {
    if (/clinic|doctor|dentist|hospital|salon|spa|beauty|coaching|tuition|institute|gym|fitness|academy/.test(q)) return 'clinic';
    if (/real\s*estate|builder|property|flat|plot|construction|interior|architect|turnkey/.test(q)) return 'realestate';
    if (/store|shop|d2c|ecom|e-commerce|shopify|woo|product|clothing|fashion|jewel|sell\s*online/.test(q)) return 'ecommerce';
    if (/b2b|factory|manufactur|supplier|metal|steel|laser|wholesale|industrial|export|rfq|hardware/.test(q)) return 'b2b';
    if (/local|kirana|restaurant|cafe|bakery|new\s*business|startup|dukaan/.test(q)) return 'local';
    if (/consult|agency|lawyer|ca\b|accountant|freelanc|service|software|saas/.test(q)) return 'service';
    return null;
  }

  private detectBudget(q: string): BudgetBand | null {
    const lakhMatch = q.match(/(\d+(?:\.\d+)?)\s*(?:lakh|lac|l\b)/i);
    const kMatch = q.match(/(\d+(?:\.\d+)?)\s*k\b/i);
    const numMatch = q.match(/(?:₹|rs\.?|inr|budget)?\s*(\d[\d,]{3,6})/i);
    let amount: number | null = null;
    if (lakhMatch) amount = parseFloat(lakhMatch[1]) * 100000;
    else if (kMatch) amount = parseFloat(kMatch[1]) * 1000;
    else if (numMatch) amount = parseInt(numMatch[1].replace(/,/g, ''), 10);
    if (amount === null || !Number.isFinite(amount) || amount < 500) return null;
    if (amount < 15000) return 'under15';
    if (amount <= 35000) return '15to35';
    if (amount <= 75000) return '35to75';
    if (amount <= 150000) return '75to150';
    return 'over150';
  }

  private recommend(business: BusinessType, budget: BudgetBand): Omit<ChatMessage, 'id' | 'sender'> {
    // Reset saved choices after giving a tailored suggestion so user can easily try another.
    this.selectedBusiness = null;
    this.selectedBudget = null;
    const bLabel = BUSINESS_LABELS[business];
    const rLabel = BUDGET_LABELS[budget];

    let plan = '';
    let priceLine = '';
    let bestOffer = '';
    let why = '';
    let fragment = 'websites';

    if (budget === 'under15') {
      plan = 'One-Page Website (7 days) + WhatsApp Business App Setup';
      priceLine = 'One-Page: ₹9,999 (std ₹13,499) · WhatsApp Setup: ₹2,999';
      bestOffer = 'Founding Launch Rate ₹9,999 is LOWER than NEWYEAR2027 (₹10,799) — saves ₹3,500 vs std! (Or pick FAQ Bot ₹11,999 / Zoho CRM basic ₹9,999 if you already have a site.)';
      why = business === 'clinic' || business === 'local'
        ? 'Fastest way to show services, Maps & collect WhatsApp enquiries without overspending.'
        : 'Gets you live fast with a mobile-first page, form, WhatsApp button & basic SEO.';
      fragment = 'websites';
    } else if (budget === '15to35') {
      if (business === 'clinic') {
        plan = 'Booking Bot (WhatsApp API) OR Starter Website';
        priceLine = 'Booking Bot: ₹21,599 with NEWYEAR2027 (std ₹26,999) · Starter Website: ₹26,999 Launch';
        bestOffer = 'On Booking Bot, NEWYEAR2027 (₹21,599) beats Launch (₹21,999) by ₹400. On Starter Website, Launch (₹26,999) beats NEWYEAR2027 (₹27,999) + includes 1 free bonus worth ₹2,999 (WhatsApp Setup or 1st mo Care)!';
        why = 'Automated slot booking + reminders cut missed visits, while Starter Website gives you 5 credible pages.';
        fragment = 'whatsapp';
      } else if (business === 'b2b') {
        plan = 'Starter Website (5 pages) OR Automation Bundle (3 workflows)';
        priceLine = 'Starter Website: ₹26,999 (std ₹34,999) · Automation Bundle: ₹31,999 (std ₹39,999)';
        bestOffer = 'Starter Website Launch (₹26,999) beats NEWYEAR2027 (₹27,999) + adds free WhatsApp Setup (₹2,999). Automation Bundle is ₹31,999 (same 20% off).';
        why = 'Gives B2B buyers clear specs & routes every enquiry to Sheets + staff alerts.';
        fragment = 'automation';
      } else if (business === 'ecommerce') {
        plan = 'Website Revamp (starting step) or save toward Store Starter ₹49,999';
        priceLine = 'Website Revamp: from ₹17,599 w/ NEWYEAR2027 (std ₹21,999) · Payment Gateway add-on: ₹7,999';
        bestOffer = 'On the starting Revamp tier, NEWYEAR2027 (₹17,599) beats Launch (₹17,999) by ₹400 (final quote fixed after discovery). For a full 50-product store, Store Starter Launch (₹49,999) beats NEWYEAR2027 (₹51,999).';
        why = 'Avoids under-scoping a full store; lets you upgrade or revamp safely first.';
        fragment = 'websites';
      } else {
        plan = 'Starter Website (up to 5 pages)';
        priceLine = '₹26,999 Launch (std ₹34,999) · 2–3 weeks';
        bestOffer = 'Founding Launch Rate ₹26,999 beats NEWYEAR2027 (₹27,999) AND includes 1 free bonus worth ₹2,999 (WhatsApp Business Setup or 1st mo Essential Care).';
        why = 'Covers Home, Services, About, Contact & clear enquiry routing — 30-day bug-fix warranty.';
        fragment = 'websites';
      }
    } else if (budget === '35to75') {
      if (business === 'ecommerce') {
        plan = 'Store Starter (Shopify / WooCommerce, up to 50 products)';
        priceLine = '₹49,999 Launch (std ₹64,999) · 3–4 weeks';
        bestOffer = 'Founding Launch Rate ₹49,999 beats NEWYEAR2027 (₹51,999) by ₹2,000 AND includes 1 free bonus (WhatsApp Setup or 1st mo Care, worth ₹2,999)!';
        why = 'Includes UPI, cards, COD, shipping/GST setup & order alerts on WhatsApp.';
        fragment = 'websites';
      } else if (business === 'local') {
        plan = 'Online Presence Kit (Bundle)';
        priceLine = '₹39,999 setup (std ₹52,996) + ₹2,999/mo (1st mo free)';
        bestOffer = 'Bundle saves ₹12,997 (24% off std setup) — better than single-service discounts. Non-stackable with NEWYEAR2027.';
        why = 'Includes Starter Website + Google Business Profile + WhatsApp Setup + GA4/Pixel tracking together.';
        fragment = 'bundles';
      } else if (business === 'b2b' || business === 'realestate') {
        plan = 'Growth Website (10 pages + CMS + Pixel) or Sales Pipeline System';
        priceLine = 'Growth Website: ₹46,999 Launch (std ₹59,999) · Sales Pipeline: ₹63,999 w/ NEWYEAR2027';
        bestOffer = 'On Growth Website, Launch (₹46,999) beats NEWYEAR2027 (₹47,999) + adds free GBP setup (₹5,999). On Sales Pipeline, NEWYEAR2027 (₹63,999) beats Launch (₹64,999) by ₹1,000.';
        why = 'Built for lead-gen with editable CMS, tracking, and structured follow-ups.';
        fragment = business === 'b2b' ? 'automation' : 'websites';
      } else {
        plan = 'Growth Website (10 pages + CMS + GA4 & Meta Pixel)';
        priceLine = '₹46,999 Launch (std ₹59,999) · 3–5 weeks';
        bestOffer = 'Founding Launch Rate ₹46,999 beats NEWYEAR2027 (₹47,999) + includes free Google Business Profile setup (worth ₹5,999)!';
        why = 'Ideal if you plan to run Meta ads or rank locally and want full tracking from day one.';
        fragment = 'websites';
      }
    } else if (budget === '75to150') {
      if (business === 'ecommerce') {
        plan = 'E-commerce Launch System (Bundle) OR Store Pro';
        priceLine = 'Bundle: ₹1,04,999 setup (std ₹1,35,996) + ₹64,999/mo · Store Pro only: ₹1,27,999 w/ NEWYEAR2027';
        bestOffer = 'On Store Pro standalone, NEWYEAR2027 (₹1,27,999) saves ₹7,000 over Launch (₹1,34,999)! On the E-commerce Launch Bundle, bundle saves ₹30,997 (22%) on setup + ₹6,998/mo.';
        why = 'Includes Store + Commerce bot + Ads setup + Catalogue/retargeting for D2C scale.';
        fragment = 'bundles';
      } else {
        plan = 'Lead Generation System (Bundle) — Best Value';
        priceLine = '₹86,999 setup (std ₹1,11,996) + ₹30,999/mo (std ₹34,496)';
        bestOffer = 'Bundle saves ₹24,997 (22%) on setup + ₹3,497/mo vs standard rates (non-stackable). Includes 40/40/20 milestones & 12-mo price lock.';
        why = 'Connects Growth Website + Ads setup + Booking Bot + Lead Capture + monthly Ads/Social/Care in one plan.';
        fragment = 'bundles';
      }
    } else {
      plan = 'Complete Growth Engine (Bundle) OR Custom Web App';
      priceLine = 'Bundle: ₹2,57,999 setup (std ₹3,22,995) + ₹67,999/mo · Custom App: from ₹2,50,000';
      bestOffer = 'Bundle saves ₹64,996 (20%) on setup + ₹7,496/mo with 40/40/20 milestones & 12-mo lock. Standalone Premium Website: NEWYEAR2027 ₹1,07,999 beats Launch ₹1,09,999 by ₹2,000!';
      why = 'End-to-end website, AI WhatsApp Assistant, Sales Pipeline, Zoho CRM, ads, social & ongoing care.';
      fragment = 'bundles';
    }

    const summaryText = `Best fit for ${bLabel} (${rLabel}):\n\n• Recommended: ${plan}\n• Price: ${priceLine}\n• Better single offer: ${bestOffer}\n• Why it fits: ${why}\n\nNote: Excl. 18% GST & direct provider costs (domain, hosting, ad spend, BSP/Zoho). Offers are non-stackable; final scope fixed in writing within 48 hrs of your free 30-min audit.`;

    return {
      text: summaryText,
      link: { label: 'View full pricing', path: '/pricing', fragment },
      openBrief: true,
      whatsAppHref: this.wa(`Hi YourGrowth, I have a ${bLabel} business with budget ${rLabel}. The assistant suggested: ${plan}. Can we discuss?`),
      options: BUSINESS_OPTIONS
    };
  }

  private answerFor(raw: string): Omit<ChatMessage, 'id' | 'sender'> {
    const q = raw.toLowerCase();

    // Detect business + budget from free text
    const detectedBusiness = this.detectBusiness(q);
    const detectedBudget = this.detectBudget(q);
    if (detectedBusiness && detectedBudget) {
      return this.recommend(detectedBusiness, detectedBudget);
    }
    if (/suggest|recommend|plan\s*by|best\s*for|kaunsa|kya\s*lu|budget|hisab/.test(q) || (detectedBusiness && !detectedBudget && !/ads|whatsapp|reel|shoot|zoho|crm|refund/.test(q)) || (detectedBudget && !detectedBusiness)) {
      if (detectedBusiness) this.selectedBusiness = detectedBusiness;
      if (detectedBudget) this.selectedBudget = detectedBudget;
      if (this.selectedBusiness && !this.selectedBudget) {
        return {
          text: `Got it — ${BUSINESS_LABELS[this.selectedBusiness]}. What’s your approximate budget?`,
          options: BUDGET_OPTIONS
        };
      }
      if (this.selectedBudget && !this.selectedBusiness) {
        return {
          text: `Got it — budget ${BUDGET_LABELS[this.selectedBudget]}. Which type of business do you run?`,
          options: BUSINESS_OPTIONS
        };
      }
      return {
        text: 'Happy to recommend the best package & lowest single offer! First, pick your business type:',
        options: BUSINESS_OPTIONS
      };
    }

    if (/refer|referral|refferal|reffrel|friend|share.*earn/.test(q)) {
      return {
        text: `Referral Offer: Get 5% ADDITIONAL discount per verified referral on your next eligible YourGrowth service fee (up to 4 referrals / 20% max per invoice; excess carries forward).\n\nOr choose the ₹2,500 cash reward for signed projects above ₹25,000 (one benefit per referral, applied after the referred client's first payment clears). No self-referrals. Excl. GST & direct third-party costs.`,
        link: { label: 'View referral terms', path: '/pricing', fragment: 'referral-offer' },
        openBrief: true
      };
    }

    if (/new\s*year|20\s*%|coupon|promo|discount|offer|code|newyear/.test(q)) {
      return {
        text: `New Year 2027 Offer: 20% OFF standard prices with code ${NEW_YEAR_OFFER.code} (valid till ${NEW_YEAR_OFFER.validTill}).\n\nTip: On One-Page, Starter, Growth & Store Starter, Founding Launch Rates are actually slightly cheaper than 20% off! On Premium Website, Store Pro, Booking Bot, AI Assistant & Sales Pipeline, ${NEW_YEAR_OFFER.code} saves more. Non-stackable; excl. GST & direct costs.`,
        link: { label: 'Read offer conditions', path: '/pricing', fragment: 'new-year-offer' },
        options: BUSINESS_OPTIONS
      };
    }

    if (/website|site|web\s*dev|store|shopify|woocommerce|ecommerce|e-commerce|revamp|landing|kitne/.test(q) && !/whatsapp|meta|ads/.test(q)) {
      return {
        text: `Websites & Online Stores (Launch Rates, excl. GST):\n• One-Page Website: ₹9,999 (std ₹13,499) · 7 days\n• Starter (up to 5 pages): ₹26,999 (std ₹34,999) · 2–3 wks\n• Growth (10 pages + CMS + Pixel): ₹46,999 · 3–5 wks\n• Premium (20 pages): ₹1,09,999 (₹1,07,999 w/ NEWYEAR2027)\n• Store Starter: ₹49,999 · Store Pro: ₹1,34,999 (₹1,27,999 w/ NEWYEAR2027)\n• Revamp: from ₹17,999 · Custom App: from ₹2,50,000`,
        link: { label: 'Website packages & add-ons', path: '/pricing', fragment: 'websites' },
        openBrief: true
      };
    }

    if (/meta|facebook|\bfb\b|instagram\s*ads|\bads\b|campaign|roas|lead\s*gen/.test(q)) {
      return {
        text: `Meta Ads Management (excl. GST, ad spend separate):\n• Ads Starter: ₹8,999/mo (up to ₹50k spend, 2 creatives)\n• Ads Growth: ₹17,999/mo (₹50k–₹2L spend, 4 creatives, retargeting)\n• Ads Scale: 10% of spend (min ₹24,999/mo)\n\nSetup ₹9,999 (FREE w/ 3-mo Growth/Scale; 50% off w/ 3-mo Starter). Ad spend + 18% Meta GST paid directly to Meta. No lead/sales guarantee.`,
        link: { label: 'Meta Ads pricing & rules', path: '/pricing', fragment: 'meta-ads' },
        openBrief: true
      };
    }

    if (/whatsapp|\bwa\b|bot|chatbot|broadcast|api|aisensy|interakt|wati/.test(q)) {
      return {
        text: `WhatsApp Marketing & Bots (excl. GST):\n• WhatsApp Business App Setup: ₹2,999 (free w/ Starter+ website)\n• FAQ Bot: ₹11,999 · 1–2 wks\n• Booking Bot: ₹21,999 (₹21,599 w/ NEWYEAR2027) · 2–3 wks\n• AI WhatsApp Assistant: from ₹59,999 (₹55,999 w/ NEWYEAR2027)\n• API Onboarding: ₹7,999 · Rule Bot care: ₹2,999/mo`,
        link: { label: 'WhatsApp rates & running cost', path: '/pricing', fragment: 'whatsapp' },
        openBrief: true
      };
    }

    if (/social|reel|shoot|video|photo|content|gbp|local\s*seo|google\s*business/.test(q)) {
      return {
        text: `Social Media & Content (6-mo lock, excl. GST):\n• Social Starter: ₹13,499/mo (12 posts incl. 4 Reels from your clips)\n• Social Growth: ₹29,999/mo (16 posts, 6 Reels + 1 half-day shoot)\n• Social Premium: ₹71,999/mo (24 posts, 12 Reels + 2 shoots + DM/comments)\n• GBP setup: ₹5,999 · Local SEO: ₹9,999/mo\n\nShoots apply within confirmed primary city; travel/stay/studio/props actual cost. 48-hr rescheduling notice.`,
        link: { label: 'Social plans & shoot terms', path: '/pricing', fragment: 'social' },
        openBrief: true
      };
    }

    if (/automation|crm|zoho|workflow|\bai\b|agent|n8n|zapier|sheet/.test(q)) {
      return {
        text: `Automation, Zoho CRM & AI (excl. GST):\n• Zoho CRM basic: ₹9,999 · standard: ₹23,999 · advanced: from ₹54,999\n• Lead Capture Workflow: ₹11,999 (1 wk)\n• Automation Bundle (3): ₹31,999 (2–3 wks)\n• Sales Pipeline: ₹64,999 (₹63,999 w/ NEWYEAR2027)\n• Website AI chatbot: ₹18,999 · AI lead agent: from ₹54,999`,
        link: { label: 'Automation & AI pricing', path: '/pricing', fragment: 'automation' },
        openBrief: true
      };
    }

    if (/bundle|kit|package|combo|complete/.test(q)) {
      return {
        text: `Growth Bundles (vs standard prices · 3-mo min on monthly):\n• Online Presence Kit: ₹39,999 + ₹2,999/mo (1st mo free)\n• Lead Generation System: ₹86,999 + ₹30,999/mo\n• E-commerce Launch: ₹1,04,999 + ₹64,999/mo\n• Complete Growth Engine: ₹2,57,999 + ₹67,999/mo`,
        link: { label: 'Compare all 4 bundles', path: '/pricing', fragment: 'bundles' },
        openBrief: true
      };
    }

    if (/pay|payment|advance|milestone|refund|cancel|gst|warranty|revision|term|policy|privacy/.test(q)) {
      return {
        text: `Payments, GST & Refunds:\n• Up to ₹30,000: 50% start / 50% before go-live\n• Above ₹30,000: 40% start / 40% design approval / 20% before go-live\n• Monthly ads/social/bundles: 3-mo minimum, then 30 days' notice\n• All prices excl. GST (18% where applicable) · Warranty: 15–60 days\n• Full refund before work starts; unused balance refunded within 7 working days.`,
        link: { label: 'Terms & refunds', path: '/terms' }
      };
    }

    if (/contact|phone|number|call|email|reach|address|city|kanpur|delhi|india/.test(q)) {
      return {
        text: `Reach YourGrowth directly:\n• Call / WhatsApp: +91 9026231351\n• Email: ${SITE.email}\n• Serving businesses across India remotely.`,
        link: { label: 'Contact page', path: '/contact' },
        whatsAppHref: this.defaultWhatsApp
      };
    }

    return {
      text: `Pick your business type below (or type something like "clinic budget 30k") and I’ll recommend the best package & lowest single offer.`,
      options: BUSINESS_OPTIONS,
      whatsAppHref: this.wa(`Hi YourGrowth, I have a question: ${raw.slice(0, 140)}`)
    };
  }
}
