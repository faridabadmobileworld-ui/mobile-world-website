import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import Module, { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { createElement } from "react";
import { renderToStaticMarkup } from 'react-dom/server';

// Exercise the actual post pages and share links without reading the owner's store.
const root = fileURLToPath(new URL('../', import.meta.url));
const modules = new Map();
let campaigns;
function load(name) {
  const base = path.resolve(root, name);
  const file = fs.existsSync(base + '.ts') ? base + '.ts' : base + '.tsx';
  if (modules.has(file)) return modules.get(file).exports;
  const mod = new Module(file);
  const native = createRequire(file);
  mod.filename = file;
  modules.set(file, mod);
  mod.require = id => {
    if (id === 'server-only' || id.endsWith('.module.css')) return {};
    if (id === '@/lib/campaigns/store') return { publicCampaigns: async () => campaigns };
    if (id === 'next/navigation') return { notFound: () => { throw new Error('Not found'); } };
    if (id === 'next/image') return () => null;
    if (id === 'next/link') return 'a';
    if (id.startsWith('@/')) return load(id.slice(2));
    if (id.startsWith('.')) return load(path.resolve(path.dirname(file), id));
    return native(id);
  };
  mod._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: {
    target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true,
  } }).outputText, file);
  return mod.exports;
}

const { defaultCampaigns } = load('lib/campaigns/core');
const { livePosts } = load('data/content');
const { shop } = load('data/shop');
const article = load('app/posts/[slug]/page');
// Match creation credits only. Keep Ai+ and real camera features such as AI Zoom.
const creationCredit = /\bAI\s+(?:से\s+(?:बन|तैयार)|की मदद\s+(?:से|ली)|illustration\b|art\b)|>AI<|mw-gift-ai|ChatGPT|एआई की मदद/iu;
const params = slug => ({ params: Promise.resolve({ slug }) });
const render = async slug => renderToStaticMarkup(await article.default(params(slug)));
const launches = [
  ['redmi-17c-5g-sale-offer-specifications-faridabad', 'redmi', '14 November 2026'],
  ['vivo-v80-prebooking-offers-specifications-faridabad', 'vivo', 'October 2026'],
  ['redmi-17-5g-price-specs-pre-booking-faridabad', null, 'September 2026'],
];
const misleading = /pre-booking खुली है|pre-bookings भी अभी|sale शुरू हो चुकी|sale खुलेगी|variant pre-book कीजिए|live demo दुकान पर उपलब्ध|sale offer भी जानिए|pre-booking benefits भी देखिए|₹17 Customer Processing Fee<\/strong> का offer है/i;

test('Family history stays visible without the retired music feature or the disputed opening year', async () => {
  const slug = 'mobile-world-faridabad-official-rap-song';
  const { slides } = load('data/content');
  const { legacy } = load('data/shop');
  assert.deepEqual(legacy.map(row => row.year), ['1973', '1996', '2006', 'आज']);
  assert.ok(!article.generateStaticParams().some(item => item.slug === slug));
  assert.deepEqual(await article.generateMetadata(params(slug)), {});
  await assert.rejects(render(slug), /Not found/);
  const retired = /2016|२०१६|2018|OhNIewPYwuY|officialRapUrl|rapCover|mobile-world-rap|official-rap-song/;
  assert.doesNotMatch(JSON.stringify([slides, livePosts(), legacy]), retired);
  // Only About cites the month on the Google listing, not a founding year for the family business.
  const about = fs.readFileSync(path.join(root, 'app/about/page.tsx'), 'utf8');
  const profileDate = '<time dateTime="2018-05">मई 2018</time>';
  assert.ok(about.includes('Google Business Profile') && about.includes(profileDate));
  assert.doesNotMatch(about.replace(profileDate, ''), retired);
  for (const file of ['app/page.tsx', 'app/posts/[slug]/page.tsx', 'components/Journey.tsx']) {
    assert.doesNotMatch(fs.readFileSync(path.join(root, file), 'utf8'), retired);
  }
});

