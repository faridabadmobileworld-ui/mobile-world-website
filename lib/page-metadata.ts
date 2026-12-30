import type { Metadata } from 'next';
import { shop } from '@/data/shop';

// Static pages use the same public artwork as their contents. Article, gallery,
// model and category routes can supply their own cover instead.
const covers: Record<string, string> = {
  '/': '/og-image.jpg',
  '/reviews': '/share/reviews-v2.jpg',
  '/about': '/journey/era-1973.jpg',
  '/team': '/images/mobile-world-team-people-behind-our-promise-v2-5f1d17e7.webp',
  '/visit': '/shop-exterior.webp',
  '/contact': '/images/mobile-world-storefront-on-gurudwara-road-ja-a182b026.webp',
  '/products': '/images/mw-all-products-2026.webp',
  '/finance': '/images/mw-finance-2026.webp',
  '/returns': '/images/return-aur-exchange-9c382686.webp',
  '/repairing': '/images/repairing-mez-par-khula-phone-aur-auzaar.webp',
  '/after-sales-support': '/images/mobile-world-team-handing-over-a-purchase-to-b3645f82.webp',
  '/phones': '/images/mid-range-5g-phones-five-colours-v2-7c07be19.webp',
  '/compare': '/images/flagship-phones-apple-samsung-xiaomi-vivo-c3df528a.webp',
  '/gallery': '/showcase/assets/customers.webp',
  '/offers': '/share/offers.jpg',
  '/privacy': '/share/privacy.jpg',
  '/terms': '/share/terms.jpg',
  '/posts': '/share/posts.jpg',
};

export function withSocialMetadata(metadata: Metadata, image?: string, sharePath?: string): Metadata {
  const title = typeof metadata.title === 'string' ? metadata.title : shop.name;
  const description = metadata.description ?? '';
  const canonical = metadata.alternates?.canonical;
  const page = new URL(typeof canonical === 'string' || canonical instanceof URL ? canonical : canonical?.url ?? '/', shop.siteUrl);
  const url = sharePath ?? page;
  const src = image || covers[page.pathname] || '/brand-profile-original.png';
  const sized = src.startsWith('/share/') || src === '/og-image.jpg';
  const images = [{ url: src, alt: title, ...(sized ? { width: 1200, height: 630, type: 'image/jpeg' } : {}) }];
  return {
    ...metadata,
    openGraph: { type: 'website', siteName: shop.name, locale: 'hi_IN', title, description, url, images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
