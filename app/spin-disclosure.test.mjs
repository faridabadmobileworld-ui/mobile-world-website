import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import Module, { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';

// Use only in-memory data and a mock action boundary. Exercise the real JSX,
// campaign predicates and disclosure checks without issuing any live rewards.
function load(name, dependencies = {}) {
  const file = fileURLToPath(new URL(name, import.meta.url));
  const mod = new Module(file);
  const native = createRequire(file);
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
const inactive = core.defaultCampaigns().items.spin;
const active = { ...inactive, enabled: true };
const render = (campaign, saved = null, demo = false) => {
  const { SpinWheel } = load('./SpinWheel.tsx', {
    'react': { ...React, useSyncExternalStore: (subscribe, read) =>
      subscribe.name === 'subscribeToCoupon' ? JSON.stringify(saved) : read() },
    'next/navigation': { useSearchParams: () => new URLSearchParams(demo ? 'wheelPreview=1' : '') },
    'next/link': { default: 'a' },
    '@/components/MotionHeading': { MotionHeading: 'h2' },
    '@/components/Icons': { IconArrow: () => null, IconWhatsApp: () => null },
    '@/data/shop': { shop: { phone: { whatsapp: 'https://example.invalid/' } } },
    '@/lib/campaigns/core': core,
    './spin-actions': {}, './spin-rewards': rewards, './spin-wheel.css': {},
  });
  return renderToStaticMarkup(React.createElement(SpinWheel, { campaign }));
};
test('Active Spin discloses eligibility, odds and privacy before the first field and requires opt-in', () => {
  const html = render({ ...active, start: '2000-01-01', end: '2099-01-01' });
  const before = html.slice(0, html.indexOf('id="spin-phone"'));
  for (const text of ['₹5,000 से अधिक', 'एक product पर एक code', 'छोटे accessories', 'संभावना अलग', '/terms#spin-wheel-terms', '/privacy#spin-wheel-privacy', '(IST)']) {
    assert.ok(before.includes(text), text);
  }
  assert.match(html, /type="checkbox"[^>]*required/);
  assert.doesNotMatch(html, / checked/);
  assert.match(html, /type="submit"[^>]*disabled/);
  assert.match(html, /Marketing के लिए अलग सहमति/);
});
test('Missing or closed campaign hides the offer, preserves old benefits and allows harmless demo', () => {
  assert.equal(inactive.enabled, false);
  for (const config of [inactive, { ...active, start: '2099-01-01' }, { ...active, end: '2000-01-01' }]) {
    assert.equal(render(config), '');
    const coupon = { campaign: rewards.LEGACY_SPIN_CAMPAIGN, rewardId: 'mini-speaker', phoneLast4: '0000', code: 'MW26-AAAAAA-BBBBBB-CCCCCC-DDDDDD' };
    const html = render(config, coupon);
    assert.ok(html.includes(coupon.code));
    assert.match(html, /Mini Speaker/);
    assert.doesNotMatch(html, /5,000|spin-phone/);
  }
  const demo = render(inactive, null, true);
  assert.match(demo, /DEMO MODE/);
  assert.doesNotMatch(demo, /spin-phone/);
});
test('Server refuses missing consent, stale notice and inactive campaign before issuing rewards', async t => {
  const previous = process.env.SPIN_WHEEL_SECRET;
  t.after(() => {
    if (previous === undefined) delete process.env.SPIN_WHEEL_SECRET;
    else process.env.SPIN_WHEEL_SECRET = previous;
  });
  process.env.SPIN_WHEEL_SECRET = 'test-secret-only-never-used-in-production';
  const notice = rewards.SPIN_NOTICE_VERSION;
  let issued = 0;
  let spin = inactive;
  const { playSpin } = load('./spin-actions.ts', {
    '@/lib/campaigns/core': core,
    '@/lib/campaigns/store': { publicCampaigns: async fresh => { assert.equal(fresh, true); return { items: { spin } }; } },
    'next/headers': { headers: async () => new Headers() },
    './spin-core': { normalizeSpinPhone: () => '9999900000', createSpinCoupon: () => ({}) },
    './spin-store': { saveSpin: async (_phone, coupon, version) => { assert.equal(version, notice); issued++; return coupon; } },
    './spin-rewards': rewards,
  });
  assert.equal((await playSpin('9999900000', true, notice)).ok, false);
  spin = active;
  assert.equal((await playSpin('9999900000', false, notice)).ok, false);
  assert.equal((await playSpin('9999900000', true, 'outdated')).ok, false);
  assert.equal(issued, 0);
  assert.equal((await playSpin('9999900000', true, notice)).ok, true);
  assert.equal(issued, 1);
});
