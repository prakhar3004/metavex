import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SITE } from '../site.config';
import { FAQS } from '../components/faq/faq.data';
import { PAGE_FAQS, PROCESS_STEPS, USE_CASES } from '../content/aeo-geo.data';
import { STARTING_PRICES } from '../content/pricing';
import { SERVICE_PAGES, ServicePage } from '../pages/service-detail/service-pages.data';
import { GUIDES, Guide } from '../pages/guides/guides.data';

const SITE_UPDATED = '2026-12-30';

@Injectable()
export class PageTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const title = this.buildTitle(snapshot) ?? SITE.name;
    this.title.setTitle(title);
    let page = snapshot.root;
    while (page.firstChild) page = page.firstChild;
    const description = (page.data['description'] as string | undefined) ?? '';
    const path = snapshot.url.split(/[?#]/)[0].replace(/\/$/, '') || '/';
    const url = SITE.url + (path === '/' ? '/' : path);
    const noindex = !!page.data['robots'];
    const service = SERVICE_PAGES.find(item => item.slug === page.data['service']);
    const guide = GUIDES.find(item => item.slug === page.data['guide']);
    const imageUrl = SITE.url + SITE.socialImage.path;
    for (const name of ['description', 'twitter:description']) this.meta.updateTag({ name, content: description });
    for (const [property, content] of Object.entries({
      'og:description': description, 'og:title': title, 'og:url': url,
      'og:type': guide ? 'article' : 'website', 'og:site_name': SITE.name, 'og:locale': 'en_IN',
      'og:image': imageUrl, 'og:image:secure_url': imageUrl, 'og:image:type': 'image/png',
      'og:image:alt': SITE.socialImage.alt, 'og:image:width': String(SITE.socialImage.width), 'og:image:height': String(SITE.socialImage.height)
    })) this.meta.updateTag({ property, content });
    for (const [property, content] of [
      ['article:published_time', guide?.published],
      ['article:modified_time', guide?.updated],
      ['article:author', guide ? SITE.name : undefined],
      ['article:section', guide ? 'Business Guides' : undefined]
    ] as const) {
      if (content) this.meta.updateTag({ property, content });
      else this.meta.removeTag(`property="${property}"`);
    }
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:image', content: imageUrl });
    this.meta.updateTag({ name: 'twitter:image:alt', content: SITE.socialImage.alt });
    this.meta.updateTag({ name: 'robots', content: noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1' });

    let canonical = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (noindex) canonical?.remove();
    else {
      if (!canonical) {
        canonical = this.document.createElement('link');
        canonical.rel = 'canonical';
        this.document.head.appendChild(canonical);
      }
      canonical.href = url;
    }
    this.updateStructuredData(title, description, path, url, noindex, service, guide);
  }

  private updateStructuredData(title: string, description: string, path: string, url: string, noindex: boolean, service?: ServicePage, guide?: Guide): void {
    let script = this.document.getElementById('site-structured-data');
    if (noindex) { script?.remove(); return; }
    const organization = SITE.url + '/#organization';
    const website = SITE.url + '/#website';
    const imageUrl = SITE.url + SITE.socialImage.path;
    const speakableSelectors = guide
      ? ['h1', '#short-answer-heading', '#takeaways-heading']
      : service || path === '/about'
        ? ['h1', '#glance-heading']
        : path === '/pricing'
          ? ['h1', '#launch-offer-heading', '#justification-heading', '#pricing-faq-heading']
          : path === '/' || path === '/services' || path === '/process' || path === '/guides' || path === '/contact'
            ? ['h1', '#faq-heading']
            : ['h1'];
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization', '@id': organization, name: SITE.name, alternateName: SITE.alternateNames,
        url: SITE.url + '/', description: SITE.description,
        logo: { '@type': 'ImageObject', url: SITE.url + '/logo.png', width: 512, height: 512 },
        image: imageUrl,
        email: SITE.email, telephone: SITE.phone,
        priceRange: '₹2,999–₹2,50,000+',
        foundingLocation: { '@type': 'Country', name: 'India' },
        areaServed: { '@type': 'Country', name: 'India' },
        publishingPrinciples: SITE.url + '/about',
        knowsAbout: SERVICE_PAGES.map(item => item.name),
        contactPoint: { '@type': 'ContactPoint', telephone: SITE.phone, email: SITE.email, contactType: 'customer enquiries', areaServed: 'IN', availableLanguage: ['English'] },
        ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {})
      },
      {
        '@type': 'WebSite', '@id': website, url: SITE.url + '/', name: SITE.name, alternateName: SITE.alternateNames,
        description: SITE.description, publisher: { '@id': organization }, copyrightHolder: { '@id': organization }, inLanguage: SITE.language
      },
      {
        '@type': ({ '/contact': 'ContactPage', '/about': 'AboutPage', '/case-studies': 'CollectionPage', '/guides': 'CollectionPage' } as Record<string, string>)[path] ?? 'WebPage',
        '@id': url + '#webpage', url, name: title, description, inLanguage: SITE.language,
        dateModified: guide?.updated ?? SITE_UPDATED,
        primaryImageOfPage: { '@type': 'ImageObject', url: imageUrl, width: SITE.socialImage.width, height: SITE.socialImage.height },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: speakableSelectors },
        isPartOf: { '@id': website }, about: { '@id': organization },
        ...(path === '/about' ? { mainEntity: { '@id': organization } } : {}),
        ...(path === '/' ? {} : { breadcrumb: { '@id': url + '#breadcrumb' } })
      }
    ];
    if (path !== '/') {
      const names: Record<string, string> = { '/pricing': 'Pricing', '/privacy': 'Privacy notice', '/terms': 'Terms and refunds', '/services': 'Services', '/about': 'About', '/guides': 'Guides', '/comparison': 'Customer Journey', '/calculator': 'Growth Planner', '/case-studies': 'Illustrative Use Cases', '/process': 'Our Process', '/contact': 'Contact' };
      const trail = [
        { name: 'Home', item: SITE.url + '/' },
        ...(service ? [{ name: 'Services', item: SITE.url + '/services' }] : []),
        ...(guide ? [{ name: 'Guides', item: SITE.url + '/guides' }] : []),
        { name: service?.label ?? guide?.title ?? names[path] ?? title, item: url }
      ];
      graph.push({ '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: trail.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, ...crumb })) });
    }
    if (service) graph.push({
      '@type': 'Service', '@id': url + '#service', name: service.label, serviceType: service.name, description, url,
      provider: { '@id': organization }, areaServed: { '@type': 'Country', name: 'India' }
    });
    if (path === '/' || path === '/services' || path === '/pricing') graph.push({
      '@type': 'OfferCatalog', '@id': url + '#services', name: 'YourGrowth services',
      itemListElement: SERVICE_PAGES.map(item => {
        const entry = STARTING_PRICES.find(p => p.slug === item.slug);
        const numericPrice = entry ? entry.fee.replace(/[^\d]/g, '') : '';
        return {
          '@type': 'Offer',
          ...(numericPrice ? { price: numericPrice, priceCurrency: 'INR', priceValidUntil: '2027-03-31' } : {}),
          ...(entry ? { description: entry.scope } : {}),
          itemOffered: { '@type': 'Service', name: item.name, provider: { '@id': organization }, url: SITE.url + '/services/' + item.slug }
        };
      })
    });
    if (path === '/process') graph.push({
      '@type': 'HowTo', '@id': url + '#process', name: 'How YourGrowth plans, builds, tests, and launches projects',
      description, inLanguage: SITE.language,
      step: PROCESS_STEPS.map((step, index) => ({
        '@type': 'HowToStep', position: index + 1, name: step.title, text: step.shortDesc, url: `${url}#blueprint`
      }))
    });
    if (path === '/calculator') graph.push({
      '@type': 'WebApplication', '@id': url + '#planner', name: 'YourGrowth Growth Planner',
      description, url, applicationCategory: 'BusinessApplication', operatingSystem: 'Any',
      isAccessibleForFree: true, provider: { '@id': organization },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }
    });
    if (path === '/case-studies') graph.push({
      '@type': 'ItemList', '@id': url + '#use-cases', name: 'Illustrative business solutions and use cases',
      itemListElement: USE_CASES.map((item, index) => ({
        '@type': 'ListItem', position: index + 1, name: `${item.category}: ${item.title}`, description: `${item.challenge} ${item.approach}`
      }))
    });
    if (guide) graph.push({
      '@type': 'Article', '@id': url + '#article', headline: guide.title, description, url,
      datePublished: guide.published, dateModified: guide.updated, inLanguage: SITE.language,
      author: { '@id': organization }, publisher: { '@id': organization }, mainEntityOfPage: { '@id': url + '#webpage' },
      image: imageUrl, citation: guide.sources.map(source => source.url)
    });
    if (path === '/guides') graph.push({
      '@type': 'ItemList', '@id': url + '#guides', name: 'YourGrowth guides',
      itemListElement: GUIDES.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.title, url: SITE.url + '/guides/' + item.slug }))
    });
    // These answers are rendered visibly on their matching pages so schema and page content never drift.
    const faqs = service?.faqs
      ?? guide?.faqs
      ?? (path === '/' || path === '/contact'
        ? FAQS
        : path === '/services'
          ? PAGE_FAQS.services
          : path === '/about'
            ? PAGE_FAQS.about
            : path === '/process'
              ? PAGE_FAQS.process
              : path === '/guides'
                ? PAGE_FAQS.guides
                : path === '/pricing'
                  ? PAGE_FAQS.pricing
                  : null);
    if (faqs) graph.push({
      '@type': 'FAQPage', '@id': url + '#faq', isPartOf: { '@id': url + '#webpage' },
      mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } }))
    });
    if (!script) {
      script = this.document.createElement('script');
      script.id = 'site-structured-data';
      script.setAttribute('type', 'application/ld+json');
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  }
}
