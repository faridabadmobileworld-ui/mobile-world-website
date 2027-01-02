import assert from 'node:assert/strict';
import fs from 'node:fs';
import Module, { createRequire } from 'node:module';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import ts from 'typescript';

// Load the real route, metadata, manifest and server data. No network calls to Sanity or Blob.
const root = fileURLToPath(new URL('../', import.meta.url));
const modules = new Map();
function load(file) {
  const base = path.resolve(root, file);
  const filename = base.endsWith('.json') ? base : base + (fs.existsSync(base + '.ts') ? '.ts' : '.tsx');
  if (filename.endsWith('.json')) return JSON.parse(fs.readFileSync(filename, 'utf8'));
  if (modules.has(filename)) return modules.get(filename).exports;
  const mod = new Module(filename);
  const native = createRequire(filename);
  mod.filename = filename;
  modules.set(filename, mod);
  mod.require = id => {
    if (id === 'server-only' || id.endsWith('.css')) return {};
    if (id === 'next/navigation') return { ...native(id), useRouter: () => ({}), useSearchParams: () => new URLSearchParams() };
    if (id === '@/lib/catalog/sanity') return { publicProducts: async () => [guides[0]] };
    if (id.startsWith('@/')) return load(id.slice(2));
    if (id.startsWith('.')) return load(path.resolve(path.dirname(filename), id));
    return native(id);
  };
  const compilerOptions = { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true };
  mod._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions }).outputText, filename);
  return mod.exports;
}

const guides = load('lib/catalog/guides').publicPhoneGuides();
const { shop } = load('data/shop');

test('Smartphones links directly to each approved guide once in the initial HTML', async () => {
  const route = load('app/products/[category]/page');
  for (const { category } of route.generateStaticParams()) {
    const html = renderToStaticMarkup(await route.default({ params: Promise.resolve({ category }) }));
    const links = Array.from(html.matchAll(/href="(\/phones\/[^"]+)"/g), match => match[1]);
    const expected = category === 'smartphones' ? guides.map(p => '/phones/' + p.slug) : [];
    assert.deepEqual(links.sort(), expected.sort());
    const article = load('data/category-guides').categoryGuides[category].article;
    assert.match(article.href, /^\/(posts\/|visit#|contact#)/);
    assert.ok(html.includes('href="' + article.href + '"'));
    assert.match(html, /href="\/visit"/);
  }
});

test('Editorial and CMS pages describe a WebPage with a matching breadcrumb, never a store offer', async () => {
  for (const section of ['phones', 'catalog']) {
    const route = load('app/' + section + '/[slug]/page');
    const products = section === 'phones' ? guides : [guides[0]];
    for (const { slug, updatedAt, image, imageAlt } of products) {
      const params = Promise.resolve({ slug });
      const href = '/' + section + '/' + slug;
      const metadata = await route.generateMetadata({ params });
      const html = renderToStaticMarkup(await route.default({ params }));
      assert.equal(metadata.alternates.canonical, href);
      assert.match(metadata.title, /Faridabad/);
      assert.match(metadata.description, /उपलब्धता/);
      const page = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
      assert.equal(page['@type'], 'WebPage');
      assert.equal(page.dateModified, new Date(updatedAt).toISOString());
      assert.ok(Date.parse(updatedAt) >= Date.parse(load('data/published-phone-guides.json').galleryUpdatedAt));
      assert.deepEqual(page.primaryImageOfPage, {
        '@type': 'ImageObject', url: new URL(image, shop.siteUrl).href, caption: imageAlt,
      });
      assert.doesNotMatch(html, /schema\.org\/Product\b/);
      for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
        assert.doesNotMatch(JSON.stringify(JSON.parse(json)), /"Product"|"Offer"|"AggregateRating"/);
      }
      assert.equal(page.description, metadata.description);
      assert.equal(page.url, shop.siteUrl + href);
      assert.ok(html.includes(shop.phone.whatsapp + '?text='));
      assert.ok(html.includes(shop.phone.tel));
      assert.ok(!html.includes('spec_007'));
      assert.doesNotMatch(html, /Official India (price )?reference|₹|%E2%82%B9|mp-price-amount|referencePrices/);
      assert.doesNotMatch(JSON.stringify(metadata), /₹|spec_007|referencePrices/);
      assert.match(html, /आपकी पसंद/);
      assert.equal(page.breadcrumb['@type'], 'BreadcrumbList');
      assert.deepEqual(page.breadcrumb.itemListElement.map(i => i.item),
        ['/', '/products', '/products/smartphones', href].map(p => shop.siteUrl + p));
      assert.doesNotMatch(JSON.stringify(page), /"Product"|"offers"|"aggregateRating"|"review"|₹|spec_007/);
      for (const link of ['/visit', '/finance', '/posts/phone-exchange-guide']) assert.ok(html.includes('href="' + link + '"'));
    }
  }
});

test('Unverified A7 range has no cross-region specification link', () => {
  const { phoneModels, catalogueGuideReference } = load('data/catalog');
  const model = phoneModels.find(m => m.id === 'xiaomi-redmi-a7-a7-pro-4g');
  assert.equal(catalogueGuideReference(model).source, '');
  assert.ok(!guides.some(guide => guide.id === model.id));
});

test('Regeneration still serves only approved product categories', async () => {
  const route = load('app/products/[category]/page');
  assert.notEqual(route.dynamicParams, false);
  for (const category of ['unlisted-test', 'constructor']) {
    const args = { params: Promise.resolve({ category }) };
    await assert.rejects(route.generateMetadata(args), /NEXT_HTTP_ERROR_FALLBACK;404/);
    await assert.rejects(route.default(args), /NEXT_HTTP_ERROR_FALLBACK;404/);
  }
});

test('Homepage opens a valid three-phone comparison and matching shop enquiries', () => {
  const { FeaturedRedmi } = load('components/FeaturedRedmi');
  const { redmiStock } = load('data/redmi-stock');
  const { comparisonChoices } = load('lib/commerce/comparison');
  const { modelListing } = load('lib/commerce/model');
  const html = renderToStaticMarkup(FeaturedRedmi());
  const url = html.match(/href="(\/compare\?[^"]+)"/)[1].replaceAll('&amp;', '&');
  const params = Object.fromEntries(new URL(url, shop.siteUrl).searchParams);
  const { invalid, choices } = comparisonChoices(params, guides.map(g => modelListing(g, '/phones/' + g.slug)));
  assert.equal(invalid, false);
  assert.deepEqual(choices.map(c => c.productId), redmiStock.models.map(m => m.id));
  assert.equal(choices.length, 3);
  assert.equal((html.match(/aria-selected="true"/g) || []).length, 1);
  assert.ok(!html.includes('spec_007'));
  for (const m of redmiStock.models) {
    assert.ok(html.includes('href="/phones/' + m.slug + '"'));
    assert.ok(html.includes(shop.phone.whatsapp + '?text=' + encodeURIComponent('नमस्ते Mobile World! मुझे ' + m.name)));
  }
});

