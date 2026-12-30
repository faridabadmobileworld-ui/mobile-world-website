import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url));
const phone = JSON.parse(read('data/verified-products/vivo-v80-fe-india.json'));
const manifest = JSON.parse(read('data/published-phone-guides.json'));

test('V80 FE is a separate India guide without V80 telephoto, battery or pricing data', () => {
  assert.equal(phone.slug, 'vivo-v80-fe');
  assert.equal(manifest.modelIds.filter(id => id === phone.id).length, 1);
  assert.ok(manifest.modelIds.includes('vivo-vivo-v80-5g'));
  assert.equal(manifest.modelUpdatedAt[phone.id].slice(0, 10), phone.verifiedAt);
  assert.ok(phone.sources.includes('https://www.vivo.com/in/products/param/v80-fe'));
  assert.equal(Object.keys(phone.values).length, 86);
  assert.equal(phone.values.spec_007, '');
  assert.equal(phone.values.spec_034, '', 'omitted telephoto is not proof of No');
  assert.equal(phone.values.spec_033, '50 MP');
  assert.match(phone.extraValues.ultrawide_fov, /109° after distortion correction/);
  assert.equal(phone.values.spec_046, '7000 mAh typical');
  assert.equal(phone.extraValues.battery_rated, '6800 mAh');
  assert.equal(phone.values.spec_049, 'Up to 90 W');
  assert.equal(phone.extraValues.box_charger_power, undefined);
  assert.doesNotMatch(JSON.stringify(phone), /₹|INR|7200 mAh|Snapdragon|IMX882/);
});

test('Each V80 FE India option points to the photo for its own colour', () => {
  assert.ok(phone.sources.includes('https://shop.vivo.com/in/product/10395'));
  assert.deepEqual(phone.variants.map(v => [v.ram, v.storage, v.colour].join(' ')).sort(), [
    '8 GB 128 GB Canyon Red', '8 GB 128 GB Mist Green', '8 GB 128 GB Space Black',
    '8 GB 256 GB Canyon Red', '8 GB 256 GB Mist Green', '8 GB 256 GB Space Black',
  ]);
  assert.equal(phone.image, phone.variants[0].image);
  assert.equal(new Set(phone.variants.map(v => v._key)).size, 6);
  const images = new Set();
  for (const variant of phone.variants) {
    assert.ok(variant.imageVerified);
    assert.equal(variant.image, '/images/vivo-v80-fe-' + variant.colour.toLowerCase().replaceAll(' ', '-') + '.webp');
    const file = read('public' + variant.image);
    assert.equal(file.toString('ascii', 8, 12), 'WEBP');
    images.add(file.toString('base64'));
  }
  assert.equal(images.size, 3);
});
