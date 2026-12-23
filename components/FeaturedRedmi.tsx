import Image from 'next/image';
import Link from 'next/link';
import { redmiStock, redmiStockDate } from '@/data/redmi-stock';
import { jsonLdScript } from '@/data/schema';
import { shop } from '@/data/shop';
import { IconArrow, IconPin, IconWhatsApp } from './Icons';
import './featured-redmi.css';

export function FeaturedRedmi() {
  const message = 'नमस्ते Mobile World! मुझे Redmi Note 14 Series का phone देखना है। दुकान में कौन-से colours और variants उपलब्ध हैं?';
  const collection = {
    '@context': 'https://schema.org', '@type': 'ItemList',
    '@id': shop.siteUrl + '/#redmi-note-14', name: 'Redmi Note 14 Series · Mobile World Faridabad',
    itemListElement: redmiStock.models.map((model, index) => ({
      '@type': 'ListItem', position: index + 1, name: model.name,
      url: shop.siteUrl + '/phones/' + model.slug,
    })),
  };

  return <section className="redmi-feature" id="redmi-note-14" aria-labelledby="redmi-title">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(collection) }} />
    <div className="wrap redmi-feature__layout">
      <header className="redmi-feature__intro">
        <p className="redmi-feature__location"><IconPin /> {shop.address.locality}, {shop.address.city}</p>
        <h1 id="redmi-title" lang="en">Redmi Note 14 <span>Series</span></h1>
        <p className="redmi-feature__lead">तीनों 5G models अब हमारी दुकान पर उपलब्ध हैं।</p>
        <div className="redmi-feature__links">
          <a className="redmi-feature__enquiry" href={shop.phone.whatsapp + '?text=' + encodeURIComponent(message)} target="_blank" rel="noopener noreferrer"><IconWhatsApp /> Stock पूछिए</a>
          <a className="redmi-feature__map" href={shop.social.googleMaps} target="_blank" rel="noopener noreferrer">रास्ता देखिए <IconArrow /></a>
        </div>
        <p className="redmi-feature__date">दुकान से पुष्टि · <time dateTime={redmiStock.checkedOn}>{redmiStockDate}</time></p>
      </header>
      <ul className="redmi-feature__models">
        {redmiStock.models.map((model, index) => <li key={model.id}>
          <Link className="redmi-feature__card" href={'/phones/' + model.slug}>
            <div className="redmi-feature__photo">
              <Image src={model.image} alt={model.imageAlt} width={450} height={450}
                sizes="(max-width: 719px) 90px, (max-width: 1039px) 28vw, 235px" loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : undefined} />
            </div>
            <div className="redmi-feature__caption">
              <h2>{model.name}</h2>
              <p>{model.highlight}</p>
              <span>Specifications देखिए <IconArrow /></span>
            </div>
          </Link>
        </li>)}
      </ul>
    </div>
  </section>;
}