test('Catalogue, comparison and cart summary render without public amounts', async () => {
  const { modelListing } = load('lib/commerce/model');
  const { defaultChoice } = load('lib/commerce/discovery');
  const { comparisonHref } = load('lib/commerce/comparison');
  const { ProductExplorer } = load('components/ProductExplorer');
  const { OrderSummary } = load('components/commerce/ShoppingLists');
  const { items, navCategories } = load('data/content');
  const listings = guides.map(g => modelListing(g, '/phones/' + g.slug));
  const choices = listings.slice(0, 2).map(defaultChoice);
  const params = Object.fromEntries(new URL(comparisonHref(choices), shop.siteUrl).searchParams);
  const compare = await load('app/compare/page').default({ searchParams: Promise.resolve(params) });
  const html = [
    renderToStaticMarkup(createElement(ProductExplorer, { categories: navCategories, items, listings })),
    renderToStaticMarkup(compare),
    renderToStaticMarkup(createElement(OrderSummary, { lines: choices.map(choice => ({ ...choice, quantity: 1 })) })),
  ];
  assert.match(html[0], /Xiaomi 17T/);
  for (const category of navCategories) {
    assert.equal(html[0].split('id="' + category.slug + '"').length, 2, category.slug);
  }
  assert.match(html[1], /<table>/);
  assert.match(html[2], /Shopping summary/);
  for (const text of [...html, JSON.stringify(listings), JSON.stringify(guides)]) {
    assert.doesNotMatch(text, /Official India (price )?reference|spec_007|₹|%E2%82%B9|"prices?"|"amount"|referencePrices/i);
  }
});

test('New Year greeting follows IST and separates seasonal copy from prices', () => {
  const { NewYear, showNewYear } = load('components/NewYear');
  assert.equal(showNewYear(Date.parse('2026-12-24T18:29:59Z')), false);
  assert.equal(showNewYear(Date.parse('2026-12-24T18:30:00Z')), true);
  assert.equal(showNewYear(Date.parse('2027-01-07T18:29:59Z')), true);
  assert.equal(showNewYear(Date.parse('2027-01-07T18:30:00Z')), false);
  const html = renderToStaticMarkup(createElement(NewYear));
  assert.match(html,/Happy New Year/);
  assert.match(html,/919953335535/);
  assert.doesNotMatch(html,/₹|spin|gamble|discount/i);
  const offers = renderToStaticMarkup(createElement(load('app/CurrentOffers').CurrentOffers));
  assert.match(offers, /Specifications/);
  assert.doesNotMatch(offers,/offer-reference|₹|Official India reference/);
});

