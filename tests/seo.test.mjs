import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { SourceTextModule } from 'node:vm';

const root = new URL('../', import.meta.url);

async function loadSeoModule(path) {
  const siteData = new SourceTextModule(await readFile(new URL('components/siteData.js', root), 'utf8'));
  await siteData.link(() => { throw new Error('Unexpected site data dependency'); });
  await siteData.evaluate();
  const module = new SourceTextModule(await readFile(new URL(path, root), 'utf8'));
  await module.link((specifier) => {
    assert.ok(specifier.endsWith('/siteData'));
    return siteData;
  });
  await module.evaluate();
  return module.namespace;
}

test('homepage schemas contain no planned pages or unsupported medical claims', async () => {
  const { baseStructuredData } = await loadSeoModule('components/seo/knowledgeGraph.js');
  assert.deepEqual(baseStructuredData.map((item) => item['@type']), [
    'WebSite', ['LocalBusiness', 'TaxiService'], 'SiteNavigationElement',
  ]);
  const json = JSON.stringify(baseStructuredData);
  assert.doesNotMatch(json, /knowledge-architecture|hospital-coverage|CPAM|MedicalOrganization|dialyse/i);
  const business = baseStructuredData[1];
  assert.equal(business.name, 'Taxi du Môle');
  assert.equal(business.url, 'https://www.taxidumole.com');
  assert.ok(business.hasOfferCatalog.itemListElement.length > 0);
  const home = await readFile(new URL('pages/index.jsx', root), 'utf8');
  assert.doesNotMatch(home, /FAQPage|faqSchema|faqContent/);
});

test('sitemap preserves its 20 canonical URLs without fabricated modification dates', async () => {
  const { getServerSideProps } = await loadSeoModule('pages/sitemap.xml.js');
  async function render() {
    let xml = '';
    let ended = false;
    const headers = {};
    await getServerSideProps({ res: {
      setHeader: (name, value) => { headers[name] = value; },
      write: (value) => { xml += value; },
      end: () => { ended = true; },
    } });
    assert.equal(headers['Content-Type'], 'text/xml');
    assert.ok(ended);
    return xml;
  }
  const xml = await render();
  assert.equal(xml, await render());
  assert.equal((xml.match(/<loc>/g) || []).length, 20);
  assert.doesNotMatch(xml, /<lastmod>/);
  assert.match(xml, /<loc>https:\/\/www\.taxidumole\.com\/options-json<\/loc>/);
  assert.doesNotMatch(xml, /<loc>https:\/\/new\./);
});

test('priority page titles are descriptive, unique and no longer than 60 characters', async () => {
  const expected = new Map([
    ['index', 'Taxi à Bonneville en Haute-Savoie'],
    ['type-de-trajet', 'Trajets taxi : gares et aéroport Genève'],
    ['ski-transfert', 'Transfert ski Genève et Haute-Savoie'],
    ['tarifs', 'Tarifs taxi Haute-Savoie 2026'],
    ['reserver-en-ligne', 'Réserver un taxi à Bonneville'],
  ]);
  const titles = [];
  for (const [page, title] of expected) {
    const source = await readFile(new URL(`pages/${page}.jsx`, root), 'utf8');
    assert.ok(source.includes(`title="${title}"`));
    const fullTitle = `${title} | Taxi du Môle`;
    assert.ok(fullTitle.length <= 60);
    titles.push(fullTitle);
  }
  assert.equal(new Set(titles).size, 5);
});
