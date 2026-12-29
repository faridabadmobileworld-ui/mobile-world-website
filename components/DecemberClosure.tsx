import Link from "next/link";
import { BirthdayWindow } from "./BirthdayWindow";
import { YearTurnCalendar } from "./YearTurnCalendar";
import { IconArrow, IconCal } from "./Icons";
import styles from "./DecemberClosure.module.css";

// One notice in Faridabad time. The recurring last-day rule stays in the store calendar.
const start = Date.parse("2026-12-29T00:00:00+05:30");
const end = Date.parse("2027-01-01T00:00:00+05:30");

export function DecemberClosure({ now = new Date().getTime() }: { now?: number }) {
  if (now < start || now >= end) return null;
  return (
    <BirthdayWindow until={end}>
      <aside className="wrap" id="december-closure" aria-label="मासिक छुट्टी की सूचना" data-motion="off">
        <details className="mw-notice-detail">
          <summary><IconCal /><span>31 दिसंबर को दुकान बंद रहेगी। <b>1 जनवरी को सुबह 10 बजे खुलेगी।</b></span><span className="mw-more">विवरण</span></summary>
          <div className={styles.notice}>
          <YearTurnCalendar />
          <div className={styles.copy}>
            <span className={styles.kicker}>मासिक छुट्टी की सूचना</span>
            <strong><time dateTime="2026-12-31">गुरुवार, 31 दिसंबर 2026</time> को Mobile World पूरे दिन बंद रहेगा।</strong>
            <p>मासिक छुट्टी के बाद दुकान <time dateTime="2027-01-01T10:00:00+05:30">शुक्रवार, 1 जनवरी 2027 को सुबह 10 बजे</time> फिर खुलेगी।</p>
          </div>
          <Link href="/visit" className={styles.visit}>पता और समय देखें <IconArrow /></Link>
          </div>
        </details>
      </aside>
    </BirthdayWindow>
  );
}
