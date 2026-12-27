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
  title: "Faridabad में Phones, Laptops और Home Appliances",
  description: "जवाहर कॉलोनी, फ़रीदाबाद में Phones, नए और पुराने Laptops, TV, AC और Home Appliances के brands देखिए। अपनी पसंद के model का stock Mobile World से पूछिए।",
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
        <p className="shopping-overline">Mobile World · जवाहर कॉलोनी, फ़रीदाबाद</p>
        <MotionHeading as="h1">अपना Product चुनिए</MotionHeading>
        <p>Phone हो या घर के लिए कोई Appliance, पहले अपनी पसंद का model देखिए। दुकान आने से पहले हमसे पूछ लीजिए कि वही model मौजूद है या नहीं।</p>
        <div className="catalogue-quick">
          <Link href="/products/laptops-tablets">नए और पुराने Laptops <IconArrow /></Link>
          <Link href="/products/kitchen-appliances">घर और Kitchen का सामान <IconArrow /></Link>
          <Link href="/products/inverters-batteries#power-backup">Inverter की Battery <IconArrow /></Link>
          <Link href="/products/smartphones">Smartphone कैसे चुनें? <IconArrow /></Link>
        </div>
      </div>
      <Image width={1774} height={887} src="/images/mw-all-products-2026.webp" alt="एक साथ रखे Phones, Laptop, TV और Home Appliances" sizes="(max-width:620px) 46vw, 54vw" loading="eager" />
    </header>
    <Suspense fallback={<p className="mw-loading">आपके लिए product guide खुल रही है…</p>}><ProductExplorer categories={navCategories} items={items} productPages={productPages} listings={catalogue.filter(item => item.kind === 'model')} /></Suspense>
    <section className="mw-section" aria-label="हर Category की Guide"><MotionHeading as="h2">अपनी Category की Buying Guide पढ़िए</MotionHeading><div className="mw-service-grid">{Object.entries(categoryGuides).map(([slug, guide]) => <Link className="mw-service-card" href={`/products/${slug}`} key={slug}><h3>{guide.heading}</h3><p>{guide.description}</p><b>पूरी Guide पढ़िए →</b></Link>)}</div></section>
  </div>;
}
