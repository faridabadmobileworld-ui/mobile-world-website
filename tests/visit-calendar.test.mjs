import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../scripts/check-phone-data.mjs";

const { shop, fullAddress } = load("data/shop");
const { clock, visitDays, visitFile } = load("app/visit/visit-calendar");
const days = instant => visitDays(Date.parse(instant), shop.openingHours, shop.monthlyClosure);

test("Local midnight follows India even around the December/January boundary", () => {
  const before = days("2026-12-30T18:29:59Z");
  assert.equal(before[0].key, "2026-12-30");
  assert.ok(before[0].ended);
  assert.ok(before[1].last);
  assert.equal(before.find(d => d.slots.length)?.key, "2027-01-01");
  const after = days("2026-12-30T18:30:00Z");
  assert.equal(after[0].key, "2026-12-31");
  assert.equal(after[0].slots.length, 0);
  assert.equal(after[1].weekday, "शुक्र");
  assert.equal(after[1].open, Date.parse("2027-01-01T04:30:00Z"));
  assert.equal(days("2026-12-31T18:30:00Z")[0].key, "2027-01-01");
});

test("All actual final dates have a closure, including leap February and the last visible date", () => {
  for (const date of ["2027-02-28", "2028-02-29", "2027-04-30", "2027-07-31"]) {
    const instant = Date.parse(date + "T14:00:00+05:30");
    const rows = visitDays(instant - 6 * 86400000, shop.openingHours, shop.monthlyClosure);
    assert.deepEqual(rows.slice(0,7).filter(d => !d.working).map(d => d.key), [date]);
    assert.equal(rows[6].slots.length, 0);
    assert.ok(rows[7].working);
  }
  assert.equal(days("2028-02-28T12:00:00+05:30")[0].active, true);
});

test("No calendar option is past, in a closure, or crossing closing time", () => {
  const pre = days("2027-01-01T09:59:59+05:30")[0];
  assert.equal(pre.active, false);
  assert.equal(pre.slots.length, 24);
  assert.equal(clock(pre.slots[0]), "10:00 AM");
  assert.equal(clock(pre.slots.at(-1)), "9:30 PM");
  const on = days("2027-01-01T10:00:00+05:30")[0];
  assert.ok(on.active);
  assert.equal(clock(on.slots[0]), "10:30 AM");
  const late = days("2027-01-01T21:30:00+05:30")[0];
  assert.ok(late.active);
  assert.equal(late.slots.length, 0);
  assert.ok(days("2027-01-01T22:00:00+05:30")[0].ended);
});

test("Private iCalendar export is UTF-8 folded and uses precise UTC instants and the approved address", () => {
  const date = Date.parse("2026-12-30T18:30:00Z");
  const file = visitFile(date + 34 * 3600000, date, shop.name, fullAddress, shop.social.googleMaps);
  for (const line of file.split("\r\n")) assert.ok(Buffer.byteLength(line) <= 75);
  const single = file.replace(/\r\n /g,"");
  assert.match(single, /DTSTART:20270101T043000Z\r\nDTEND:20270101T050000Z/);
  assert.ok(single.includes(shop.social.googleMaps));
  assert.ok(single.includes(fullAddress.replaceAll(",", "\\,")));
  assert.ok(single.includes("कोई booking नहीं हुई है"));
  assert.doesNotMatch(single,/ATTENDEE|ORGANIZER|METHOD:REQUEST|mailto:/i);
  assert.ok(single.endsWith("END:VCALENDAR\r\n"));
});
