import { SeriesShowcase } from "@/components/SeriesShowcase";
import { shop } from "@/data/shop";
import { jsonLdScript } from "@/data/schema";
import { publicPhoneGuides } from "@/lib/catalog/guides";
import { campaignIsLive, defaultCampaigns, featuredModelIds, type CampaignSettings } from "@/lib/campaigns/core";
import "@/components/featured-redmi.css";
import "./current-offers.css";

// Only use published guides. Never pass the full catalogue record to a client.
const facts = {
  "vivo-vivo-v80-5g": { highlight: "3× Optical Zoom", camera: "90W FlashCharge", battery: "7,200 mAh" },
  "vivo-v80-fe": { highlight: "50 MP ZEISS Ultra Wide", camera: "90W FlashCharge", battery: "7,000 mAh" },
  "xiaomi-xiaomi-17t": { highlight: "5× Optical Zoom", camera: "67W HyperCharge", battery: "6,500 mAh" },
  "oppo-f35-pro-5g": { highlight: "50 MP Selfie Camera", camera: "80W SUPERVOOC", battery: "8,000 mAh" },
};

export function CurrentOffers({ settings = defaultCampaigns(), belowGreeting }: {
  settings?: CampaignSettings; belowGreeting?: boolean;
}) {
  const guides = new Map(publicPhoneGuides().map(p => [p.id,p]));
  const models = featuredModelIds.flatMap(id => {
    const guide = guides.get(id);
    if (!guide || !campaignIsLive(settings.items[id])) return [];
    const { slug, name, image, imageAlt } = guide;
    return [{
      slug, name, image, imageAlt, ...facts[id],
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
  return <section id="current-offers" className="phone-spotlight" aria-label="चुनिंदा Phones">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(list) }} />
    <SeriesShowcase key={models.map(m => m.slug).join(',')} models={models} store={shop.name} location={location} belowGreeting={belowGreeting} />
    <noscript><ul className="wrap">{models.map(m => <li key={m.slug}><a href={'/phones/' + m.slug}>{m.name} Specifications</a></li>)}</ul></noscript>
  </section>;
}
