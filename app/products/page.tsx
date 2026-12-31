import { MotionHeading } from "@/components/MotionHeading";
import { withSocialMetadata } from "@/lib/page-metadata";
import { categoryGuides } from "@/data/category-guides";
import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Showroom } from "@/components/Showroom";
import { categoryHref } from "@/data/category-links";
import { items, navCategories } from "@/data/content";
import { ProductExplorer } from "@/components/ProductExplorer";
import { IconArrow } from "@/components/Icons";
import { publicProducts } from '@/lib/catalog/sanity';
import { publicPhoneGuides } from '@/lib/catalog/guides';
import { phoneSearchRows } from '@/lib/catalog/public-search';
import { catalogueGuidePath, phoneModels } from '@/data/catalog';
import { shoppingCatalogue } from '@/lib/commerce/catalogue';
import '../product-detail.css';
import './catalogue.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = withSocialMetadata({
  title: "Faridabad में Phones, Laptops और Home Appliances",
  description: "जवाहर कॉलोनी, फ़रीदाबाद में Phones, नए और पुराने Laptops, TV, AC और Home Appliances के brands देखिए। अपनी पसंद के model का stock Mobile World से पूछिए।",
  alternates: { canonical: "/products" },
});

export default async function Products({ searchParams }: { searchParams: Promise<{ model?: string | string[]; q?: string | string[]; brand?: string | string[]; shortlist?: string | string[] }> }) {
  const [published, catalogue] = await Promise.all([publicProducts(),shoppingCatalogue()]);
  const guides = publicPhoneGuides();
  const productPages = { ...Object.fromEntries(guides.map(p => [p.id, '/phones/' + p.slug])), ...Object.fromEntries(published.map(product => [product.id, '/catalog/' + product.slug])) };
  const { model, q, brand, shortlist } = await searchParams;
  const filtered = !!(model || q || brand || shortlist);
  if (typeof model === 'string') {
    if (Object.hasOwn(productPages, model)) redirect(productPages[model]);
    if (phoneModels.some(phone => phone.id === model)) redirect(catalogueGuidePath(model));
  }
  const departments = navCategories.flatMap(({ slug, label, image }) => {
    if (!image) return [];
    const guide = categoryGuides[slug as keyof typeof categoryGuides];
    return [{
      slug, label, image, href: categoryHref(slug),
      heading: guide?.heading ?? "आपके Phone के साथ क्या चाहिए?",
      tip: guide?.points[0] ?? "Charger या Cable लेते समय अपने Phone का Model और Port का Type बताइए।",
    }];
  });
  return <div className="wrap mw-catalog catalogue-shop">
    <header className="sr-title">
      <MotionHeading as="h1">अपना Product चुनिए</MotionHeading>
      {filtered ? <Link href="/products">सभी Categories <IconArrow /></Link> : <a href="#catalogue-search">सीधे Model खोजिए <IconArrow size={18}/></a>}
    </header>
    {!filtered && <Showroom departments={departments} />}
    <div id="catalogue-search">
    <Suspense fallback={<p className="mw-loading">आपके लिए product guide खुल रही है…</p>}><ProductExplorer searchRows={phoneSearchRows([...guides,...published])} categories={navCategories} items={items} productPages={productPages} listings={catalogue.filter(item => item.kind === 'model')} /></Suspense>
    </div>
    <section className="mw-section" aria-label="हर Category की Guide"><MotionHeading as="h2">अपनी Category की Buying Guide पढ़िए</MotionHeading><div className="mw-service-grid">{Object.entries(categoryGuides).map(([slug, guide]) => <Link className="mw-service-card" href={`/products/${slug}`} key={slug}><h3>{guide.heading}</h3><p>{guide.description}</p><b>पूरी Guide पढ़िए →</b></Link>)}</div></section>
  </div>;
}
