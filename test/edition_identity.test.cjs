// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Santiago Rodriguez
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');

const read = (path) => readFileSync(resolve(__dirname, '..', path), 'utf8');
const repo = 'santirodriguez/Pikachu-Volleyball-Android-Linux';
const url = 'https://github.com/' + repo;

test('edition links and signing guard target the same repository', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.repository.url, 'git+' + url + '.git');
  assert.equal(pkg.bugs.url, url + '/issues');
  assert.equal(pkg.homepage, url + '#readme');
  const workflow = read('.github/workflows/android-candidate.yml');
  for (const condition of [
    "github.repository == '" + repo + "'",
    "github.ref == 'refs/heads/main'",
    'github.actor == github.repository_owner',
    'github.triggering_actor == github.repository_owner',
  ])
    assert.ok(workflow.includes(condition), condition);
  for (const file of ['README.md', 'docs/releases/v' + pkg.version + '.md']) {
    assert.ok(read(file).includes(url + '/releases'), file);
  }
});

test('all six Web installations keep their scope and describe both native editions', () => {
  for (const locale of ['en', 'es-ar', 'ca', 'ja', 'ko', 'zh']) {
    const path = 'src/' + locale + '/';
    const manifest = JSON.parse(read(path + 'manifest.json'));
    assert.equal(manifest.start_url, './');
    assert.equal(manifest.scope, '../');
    assert.equal(manifest.lang, locale);
    assert.match(manifest.description, /Android.*Linux/);
    assert.ok(read(path + 'index.html').includes(manifest.description));
  }
});

test('the component license stays separate from the package declaration', () => {
  assert.equal(JSON.parse(read('package.json')).license, 'UNLICENSED');
  const scope = read('LICENSE.md');
  for (const path of [
    'docs/edition-release.md',
    'test/edition_identity.test.cjs',
  ]) {
    assert.ok(scope.includes('](' + path + ')'));
    assert.match(read(path), /SPDX-License-Identifier: MIT/);
  }
  assert.match(
    read('LICENSES/MIT.txt'),
    /Copyright \(c\) 2026 Santiago Rodriguez/
  );
});
