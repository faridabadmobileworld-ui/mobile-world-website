import { RelatedPhones } from '@/components/RelatedPhones';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { publicPhoneGuides } from '@/lib/catalog/guides';
import { DetailedProduct } from '@/components/DetailedProduct';
import { PhoneGuide, phoneMetadata } from '@/app/phones/PhoneGuide';
import { redmiStock, redmiStockDate } from '@/data/redmi-stock';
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
  return phoneMetadata(product, '/phones/' + product.slug);
}

export default async function PhonePage({ params }: Props) {
  const { slug } = await params;
  const products = publicPhoneGuides();
  const product = products.find(item => item.slug === slug);
  if (!product) notFound();
  const productPath = '/phones/' + product.slug;
  const featured = redmiStock.models.find(model => model.slug === slug);
  const referencePrices: ReferencePrice[] = (priceReferences[product.slug as keyof typeof priceReferences] ?? []).map(({ amount, ram, storage, colour, checkedAt }) => ({ amount, ram, storage, colour, checkedAt }));
  return <PhoneGuide product={product} path={productPath}>
    <DetailedProduct product={product} productPath={productPath} referencePrices={referencePrices}
      stock={featured ? { checkedOn: redmiStock.checkedOn, dateLabel: redmiStockDate, specsUrl: featured.source } : undefined} />
    <RelatedPhones current={product} options={products.map(p => ({product:p,href:'/phones/' + p.slug}))}/>
  </PhoneGuide>;
}
