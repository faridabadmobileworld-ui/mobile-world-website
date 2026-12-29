"use client";

import { useEffect, useRef, useState } from "react";
import stories from "@/data/googleStories.json";
import { IconArrow, IconPin, IconSearch } from "./Icons";
import s from "./GoogleStories.module.css";

type Story = { url: string; title?: string; tags: string[] };
const entries: Story[] = stories;
const topics = [
  { label: "सभी", tags: [] },
  { label: "Deals", tags: ["ख़रीदारी की डील", "ऑफ़र", "क़ीमत", "छूट"] },
  { label: "टीम", tags: ["दुकान की टीम", "स्टाफ़ का व्यवहार", "स्टाफ़ की मदद"] },
  { label: "सर्विस", tags: ["दुकान की सर्विस"] },
  { label: "Finance", tags: ["फ़ाइनेंस"] },
];
const brands = [...new Set(entries.flatMap(item => item.tags).filter(tag => /^[a-z]/i.test(tag)))]
  .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase(), "en"));

function matches(story: Story, topic: number, brand: string) {
  return (!topic || topics[topic].tags.some(tag => story.tags.includes(tag)))
    && (!brand || story.tags.includes(brand));
}

function searchable(text: string) {
  return text.normalize("NFD").toLowerCase().replace(/\u093c/g, "").replace(/[^\p{L}\p{N}\p{M}]+/gu, "");
}

export function GoogleStories() {
  const [topic, setTopic] = useState(0);
  const [brand, setBrand] = useState("");
  const [query, setQuery] = useState("");
  const pane = useRef<HTMLDivElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  const words = query.trim().split(/\s+/).map(searchable);
  const results = entries.filter(story => {
    if (!matches(story, topic, brand)) return false;
    const terms = searchable([story.title, ...story.tags].join(" "));
    return words.every(word => terms.includes(word));
  });

  useEffect(() => {
    const list = pane.current!;
    const nav = controls.current!;
    function update() {
      const max = list.scrollHeight - list.clientHeight;
      nav.hidden = max <= 1;
      nav.querySelector("button:first-child")?.setAttribute("aria-disabled", String(list.scrollTop < 1));
      nav.querySelector("button:last-child")?.setAttribute("aria-disabled", String(list.scrollTop >= max - 1));
      nav.style.setProperty("--read", String(Math.min(1, (list.scrollTop + list.clientHeight) / list.scrollHeight)));
    }
    list.scrollTop = 0;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(list);
    observer.observe(list.firstElementChild!);
    list.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, [topic, brand, query]);

  function page(next: boolean, keyboard: boolean) {
    const list = pane.current!;
    const { scrollTop: y, clientHeight: height } = list;
    if (next ? y + height >= list.scrollHeight - 1 : y < 1) return;
    const links = Array.from(list.querySelectorAll("a"));
    const target = next
      ? links.find(link => link.offsetTop > y + 1 && link.offsetTop + link.offsetHeight > y + height + 1)
      : links.find(link => link.offsetTop >= y - height && link.offsetTop < y - 1);
    const animate = !matchMedia("(prefers-reduced-motion: reduce)").matches
      && document.documentElement.dataset.festivalMotion !== "paused";
    list.scrollTo({ top: target?.offsetTop ?? (next ? list.scrollHeight : 0), behavior: animate && !keyboard ? "smooth" : "instant" });
    if (keyboard) target?.focus({ preventScroll: true });
  }

  return (
    <section className={s.explorer} aria-labelledby="review-topics" data-motion="off"
      onKeyDown={event => {
        // Keep the surrounding carousel from receiving the select's arrow keys.
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") event.stopPropagation();
      }}>
      <div className={s.heading}>
        <h2 id="review-topics">किस बारे में Reviews पढ़ना चाहेंगे?</h2>
        <span><IconPin /> पूरा Review Google Maps पर खुलेगा</span>
      </div>
      <div className={s.tools}>
        <div className={s.filters} role="group" aria-label="Review का विषय">
          {topics.map(({ label }, i) => (
            <button key={label} type="button" aria-pressed={topic === i} aria-controls="review-directory"
              disabled={!entries.some(story => matches(story, i, brand))}
              onClick={() => setTopic(i)}>{label}</button>
          ))}
        </div>
        <label className={s.search}>
          <IconSearch />
          <input type="search" value={query} placeholder="Model खोजिए" aria-label="Model या विषय से Reviews खोजिए"
            aria-controls="review-directory" onChange={event => setQuery(event.target.value)} />
        </label>
        <select className={s.brands} aria-label="Brand चुनिए" value={brand} aria-controls="review-directory"
          onChange={event => setBrand(event.target.value)}>
          <option value="">सभी Brands</option>
          {brands.map(name => (
            <option key={name} disabled={!entries.some(story => matches(story, topic, name))}>{name}</option>
          ))}
        </select>
      </div>
      <button className={s.skip} type="button" onClick={() => controls.current?.focus()}>Reviews के बाद जाएँ</button>
      <div className={s.pane} ref={pane} id="review-directory" role="region" aria-label="Google Maps पर ग्राहकों के Reviews" tabIndex={0}>
        <div className={s.rows}>
          {!results.length && <div className={s.empty} role="status">
            कोई Review नहीं मिला।
            <button type="button" onClick={() => {
              setQuery("");
              setTopic(0);
              setBrand("");
              pane.current?.focus();
            }}>सभी Reviews देखें</button>
          </div>}
          {results.map(({ url, title, tags }) => {
            const subject = title?.trim() || tags[0];
            const details = tags.filter(tag => !subject.toLowerCase().includes(tag.toLowerCase()));
            return (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer" className={s.entry}
                data-google-review="read" aria-label={[subject, ...details, "Google Maps पर पढ़िए"].join(" · ")}>
                <span>
                  <strong>{subject}</strong>
                  <small>{details.join(" · ") || "Google Maps पर पढ़िए"}</small>
                </span>
              </a>
            );
          })}
        </div>
      </div>
      <div className={s.controls} ref={controls} tabIndex={-1}>
        <button type="button" aria-controls="review-directory" onClick={event => page(false, !event.detail)}>
          <IconArrow size={17}/> पिछले Reviews
        </button>
        <div className={s.progress} aria-hidden="true" />
        <button type="button" aria-controls="review-directory" onClick={event => page(true, !event.detail)}>
          और Reviews <IconArrow size={17}/>
        </button>
      </div>
    </section>
  );
}
