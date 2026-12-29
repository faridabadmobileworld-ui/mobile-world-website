import { BirthdayFeature } from "@/components/Birthday";
import { FollowUs } from "@/components/FollowUs";
import { MoreLinks } from "@/components/MoreLinks";
import { MotionHeading } from "@/components/MotionHeading";
import { PostArchive } from "@/components/PostArchive";
import { postGroups } from "@/data/content";
import { publishedPosts } from "@/data/editorial";
import { jsonLdScript } from "@/data/schema";
import { shop } from "@/data/shop";
import { withSocialMetadata } from "@/lib/page-metadata";
import styles from "@/components/PostArchive.module.css";

const title = "Blogs, Articles और Posts";
export function generateMetadata() {
  return withSocialMetadata({
    title: "Tech Blog & Guides | Phones, Laptop और घर के लिए सही सामान चुनिए",
    description: `नए Phones के features, Laptop, TV और AC की Buying Guides, Exchange और हमारी दुकान की ख़बरें पढ़िए। ${shop.name}, ${shop.address.locality}, ${shop.address.city}।`,
    alternates: { canonical: "/posts" },
  }, publishedPosts().find(post => post.image)?.image);
}

export const dynamic = "force-dynamic";

export default function Posts() {
  const published = publishedPosts();
  // Keep post bodies and scheduled copy on the server. The search only needs card data.
  const groups = postGroups(published).map(({ id, name, note, posts }) => ({
    id, name, note,
    posts: posts.map(({ slug, kicker, date, dateISO, publishAt, title, excerpt,
      image, imageW, imageH, imageFit, alt, topics }) => ({
      slug, kicker, date, dateISO, publishAt, title, excerpt, image, imageW, imageH, imageFit, alt, topics,
    })),
  }));
  const latest = published[0]?.slug;
  // Lead with the latest story's topic, keeping each article in exactly one section.
  const first = groups.findIndex(group => group.posts.some(post => post.slug === latest));
  if (first > 0) groups.unshift(...groups.splice(first, 1));
  const url = shop.siteUrl + "/posts";
  const items = groups.flatMap(group => group.posts);
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title, url,
    mainEntity: {
      "@type": "ItemList", numberOfItems: items.length,
      itemListElement: items.map((post, index) => ({
        "@type": "ListItem", position: index + 1, name: post.title, url: url + "/" + post.slug,
      })),
    },
  };

  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <section className="sec">
        <header className={styles.masthead}>
          <p className={styles.label}>Mobile World <span aria-hidden="true">/</span> Tech Blog &amp; Guides</p>
          <MotionHeading as="h1">{title}</MotionHeading>
          <p>Phone की battery कितनी चलेगी? कमरे के लिए कितने ton का AC लें? हमारी दुकान पर आप जो पूछते हैं, उन्हीं सवालों के जवाब यहाँ पढ़िए।</p>
        </header>
        <BirthdayFeature placement="posts" />
        <PostArchive groups={groups} />
      </section>
      <MoreLinks current="/posts" />
      <FollowUs />
    </div>
  );
}
