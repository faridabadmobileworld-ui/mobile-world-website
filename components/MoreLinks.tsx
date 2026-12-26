import { MotionHeading } from "@/components/MotionHeading";
import Link from "next/link";
import { sitePages } from "@/data/pages";
import { categoryGuides, type GuideCategory } from "@/data/category-guides";
import { breadcrumbSchema, jsonLdScript } from "@/data/schema";
import { IconArrow } from "./Icons";

function guideLink(slug: GuideCategory) {
  const guide = categoryGuides[slug];
  return { href: `/products/${slug}`, label: guide.heading, blurb: guide.intro };
}

// Keep these links in the initial HTML, independent of search or a menu click.
const shoppingGuides = [guideLink("smartphones"), guideLink("laptops-tablets"), guideLink("televisions")];
const nextSteps: Record<string, string[]> = {
  "/contact": ["/visit", "/repairing", "/after-sales-support"],
  "/after-sales-support": ["/repairing", "/returns", "/visit"],
  "/repairing": ["/after-sales-support", "/visit", "/contact"],
  "/visit": ["/products", "/repairing", "/finance"],
  "/returns": ["/after-sales-support", "/repairing", "/visit"],
};

export function MoreLinks({ current, heading = "आपके काम की और जानकारी" }: { current: string; heading?: string }) {
  const paths = nextSteps[current] ?? ["/products", "/finance", "/visit"];
  const links = current === "/posts" || current === "/finance"
    ? shoppingGuides
    : paths.flatMap(href => sitePages.filter(page => page.href === href && href !== current));
  const me = sitePages.find(page => page.href === current);
  return <section className="mw-related">
    {me && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbSchema(me.href, me.label)) }} />}
    <MotionHeading as="h2">{heading}</MotionHeading>
    <div>{links.map(page => <Link key={page.href} href={page.href}>
      <span><b>{page.label}</b><small>{page.blurb}</small></span><IconArrow />
    </Link>)}</div>
  </section>;
}
