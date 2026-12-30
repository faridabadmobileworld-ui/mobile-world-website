"use client";

import { useState, useSyncExternalStore } from "react";
import type { Shop } from "@/data/shop";
import { IconArrow, IconCal, IconClock } from "@/components/Icons";
import { clock, visitDays, visitFile } from "./visit-calendar";
import styles from "./visit.module.css";

type Plan = {
  hours: Shop["openingHours"];
  closure: Shop["monthlyClosure"];
  store: string;
  address: string;
  maps: string;
};

function subscribe(refresh: () => void) {
  let id: number;
  function tick() {
    window.clearTimeout(id);
    if (!document.hidden) {
      refresh();
      id = window.setTimeout(tick, 60_020 - Date.now() % 60_000);
    }
  }
  tick();
  document.addEventListener("visibilitychange", tick);
  window.addEventListener("pageshow", tick);
  return () => {
    window.clearTimeout(id);
    document.removeEventListener("visibilitychange", tick);
    window.removeEventListener("pageshow", tick);
  };
}

const minute = () => Math.floor(Date.now() / 60_000) * 60_000;
const prerender = () => 0;

export function VisitPlanner({ hours, closure, store, address, maps }: Plan) {
  const now = useSyncExternalStore(subscribe, minute, prerender);
  const [date, setDate] = useState("");
  const [time, setTime] = useState(0);
  const [notice, setNotice] = useState("");
  const days = now ? visitDays(now, hours, closure) : [];
  const visible = days.slice(0, 7);
  const selected = visible.find(d => d.key === date) ?? visible[0];
  const next = selected && days.find(d => d.key > selected.key && d.working);
  const slot = selected?.slots.includes(time) ? time : selected?.slots[0];

  function pick(key: string) {
    setDate(key);
    setTime(0);
    setNotice("");
  }

  function download() {
    const stamp = Date.now();
    if (!slot || slot <= stamp) {
      setNotice("यह समय निकल गया है। कृपया नया समय चुनें।");
      return;
    }
    const file = visitFile(slot, stamp, store, address, maps);
    const url = URL.createObjectURL(new Blob([file], { type: "text/calendar;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "store-visit-" + selected.key + ".ics";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
    setNotice("डाउनलोड की गई .ics फ़ाइल खोलकर अपने Calendar में सेव करें।");
  }

  return <section id="visit-planner" className={styles.planner} aria-labelledby="visit-day" data-motion="off">
    <div className={styles.title}>
      <h2 id="visit-day">किस दिन आना है?</h2>
      <span><IconClock /> India · IST</span>
    </div>
    {!selected ? <>
      <p>सुबह 10 से रात 10 बजे तक। महीने की आख़िरी तारीख़ को छुट्टी रहती है।</p>
      <noscript>आने से पहले तारीख़ की पुष्टि के लिए ऊपर दिए नंबर पर Call करें।</noscript>
    </> : <>
      <div className={styles.days} role="group" aria-labelledby="visit-day">
        {visible.map(d => <button type="button" key={d.key}
          aria-label={`${d.today ? "आज, " : ""}${d.label}, ${d.working ? "दुकान का समय देखें" : "बंद"}`}
          aria-pressed={selected.key === d.key} data-closed={!d.working} onClick={() => pick(d.key)}>
          <span>{d.today ? "आज" : d.weekday}</span>
          <b>{d.number}</b>
          {!d.working && <small>बंद</small>}
        </button>)}
      </div>
      <div className={styles.status} role="status" aria-atomic="true">
        <strong>{selected.label} · {selected.last ? "मासिक छुट्टी" : !selected.working ? "समय की पुष्टि करें"
          : selected.ended ? "आज दुकान बंद हो चुकी है" : selected.active ? "अभी खुली है" : "खुलने का समय"}</strong>
        {selected.working && !selected.ended
          ? <span>{clock(selected.open)} – {clock(selected.close)}</span>
          : next && <span>{next.label} को {clock(next.open)} पर खुलेगी।</span>}
      </div>
      {slot ? <>
        <div className={styles.save}>
          <select aria-label="Calendar में किस समय का प्लान जोड़ें?" value={slot}
            onChange={event => { setTime(Number(event.target.value)); setNotice(""); }}>
            {selected.slots.map(t => <option key={t} value={t}>{clock(t)}</option>)}
          </select>
          <button type="button" onClick={download}><IconCal /> Calendar फ़ाइल लें</button>
        </div>
        <p className={styles.note} role="status">{notice || "आपके Calendar में 30 मिनट का निजी प्लान। दुकान में कोई booking नहीं होगी।"}</p>
      </> : next && <>
        {selected.active && <p>आज 30 मिनट या उससे कम समय बचा है।</p>}
        {visible.includes(next)
          ? <button className={styles.next} type="button" onClick={() => pick(next.key)}>
              {next.label} चुनें <IconArrow />
            </button>
          : <p>दूसरी तारीख़ देखने के लिए ऊपर दिन चुनें।</p>}
        <p className={styles.note}>हर महीने की आख़िरी तारीख़ को दुकान बंद रहती है।</p>
      </>}
    </>}
  </section>;
}
