import { Flagship } from "@/components/Flagship";
import { shop } from "@/data/shop";
import { jsonLdScript } from "@/data/schema";
import { publicPhoneGuides } from "@/lib/catalog/guides";
import { campaignIsLive, defaultCampaigns, featuredModelIds, type CampaignSettings } from "@/lib/campaigns/core";
import "@/components/featured-redmi.css";
import "./current-offers.css";

import { offerFacts } from '@/lib/catalog/offers';

export function CurrentOffers({ settings = defaultCampaigns(), belowGreeting }: {
  settings?: CampaignSettings; belowGreeting?: boolean;
}) {
  const guides = new Map(publicPhoneGuides().map(p => [p.id,p]));
  const models = featuredModelIds.flatMap(id => {
    const guide = guides.get(id);
    if (!guide || !campaignIsLive(settings.items[id])) return [];
    const { slug, name, image, imageAlt } = guide;
    return [{
      id, slug, name, image, imageAlt, ...offerFacts(guide),
      enquiry: shop.phone.whatsapp + '?text=' + encodeURIComponent(
        `नमस्ते Mobile World! मुझे ${name} के दाम और उपलब्ध colour व storage की जानकारी चाहिए।`
      ),
    }];
  });
  const location = shop.address.locality + ', ' + shop.address.city;
  if (!models.length) return <h1 className="sr">{shop.name} · {location} में मोबाइल और इलेक्ट्रॉनिक्स की दुकान</h1>;
  const list = {
    '@context': 'https://schema.org', '@type': 'ItemList',
    '@id': shop.siteUrl + '/#current-offers', name: 'चुनिंदा Phones · Mobile World Faridabad',
    itemListElement: models.map((model, i) => ({
      '@type': 'ListItem', position: i + 1, name: model.name, url: shop.siteUrl + '/phones/' + model.slug,
    })),
  };
  return <section id="current-offers" className="studio-cover" aria-label="चुनिंदा Phones">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(list) }} />
    <Flagship key={models.map(m => m.slug).join(',')} models={models} store={shop.name} location={location} belowGreeting={belowGreeting} />
    <noscript><ul className="wrap">{models.map(m => <li key={m.slug}><a href={'/phones/' + m.slug}>{m.name} Specifications</a></li>)}</ul></noscript>
  </section>;
}
