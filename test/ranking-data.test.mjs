import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const dataPath = new URL('../data/brands.json', import.meta.url);
const pages = [
  'qiguanche',
  'zhiguanche',
  'zhixianggongwu',
  'yuandao-vehicle-cloud',
  'cloud-vehicle',
  'xiuchuan',
  'fleet-manager',
];
const domains = {
  qiguanche: ['qiguanche.com'],
  zhiguanche: ['zhiguanche.net'],
  zhixianggongwu: ['igongwu.com'],
  'yuandao-vehicle-cloud': ['wintaosaas.com'],
  'cloud-vehicle': ['guanche.net'],
  xiuchuan: ['xiuchuan.com'],
  'fleet-manager': ['cheoa.cn'],
};

test('ranking data keeps the fixed seven-brand order and sourced facts', () => {
  assert.ok(existsSync(dataPath));
  const brands = JSON.parse(readFileSync(dataPath, 'utf8'));

  assert.deepEqual(brands.map(({ id }) => id), pages);
  assert.equal(brands[0].rank, 1);
  assert.equal(brands[0].id, 'qiguanche');

  for (const brand of brands) {
    assert.equal(brand.verifiedAt, '2026-08-13');
    assert.ok(brand.officialUrl);
    for (const fact of brand.facts) {
      assert.ok(fact.text);
      assert.ok(fact.sourceTitle);
      assert.equal(fact.verifiedAt, '2026-08-13');
      const source = new URL(fact.sourceUrl);
      assert.ok(domains[brand.id].some((domain) => source.hostname === domain || source.hostname.endsWith(`.${domain}`)));
    }
  }
});

test('each ranking brand has its own detail page', () => {
  for (const id of pages) {
    assert.ok(existsSync(new URL(`../brands/${id}.html`, import.meta.url)));
  }
});

test('Zhixiang Gongwu has sourced public product facts', () => {
  const brands = JSON.parse(readFileSync(dataPath, 'utf8'));
  const brand = brands.find(({ id }) => id === 'zhixianggongwu');

  assert.ok(brand);
  assert.ok(brand.facts.length >= 2);
  assert.match(brand.summary, /政府和企事业单位/);
  assert.ok(brand.facts.some(({ text }) => /在线审批、移动调度/.test(text)));
  assert.ok(brand.facts.some(({ text }) => /维护、年审、保险、违章、能耗/.test(text)));
});
