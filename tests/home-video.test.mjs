import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import { setImmediate } from 'node:timers/promises';
import ts from 'typescript';

function compile(component) {
  const source = readFileSync(new URL('../components/' + component + '.tsx', import.meta.url), 'utf8');
  return ts.transpileModule(source, { compilerOptions: {
    target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX,
  } }).outputText;
}
const productCode = compile('HomeProductVideo');
const giftCode = compile('GiftMotion');
const denied = () => new DOMException('Blocked by autoplay policy', 'NotAllowedError');

// A deterministic media element lets us reproduce both browser policies and
// races where an old play() rejects after the next viewport entry.
function player(policy = () => Promise.resolve(), gift = false) {
  const calls = [];
  const media = Object.assign(new EventTarget(), {
    muted: false, paused: true, currentTime: 0, loads: 0,
    hasAttribute(name) { return name === 'src' && !!this.src; },
    load() { this.loads++; },
    pause() { this.paused = true; },
    play() {
      calls.push(this.muted);
      return policy(this, calls.length).then(() => { this.paused = false; this.dispatchEvent(new Event('playing')); });
    },
  });
  const document = Object.assign(new EventTarget(), {hidden: false, documentElement: {dataset: {}}});
  const gestures = new Map();
  const register = document.addEventListener.bind(document);
  document.addEventListener = (name, fn, ...args) => {
    if (name === 'click' || name === 'pointerup') gestures.set(name, fn);
    register(name, fn, ...args);
  };
  const motion = Object.assign(new EventTarget(), {matches: false});
  const window = new EventTarget();
  const exports = {};
  let cleanup, visible, effect, muted;
  class IntersectionObserver {
    constructor(fn, opts) { if (!opts.rootMargin) visible = fn; }
    observe() {}
    disconnect() {}
  }
  Object.assign(window, { IntersectionObserver, matchMedia: () => motion, setTimeout() {}, clearTimeout() {} });
  runInNewContext(gift ? giftCode : productCode, {
    exports, window, document, DOMException, matchMedia: window.matchMedia, IntersectionObserver,
    require(id) {
      if (id === 'react') return {
        useRef: current => ({current}),
        useState: initial => { muted = initial; return [initial, value => {muted = value;}]; },
        useEffect: fn => {effect = fn;},
      };
      if (id === './WebsiteAnalytics') return {trackAction() {}};
      if (id === 'next/image') return 'img';
      if (id === '@/data/iphoneOffer') return {iphoneOffer: {closesAt: new Date(Date.now()+60000).toISOString()}};
      return createRequire(import.meta.url)(id);
    },
  });
  const [video, button, play] = gift
    ? exports.GiftMotion({alt: 'Gift'}).props.children[1].props.children
    : exports.HomeProductVideo().props.children;
  video.props.ref.current = media;
  media.muted = Boolean(video.props.muted);
  cleanup = effect();
  return {
    media, calls, document, motion, window, cleanup, toggle: button.props.onClick, playPause: play?.props.onClick,
    get muted() { return muted; },
    gesture: (type, control = false) => gestures.get(type)({isTrusted: true, target: {closest: () => control}}),
    show: (...values) => visible(values.map(value => ({ isIntersecting:value, intersectionRatio:Number(value) }))),
  };
}

test('Gift tries sound first, pauses outside the viewport and retains the visitor’s mute and position', async () => {
  const p = player(undefined, true);
  p.show(false);
  assert.equal(p.media.src, undefined);
  p.show(true);
  await setImmediate();
  assert.deepEqual(p.calls, [false]);
  p.media.currentTime = 4;
  p.show(true, false);
  assert.ok(p.media.paused);
  p.show(true);
  await setImmediate();
  p.toggle();
  p.show(false);
  p.show(true);
  await setImmediate();
  assert.deepEqual(p.calls, [false, false, true]);
  p.toggle();
  assert.equal(p.media.currentTime, 4);
  assert.equal(p.media.muted, false);
  p.playPause();
  p.show(false);
  p.show(true);
  await setImmediate();
  assert.ok(p.media.paused);
  p.cleanup();
});

test('Gift falls back on policy denial, retries sound on return and replays only the first manual unmute', async () => {
  const p = player(v => v.muted ? Promise.resolve() : Promise.reject(denied()), true);
  p.show(true);
  await setImmediate();
  p.media.currentTime = 3;
  p.show(false);
  p.show(true);
  await setImmediate();
  assert.deepEqual(p.calls, [false, true, false, true]);
  assert.equal(p.media.currentTime, 3);
  p.toggle();
  assert.equal(p.media.muted, false);
  assert.equal(p.media.currentTime, 0);
  p.media.currentTime = 5;
  p.toggle();
  p.toggle();
  assert.equal(p.media.currentTime, 5);
  p.cleanup();
});

test('Gift Auto On unlocks once on a real tap, keeps explicit Off until refresh and skips controls', async () => {
  const policy = v => v.muted ? Promise.resolve() : Promise.reject(denied());
  const p = player(policy, true);
  assert.equal(p.media.muted, false);
  p.show(true);
  await setImmediate();
  assert.equal(p.muted, 'waiting');
  p.media.currentTime = 4;
  p.document.dispatchEvent(new Event('click'));
  p.gesture('pointerup', true);
  p.gesture('click', true);
  assert.equal(p.media.muted, true);
  p.gesture('pointerup');
  assert.equal(p.media.muted, false);
  assert.equal(p.media.currentTime, 0);
  p.media.currentTime = 2;
  p.gesture('click');
  assert.equal(p.media.currentTime, 2);
  p.toggle();
  p.gesture('click');
  p.show(false);
  p.show(true);
  await setImmediate();
  assert.equal(p.media.muted, true);
  assert.equal(p.muted, 'off');
  p.cleanup();
  const refreshed = player(policy, true);
  refreshed.show(true);
  await setImmediate();
  assert.deepEqual(refreshed.calls, [false, true]);
  refreshed.gesture('click');
  assert.equal(refreshed.media.muted, false);
  refreshed.cleanup();
});

