import assert from 'node:assert/strict';
import fs from 'node:fs';
import Module, { createRequire } from 'node:module';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { renderToStaticMarkup } from 'react-dom/server';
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
    assert.match(html, /href="\/posts\//);
    assert.match(html, /href="\/visit"/);
  }
});

test('Editorial and CMS pages describe a WebPage with a matching breadcrumb, never a store offer', async () => {
  for (const section of ['phones', 'catalog']) {
    const route = load('app/' + section + '/[slug]/page');
    const products = section === 'phones' ? guides : [guides[0]];
    for (const { slug } of products) {
      const params = Promise.resolve({ slug });
      const href = '/' + section + '/' + slug;
      const metadata = await route.generateMetadata({ params });
      const html = renderToStaticMarkup(await route.default({ params }));
      assert.equal(metadata.alternates.canonical, href);
      assert.match(metadata.title, /Faridabad/);
      assert.match(metadata.description, /उपलब्धता/);
      const page = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
      assert.equal(page['@type'], 'WebPage');
      assert.equal(page.description, metadata.description);
      assert.equal(page.url, shop.siteUrl + href);
      assert.ok(html.includes(shop.phone.whatsapp + '?text='));
      assert.ok(html.includes(shop.phone.tel));
      assert.ok(!html.includes('spec_007'));
      if (section === 'phones' && slug === 'vivo-v80-5g') {
        assert.match(html, /Official India price reference/);
        assert.match(html, /dateTime="2026-11-25"/i);
      }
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
