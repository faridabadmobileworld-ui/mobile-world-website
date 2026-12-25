import { test } from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import fs from 'node:fs';
import path from 'node:path';
import Module, { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { BlobError, BlobPreconditionFailedError } from '@vercel/blob';
const dir = path.dirname(fileURLToPath(import.meta.url));
const files = new Map();
const cache = new Map();
let writes = 0;
const cookieJar = new Map();
const mockBlob = {
  BlobError, BlobPreconditionFailedError,
  async get(key, options) { assert.equal(options.access, 'private'); assert.equal(options.useCache, false); const item = files.get(key); if (!item) return null; return { statusCode: 200, stream: new Response(item.content).body, blob: { etag: item.etag } }; },
  async put(key, content, options) {
    assert.equal(options.access, 'private'); assert.equal(options.addRandomSuffix, false);
    // Yield to force collisions between concurrent transactions.
    await new Promise(resolve => setTimeout(resolve, 2));
    const old = files.get(key);
    if (old && (!options.allowOverwrite || old.etag !== options.ifMatch)) { throw options.allowOverwrite ? new BlobPreconditionFailedError() : new BlobError('This blob already exists.'); }
    files.set(key, { content, etag: String(++writes) }); return {};
  },
};
function load(name) {
  if (cache.has(name)) return cache.get(name).exports;
  const filename = path.join(dir, name + '.ts'); const mod = new Module(filename); mod.filename = filename;
  const native = createRequire(filename);
  mod.require = id => id === 'server-only' ? {} : id === '@vercel/blob' ? mockBlob : id === 'next/headers' ? { cookies: async () => ({ get: name => cookieJar.get(name), set: (name, value, options) => { assert.equal(options.httpOnly, true); assert.equal(options.sameSite, 'strict'); cookieJar.set(name, { value }); }, delete: name => cookieJar.delete(name) }), headers: async () => new Headers({ 'x-forwarded-for': 'test-only' }) } : id.startsWith('./spin-') ? load(id.slice(2)) : native(id);
  cache.set(name, mod); mod._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, filename); return mod.exports;
}
process.env.SPIN_WHEEL_SECRET = 'isolated-test-private-secret-never-in-production';
process.env.BLOB_READ_WRITE_TOKEN = 'test-provider-mock';
const crypto = await import('node:crypto');
const setupKey = 'test-only-setup-key';
process.env.SPIN_ADMIN_SETUP_HASH = crypto.createHash('sha256').update(setupKey).digest('hex');
const core = load('spin-core'), ledger = load('spin-ledger-core'), store = load('spin-store'), admin = load('spin-admin-actions');
const secret = process.env.SPIN_WHEEL_SECRET;
const phone = '9999900000';
// Captured with isolated fixture credentials before retirement.
const coupon = core.verifySpinCoupon('MW26-BB7B86-35BD12-D9166F-E15922', phone, secret);
const sale = { bill: 'TEST-BILL-1', line: 1, product: 'Test phone', category: 'mobile', amount: 5001 };

