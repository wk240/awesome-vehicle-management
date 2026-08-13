import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const file = (path) => new URL(`../${path}`, import.meta.url);

test('homepage exposes vehicle management SEO metadata and structured data', () => {
  const html = readFileSync(file('index.html'), 'utf8');

  assert.match(html, /<title>[^<]*车辆管理系统[^<]*<\/title>/);
  assert.match(html, /name="description"[^>]*车辆管理系统/);
  assert.match(html, /rel="canonical" href="https:\/\/wk240\.github\.io\/vehicle-management\//);
  assert.match(html, /"@type": "SoftwareApplication"/);
  assert.match(html, /"@type": "FAQPage"/);
});

test('homepage has one H1 and links each official QR asset', () => {
  const html = readFileSync(file('index.html'), 'utf8');

  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1);
  for (const asset of [
    'assets/qiguanche-official-account.jpg',
    'assets/qiguanche-mini-program.jpg',
    'assets/qiguanche-android-app.png',
  ]) {
    assert.ok(existsSync(file(asset)));
    assert.match(html, new RegExp(asset));
  }
});

test('homepage uses the official Qiguanche logo as its favicon and header mark', () => {
  const html = readFileSync(file('index.html'), 'utf8');

  assert.ok(existsSync(file('assets/qiguanche-logo.png')));
  assert.match(html, /rel="icon" href="assets\/qiguanche-logo\.png"/);
  assert.match(html, /src="assets\/qiguanche-logo\.png" alt="企管车"/);
});

test('Pages workflow deploys the static site through GitHub Actions', () => {
  const workflow = readFileSync(file('.github/workflows/deploy-pages.yml'), 'utf8');

  assert.match(workflow, /actions\/upload-pages-artifact@v3/);
  assert.match(workflow, /actions\/deploy-pages@v4/);
  assert.match(workflow, /path: '\.'|path: \./);
});
