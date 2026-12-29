import { publicPhoneGuides } from "@/lib/catalog/guides";
import { phoneGalleries } from "@/data/phone-gallery";
import { DeviceRail } from "./DeviceRail";

// Editorial selection only. Read from the published directory to avoid
// advertising draft products or implying an inventory or sales ranking.
const selected = [
  "xiaomi-xiaomi-17t", "apple-iphone-18-pro", "vivo-v80-fe",
  "google-pixel-10-pro", "samsung-galaxy-a57-5g", "nothing-nothing-phone-3",
];

export function DevicePicks() {
  const published = new Map(publicPhoneGuides().map(product => [product.id, product]));
  const phones = selected.flatMap(id => {
    const phone = published.get(id);
    const gallery = phoneGalleries[id];
    const image = gallery?.views.find(view => !view.crop);
    if (!phone?.imageVerified || !image) return [];
    return [{
      name: gallery.name, slug: phone.slug, photo: image.src, alt: image.alt,
      screen: phone.values.spec_017, refresh: phone.values.spec_019,
    }];
  });
  return phones.length ? <DeviceRail phones={phones} /> : null;
}