test('Each retail range has its own real page, anchor and store enquiry without retail offers', async () => {
  const { ranges, rangeHref } = load('data/departments');
  const route = load('app/products/[category]/page');
  const { guideSlugs, categoryHref } = load('data/category-links');
  assert.deepEqual(route.generateStaticParams().map(p => p.category).sort(), [...guideSlugs].sort());
  assert.equal(new Set(ranges.map(r => r.id)).size, 43);
  assert.deepEqual(ranges.map(g => g.brands.length),[5,5,18,19,13,11,9,19,10,5,10,12,16,5,3,5,2,1,7,11,12,4,2,2,6,5,5,2,2,7,10,9,2,5,11,8,2,4,15,12,1,4,1]);
  for (const group of ranges) {
    assert.equal(group.brands.length,new Set(group.brands).size);
    assert.equal(group.options.length,new Set(group.options.map(pair=>pair.join(' ').trim())).size,group.id);
  }
  for (const category of guideSlugs) {
    const params = Promise.resolve({ category });
    const html = renderToStaticMarkup(await route.default({params}));
    const metadata = await route.generateMetadata({params});
    const path = categoryHref(category);
    assert.equal(metadata.alternates.canonical, path);
    assert.doesNotMatch(html, /\b(?:desktop|monitor)s?\b|मॉनिटर|डेस्कटॉप|₹|priceCurrency|aggregateRating|spec_007/i);
    const structured = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
    const list = structured.find(s=>s['@type']==='CollectionPage').mainEntity;
    assert.equal(list.numberOfItems,list.itemListElement.length);
    assert.ok(list.numberOfItems>0);
    for (const row of list.itemListElement) assert.ok(html.includes('id="'+new URL(row.url).hash.slice(1)+'"'));
    for (const group of ranges.filter(g => g.category===category)) {
      assert.equal(rangeHref(group), path+'#'+group.id);
      const card = html.split('id="'+group.id+'"')[1].split('</article>')[0];
      const messages = [...card.matchAll(/href="(https:\/\/wa.me\/[^"]+)"/g)].map(m=>{
        const target = new URL(m[1]);
        assert.equal(target.pathname,'/919953335535');
        return target.searchParams.get('text');
      });
      assert.equal(messages.length, group.brands.length+1);
      for (const brand of group.brands) assert.ok(messages.some(m=>m.includes(brand+' '+group.name)),brand);
    }
  }
});

test('Public staff profiles are reachable from header search and use local portraits', () => {
  const { buildSearchIndex, searchIn } = load('data/search');
  const index = buildSearchIndex();
  const team = renderToStaticMarkup(createElement(load('app/team/page').default));
  const queries = {
    satish: ["Satish", "Mr. Satish Nagar", "Floor Manager", "सतीश नागर", "सतीश जी", "Satish Nagar", "फ्लोर मैनेजर"],
    pooja: ["Miss. Pooja", "पूजा जी", "Puja social media", "पूजा फ्लोर"],
    sona: ["Sona Jangra", "सोना जांगड़ा", "सोना स्टोर", "Sona posts"],
    gaurav: ["Gaurav Thakur", "गौरव ठाकुर", "MI Specialist", "Redmi Specialist", "शाओमी विशेषज्ञ", "गौरव कैमरा", "Gourav Redmi", "Xiaomi/Redmi Specialist"],
    yogesh: ["Yogesh Goyal", "योगेश गोयल", "MI promoter", "Yogesh Specialist", "Xiaomi Brand Promoter", "Redmi storage Yogesh", "योगेश स्टोरेज"],
    manoj: ["Manoj Gola", "मनोज गोला", "Samsung Promoter", "मनोज गैलेक्सी", "Samsung Manoj"],
    gajender: ["Gajender Chauhan", "गजेंद्र चौहान", "Motorola Promoter", "Gajendra Moto", "गजेन्द्र मोटोरोला"],
    ranveer: ["Ranveer Singh Rana", "राणा जी", "Whirlpool Promoter", "Whirlpool Specialist", "रणवीर सिंह राणा", "Ranvir Whirlpool", "Rana washing machine", "राणा फ़्रिज", "राणा वॉशिंग मशीन", "Whirlpool refrigerator Rana"],
    ankush: ["Ankush Arora", "अंकुश अरोड़ा", "Bajaj Finance Executive", "बजाज फाइनेंस अंकुश", "Bajaj EMI", "अंकुश पेपर"],
  };
  const members = load('data/team').teamMembers;
  assert.deepEqual(members.map(m => m.id), Object.keys(queries));
  // Product queries keep their product or guide first and also surface the right team member.
  for (const [query, id] of [['Redmi storage', 'yogesh'], ['Whirlpool refrigerator', 'ranveer']]) {
    const hits = searchIn(index, query);
    assert.ok(hits.some(hit => hit.h === '/team#' + id), query);
    assert.ok(!hits[0].h.startsWith('/team#'), query);
  }
  const portraits = members.map(m => m.portrait).filter(Boolean);
  assert.equal(portraits.length, 9);
  assert.equal(new Set(portraits).size, portraits.length);
  assert.equal(index.filter(e => e.h.startsWith('/team#')).length, members.length);
  assert.equal(members.find(m => m.id === 'satish').name, 'Mr. Satish Nagar');
  assert.equal(members.find(m => m.id === 'pooja').name, 'Miss. Pooja');
  assert.equal(members.find(m => m.id === 'gaurav').role, 'Xiaomi/Redmi Specialist');
  assert.equal(members.find(m => m.id === 'yogesh').role, 'Xiaomi/Redmi Specialist');
  assert.equal(members.find(m => m.id === 'ranveer').role, 'Whirlpool Specialist');
  for (const id of ['gaurav', 'yogesh']) {
    assert.ok(searchIn(index, 'Xiaomi/Redmi Specialist').some(hit => hit.h === '/team#' + id));
  }
  for (const member of members) {
    for (const query of [member.name, ...queries[member.id]]) {
      const [hit] = searchIn(index, query);
      assert.equal(hit?.h, '/team#' + member.id, query);
      assert.equal(hit?.t, member.name, query);
      assert.equal(hit?.k, member.role, query);
    }
    assert.ok(team.includes(`href="#${member.id}"`));
    assert.equal(team.split(`id="${member.id}"`).length, 2);
    assert.ok(team.includes(renderToStaticMarkup(member.name)) && team.includes(renderToStaticMarkup(member.role)));
    assert.equal(member.bio.length, 2);
    for (const paragraph of member.bio) assert.ok(team.includes(renderToStaticMarkup(paragraph)));
    assert.ok(team.includes(encodeURIComponent(member.portrait)) || team.includes(member.portrait));
    assert.ok(fs.existsSync(path.join(root, 'public', member.portrait)));
  }
});

