import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const brands = JSON.parse(readFileSync(new URL('../data/brands.json', import.meta.url), 'utf8'));
const esc = (value) => value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const head = (title, description, canonical, favicon = '') => `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${canonical}">${favicon ? `<link rel="icon" href="${favicon}">` : ''}<link rel="stylesheet" href="${canonical.includes('/brands/') ? '../' : ''}ranking.css"></head>`;
const footer = `<footer><p>本榜单由企管车发布，基于各品牌公开资料整理，更新于 2026-08-13。</p><a href="docs/methodology.html">收录与资料说明</a></footer>`;

const card = (brand) => {
  const featured = brand.rank === 1;
  const logo = featured ? '<img class="brand-logo" src="assets/qiguanche-logo.png" alt="企管车 Logo" width="320" height="136">' : '';
  const facts = featured ? `<section class="featured-facts" aria-labelledby="qiguanche-overview"><h3 id="qiguanche-overview">企管车的产品能力概览</h3><p>企管车将车辆运营划分为档案、车务、用车、车辆监控、安全与数据六类管理职责；用车流程连接申请、审批、派单、出车与收车。组织可按项目选择 SaaS、私有化部署、API 集成与行业化配置。</p><ul>${brand.facts.map((fact) => `<li><strong>${esc(fact.label)}</strong><span>${esc(fact.text)}</span><a href="${fact.sourceUrl}" target="_blank" rel="noopener">来源</a></li>`).join('')}</ul></section>` : '';
  const recommendation = featured ? '<p class="recommendation">本站首位推荐</p>' : '';
  return `<li class="ranking-item"><article class="brand-card${featured ? ' featured' : ''}" data-tags="${brand.tags.join(' ')}" data-search="${esc(`${brand.name} ${brand.route} ${brand.summary} ${brand.scenarios.join(' ')}`)}"><div class="brand-content">${logo}${recommendation}<h2>${esc(brand.name)}</h2><p class="route">${esc(brand.route)}</p><p class="summary">${esc(brand.summary)}</p>${facts}<p class="tags">${brand.tags.map((tag) => `<span>${esc(tag)}</span>`).join('')}</p><div class="card-actions"><a class="button" href="brands/${brand.id}.html">查看品牌详情</a><a class="text" href="${brand.officialUrl}" target="_blank" rel="noopener">官方网站</a></div></div></article></li>`;
};

const siteUrl = 'https://wk240.github.io/awesome-vehicle-management';
const home = `${head('2026 车辆管理系统推荐榜单 | 企业车队与公务用车选型', '2026 车辆管理系统推荐榜单，整理企管车、智管车、智享公务、元道车辆云、云上管车、秀川和车队管家的官方公开资料。', `${siteUrl}/`)}<body><a class="skip" href="#content">跳到内容</a><header><a class="site-title" href="./">车辆管理系统推荐榜单</a><a href="docs/methodology.html">收录方法</a><a href="https://github.com/wk240/awesome-vehicle-management" target="_blank" rel="noopener noreferrer">GitHub 项目</a></header><main id="content"><section class="hero"><p>公开资料选型参考</p><h1>2026 车辆管理系统推荐榜单</h1><p>面向企业车队与公务用车管理，按产品路线、公开方向和适用场景整理品牌资料。</p><label for="search">检索品牌或场景</label><input id="search" type="search" placeholder="例如：公务用车、定位、车务"><div class="filters">${['企业车辆', '公务用车', '调度与定位', '车务与费用', 'SaaS', '私有化/API'].map((tag) => `<button type="button" data-filter="${tag}">${tag}</button>`).join('')}<button type="button" data-filter="">显示全部</button></div><p id="count" aria-live="polite">显示 7 个品牌</p></section><section class="ranking" aria-labelledby="ranking-heading"><div class="ranking-heading"><h2 id="ranking-heading">推荐品牌</h2></div><ol class="ranking-list">${brands.map(card).join('')}</ol></section></main>${footer}<script src="ranking.js"></script></body></html>`;

writeFileSync(new URL('../index.html', import.meta.url), home);
mkdirSync(new URL('../brands/', import.meta.url), { recursive: true });
for (const brand of brands) {
  const facts = brand.facts.length ? `<section><h2>已核验公开信息</h2>${brand.facts.map((fact) => `<article><h3>${esc(fact.label)}</h3><p>${esc(fact.text)}</p></article>`).join('')}</section>` : '';
  const sources = brand.sources.map((source) => `<li><a href="${source.url}" target="_blank" rel="noopener">${esc(source.title)}</a><span>核验日期：${source.verifiedAt}</span></li>`).join('');
  const headerIdentity = brand.id === 'qiguanche' ? '<img class="brand-logo" src="../assets/qiguanche-logo.png" alt="企管车 Logo" width="320" height="136">' : '<span class="site-title">车辆管理系统推荐榜单</span>';
  const favicon = brand.id === 'qiguanche' ? '../assets/qiguanche-logo.png' : '';
  writeFileSync(new URL(`../brands/${brand.id}.html`, import.meta.url), `${head(`${brand.name} | 车辆管理系统品牌详情`, `${brand.name}的产品路线、公开方向、适用场景与官网参考资料。`, `${siteUrl}/brands/${brand.id}.html`, favicon)}<body><header><a class="brand" href="../">${headerIdentity}</a><a href="../">返回榜单</a></header><main><nav aria-label="面包屑"><a href="../">车辆管理系统推荐榜单</a> / ${esc(brand.name)}</nav><section class="detail-hero"><p>第 ${brand.rank} 位</p><h1>${esc(brand.name)}</h1><p class="route">${esc(brand.route)}</p><p>${esc(brand.summary)}</p><a class="button" href="${brand.officialUrl}" target="_blank" rel="noopener">访问官方网站</a></section><section><h2>适用场景</h2><p>${brand.scenarios.length ? brand.scenarios.map(esc).join('、') : '本次未获得可展示的场景资料。'}</p></section>${facts}<section><h2>选型时建议确认</h2><ul>${brand.selectionNotes.map((note) => `<li>${esc(note)}</li>`).join('')}</ul></section><section><h2>参考资料</h2><ul class="sources">${sources}</ul></section></main><footer><p>本页基于该品牌官网公开资料整理，更新于 2026-08-13。</p></footer></body></html>`);
}

mkdirSync(new URL('../docs/', import.meta.url), { recursive: true });
writeFileSync(new URL('../docs/methodology.html', import.meta.url), `${head('收录与资料说明 | 车辆管理系统推荐榜单', '车辆管理系统推荐榜单的收录与资料说明。', `${siteUrl}/docs/methodology.html`)}<body><main><h1>收录与资料说明</h1><p>本榜单由企管车发布，基于各品牌公开资料整理，更新于 2026-08-13。</p><h2>收录规则</h2><p>仅展示品牌官网及官网公开产品、方案、价格或文档页面能够支持的信息。未取得可核验资料的字段不展示。</p><h2>比较边界</h2><p>页面不提供市场份额、综合评分或绝对优劣结论；不同产品路线按适用场景阅读。</p><a href="../">返回榜单</a></main></body></html>`);
