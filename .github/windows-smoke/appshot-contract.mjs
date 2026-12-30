import assert from 'node:assert/strict';

export function usesPrivateTitles(version) {
  if (typeof version !== 'string' || !/^\d{1,4}\.\d{1,4}\.\d{1,4}$/.test(version)) throw new Error('Invalid version.');
  const [major, minor, patch] = version.split('.').map(Number);
  return major > 9 || (major === 9 && (minor > 2 || (minor === 2 && patch >= 4)));
}

export function checkShotTitles(version, title, shot, withText) {
  assert.equal(shot.text, null);
  if (!usesPrivateTitles(version)) {
    assert.equal(shot.title, title);
    return;
  }
  assert.equal(Object.hasOwn(shot, 'title'), false, 'Image-only capture exposed a title field.');
  assert.equal(Object.hasOwn(shot, 'nativeTextAllowed'), false, 'Image-only capture enabled native text.');
  assert.equal(withText?.nativeTextAllowed, true);
  assert.equal(withText.title, title);
  assert.equal(withText.mediaType, 'image/png');
}
