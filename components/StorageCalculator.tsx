"use client";

import { useId, useState } from "react";
import s from "./StorageCalculator.module.css";

const fields = [
  { label: "एक मिनट का Video", unit: "MB", max: 100000, initial: "100" },
  { label: "हर महीने की रिकॉर्डिंग", unit: "मिनट", max: 44640, initial: "45" },
  { label: "कितने महीने रखेंगे?", unit: "महीने", max: 120, initial: "12" },
];
const initial = fields.map(field => field.initial);
const number = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });
const totalMB = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 4 });
const gb = (n: number) => n > 0 && n < 0.01 ? "0.01 GB से कम" : number.format(n) + " GB";

function parseEntry(raw: string, i: number) {
  const value = raw.trim().replace(/[०-९]/g, d => String(d.charCodeAt(0) - 2406));
  if (!(i === 2 ? /^\d+$/ : /^(?:\d+\.?\d{0,2}|\.\d{1,2})$/).test(value)) return null;
  const n = Number(value);
  return n > 0 && n <= fields[i].max ? n : null;
}

export function StorageCalculator() {
  const prefix = useId();
  const [values, setValues] = useState(initial);
  const entries = values.map(parseEntry);
  const [mb, minutes, months] = entries;
  // The three inputs allow at most two decimal places, two places and an integer.
  const sizeMB = mb !== null && minutes !== null && months !== null
    ? Math.round(mb * 100) * Math.round(minutes * 100) * months / 10000 : null;
  const total = sizeMB !== null ? sizeMB / 1000 : null;

  return (
    <section className={s.box} aria-labelledby={prefix + "-label"}>
      <div className={s.top}>
        <svg aria-hidden="true" width="36" height="36" viewBox="0 0 36 36" fill="none">
          <rect width="36" height="36" rx="11" fill="#FFD37D" />
          <rect x="7" y="11" width="15" height="14" rx="3" fill="#542132" />
          <path d="M24 15l5-3v12l-5-3z" fill="#542132" />
          <circle cx="12" cy="15" r="1.6" fill="#FFD37D" />
        </svg>
        <strong id={prefix + "-label"}>आपके Videos को कितनी जगह चाहिए?</strong>
      </div>
      <p>Gallery में एक मिनट के Video की Details देखिए। नीचे दिए उदाहरण में अपने आँकड़े डालकर देखिए।</p>
      <div className={s.inputs}>
        {fields.map((field, i) => {
          const invalid = entries[i] === null;
          const id = prefix + "-" + i;
          return <div key={field.unit}>
            <label htmlFor={id}>{field.label}</label>
            <div className={s.entry}>
              <input id={id} type="text" inputMode={i === 2 ? "numeric" : "decimal"}
                autoComplete="off" spellCheck={false} value={values[i]}
                aria-invalid={invalid} aria-describedby={id + "-unit" + (invalid ? " " + id + "-error" : "")}
                onChange={e => {
                  const next = e.currentTarget.value;
                  setValues(old => old.map((v, j) => i === j ? next : v));
                }} />
              <span id={id + "-unit"}>{field.unit}</span>
            </div>
            {invalid && <small className={s.error} id={id + "-error"}>
              {i === 2 ? "1 से 120 तक पूरे महीने लिखें।" : "0.01 से " + number.format(field.max) + " तक लिखें। दशमलव के बाद दो अंक तक।"}
            </small>}
          </div>;
        })}
      </div>
      <div className={s.result}>
        <div role="status" aria-atomic="true">
          {total !== null && sizeMB !== null && mb !== null && minutes !== null && months !== null ? <>
            <span>{months === 1 ? "एक महीने" : months + " महीनों"} में सिर्फ़ Videos के लिए लगभग</span>
            <strong>{gb(total)}</strong>
            <span>{number.format(mb)} MB/मिनट × {number.format(minutes)} मिनट/माह × {months} माह = {totalMB.format(sizeMB)} MB</span>
          </> : <span>हिसाब देखने के लिए ऊपर तीनों जगह सही संख्या भरिए।</span>}
        </div>
        {total !== null && <div className={s.bars}>
          {[128, 256, 512].map(size => {
            const percent = total * 100 / size;
            const ratio = total > size ? "जगह कम" : percent < 1 ? "1% से कम" : percent > 99 && percent < 100 ? "99% से ज़्यादा" : Math.round(percent) + "%";
            return <div className={s.line} key={size}>
              <span>{size} GB</span>
              <div className={s.track} aria-hidden="true"><i style={{ width: Math.min(percent, 100) + "%" }} /></div>
              <span>{ratio}</span>
            </div>;
          })}
        </div>}
      </div>
      <div className={s.note}>
        <small>हर पट्टी कुल Storage का अनुमानित इस्तेमाल दिखाती है। 1 GB = 1,000 MB। System, Apps और Photos के लिए अलग जगह रखिए।</small>
        <button type="button" onClick={() => setValues(initial)}>उदाहरण फिर देखें</button>
      </div>
    </section>
  );
}