test('Launch archives retain their URLs, dates, dated cards and WhatsApp shares', async () => {
  campaigns = defaultCampaigns();
  const index = renderToStaticMarkup(load('app/posts/page').default());
  assert.doesNotMatch(index, misleading);
  for (const [slug, , period] of launches) {
    const post = livePosts().find(item => item.slug === slug);
    assert.ok(article.generateStaticParams().some(item => item.slug === slug));
    const metadata = await article.generateMetadata(params(slug));
    assert.equal(metadata.alternates.canonical, '/posts/' + slug);
    for (const view of [metadata, metadata.openGraph, metadata.twitter]) {
      assert.ok(view.title.includes(period));
      assert.doesNotMatch(view.description, misleading);
    }
    assert.ok(index.includes(post.title));
    assert.doesNotMatch(JSON.stringify(metadata), /₹|%E2%82%B9|23,999|26,999/);
    assert.doesNotMatch(await render(slug), /₹|%E2%82%B9|23,999|26,999/);
    const html = await render(slug);
    assert.ok(html.includes(encodeURIComponent(post.title + '\n' + shop.siteUrl + '/posts/' + slug)));
    assert.doesNotMatch(html, misleading);
    const queries = [...html.matchAll(/href="([^"]+\?text=[^"]+)"/g)]
      .filter(([, href]) => href.startsWith(shop.phone.whatsapp))
      .map(([, href]) => new URL(href).searchParams.get('text'));
    assert.ok(queries.length > 0);
    for (const query of queries) {
      assert.ok(query.includes(post.launchArchive.model) && query.includes('आज'));
      assert.doesNotMatch(query, /pre-?book|demo|₹17/i);
    }
  }
});

test('Owner settings cannot revive old terms, and launch benefits retain their original context', async () => {
  for (const [slug, key, period] of launches) {
    for (const enabled of [true, false]) {
      campaigns = defaultCampaigns(enabled);
      if (key) campaigns.items[key].note = 'Owner <notice>';
      const html = await render(slug);
      const banner = html.match(/<aside class="mw-offer-validity".*?<\/aside>/)?.[0];
      assert.ok(banner?.includes(period));
      assert.equal(banner.includes('Owner &lt;notice&gt;'), Boolean(key));
      assert.equal(banner.includes('अभी सक्रिय नहीं'), Boolean(key && !enabled));
      if (key === 'redmi') assert.match(banner, /Processing Fee.*14 November 2026 को समाप्त/);
      if (key === 'vivo') assert.match(html, /<span data-nosnippet>7 October 2026 के पुराने poster.*10%.*1 \+ 1 साल.*backpack.*down payment/);
      if (!key) assert.match(html, /<div class="tiers" data-nosnippet>[\s\S]*7 Sep 2026 · Variant 1[\s\S]*6 GB[\s\S]*7 Sep 2026 · Variant 2[\s\S]*8 GB/);
    }
  }
});

test('Revised posts keep publication and modification dates distinct across article and social metadata', async () => {
  for (const slug of [...launches.map(row => row[0]), 'phone-exchange-guide', 'ac-tonnage', 'smart-tv-guide', 'inverter-vs-non-inverter-ac']) {
    const html = await render(slug);
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
    const { openGraph } = await article.generateMetadata(params(slug));
    assert.equal(schema.datePublished, openGraph.publishedTime);
    assert.ok(schema.datePublished < schema.dateModified);
    assert.equal(schema.dateModified, openGraph.modifiedTime);
    assert.ok(html.includes('dateTime="' + schema.dateModified + '"'));
    if (slug === 'ac-tonnage') assert.match(html, /14 × 12 = 168 square feet.*1\.5 ton/);
    if (slug === 'phone-exchange-guide') assert.match(html, /id="active-emi"[\s\S]*loan अपने आप बंद नहीं होता[\s\S]*OTP या PIN न भेजें/);
  }
});

