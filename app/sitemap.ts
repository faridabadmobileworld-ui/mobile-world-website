import { publicGallery } from "@/lib/gallery/store";
import { withTribute } from "@/lib/gallery/editorial";
import { categoryGuides } from "@/data/category-guides";
import { phoneGalleries } from "@/data/phone-gallery";
import type { MetadataRoute } from "next";
import { shop } from "@/data/shop";
import { teamMembers } from "@/data/team";
import { publishedPosts } from "@/data/editorial";
import { navCategories } from "@/data/content";
import { publicProducts } from '@/lib/catalog/sanity';
import { publicPhoneGuides } from '@/lib/catalog/guides';

/**
 * `/sitemap.xml` अपने आप बन जाती है।
 *
 * **नया page बनाओ तो यहाँ उसका URL जोड़ना मत भूलो** — वरना Google उसे
 * ढूँढ़ नहीं पाएगा। Posts अपने आप जुड़ जाती हैं।
 */
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Do not tell crawlers an unchanged page was modified on every request.
  const pages: MetadataRoute.Sitemap = [
    { url: `${shop.siteUrl}/`, lastModified: "2027-01-02", changeFrequency: "weekly", priority: 1 },
    { url: `${shop.siteUrl}/reviews`, lastModified: "2027-01-02", changeFrequency: "weekly", priority: 0.7 },
    { url: `${shop.siteUrl}/phones`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${shop.siteUrl}/products`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${shop.siteUrl}/offers`, changeFrequency: "daily", priority: 0.8 },
    { url: `${shop.siteUrl}/visit`, lastModified: "2027-01-02", images: [shop.siteUrl + "/shop-exterior.webp"], changeFrequency: "monthly", priority: 0.8 },
    { url: `${shop.siteUrl}/contact`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.8 },
    { url: `${shop.siteUrl}/about`, lastModified: "2026-12-28", changeFrequency: "monthly", priority: 0.6 },
    { url: `${shop.siteUrl}/repairing`, lastModified: "2026-12-28", images: [shop.siteUrl + "/images/repairing-mez-par-khula-phone-aur-auzaar.webp"], changeFrequency: "monthly", priority: 0.8 },
    { url: `${shop.siteUrl}/after-sales-support`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.7 },
    { url: `${shop.siteUrl}/finance`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.8 },
    { url: `${shop.siteUrl}/team`, lastModified: "2026-12-28", changeFrequency: "monthly", priority: 0.5,
      images: teamMembers.map(member => shop.siteUrl + member.portrait) },
    { url: `${shop.siteUrl}/posts`, changeFrequency: "daily", priority: 0.6 },
    { url: `${shop.siteUrl}/privacy`, lastModified: "2027-01-02", changeFrequency: "yearly", priority: 0.2 },
    { url: `${shop.siteUrl}/terms`, lastModified: "2027-01-02", changeFrequency: "yearly", priority: 0.2 },
    { url: `${shop.siteUrl}/returns`, lastModified: "2027-01-02", changeFrequency: "yearly", priority: 0.3 },
  ];

  // जिस post का वक़्त नहीं आया वो sitemap में भी नहीं जाती — वरना Google
  // ऐसा पता माँगने आता जो अभी बना ही नहीं है।
  const articles: MetadataRoute.Sitemap = publishedPosts().map((p) => ({
    url: `${shop.siteUrl}/posts/${p.slug}`,
    ...(p.image?.startsWith("/images/") && { images: [shop.siteUrl + p.image] }),
    lastModified: new Date(p.updatedISO ?? p.publishAt ?? p.dateISO),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  const products: MetadataRoute.Sitemap = (await publicProducts()).map(product => ({
    url: shop.siteUrl + '/catalog/' + product.slug,
    ...(Number.isFinite(Date.parse(product.updatedAt)) ? { lastModified: new Date(product.updatedAt) } : {}),
    changeFrequency: 'weekly', priority: 0.7,
  }));
  const phoneGuides: MetadataRoute.Sitemap = publicPhoneGuides().map(product => {
    // Several detail crops may share a single full-resolution image.
    const views = phoneGalleries[product.id]?.views ?? [];
    const sources = [product.image, ...views.map(view => view.src).filter(src => src.startsWith('/images/'))];
    return {
      url: shop.siteUrl + '/phones/' + product.slug,
      images: [...new Set(sources.map(src => new URL(src, shop.siteUrl).href))],
      lastModified: new Date(product.updatedAt), changeFrequency: 'monthly', priority: 0.7,
    };
  });
  const entries = withTribute(await publicGallery().catch(() => []));
  const gallery: MetadataRoute.Sitemap = [
    { url: shop.siteUrl + '/gallery', changeFrequency: 'daily' },
    ...entries.map(p => ({
      url: shop.siteUrl + '/gallery/' + p.id,
      ...(p.updatedAt && {lastModified: new Date(p.updatedAt)}),
      images: p.media.flatMap(m => m.kind === 'photo' ? [shop.siteUrl + m.src] : m.poster ? [shop.siteUrl + m.poster] : []),
    })),
  ];
  // Only the visible category covers belong here. The phone directory has
  // its own cover, different from the thumbnail on the catalogue menu.
  const categories: MetadataRoute.Sitemap = Object.keys(categoryGuides).map(category => {
    const image = category === "smartphones"
      ? "/images/flagship-phones-apple-samsung-xiaomi-vivo-c3df528a.webp"
      : navCategories.find(c => c.slug === category)?.image;
    return {
      url: `${shop.siteUrl}/products/${category}`,
      ...(image && { images: [new URL(image, shop.siteUrl).href] }),
      changeFrequency: "monthly", priority: 0.8,
    };
  });
  return [...pages, ...gallery, ...categories, ...articles, ...products, ...phoneGuides];
}