test('Header and catalogue support shop spellings without crossing departments or merging TV brands', () => {
  const {buildSearchIndex,searchIn} = load('data/search');
  const {findRanges} = load('data/departments');
  const entries = buildSearchIndex();
  const first = q=>searchIn(entries, q)[0]?.h;
  for (const [q,key] of [['Mivi','mivi'],['Infinix','infinix'],['Ai+','ai-plus'],['AI Plus','ai-plus']]) {
    assert.equal(first(q), '/products?brand='+key+'#smartphones', q);
  }
  assert.doesNotMatch(JSON.stringify(entries),/monitors?|desktops?|मॉनिटर|डेस्कटॉप/i);
  for (const [q,id,brand] of [
    ['hp old laptop','used-laptops','HP'],['New ASUS laptops','new-laptops','ASUS'],
    ['mi ultra TV','smart-tv','Mi Ultra'],['mi tv','smart-tv','Mi / Xiaomi'],['xiaomi tv','smart-tv','Mi / Xiaomi'],
    ['ibf fridge','fridges','IFB'],['IFB washing machine','washers','IFB'],
    ['जेब्रो','speakers','Zebronics'],['jebronics speaker','speakers','Zebronics'],
    ['analsa otg','otg','INALSA'],['Inalsa एयर फ्रायर','air-fryers','INALSA'],
    ['Eureka Forbes air purifier','air-purifiers','Eureka Forbes'],['kaff चूल्हा','cooktops','KAFF'],
    ['liveguard battery','power-backup','Livguard'],['bluestar ac','ac','Blue Star'],
    ['Sujata मिक्सर','mixer-grinders','Sujata'],['IFB microwave','ovens','IFB'],
    ['bluestar water dispenser','water-dispensers','Blue Star'],['voltas dispensor','water-dispensers','Voltas'],
    ['Swiss Militery speaker','speakers','Swiss Military'],['movie star speaker','speakers','Movie Stars'],
    ['heiyer water','water-dispensers','Haier'],['atlante water dispenser','water-dispensers','Atlantis'],
    ['Havells water dispenser','water-dispensers','Havells'],
    ['heier water dispenser','water-dispensers','Haier'],['Haier वॉटर डिस्पेंसर','water-dispensers','Haier'],
  ]) {
    const matches = findRanges('all',q);
    assert.ok(matches.some(r=>r.id===id && r.brands.length===1 && r.brands[0]===brand),q);
    assert.ok(first(q)?.endsWith('#'+id),q+' did not lead to '+id);
  }
  assert.deepEqual(findRanges('all','water dispenser')[0].brands, ['Blue Star','Voltas','Haier','Havells','Atlantis']);
  assert.equal(findRanges('all','xiaomi ultra tv').length,0);
  assert.equal(findRanges('refrigerators','Sony').length,0);
});

test('The installed app and privacy page reflect the store hours, family history and current offsite links', () => {
  const manifest = load('app/manifest').default();
  assert.equal(manifest.id, '/');
  assert.match(manifest.description, /सुबह 10 से रात 10 बजे तक। हर महीने की आख़िरी तारीख़ को बंद/);
  const html = renderToStaticMarkup(createElement(load('app/privacy/page').default));
  assert.ok(html.includes('हमारे परिवार का business '+shop.legacyStartYear+' में एक छोटी सी किराना दुकान से शुरू हुआ'));
  assert.match(html,/YouTube का link/);
  assert.match(html,/Instagram पर हमारी photos/);
  assert.doesNotMatch(html,/YouTube का embedded player|youtube-nocookie|Instagram के server/);
});

