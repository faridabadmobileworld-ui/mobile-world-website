import assert from 'node:assert/strict';
import { test } from 'node:test';
import { load } from '../scripts/check-phone-data.mjs';

const { bodyDiagram, phoneMeasurements } = load('components/commerce/phoneMeasurements');
const { specificationFields } = load('lib/catalog/shared');

function fixture(n = 3) {
  const choices = ['alpha','beta','gamma'].slice(0,n).map(productId => ({ productId, colour:'', variant:'' }));
  const columns = choices.map(choice => ({
    choice, item: { id: choice.productId, name: choice.productId, category:'Smartphones', kind:'model', colours:[], variants:[] },
  }));
  const rows = [
    { key: 'spec_009', values: ['79.4 mm','72.6 mm','74.30 mm'].slice(0,n) },
    { key: 'spec_011', values: ['201 g','198.4 g','201 g'].slice(0,n) },
    { key: 'spec_008', values: ['169.70 mm','169.68 mm','170 mm'].slice(0,n) },
    { key: 'spec_007', values: ['private','private','private'].slice(0,n) },
  ];
  return { choices, columns, groups:[{ rows }], different:false, invalid:false };
}

test('Only the public Height, Width and Weight fields determine exact model dimensions and gaps', () => {
  for (const [key,label] of [['spec_008','Height'],['spec_009','Width'],['spec_011','Weight']]) {
    assert.equal(specificationFields.find(f => f.key === key).label, label);
  }
  const pair = phoneMeasurements(fixture(2));
  assert.equal(pair.heightGap, 0.02);
  assert.equal(pair.widthGap, 6.8);
  assert.equal(pair.weightGap, 2.6);
  assert.equal(pair.phones[0].label, '169.70 × 79.4 mm · 201 g');
  const trio = phoneMeasurements(fixture());
  assert.equal(trio.heightGap, 0.32);
  assert.equal(trio.widthGap, 6.8);
  assert.doesNotMatch(JSON.stringify(trio), /private/);
});

test('A conditional, mixed or unavailable weight suppresses all mass claims without hiding size', () => {
  for (const raw of ['201 g (glass)', '201 g / 202 g', '', '247', '0 g', '0.247 kg']) {
    const data = fixture();
    data.groups[0].rows[1].values[2] = raw;
    const size = phoneMeasurements(data);
    assert.equal(size.weightGap, null);
    assert.ok(size.phones.every(p => p.label.endsWith(' mm')));
  }
  const same = fixture();
  same.groups[0].rows[1].values.fill('201 g');
  assert.equal(phoneMeasurements(same).weightGap, 0);
});

test('Ambiguity, missing values, incomplete selections and non-phone rows hide the tool', () => {
  for (const value of ['', '78', '78 cm', '0 mm', '-78 mm', '78 to 80 mm', '78 mm (folded)', '78 mm / 79 mm', '≈78 mm', '78MM']) {
    const data = fixture();
    data.groups[0].rows[0].values[1] = value;
    assert.equal(phoneMeasurements(data), null);
  }
  assert.equal(phoneMeasurements(fixture(1)), null);
  for (const mutate of [
    d => { d.invalid = true; }, d => { d.different = true; },
    d => { d.columns[0].item.kind = 'guide'; }, d => { d.columns[1].item.category = 'TV'; },
    d => { d.choices.reverse(); }, d => { d.choices[0].variant = 'stale'; },
    d => { d.groups[0].rows.splice(2,1); }, d => { d.groups[0].rows[2].values.pop(); },
    d => { d.groups[0].rows.push(d.groups[0].rows[0]); },
  ]) {
    const data = fixture();
    mutate(data);
    assert.equal(phoneMeasurements(data), null);
  }
});

test('Two and three bodies keep proportional dimensions and a shared baseline in both views', () => {
  for (const n of [2,3]) {
    const { phones } = phoneMeasurements(fixture(n));
    const side = bodyDiagram(phones,false);
    const overlay = bodyDiagram(phones,true);
    assert.equal(side.span, overlay.span);
    assert.equal(side.tallest, overlay.tallest);
    for (const chart of [side,overlay]) chart.boxes.forEach((box,i) => {
      assert.equal(box.height, phones[i].height);
      assert.equal(box.width, phones[i].width);
      assert.equal(box.y + box.height, chart.tallest);
      assert.ok(box.x >= 0 && box.x + box.width <= chart.span);
      if (chart === overlay) assert.equal(box.x, chart.boxes[0].x);
      else if (i) assert.ok(box.x > chart.boxes[i-1].x + chart.boxes[i-1].width);
    });
  }
});
