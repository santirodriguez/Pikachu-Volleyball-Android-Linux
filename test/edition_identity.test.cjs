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

test('independent version and release lineage stay consistent', () => {
  const { version } = JSON.parse(read('package.json'));
  const lock = JSON.parse(read('package-lock.json'));
  assert.equal(lock.version, version);
  assert.equal(lock.packages[''].version, version);
  const gradle = read('android/probe/build.gradle');
  assert.ok(gradle.includes("parse(file('../../package.json')).version"));
  assert.ok(gradle.includes('touchLab ? gameVersion'));
  if (version === '1.0.0') assert.match(gradle, /versionCode\s+1\b/);
  const notes = read('docs/releases/v1.0.0.md');
  for (const [locale, title] of Object.entries({
    en: 'English',
    'es-ar': 'Español',
    ca: 'Català',
    ko: '한국어',
    ja: '日本語',
    zh: '中文',
  })) {
    const section = notes.split('## ' + title + '<img ')[1].split('\n## ')[0];
    const history = read('src/' + locale + '/update-history/index.html');
    for (const v of ['1.0.0', '3.0.2', '3.1.0']) {
      assert.ok(section.includes(v), title + ' ' + v);
    }
    const entry = history.split('1.0.0')[1].split('</p>')[0];
    assert.match(entry, /Android/);
    assert.match(entry, /Ready/);
    assert.match(entry, /15/);
    assert.doesNotMatch(entry, /3\.1\.0|3\.0\.2/);
  }
});

test('embedded play stays in this installation and preserves the selected language', () => {
  assert.ok(read('src/index.html').includes('rel="canonical" href="./en/"'));
  for (const locale of ['en', 'es-ar', 'ca', 'ja', 'ko', 'zh']) {
    const page = read('src/' + locale + '/index.html');
    const notice = page.split('class="original-address"')[1].split('</div>')[0];
    assert.match(notice, /href="\.\/" target="_blank" rel="noopener"/, locale);
  }
});

test('history language links match the in-game flags and current language', () => {
  const { LANGUAGES } = require('../src/resources/js/menu_logic.cjs');
  for (const { locale } of LANGUAGES) {
    const page = read('src/' + locale + '/update-history/index.html');
    const selector = page.split('<p class="languages">')[1].split('</p>')[0];
    assert.equal(selector.match(/aria-current="page"/g)?.length, 1);
    LANGUAGES.forEach(({ locale: code, label }, index) => {
      const item = selector.split('lang="' + code + '"')[1].split('\n')[0];
      assert.ok(item.includes('background-position: ' + index * 20 + '% 0'));
      assert.ok(item.includes('</i>' + label + '<'));
      assert.ok(
        item.includes(
          code === locale
            ? 'aria-current="page"'
            : '../../' + code + '/update-history/'
        )
      );
    });
  }
});

test('independent builds never reuse the imported version tags', () => {
  const { version } = JSON.parse(read('package.json'));
  const inherited = ['v1.1', 'v2.0.0', 'v2.1.0', 'v3.0.0', 'v3.0.1', 'v3.0.2'];
  assert.ok(!inherited.includes('v' + version));
  for (const tag of inherited)
    assert.ok(read('docs/edition-release.md').includes('`' + tag + '`'));
});

test('the browser guide points to this repository and the workflow deploys only reviewed builds', () => {
  const guide = read('docs/play.md');
  assert.ok(
    guide.includes(
      'https://santirodriguez.github.io/' + repo.split('/')[1] + '/'
    )
  );
  assert.doesNotMatch(guide, /gorisanson\.github\.io/);
  const workflow = read('.github/workflows/web-game.yml');
  assert.ok(workflow.includes("github.repository == '" + repo + "'"));
  assert.ok(workflow.includes("github.ref == 'refs/heads/main'"));
  assert.ok(workflow.includes('test "$GITHUB_SHA" = "$REVIEWED"'));
  assert.match(workflow, /path: dist\s/);
  assert.doesNotMatch(workflow, /^ {2}(push|release|pull_request):/m);
});

test('Android stages the same flag strip and uses the same language order as the game', () => {
  const { LANGUAGES } = require('../src/resources/js/menu_logic.cjs');
  const panel = read(
    'android/probe/src/main/java/com/santiagorodriguez/pikachuvolleyball/RallyPanel.java'
  );
  const tags = panel.match(/TAGS = \{([^}]+)\}/)[1];
  const names = panel.match(/NAMES = \{([^}]+)\}/)[1];
  assert.deepEqual(
    JSON.parse('[' + tags + ']').map((tag) => tag.toLowerCase()),
    LANGUAGES.map((item) => item.locale)
  );
  assert.deepEqual(
    JSON.parse('[' + names + ']'),
    LANGUAGES.map((item) => item.label)
  );
  const gradle = read('android/probe/build.gradle');
  assert.ok(gradle.includes('src/resources/assets/images/language-flags.png'));
  assert.ok(gradle.includes("'language_flags.png'"));
  assert.ok(panel.includes('languageFlags[language]'));
});
