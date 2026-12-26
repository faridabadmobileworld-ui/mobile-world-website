import Link from "next/link";
import { RelatedPhones } from '@/components/RelatedPhones';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { publicPhoneGuides } from '@/lib/catalog/guides';
import { DetailedProduct } from '@/components/DetailedProduct';
import { PhoneGuide, phoneMetadata } from '@/app/phones/PhoneGuide';
import { publishedPosts } from '@/data/editorial';
import { redmiStock, redmiStockDate } from '@/data/redmi-stock';
import '../../product-detail.css';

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
  const aura = slug === 'redmi-note-17-5g' && publishedPosts().find(p => p.slug === 'redmi-note-17-5g-aura-edition-india');
  const featured = redmiStock.models.find(model => model.slug === slug);
  return <PhoneGuide product={product} path={productPath}>
    <DetailedProduct product={product} productPath={productPath}
      stock={featured ? { checkedOn: redmiStock.checkedOn, dateLabel: redmiStockDate, specsUrl: featured.source } : undefined} />
    {slug === 'vivo-v80-fe' && <p className="mp-spec-source">
      <Link className="mw-text-link" href="/posts/vivo-v80-fe-camera-guide">vivo V80 FE में किस फ़ोटो के लिए कौन सा कैमरा चुनें? फ़्रेम बदलकर देखिए →</Link>
    </p>}
    {aura && <p className="mp-spec-source">
      <Link className="mw-text-link" href={'/posts/' + aura.slug}>REDMI Note 17 5G और Aura Edition के कैमरों में क्या फ़र्क़ है? →</Link>
    </p>}
    <RelatedPhones current={product} options={products.map(p => ({product:p,href:'/phones/' + p.slug}))}/>
  </PhoneGuide>;
}
