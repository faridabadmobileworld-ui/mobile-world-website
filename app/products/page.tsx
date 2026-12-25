import { MotionHeading } from "@/components/MotionHeading";
import { withSocialMetadata } from "@/lib/page-metadata";
import { categoryGuides } from "@/data/category-guides";
import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { items, navCategories } from "@/data/content";
import { ProductExplorer } from "@/components/ProductExplorer";
import { IconArrow } from "@/components/Icons";
import { publicProducts } from '@/lib/catalog/sanity';
import { phoneGuideLinks } from '@/lib/catalog/guides';
import { catalogueGuidePath, phoneModels } from '@/data/catalog';
import { shoppingCatalogue } from '@/lib/commerce/catalogue';
import '../product-detail.css';
import './catalogue.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = withSocialMetadata({
  title: "Phones, laptops & home appliances in Faridabad",
  description: "जवाहर कॉलोनी, फ़रीदाबाद में फोन, नए और पुराने लैपटॉप, TV, AC और घरेलू उपकरणों के ब्रांड चुनें। मॉडल की उपलब्धता Mobile World से पूछें।",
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
  return <div className="wrap mw-catalog catalogue-shop">
    <header className="catalogue-lead">
      <div>
        <p className="shopping-overline">Mobile World · Jawahar Colony, Faridabad</p>
        <MotionHeading as="h1">Product catalogue</MotionHeading>
        <p>Phone से लेकर home appliances तक, अपनी पसंद का model ढूँढ़िए। खरीदने से पहले दाम और उपलब्धता दुकान से पूछिए।</p>
        <div className="catalogue-quick">
          <Link href="/products/laptops-tablets">नए और पुराने लैपटॉप <IconArrow /></Link>
          <Link href="/products/kitchen-appliances">घर और किचन <IconArrow /></Link>
          <Link href="/#phone-finder">Phone Finder <IconArrow /></Link>
          <Link href="/products/smartphones">Smartphone guide <IconArrow /></Link>
        </div>
      </div>
      <Image width={1774} height={887} src="/images/mw-all-products-2026.webp" alt="Phones, laptop, TV और home appliances" sizes="(max-width:620px) 46vw, 54vw" loading="eager" />
    </header>
    <Suspense fallback={<p className="mw-loading">आपके लिए product guide खुल रही है…</p>}><ProductExplorer categories={navCategories} items={items} productPages={productPages} listings={catalogue.filter(item => item.kind === 'model')} /></Suspense>
    <section className="mw-section" aria-label="Category guides"><MotionHeading as="h2">खरीदारी से पहले category समझिए।</MotionHeading><div className="mw-service-grid">{Object.entries(categoryGuides).map(([slug, guide]) => <Link className="mw-service-card" href={`/products/${slug}`} key={slug}><h3>{guide.heading}</h3><p>{guide.description}</p><b>Category guide खोलिए →</b></Link>)}</div></section>
  </div>;
}