test('Retired prize announcements, fallback, slide and artwork are absent without removing independent offers', () => {
  const home = fs.readFileSync(path.join(root,'app/page.tsx'),'utf8');
  const { shoppingSlides } = load('data/storefront');
  const hero = renderToStaticMarkup(createElement(load('components/ShoppingHero').ShoppingHero));
  const retired = /diwali|दिवाली|विजेता|festival-highlights|FestivalHighlights|mw-festival-gifts|Result कैसे पता करें|Helicopter यात्रा/i;
  for (const text of [home, hero, JSON.stringify(shoppingSlides)]) assert.doesNotMatch(text,retired);
  assert.match(home,/<IphoneOffer /);
  assert.match(home,/<CurrentOffers /);
  for (const id of ['accessories','finance','exchange']) assert.ok(shoppingSlides.some(slide => slide.id === id));
  for (const file of ['images/mw-diwali-2026','images/mw-festival-gifts-2026','festival-v2/helicopter',
    'festival-v2/pilgrimage-panorama','wedding-season/mandap-4k','wedding-season/rings-card']) {
    assert.equal(fs.existsSync(path.join(root,'public',file+'.webp')),false,file);
  }
});

test('Retired phone questionnaire is absent from home, navigation and catalogue', () => {
  const html = [load('components/HomeBody').HomeBody, load('components/FeaturedRedmi').FeaturedRedmi]
    .map(component => renderToStaticMarkup(createElement(component))).join('');
  assert.doesNotMatch(html,/phone[ -]?finder|mw-finder/i);
  assert.match(html,/href="\/compare/);
  for (const file of ['app/products/page.tsx','components/SiteHeader.tsx','app/storefront.css']) {
    assert.doesNotMatch(fs.readFileSync(path.join(root,file),'utf8'),/phone[ -]?finder|mw-finder/i);
  }
});

test('All phone logos and every confirmed department mark resolve to local artwork', () => {
  const { phoneBrands, homepageBrands } = load('data/catalog');
  const { departmentMarks, phoneMarks } = load('data/brand-marks');
  const { ranges } = load('data/departments');
  const { BrandRanges } = load('components/BrandRanges');
  assert.deepEqual(phoneBrands.map(b=>b.slug).sort(), homepageBrands.map(b=>b.slug).sort());
  for (const { slug, logo } of homepageBrands) {
    assert.equal(logo,phoneMarks[slug]);
    assert.ok(logo && fs.existsSync(path.join(root,'public',logo)), slug);
  }
  const brands = new Set(ranges.flatMap(g=>g.brands));
  assert.equal(brands.size,124);
  assert.equal(Object.keys(departmentMarks).length,56);
  const html = renderToStaticMarkup(createElement(BrandRanges,{ groups:ranges }));
  for (const name of brands) {
    if (!departmentMarks[name]) assert.ok(html.includes('data-brand="'+name+'"' ) && html.includes('<span>'+name+'</span>'),name);
  }
  for (const [name,mark] of Object.entries(departmentMarks)) {
    assert.ok(brands.has(name),name);
    assert.ok(fs.existsSync(path.join(root,'public',mark)),name);
    assert.ok(html.includes('src="'+mark+'"'),name);
  }
  assert.notEqual(departmentMarks['Mi Ultra'],departmentMarks['Mi / Xiaomi']);
  assert.equal(departmentMarks['Mi / Xiaomi'],phoneMarks.xiaomi);
});

test('New Year artwork has three selectable images and a local play control', () => {
  const { OccasionSlides } = load('components/OccasionSlides');
  const html = renderToStaticMarkup(createElement(OccasionSlides));
  assert.equal((html.match(/class="occasion__dot"/g) || []).length,3);
  assert.equal((html.match(/aria-hidden="false"/g) || []).length,1);
  assert.ok(html.includes('class="occasion__play"'));
  const pictures = [...html.matchAll(/data-photo="\d+"[^>]*><img[^>]+?src="([^"]+)"/g)];
  assert.equal(new Set(pictures.map(m=>m[1])).size,3);
});

test('Useful links lead to canonical department and store pages before any browser interaction', () => {
  const { MoreLinks } = load('components/MoreLinks');
  const { RelatedPhones } = load('components/RelatedPhones');
  const categories = ['/products/smartphones', '/products/laptops-tablets', '/products/televisions'];
  for (const [current, targets] of [
    ['/posts', categories], ['/finance', categories],
    ['/contact', ['/visit', '/repairing']], ['/after-sales-support', ['/visit', '/repairing']],
    ['/returns', ['/repairing', '/visit']], ['/visit', ['/repairing']], ['/repairing', ['/visit']],
  ]) {
    const html = renderToStaticMarkup(createElement(MoreLinks, { current }));
    const links = [...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(links).size, 3);
    assert.ok(!links.includes(current));
    for (const target of targets) assert.ok(links.includes(target), current + ' → ' + target);
  }
  const options = guides.map(product => ({ product, href: '/phones/' + product.slug }));
  const html = renderToStaticMarkup(createElement(RelatedPhones, { current: guides[0], options }));
  assert.match(html, /href="\/products\/smartphones"/);
});

test('Purchases and collection stay in-store with no home delivery, including large appliances', () => {
  assert.equal(load('lib/commerce/availability').onlineOrderingEnabled, false);
  const terms = renderToStaticMarkup(createElement(load('app/terms/page').default));
  assert.match(terms, /एक ही दुकान/);
  assert.match(terms, /online order या payment नहीं लेते/);
  assert.match(terms, /id="delivery"/);
  assert.match(terms, /TV, Fridge या AC/);
  assert.match(terms, /No Delivery/);
  assert.match(terms, /फ़िलहाल हम Home Delivery नहीं करते/);
  assert.match(load('app/terms/page').metadata.description, /Delivery उपलब्ध नहीं है/);
  const footer = renderToStaticMarkup(createElement(load('components/SiteFooter').SiteFooter));
  assert.match(footer, /href="\/terms#delivery"[^>]*>[^<]*No Delivery/);
  const { serviceCards, livePosts } = load('data/content');
  const oldOffers = /Delivery का इंतज़ाम|Delivery की व्यवस्था|Delivery कैसे तय करें|Delivery की request|Delivery के लिए पूरा पता|भाड़ा ग्राहक|भाड़ा आपका|Delivery मुफ़्त|free (?:home )?delivery|same[- ]day delivery|href="\/(?:checkout|cart)(?:[?#"])/i;
  assert.doesNotMatch(JSON.stringify([shop.services, serviceCards, livePosts()]), oldOffers);
  for (const route of ['terms', 'returns', 'after-sales-support', 'visit', 'contact', 'finance', 'privacy']) {
    const page = load('app/' + route + '/page');
    const html = renderToStaticMarkup(createElement(page.default));
    assert.doesNotMatch(JSON.stringify(page.metadata) + html, oldOffers, route);
    if (route !== 'terms' && route !== 'finance') {
      assert.match(html, /href="\/terms#delivery"/, route);
      assert.match(html, /Home Delivery उपलब्ध नहीं है/, route);
    }
    if (route === 'visit') {
      assert.match(html, /खरीदारी सिर्फ़ दुकान पर होती है/);
      const faq = [...html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/g)]
        .map(([, text]) => JSON.parse(text)).find(data => data['@type'] === 'FAQPage');
      const answer = faq.mainEntity.find(item => item.name.includes('Home Delivery')).acceptedAnswer.text;
      assert.match(answer, /Home Delivery उपलब्ध नहीं है/);
      assert.ok(html.includes('<p>' + answer + '</p>'));
    }
  }
  const summary = fs.readFileSync(path.join(root, 'public/llms.txt'), 'utf8');
  assert.doesNotMatch(summary, oldOffers);
  assert.match(summary, /No Delivery/);
});

