import { categoryHref } from "@/data/category-links";
import Image from "next/image";
import Link from "next/link";
import { navCategories, artForCategory } from "@/data/content";
import { Art } from "./ArtSprite";
import { IconArrow } from "./Icons";

const compactLabels: Record<string,string> = {
  smartphones: 'Mobiles', 'laptops-tablets': 'Laptops व Tablets', televisions: 'TV',
  'air-conditioners': 'AC', 'washing-machines': 'Washing Machine', refrigerators: 'Fridge',
  'inverters-batteries': 'Inverters व Battery', 'audio-wearables': 'Audio व Watch',
  'kitchen-appliances': 'Kitchen', accessories: 'Mobile Gear',
};

export function ShoppingCategories() {
  return <section aria-labelledby="shop-by-category">
    <header className="hall-head">
      <div><p>SHOP BY CATEGORY</p><h2 id="shop-by-category">क्या ढूँढ़ रहे हैं?</h2></div>
      <Link href="/products">सभी Products <IconArrow /></Link>
    </header>
    <div className="hall-grid">
      {navCategories.map((category) => (
        <Link prefetch={false} href={categoryHref(category.slug)} key={category.slug} className="hall-tile" aria-label={category.label}>
          <b>{category.label}</b>
          <b className="compact-label">{compactLabels[category.slug] ?? category.label}</b>
          <span>{category.image
            ? <Image src={category.image} alt="" width={500} height={420}
                sizes="(max-width:960px) 18vw, 124px"/>
            : <Art id={artForCategory(category.slug)} />}</span>
          <IconArrow />
        </Link>
      ))}
    </div>
  </section>;
}
