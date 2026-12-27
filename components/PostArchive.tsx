"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Post, PostGroup } from "@/data/content";
import { IconArrow, IconSearch } from "./Icons";
import { MotionHeading } from "./MotionHeading";
import { postTopic } from "./postTopics";
import styles from "./PostArchive.module.css";

type Article = Pick<Post, "slug" | "title" | "excerpt" | "date" | "dateISO" | "publishAt" | "kicker"
  | "image" | "imageW" | "imageH" | "imageFit" | "alt" | "topics">;
type Group = Pick<PostGroup, "id" | "name" | "note"> & { posts: Article[] };

const aliases = new Map(Object.entries({
  "फोन": "phone", "फ़ोन": "phone", "लैपटॉप": "laptop", "टीवी": "tv", "एसी": "ac",
  "कैमरा": "camera", "बैटरी": "battery", "चार्जिंग": "charging", "एक्सचेंज": "exchange",
  "फोटो": "photo", "फ़ोटो": "photo", "वीडियो": "video", "ऑफर": "offer", "ईएमआई": "emi",
}));

function normalize(value: string) {
  return value.normalize("NFKC").toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u)
    .filter(Boolean).map(word => aliases.get(word) ?? word).join(" ");
}

function articleMatches(post: Article, topic: string, terms: string[]) {
  if (!terms.length) return true;
  const text = normalize([post.title, post.excerpt, post.kicker, post.date, topic,
    post.slug, ...(post.topics ?? [])].join(" "));
  const joined = text.replaceAll(" ", "");
  return terms.every(term => /^[a-z]{1,2}$/.test(term)
    ? text.split(" ").includes(term)
    : text.includes(term) || joined.includes(term));
}

function Story({ post, lead }: { post: Article; lead: boolean }) {
  const contain = post.imageFit === "contain" || post.imageH >= post.imageW;
  return (
    <Link id={post.slug} href={`/posts/${post.slug}`} className={lead ? styles.lead : styles.card}
      prefetch={false}>
      <div className={styles.media}>
        <Image src={post.image} alt={post.alt} width={post.imageW} height={post.imageH}
          className={contain ? styles.contain : styles.cover}
          sizes={lead ? "(max-width:760px) 100vw, 52vw" : "(max-width:640px) 100vw, (max-width:980px) 50vw, 33vw"} />
      </div>
      <div className={styles.copy}>
        <div className={styles.meta}>
          <span>{lead ? "सबसे नई Post" : post.kicker}</span>
          <time dateTime={post.publishAt ?? post.dateISO}>{post.date}</time>
        </div>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <span className={styles.read}>पूरा लेख पढ़िए <IconArrow size={16} /></span>
      </div>
    </Link>
  );
}

export function PostArchive({ groups }: { groups: Group[] }) {
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const terms = normalize(query).split(" ").filter(Boolean);
  const visible = groups.map(group => ({
    ...group, posts: group.posts.filter(post => articleMatches(post, group.name, terms)),
  })).filter(group => group.posts.length);
  const count = visible.reduce((sum, group) => sum + group.posts.length, 0);
  function clear() {
    setQuery("");
    search.current?.focus();
  }

  return (
    <div className={styles.archive}>
      <div className={styles.tools}>
        <div className={styles.field} role="search" aria-label="Blogs और Articles">
          <IconSearch />
          <input ref={search} type="search" placeholder="Phone, model या topic खोजिए…"
            aria-label="Post में model या topic खोजिए" value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        <div className={styles.summary}>
          <span role="status">{count} {count === 1 ? "Post" : "Posts"}</span>
          {query && <button type="button" onClick={clear}>सभी देखिए</button>}
        </div>
        <p>पुरानी Posts में उस समय के Offers हैं। <Link href="/offers">आज के Offers देखिए <IconArrow /></Link></p>
      </div>
      {visible.length > 0 ? (
        <nav className={styles.contents} aria-label="सीधे अपने topic पर जाएँ">
          {visible.map(group => (
            <a key={group.id} href={`#${group.id}`}>
              {postTopic(group)}
              <span>{group.posts.length}</span>
            </a>
          ))}
        </nav>
      ) : (
        <div className={styles.empty}>
          <h2>इस नाम से कोई Post नहीं मिली।</h2>
          <p>छोटा नाम लिखकर देखिए, जैसे Camera या Exchange।</p>
        </div>
      )}
      {visible.map((group, groupIndex) => (
        <section className={styles.group} key={group.id} aria-labelledby={group.id}>
          <MotionHeading as="h2" id={group.id}>{group.name}</MotionHeading>
          <p>{group.note}</p>
          <div className={styles.grid}>
            {group.posts.map((post, index) => (
              <Story key={post.slug} post={post} lead={!terms.length && groupIndex === 0 && index === 0} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
