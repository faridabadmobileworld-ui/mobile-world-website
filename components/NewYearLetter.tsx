import Link from "next/link";
import { newYear2027Post as greeting } from "@/data/newYear2027Post";
import { AutoVideo } from "./AutoVideo";
import { IconArrow } from "./Icons";
import style from "./NewYearLetter.module.css";

function Card() {
  return <div className={style.art}>
    <AutoVideo src={greeting.heroVideo!.src} poster={greeting.image}
      width={greeting.imageW} height={greeting.imageH} alt={greeting.alt} />
  </div>;
}

export function NewYearSpotlight() {
  return <section className="ny27-home wrap" id="season-2027" aria-labelledby="greeting-title" data-motion="off">
    <div className={style.feature}>
      <Card />
      <div className={style.copy}>
        <p className={style.dateline}>Mobile World <span aria-hidden="true">✦</span> 1 जनवरी 2027</p>
        <h2 id="greeting-title">नए साल की पहली दुआ <em>आप सबके नाम।</em></h2>
        <p className={style.wish}>आपकी Gallery अपनों की मुस्कुराती Photos से भरी रहे और उन्हें साथ बैठकर देखने की फुर्सत भी खूब मिले।</p>
        <p className={style.thanks}>हमारे ग्राहकों के प्यार और भरोसे के लिए, हमारी पूरी Team के साथ और मेहनत के लिए, दिल से शुक्रिया।</p>
        <Link href={`/posts/${greeting.slug}`} className={style.read}>हमारी चिट्ठी पढ़िए <IconArrow /></Link>
      </div>
    </div>
  </section>;
}

export function NewYearLetter() {
  return <div className="ny27-letter" data-motion="off">
    <header className={style.mast}>
      <p className={style.dateline}>Jawahar Colony <span aria-hidden="true">✦</span> {greeting.date}</p>
      <h1>{greeting.title}</h1>
    </header>
    <Card />
    <div className={style.message} dangerouslySetInnerHTML={{ __html: greeting.body }} />
    <div className={style.actions}>
      <a href="/images/mw-dil-se-2027.gif" download="MobileWorld-NewYear-2027.gif">New Year GIF Save करें</a>
      <a href={greeting.heroVideo!.src} download="MobileWorld-NewYear-2027.mp4">Video Save करें</a>
    </div>
  </div>;
}