test('Only published slugs can regenerate after the owner invalidates a campaign', async t => {
  const { posts } = load('data/content');
  const future = { ...posts[0], slug: 'scheduled-test', publishAt: '2099-01-01T00:00:00+05:30' };
  posts.push(future);
  t.after(() => posts.splice(posts.indexOf(future), 1));
  assert.equal(article.dynamic, 'force-static');
  assert.notEqual(article.dynamicParams, false);
  for (const slug of [future.slug, 'missing-test']) {
    assert.ok(!article.generateStaticParams().some(row => row.slug === slug));
    assert.deepEqual(await article.generateMetadata(params(slug)), {});
    await assert.rejects(render(slug), /Not found/);
  }
});

test('Campaign notes reject public amounts but preserve real specifications', () => {
  const {validateCampaigns} = load('lib/campaigns/core');
  const {items} = defaultCampaigns();
  items.redmi.note='10,000 mAh battery';
  assert.equal(validateCampaigns(items).redmi.note, items.redmi.note);
  for (const note of ['₹45,999','Price 45999','Rs 4999']) {
    items.redmi.note = note;
    assert.throws(() => validateCampaigns(items),/Public note/);
  }
});

test('Editorial articles have working assets, one author credit, contextual links and SEO metadata', async () => {
  campaigns = defaultCampaigns();
  const posts = load('data/editorial').publishedPosts();
  assert.equal(new Set(posts.map(p => p.slug)).size, posts.length);
  const index = renderToStaticMarkup(load('app/posts/page').default());
  const battery = 'phone-battery-mah-vs-fast-charging';
  assert.ok(posts.some(p => p.slug === battery && p.aiAssisted));
  assert.ok(posts.find(p => p.slug === 'new-phones').body.includes('/posts/' + battery));
  for (const post of posts.filter(p => p.aiAssisted)) {
    const html = await render(post.slug);
    const metadata = await article.generateMetadata(params(post.slug));
    assert.equal(metadata.alternates.canonical, '/posts/' + post.slug);
    assert.ok(index.includes(post.title));
    assert.ok(fs.existsSync(path.join(root, 'public', post.image)));
    assert.ok(post.alt.trim() && post.imageW > 0 && post.imageH > 0);
    assert.equal(metadata.openGraph.images[0].alt, post.alt);
    assert.doesNotMatch(post.title + post.excerpt + post.alt + post.body, /₹|<script|<h1|javascript:|\son\w+\s*=/i);
    const ids = [...post.body.matchAll(/<h2 id="([^"]+)">/g)].map(m => m[1]);
    assert.ok(ids.length && ids.length === new Set(ids).size);
    assert.doesNotMatch(html, /AI की मदद से तैयार लेख/);
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
    assert.deepEqual(schema.author, { '@type': 'Person', name: shop.authorName });
    assert.deepEqual(metadata.authors, [{ name: shop.authorName }]);
    assert.equal(schema.publisher['@type'], 'Organization');
    assert.equal(schema.publisher.name, shop.name);
    assert.equal(schema.headline, post.title);
    assert.ok((html.match(/class="post"/g) || []).length <= 3);
  }
  assert.match(await render('new-phones'), /class="byl-k">Author<\/span>/);
});

test('The V80 FE camera guide remains independent of archived V80 promotions', async () => {
  campaigns = defaultCampaigns(false);
  campaigns.items.vivo.note = 'ARCHIVE NOTICE FOR V80';
  const slug = 'vivo-v80-fe-camera-guide';
  const html = await render(slug);
  assert.doesNotMatch(html, /ARCHIVE NOTICE FOR V80|mw-offer-validity|₹|pre-booking/);
  assert.match(html, /href="\/phones\/vivo-v80-fe"/);
  assert.match(html, /href="\/phones\/vivo-v80-5g"/);
  assert.match(html, /वास्तविक कोण/);
  assert.ok(fs.existsSync(path.join(root,'public/images/vivo-v80-fe-framing.webp')));
  assert.equal(livePosts().find(p => p.slug === slug).gallery.length,3);
  assert.equal((html.match(/name="family-frame"/g) ?? []).length,2);
  assert.ok(livePosts().find(p => p.slug === 'new-phones').body.includes('/posts/' + slug));
});

