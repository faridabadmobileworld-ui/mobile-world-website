"use client";
import { MotionHeading } from "@/components/MotionHeading";
import { trackAction } from "./WebsiteAnalytics";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { phoneBrands, phoneBrandFor, phoneBrandEnquiry, phoneModels, searchPhoneModels, legacyGuideGroups, modelEnquiry, modelDisplayName, catalogueGuidePath } from "@/data/catalog";
import { findRanges, rangeBrands, words, matchesWord } from "@/data/departments";
import { BrandMark, BrandRanges } from "./BrandRanges";
import { shop } from "@/data/shop";
import type { Item, NavCategory } from "@/data/content";
import { ProductCard } from "./ProductCard";
import { IconArrow, IconWhatsApp, IconSearch } from "./Icons";

import { useBasket, updateBasket } from './commerce/basket';
import { onlineOrderingEnabled } from '@/lib/commerce/availability';
import { defaultChoice, findChoice } from '@/lib/commerce/discovery';
import { lineKey, type Choice, type Listing } from '@/lib/commerce/core';
import { comparisonHref } from '@/lib/commerce/comparison';
import Link from 'next/link';
import { ShopModelCard } from './commerce/ShopModelCard';
function selectedBrand(value:string | null) {
  const phone = phoneBrandFor(value);
  if (phone) return phone.slug;
  if (!value) return;
  const appliance = rangeBrands.find(b => words(b) === words(value.replace(/^range:/,'')));
  return appliance && 'range:' + appliance;
}
const fields = [{key:"display",label:"Display"},{key:"camera",label:"Camera"},{key:"processor",label:"Processor"},{key:"power",label:"Battery / charging"},{key:"software",label:"Software"}] as const;

function Modal({ title, children, close }: { title: string; children: React.ReactNode; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => { dialog?.close(); document.body.style.overflow = overflow; previous?.focus(); };
  }, []);
  return <dialog ref={ref} className="mw-dialog" aria-label={title} onCancel={close} onClick={(e) => {if (e.target === e.currentTarget) close();}}>
    <div className="mw-dialog-inner"><button type="button" className="mw-dialog-close" onClick={close} aria-label="जानकारी बंद कीजिए">×</button>{children}</div>
  </dialog>;
}

