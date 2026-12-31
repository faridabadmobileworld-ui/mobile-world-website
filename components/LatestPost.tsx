import { MotionHeading } from "@/components/MotionHeading";
import Image from "next/image";
import Link from "next/link";
import { publishedPosts } from "@/data/editorial";
import { IconArrow, IconCal, IconPost } from "@/components/Icons";
import { postGroups } from "@/data/content";
import { postTopic } from "./postTopics";
import styles from "./PostArchive.module.css";

// The newest published entry and section links share the archive’s publication clock.
export function LatestPost({ skipSlug }: { skipSlug?: string } = {}) {
  const articles = publishedPosts();
  const post = articles.find(entry => entry.slug !== skipSlug);
  if (!post) return null;

  return (
    <section className="mw-latest" aria-labelledby="featured">
      <div className={`shopping-section-heading ${styles.homeHeading}`}>
        <div>
          <p className="shopping-overline"><IconPost /> Tech Blog &amp; Guides</p>
          <MotionHeading as="h2" id="featured">Blogs, Articles और Posts</MotionHeading>
        </div>
        <Link href="/posts">सभी Posts पढ़िए <IconArrow /></Link>
      </div>
      <Link className={`mw-latest-link ${styles.homeStory}`} href={`/posts/${post.slug}`}>
        <span className="mw-latest-image">
          {post.gallery ? <span className="official-phone-gallery">{post.gallery.map((photo) => <Image key={photo.src} src={photo.src} alt={photo.alt} width={277} height={760} sizes="(max-width:767px) 50px, 100px" />)}</span> : <Image className="ph-img" src={post.image} alt={post.alt}
                 width={post.imageW} height={post.imageH}
                 sizes="(max-width:767px) 100vw, 300px" />}
        </span>

        <span className="mw-latest-copy">
          <span className="mw-latest-kicker">Featured Post · {post.kicker}</span>
          <h3>{post.title}</h3>
          <span className="mw-latest-summary">{post.excerpt}</span>

          <span className="mw-latest-meta">
            <IconCal /><time dateTime={post.publishAt ?? post.dateISO}>{post.date}</time>
          </span>

          <span className="mw-latest-go">पूरा article पढ़िए <IconArrow /></span>
        </span>
      </Link>
      <nav className={styles.homeTopics} aria-label="Topic के हिसाब से Posts पढ़िए">
        {postGroups(articles).map(group => (
          <Link key={group.id} href={`/posts#${group.id}`}>
            {postTopic(group)} <span>{group.posts.length}</span>
            <IconArrow />
          </Link>
        ))}
      </nav>
    </section>
  );
}
