"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { googlePlaceId, readReviewsUrl } from "@/data/shop";
import s from "./ReviewSlides.module.css";

// Only set a browser key restricted to the store's domains and Maps/Places UI.
// Google renders and attributes the reviews. No feed is copied or stored here.
const browserKey = process.env.NEXT_PUBLIC_GOOGLE_PLACES_UI_KEY?.trim();

function PlacesPanel({ apiKey }: { apiKey: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    if (state !== "loading") return;
    const timeout = window.setTimeout(() => setState("failed"), 18000);
    return () => window.clearTimeout(timeout);
  }, [state]);

  function mount() {
    if (!host.current || host.current.childElementCount) return;
    const details = document.createElement("gmp-advanced-place-details");
    const request = document.createElement("gmp-place-details-place-request");
    request.setAttribute("place", "places/" + googlePlaceId);
    const reviews = document.createElement("gmp-place-reviews");
    reviews.setAttribute("rank-preference", "newest");
    details.addEventListener("gmp-load", () => setState("ready"), { once: true });
    details.addEventListener("gmp-error", () => setState("failed"), { once: true });
    details.append(request, document.createElement("gmp-place-name"), document.createElement("gmp-place-rating"),
      reviews, document.createElement("gmp-place-attribution"));
    host.current.append(details);
  }

  if (state === "failed") {
    return <a className={s.back} href={readReviewsUrl} target="_blank" rel="noopener noreferrer" data-google-review="read">
      Reviews यहाँ नहीं खुल सके। Google पर पढ़ें ↗
    </a>;
  }
  return <>
    <Script src={"https://maps.googleapis.com/maps/api/js?libraries=places&v=weekly&key=" + encodeURIComponent(apiKey)}
      onReady={mount} onError={() => setState("failed")} />
    {state === "loading" && <p role="status">Google से Reviews आ रहे हैं…</p>}
    <div ref={host} />
  </>;
}

export function GoogleReviews() {
  const [open, setOpen] = useState(false);
  if (!browserKey) return null;
  return <div className={s.places} data-places="">
    <button type="button" className={s.back} aria-expanded={open} aria-controls="places-reviews"
      onClick={() => setOpen(!open)}>
      {open ? "Google Reviews बंद करें" : "Google से नए Reviews यहाँ पढ़ें"}
    </button>
    <div id="places-reviews" hidden={!open}>{open && <PlacesPanel apiKey={browserKey} />}</div>
  </div>;
}
