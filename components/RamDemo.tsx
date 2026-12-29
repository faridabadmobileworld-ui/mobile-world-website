"use client";

import { useState } from "react";
import s from "./RamDemo.module.css";

function Kitchen({ large, sandwich }: { large: boolean; sandwich: boolean }) {
  return (
    <svg className={s.scene} viewBox="0 0 420 164" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path fill="#ffe8bd" d="M24 137Q102 42 184 73T312 69T403 137Z"/>
      <ellipse cx="217" cy="151" rx="195" ry="9" fill="#f7dfbc"/>
      {/* A shelf and a pair of spice jars */}
      <g stroke="#86461e" strokeWidth="2">
        <rect x="28" y="39" width="80" height="5" rx="2.5" fill="#ce7439"/>
        <rect x="37" y="19" width="17" height="20" rx="4" fill="#fff"/>
        <path d="M41 28h9v7h-9z" fill="#fea52a" stroke="#fea52a"/>
        <rect x="36" y="15" width="19" height="5" rx="2" fill="#326d5c"/>
        <rect x="60" y="24" width="17" height="15" rx="4" fill="#fff"/>
        <path d="M64 31h9v4h-9z" fill="#d6472f" stroke="#d6472f"/>
        <rect x="59" y="20" width="19" height="5" rx="2" fill="#326d5c"/>
        <path d="M92 39c-2-7-12-12-5-15q10-2 5 15Zm0 0q0-20 11-15 5 6-11 15Z" fill="#40a582" stroke="#19644d"/>
      </g>
      {/* Cook and apron */}
      <g transform="translate(210 0)" stroke="#48291f" strokeWidth="2.5">
        <path d="M-50 99q5-38 50-37t50 37" fill="#fff"/>
        <path d="M-20 67v14h40V67l8 4 4 28h-64l4-28z" fill="#247464"/>
        <path d="M-11 65v7q10 10 22 0v-7" fill="#df8958"/>
        <path d="M-24 37q-10-5-11 4-1 9 11 10M24 37q10-5 11 4 1 9-11 10" fill="#f49b66"/>
        <rect x="-27" y="17" width="54" height="52" rx="23" fill="#ffb579"/>
        <path d="M-17 38l6-2M17 38l-6-2M-13 43v3m26-3v3" strokeWidth="3"/>
        <path d="M-6 59q6 6 12 0" />
        <path d="M0 52q-4-5-10-1t-10 0q4 12 20 4 16 8 20-4-4 4-10 0t-10 1Z" fill="#48291f" stroke="none"/>
        <path d="M-25 30v-5c-17-1-13-24 4-19q5 1 8 5c3-13 22-13 27 0 14-14 32 8 12 14v5Z" fill="#fff"/>
        <path d="M-23 24h42m-31-7v5m13-9v9m12-5v5" stroke="#d9cbc0"/>
      </g>
      <g className={s.bench} style={{ transform: large ? "scaleX(1)" : "scaleX(.55)" }} stroke="#74391f" strokeWidth="2.5">
        <path d="M49 124h18l-4 29H49zm303 0h19v29h-14Z" fill="#ad5631"/>
        <path d="M40 121h340v15H40z" fill="#cc713c"/>
        <path d="M22 115l28-20h320l28 20v8H22Z" fill="#f0a650"/>
        <path d="M23 115h374" stroke="#8c4822"/>
        <path d="M62 110h23m238-8h34m-11 6h26m-282 2h12" stroke="#d68335"/>
      </g>
      <g className={s.station} style={{ transform: 'translateX(' + (large ? 120 : 210) + 'px)', opacity: !large && sandwich ? 0 : 1 }}>
        <ellipse cx="0" cy="109" rx="64" ry="7" fill="#a54f20" opacity=".28"/>
        <g stroke="#763d20" strokeWidth="2.3">
          <ellipse cy="101" rx="52" ry="12" fill="#c06f37"/>
          <ellipse cy="96" rx="52" ry="12" fill="#fff0ca"/>
          <ellipse cy="94" rx="35" ry="9" fill="#f9bd53"/>
          <path d="M-18 94h2m25-3h4m8 6h1m-24-1h2m-9-6h1" stroke="#b26425" strokeWidth="3"/>
          <g transform="translate(-16 82) rotate(-8)">
            <rect x="-53" y="-4" width="106" height="8" rx="4" fill="#ba5f36"/>
            <rect x="-34" y="-8" width="68" height="16" rx="7" fill="#e59d5b"/>
          </g>
        </g>
      </g>
      <g className={s.station} style={{ transform: 'translateX(' + (large ? 300 : 210) + 'px)', opacity: !large && !sandwich ? 0 : 1 }}>
        <ellipse cy="109" rx="62" ry="7" fill="#a54f20" opacity=".28"/>
        <g stroke="#753c1d" strokeWidth="2.3">
          <ellipse cy="102" rx="55" ry="10" fill="#e7fff4"/>
          <path d="M-42 88 2 81l39 9-3 10-75 1Z" fill="#ffc163"/>
          <path d="M-41 91q-9-9 3-10h78q12 13-5 9-7 6-17 1t-18 1-17-2q-18 8-24 1Z" fill="#65b760"/>
          <path d="M-36 84h72" stroke="#df4932" strokeWidth="7"/>
          <path d="m-41 80 17-13h49l16 13-6 6h-70Z" fill="#ffd791"/>
          <path d="m-26 77 8-7m7 7 8-7m7 7 8-7m7 7 6-5" stroke="#cd7f38"/>
        </g>
      </g>
      <g className={s.marker} style={{ transform: 'translateX(' + (large ? (sandwich ? 300 : 120) : 210) + 'px)' }}>
        <rect x="-45" y="121" width="90" height="26" rx="13" fill="#124d44"/>
        <text x="0" y="139" fontSize="15" fontWeight="700" fill="#fff" textAnchor="middle">{sandwich ? "सैंडविच" : "पराठा"}</text>
      </g>
    </svg>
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
