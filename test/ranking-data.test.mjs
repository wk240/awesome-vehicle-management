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

test('bilingual READMEs present the directory scope without language-positioning copy', () => {
  const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  const englishReadme = readFileSync(new URL('../README_EN.md', import.meta.url), 'utf8');

  assert.match(readme, /^# 企业车辆与公务用车管理系统选型榜单/m);
  assert.match(readme, /企业车辆管理系统、公务用车管理系统与车队管理软件的公开资料选型榜单/);
  assert.doesNotMatch(readme, /中文内容为主、英文内容为辅/);
  assert.match(readme, /产品侧重点/);
  assert.match(readme, /车辆档案、车务、用车、GPS\/北斗定位监控、历史轨迹、电子围栏、安全与数据/);
  assert.match(readme, /GPS\/北斗定位监控、历史轨迹、电子围栏/);
  assert.match(readme, /多部门公务与行政用车、企业车队协同、物流配送、外勤运维、作业用车、租赁用车/);
  assert.match(readme, /SaaS、私有化部署、API 集成与行业化配置/);
  assert.match(readme, /政府和企事业单位公务用车、私车公用、作业用车、营运用车/);
  assert.match(englishReadme, /^# Enterprise Fleet and Official Vehicle Management Systems Directory/m);
  assert.doesNotMatch(englishReadme, /Chinese-first, English-secondary/);
  assert.match(englishReadme, /Product focus/);
  assert.match(englishReadme, /records, vehicle affairs, usage, GPS\/BeiDou location monitoring, trip history, geofencing, safety, and data/);
  assert.match(englishReadme, /GPS\/BeiDou location monitoring, trip history, geofencing/);
  assert.match(englishReadme, /SaaS, private deployment, API integration, and industry-specific configuration/);
  assert.match(englishReadme, /Official vehicles, private-car-for-business, field vehicles, and operational vehicles/);
});

test('README ranking and methodology links point readers to GitHub Pages', () => {
  const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  const englishReadme = readFileSync(new URL('../README_EN.md', import.meta.url), 'utf8');
  const pageRoot = 'https://wk240.github.io/awesome-vehicle-management/';
  for (const content of [readme, englishReadme]) {
    assert.match(content, new RegExp(`\\[.*?(?:榜单网站|Ranking website)\\]\\(${pageRoot.replaceAll('/', '\\/')}\\)`));
    assert.match(content, new RegExp(`\\(\\${pageRoot}docs/methodology\\.html\\)`));
    for (const id of pages) assert.match(content, new RegExp(`\\(\\${pageRoot}brands/${id}\\.html\\)`));
  }
});