test('A tap cannot restart the gift offscreen, while paused or after cleanup', async () => {
  const p = player(v => v.muted ? Promise.resolve() : Promise.reject(denied()), true);
  p.show(true);
  await setImmediate();
  p.show(false);
  p.gesture('pointerup');
  assert.ok(p.media.paused && p.media.muted);
  p.show(true);
  await setImmediate();
  p.playPause();
  p.gesture('click');
  assert.ok(p.media.paused && p.media.muted);
  p.cleanup();
  p.gesture('click');
  assert.ok(p.media.paused && p.media.muted);
});

test('When all autoplay is denied a visible gift starts with sound on the first tap', async () => {
  const p = player((_, n) => n <= 2 ? Promise.reject(denied()) : Promise.resolve(), true);
  p.show(true);
  await setImmediate();
  assert.ok(p.media.paused && p.media.muted);
  p.gesture('click');
  await setImmediate();
  assert.deepEqual(p.calls, [false, true, false]);
  assert.ok(!p.media.paused && !p.media.muted);
  p.cleanup();
});

test('Gift ignores stale autoplay rejection after pagehide and honours motion preferences', async () => {
  let reject;
  const p = player((_, n) => n === 1 ? new Promise((_, fail) => {reject = fail;}) : Promise.resolve(), true);
  p.motion.matches = true;
  p.show(true);
  assert.equal(p.media.src, undefined);
  p.motion.matches = false;
  p.motion.dispatchEvent(new Event('change'));
  p.window.dispatchEvent(new Event('pagehide'));
  p.show(true);
  assert.deepEqual(p.calls, [false]);
  p.window.dispatchEvent(new Event('pageshow'));
  reject(denied());
  await setImmediate();
  assert.deepEqual(p.calls, [false, false]);
  assert.equal(p.media.muted, false);
  p.document.hidden = true;
  p.document.dispatchEvent(new Event('visibilitychange'));
  assert.ok(p.media.paused);
  p.cleanup();
});

test('Product video loads once, starts with sound and respects mute across viewport exits', async () => {
  const p = player();
  p.show(false);
  assert.equal(p.media.loads, 0);
  p.show(true);
  await setImmediate();
  assert.equal(p.muted, false);
  p.media.currentTime = 13.7;
  p.show(false);
  assert.equal(p.media.paused, true);
  p.show(true);
  await setImmediate();
  assert.equal(p.media.currentTime, 13.7);
  p.toggle();
  p.show(false, true, false);
  assert.equal(p.media.paused, true);
  p.show(true);
  await setImmediate();
  assert.equal(p.muted, true);
  assert.deepEqual(p.calls, [false, false, true]);
  assert.equal(p.media.loads, 1);
  p.cleanup();
  assert.equal(p.media.paused, true);
});

test('Autoplay denial falls back to muted once, retries on re-entry and accepts one tap', async () => {
  const p = player(v => v.muted ? Promise.resolve() : Promise.reject(denied()));
  p.show(true);
  p.media.dispatchEvent(new Event('canplay'));
  await setImmediate();
  assert.equal(p.muted, true);
  assert.equal(p.media.paused, false);
  assert.deepEqual(p.calls, [false, true]);
  p.show(false);
  p.show(true);
  await setImmediate();
  assert.deepEqual(p.calls, [false, true, false, true]);
  p.toggle();
  assert.equal(p.media.muted, false);
  assert.equal(p.muted, false);
  p.cleanup();
});

test('A stale play rejection cannot mute the next playback', async () => {
  let reject;
  const p = player((_, n) => n === 1 ? new Promise((_, fail) => {reject = fail;}) : Promise.resolve());
  p.show(true);
  p.show(false);
  p.show(true);
  reject(denied());
  await setImmediate();
  assert.equal(p.muted, false);
  assert.deepEqual(p.calls, [false, false]);
  p.cleanup();
});

test('Hidden tabs, reduced motion and the site pause switch silence the player', async () => {
  const p = player();
  p.show(true);
  await setImmediate();
  for (const [target, event, field, key, off, on] of [
    [p.document, 'visibilitychange', p.document, 'hidden', true, false],
    [p.motion, 'change', p.motion, 'matches', true, false],
    [p.window, 'mw-festival-motion', p.document.documentElement.dataset, 'festivalMotion', 'paused', 'playing'],
  ]) {
    field[key] = off;
    target.dispatchEvent(new Event(event));
    assert.equal(p.media.paused, true);
    field[key] = on;
    target.dispatchEvent(new Event(event));
    await setImmediate();
    assert.equal(p.media.paused, false);
  }
  p.cleanup();
});

test('A tap retries with sound even when the browser initially blocked all autoplay', async () => {
  let tapped = false;
  const p = player(() => tapped ? Promise.resolve() : Promise.reject(denied()));
  p.show(true);
  await setImmediate();
  assert.deepEqual(p.calls, [false, true]);
  assert.equal(p.media.paused, true);
  tapped = true;
  p.toggle();
  await setImmediate();
  assert.deepEqual(p.calls, [false, true, false]);
  assert.equal(p.media.muted, false);
  assert.equal(p.media.paused, false);
  p.cleanup();
});
