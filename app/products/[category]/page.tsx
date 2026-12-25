import { MotionHeading } from "@/components/MotionHeading";
import Link from 'next/link';
import Image from 'next/image';
import { IconArrow } from '@/components/Icons';
import { notFound } from 'next/navigation';
import { categoryGuides, type GuideCategory } from '@/data/category-guides';
import { shop } from '@/data/shop';
import { items, ask } from '@/data/content';
import { phoneBrands } from '@/data/catalog';
import { ProductCard } from '@/components/ProductCard';
import { withSocialMetadata } from '@/lib/page-metadata';
import { breadcrumbSchema, jsonLdScript } from '@/data/schema';
import { publicPhoneGuides } from '@/lib/catalog/guides';
import { productDisplayName } from '@/lib/catalog/core';
import './phone-guides.css';

// Allow regeneration after the owner refreshes the products layout.
export const dynamic = 'force-static';
function publishedCategory(category: string) {
  if (!Object.hasOwn(categoryGuides, category)) notFound();
  return categoryGuides[category as GuideCategory];
}
export function generateStaticParams() { return Object.keys(categoryGuides).map(category => ({ category })); }
export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const guide = publishedCategory(category);
  return withSocialMetadata({ title: guide.title, description: guide.description, alternates: { canonical: `/products/${category}` } });
}
function PhoneDirectory() {
  const guides = publicPhoneGuides();
  return <>
    <MotionHeading as="h2">अपने model की India specifications देखिए।</MotionHeading>
    <p>Colour और RAM के हिसाब से stock बदल सकता है। दुकान आने से पहले अपनी पसंद का variant पूछ लीजिए।</p>
    <div className="phone-directory">
      {phoneBrands.map(brand => {
        const models = guides.filter(guide => brand.models.some(model => model.id === guide.id));
        return <article className="mw-service-card" key={brand.slug}>
          <h3>{brand.name}
            {models[0] && <Image src={models[0].image} alt="" width={64} height={64} sizes="64px" />}
          </h3>
          {models.length ? <ul>
            {models.map(model => <li key={model.id}>
              <Link href={'/phones/' + model.slug} prefetch={false}>{productDisplayName(model)} <IconArrow /></Link>
            </li>)}
          </ul> : <p>{brand.models.slice(0, 3).map(model => model.name).join(' · ')}</p>}
          <Link className="mw-text-link" href={`/products?brand=${brand.slug}#smartphones`}>{brand.name} का catalogue <IconArrow /></Link>
        </article>;
      })}
    </div>
  </>;
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const guide = publishedCategory(category);
  const schema = breadcrumbSchema(`/products/${category}`, guide.title, [{ name: 'Products', href: '/products' }]);
  return <div className={category === 'smartphones' ? 'wrap mw-catalog phone-category' : 'wrap mw-catalog'}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }}/>
    <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/products">Products</Link> / <span aria-current="page">{guide.title}</span></nav>
    <header className="mw-page-heading">
      {category === 'smartphones' && <Image className="directory-hero" src="/images/flagship-phones-apple-samsung-xiaomi-vivo-c3df528a.webp"
        alt="Smartphones की range" width={900} height={900} sizes="(max-width:760px) 88vw, 44vw" loading="eager" />}
      <p className="shopping-overline">{shop.name} · {shop.address.locality}, {shop.address.city}</p>
      <MotionHeading as="h1">{guide.heading}</MotionHeading>
      <p>{guide.intro}</p>
      <div className="btns">
        <Link className="shopping-primary" href={category === 'smartphones' ? '#category-products' : `/products#${category}`}>
          {category === 'smartphones' ? 'Brand और model चुनिए' : 'इस category के products देखिए'} <IconArrow />
        </Link>
        <a className="shopping-secondary" href={ask(guide.title)} target="_blank" rel="noopener noreferrer">WhatsApp पर पूछिए</a>
      </div>
    </header>
    <section className="mw-section" id="category-products">
      {category === 'smartphones' ? <PhoneDirectory /> : <>
        <MotionHeading as="h2">Website पर अपनी पसंद देखिए।</MotionHeading>
        <div className="shopping-category-grid">
          {items.filter(p => p.category === category).map(p => <ProductCard key={p.title} item={p}/>)}
        </div>
      </>}
    </section>
    <section className="mw-section prose" id="buying-checklist">
      <MotionHeading as="h2">खरीदने से पहले ये बातें देखिए।</MotionHeading>
      <ul>{guide.points.map(p => <li key={p}>{p}</li>)}</ul>
      <Link className="mw-text-link" href={guide.article.href}>{guide.article.label} <IconArrow /></Link>
    </section>
    <section className="mw-section prose" id="category-questions"><MotionHeading as="h2">आपके काम के सवाल।</MotionHeading>{guide.faq.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
    <section className="mw-section prose" id="local-store"><MotionHeading as="h2">Mobile World पर मिलिए।</MotionHeading><p>{shop.address.street}, {shop.address.landmark}, {shop.address.locality}, {shop.address.city}। दुकान सुबह 10 से रात 10 बजे तक खुलती है। महीने की आख़िरी तारीख़ को छुट्टी रहती है।</p><p>अपनी जरूरत, पसंद और उपलब्ध options पर बात कीजिए। Warranty संबंधित brand की शर्तों के अनुसार होती है।</p><div className="btns"><Link className="shopping-primary" href="/visit">रास्ता और दुकान की जानकारी</Link><Link className="shopping-secondary" href="/finance">EMI की जानकारी</Link><a className="shopping-secondary" href={shop.phone.tel}>Call कीजिए</a></div></section>
  </div>;
}