test('Each timed India guide appears at its own IST slot, including both posts on Sunday', async t => {
  const slots = [
    ['2026-12-26T19:00:00+05:30','redmi-note-17-5g-aura-edition-india'],
    ['2026-12-27T08:00:00+05:30','oppo-reno17-series-india-guide'],
    ['2026-12-27T19:00:00+05:30','xiaomi-18-series-india-pro-back-display'],
  ];
  // Future additions without a timestamp should not change this historical fixture.
  const { posts } = load('data/content');
  const all = posts.slice();
  t.after(() => posts.splice(0, posts.length, ...all));
  posts.splice(0, posts.length, ...all.filter(p => p.dateISO <= '2026-12-26'));
  const current = load('data/editorial').publishedPosts;
  const hub = () => renderToStaticMarkup(load('app/posts/page').default());
  const latest = () => renderToStaticMarkup(load('components/LatestPost').LatestPost());
  t.mock.timers.enable({ apis: ['Date'], now: Date.parse(slots[0][0]) - 1 });
  for (const [time, slug] of slots) {
    t.mock.timers.setTime(Date.parse(time) - 1);
    assert.ok(!hub().includes(slug) && !latest().includes(slug));
    assert.ok(!article.generateStaticParams().some(row => row.slug === slug));
    assert.deepEqual(await article.generateMetadata(params(slug)), {});
    await assert.rejects(render(slug), /Not found/);
    t.mock.timers.setTime(Date.parse(time));
    assert.equal(current()[0].slug, slug);
    assert.equal(current().filter(p => p.slug === slug).length, 1);
    assert.ok(hub().includes('/posts/' + slug) && latest().includes('/posts/' + slug));
    assert.equal((await article.generateMetadata(params(slug))).openGraph.publishedTime, time);
    const html = await render(slug);
    assert.ok(html.includes('"datePublished":"' + time + '"'));
    assert.doesNotMatch(html, /AI की मदद से तैयार लेख/);
    assert.doesNotMatch(html, /₹|mw-offer-validity/);
    assert.ok(fs.existsSync(path.join(root, 'public', current()[0].image)));
    assert.ok(current()[0].body.includes('href="https://www.') && current()[0].body.includes('href="/phones/'));
  }
});

test('Article topics track the visible guide and keep the scheduled metadata private', async t => {
  const timed = load('data/editorial');
  const dates = ['2026-12-26T19:00:00+05:30','2026-12-27T08:00:00+05:30','2026-12-27T19:00:00+05:30'];
  t.mock.timers.enable({ apis: ['Date'], now: Date.parse(dates[0]) });
  for (const time of dates) {
    const post = timed.publishedPosts(new Date(time)).find(p => p.publishAt === time);
    t.mock.timers.setTime(Date.parse(time)-1);
    assert.deepEqual(await article.generateMetadata(params(post.slug)), {});
    t.mock.timers.setTime(Date.parse(time));
    const metadata = await article.generateMetadata(params(post.slug));
    const html = await render(post.slug);
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
    assert.deepEqual(metadata.openGraph.tags, post.topics);
    assert.deepEqual(schema.keywords, post.topics);
    assert.equal(schema.datePublished, time);
    assert.ok(post.topics.length && new Set(post.topics).size === post.topics.length);
    assert.equal(metadata.keywords, undefined);
    assert.equal((post.body.match(/best mobile (?:shop|store) in /gi) || []).length, post.slug === "redmi-note-17-5g-aura-edition-india" ? 0 : 1);
    if (time === dates[0]) {
      assert.match(post.body, /href="\/finance"/);
      assert.match(post.body, /href="\/images\/[^"]+" download/);
      for (const [, src] of post.body.matchAll(/<img src="([^"]+)"/g)) {
        assert.ok(fs.existsSync(path.join(root, 'public', src)), src);
      }
    }
  }
});