test('Used-phone warranty is distinct from exchange and used laptops', async () => {
  const policy = /Second-hand Phone पर कोई guarantee या warranty नहीं मिलती/;
  for (const route of ['terms', 'returns', 'after-sales-support']) {
    const page = load('app/' + route + '/page');
    const html = renderToStaticMarkup(createElement(page.default));
    assert.match(html, policy);
    if (route === 'returns') {
      assert.match(html, /id="used-phones"/);
      assert.match(html, /पुराने Laptop/);
      assert.match(html, /id="exchange"/);
    }
  }
  const phones = load('app/products/[category]/page');
  const html = renderToStaticMarkup(await phones.default({ params: Promise.resolve({ category:'smartphones' }) }));
  assert.match(html, policy);
});

test('Phone spotlight leads with all four enabled guides and keeps Old is Gold distinct', () => {
  const { CurrentOffers } = load('app/CurrentOffers');
  const { FeaturedRedmi } = load('components/FeaturedRedmi');
  const settings = load('lib/campaigns/core').defaultCampaigns();
  const spotlight = () => renderToStaticMarkup(createElement(CurrentOffers, {settings}));
  const html = spotlight();
  const classic = renderToStaticMarkup(FeaturedRedmi());
  assert.deepEqual([...html.matchAll(/id="series-([^"]+)"/g)].map(m=>m[1]),
    ['vivo-v80-5g','vivo-v80-fe','xiaomi-17t','oppo-f35-pro-5g']);
  assert.equal(((html + classic).match(/<h1\b/g) || []).length,1);
  assert.ok(!html.includes('Redmi Note 14') && classic.includes('Old is Gold'));
  settings.items['vivo-v80-fe'].enabled = false;
  assert.ok(!spotlight().includes('vivo-v80-fe'));
  assert.doesNotMatch(html + classic,/₹|spec_007/);
});

