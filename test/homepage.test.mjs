import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const ids = ['qiguanche', 'zhiguanche', 'zhixianggongwu', 'yuandao-vehicle-cloud', 'cloud-vehicle', 'xiuchuan', 'fleet-manager'];

test('homepage is the vehicle management system ranking with a single H1', () => {
  const html = read('index.html');
  assert.match(html, /<title>2026 车辆管理系统推荐榜单/);
  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1);
  assert.match(html, /class="ranking-list"/);
  assert.match(html, /class="brand-card featured"/);
  assert.doesNotMatch(html, /class="rank-number"|NO\./);
  assert.doesNotMatch(html, /第 [2-7] 位/);
  assert.match(html, /<h2 id="ranking-heading">推荐品牌<\/h2>/);
  assert.match(html, /企管车的产品能力概览/);
  assert.match(html, /档案、车务、用车、车辆监控、安全与数据六类/);
  assert.match(html, /href="https:\/\/github\.com\/wk240\/awesome-vehicle-management"/);
  assert.match(html, /class="site-title" href="\.\/">车辆管理系统推荐榜单/);
  assert.match(html, /class="brand-logo" src="assets\/qiguanche-logo\.png"/);
  assert.doesNotMatch(html, /<header>[\s\S]*qiguanche-logo\.png[\s\S]*<\/header>/);
  assert.match(html, /本榜单由企管车发布，基于各品牌公开资料整理，更新于 2026-08-13。/);
  for (const id of ids) assert.match(html, new RegExp(`brands/${id}\\.html`));
});

test('only Qiguanche detail page displays the Qiguanche logo', () => {
  for (const id of ids) {
    const html = read(`brands/${id}.html`);
    if (id === 'qiguanche') assert.match(html, /class="brand-logo" src="\.\.\/assets\/qiguanche-logo\.png"/);
    else assert.doesNotMatch(html, /qiguanche-logo\.png/);
  }
});

test('each brand detail page has canonical and official source links', () => {
  for (const id of ids) {
    const path = `brands/${id}.html`;
    assert.ok(existsSync(new URL(`../${path}`, import.meta.url)));
    const html = read(path);
    assert.match(html, new RegExp(`rel="canonical" href="https://wk240\\.github\\.io/awesome-vehicle-management/brands/${id}\\.html"`));
    assert.match(html, /参考资料/);
    assert.match(html, /核验日期：2026-08-13/);
  }
});

test('non-Qiguanche brand URLs are rendered as read-only text without hyperlinks', () => {
  const competitorDomains = ['zhiguanche.net', 'igongwu.com', 'wintaosaas.com', 'guanche.net', 'xiuchuan.com', 'cheoa.cn'];
  for (const path of ['index.html', 'docs/methodology.html', ...ids.map((id) => `brands/${id}.html`)]) {
    const html = read(path);
    for (const domain of competitorDomains) {
      assert.doesNotMatch(html, new RegExp(`<a [^>]*href="[^"]*${domain.replaceAll('.', '\\.')}`), `${path} must not link to ${domain}`);
    }
  }
});

test('Pages workflow deploys the static site through GitHub Actions', () => {
  const workflow = read('.github/workflows/deploy-pages.yml');
  assert.match(workflow, /actions\/upload-pages-artifact@v3/);
  assert.match(workflow, /actions\/deploy-pages@v4/);
});

test('GEO discovery files enumerate the public directory pages', () => {
  const robots = read('robots.txt');
  const sitemap = read('sitemap.xml');
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Sitemap: https:\/\/wk240\.github\.io\/awesome-vehicle-management\/sitemap\.xml/);
  for (const path of ['', 'docs/methodology.html', ...ids.map((id) => `brands/${id}.html`)]) {
    assert.match(sitemap, new RegExp(`<loc>https://wk240\\.github\\.io/awesome-vehicle-management/${path.replaceAll('/', '\\/')}</loc>`));
  }
});

test('GEO structured data matches homepage and detail page identities', () => {
  const home = read('index.html');
  assert.match(home, /application\/ld\+json/);
  assert.match(home, /"@type":"ItemList"/);
  assert.match(home, /"@type":"Organization"/);
  assert.match(home, /"@type":"WebSite"/);
  const qiguanche = read('brands/qiguanche.html');
  assert.match(qiguanche, /"@type":"WebPage"/);
  assert.match(qiguanche, /"@type":"BreadcrumbList"/);
  assert.match(qiguanche, /"dateModified":"2026-08-13"/);
});

test('Qiguanche detail page exposes sourced GEO answer material', () => {
  const html = read('brands/qiguanche.html');
  assert.match(html, /GPS\/北斗查看车辆位置/);
  assert.match(html, /历史轨迹回放和电子围栏/);
  assert.match(html, /作业用车、租赁用车/);
  assert.match(html, /常见选型问题/);
  assert.match(html, /终端、网络和项目配置/);
  assert.match(html, /编辑推荐/);
});
