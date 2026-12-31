import { NewYearLetter } from "@/components/NewYearLetter";
import { newYear2027Post } from "@/data/newYear2027Post";
import { VivoTribute } from "@/components/VivoTribute";
import { vivoTributePost } from "@/data/vivoTributePost";
import styles from "@/components/Birthday.module.css";
import { BirthdayLetter } from "@/components/Birthday";
import { birthdayPost } from "@/data/birthdayPost";
import { MotionHeading } from "@/components/MotionHeading";
import { publicCampaigns } from "@/lib/campaigns/store";
import { campaignIsLive, type CampaignId } from "@/lib/campaigns/core";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { shop } from "@/data/shop";
import { AutoVideo } from "@/components/AutoVideo";
import { PageFoot, Byline } from "@/components/PageFoot";
import { RamDemo } from "@/components/RamDemo";
import { PriceCompare } from "@/components/PriceCompare";
import priceGuide from "@/components/PriceStory.module.css";
import { StorageCalculator } from "@/components/StorageCalculator";
import { TableOfContents, type TocItem } from "@/components/TableOfContents";
import { publishedPosts } from "@/data/editorial";
import { publishTimeLabel, officialRapUrl, rapCover } from "@/data/content";
import { modelEnquiry } from "@/data/phoneLaunchPosts";
import { jsonLdScript } from "@/data/schema";
import { IconWhatsApp, IconPhone, IconCal, IconClock, IconList } from "@/components/Icons";
import { IphoneOffer } from "@/components/IphoneOffer";
import { iphoneOffer, offerPhase } from "@/data/iphoneOffer";
import { phonePreviews } from "@/components/phonePreviews";
import { GiftMotion } from "@/components/GiftMotion";
import { ShareRow } from "@/components/ShareRow";

type Params = { params: Promise<{ slug: string }> };

// ISR must be able to rebuild an invalidated article after an owner save.
// The server checks publishedPosts() again for both page content and metadata.
// Unknown and scheduled slugs never receive the article or campaign data.
export const dynamic = 'force-static';
export const revalidate = 60;

