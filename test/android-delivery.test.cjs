'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const workflow = fs.readFileSync(
  path.join(root, '.github/workflows/android-candidate.yml'),
  'utf8'
);

test('private Android upload contains only ciphertext', () => {
  const uploads = workflow
    .split(/^      - /m)
    .filter((s) => s.includes('actions/upload-artifact@'));
  assert.equal(uploads.length, 2);
  const [encrypted, plain] = uploads;
  assert.match(encrypted, /if: inputs.mode == 'sign-encrypted'\n/);
  assert.ok(encrypted.includes('path: ${{ runner.temp }}/android.apk.cms\n'));
  assert.doesNotMatch(encrypted, /candidate\/|\*|secrets\./);
  assert.match(plain, /if: inputs.mode == 'sign-and-upload-public-apk'\n/);
  assert.ok(workflow.includes('default: verify'));
  assert.ok(workflow.includes('[[ "$REVIEWED" == "$digest" ]]'));
});

test('Android encrypted delivery round trip with a disposable recipient', (t) => {
  if (process.platform !== 'linux') return t.skip('Linux signing runner only');
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'android-delivery-'));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  const run = (cmd, args, env = {}, success = true) => {
    const result = spawnSync(cmd, args, {
      cwd,
      env: { PATH: process.env.PATH, ...env },
    });
    assert.ifError(result.error);
    assert.equal(result.status === 0, success, result.stderr.toString());
    return result.stdout;
  };
  const script = path.join(root, 'android/probe/private-delivery.sh');
  run('openssl', [
    'req',
    '-newkey',
    'rsa:3072',
    '-x509',
    '-nodes',
    '-days',
    '1',
    '-subj',
    '/CN=Test',
    '-keyout',
    'key',
    '-outform',
    'DER',
    '-out',
    'cert',
  ]);
  const cert = fs.readFileSync(path.join(cwd, 'cert'));
  const env = { RECIPIENT_DER: cert.toString('base64') };
  run('bash', [script, 'prepare', 'bad'], { RECIPIENT_DER: '!' }, false);
  run(
    'bash',
    [script, 'prepare', 'extra'],
    { RECIPIENT_DER: Buffer.concat([cert, cert]).toString('base64') },
    false
  );
  run('bash', [script, 'prepare', 'transfer'], env);
  run('bash', [script, 'encrypt', 'transfer', 'cert', 'out.cms']);
  const decrypt = [
    'cms',
    '-decrypt',
    '-binary',
    '-inform',
    'DER',
    '-inkey',
    'key',
    '-in',
    'out.cms',
  ];
  assert.deepEqual(run('openssl', decrypt), cert);
  const output = path.join(cwd, 'out.cms');
  const bytes = fs.readFileSync(output);
  bytes[bytes.length - 1] ^= 1;
  fs.writeFileSync(output, bytes);
  run('openssl', decrypt, {}, false);
});
