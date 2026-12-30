import assert from 'node:assert/strict';
import test from 'node:test';
import { checkShotTitles, usesPrivateTitles } from './appshot-contract.mjs';

const title = 'Synthetic window';
const imageOnly = { text: null };
const optIn = { title, nativeTextAllowed: true, mediaType: 'image/png' };

test('choose the title contract from the verified release version', () => {
  for (const v of ['7.4.6', '9.1.12', '9.2.2', '9.2.3']) assert.equal(usesPrivateTitles(v), false);
  for (const v of ['9.2.4', '9.2.10', '9.3.0', '10.0.0']) assert.equal(usesPrivateTitles(v), true);
  for (const v of [undefined, '9.2', '9.2.4-beta', '9.2.4\n']) assert.throws(() => usesPrivateTitles(v));
});

test('legacy image capture still has to identify the synthetic window', () => {
  checkShotTitles('9.2.2', title, { text: null, title });
  assert.throws(() => checkShotTitles('9.2.2', title, imageOnly, optIn));
});

test('an image-only result cannot include a title, native text flag or text', () => {
  checkShotTitles('9.2.4', title, imageOnly, optIn);
  for (const fields of [{ title }, { title: null }, { text: 'unexpected' }, { nativeTextAllowed: true }]) {
    assert.throws(() => checkShotTitles('9.2.4', title, { ...imageOnly, ...fields }, optIn));
  }
});

test('explicit text capture must confirm the same window and a successful image', () => {
  for (const bad of [null, {}, { ...optIn, title: 'other' }, { ...optIn, nativeTextAllowed: false }, { ...optIn, mediaType: null }]) {
    assert.throws(() => checkShotTitles('9.2.4', title, imageOnly, bad));
  }
});