/** हर post अपने URL पर बनती है — इसीलिए Google इन्हें अलग page मान सकता है। */
export function generateStaticParams() {
  return publishedPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = publishedPosts().find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    authors: [{ name: shop.authorName }],
    description: post.excerpt,
    alternates: { canonical: `/posts/${post.slug}` },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images: [post.image] },
    openGraph: {
      type: "article",
      ...(post.topics?.length ? { tags: post.topics } : {}),
      title: post.title,
      description: post.excerpt,
      url: `/posts/${post.slug}`,
      publishedTime: post.publishAt ?? post.dateISO,
      modifiedTime: post.updatedISO ?? post.publishAt ?? post.dateISO,
      images: [{ url: post.image, width: post.imageW, height: post.imageH, alt: post.alt }],
    },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const all = publishedPosts();
  const post = all.find((p) => p.slug === slug);
  if (!post) notFound();

  const campaignId: CampaignId | undefined = slug.startsWith("redmi-17c-") ? "redmi" : slug === "vivo-v80-prebooking-offers-specifications-faridabad" ? "vivo" : slug.startsWith("oppo-f35-") ? "oppo" : undefined;
  const campaign = campaignId ? (await publicCampaigns()).items[campaignId] : undefined;
  const birthday = slug === birthdayPost.slug;
  const newYear = slug === newYear2027Post.slug;
  const isPriceGuide = slug === "mobile-laptop-ssd-memory-card-price-rise-india";
  const tribute = slug === vivoTributePost.slug;
  const preview = phonePreviews.find(item => item.articleSlug === slug);
  const archive = post.launchArchive;
  const enquiry = archive
    ? modelEnquiry(archive.model)
    : `${shop.phone.whatsapp}?text=${encodeURIComponent(`नमस्ते Mobile World! मुझे "${post.title}" के बारे में पूछना है।`)}`;
  // Keep related reading bounded as the archive grows. Prefer contextual links.
  const related = all.filter((p) => p.slug !== post.slug && !p.launchArchive);
  const score = (p: typeof post) => post.body.includes('href="/posts/' + p.slug + '"') ? 2 : p.kicker === post.kicker ? 1 : 0;
  const others = related.sort((a, b) => score(b) - score(a)).slice(0, 3);

  // Post ठीक किस वक़्त डाली गई — जहाँ `publishAt` लिखा है वहाँ से।
  const time = publishTimeLabel(post.publishAt);
  const sameDayUpdate = isPriceGuide && post.updatedISO?.startsWith(post.dateISO) ? publishTimeLabel(post.updatedISO) : undefined;

  // Article ke apne <h2 id="..."> se TOC बन जाती है — दोबारा list लिखने की
  // ज़रूरत नहीं, इसलिए heading बदलने पर TOC अपने आप सही रहती है।
  /**
   * TOC heading के अपने `<h2 id="">` से बनती है।
   *
   * Heading के अंदर अब गिनती वाला chip भी होता है (`<span class="hn">01</span>`)।
   * उसे **पूरा** हटाया जाता है, सिर्फ़ tag नहीं — क्योंकि TOC अपनी गिनती ख़ुद
   * दिखाती है, वरना list में "01" दो बार आता ("0101 Battery…")। बाक़ी tag
   * हटाते वक़्त उनकी जगह एक space रखा जाता है, ताकि शब्द आपस में चिपकें नहीं।
   */
  const toc: TocItem[] = [...post.body.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)]
    .map((m) => ({
      id: m[1],
      label: m[2]
        .replace(/<span class="hn">[\s\S]*?<\/span>/g, "")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim(),
    }));

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    ...(tribute ? { video: {
      "@type": "VideoObject", name: post.title, description: post.excerpt,
      thumbnailUrl: shop.siteUrl + "/images/" + slug + ".webp",
      contentUrl: shop.siteUrl + "/videos/" + slug + ".mp4",
      uploadDate: post.dateISO, duration: "PT2M5.613S",
    } } : {}),
    ...(post.topics?.length ? { keywords: post.topics } : {}),
    description: post.excerpt,
    datePublished: post.publishAt ?? post.dateISO,
    dateModified: post.updatedISO ?? post.publishAt ?? post.dateISO,
    image: `${shop.siteUrl}${post.image}`,
    author: { "@type": "Person", name: shop.authorName },
    publisher: {
      "@type": "Organization", name: shop.name,
      logo: { "@type": "ImageObject", url: `${shop.siteUrl}/logo.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${shop.siteUrl}/posts/${post.slug}` },
  };

  return (
    <>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />

      <div className="readerwrap">
        <div className="wrap">
          <article className={birthday ? "reader " + styles.birthdayReader : "reader"} data-gift-story={slug === iphoneOffer.slug || undefined} data-product-guide={post.imageFit === "contain" ? "true" : undefined}>
            <Link className="btn btn-o btn-s rback" href="/posts">Tech Blog &amp; Guides पर वापस जाएँ</Link>

            {newYear ? <NewYearLetter /> : birthday ? <BirthdayLetter /> : tribute ? <VivoTribute /> : <>
            {(archive || campaign) && (
              <aside className="mw-offer-validity" role="note">
                <strong>{archive?.notice ?? "इस post में उस वक़्त की जानकारी है जब यह publish हुई थी।"}</strong>
                {campaign && !campaignIsLive(campaign) && <p>यह campaign अभी सक्रिय नहीं है।</p>}
                {campaign?.note && <p><b>दुकान का संदेश</b> — {campaign.note}</p>}
                <p>अपने model का stock और आज लागू होने वाली शर्तें दुकान से पूछिए।</p>
              </aside>
            )}
            <div className="rhead">
              <span className="k">{post.kicker}</span>
              <MotionHeading as="h1" className="rtitle">{post.title}</MotionHeading>
              {/* Ek nazar mein: kab likhi gayi, kitni der lagegi, kitne hisse
                  hain. Teeno gine hue hain — koi andaza nahi. */}
              <div className="rmeta">
                <span className="rmeta-p">
                  <IconCal /><time dateTime={post.publishAt ?? post.dateISO}>{post.date}</time>
                </span>
                {post.updatedISO && <span className="rmeta-p">{sameDayUpdate ? "अपडेट" : "Update"} · <time dateTime={post.updatedISO}>{sameDayUpdate ?? new Date(post.updatedISO).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric' })}</time></span>}
                {time && !sameDayUpdate && <>
                  <i aria-hidden="true" />
                  <span className="rmeta-p"><IconClock />{time}</span>
                </>}
                <i aria-hidden="true" />
                <span className="rmeta-p"><IconList />{toc.length} हिस्से</span>
              </div>
            </div>

            {isPriceGuide ? (
              <figure className={priceGuide.tree} id="price-tree">
                <nav aria-label="चित्र में दिखाए गए पड़ाव">
                  <a href="#chip-companies">चिप कौन बनाता है?</a>
                  <a href="#nvidia-gh200">NVIDIA और AI</a>
                  <a href="#company-tree">सभी 22 Brands का पूरा चित्र ↓</a>
                </nav>
                <a href="/images/price-guide/company-chain.webp" target="_blank" rel="noopener noreferrer" aria-label="रेत से बिल तक का पूरा चित्र बड़े आकार में खोलें">
                  <img src="/images/price-guide/company-chain.webp" width="1440" height="5622" fetchPriority="high"
                    alt="Arm, Qualcomm और MediaTek से चिप डिज़ाइन समझिए। ASML की मशीनें, TSMC और Samsung Foundry का उत्पादन। Samsung Electronics, SK hynix, Micron, CXMT, YMTC और Kioxia की Memory के उदाहरण। NVIDIA के AI सिस्टम और Intel वाले Laptop में अलग माँग। सिलिका से Silicon और Wafer बनते हैं। DRAM से RAM और HBM, NAND से UFS, SSD और SD Card। चिप का सौदा, दूसरे पुर्ज़े, डॉलर, असेंबली, वितरण, टैक्स और छूट मिलकर बिल तय करते हैं।" />
                </a>
                <figcaption><a href="/images/price-guide/company-chain.webp" target="_blank" rel="noopener noreferrer">चित्र बड़ा करें ↗</a><a href="/images/price-guide/company-chain-full.webp" target="_blank" rel="noopener noreferrer">पूरी कड़ी खोलें ↗</a><a href="#brand-history">अपने Brand के दाम देखें ↓</a></figcaption>
              </figure>
            ) : preview ? <preview.Viewer id={preview.id} /> : <div className={post.heroVideo ? "rmedia rmedia-video" : "rmedia"}>
              {slug === iphoneOffer.slug ? (
                <GiftMotion alt={post.alt} active={offerPhase(new Date().getTime()) === "active"} />
              ) : post.image === rapCover ? (
                <a className="rap-video" href={officialRapUrl} target="_blank" rel="noopener noreferrer" aria-label="Mobile World का Official Rap YouTube पर चलाएँ">
                  <Image className="ph-img" src={post.image} alt={post.alt} width={post.imageW} height={post.imageH} preload sizes="(max-width:900px) 100vw, 900px" />
                </a>
              ) : post.gallery ? <div className="official-phone-gallery">{post.gallery.map((photo) => <Image key={photo.src} src={photo.src} alt={photo.alt} width={277} height={760} sizes="(max-width:767px) 27vw, 200px" preload />)}</div> : post.heroVideo ? (
                /* ⚠️ यह जान-बूझकर एक client component है। सीधा
                   `<video autoPlay>` लिखने पर browser `preload="none"` को
                   अनदेखा करके page खुलते ही पूरी file उतार लेता था (यहाँ
                   1.7 MB)। अब तस्वीर पहले दिखती है और video तभी आती है जब
                   यह हिस्सा पास आ जाए। */
                <AutoVideo src={post.heroVideo.src} srcSm={post.heroVideo.srcSm}
                  poster={post.heroVideo.poster} alt={post.alt}
                  width={post.imageW} height={post.imageH} />
              ) : (
                <Image className="ph-img" src={post.image} alt={post.alt}
                  width={post.imageW} height={post.imageH} priority
                  sizes="(max-width:900px) 100vw, 900px" />
              )}
            </div>}

            {slug === iphoneOffer.slug && <IphoneOffer placement="article" />}
            {slug === iphoneOffer.slug && <div className="htl-detail">
              <Image src="/images/hotline-plus-htl-3001.webp" alt="Hotline Plus HTL-3001 का चित्र" width={115} height={115}/>
              <div><strong>Hotline Plus HTL-3001</strong><span>Air Fryer · 5.5 L · 1500 W</span></div>
            </div>}
            {slug === "ram-kya-hai-phone-memory" && <div id="ram-demo" style={{ scrollMarginTop: 112 }}><RamDemo /></div>}
            {slug === "rom-kya-hai-phone-storage" && <div id="video-calculator" style={{ scrollMarginTop: 112 }}><StorageCalculator /></div>}
            {isPriceGuide ? (
              <div className="afaq">
                <details>
                  <summary>सीधे अपने सवाल पर जाएँ · {toc.length} हिस्से</summary>
                  <TableOfContents items={toc} />
                </details>
              </div>
            ) : <TableOfContents items={toc} />}

            <div className={isPriceGuide ? `rbody ${priceGuide.story}` : "rbody"} dangerouslySetInnerHTML={{ __html: post.body }} />
            {isPriceGuide && <div id="price-compare" style={{ scrollMarginTop: 112 }}><PriceCompare /></div>}

            <div className="rcta">
              <b>{archive ? `${archive.model} की आज की उपलब्धता पूछें` : "इस post के बारे में कुछ पूछना है?"}</b>
              <p>{archive ? "अपना पसंदीदा colour और RAM बताइए।" : "दुकान को message कीजिए — जवाब सीधे counter से मिलेगा।"}</p>
              <div className="btns">
                <a className="btn btn-w" href={enquiry} target="_blank" rel="noopener">
                  <IconWhatsApp /> WhatsApp पर पूछिए
                </a>
                <a className="btn btn-o" href={shop.phone.tel}><IconPhone /> {shop.phone.display}</a>
              </div>
            </div>

            </>}
            <p data-post-signature="" style={{ margin: "28px auto 14px", textAlign: "center", lineHeight: 1.55, fontSize: "clamp(15px, 3.8vw, 17px)", textWrap: "balance" }}>
              <strong style={{ display: "block" }}>Mobile World</strong>
              आपकी अपनी Best Mobile Shop in Faridabad
            </p>
            <ShareRow title={post.title} url={`${shop.siteUrl}/posts/${post.slug}`} />

            {/* Owner ने 7 Sep 2026 को यह क्रम तय किया: post का content ख़त्म →
                पता और सारे buttons → लेखक का नाम → उसके बाद बाक़ी posts के
                सुझाव। यानी पढ़ने वाला जहाँ रुकता है, वहीं दुकान तक पहुँचने का
                रास्ता मिल जाता है — नीचे तक scroll नहीं करना पड़ता। */}
            <PageFoot />
            <Byline date={post.date} dateISO={post.dateISO} time={time} />

            {!birthday && !newYear && <>
            <div className="shead" style={{ marginTop: 26 }}><MotionHeading as="h2">ये posts भी पढ़िए</MotionHeading></div>
            <div className="posts">
              {others.map((p) => (
                <Link className="post" key={p.slug} href={`/posts/${p.slug}`}>
                  <div className="m">
                    <Image src={p.image} alt={p.alt} width={p.imageW} height={p.imageH}
                      sizes="(max-width:700px) 100vw, 33vw" />
                  </div>
                  <div className="b">
                    <span className="k">{p.kicker}<em>{p.date}</em></span>
                    <h3>{p.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
            </>}
          </article>
        </div>
      </div>
    </>
  );
}
