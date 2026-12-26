import { MotionHeading } from "@/components/MotionHeading";
/**
 * Home page पर सबसे नई post का अलग highlight।
 *
 * Owner ने 7 Sep 2026 को पकड़ा: Redmi 17 5G वाली post live तो हो गई, पर
 * home page पर वो बहुत नीचे थी — *"ye wahan main page home page pe dikh b
 * nhi rhi h."*
 *
 * इसलिए यह पट्टी सफ़र वाली video के ठीक बाद आती है, यानी home page का पहला
 * पढ़ने वाला हिस्सा।
 *
 * ⚠️ यहाँ किसी post का नाम hardcode नहीं है। `publishedPosts()` में जो सबसे नई
 * तारीख़ वाली है, वही अपने आप आती है — इसलिए अगली post डालते ही यह ख़ुद बदल
 * जाएगी, किसी को याद रखना नहीं पड़ेगा। जिस post का वक़्त नहीं आया वो यहाँ भी
 * नहीं दिखती (`publishedPosts` उसे पहले ही छाँट देती है)।
 */

import Image from "next/image";
import Link from "next/link";
import { publishedPosts } from "@/data/editorial";
import { IconArrow, IconCal } from "@/components/Icons";

export function LatestPost() {
  const post = publishedPosts()[0];
  if (!post) return null;

  return (
    <section className="mw-latest" aria-labelledby="featured">
      {/* ⚠️ 11 Sep 2026 — owner: "Redmi 17 ki post ke upar heading banao
          kuch, like Featured Post". Post का अपना title अब `h3` है, क्योंकि
          इस हिस्से की heading यह `h2` है। */}
      <div className="shopping-section-heading">
        <div><p className="shopping-overline">{post.kicker === "Store Update" ? "STORE UPDATE · दुकान की ख़बर" : "TECH UPDATE · करीब से जानिए"}</p><MotionHeading as="h2" id="featured">Featured Post</MotionHeading></div>
        <Link href="/posts">सारे articles <IconArrow /></Link>
      </div>
      <Link className="mw-latest-link" href={`/posts/${post.slug}`}>
        <span className="mw-latest-image">
          {post.gallery ? <span className="official-phone-gallery">{post.gallery.map((photo) => <Image key={photo.src} src={photo.src} alt={photo.alt} width={277} height={760} sizes="(max-width:767px) 50px, 100px" />)}</span> : <Image className="ph-img" src={post.image} alt={post.alt}
                 width={post.imageW} height={post.imageH}
                 sizes={post.slug === "redmi-note-17-5g-aura-edition-india" ? "(max-width:767px) 100vw, 300px" : "(max-width:767px) 150px, 300px"} />}
        </span>

        <span className="mw-latest-copy">
          <span className="mw-latest-kicker">{post.kicker}</span>
          <h3>{post.title}</h3>
          <span className="mw-latest-summary">{post.excerpt}</span>

          <span className="mw-latest-meta">
            <IconCal /><time dateTime={post.publishAt ?? post.dateISO}>{post.date}</time>
          </span>

          <span className="mw-latest-go">पूरा article पढ़िए <IconArrow /></span>
        </span>
      </Link>
    </section>
  );
}
