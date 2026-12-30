import type { Metadata } from 'next';
import Link from 'next/link';
import { IconArrow } from '@/components/Icons';
import type { ReactNode } from 'react';
import { breadcrumbSchema, jsonLdScript } from '@/data/schema';
import { shop } from '@/data/shop';
import { productDisplayName, type PublicProduct } from '@/lib/catalog/shared';
import { withSocialMetadata } from '@/lib/page-metadata';

const parents = [
  { name: 'Products', href: '/products' },
  { name: 'Smartphones', href: '/products/smartphones' },
];

function guideDescription(product: PublicProduct) {
  const name = productDisplayName(product);
  const { spec_022: processor, spec_016: display } = product.values;
  const detail = processor && processor.length <= 35 ? processor + ' processor'
    : display && display.length <= 35 ? display + ' display' : '';
  const specs = detail ? 'का ' + detail + ' और बाकी specifications' : 'की India specifications';
  return `${name} ${specs} देखिए। ${shop.address.locality}, ${shop.address.city} में अपने variant का दाम और उपलब्धता पूछिए।`;
}

export function phoneMetadata(product: PublicProduct, path: string): Metadata {
  const metadata = withSocialMetadata({
    title: `${productDisplayName(product)} · India specs, ${shop.address.city}`,
    description: guideDescription(product),
    alternates: { canonical: path },
  });
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, images: [{ url: product.image, alt: product.imageAlt }] },
    twitter: { ...metadata.twitter, images: [product.image] },
  };
}

export function PhoneGuide({ product, path, children }: {
  product: PublicProduct; path: string; children: ReactNode;
}) {
  const name = productDisplayName(product);
  const url = shop.siteUrl + path;
  const image = new URL(product.image, shop.siteUrl).href;
  // This page is a model guide. All shopping enquiries go directly to the shop.
  const page = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': url + '#webpage',
    url, name, inLanguage: 'hi-IN',
    image,
    primaryImageOfPage: { '@type': 'ImageObject', url: image, caption: product.imageAlt },
    ...(Number.isFinite(Date.parse(product.updatedAt)) && { dateModified: new Date(product.updatedAt).toISOString() }),
    description: guideDescription(product),
    breadcrumb: breadcrumbSchema(path, name, parents),
  };
  return <div className="wrap mp-page phone-guide">
    <nav aria-label="Breadcrumb" className="mp-breadcrumb">
      <Link href="/">Home</Link>
      {parents.map(({ name, href }) => <span key={href}>/ <Link href={href}>{name}</Link></span>)}
      <span>/</span><span aria-current="page">{name}</span>
    </nav>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(page) }} />
    {children}
    <nav className="btns guide-actions" aria-label="खरीदने से पहले">
      <Link className="shopping-primary" href="/visit">{shop.address.locality} की दुकान का रास्ता <IconArrow /></Link>
      <Link className="shopping-secondary" href="/finance">EMI की शर्तें</Link>
      <Link className="shopping-secondary" href="/posts/phone-exchange-guide">पुराने phone का exchange</Link>
    </nav>
    <Link className="mw-text-link" href="/phones">Phone Explorer में दूसरे Models देखिए <IconArrow /></Link><br />
    <Link className="mw-text-link" href="/products">सभी products देखिए</Link>
  </div>;
}
