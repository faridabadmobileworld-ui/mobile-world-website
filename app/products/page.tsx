import { MotionHeading } from "@/components/MotionHeading";
import { withSocialMetadata } from "@/lib/page-metadata";
import { categoryGuides } from "@/data/category-guides";
import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { items, navCategories } from "@/data/content";
import { ProductExplorer } from "@/components/ProductExplorer";
import { IconArrow } from "@/components/Icons";
import { publicProducts } from '@/lib/catalog/sanity';
import { phoneGuideLinks } from '@/lib/catalog/guides';
import { catalogueGuidePath, phoneModels } from '@/data/catalog';
import { shoppingCatalogue } from '@/lib/commerce/catalogue';
import '../product-detail.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = withSocialMetadata({
  title: "Product catalogue और phone comparison",
  description: "Mobile World पर phone models की specifications compare कीजिए। Laptop, TV, AC और Home Appliances देखिए और WhatsApp पर दुकान से जानकारी लीजिए।",
  alternates: { canonical: "/products" },
});

export default async function Products({ searchParams }: { searchParams: Promise<{ model?: string | string[] }> }) {
  const [published, catalogue] = await Promise.all([publicProducts(),shoppingCatalogue()]);
  const productPages = { ...phoneGuideLinks(), ...Object.fromEntries(published.map(product => [product.id, '/catalog/' + product.slug])) };
  const { model } = await searchParams;
  if (typeof model === 'string') {
    if (Object.hasOwn(productPages, model)) redirect(productPages[model]);
    if (phoneModels.some(phone => phone.id === model)) redirect(catalogueGuidePath(model));
  }
  return <div className="wrap mw-catalog">
    <header className="mw-page-heading"><p className="shopping-overline">MOBILE WORLD · आपकी पसंद का सामान</p><MotionHeading as="h1">आपकी ज़रूरत।<br /><span>आपकी अगली पसंद।</span></MotionHeading><p>यहाँ models की specifications देखिए और उनकी तुलना कीजिए। दाम और उपलब्धता दुकान से पूछिए। खरीदारी के लिए Jawahar Colony, Faridabad में हमारी दुकान पर आइए।</p><Link className="mw-text-link" href="/#phone-finder">चुनने में मदद चाहिए? Phone Finder खोलिए <IconArrow /></Link></header>
    <Suspense fallback={<p className="mw-loading">आपके लिए product guide खुल रही है…</p>}><ProductExplorer categories={navCategories} items={items} productPages={productPages} listings={catalogue.filter(item => item.kind === 'model')} /></Suspense>
    <section className="mw-section" aria-label="Category guides"><MotionHeading as="h2">खरीदारी से पहले category समझिए।</MotionHeading><div className="mw-service-grid">{Object.entries(categoryGuides).map(([slug, guide]) => <Link className="mw-service-card" href={`/products/${slug}`} key={slug}><h3>{guide.heading}</h3><p>{guide.description}</p><b>Category guide खोलिए →</b></Link>)}</div></section>
  </div>;
}
