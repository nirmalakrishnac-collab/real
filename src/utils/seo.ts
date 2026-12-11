export type RoutePath = '/' | '/projects' | '/about' | '/blog' | '/contact';

interface PageSeoConfig {
  title: string;
  description: string;
  keywords: string;
  jsonLd: Record<string, unknown>;
}

const SITE_NAME = 'SGD Prime Properties';

export function getPageSeoConfig(path: RoutePath, extraTitle?: string, extraDesc?: string): PageSeoConfig {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const url = `${origin}${path}`;

  switch (path) {
    case '/projects':
      return {
        title: extraTitle || 'HMDA, DTCP & FCDA Open Plots in Hyderabad | SGD Prime Properties',
        description:
          extraDesc ||
          'Compare SGD Elite Adibatla (₹29,000), SGD Elevate ORR Exit 12 (₹21,000), Elite Future County (₹16,000), and SGD Eon City (₹11,000) per Sq.Yd.',
        keywords:
          'HMDA Approved Plots in Adibatla, Plots in Bharat Future City Yacharam, Luxury Gated Community Plots near ORR Exit 12, DTCP & RERA Approved Plots in Hyderabad',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'OfferCatalog',
          name: 'SGD Prime Properties Hyderabad Open Plots',
          url,
          itemListElement: [
            {
              '@type': 'Offer',
              name: 'SGD Elite — HMDA Approved Plots in Adibatla',
              price: '29000',
              priceCurrency: 'INR',
              description: 'HMDA LP No: 0800/HMDA/SWDL/2025, TG RERA P02400010237 at Adibatla ORR Exit 12.',
            },
            {
              '@type': 'Offer',
              name: 'SGD Elevate — Ramdaspally ORR Exit 12',
              price: '21000',
              priceCurrency: 'INR',
              description: 'HMDA & TG RERA Approved Luxury Gated Plots near Bongulooru Junction.',
            },
            {
              '@type': 'Offer',
              name: 'Elite Future County — Bharat Future City Yacharam',
              price: '16000',
              priceCurrency: 'INR',
              description: 'DTCP L.P. No. 230/2021/H & TG RERA P02400006514 Approved Plots.',
            },
            {
              '@type': 'Offer',
              name: 'SGD Eon City — Bharat Future City Yacharam',
              price: '11000',
              priceCurrency: 'INR',
              description: 'FCDA No: 008820/FCDA/00061/SWDL/YCH/2025 & TG RERA Approved Plots.',
            },
          ],
        },
      };
    case '/about':
      return {
        title: 'Why Hyderabad & SGD Developers | Approved Open Plots Heritage',
        description:
          'Learn how SGD Prime Properties delivers clear-title HMDA, DTCP, FCDA & TG RERA gated villa plots across Adibatla ORR Exit 12 and Bharat Future City.',
        keywords:
          'SGD Prime Properties, SGD Developers Hyderabad, Open Plots in Hyderabad, DTCP & RERA Approved Plots in Hyderabad',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: `About ${SITE_NAME}`,
          url,
          description:
            'About SGD Prime Properties and South-East Hyderabad infrastructure corridors including ORR Exit 12, Adibatla Aerospace SEZ, and Bharat Future City.',
        },
      };
    case '/blog':
      return {
        title: extraTitle || 'Hyderabad Real Estate Blog & Investment Guides | SGD Prime Properties',
        description:
          extraDesc ||
          'Read expert guides on open plots in Hyderabad, HMDA approved plots in Adibatla, Bharat Future City Yacharam growth, and RERA verification.',
        keywords:
          'Open Plots in Hyderabad, HMDA Approved Plots in Adibatla, Plots in Bharat Future City Yacharam, DTCP & RERA Approved Plots in Hyderabad',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'SGD Prime Properties Hyderabad Real Estate Journal',
          url,
          description:
            'Research insights on HMDA, DTCP, FCDA & TG RERA approved open plots in Hyderabad.',
        },
      };
    case '/contact':
      return {
        title: 'Book Free Site Visit & Price Sheet | SGD Prime Properties Hyderabad',
        description:
          'Schedule a chauffeur-assisted site visit to Adibatla ORR Exit 12 or Bharat Future City Yacharam. Request official SGD layout maps and bank loan assistance.',
        keywords:
          'Book Site Visit Hyderabad Plots, Contact SGD Prime Properties, Open Plots in Hyderabad Price Sheet',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: `Contact ${SITE_NAME}`,
          url,
          description: 'Request official HMDA/DTCP/FCDA brochures and schedule site visits in Hyderabad.',
        },
      };
    case '/':
    default:
      return {
        title: 'SGD Prime Properties | Luxury Open Plots in Hyderabad (HMDA & RERA)',
        description:
          'Invest in HMDA approved plots in Adibatla, luxury gated community plots near ORR Exit 12, and Bharat Future City Yacharam starting ₹11,000/Sq.Yd.',
        keywords:
          'Open Plots in Hyderabad, HMDA Approved Plots in Adibatla, Plots in Bharat Future City Yacharam, Luxury Gated Community Plots near ORR Exit 12, DTCP & RERA Approved Plots in Hyderabad',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'RealEstateAgent',
          name: SITE_NAME,
          url,
          priceRange: '₹11,000 - ₹29,000 per Sq.Yd',
          areaServed: 'Hyderabad, Telangana, India',
          email: 'nirmalakrishnac@gmail.com',
        },
      };
  }
}

export function applyPageSeo(path: RoutePath, extraTitle?: string, extraDesc?: string, customJsonLd?: Record<string, unknown>) {
  if (typeof document === 'undefined') return;
  const config = getPageSeoConfig(path, extraTitle, extraDesc);
  document.title = config.title;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', config.description);
  setMeta('meta[name="keywords"]', 'name', 'keywords', config.keywords);
  setMeta('meta[property="og:title"]', 'property', 'og:title', config.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', config.description);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', config.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', config.description);

  const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

  const scriptId = 'sgd-dynamic-jsonld';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(customJsonLd || config.jsonLd);
}