test('An existing encrypted ledger and original consent metadata open without writes', async () => {
  const id = ledger.privateKey(secret, 'phone', phone);
  const saved = ledger.emptyLedger();
  saved.entries[id] = { id, phone: ledger.encryptPhone(phone, secret), coupon,
    noticeVersion: 'original-fixture', createdAt: '2026-10-11T14:00:00.000Z' };
  files.set(store.LEDGER_PATH, { content: JSON.stringify(saved), etag: 'existing-v1' });
  const existing = await store.getLedger();
  assert.equal(files.get(store.LEDGER_PATH).content.includes(phone), false);
  assert.equal(ledger.decryptPhone(existing.entries[id].phone, secret), phone);
  assert.deepEqual(existing, saved);
  assert.equal(writes, 0);
  assert.equal(store.saveSpin, undefined);
  assert.equal(ledger.addEntry, undefined);
});
test('Below-threshold purchase is rejected without changing the record', () => {
  const state = ledger.emptyLedger(); assert.throws(() => ledger.redeemEntry(state, phone, coupon, { ...sale, amount: 5000 }, secret)); assert.equal(Object.keys(state.entries).length, 0);
});
test('Two concurrent redemption attempts produce exactly one success', async () => {
  const attempt = () => store.transactPrivate(store.LEDGER_PATH, ledger.emptyLedger, state => ({ value: ledger.redeemEntry(state, phone, coupon, sale, secret), changed: true }));
  const results = await Promise.allSettled([attempt(), attempt()]);
  assert.equal(results.filter(r => r.status === 'fulfilled').length, 1);
  const another = '9999900001';
  await assert.rejects(store.transactPrivate(store.LEDGER_PATH, ledger.emptyLedger, state => ({ value: ledger.redeemEntry(state, another, core.verifySpinCoupon('MW26-B9EFD5-E4BAC4-41F6A9-70AFB2', another, secret), sale, secret), changed: true })), /bill line/);
});
test('Anonymous dashboard, inspection and redemption reveal no customer data', async () => {
  assert.deepEqual(await admin.adminSnapshot(), { state: 'setup' });
  assert.equal((await admin.inspectAdminCoupon(coupon.code, phone)).ok, false);
  assert.equal((await admin.redeemAdminCoupon(coupon.code, phone, sale)).ok, false);
});
test('Owner setup is single-use; password login controls private records', async () => {
  assert.equal((await admin.setupAdmin('wrong', 'long-password-for-tests')).ok, false);
  assert.equal((await admin.setupAdmin(setupKey, 'short')).ok, false);
  assert.equal((await admin.setupAdmin(setupKey, 'long-password-for-tests')).ok, true);
  assert.equal((await admin.adminSnapshot()).state, 'ready');
  assert.equal((await admin.setupAdmin(setupKey, 'another-long-password')).ok, false);
  assert.equal(files.get('spin/admin-owner.json').content.includes('long-password-for-tests'), false);
  await admin.adminLogout(); assert.equal((await admin.adminSnapshot()).state, 'login');
  assert.equal((await admin.adminLogin('wrong')).ok, false);
  assert.equal((await admin.adminLogin('long-password-for-tests')).ok, true);
  const snapshot = await admin.adminSnapshot(); assert.equal(snapshot.state, 'ready'); assert.equal(snapshot.entries[0].phone, phone); assert.ok(snapshot.entries[0].redeemedAt);
  await admin.adminLogout();
});

test('Owner-only redemption of an older signed receipt is atomic and never overwrites the original notice', async () => {
  const oldPhone = '9999900012', oldCode = 'MW26-E5B583-07DBD7-7B2426-47F0E9';
  const oldSale = { ...sale, line: 2 };
  const before = writes;
  assert.equal((await admin.redeemAdminCoupon(oldCode, oldPhone, oldSale)).ok, false);
  assert.equal(writes, before);
  assert.equal((await admin.adminLogin('long-password-for-tests')).ok, true);
  assert.equal((await admin.inspectAdminCoupon(oldCode, oldPhone)).redeemed, false);
  assert.equal(Object.keys((await store.getLedger()).entries).length, 1);
  assert.equal((await admin.redeemAdminCoupon(oldCode, oldPhone, oldSale)).ok, true);
  assert.equal((await admin.redeemAdminCoupon(oldCode, oldPhone, oldSale)).ok, false);
  const entries = (await store.getLedger()).entries;
  assert.equal(entries[ledger.privateKey(secret, 'phone', phone)].noticeVersion, 'original-fixture');
  const redeemed = entries[ledger.privateKey(secret, 'phone', oldPhone)];
  assert.equal(redeemed.noticeVersion, undefined);
  assert.equal(redeemed.redeemed.coupon.code, oldCode);
  assert.equal(redeemed.redeemed.sale.line, 2);
  await admin.adminLogout();
});
