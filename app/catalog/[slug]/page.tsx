import { publicEvidence } from '@/lib/catalog/references';
import { phoneGalleries } from '@/data/phone-gallery';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { publicProducts } from '@/lib/catalog/sanity';
import { DetailedProduct } from '@/components/DetailedProduct';
import { RelatedPhones } from '@/components/RelatedPhones';
import { publicPhoneGuides } from '@/lib/catalog/guides';
import { PhoneGuide, phoneMetadata } from '@/app/phones/PhoneGuide';
import '../../product-detail.css';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = (await publicProducts()).find(item => item.slug === slug);
  if (!product) return { title: 'Product नहीं मिला', robots: { index: false, follow: false } };
  return phoneMetadata(product, '/catalog/' + product.slug);
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const published = await publicProducts();
  const product = published.find(item => item.slug === slug);
  if (!product) notFound();
  const ids = new Set(published.map(p => p.id));
  const related = [...published.map(p => ({product:p,href:'/catalog/'+p.slug})), ...publicPhoneGuides().filter(p => !ids.has(p.id)).map(p => ({product:p,href:'/phones/'+p.slug}))];
  return <PhoneGuide product={product} path={'/catalog/' + product.slug}>
    <DetailedProduct product={product} evidence={publicEvidence(product.id)} photos={phoneGalleries[product.id]} />
    <RelatedPhones current={product} options={related} />
  </PhoneGuide>;
}
