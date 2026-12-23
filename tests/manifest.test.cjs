const { test } = require('node:test');
const assert = require('node:assert/strict');
const manifest = require('../src/manifest.json');

test('manifest includes fields required by the Zotero 11 add-on loader', () => {
  assert.equal(manifest.manifest_version, 2);
  assert.ok(manifest.name);
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
  const app = manifest.applications?.zotero;
  // Required by Zotero.
  for (const field of ['id', 'update_url', 'strict_max_version']) {
    assert.ok(app?.[field], `Missing applications.zotero.${field}`);
  }
  assert.equal(app.strict_min_version, '7.0');
  assert.equal(app.strict_max_version, '11.*');
  const url = new URL(app.update_url);
  // Zotero rejects non-HTTPS update URLs.
  assert.equal(url.protocol, 'https:');
  assert.ok(url.hostname);
  // The published update manifest must offer the current version.
  const update = require('../updates.json').addons[app.id].updates[0];
  assert.deepEqual(update.applications.zotero, {
    strict_min_version: app.strict_min_version,
    strict_max_version: app.strict_max_version
  });
  assert.equal(update.version, manifest.version);
  assert.ok(update.update_link.endsWith(`/v${manifest.version}/zotero-table-of-contents-${manifest.version}.xpi`));
});
