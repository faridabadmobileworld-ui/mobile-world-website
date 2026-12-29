"use client";

import { CompareIcon } from '@/components/commerce/CompareLink';
import { MotionHeading } from "@/components/MotionHeading";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { categoryHref } from "@/data/category-links";
import { shop, writeReviewUrl } from "@/data/shop";
import { artForCategory, whatsappGeneral } from "@/data/content";
import { sitePages } from "@/data/pages";
import { productMenu } from "@/data/menu";
import { primaryCategories } from "@/data/storefront";
import { Art } from "./ArtSprite";
import "./store-navigation.css";
import { IconMenu, IconSearch, IconPhone, IconWhatsApp, IconGrid, IconPin, IconArrow, IconHome } from "./Icons";
import { searchIn, type SearchEntry } from "@/data/search";

import { AskWhatsApp } from "./AskWhatsApp";
import { HeaderShopping, CartLink } from "./commerce/ShoppingControls";
import { onlineOrderingEnabled } from "@/lib/commerce/availability";

function inCatalog(path: string) {
  return path === "/products" || path.startsWith("/phones/") || path.startsWith("/products/") || path.startsWith("/catalog/");
}

export function SiteHeader({ searchIndex }: { searchIndex: SearchEntry[] }) {
  const [open, setOpen] = useState(false);
  // जिस page पर ग्राहक अभी है, पट्टी में वो अलग दिखे।
  const path = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const strip = useRef<HTMLDivElement>(null);

  // Reveal the active section on narrow screens without moving the page vertically.
  useEffect(() => {
    const el = strip.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const current = el.querySelector<HTMLElement>('[aria-current="page"]');
    if (!current) { el.scrollLeft = 0; return; }
    const item = current.getBoundingClientRect();
    const bar = el.getBoundingClientRect();
    if (item.left < bar.left + 10 || item.right > bar.right - 16) {
      el.scrollLeft += item.left - bar.left + (item.width - bar.width) / 2;
    }
  }, [path]);

  // Legacy editorial layouts use the actual header height for their media offsets.
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const sync = () =>
      document.documentElement.style.setProperty(
        "--hdr", `${Math.round(el.getBoundingClientRect().height)}px`,
      );
    sync();
    addEventListener("resize", sync, { passive: true });
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(sync) : null;
    ro?.observe(el);
    document.fonts?.ready.then(sync).catch(() => {});
    return () => { removeEventListener("resize", sync); ro?.disconnect(); };
  }, []);

  // Keep keyboard focus inside the open menu, then return it to the trigger.
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLButtonElement>(".drawer-close")?.focus());
    const keys = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); setOpen(false); }
      if (event.key !== "Tab") return;
      const elements = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href],button:not([tabindex="-1"]),input,summary,[tabindex="0"]',
      ) ?? []).filter((element) => element.getClientRects().length > 0 && !element.hasAttribute("disabled"));
      const first = elements[0], last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", keys);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", keys);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <header className="hdr shopping-header mw-head" ref={headerRef}>
        <div className="wrap">
          <button
            className="iconbtn" type="button" aria-haspopup="dialog" aria-label="Menu खोलिए"
            aria-expanded={open} aria-controls="drawer"
            onClick={() => setOpen(true)}
          ><IconMenu /></button>

          <Link className="logo" href="/">
            <i><Image src="/images/mobile-world-logo-8986c6f2.webp" alt="" width={240} height={240} sizes="44px" /></i><span>{shop.name}<small>{shop.tagline}</small></span>
          </Link>

          <SearchBox id="q-header" index={searchIndex} />

          <div className="hdr-a">
            {onlineOrderingEnabled && <HeaderShopping />}
            <a className="iconbtn callbtn" href={shop.phone.tel} aria-label={`दुकान को call कीजिए · ${shop.phone.display}`}>
              <IconPhone /><span className="lbl">{shop.phone.display}</span>
            </a>
            <a className="btn btn-w btn-s" href={whatsappGeneral} target="_blank" rel="noopener"
               aria-label="WhatsApp पर message कीजिए">
              <IconWhatsApp /> <span className="lbl">WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      <nav className="cstrip shopping-nav mw-nav" aria-label="Products और customer services">
        <div className="wrap" ref={strip}>
          <Link className="cs-pages" href="/products" aria-current={inCatalog(path) && path !== "/products/smartphones" ? "page" : undefined}><IconGrid /> सभी Products</Link>
          <Link href="/products/smartphones" aria-current={path === "/products/smartphones" ? "page" : undefined}>Mobiles</Link>
          <Link href="/offers" aria-current={path === "/offers" ? "page" : undefined}><span className="mw-offer-dot" aria-hidden="true" />Offers</Link>
          <Link href="/compare" prefetch={false} aria-current={path === "/compare" ? "page" : undefined}><CompareIcon/>Compare</Link>
          <Link href="/posts" aria-current={path.startsWith("/posts") ? "page" : undefined}>Tech Guides</Link>
          <Link href="/gallery" aria-current={path.startsWith("/gallery") ? "page" : undefined}>Gallery</Link>
          <Link href="/reviews" aria-current={path === "/reviews" ? "page" : undefined}>Reviews</Link>
          <Link className="shopping-nav-service" href="/finance" aria-current={path === "/finance" ? "page" : undefined}>EMI & Finance</Link>
          <Link href="/repairing" aria-current={path === "/repairing" ? "page" : undefined}>Repairing</Link>
          <a className="mw-rate" data-google-review="write" href={writeReviewUrl} target="_blank" rel="noopener noreferrer">Review लिखें ↗</a>
          <Link className="shopping-nav-visit" href="/visit" aria-current={path === "/visit" ? "page" : undefined}><IconPin /> दुकान पर आइए</Link>
        </div>
      </nav>

      <div className={`drawer shopping-drawer mw-menu${open ? " open" : ""}`} id="drawer" aria-hidden={!open} inert={!open}>
        <div className="veil" onClick={() => setOpen(false)} />
        <div className="panel" ref={dialogRef} role="dialog" aria-modal="true" aria-label="Mobile World menu">
          <button type="button" className="drawer-close" aria-label="Menu बंद कीजिए" onClick={() => setOpen(false)}>×</button>
          <Link className="logo" href="/" onClick={() => setOpen(false)}>
            <i><Image src="/images/mobile-world-logo-8986c6f2.webp" alt="" width={240} height={240} sizes="44px" /></i><span>{shop.name}<small>{shop.tagline}</small></span>
          </Link>

          <SearchBox id="q-drawer" index={searchIndex} onDone={() => setOpen(false)} />

          {/*
            दूसरी और तीसरी सीढ़ी — सामान।
            `<details>` से बनी है, इसलिए बिना JavaScript के भी खुलती-बंद होती
            है और Google को अंदर के सारे link पहले ही दिख जाते हैं।
          */}
          {onlineOrderingEnabled && (
            <nav className="ec-drawer-links" aria-label="आपकी shopping">
              {[["/cart","मेरा Cart"],["/favourites","Favourites"],["/cart#saved","Save for later"],["/orders","मेरे orders"]].map(([href,label]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
            </nav>
          )}
          <nav className="drawer-tools" aria-label="Offers और Products की तुलना">
            <Link href="/offers" aria-current={path === "/offers" ? "page" : undefined} onClick={() => setOpen(false)}>Offers <IconArrow /></Link>
            <Link href="/compare" onClick={() => setOpen(false)}>Compare करें <IconArrow /></Link>
          </nav>
          <a className="d" data-google-review="write" href={writeReviewUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Google पर Review लिखें ↗</a>
          <MotionHeading as="h2" className="dh">अपनी category चुनिए</MotionHeading>
          {productMenu.map((g) => (
            <details className="dsub" key={g.label} open>
              <summary>
                <i className="tone" aria-hidden="true">{g.emoji}</i>
                {g.label}
                <b aria-hidden="true" />
              </summary>
              <div className="dsub-in">
                {g.items.map((c) => (
                  <Link key={c.slug} className="d d3" href={c.href} onClick={() => setOpen(false)}>
                    <i className="pic">
                      <Art id={artForCategory(c.slug)} />
                    </i>
                    {c.label}
                  </Link>
                ))}
              </div>
            </details>
          ))}

          <MotionHeading as="h2" className="dh">हमारी Services</MotionHeading>
          {sitePages.filter((page) => ["/products", "/finance", "/returns", "/repairing", "/after-sales-support", "/visit", "/contact"].includes(page.href)).map((page) => (
            <Link className="d" key={page.href} href={page.href} aria-current={path === page.href ? "page" : undefined} onClick={() => setOpen(false)}>{page.label}</Link>
          ))}
          <MotionHeading as="h2" className="dh">Mobile World के बारे में</MotionHeading>
          {sitePages.filter((page) => ["/", "/about", "/reviews", "/team", "/gallery", "/posts", "/terms", "/privacy"].includes(page.href)).map((page) => (
            <Link className="d" key={page.href} href={page.href} aria-current={path === page.href ? "page" : undefined} onClick={() => setOpen(false)}>{page.label}</Link>
          ))}

          <div className="btns" style={{ marginTop: 18 }}>
            <a className="btn btn-w" href={whatsappGeneral} target="_blank" rel="noopener">
              <IconWhatsApp /> WhatsApp
            </a>
            <a className="btn btn-o" href={shop.phone.tel}><IconPhone /> Call</a>
          </div>
        </div>
      </div>
    </>
  );
}

/** Search सिर्फ़ browser में चलता है — कुछ भी कहीं भेजा नहीं जाता। */
/**
 * Header और drawer दोनों में अलग search controls हैं।
 *
 * `id` alag isliye chahiye ki ek hi page par do input hote hain, aur
 * label ka `htmlFor` sahi input se juda rehna chahiye.
 */
function SearchBox({ id, index, onDone }:
  { id: string; index: SearchEntry[]; onDone?: () => void }) {
  const [q, setQ] = useState("");
  // कौन सा नतीजा चुना हुआ है — तीर वाली key से बदलता है। -1 = कोई नहीं।
  const [sel, setSel] = useState(-1);
  const [shut, setShut] = useState(true);
  const router = useRouter();
  const box = useRef<HTMLDivElement>(null);

  // Shortcut stays out of editors, forms and modal dialogs.
  useEffect(() => {
    if (id !== "q-header") return;
    const find = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.altKey || e.ctrlKey || e.metaKey || e.isComposing || e.defaultPrevented) return;
      if (e.target instanceof Element && e.target.closest("input, textarea, select, [contenteditable]")) return;
      if (document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]:not([inert] *)')) return;
      e.preventDefault();
      document.getElementById(id)?.focus();
    };
    window.addEventListener("keydown", find);
    return () => window.removeEventListener("keydown", find);
  }, [id]);

  const hits = q.trim() ? searchIn(index, q) : [];
  const open = hits.length > 0 && !shut;

  // Keep the focused result visible without moving the page behind the list.
  useEffect(() => {
    if (!open || sel < 0) return;
    const row = document.getElementById(`${id}-option-${sel}`);
    const list = row?.parentElement;
    if (!row || !list) return;
    const bounds = list.getBoundingClientRect();
    const option = row.getBoundingClientRect();
    if (option.top < bounds.top) list.scrollTop += option.top - bounds.top;
    if (option.bottom > bounds.bottom) list.scrollTop += option.bottom - bounds.bottom;
  }, [id, open, sel]);

  // बाहर कहीं click हो तो list बंद — वरना वो page के ऊपर टँगी रह जाती है।
  useEffect(() => {
    if (shut) return;
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setShut(true);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [q, shut]);

  function go(href: string) {
    setShut(true);
    setQ("");
    setSel(-1);
    box.current?.querySelector("input")?.blur();
    onDone?.();
    router.push(href);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const v = q.trim();
    if (!v) return;
    // कोई नतीजा चुना हुआ है तो सीधे वहीं, वरना पूरी list वाले page पर।
    if (open && sel >= 0 && hits[sel]) return go(hits[sel].h);
    if (open && hits.length === 1 && hits[0].h.startsWith("/team#")) return go(hits[0].h);
    go(`/products?q=${encodeURIComponent(v)}`);
  }

  function keys(e: React.KeyboardEvent) {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Escape" && !shut) {
      e.preventDefault();
      e.stopPropagation();
      setSel(-1);
      setShut(true);
      return;
    }
    if (!hits.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") setShut(false);
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((n) => (n + 1) % hits.length); }
    if (e.key === "ArrowUp") { e.preventDefault(); setSel((n) => (n <= 0 ? hits.length : n) - 1); }
  }

  const listId = `${id}-list`;

  return (
    <div className="searchwrap" ref={box}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) { setShut(true); setSel(-1); }
      }}>
      <form className="searchbox" onSubmit={submit} role="search">
        <label className="sr" htmlFor={id}>सामान ढूँढ़िए</label>
        <input
          id={id} type="search" autoComplete="off" enterKeyHint="search" value={q}
          onFocus={() => setShut(false)}
          onClick={() => setShut(false)}
          onChange={(e) => { setQ(e.target.value); setSel(-1); setShut(false); }}
          onKeyDown={keys}
          role="combobox" aria-expanded={open} aria-controls={open ? listId : undefined}
          aria-autocomplete="list"
          aria-activedescendant={open && sel >= 0 ? `${id}-option-${sel}` : undefined}
          placeholder="Phone, Brand या Product खोजें"
        />
        {id === "q-header" && !q && <kbd aria-hidden="true">/</kbd>}
        <button type="submit" aria-label="ढूँढ़िए"><IconSearch /></button>
      </form>

      <span className="sr" role="status">{q.trim() && !shut ? hits.length ? `${hits.length} नतीजे` : "कोई नतीजा नहीं मिला" : ""}</span>
      {!q.trim() && !shut && (
        <nav className="sres mw-suggestions" aria-label="Category से खोजिए">
          <strong>सीधे Category में जाइए</strong>
          <div>{primaryCategories.map(category => (
            <Link href={categoryHref(category.slug)} key={category.slug} onClick={() => { setShut(true); onDone?.(); }}>
              {category.shortName ?? category.name}<IconArrow />
            </Link>
          ))}</div>
        </nav>
      )}
      {open && (
        <ul className="sres" id={listId} role="listbox">
          {hits.map((h, i) => (
            <li key={h.h + h.t} id={`${id}-option-${i}`} role="option" aria-selected={i === sel}>
              <button type="button" tabIndex={-1} className={i === sel ? "on" : undefined}
                onMouseDown={(e) => e.preventDefault()}
                onPointerEnter={(e) => { if (e.pointerType === "mouse") setSel(i); }}
                onClick={() => go(h.h)}>
                <span><b>{h.t}</b><i>{h.k}</i></span><IconArrow size={17} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* कुछ न मिले तो ख़ाली मत छोड़िए — WhatsApp का रास्ता दिखाइए।
          दुकान पर चीज़ हो सकती है, बस इस list में न हो। */}
      {q.trim() && !hits.length && !shut && (
        <ul className="sres mw-missing">
          <li>
            <a href={`${shop.phone.whatsapp}?text=${encodeURIComponent(
              `नमस्ते Mobile World! क्या आपके पास ${q.trim()} है?`)}`}
              target="_blank" rel="noopener" onMouseDown={(e) => e.preventDefault()}
              onClick={() => { setShut(true); onDone?.(); }}>
              <b>“{q.trim()}” यहाँ नहीं मिला</b>
              <i>WhatsApp पर पूछ लीजिए। हो सकता है दुकान पर stock हो।</i>
            </a>
          </li>
        </ul>
      )}
    </div>
  );
}


export function MobileBar() {
  const path = usePathname();
  return (
    <nav className="mbar mw-dock" aria-label="जल्दी पहुँचिए">
      <Link href="/" aria-current={path === "/" ? "page" : undefined}><IconHome />Home</Link>
      <Link href="/products" aria-current={inCatalog(path) ? "page" : undefined}><IconGrid />Products</Link>
      {onlineOrderingEnabled ? <CartLink compact /> : (
        <Link href="/gallery" aria-current={path.startsWith("/gallery") ? "page" : undefined}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="3.5" width="18" height="17" rx="4" />
            <circle cx="8.25" cy="9" r="1.5" />
            <path d="m3 17 4-3.8 3.1 2.9 5.4-5.4L21 16" />
          </svg>
          Gallery
        </Link>
      )}
      <AskWhatsApp />
      <a href={shop.social.googleMaps} target="_blank" rel="noopener noreferrer"><IconPin />रास्ता</a>
      <a data-google-review="write" href={writeReviewUrl} target="_blank" rel="noopener noreferrer" aria-label="Google पर Review लिखें">
        <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" fill="#fff0c3" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round">
          <path d="m12 2 3 6.5 7 1-5 5 1.2 7L12 18l-6.2 3.5 1.2-7-5-5 7-1Z" />
        </svg>
        Review दें
      </a>
    </nav>
  );
}
