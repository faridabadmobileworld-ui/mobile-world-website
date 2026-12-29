import { categoryHref } from "@/data/category-links";
import Image from "next/image";
import Link from "next/link";
import { navCategories, artForCategory } from "@/data/content";
import { Art } from "./ArtSprite";
import { IconArrow } from "./Icons";

export function ShoppingCategories() {
  return <section aria-labelledby="shop-by-category">
    <header className="hall-head">
      <div><p>SHOP BY CATEGORY</p><h2 id="shop-by-category">क्या ढूँढ़ रहे हैं?</h2></div>
      <Link href="/products">सभी Products <IconArrow /></Link>
    </header>
    <div className="hall-grid">
      {navCategories.map((category,index) => (
        <Link href={categoryHref(category.slug)} key={category.slug} className="hall-tile">
          <b>{category.label}</b>
          <span>{category.image
            ? <Image src={category.image} alt="" width={500} height={420}
                sizes={index<2?"(max-width:960px) 47vw, 405px":"(max-width:960px) 40vw, 195px"}/>
            : <Art id={artForCategory(category.slug)} />}</span>
          <IconArrow />
        </Link>
      ))}
    </div>
  </section>;
}
