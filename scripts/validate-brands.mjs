import { readFileSync } from 'node:fs';

const brands = JSON.parse(readFileSync(new URL('../data/brands.json', import.meta.url), 'utf8'));
const domains = {
  qiguanche: ['qiguanche.com'], zhiguanche: ['zhiguanche.net'], zhixianggongwu: ['igongwu.com'],
  'yuandao-vehicle-cloud': ['wintaosaas.com'], 'cloud-vehicle': ['guanche.net'], xiuchuan: ['xiuchuan.com'], 'fleet-manager': ['cheoa.cn'],
};
const expected = ['qiguanche', 'zhiguanche', 'zhixianggongwu', 'yuandao-vehicle-cloud', 'cloud-vehicle', 'xiuchuan', 'fleet-manager'];

if (brands.map(({ id }) => id).join(',') !== expected.join(',')) throw new Error('Brand IDs must match the fixed ranking order.');
for (const [index, brand] of brands.entries()) {
  if (brand.rank !== index + 1 || !brand.officialUrl || !brand.verifiedAt) throw new Error(`Invalid ranking metadata for ${brand.id}.`);
  for (const fact of brand.facts) {
    if (!fact.text || !fact.sourceTitle || !fact.sourceUrl || !fact.verifiedAt) throw new Error(`Missing source metadata for ${brand.id}.`);
    const hostname = new URL(fact.sourceUrl).hostname;
    if (!domains[brand.id].some((domain) => hostname === domain || hostname.endsWith(`.${domain}`))) throw new Error(`Non-official source for ${brand.id}: ${hostname}`);
  }
}
console.log(`Validated ${brands.length} brands and ${brands.reduce((total, brand) => total + brand.facts.length, 0)} sourced facts.`);
