import assert from 'node:assert/strict';
import { test } from 'node:test';
import { load } from '../scripts/check-phone-data.mjs';

const { shop } = load('data/shop');
const { comparisonEnquiryDraft: draft } = load('components/commerce/comparisonEnquiryDraft');

function fixture() {
  const item = {
    kind: 'model', name: 'Test & Plus', id: 'test', colours: ['Blue & Gold'],
    variants: [
      { key: 'a', ram: '8 GB', storage: '128 GB', colour: '' },
      { key: 'b', ram: '12 GB', storage: '256 GB', colour: 'Grey' },
      { key: 'c', ram: 'unused-variant', storage: '', colour: '' },
    ],
    spec_007: 'internal-only', href: '/catalog/test?token=private',
  };
  const group = { kind: 'category', name: 'टीवी', id: 'tv', variants: [], colours: [] };
  const choices = [
    { productId: 'test', variant: 'a', colour: 'Blue & Gold' },
    { productId: 'test', variant: 'b', colour: 'Grey' },
    { productId: 'tv', variant: '', colour: '' },
  ];
  const columns = choices.map((choice,i) => ({ item: i === 2 ? group : item, choice }));
  return { columns, choices, different: true, invalid: false };
}

test('WhatsApp and copy use the same public selection and canonical comparison URL', () => {
  const data = fixture();
  const { message, href, link } = draft(data, ['EMI','Demo']);
  const wa = new URL(href);
  assert.equal(wa.origin + wa.pathname, shop.phone.whatsapp);
  assert.deepEqual([...wa.searchParams], [['text', message]]);
  assert.ok(message.endsWith(link));
  assert.match(message, /Test & Plus · 8 GB RAM · 128 GB · पसंदीदा रंग Blue & Gold/);
  assert.match(message, /Test & Plus · 12 GB RAM · 256 GB · Grey/);
  assert.match(message, /3\. टीवी\n/);
  assert.match(message, /EMI.*\n.*Demo/);
  assert.doesNotMatch(message, /Exchange|undefined|unused-variant|internal-only|token|spec_007/);
  const url = new URL(link);
  assert.equal(url.origin + url.pathname, shop.siteUrl + '/compare');
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    m1:'test', v1:'a', c1:'Blue & Gold', m2:'test', v2:'b', c2:'Grey', m3:'tv', different:'1',
  });
});

test('Two choices work without extra questions and without a stale colour or filter', () => {
  const data = fixture();
  data.choices.pop();
  data.columns.pop();
  data.choices[0].colour = '';
  data.different = false;
  const { message } = draft(data, []);
  assert.doesNotMatch(message, /EMI|Demo|Exchange|पसंदीदा रंग|m3=|different=|टीवी/);
  assert.match(draft(data,['Exchange']).message, /Exchange/);
});

test('Stale, mismatched, incomplete or unapproved choices never produce an enquiry', () => {
  const data = fixture();
  assert.equal(draft({...data, invalid: true}, []), null);
  assert.equal(draft({...data, choices: data.choices.slice(1)}, []), null);
  assert.equal(draft({...data, choices: [...data.choices].reverse()}, []), null);
  data.choices[1].colour = 'Blue & Gold';
  assert.equal(draft(data, []), null);
  data.choices[1].colour = 'Grey';
  data.choices[2].variant = 'a';
  assert.equal(draft(data, []), null);
});
