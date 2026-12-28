import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import Module, { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';

// All tests run offline with synthetic settings and browser data.
function load(name, dependencies = {}) {
  const file = fileURLToPath(new URL(name, import.meta.url));
  const mod = new Module(file);
  const native = createRequire(file);
  if (name.includes('campaigns/')) dependencies['@/lib/catalog/public-price'] = load('../lib/catalog/public-price.ts');
  mod.require = id => Object.hasOwn(dependencies, id) ? dependencies[id] : native(id);
  const { outputText } = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
    fileName: file,
  });
  mod._compile(outputText, file);
  return mod.exports;
}
const core = load('../lib/campaigns/core.ts');
const rewards = load('./spin-rewards.ts');
const source = name => fs.readFileSync(new URL(name, import.meta.url), 'utf8');
test('Public game, preview, issuance and former dashboard routes are absent', () => {
  for (const path of ['./SpinWheel.tsx', './spin-actions.ts', './spin-wheel.css', './admin/spin/page.tsx']) {
    assert.equal(fs.existsSync(new URL(path, import.meta.url)), false);
  }
  for (const path of ['./page.tsx', './privacy/page.tsx', './terms/page.tsx', './admin/campaigns/CampaignEditor.tsx',
    './admin/analytics/AnalyticsDashboard.tsx', './admin/business/BusinessDashboard.tsx']) {
    assert.doesNotMatch(source(path), /wheelPreview|spin-wheel|playSpin|SpinWheel|items\.spin|Spin Wheel|\/admin\/spin/);
  }
  const route = source('./admin/issued-codes/page.tsx');
  assert.match(route, /index: false/);
  assert.match(route, /force-dynamic/);
  assert.match(route, /await adminSnapshot\(\)/);
});
test('Persisted settings, old forms, cached reads and storage failure cannot revive retired campaigns', async () => {
  const saved = core.defaultCampaigns();
  saved.items.spin = { enabled: true, start: '', end: '', note: 'obsolete' };
  saved.items.diwali = { ...saved.items.spin };
  saved.items.gifts = { ...saved.items.spin };
  saved.items.redmi.enabled = false;
  saved.revision = 9;
  let fail = false, stale = false;
  const store = load('../lib/campaigns/store.ts', {
    'server-only': {}, './core': core, 'next/cache': { unstable_cache: f => () => stale ? saved : f() },
    '@/app/spin-store': { readPrivate: async () => { if (fail) throw new Error('offline'); return { value: saved }; } },
  });
  stale = true;
  const fromOldCache = await store.publicCampaigns();
  stale = false;
  for (const items of [
    fromOldCache.items,
    core.defaultCampaigns().items, core.validateCampaigns(saved.items, saved.items),
    (await store.readCampaigns()).items, (await store.publicCampaigns()).items, (await store.publicCampaigns(true)).items,
  ]) {
    for (const id of ['spin', 'diwali', 'gifts']) assert.equal(Object.hasOwn(items, id), false);
    assert.equal(JSON.stringify(items).includes('obsolete'), false);
  }
  assert.equal((await store.readCampaigns()).revision, 9);
  assert.equal((await store.publicCampaigns()).items.redmi.enabled, false);
  assert.equal(saved.items.spin.enabled, true);
  saved.items.redmi.note = 'Galaxy A56 38999';
  assert.equal((await store.publicCampaigns()).items.redmi.note, '');
  assert.equal((await store.readCampaigns()).items.redmi.note, 'Galaxy A56 38999');
  fail = true;
  assert.deepEqual((await store.publicCampaigns()).items, Object.fromEntries(core.campaignIds.map(id => [id, { enabled: core.isFeaturedModel(id), start: '', end: '', note: '' }])));
});
test('Browser copy appears only for an existing receipt without a form, demo, new grant or network request', () => {
  const render = raw => {
    const { SavedReceipt } = load('./terms/SavedReceipt.tsx', {
      'react': { ...React, useSyncExternalStore: () => raw },
      '../spin-rewards': rewards,
    });
    return renderToStaticMarkup(React.createElement(SavedReceipt));
  };
  const old = { campaign: rewards.LEGACY_SPIN_CAMPAIGN, rewardId: 'mini-speaker', phoneLast4: '0000', code: 'MW26-AAAAAA-BBBBBB-CCCCCC-DDDDDD' };
  for (const input of [null, 'invalid', JSON.stringify({ ...old, code: 'DEMO' }), JSON.stringify({ ...old, campaign: 'unknown' })]) {
    assert.equal(render(input), '');
  }
  const html = render(JSON.stringify(old));
  assert.ok(html.includes(old.code));
  assert.match(html, /Mini Speaker/);
  assert.doesNotMatch(html, /<form|<input|<a |<details open|spin|wheel/i);
  assert.doesNotMatch(source('./terms/SavedReceipt.tsx'), /fetch\(|setItem\(|spin-actions/);
  assert.match(source('./terms/page.tsx'), /₹5,000 से अधिक/);
});
