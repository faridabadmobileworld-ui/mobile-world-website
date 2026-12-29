"use client";

import Image from "next/image";
import { useState } from "react";
import s from "./RamDemo.module.css";

const stations = [
  { dish: "पराठा", image: "/images/ram-paratha-orbit.webp", alt: "RAM Chip पर चकला और बेलन, उनके ऊपर हवा में पराठा और मक्खन" },
  { dish: "सैंडविच", image: "/images/ram-sandwich-orbit.webp", alt: "RAM Chip के ऊपर हवा में ब्रेड, चटनी, टमाटर और खीरे की परतें" },
];

function Kitchen({ large, sandwich }: { large: boolean; sandwich: boolean }) {
  return (
    <div className={s.bench} data-large={large}>
      {stations.map(({ dish, image, alt }, index) => {
        const active = index === Number(sandwich);
        return (
          <figure className={s.station} key={image} data-active={active} hidden={!large && !active}>
            <Image src={image} alt={alt} width={900} height={900}
              sizes={large ? "(max-width: 840px) 44vw, 380px" : "(max-width: 650px) 280px, 390px"} />
            <figcaption>
              <strong>{dish}</strong>
              <span>{active ? "अभी बना रहे हैं" : "सामान तैयार है"}</span>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

export function RamDemo() {
  const [large, setLarge] = useState(false);
  const [sandwich, setSandwich] = useState(false);
  const [changed, setChanged] = useState(false);
  const lesson = large
    ? (sandwich ? "सैंडविच बन रहा है। चकला भी यहीं है, अब उसे फिर से नहीं लाना पड़ेगा।" : "पराठा बेलिए। पास में सैंडविच का सामान भी तैयार है।")
    : !changed
      ? "चकला और बेलन मेज़ पर हैं। अब सैंडविच का सामान कहाँ रखेंगे?"
      : sandwich
        ? "ब्रेड रखने के लिए चकला हटाना पड़ा। फिर पराठा बनाना हो तो?"
        : "चकला फिर से निकालना पड़ा। जैसे वापस आने पर कोई App दोबारा लोड हो।";
  return (
    <section className={s.demo} aria-label="रसोई में RAM का Demo">
      <div className={s.controls}>
        <strong>RAM की रसोई</strong>
        <div role="group" aria-label="मेज़ का आकार चुनिए">
          <button type="button" aria-pressed={!large} onClick={() => setLarge(false)}>छोटी मेज़</button>
          <button type="button" aria-pressed={large} onClick={() => setLarge(true)}>बड़ी मेज़</button>
        </div>
      </div>
      <Kitchen large={large} sandwich={sandwich}/>
      <div className={s.action}>
        <p role="status" aria-atomic="true">{lesson}</p>
        <button type="button" onClick={() => { setChanged(true); setSandwich(value => !value); }}>
          <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h17l-4-4m5 12H4l4 4"/>
          </svg>
          {sandwich ? "अब पराठा बनाइए" : "अब सैंडविच बनाइए"}
        </button>
      </div>
      <p className={s.note}><b>मेज़ यानी RAM।</b> मेज़ बड़ी कर भी दें, तो उसी Chef का पराठा उतनी ही देर में सिकेगा।</p>
    </section>
  );
}
