"use client";

import { useState } from "react";
import styles from "./DecemberClosure.module.css";

export function YearTurnCalendar() {
  const [january, setJanuary] = useState(false);
  return (
    <button type="button" className={styles.calendar} data-january={january}
      aria-label={january ? "वापस देखें, 31 दिसंबर की छुट्टी" : "पन्ना पलटें, 1 जनवरी को दुकान खुलने का समय देखें"}
      onClick={() => setJanuary(value => !value)}>
      <span aria-hidden="true" className={styles.book}>
        <span className={styles.sheet}>
          <span>जनवरी 2027</span><b>1</b>शुक्रवार
        </span>
        <span className={styles.sheet + " " + styles.december}>
          <span>दिसंबर 2026</span><b>31</b>गुरुवार
        </span>
        <svg className={styles.stars} width="120" height="80" viewBox="0 0 120 80" fill="currentColor">
          <path d="M9 16q1 9 9 10-8 1-9 10-1-9-9-10 8-1 9-10M109 44q1 11 10 12-9 1-10 12-1-11-10-12 9-1 10-12"/>
          <circle cx="15" cy="47" r="2"/><circle cx="107" cy="36" r="2"/>
        </svg>
      </span>
      <span className={styles.hint} aria-hidden="true">
        {january ? "वापस देखें" : "पन्ना पलटें"}
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 13V9a5 5 0 0 1 5-5h7M11 1l3 3-3 3" />
        </svg>
      </span>
      <span role="status" className="sr">{january ? "नया साल मुबारक! शुक्रवार, 1 जनवरी 2027 को सुबह 10 बजे दुकान खुलेगी।" : "गुरुवार, 31 दिसंबर 2026 को दुकान बंद रहेगी।"}</span>
    </button>
  );
}