export function ProductExplorer({ categories, items, productPages = {}, listings = [] }: { categories: NavCategory[]; items: Item[]; productPages?: Record<string, string>; listings?: Listing[] }) {
  const params = useSearchParams();
  const legacyGroup = legacyGuideGroups[params.get("model") ?? ""];
  const [query, setQuery] = useState(params.get("q") ?? legacyGroup?.query ?? "");
  const [category, setCategory] = useState("all");
  const [brand, setBrand] = useState(selectedBrand(params.get("brand")) ?? legacyGroup?.brand ?? "all");
  const { favourites } = useBasket();
  const shared = params.get("shortlist");
  const [sharedList, setSharedList] = useState<{source: string; ids:string[]} | null>(null);
  const modelIds = new Set([...phoneModels.map(p => p.id), ...listings.map(p => p.id)]);
  const ids = shared !== null ? (sharedList?.source === shared ? sharedList.ids : shared.split(',')) : favourites;
  const saved = [...new Set(ids)].filter(id => modelIds.has(id));
  const [onlySaved, setOnlySaved] = useState(onlineOrderingEnabled && (params.has("shortlist") || params.get("view") === "shortlist"));
  const [selections,setSelections] = useState<Choice[]>([]);
  const compare = selections.map(choice => choice.productId);
  const [compareOpen, setCompareOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [shareUrl, setShareUrl] = useState("");
  const [sort,setSort] = useState('relevance');

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.slice(1);
      // In-page jumps inside the filtered brand cards must preserve the selected category.
      if (hash && document.getElementById(hash)?.classList.contains("range-entry")) return;
      setCategory(categories.some((c) => c.slug === hash) ? hash : "all");
    };
    const frame = requestAnimationFrame(() => {
      const group = legacyGuideGroups[params.get("model") ?? ""];
      sync(); setQuery(params.get("q") ?? group?.query ?? "");
      setBrand(selectedBrand(params.get("brand")) ?? group?.brand ?? "all");
      if (group) setNotice("इस series के अलग models नीचे हैं। अपना exact model चुनिए।");
    });
    const anchorClick = (event: MouseEvent) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="/products#"]');
      if (!anchor) return;
      const url = new URL(anchor.href, window.location.origin);
      if (url.origin !== window.location.origin || url.pathname !== "/products") return;
      const slug = url.hash.slice(1);
      if (categories.some((c) => c.slug === slug)) {setCategory(slug);setOnlySaved(false);setQuery("");setBrand("all");}
    };
    document.addEventListener("click", anchorClick, true);
    window.addEventListener("hashchange", sync);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", sync); document.removeEventListener("click", anchorClick, true); };
  }, [categories, params]);

  async function toggleSaved(id: string) {
    const removing = saved.includes(id);
    trackAction("shortlist", (removing ? "remove: " : "add: ") + id);
    if (shared !== null) setSharedList({source:shared,ids:removing ? saved.filter(v => v !== id) : [...saved,id]});
    try { await updateBasket(s => ({ ...s, favourites:removing ? s.favourites.filter(v => v !== id) : [...new Set([...s.favourites,id])] })); }
    catch { setNotice("इस browser में पसंद save नहीं हो सकी।"); }
  }
  function toggleCompare(id: string, choice:Choice = {productId:id,variant:'',colour:''}) {
    trackAction("compare", id);
    if (compare.includes(id)) { setSelections(current => current.filter(c => c.productId !== id)); return; }
    if (compare.length === 3) { setNotice("एक बार में 3 models compare कर सकते हैं। पहले किसी model को हटाइए।"); return; }
    setSelections(current => [...current,choice]); setNotice("");
  }
  function chooseCategory(slug: string) {
    trackAction("category", slug);
    setCategory(slug); setOnlySaved(false); setBrand("all");
    const url = new URL(window.location.href);
    for (const name of ["brand", "model", "view", "shortlist"]) url.searchParams.delete(name);
    url.hash = slug === "all" ? "" : slug;
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  }
  async function share() {
    const link = `${shop.siteUrl}/products?shortlist=${saved.join(",")}`;
    setShareUrl(link);
    try { await navigator.clipboard.writeText(link); setNotice("Shortlist का link copy हो गया। आप इसे share कर सकते हैं।"); }
    catch { setNotice("नीचे दिए link को copy करके share कीजिए।"); }
  }
  function resetFilters() {
    setQuery(""); setCategory("all"); setBrand("all"); setOnlySaved(false); setSort("relevance");
    const url = new URL(window.location.href);
    for (const name of ["q", "brand", "model", "view", "shortlist"]) url.searchParams.delete(name);
    url.hash = "";
    window.history.replaceState(null, "", url.pathname + url.search);
  }
  const filtersActive = query.trim() || brand !== "all" || category !== "all" || onlySaved || sort !== "relevance";
  const terms = words(query).split(' ').filter(Boolean);
  const rangeBrand = brand.startsWith('range:') ? brand.slice(6) : '';
  const brandChoices = category === 'all' ? rangeBrands :
    rangeBrands.filter(name => findRanges(category, '', name).length);
  const onlyTV = /(?:^| )mi ?ultra(?: |$)/.test(words(query));
  const queryBrand = (category === "all" || category === "smartphones") ? phoneBrandFor(query) : undefined;
  const enquiryBrand = brand === "all" ? (queryBrand?.models.length === 0 ? queryBrand : undefined) : phoneBrandFor(brand);
  const phoneFilter = enquiryBrand?.slug ?? brand;
  const phoneQuery = queryBrand?.slug === phoneFilter ? "" : query;
  const byId = new Map(listings.map(item => [item.id,item]));
  const legacyHits = new Set(searchPhoneModels(phoneQuery).map(p => p.id));
  const matches = new Map(listings.map(item => [item.id,findChoice(item,phoneQuery)]));
  const models = phoneModels.filter(p => (legacyHits.has(p.id) || matches.get(p.id)) && (category === "all" || category === "smartphones") && (phoneFilter === "all" || p.brandSlug === phoneFilter) && (!onlySaved || saved.includes(p.id)));
  const known = new Set(phoneModels.map(p => p.id));
  const additional = listings.filter(p => !known.has(p.id) && matches.get(p.id) && (category === 'all' || category === 'smartphones') &&
    (phoneFilter === 'all' || p.id.startsWith(phoneFilter + '-') || phoneBrandFor(p.group)?.slug === phoneFilter) && (!onlySaved || saved.includes(p.id)));
  const results = onlyTV || rangeBrand ? [] : [
    ...models.map(model => ({id:model.id, name:modelDisplayName(model), model, listing:byId.get(model.id)})),
    ...additional.map(listing => ({id:listing.id, name:listing.name, model:undefined, listing})),
  ];
  const priority = (id: string) => id === 'xiaomi-xiaomi-17t' ? 0 : byId.has(id) ? 1 : 2;
  results.sort((a,b) => {
    if (sort === 'name') return a.name.localeCompare(b.name,'en-IN');
    return priority(a.id) - priority(b.id);
  });
  const showRanges = !onlySaved && !enquiryBrand && (brand === 'all' || !!rangeBrand) &&
    (category !== 'all' || !!terms.length || !!rangeBrand);
  const groups = showRanges ? findRanges(category, query, rangeBrand) : [];
  const generic = onlySaved || brand !== 'all' || enquiryBrand || onlyTV ? [] : items.filter(item => {
    if (category !== 'all' && category !== item.category) return false;
    if (groups.some(group => group.card === item.id)) return false;
    const text = words([item.title, item.kicker, ...item.tags].join(' '));
    return terms.every(term => matchesWord(text, term));
  });
  const otherCount = generic.length + groups.length;
  const useFullComparison = selections.length >= 2 && selections.every(c => byId.has(c.productId));
  const chosen = saved.flatMap((id) => phoneModels.filter((p) => p.id === id));
  const comparing = compare.flatMap((id) => phoneModels.filter((p) => p.id === id));

  return <>
    <section className="catalogue-filters" id="smartphones" role="search" aria-label="Product search">
    <div className="mw-catalog-toolbar">
      <label className="mw-catalog-search"><span className="sr">Product या brand ढूँढ़िए</span><IconSearch /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Model, brand या सामान का नाम…" type="search" /></label>
      <label><span className="sr">Brand चुनिए</span>
        <select value={brand} onChange={event => {
          const selection = event.target.value;
          trackAction('brand', selection);
          setBrand(selection);
          if (!selection.startsWith('range:') && selection !== 'all') setCategory('smartphones');
          if (selection === 'all' && category === 'smartphones') setCategory('all');
        }}>
          <option value="all">सभी brands</option>
          {(category === 'all' || category === 'smartphones') && <optgroup label="Phones">
            {phoneBrands.map(b => <option key={b.slug} value={b.slug}>{b.name}</option>)}
          </optgroup>}
          {brandChoices.length > 0 && <optgroup label="Laptops, Electronics और घर का सामान">
            {brandChoices.map(name => <option key={name} value={'range:'+name}>{name}</option>)}
          </optgroup>}
        </select>
      </label>
      <label><span className="sr">Models का क्रम</span><select value={sort} onChange={e => setSort(e.target.value)}><option value="relevance">सुझाया गया क्रम</option><option value="name">Model का नाम · A–Z</option></select></label>
      {onlineOrderingEnabled && <button className={`mw-filter ${onlySaved ? "active" : ""}`} type="button" aria-pressed={onlySaved} onClick={() => {setOnlySaved(!onlySaved);setCategory("all");setQuery("");setBrand("all");}}>♡ मेरी Favourites <span>{saved.length}</span></button>}
    </div>
    <div className="mw-filter-row" role="group" aria-label="Product category"><button type="button" className={`mw-filter ${category === "all" ? "active" : ""}`} aria-pressed={category === "all"} onClick={() => chooseCategory("all")}>सभी products</button>{categories.map((c) => <button type="button" key={c.slug} className={`mw-filter ${category === c.slug ? "active" : ""}`} aria-pressed={category === c.slug} onClick={() => chooseCategory(c.slug)}>{c.label}</button>)}</div>
    <div className="catalogue-count">
      <p role="status"><b>{results.length}</b> Phones और series <span>·</span> <b>{otherCount}</b> अन्य विकल्प</p>
      {filtersActive && <button type="button" onClick={resetFilters}>Filters हटाएँ <span aria-hidden="true">×</span></button>}
    </div>
    </section>
    <p className="mw-notice" role="status">{notice}</p>
    {onlySaved && <section className="mw-shortlist-head"><div><MotionHeading as="h2">आपकी पसंद, एक जगह।</MotionHeading><p>{saved.length ? `${saved.length} models आपकी shortlist में हैं।` : "किसी model पर ♡ दबाकर अपनी shortlist बनाइए।"}</p></div>{saved.length > 0 && <div className="btns"><button type="button" className="btn btn-o" onClick={share}>Link copy कीजिए</button><a className="btn btn-w" href={modelEnquiry(chosen)} target="_blank" rel="noopener noreferrer"><IconWhatsApp /> पूरी list भेजिए</a></div>}{shareUrl && <label className="mw-share-field">आपकी shortlist का link<input readOnly value={shareUrl} onFocus={(e) => e.currentTarget.select()} /></label>}</section>}
    <BrandRanges groups={groups} catalogue/>
    {results.length > 0 && <section className="mw-model-section" aria-labelledby="models-title"><div className="shopping-section-heading"><div>{enquiryBrand ? <BrandMark name={enquiryBrand.name} phoneSlug={enquiryBrand.slug}/> : <p className="shopping-overline">Smartphones</p>}<MotionHeading as="h2" id="models-title">{onlySaved ? "Shortlist के models" : "Phone models"}</MotionHeading></div><span className="mw-small">तुलना के लिए 2 या 3 models चुनिए।</span></div>
      <div className="mw-model-grid">{results.map(({id,model:p,listing}) => {
        if (listing) {
          const initial = matches.get(id) ?? defaultChoice(listing);
          return <ShopModelCard key={lineKey(initial)} item={listing} initial={initial} saved={saved.includes(id)} compared={compare.includes(id)}
            onSave={() => toggleSaved(id)} onCompare={c => toggleCompare(id,c)} onChoice={c => setSelections(current => current.map(v => v.productId === id ? c : v))} onOpen={() => trackAction("product",listing.name)}/>;
        }
        if (!p) return null;
        const fullSpecs = productPages[p.id];
        const href = fullSpecs ?? catalogueGuidePath(p.id);
        const track = () => trackAction("product", modelDisplayName(p));
        return <article className={`mw-model-card${p.imageKind === "creative" ? " mw-model-creative" : ""}`} key={p.id}>
          <div className="mw-model-media">
            {onlineOrderingEnabled && <button type="button" className="mw-save" onClick={() => toggleSaved(p.id)} aria-label={`${modelDisplayName(p)} ${saved.includes(p.id) ? "shortlist से हटाइए" : "shortlist में रखिए"}`} aria-pressed={saved.includes(p.id)}>{saved.includes(p.id) ? "♥" : "♡"}</button>}
            <a className="mw-image-button" href={href} onClick={track} aria-label={modelDisplayName(p) + (fullSpecs ? " की पूरी specifications" : " की guide खोलिए")}>
              <Image src={p.image} alt={p.imageAlt} width={700} height={520} sizes="(max-width:700px) 90vw, 380px" />
            </a>
            <span className="mw-brand">{p.brand}</span>
          </div>
          <div className="mw-model-body">
            {p.imageCaption && <p className="mw-small">{p.imageCaption}</p>}
            <h3><a href={href} onClick={track}>{p.name}</a></h3>
            <p>{p.note}</p>
            {p.colours.length > 0 && <div className="mw-swatches" aria-label="Model के colours">{p.colours.map(c => <span key={c.name} style={{background:c.hex}} title={c.name}><span className="sr">{c.name}</span></span>)}</div>}
            {fullSpecs && <ul className="mw-model-specs"><li>{p.display}</li><li>{p.processor}</li></ul>}
            <div className="mw-model-actions">
              <a className="mw-text-link" href={href} onClick={track}>{fullSpecs ? "Specifications" : "Guide खोलिए"} <IconArrow /></a>
              <label className="mw-compare-check"><input type="checkbox" checked={compare.includes(p.id)} onChange={() => toggleCompare(p.id)} />Compare</label>
            </div>
          </div>
        </article>;
      })}</div>
    </section>}
    {generic.length > 0 && <section className="mw-model-section"><div className="shopping-section-heading"><div><p className="shopping-overline">CATEGORIES · अपनी ज़रूरत से</p><MotionHeading as="h2">दुकान में और क्या मिलता है?</MotionHeading></div></div><div className="pgrid">{generic.map((p) => <ProductCard key={p.title} item={p} />)}</div></section>}
    {!results.length && !otherCount && !onlySaved && enquiryBrand ?
      <section className="phone-brand-enquiry" aria-labelledby="phone-brand-heading">
        <div>
          <BrandMark name={enquiryBrand.name} phoneSlug={enquiryBrand.slug}/>
          <MotionHeading as="h2" id="phone-brand-heading">{enquiryBrand.name} के Phones</MotionHeading>
          <p>अपनी पसंद के model का नाम भेजिए। हमारी team से RAM, storage, रंग और stock के बारे में पूछ सकते हैं।</p>
        </div>
        <div className="btns">
          <a className="btn btn-w" href={phoneBrandEnquiry(enquiryBrand, query)} target="_blank" rel="noopener noreferrer">
            <IconWhatsApp /> {enquiryBrand.name} के बारे में पूछिए
          </a>
          <a className="btn btn-o" href={shop.phone.tel}>दुकान पर call करें</a>
        </div>
      </section>
    : !results.length && !otherCount && <div className="mw-empty"><MotionHeading as="h2">{onlySaved ? "आपकी shortlist अभी खाली है।" : "यहाँ match नहीं मिला।"}</MotionHeading><p>आपकी ज़रूरत का सामान list में न दिखे तो हमारी team से पूछिए।</p><div className="btns"><button className="btn btn-d" type="button" onClick={resetFilters}>सभी products देखिए</button><a className="btn btn-o" target="_blank" rel="noopener noreferrer" href={`${shop.phone.whatsapp}?text=${encodeURIComponent(`नमस्ते Mobile World! मुझे ${query || "एक product"} के बारे में जानकारी चाहिए।`)}`}>WhatsApp पर पूछिए</a></div></div>}
    {compare.length > 0 && <aside className="mw-compare-tray" aria-label="चुने हुए comparison models"><div><b>{compare.length}/3 models चुने हैं</b><span>{compare.map(id => byId.get(id)?.name ?? phoneModels.find(p => p.id === id)?.name).filter(Boolean).join(" · ")}</span></div>{useFullComparison ? <Link className="btn btn-d" href={comparisonHref(selections)}>Compare कीजिए <IconArrow/></Link> : <button className="btn btn-d" type="button" disabled={compare.length < 2} onClick={() => setCompareOpen(true)}>Compare कीजिए <IconArrow /></button>}<button className="mw-tray-clear" type="button" onClick={() => {setSelections([]);setNotice("");}} aria-label="Comparison list खाली कीजिए">×</button></aside>}
    {compareOpen && <Modal title="Models का comparison" close={() => setCompareOpen(false)}><div className="mw-comparison"><p className="shopping-overline">COMPARE · साथ में देखिए</p><MotionHeading as="h2">फ़र्क़ साफ़ दिखे, फ़ैसला आसान हो।</MotionHeading><div className="mw-table-scroll" tabIndex={0} role="region" aria-label="Product comparison table"><table><caption className="sr">चुने हुए phone models की specifications</caption><thead><tr><th scope="col">ख़ूबी</th>{comparing.map((p) => <th key={p.id} scope="col">{modelDisplayName(p)}</th>)}</tr></thead><tbody>{fields.map((f) => <tr key={f.key}><th scope="row">{f.label}</th>{comparing.map((p) => <td key={p.id}>{p[f.key]}</td>)}</tr>)}<tr><th scope="row">दाम / stock</th>{comparing.map((p) => <td key={p.id}>दुकान से confirm कीजिए</td>)}</tr><tr><th scope="row">Specifications का source</th>{comparing.map((p) => <td key={p.id}>{p.source ? <a href={p.source} target="_blank" rel="noopener noreferrer">{p.brand} की जानकारी ↗</a> : "जानकारी दुकान से पूछिए"}</td>)}</tr></tbody></table></div><p className="mw-small">*Brand के test conditions लागू हैं। Battery playback और mAh अलग माप हैं। Software support की शुरुआत और अवधि model की brand policy पर निर्भर है।</p><a className="btn btn-w" href={modelEnquiry(comparing)} target="_blank" rel="noopener noreferrer"><IconWhatsApp /> इन models के बारे में पूछिए</a></div></Modal>}
  </>;
}
