"use client";

import { useEffect, useRef, useState } from "react";
import { reviewShare, type ReviewPick } from "@/data/reviewPicks";
import { IconCheck, IconLink, IconShare, IconWhatsApp } from "./Icons";
import s from "./ReviewSlides.module.css";

export function ReviewShare({ review, duplicate = false }: { review?: ReviewPick; duplicate?: boolean }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const { title, text, url, whatsapp } = reviewShare(review);
  const subject = review ? `${review.name} का Review` : "Reviews और Ratings";
  const tabIndex = duplicate ? -1 : 0;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("यह Link कॉपी करें", url);
    }
  }

  async function share() {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    await copyLink();
  }

  return (
    <div className={s.share} data-review-share="" role="group" aria-label={subject}>
      <a href={whatsapp}
        className={s.whatsapp} tabIndex={tabIndex} target="_blank" rel="noopener noreferrer"
        aria-label={subject + " WhatsApp पर भेजें"}>
        <IconWhatsApp size={19} /> WhatsApp
      </a>
      <button type="button" data-share="" tabIndex={tabIndex} onClick={share}
        aria-label={subject + " Share करें"} title="Share करें">
        <IconShare /><span>Share</span>
      </button>
      <button type="button" data-copy="" tabIndex={tabIndex} onClick={copyLink}
        aria-label={subject + " का Link कॉपी करें"} title="Link कॉपी करें">
        {copied ? <IconCheck /> : <IconLink />}<span>Copy link</span>
      </button>
      <span className={s.notice} role="status">{copied ? "Link कॉपी हो गया" : ""}</span>
    </div>
  );
}