test('The India Note 17 5G links to the Aura comparison only once it is published', async t => {
  const route = load('app/phones/[slug]/page');
  const href = 'href="/posts/redmi-note-17-5g-aura-edition-india"';
  const render = async slug => renderToStaticMarkup(await route.default({ params: Promise.resolve({ slug }) }));
  const when = Date.parse('2026-12-26T19:00:00+05:30');
  // Only the blog clock travels back, never the later product approval.
  const editorial=load('data/editorial'), real=editorial.publishedPosts;
  const posts=t.mock.method(editorial,'publishedPosts',()=>real(new Date(when-1)));
  assert.ok(!(await render('redmi-note-17-5g')).includes(href));
  posts.mock.mockImplementation(()=>real(new Date(when)));
  assert.equal((await render('redmi-note-17-5g')).split(href).length - 1, 1);
  assert.ok(!(await render('redmi-note-17-pro-5g')).includes(href));
});

test('Only the exact Xiaomi 17T model offers the registered 360° view and matching guide', async t => {
  const editorial=load('data/editorial'), real=editorial.publishedPosts;
  t.mock.method(editorial,'publishedPosts',()=>real(new Date('2026-12-28T13:10:00+05:30')));
  const route = load('app/phones/[slug]/page');
  const render = async slug => renderToStaticMarkup(await route.default({ params: Promise.resolve({ slug }) }));
  const phone = await render('xiaomi-17t');
  assert.match(phone, /href="#xiaomi-17t-360"/);
  assert.equal(phone.split('id="xiaomi-17t-360"').length, 2);
  assert.match(phone, /href="\/posts\/xiaomi-17t-360-view-camera-demo-faridabad"/);
  assert.doesNotMatch(await render('redmi-note-17-5g'), /xiaomi-17t-360/);
});

test('Specific appliance requests match one label, offer a shop enquiry and disclose no private amounts', () => {
  const { findRanges, ranges } = load('data/departments');
  const { buildSearchIndex, searchIn } = load('data/search');
  const { BrandRanges } = load('components/BrandRanges');
  const index=buildSearchIndex();
  for (const [query,id,subject] of [
    ['lg front load','washers','LG Front load'],
    ['LG non inverter split AC','ac','LG Non-inverter split AC'],
    ['Exide IHST 1350','power-backup','Exide IHST 1350'],
    ['AMARON AR150TT54','power-backup','Amaron AR150TT54'],
    ['luminous rc26000','power-backup','Luminous RC26000 Pro'],
    ['skyline 5116','air-fryers','Skyline 5116'],
    ['rockwell rvc550','visi-coolers','Rockwell RVC-550'],
    ['blue star swc60120ss','water-coolers','Blue Star SWC60120SS'],
    ['HP 585 printer','printers','HP Smart Tank 585'],
    ['havells azeo 25l','electric-geysers','Havells Azeo Pro 4S 25 L'],
    ['singer sonata','sewing-machines','Singer Sonata'],
  ]) {
    const matched=findRanges('all',query);
    const found=matched.find(g=>g.id===id);
    assert.equal(found?.options.length,1,query);
    const html=renderToStaticMarkup(createElement(BrandRanges,{groups:[found],catalogue:true}));
    const href=html.match(/class="range-specific" href="([^"]+)"/)?.[1];
    assert.ok(href,query);
    const url=new URL(href);
    assert.equal(url.host,'wa.me');
    assert.equal(url.pathname,'/919953335535');
    assert.ok(url.searchParams.get('text').includes(subject),query);
    assert.equal(searchIn(index,query)[0].h,'/products?q='+encodeURIComponent(query)+'#product-search',query);
  }
  assert.equal(findRanges('all','Exide AR150TT54').length,0);
  assert.equal(findRanges('all','LG window AC')[0].id,'window-ac');
  assert.deepEqual(findRanges('all','mi tv').map(g=>g.id),['smart-tv']);
  assert.equal(findRanges('all','LG inverter split AC')[0].options.length,1);
  assert.equal(ranges.find(g=>g.id==='power-backup').options.filter(([b])=>b).length,26);
  assert.doesNotMatch(JSON.stringify(ranges),/price_inr|stock_quantity|tally|spec_007|₹|[?][0-9]|\d{3,}\s*\(\d{3,}\)/i);
  for (const {options} of ranges) {
    for (const [brand,label] of options) {
      assert.doesNotMatch(brand + ' ' + label, /\b(?:MRP|INR|Rs\.?|price|cost)\b|\/-|@ *\d+/i);
    }
  }
});

