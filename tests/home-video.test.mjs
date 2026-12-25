import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import { setImmediate } from 'node:timers/promises';
import ts from 'typescript';

const source = readFileSync(new URL('../components/HomeProductVideo.tsx', import.meta.url), 'utf8');
const code = ts.transpileModule(source, { compilerOptions: {
  target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX,
} }).outputText;
const denied = () => new DOMException('Blocked by autoplay policy', 'NotAllowedError');

// A deterministic media element lets us reproduce both browser policies and
// races where an old play() rejects after the next viewport entry.
function player(policy = () => Promise.resolve()) {
  const calls = [];
  const media = Object.assign(new EventTarget(), {
    muted: false, paused: true, currentTime: 0, loads: 0,
    load() { this.loads++; },
    pause() { this.paused = true; },
    play() {
      calls.push(this.muted);
      return policy(this, calls.length).then(() => { this.paused = false; this.dispatchEvent(new Event('playing')); });
    },
  });
  const document = Object.assign(new EventTarget(), {hidden: false, documentElement: {dataset: {}}});
  const motion = Object.assign(new EventTarget(), {matches: false});
  const window = new EventTarget();
  const exports = {};
  let cleanup, visible, effect, muted;
  runInNewContext(code, {
    exports, window, document, DOMException, matchMedia: () => motion,
    IntersectionObserver: class {
      constructor(fn, opts) { if (!opts.rootMargin) visible = fn; }
      observe() {}
      disconnect() {}
    },
    require(id) {
      if (id === 'react') return {
        useRef: current => ({current}),
        useState: initial => { muted = initial; return [initial, value => {muted = value;}]; },
        useEffect: fn => {effect = fn;},
      };
      if (id === './WebsiteAnalytics') return {trackAction() {}};
      return createRequire(import.meta.url)(id);
    },
  });
  const [video, button] = exports.HomeProductVideo().props.children;
  video.props.ref.current = media;
  cleanup = effect();
  return {
    media, calls, document, motion, window, cleanup, toggle: button.props.onClick,
    get muted() { return muted; },
    show: (...values) => visible(values.map(value => ({ isIntersecting:value, intersectionRatio:Number(value) }))),
  };
}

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
