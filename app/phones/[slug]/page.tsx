import { RelatedPhones } from '@/components/RelatedPhones';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { publicPhoneGuides } from '@/lib/catalog/guides';
import { productDisplayName } from '@/lib/catalog/core';
import { DetailedProduct } from '@/components/DetailedProduct';
import { withSocialMetadata } from '@/lib/page-metadata';
import { redmiStock, redmiStockDate } from '@/data/redmi-stock';
import { breadcrumbSchema, jsonLdScript } from '@/data/schema';
import { shop } from '@/data/shop';
import '../../product-detail.css';
import priceReferences from '@/data/phone-reference-prices.json';
import type { ReferencePrice } from '@/lib/catalog/preferences';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return publicPhoneGuides().map(product => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = publicPhoneGuides().find(item => item.slug === slug);
  if (!product) return { title: 'Phone नहीं मिला', robots: { index: false, follow: false } };
  const name = productDisplayName(product);
  const featured = redmiStock.models.find(model => model.slug === slug);
  const metadata = withSocialMetadata({
    title: featured ? name + ' Faridabad में · Stock और specifications' : name + ' · Specifications और variants',
    description: featured
      ? name + ' · ' + featured.highlight + '। Jawahar Colony, NIT Faridabad की दुकान पर उपलब्धता, colour, RAM और आज का दाम पूछिए। पूरी India specifications देखिए।'
      : name + ' की India specifications, display, camera, battery, RAM और storage options देखिए। Mobile World, Faridabad।',
    alternates: { canonical: '/phones/' + product.slug },
  });
  return { ...metadata, openGraph: { ...metadata.openGraph, images: [{ url: product.image, alt: product.imageAlt }] }, twitter: { ...metadata.twitter, images: [product.image] } };
}

export default async function PhonePage({ params }: Props) {
  const { slug } = await params;
  const products = publicPhoneGuides();
  const product = products.find(item => item.slug === slug);
  if (!product) notFound();
  const name = productDisplayName(product);
  const productPath = '/phones/' + product.slug;
  const featured = redmiStock.models.find(model => model.slug === slug);
  const url = shop.siteUrl + productPath;
  const schema = { '@context': 'https://schema.org', '@type': 'Product', name,
    description: product.description || undefined, image: new URL(product.image, shop.siteUrl).href,
    brand: { '@type': 'Brand', name: product.brand }, url,
    ...(featured && { '@id': url + '#product', model: name,
      ...(slug === 'redmi-note-14-pro-plus-5g' && { alternateName: 'Redmi Note 14 Pro Plus 5G' }),
    }),
  };
  const breadcrumbs = breadcrumbSchema(productPath, name, [{ name: 'Products', href: '/products' }]);
  const referencePrices: ReferencePrice[] = (priceReferences[product.slug as keyof typeof priceReferences] ?? []).map(({ amount, ram, storage, colour, checkedAt }) => ({ amount, ram, storage, colour, checkedAt }));
  return <div className="wrap mp-page">
    <nav aria-label="Breadcrumb" className="mp-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/products">Products</Link><span>/</span><span>{name}</span></nav>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(featured ? [schema, breadcrumbs] : schema) }} />
    <DetailedProduct product={product} productPath={productPath} referencePrices={referencePrices}
      stock={featured ? { checkedOn: redmiStock.checkedOn, dateLabel: redmiStockDate, specsUrl: featured.source } : undefined} />
    <RelatedPhones current={product} options={products.map(p => ({product:p,href:'/phones/' + p.slug}))}/>
    <Link className="mw-text-link" href="/products">← सभी products देखिए</Link>
  </div>;
}
