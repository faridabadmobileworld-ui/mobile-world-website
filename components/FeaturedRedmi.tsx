import Link from 'next/link';
import { comparisonHref } from '@/lib/commerce/comparison';
import { SeriesShowcase } from './SeriesShowcase';
import { redmiStock, redmiStockDate } from '@/data/redmi-stock';
import { jsonLdScript } from '@/data/schema';
import { shop } from '@/data/shop';
import './featured-redmi.css';

export function FeaturedRedmi({ belowGreeting = false }: { belowGreeting?: boolean } = {}) {
  const collection = {
    '@context': 'https://schema.org', '@type': 'ItemList',
    '@id': shop.siteUrl + '/#redmi-note-14', name: 'Redmi Note 14 Series · Mobile World Faridabad',
    itemListElement: redmiStock.models.map((model, index) => ({
      '@type': 'ListItem', position: index + 1, name: model.name,
      url: shop.siteUrl + '/phones/' + model.slug,
    })),
  };

  // Only the three public product summaries go into the interactive component.
  const models = redmiStock.models.map(({ slug, name, highlight, image, imageAlt, camera, power }) => ({
    slug, name, highlight, image, imageAlt, camera, battery: power.split(' (')[0],
    enquiry: shop.phone.whatsapp + '?text=' + encodeURIComponent(
      `नमस्ते Mobile World! मुझे ${name} के दाम और उपलब्ध रंग व स्टोरेज की जानकारी चाहिए।`
    ),
  }));
  const compare = comparisonHref(redmiStock.models.map(model => ({
    productId: model.id, variant: '', colour: '',
  })));
  return <section className="redmi-feature" id="redmi-note-14" aria-label="Redmi Note 14 Series">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(collection) }} />
    <SeriesShowcase belowGreeting={belowGreeting} models={models} store={shop.name} location={shop.address.locality + ', ' + shop.address.city}
      date={redmiStock.checkedOn} dateLabel={redmiStockDate}/>
    <nav className="wrap series-tools" aria-label="फ़ोन चुनने में मदद">
      <Link href={compare} prefetch={false}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="7" height="14" rx="2"/><rect x="15" y="5" width="7" height="14" rx="2"/><path d="M12 2v20"/></svg>
        तीनों की तुलना करें
      </Link>
      <Link href="/#phone-finder">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.7" cy="10.7" r="7.7"/><path d="m16.5 16.5 5 5M7.5 11h6.4M10.7 7.8v6.4"/></svg>
        Phone Finder
      </Link>
    </nav>
    <noscript>
      <ul className="wrap">{models.map(model => <li key={model.slug}><Link href={'/phones/' + model.slug}>{model.name}</Link></li>)}</ul>
    </noscript>
  </section>;
}
