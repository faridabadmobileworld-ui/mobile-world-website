import { MotionHeading } from "@/components/MotionHeading";
import { categoryHref } from "@/data/category-links";
import Image from "next/image";
import Link from "next/link";
import { navCategories, artForCategory } from "@/data/content";
import { Art } from "./ArtSprite";
import { DepartmentShelf } from "./DepartmentShelf";
import { IconArrow } from "./Icons";

export function ShoppingCategories() {
  return (
    <section className="shopping-categories" aria-labelledby="shop-by-category">
      <div className="shopping-section-heading">
        <MotionHeading as="h2" id="shop-by-category">अपनी Category चुनिए</MotionHeading>
        <Link href="/products">सभी Products <IconArrow /></Link>
      </div>
      <DepartmentShelf>
        {navCategories.map((category) => (
          <Link href={categoryHref(category.slug)} key={category.slug} className="shopping-category">
            <span className="shopping-category-image">
              {category.image
                ? <Image src={category.image} alt="" width={200} height={200} sizes="(max-width:700px) 100px, 110px" />
                : <Art id={artForCategory(category.slug)} />}
            </span>
            <span>{category.label}</span>
          </Link>
        ))}
      </DepartmentShelf>
    </section>
  );
}
