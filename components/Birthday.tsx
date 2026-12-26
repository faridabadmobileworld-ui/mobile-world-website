import Image from "next/image";
import Link from "next/link";
import { birthdayPost as post, birthdayEnds, birthdayPath, birthdayStory, showBirthdayGreeting } from "@/data/birthdayPost";
import { BirthdayWindow } from "./BirthdayWindow";
import { IconArrow } from "./Icons";
import styles from "./Birthday.module.css";

function Portrait({ priority = false }: { priority?: boolean }) {
  return <Image src={post.image} alt={post.alt} width={post.imageW} height={post.imageH}
    sizes={priority ? "(max-width: 600px) 212px, 320px" : "96px"} preload={priority} />;
}

export function BirthdayFeature({ placement }: { placement: "home" | "posts" | "team" | "about" }) {
  const now = new Date().getTime();
  if (now < Date.parse(post.publishAt!)) return null;
  const home = placement === "home";
  const timed = home || placement === "posts";
  if (timed && !showBirthdayGreeting(now)) return null;
  const message = home ? (
    <Link href={birthdayPath} className={styles.banner} data-motion="off">
      <div className={styles.copy}>
        <span className={styles.label}>27 दिसंबर <i aria-hidden="true" /> Mobile World परिवार</span>
        <h2><em>Happy Birthday,</em> भैया!</h2>
        <p>हम सब आपको रोज़ ‘भैया’ कहकर बुलाते हैं। इस एक शब्द में हम सबका कितना प्यार और सम्मान है, आज आपसे कहना चाहते हैं।</p>
        <span className={styles.read}>Team की चिट्ठी पढ़िए <IconArrow /></span>
      </div>
      <div className={styles.art}>
        <span className={styles.star} aria-hidden="true">✦</span>
        <Portrait priority />
        <span className={styles.badge} title="AI की मदद से बनाया Portrait">AI</span>
      </div>
    </Link>
  ) : (
    <Link href={birthdayPath} className={styles.note} data-motion="off">
      <Portrait />
      <span><small>27 दिसंबर 2026 · हमारी Team की चिट्ठी</small>
      <strong>Happy Birthday, भैया!</strong></span>
      <span className={styles.more}>पूरी चिट्ठी पढ़िए <IconArrow /></span>
    </Link>
  );
  return timed ? <BirthdayWindow until={birthdayEnds}>{message}</BirthdayWindow> : message;
}

export function BirthdayLetter() {
  return <div className={styles.letter} data-motion="off">
    <div className={styles.head}>
      <time dateTime={post.dateISO}>{post.date} · Jawahar Colony, Faridabad</time>
      <h1><span>Happy Birthday, भैया!</span> पूरी Mobile World Team की ओर से</h1>
    </div>
    <div className={styles.paper}>
      <figure>
        <a href={post.image} aria-label="भैया का Birthday Portrait पूरा देखें"><Portrait priority /></a>
        <figcaption>Mobile World परिवार की ओर से <span>AI Art</span></figcaption>
      </figure>
      <div className={"rbody " + styles.message} dangerouslySetInnerHTML={{ __html: post.body }} />
    </div>
    <div className={styles.keepsake}>
      <a href={birthdayStory} aria-label="पूरा Birthday poster देखें">
        <Image src={birthdayStory} width={941} height={1672} alt="Mobile World की ओर से Birthday cake और भैया के साथ सुनहरा शुभकामना कार्ड" sizes="(max-width:550px) 110px, 164px" />
      </a>
      <div><small>Mobile World · Birthday Special</small>
        <h2>भैया के लिए दो Birthday Cards</h2>
        <p>हमारी Team की ये दोनों तस्वीरें AI की मदद से बनाई गई हैं। पसंद का Card अपने Phone में save कर लीजिए।</p>
        <div className={styles.links}>
          <a download href={birthdayStory}>Gold Poster डाउनलोड करें</a>
          <a download href={post.image}>Portrait डाउनलोड करें</a>
        </div>
      </div>
    </div>
  </div>;
}