test('Each phone gallery uses local, model-specific images and distinct labelled frames', async () => {
  const { phoneGalleries } = load('data/phone-gallery');
  const { phoneModels, catalogueGuideReference } = load('data/catalog');
  const exactModels = phoneModels.filter(model => !catalogueGuideReference(model).isSeries);
  assert.deepEqual(Object.keys(phoneGalleries).sort(), exactModels.map(model => model.id).sort());
  for (const guide of guides) assert.ok(phoneGalleries[guide.id],guide.id);
  for (const [id, gallery] of Object.entries(phoneGalleries)) {
    const model = phoneModels.find(m => m.id === id);
    assert.ok(model && !catalogueGuideReference(model).isSeries, id);
    const guide = guides.find(p => p.id === id);
    assert.ok(gallery.views.length >= 2 && gallery.views[gallery.hero.view], id);
    const views = new Set();
    for (const v of gallery.views) {
      assert.match(v.src, /^\/images\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9._-]+$/);
      assert.ok(fs.existsSync(path.join(root, 'public', v.src)) && v.width > 0 && v.height > 0, v.src);
      assert.ok(v.alt.includes(gallery.name) && v.label, v.alt);
      views.add(JSON.stringify([v.src,v.crop]));
      if (v.crop) {
        // Some close-ups have a higher-resolution local source than their full view.
        const detailSource = {
          'google-pixel-10-pro': '/images/mw-studio-google-pixel-10-pro.webp',
          'google-pixel-10-pro-xl': '/images/mw-studio-google-pixel-10-pro-xl.webp',
          'samsung-galaxy-a57-5g': '/images/mw-studio-samsung-galaxy-a-series-2026.webp',
        };
        assert.ok(v.src === detailSource[id] || gallery.views.some(full => !full.crop && full.src === v.src),v.src);
        const [w,h] = v.crop.aspectRatio.split('/').map(Number);
        const width = parseFloat(v.crop.width);
        const height = width * v.height / v.width * w / h;
        for (const [length,start] of [[width,v.crop.left],[height,v.crop.top]]) {
          assert.ok(parseFloat(start) <= 0 && length + parseFloat(start) >= 99.98, v.alt);
        }
      }
    }
    assert.equal(views.size, gallery.views.length);
    if (guide) {
      for (const src of [guide.image, ...guide.variants.filter(v => v.imageVerified && v.image).map(v => v.image)]) {
        assert.ok(gallery.views.some(v => v.src === src && !v.crop),src);
      }
      const route = load('app/phones/[slug]/page');
      const html = renderToStaticMarkup(await route.default({params:Promise.resolve({slug:guide.slug})}));
      assert.match(html,/class="pg-open"/);
      assert.equal((html.match(/class="pg-strip"/g) || []).length,1);
    }
  }
});

test('Store hours stay accurate before hydration, even on the alternate home page', () => {
  const { LiveBadge, NextClosure } = load('components/StoreStatus');
  assert.equal(renderToStaticMarkup(createElement(NextClosure)), '');
  assert.doesNotMatch(renderToStaticMarkup(createElement(LiveBadge)), /रोज़|<i[ >]/);
  for (const key of ['showcase', 'visit']) {
    const { metadata } = load('app/' + key + '/page');
    assert.match(metadata.description, /आख़िरी तारीख़/);
    assert.equal(metadata.description, metadata.openGraph.description);
    assert.equal(metadata.description, metadata.twitter.description);
    if (key === 'showcase') assert.equal(metadata.robots.index, false);
  }
});

test('Auxiliary phone and comparison links have their own descriptions without indexing them', async () => {
  const { phoneModels, modelDisplayName } = load('data/catalog');
  const { generateMetadata } = load('app/products/guide/[id]/page');
  const compare = load('app/compare/page').metadata;
  assert.match(compare.description, /features/);
  assert.equal(compare.robots.index, false);
  for (const phone of phoneModels.filter(model => !guides.some(g => g.id === model.id))) {
    const meta = await generateMetadata({params: Promise.resolve({id:phone.id})});
    assert.equal(meta.robots.index, false);
    assert.ok(meta.description.includes(modelDisplayName(phone)));
    assert.equal(meta.description, meta.openGraph.description);
    assert.equal(meta.description, meta.twitter.description);
  }
});

test('December closure matches the store calendar and expires at midnight in Faridabad', () => {
  const { DecemberClosure } = load('components/DecemberClosure');
  const { monthlyClosureDates } = load('data/schema');
  const render = iso => renderToStaticMarkup(createElement(DecemberClosure, { now: Date.parse(iso) }));
  assert.equal(render('2026-12-28T18:29:59.999Z'), '');
  for (const iso of ['2026-12-28T18:30:00Z', '2026-12-30T08:00:00Z', '2026-12-31T18:29:59.999Z']) {
    const html = render(iso);
    const [day] = monthlyClosureDates(new Date(iso), 1);
    assert.ok(html.includes('dateTime="' + day + '"'));
    assert.match(html, /गुरुवार, 31 दिसंबर 2026/);
    assert.match(html, /Mobile World पूरे दिन बंद रहेगा/);
    assert.match(html, /शुक्रवार, 1 जनवरी 2027 को सुबह 10 बजे/);
    assert.match(html, /href="\/visit"/);
  }
  assert.equal(render('2026-12-31T18:30:00Z'), '');
  assert.equal(render('2027-12-31T00:00:00Z'), '');
});
