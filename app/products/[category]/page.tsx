import { CompareLink } from '@/components/commerce/CompareLink';
import { MotionHeading } from "@/components/MotionHeading";
import Link from 'next/link';
import Image from 'next/image';
import { IconArrow } from '@/components/Icons';
import { notFound } from 'next/navigation';
import { categoryGuides, type GuideCategory } from '@/data/category-guides';
import { shop, fullAddress } from '@/data/shop';
import { items, ask } from '@/data/content';
import { BrandMark, BrandRanges } from '@/components/BrandRanges';
import { ranges, rangeHref } from '@/data/departments';
import { navCategories } from '@/data/content';
import { phoneBrands, phoneBrandEnquiry } from '@/data/catalog';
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
  const image = category === 'smartphones'
    ? '/images/flagship-phones-apple-samsung-xiaomi-vivo-c3df528a.webp'
    : navCategories.find(item => item.slug === category)?.image;
  return withSocialMetadata({ title: guide.title, description: guide.description, alternates: { canonical: `/products/${category}` } }, image);
}
function PhoneDirectory() {
  const guides = publicPhoneGuides();
  return <>
    <MotionHeading as="h2">भारत में आए Phones की specifications देखिए</MotionHeading>
    <p>रंग और RAM के हिसाब से stock बदल सकता है। दुकान आने से पहले पूछ लीजिए कि आपका पसंदीदा variant मौजूद है या नहीं।</p>
    <nav id="sr-brands" aria-label="सीधे Brand पर जाएँ" className="sr-brands">
      {phoneBrands.map(brand => <a key={brand.slug} href={'#'+brand.slug} aria-label={brand.name + ' के Phones'}>
        <BrandMark name={brand.name} phoneSlug={brand.slug}/><span>{brand.name}</span>
      </a>)}
    </nav>
    <div className="sr-directory">
      {phoneBrands.map(brand => {
        const models = guides.filter(guide => brand.models.some(model => model.id === guide.id));
        return <article id={brand.slug} className="sr-collection" key={brand.slug}>
          <header>
            <h3>{brand.name}</h3>
            <Link className="mw-text-link" href={`/products?brand=${brand.slug}#smartphones`}>{brand.models.length ? 'पूरा Catalogue' : 'Phone की जानकारी'} <IconArrow /></Link>
            <a href="#sr-brands" className="sr-change-brand">Brand बदलें ↑</a>
          </header>
          {models.length ? <ul className="sr-models">
            {models.map(model => <li key={model.id}>
              <Link href={'/phones/' + model.slug} prefetch={false}>
                <Image src={model.image} alt="" width={320} height={320} sizes="(max-width: 760px) 40vw, 215px"/>
                <span>{productDisplayName(model)} <IconArrow /></span>
              </Link>
              <CompareLink choice={model.id} name={productDisplayName(model)}/>
            </li>)}
          </ul> : brand.models.length ? <p>{brand.models.slice(0, 3).map(model => model.name).join(' · ')}</p> :
            <a className="directory-enquire" data-brand={brand.name} href={phoneBrandEnquiry(brand)} target="_blank" rel="noopener noreferrer">
              {brand.name} के models WhatsApp पर पूछिए <IconArrow/>
            </a>}
        </article>;
      })}
    </div>
  </>;
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const guide = publishedCategory(category);
  const schema = breadcrumbSchema(`/products/${category}`, guide.title, [{ name: 'Products', href: '/products' }]);
  const isPhone = category === 'smartphones';
  const groups = ranges.filter(r => r.category === category);
  const more = items.filter(item => item.category === category && !groups.some(group => group.card === item.id));
  const hero = navCategories.find(c => c.slug === category);
  const url = shop.siteUrl + '/products/' + category;
  const sections = isPhone ? phoneBrands.map(b => ({name:b.name, url:url+'#'+b.slug}))
    : groups.map(g => ({name:g.name, url:shop.siteUrl+rangeHref(g)}));
  const collection = {
    '@context': 'https://schema.org', '@type':'CollectionPage', url, name:guide.title, description:guide.description,
    about: { '@id': shop.siteUrl + '/#store' },
    mainEntity: { '@type':'ItemList', numberOfItems:sections.length,
      itemListElement: sections.map((entry,i) => ({'@type':'ListItem', position:i+1, ...entry})) },
  };
  return <div className={'wrap mw-catalog phone-category' + (isPhone ? '' : ' department-page')}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(collection) }}/>
    <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/products">Products</Link> / <span aria-current="page">{guide.title}</span></nav>
    <header className="mw-page-heading">
      {category === 'smartphones' && <Image className="directory-hero" src="/images/flagship-phones-apple-samsung-xiaomi-vivo-c3df528a.webp"
        alt="अलग-अलग brands के Smartphones" width={900} height={900} sizes="(max-width:760px) 88vw, 44vw" loading="eager" />}
      {!isPhone && hero?.image && <Image className="directory-hero" src={hero.image}
        alt={hero.label + ' की सांकेतिक तस्वीर'} width={700} height={520} sizes="(max-width:760px) 70vw, 440px" loading="eager"/>}
      <p className="shopping-overline">{shop.name} · {shop.address.locality}, {shop.address.city}</p>
      <MotionHeading as="h1">{guide.heading}</MotionHeading>
      <p>{guide.intro}</p>
      <div className="btns">
        <Link className="shopping-primary" href="#category-products">
          {category === 'smartphones' ? 'Brand और model चुनिए' : 'Brands और विकल्प देखिए'} <IconArrow />
        </Link>
        <a className="shopping-secondary" href={ask(hero?.label || guide.title)} target="_blank" rel="noopener noreferrer">WhatsApp पर पूछिए</a>
      </div>
    </header>
    <nav className="sr-jumps" aria-label="इस Category में">
      {isPhone && <Link href="/phones">Phone Explorer <IconArrow /></Link>}
      <a href="#category-products">{isPhone ? "Phone Brands" : "Products"}</a>
      <a href="#buying-checklist">ख़रीदारी की Checklist</a>
      <a href="#category-questions">आम सवाल</a>
      <a href="#local-store">Store पर आइए</a>
    </nav>
    <section className="mw-section" id="category-products">
      {isPhone ? <PhoneDirectory /> : <>
        <BrandRanges groups={groups}/>
        {more.length > 0 && <div className="department-more">
          <h2>ये Products भी देखिए</h2>
          <div className="shopping-category-grid">{more.map(p => <ProductCard key={p.id} item={p}/>)}</div>
        </div>}
      </>}
    </section>
    <section className="mw-section prose" id="buying-checklist">
      <MotionHeading as="h2">ख़रीदने से पहले ये बातें check कीजिए</MotionHeading>
      <ul>{guide.points.map(p => <li key={p}>{p}</li>)}</ul>
      <Link className="mw-text-link" href={guide.article.href}>{guide.article.label} <IconArrow /></Link>
    </section>
    <section className="mw-section prose" id="category-questions"><MotionHeading as="h2">Product चुनने से जुड़े सवाल</MotionHeading>{guide.faq.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
    <section className="mw-section prose" id="local-store"><MotionHeading as="h2">Mobile World कब आएँ?</MotionHeading><p>{fullAddress}। दुकान की Timing सुबह 10 से रात 10 बजे तक है। हर महीने की आख़िरी तारीख़ को छुट्टी रहती है।</p><p>अपनी ज़रूरत के हिसाब से models की तुलना कीजिए। ख़रीदने से पहले product की हालत देखिए और पूछ लीजिए कि उस पर कोई Warranty है या नहीं।</p><div className="btns"><Link className="shopping-primary" href="/visit">Store का पता और रास्ता</Link><Link className="shopping-secondary" href="/finance">EMI की जानकारी</Link><a className="shopping-secondary" href={shop.phone.tel}>Call कीजिए</a></div></section>
  </div>;
}
