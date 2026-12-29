import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const file = relative => readFileSync(new URL('../' + relative, import.meta.url), 'utf8');

test('Review topics link only to the public Mobile World Maps listing and contain no raw customer exports', () => {
  const stories = JSON.parse(file('data/googleStories.json'));
  assert.ok(stories.length >= 100);
  assert.equal(new Set(stories.map(s=>s.url)).size, stories.length);
  assert.equal(new Set(stories.map(s=>s.title)).size, stories.length);
  for (const item of stories) {
    assert.deepEqual(Object.keys(item).sort(), ['tags','title','url']);
    assert.match(item.url, /^https:\/\/www\.google\.com\/maps\/reviews\/data=!4m5!14m4!1m3!1m2!1s\d+!2s0x390cdd4f22d6a6c3:0x51c5bcead371d447$/);
    assert.ok(item.tags.length > 0 && item.title.trim());
    assert.doesNotMatch([item.title,...item.tags].join(' '), /@|\d{10}|https?:\/\//);
  }
});

test('Customer review views keep the topic search and omit internal sorting notes', () => {
  const source = file('components/ReviewSlides.tsx');
  assert.match(source, /<GoogleStories\s*\/>/);
  assert.match(source, /href="#review-topics"/);
  assert.doesNotMatch(source, /चुने हुए Reviews|बराबर Rating पर|हमारी पसंद में स्थान/);
});
