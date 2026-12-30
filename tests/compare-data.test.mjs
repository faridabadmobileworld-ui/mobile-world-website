import assert from 'node:assert/strict';
import fs from 'node:fs';
import Module, { createRequire } from 'node:module';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import ts from 'typescript';

// Load the real public catalogue offline. The merchant fixture includes a
// non-public draft and extra private fields to exercise the projection.
const root = fileURLToPath(new URL('../', import.meta.url));
const modules = new Map();
const merchant = [];
function load(file) {
  const base = path.resolve(root, file);
  if (base.endsWith('.json')) return JSON.parse(fs.readFileSync(base, 'utf8'));
  const filename = base + '.ts';
  if (modules.has(filename)) return modules.get(filename).exports;
  const mod = new Module(filename);
  const native = createRequire(filename);
  mod.filename = filename;
  modules.set(filename, mod);
  mod.require = id => {
    if (id === 'server-only') return {};
    if (id === '@/lib/catalog/sanity') return { publicProducts: async () => merchant };
    if (id.startsWith('@/')) return load(id.slice(2));
    if (id.startsWith('.')) return load(path.resolve(path.dirname(filename), id));
    return native(id);
  };
  const compilerOptions = { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true };
  mod._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions, fileName: filename }).outputText, filename);
  return mod.exports;
}

const { rangeChoiceId, hotlineChoiceId } = load('lib/compare/ids');
const { loadComparison } = load('lib/compare/server');
const { GET } = load('app/api/compare/route');
const { publicPhoneGuides } = load('lib/catalog/guides');
const { ranges } = load('data/departments');
const { phoneModels } = load('data/catalog');
const { items: cards } = load('data/content');
const { comparisonHref } = load('lib/commerce/comparison');
const { defaultChoice, findChoice } = load('lib/commerce/discovery');
const { validId } = load('lib/commerce/core');
const guides = publicPhoneGuides();
const secret = 'private-fixture';
merchant.push({ ...guides[0], id: 'hidden-draft', verified: false },
  { ...guides[0], values: { ...guides[0].values, spec_007: secret }, sources: [secret], description: secret });
const request = query => new Request('https://example.test/api/compare?' + query);
const values = (response, key) => response.groups.flatMap(g => g.rows).find(r => r.key === key)?.values;

test('All current public choices resolve to unique IDs and safe picker data', async () => {
  const data = await loadComparison({});
  const ids = [...new Set([...phoneModels, ...guides, ...cards].map(e => e.id))];
  for (const range of ranges) {
    ids.push(rangeChoiceId(range.id));
    for (const brand of range.brands) ids.push(rangeChoiceId(range.id, '', brand));
    for (const pair of range.options) ids.push(rangeChoiceId(range.id, pair.join(' ').trim()));
  }
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.every(validId));
  assert.deepEqual(new Set(data.items.map(i => i.id)), new Set(ids));
  assert.equal(data.items.filter(i => i.kind === 'model').length, guides.length);
  assert.ok(data.items.every(i => i.href.startsWith('/') && i.category && i.name));
  assert.equal(data.groups.length, 0);
  const body = JSON.stringify(data);
  assert.ok(gzipSync(body).length < 60000);
  assert.doesNotMatch(body, /private-fixture|hidden-draft|spec_007|₹|stock_quantity|\.xlsx/);
});

test('One phone can be compared with two distinct RAM and colour selections, using public rows only', async () => {
  const { items } = await loadComparison({});
  const item = items.find(i => i.id === 'xiaomi-redmi-note-17-pro-max');
  const choices = [defaultChoice(item), findChoice(item, '12gb Matcha Green')];
  const url = new URL(comparisonHref(choices), 'https://example.test');
  const params = Object.fromEntries(url.searchParams);
  const data = await loadComparison(params);
  assert.deepEqual(data.choices, choices);
  assert.equal(data.invalid, false);
  assert.deepEqual(values(data, 'spec_026'), choices.map(c => item.variants.find(v => v.key === c.variant).ram));
  assert.deepEqual(values(data, 'spec_028'), choices.map(c => item.variants.find(v => v.key === c.variant).storage));
  assert.match(data.columns[1].picture.src, /-green-/);
  assert.equal(data.groups.length, 10, 'no unsupported warranty section');
  const changes = await loadComparison({ ...params, different: '1' });
  assert.equal(values(changes, 'spec_001'), undefined);
  assert.ok(changes.groups.length > 0);
  const stale = await loadComparison({ ...params, v2: 'missing' });
  assert.equal(stale.invalid, true);
  assert.deepEqual(stale.choices, [choices[0]]);
});

test('Hotline and Skyline air fryers show the exact product, capacity and explicit power only', async () => {
  const skyline = rangeChoiceId('air-fryers', 'Skyline 5116 digital air fryer 5.2 L');
  const data = await loadComparison({ m1: hotlineChoiceId, m2: skyline });
  assert.equal(data.invalid, false);
  assert.equal(data.columns[0].item.name, 'Hotline Plus HTL-3001 5.5 L 1500 W');
  assert.equal(data.columns[0].picture.src, '/images/hotline-plus-htl-3001.webp');
  assert.equal(data.columns[1].picture.src, '');
  assert.deepEqual(values(data, 'capacity'), ['5.5 L', '5.2 L']);
  assert.deepEqual(values(data, 'power'), ['1500 W', '']);
  const purifier = rangeChoiceId('air-purifiers', 'Eureka Forbes Aeroguard AP 175W');
  assert.equal(values(await loadComparison({ m1: purifier }), 'power'), undefined);
});

test('Brands, ranges and model guides have separate identities and never acquire fictional variants', async () => {
  const sony = rangeChoiceId('smart-tv', '', 'Sony');
  const lg = rangeChoiceId('smart-tv', '', 'LG');
  const data = await loadComparison({ m1: sony, m2: lg, m3: rangeChoiceId('smart-tv') });
  assert.equal(data.invalid, false);
  assert.deepEqual(values(data, 'spec_001'), ['Sony', 'LG', '']);
  assert.equal((await loadComparison({ m1: sony, c1: 'White' })).invalid, true);
  const guide = data.items.find(i => i.kind === 'guide');
  const limited = await loadComparison({ m1: guide.id, m2: cards[0].id });
  assert.equal(limited.invalid, false);
  assert.equal(limited.groups.length, 1);
  assert.equal(values(limited, 'spec_026'), undefined);
  assert.equal(values(limited, 'spec_046'), undefined);
});

test('Inline comparison matches full page data and drops duplicate keys, private values and stale identifiers', async () => {
  const id = guides[0].id;
  const url = new URLSearchParams({ m1: id, m2: id, m3: 'hidden-draft' });
  const response = await GET(request(url));
  assert.match(response.headers.get('cache-control'), /no-store/);
  assert.match(response.headers.get('x-robots-tag'), /noindex/);
  const body = await response.json();
  assert.deepEqual(body, await loadComparison(Object.fromEntries(url)));
  assert.equal(body.invalid, true);
  assert.equal(body.columns.length, 1);
  assert.equal(body.columns[0].item.href, '/catalog/' + guides[0].slug);
  assert.doesNotMatch(JSON.stringify(body), /private-fixture|hidden-draft|spec_007|₹|stock_quantity|\.xlsx/);
  const dup = await (await GET(request('m1=' + id + '&m1=' + id))).json();
  assert.equal(dup.invalid, true);
  assert.equal(dup.choices.length, 0);
  assert.equal((await GET(request('m1=' + 'x'.repeat(4097)))).status, 414);
});