test('Launch features explain a use case without asking shoppers to postpone a purchase', () => {
  const guides = load('data/editorial').publishedPosts(new Date('2100-01-01T00:00:00Z'));
  // Catch the repeated launch headline as well as advice buried inside a paragraph.
  const delay = /(?:इंतज़?ार करें|रुकें) या|(?:launch|लॉन्च|demo|रिलीज़?|आने) तक रुक|Demo का इंतज़?ार कर|अभी (?:मत खरीदें|मत लें)|ख़?रीद(?:ारी)? टाल|buy now or wait/i;
  for (const post of guides.filter(p => p.aiAssisted)) {
    const copy = [post.title, post.excerpt, post.alt, ...(post.topics ?? []), post.body]
      .join(' ').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').normalize('NFC');
    assert.doesNotMatch(copy, delay, post.slug);
  }
});

test('Store guides use conversational Hindi and English in visible copy, independent of HTML and links', () => {
  const posts = load('data/editorial').publishedPosts(new Date('2100-01-01T00:00:00Z'));
  const text = html => html.replace(/<[^>]*>/g, ' ').replace(/https?:\/\/\S+|&[\w#]+;/g, ' ');
  const mixed = (s, where) => {
    assert.match(s, /[अ-ह]/u, where + ' needs conversational Hindi');
    assert.match(s, /[a-z]{3,}/i, where + ' needs everyday English terms');
  };
  for (const post of posts) {
    const body = text(post.body);
    assert.doesNotMatch([post.title, post.excerpt, post.alt, post.body, ...(post.gallery ?? []).map(item => item.alt)].join(' '), creationCredit, post.slug);
    mixed(body, post.slug);
    assert.doesNotMatch(body, /(?:फ़ोन|फ़ोटो|क्रॉप|डेमो|फ़ाइल|कैमरा ऐप)/u, post.slug);
    if (post.aiAssisted) mixed(post.excerpt, post.slug + ' excerpt');
  }
  const aura = posts.find(p => p.slug === 'redmi-note-17-5g-aura-edition-india');
  const crop = text(aura.body.split('id="camera-check">')[1].split('<h2')[0]);
  for (const term of ['2× Crop', 'pixels', 'file', 'Camera App', 'Details', 'Demo', 'Card']) {
    assert.ok(crop.includes(term), term);
  }
});

test('Each guide credits its narrator only in the byline and metadata, with Mobile World as publisher', async t => {
  campaigns = defaultCampaigns();
  const now = Date.parse('2026-12-27T19:00:00+05:30');
  t.mock.timers.enable({ apis: ['Date'], now });
  const posts = load('data/editorial').publishedPosts(new Date(now));
  for (const post of posts) {
    const html = await render(post.slug);
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
    assert.equal(schema.author.name, shop.authorName);
    assert.equal(schema.author['@type'], 'Person');
    assert.equal(schema.publisher.name, shop.name);
    assert.equal(html.split('class="byl-n">' + shop.authorName + '</b>').length, 2);
    assert.doesNotMatch([post.title, post.body, post.excerpt, post.alt].join(' '), /\bSachin\b|सचिन/iu, post.slug);
    const credit = html.match(/<aside class="byl byline-end">([\s\S]*?)<\/aside>/)?.[1];
    assert.ok(credit, post.slug);
    assert.match(credit, /class="byl-k">Author<\/span>/);
    assert.doesNotMatch(credit, /\bAI\b|ChatGPT|एआई/i, post.slug);
    assert.ok(credit.includes('<time dateTime="' + post.dateISO + '">' + post.date + '</time>'), post.slug);
    assert.match(credit, /href="\/posts"/);
  }
  const body = slug => posts.find(p => p.slug === slug).body;
  const aura = body('redmi-note-17-5g-aura-edition-india');
  assert.match(aura, /दुकान पर Phone का Demo लेते समय क्या जाँचें\?/);
  assert.match(aura, /हमारी team/);
  assert.match(aura, /108 MP AI Dual Camera/);
  assert.match(aura, /Aura का Camera test नहीं किया है/);
  assert.match(body('xiaomi-17t-360-view-camera-demo-faridabad'), /Digital Zoom और AI processing का इस्तेमाल होता है/);
  assert.match(body('ai-plus-phones-pulse-2-nova-2-faridabad'), /Ai\+ Pulse 2/);
  assert.match(aura, /Demo Phone हाथ में/);
  assert.match(aura, /कोई नहीं है टक्कर में/);
  assert.doesNotMatch(aura, /अनुमति ज़रूर लें|redmi-note-17-aura-stage-ois/);
  assert.match(body('phone-exchange-guide'), /Best Mobile Shop in Jawahar Colony कैसे/);
  assert.match(body('new-phones'), /Best Mobile Store in Jawahar Colony</);
});

test('Store gift has one IST deadline, goes live once, and keeps a dated archive after closing', async t => {
  const { iphoneOffer, offerSeconds, offerDigits, offerPhase } = load('data/iphoneOffer');
  const { publishedPosts } = load('data/editorial');
  const { IphoneOffer } = load('components/IphoneOffer');
  const open = Date.parse(iphoneOffer.startsAt);
  const closing = Date.parse('2027-01-10T16:30:00Z');
  const gift = (placement) => renderToStaticMarkup(createElement(IphoneOffer, {placement}));
  const matches = () => publishedPosts().filter(p => p.slug === iphoneOffer.slug);
  t.mock.timers.enable({ apis: ['Date'], now: open - 1 });
  assert.equal(offerPhase(Date.now()), 'pending');
  assert.equal(matches().length, 0);
  assert.equal(gift('home'), '');
  t.mock.timers.setTime(open);
  assert.equal(matches().length, 1);
  assert.equal(matches()[0].publishAt, iphoneOffer.startsAt);
  assert.equal(matches()[0].image, iphoneOffer.image);
  assert.match(iphoneOffer.image, /hotline-plus-htl-3001/);
  assert.ok(fs.existsSync(path.join(root,'public',iphoneOffer.image)));
  assert.equal(offerSeconds(closing-1), 1);
  assert.deepEqual(offerDigits(offerSeconds(closing - 90061000)), ['01','01','01','01']);
  t.mock.timers.setTime(closing-1);
  assert.equal(offerPhase(Date.now()), 'active');
  for (const html of [gift('home'), gift('offers'), await render(iphoneOffer.slug)]) {
    assert.match(html, /role="timer"/);
    assert.match(html, /10 जनवरी 2027/);
    assert.match(html, /रात 10 बजे/);
    assert.match(html, /₹7,449/);
    assert.doesNotMatch(html.replaceAll('₹7,449',''), /₹/);
    assert.match(html, /<details class="mw-gift-info">/);
    assert.match(html, /3D animation Hotline Plus HTL-3001 की photos/);
    assert.doesNotMatch(html, creationCredit);
    assert.match(html, /HTL-3001/);
    assert.match(html, /5\.5 L · 1500 W/);
    assert.doesNotMatch(html, /href="\/compare\?[^"]*htl-3001|class="mw-compare-link"/);
    assert.match(html, /class="mw-gift-sound" aria-pressed="true" aria-label="Music Auto On, बंद करें"/);
    assert.match(html, />Music Auto On</);
    assert.doesNotMatch(html, /<video[^>]*\smuted\b|Music Off/);
    assert.match(html, /<video[^>]*preload="none"[^>]*loop/i);
    assert.doesNotMatch(html, /<video[^>]*\ssrc=|AI से बनी सांकेतिक तस्वीर/);
  }
  assert.ok(gift('home').includes('href="/offers"'));
  assert.ok(gift('offers').includes('href="/posts/' + iphoneOffer.slug + '"'));
  assert.ok(gift('offers').includes(shop.phone.whatsapp));
  t.mock.timers.setTime(closing);
  assert.equal(offerPhase(Date.now()), 'ended');
  assert.equal(offerSeconds(closing), 0);
  assert.equal(offerSeconds(closing+9999999), 0);
  assert.equal(gift('home'), '');
  for (const html of [gift('offers'), await render(iphoneOffer.slug)]) {
    assert.match(html, /Offer समाप्त/);
    assert.doesNotMatch(html, /role="timer"|₹7,449|बिल्कुल FREE/);
    assert.doesNotMatch(html, /mw-motion-toggle|mw-gift-sound/);
  }
  assert.equal(matches().length, 1);
  assert.equal(matches()[0].updatedISO, iphoneOffer.closesAt);
  assert.match((await article.generateMetadata(params(iphoneOffer.slug))).description, /समाप्त/);
  assert.equal(matches()[0].publishAt, iphoneOffer.startsAt);
});

test('17T article has one accessible viewer with its own controls, Ai+ has its own quiz', async t => {
  t.mock.timers.enable({ apis: ['Date'], now: Date.parse('2026-12-28T13:10:00+05:30') });
  const guide = await render('xiaomi-17t-360-view-camera-demo-faridabad');
  assert.equal(guide.split('id="xiaomi-17t-360"').length, 2);
  assert.match(guide, /href="#xiaomi-17t-360"/);
  assert.match(guide, /type="range" min="0" max="360"/);
  for (const colour of ['Violet', 'Blue', 'Black']) assert.ok(guide.includes('aria-label="' + colour + '"'));
  assert.match(guide, /xiaomi-17t-official-colours.png/);
  const ai = await render('ai-plus-phones-pulse-2-nova-2-faridabad');
  assert.doesNotMatch(ai, /id="xiaomi-17t-360"/);
  assert.match(ai, /class="rmedia rmedia-video"><span class="av">/);
  assert.match(ai, /aria-label="Animation चलाएँ"/);
  assert.match(ai, /<video[^>]*preload="none"/);
  assert.doesNotMatch(guide, /rmedia-video/);
  assert.equal((ai.match(/<summary><span>/g) || []).length, 3);
  assert.ok(fs.existsSync(path.join(root, 'public', load('data/aiPlusPost').aiPlusPost.heroVideo.src)));
});

test('The team letter stays readable after the IST birthday feature expires', async t => {
  const { birthdayPost, birthdayPath, birthdayStory, birthdayEnds, showBirthdayGreeting } = load('data/birthdayPost');
  const { BirthdayFeature } = load('components/Birthday');
  const start = Date.parse(birthdayPost.publishAt);
  const feature = placement => renderToStaticMarkup(createElement(BirthdayFeature, { placement }));
  t.mock.timers.enable({ apis: ['Date'], now: start - 1 });
  assert.equal(feature('home'), '');
  assert.equal(feature('about'), '');
  assert.equal(showBirthdayGreeting(start - 1), false);
  await assert.rejects(render(birthdayPost.slug), /Not found/);
  t.mock.timers.setTime(start);
  for (const placement of ['home', 'posts', 'about', 'team']) {
    assert.ok(feature(placement).includes(birthdayPath));
    assert.doesNotMatch(feature(placement), creationCredit);
  }
  assert.ok(fs.existsSync(path.join(root, 'public', birthdayStory)));
  assert.equal(showBirthdayGreeting(Date.parse('2026-12-27T23:59:59.999+05:30')), true);
  assert.equal(birthdayEnds, Date.parse('2026-12-27T18:30:00Z'));
  t.mock.timers.setTime(birthdayEnds);
  assert.equal(feature('home'), '');
  assert.equal(feature('posts'), '');
  assert.ok(feature('team').includes(birthdayPath));
  assert.ok(renderToStaticMarkup(load('app/posts/page').default()).includes(birthdayPath));
  const html = await render(birthdayPost.slug);
  assert.match(html, /आपकी पूरी Mobile World Team/);
  assert.match(html, /Gold Poster डाउनलोड करें/);
  assert.doesNotMatch(html, creationCredit);
  assert.doesNotMatch(html, /2016|2018|₹|mw-gift-motion|इस post के बारे में कुछ पूछना है/);
  assert.equal((html.match(/<h1>/g)||[]).length, 1);
  assert.equal((await article.generateMetadata(params(birthdayPost.slug))).alternates.canonical, birthdayPath);
});

test('29 December lessons open independently at 08:00 and 19:00 IST, with no early metadata or links', async t => {
  const { publishedPosts } = load('data/editorial');
  const times = [
    ['2026-12-29T02:30:00Z', 'ram-kya-hai-phone-memory'],
    ['2026-12-29T13:30:00Z', 'rom-kya-hai-phone-storage'],
  ];
  const hub = () => renderToStaticMarkup(load('app/posts/page').default());
  const latest = () => renderToStaticMarkup(load('components/LatestPost').LatestPost());
  t.mock.timers.enable({ apis: ['Date'], now: Date.parse(times[0][0]) - 1 });
  for (const [instant, slug] of times) {
    const time = Date.parse(instant);
    t.mock.timers.setTime(time - 1);
    assert.ok(!publishedPosts().some(p => p.slug === slug));
    assert.ok(!hub().includes(slug) && !latest().includes(slug));
    assert.deepEqual(await article.generateMetadata(params(slug)), {});
    await assert.rejects(render(slug), /Not found/);
    t.mock.timers.setTime(time);
    const post = publishedPosts().find(p => p.slug === slug);
    assert.equal(Date.parse(post.publishAt), time);
    assert.equal(publishedPosts().filter(p => p.slug === slug).length, 1);
    assert.ok(hub().includes('/posts/' + slug) && latest().includes('/posts/' + slug));
    assert.equal((await article.generateMetadata(params(slug))).openGraph.publishedTime, post.publishAt);
    assert.ok(fs.existsSync(path.join(root, 'public', post.image)));
    const html = await render(slug);
    assert.ok(html.includes('"datePublished":"' + post.publishAt + '"'));
    if (slug === times[0][1]) assert.ok(!html.includes(times[1][1]));
    else assert.ok(html.includes('/posts/' + times[0][1]));
  }
});

test('Every article has a single visible store signature outside SEO metadata', async t => {
  campaigns = defaultCampaigns();
  const now = Date.parse('2100-01-01T00:00:00Z');
  t.mock.timers.enable({ apis: ['Date'], now });
  const posts = load('data/editorial').publishedPosts(new Date(now));
  assert.ok(posts.length > 0);
  for (const {slug} of posts) {
    const html = await render(slug);
    const signature = html.match(/<p data-post-signature=""[^>]*>([\s\S]*?)<\/p>/)?.[1];
    assert.ok(signature?.includes('आपकी अपनी Best Mobile Shop in Faridabad'), slug);
    assert.equal((html.match(/best mobile shop in faridabad/gi) || []).length, 1, slug);
    assert.doesNotMatch(JSON.stringify(await article.generateMetadata(params(slug))), /best mobile shop in faridabad/i, slug);
  }
});

test('New Year family greeting appears once at midnight IST, separate from daily articles', async t => {
  const {newYear2027Post: post} = load('data/newYear2027Post');
  const publish = Date.parse('2027-01-01T00:00:00+05:30');
  const current = load('data/editorial').publishedPosts;
  const page = () => renderToStaticMarkup(load('app/posts/page').default());
  t.mock.timers.enable({apis:['Date'], now:publish-1});
  assert.ok(!current().some(item=>item.slug===post.slug));
  for (const token of [post.title,post.slug,post.image]) assert.ok(!page().includes(token));
  assert.deepEqual(await article.generateMetadata(params(post.slug)), {});
  await assert.rejects(render(post.slug), /Not found/);
  t.mock.timers.setTime(publish);
  assert.equal(current().filter(item=>item.slug===post.slug).length,1);
  assert.equal(post.kicker,'Store Update');
  assert.equal(post.publishAt,'2027-01-01T00:00:00+05:30');
  assert.ok(page().includes('/posts/'+post.slug));
  assert.equal((await article.generateMetadata(params(post.slug))).openGraph.publishedTime,post.publishAt);
  const html=await render(post.slug);
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1);
  assert.equal(html.split('आपकी अपनी Best Mobile Shop in Faridabad').length,2);
  assert.match(html,/ग्राहकों/);
  assert.match(html,/हमारी पूरी Team/);
  assert.match(html,/\.gif" download/);
  assert.doesNotMatch(html,/mw-offer-validity|Gift पूछें|Wedding Season|₹/);
  assert.ok(!renderToStaticMarkup(load('components/LatestPost').LatestPost({skipSlug:post.slug})).includes(post.slug));
  for (const name of [post.image, post.heroVideo.src, post.image.replace('.jpg','.gif')]) {
    assert.ok(fs.existsSync(path.join(root,'public',name)));
  }
});
