import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import ts from 'typescript';

// Exercise the real site identity and sitemap without credentials or remote I/O.
function load(name, mocks = {}) {
  const source = readFileSync(new URL('../' + name + '.ts', import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const out = {};
  new Function('exports', 'require', outputText)(out, id => {
    assert.ok(Object.hasOwn(mocks, id), id);
    return mocks[id];
  });
  return out;
}
const shopModule = load('data/shop');
const { shop } = shopModule;
const { localBusinessSchema, monthlyClosureDates } = load('data/schema', { '@/data/shop': shopModule });

test('Google Business Profile uses distinct Call and WhatsApp numbers', () => {
  const business = localBusinessSchema(new Date('2026-12-25T08:00:00Z'));
  assert.equal(business.name, 'MOBILE WORLD');
  assert.equal(shop.phone.display, '093152 12131');
  const address = 'shop no 3896/661, 29, Gurudwara Rd, Block F, Jawahar Colony, Faridabad, Haryana 121005';
  assert.equal(shopModule.fullAddress, address);
  const { streetAddress, addressLocality, addressRegion, postalCode } = business.address;
  assert.equal([streetAddress, addressLocality, addressRegion + ' ' + postalCode].join(', '), address);
  assert.deepEqual(business.geo, { '@type':'GeoCoordinates', latitude:28.3623195, longitude:77.2879336 });
  assert.equal(new URL(business.hasMap).searchParams.get('query_place_id'), 'ChIJw6bWIk_dDDkRR9Rx0-q8xVE');
  const info = readFileSync(new URL('../public/llms.txt',import.meta.url),'utf8');
  for (const value of [business.name, address, shop.phone.display]) assert.ok(info.includes(value));
  assert.equal(shop.phone.whatsapp, 'https://wa.me/919953335535');
  assert.equal(shop.phone.whatsappDisplay, '+91 99533 35535');
  assert.equal(shop.phone.whatsappDisplay.replace(/\D/g,''), new URL(shop.phone.whatsapp).pathname.slice(1));
  assert.ok(info.includes(shop.phone.whatsappDisplay));
  assert.equal(shop.phone.tel, 'tel:+919315212131');
  assert.equal(business.contactPoint.url, shop.phone.whatsapp);
  assert.equal('tel:' + business.telephone, shop.phone.tel);
  assert.equal(business.contactPoint.telephone, '+919315212131');
  assert.notEqual(business.telephone, shop.phone.grievanceTel.slice(4));
  assert.ok(!Object.hasOwn(business, 'foundingDate'));
  assert.ok(!Object.hasOwn(shop, 'foundingYear'));
  assert.deepEqual(shopModule.legacy.map(entry => entry.year), ['1973', '1996', '2006', 'आज']);
  assert.doesNotMatch(info, /2016|2018/);
  assert.equal(business.legalName, shop.registeredName);
  assert.equal(business.openingHoursSpecification[0].dayOfWeek.length, 7);
  assert.deepEqual(business.specialOpeningHoursSpecification.slice(0,3).map(x => x.validThrough),
    ['2026-12-31','2027-01-31','2027-02-28']);
});

test('Previously saved showroom clips use the current public files without editing the saved gallery', async () => {
  const collection = load('lib/gallery/collection', { '@/data/shop': shopModule });
  const saved = collection.initialGallery();
  const story = saved.posts.find(post => post.id === 'our-story');
  const current = structuredClone(saved);
  const clip = story.media.at(-1);
  assert.equal(clip.src, '/journey/era-today.mp4');
  assert.equal(clip.poster, '/journey/era-today.jpg');
  clip.src = '/journey/era-2016.mp4';
  clip.poster = '/journey/era-2016.jpg';
  const { readGallery } = load('lib/gallery/store', {
    'server-only': {}, react: { cache: fn => fn },
    '@/app/spin-store': { readPrivate: async () => ({ value: saved }) },
    './collection': collection, './core': {},
  });
  const prior = process.env.BLOB_STORE_ID;
  try {
    process.env.BLOB_STORE_ID = 'local-fixture';
    assert.deepEqual(await readGallery(), current);
    assert.equal(clip.src, '/journey/era-2016.mp4');
    assert.equal(clip.poster, '/journey/era-2016.jpg');
  } finally {
    if (prior === undefined) delete process.env.BLOB_STORE_ID;
    else process.env.BLOB_STORE_ID = prior;
  }
});

test('Month-end closure rolls at midnight in Faridabad, including leap years', () => {
  assert.deepEqual(monthlyClosureDates(new Date('2026-12-31T18:29:59Z'), 2), ['2026-12-31','2027-01-31']);
  assert.deepEqual(monthlyClosureDates(new Date('2026-12-31T18:30:00Z'), 2), ['2027-01-31','2027-02-28']);
  assert.deepEqual(monthlyClosureDates(new Date('2028-01-31T18:30:00Z'), 2), ['2028-02-29','2028-03-31']);
});

test('The editorial birthday video appears once in Gallery without writing to the owner feed', () => {
  const { withTribute, tributeId } = load('lib/gallery/editorial');
  const { browse, postCover, galleryPriceIssue } = load('lib/gallery/core', {
    './media-rules': load('lib/gallery/media-rules'),
    '../catalog/public-price': load('lib/catalog/public-price'),
  });
  const managed = Object.freeze([{ id:'update', title:'Notice', caption:'', media:[] }]);
  const posts = withTribute(managed);
  assert.equal(posts[0].id, tributeId);
  assert.deepEqual(posts.slice(1), managed);
  assert.deepEqual(withTribute(posts), posts);
  assert.equal(galleryPriceIssue(posts[0]), '');
  assert.equal(browse(posts, 'videos', 'vivo Tarun', 1).total, 1);
  assert.equal(browse(posts, 'photos', 'vivo', 1).total, 0);
  assert.equal(postCover(posts[0]), '/images/vivo-tarun-birthday-2026.webp');
  assert.equal(posts[0].media[0].src, '/videos/vivo-tarun-birthday-2026.mp4');
});

test('Sitemap advertises only genuine content dates, public URLs and published gallery covers', async () => {
  const sitemap = load('app/sitemap', {
    '@/lib/gallery/editorial': load('lib/gallery/editorial'),
    '@/data/shop': shopModule,
    '@/data/team': load('data/team'),
    '@/lib/gallery/store': { publicGallery: async () => [
      { id:'notice', media:[], updatedAt:'' },
      { id:'visit', updatedAt:'2026-12-23T16:00:00.000Z', media:[{kind:'video',poster:'/cover.jpg'}] },
    ] },
    '@/data/category-guides': {categoryGuides:load('data/category-guides').categoryGuides},
    '@/data/content': {navCategories:[{slug:'laptops-tablets',image:'/laptop.webp'}]},
    '@/data/editorial': {publishedPosts:()=>[
      {slug:'exchange', dateISO:'2026-09-01', updatedISO:'2026-10-26'},
      {slug:'arrival', dateISO:'2026-11-01'},
    ]},
    '@/lib/catalog/sanity': { publicProducts:async()=>[] },
    '@/lib/catalog/guides': { publicPhoneGuides:()=>[
      { id: 'abc', slug: 'a', image: '/images/front.webp', updatedAt: '2026-12-28T02:35:41Z' },
    ] },
    '@/data/phone-gallery': { phoneGalleries: { abc: { views: [
      {src:'/images/front.webp'}, {src:'/images/back.webp'}, {src:'/images/back.webp'},
      {src:'https://example.com/image.webp'},
    ] } } },
  }).default;
  const entries = await sitemap();
  const rows = new Map(entries.map(r => [r.url.slice(shop.siteUrl.length), r]));
  assert.equal(rows.size, entries.length);
  for (const path of ['/', '/about', '/visit', '/reviews', '/privacy', '/terms', '/contact', '/returns', '/after-sales-support', '/finance']) {
    assert.equal(rows.get(path).lastModified, '2027-01-02');
  }
  for (const path of ['/repairing', '/team']) {
    assert.equal(rows.get(path).lastModified, '2026-12-28');
  }
  assert.deepEqual(rows.get('/team').images, load('data/team').teamMembers.map(member => shop.siteUrl + member.portrait));
  assert.deepEqual(rows.get('/phones/a').images, ['/images/front.webp','/images/back.webp'].map(src => shop.siteUrl + src));
  assert.equal(rows.get('/phones/a').lastModified.toISOString(), '2026-12-28T02:35:41.000Z');
  for (const path of ['/phones', '/products/smartphones', '/gallery', '/gallery/notice']) {
    assert.ok(rows.has(path) && !rows.get(path).lastModified);
  }
  assert.equal([...rows.keys()].filter(path => path.startsWith('/products/')).length, 9);
  assert.deepEqual(rows.get('/products/laptops-tablets').images, [shop.siteUrl + '/laptop.webp']);
  assert.equal(rows.get('/products/televisions').images, undefined);
  for (const path of ['/visit', '/repairing', '/products/smartphones']) {
    const [image] = rows.get(path).images;
    assert.ok(image.startsWith(shop.siteUrl + '/'));
    const src = new URL(image).pathname;
    const page = path.startsWith('/products/') ? '/products/[category]' : path;
    assert.ok(readFileSync(new URL('../app' + page + '/page.tsx', import.meta.url), 'utf8').includes(src));
  }
  assert.equal(rows.get('/posts/exchange').lastModified.toISOString().slice(0,10), '2026-10-26');
  assert.equal(rows.get('/posts/arrival').lastModified.toISOString().slice(0,10), '2026-11-01');
  assert.deepEqual(rows.get('/gallery/visit').images, [shop.siteUrl + '/cover.jpg']);
  assert.deepEqual(rows.get('/gallery/vivo-tarun-birthday-2026').images,
    [shop.siteUrl + '/images/vivo-tarun-birthday-2026.webp']);
  assert.ok(entries.every(e => e.url.startsWith(shop.siteUrl + '/') && !e.url.includes('/admin')));
});

test('Home and Reviews show the same Google count with an explicit India timestamp', () => {
  const { googleRating, ratingCheckedLabel } = load('data/reviewPicks', { './shop': shopModule });
  assert.equal(googleRating.url, shopModule.readReviewsUrl);
  assert.match(googleRating.checkedAt, /T\d{2}:\d{2}:\d{2}\+05:30$/);
  assert.ok(Number.isInteger(googleRating.count) && googleRating.count > 0);
  assert.ok(googleRating.average > 0 && googleRating.average <= 5);
  assert.match(ratingCheckedLabel.replace(/\s/g, ' '), /^\d+ .+ \d{4} · \d{1,2}:\d{2} (AM|PM) IST$/);
  for (const route of ['app/page.tsx', 'app/reviews/page.tsx']) {
    assert.match(readFileSync(new URL('../' + route, import.meta.url), 'utf8'), /<ReviewSlides[\s/>]/);
  }
  const slides = readFileSync(new URL('../components/ReviewSlides.tsx', import.meta.url), 'utf8');
  assert.ok(slides.includes('<time dateTime={checkedAt}>{ratingCheckedLabel}</time>'));
});

test('Review links open the selected card and WhatsApp lets the visitor pick a recipient', () => {
  const { reviewPicks, reviewShare } = load('data/reviewPicks', { './shop': shopModule });
  const page = shop.siteUrl + '/reviews';
  const ids = new Set();
  for (const review of [undefined, ...reviewPicks]) {
    const { url, text, whatsapp } = reviewShare(review);
    const link = new URL(whatsapp);
    assert.equal(url, review ? page + '?review=' + review.id + '#' + review.id : page + '?share=ratings');
    assert.equal(link.origin + link.pathname, 'https://api.whatsapp.com/send');
    assert.deepEqual([...link.searchParams], [['text', text + '\n' + url]]);
    if (!review) continue;
    assert.match(review.id, /^[a-z0-9-]+$/);
    assert.ok(!ids.has(review.id));
    ids.add(review.id);
    assert.ok(text.includes(review.name) && text.includes(review.comment));
  }
  assert.ok(ids.size > 0);
});

test('Google review and map actions point to the public store, separate from Get directions', () => {
  const { googlePlaceId, writeReviewUrl, readReviewsUrl, shopMapEmbedUrl } = shopModule;
  assert.equal(googlePlaceId, new URL(shop.social.googleMaps).searchParams.get('query_place_id'));
  assert.equal(writeReviewUrl, 'https://search.google.com/local/writereview?placeid=' + googlePlaceId);
  const location = '0x390cdd4f22d6a6c3:0x51c5bcead371d447';
  assert.equal(readReviewsUrl, 'https://www.google.com/maps/place//data=!4m4!3m3!1s' + location + '!9m1!1b1');
  assert.equal(new URL(shopMapEmbedUrl).pathname, '/maps/embed');
  assert.ok(new URL(shopMapEmbedUrl).searchParams.get('pb').includes(location));
});

test('Each public section uses its own real social image and shares preserve the canonical path', () => {
  const { withSocialMetadata } = load('lib/page-metadata', { '@/data/shop': shopModule });
  const paths = ['/', '/about', '/team', '/gallery', '/products', '/finance', '/visit', '/contact',
    '/returns', '/repairing', '/after-sales-support', '/phones', '/compare', '/reviews', '/posts', '/offers', '/privacy', '/terms'];
  for (const path of paths) {
    const meta = withSocialMetadata({ title: 'Mobile World', alternates: { canonical: path } });
    const [cover] = meta.openGraph.images;
    assert.equal(meta.twitter.images[0].url, cover.url);
    assert.equal(cover.url === '/og-image.jpg', path === '/', path);
    const bytes = readFileSync(new URL('../public' + cover.url, import.meta.url));
    assert.ok(bytes.length > 0);
    if (cover.url.startsWith('/share/')) assert.equal(bytes.readUInt16BE(0), 0xffd8);
  }
  const page = { title: 'Review', alternates: { canonical: '/reviews' } };
  const preview = withSocialMetadata(page, undefined, '/reviews?share=ratings');
  assert.equal(preview.openGraph.images[0].url, '/share/reviews-v2.jpg');
  assert.equal(preview.openGraph.url, '/reviews?share=ratings');
  assert.equal(preview.alternates.canonical, '/reviews');
  assert.equal(withSocialMetadata(page, '/model.jpg').openGraph.images[0].url, '/model.jpg');
});
