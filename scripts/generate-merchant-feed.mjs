// Shop-Artikel: Versand ist calcVersand aus shop.html fuer die Menge 1.
// Bootsanhaenger B 350–B 3500: Abholung im Werk, ohne Versandpreis.
import fs from 'node:fs';
import {boltOffers} from './ubolt-offers.mjs';
import path from 'node:path';
import { ROOT, BASE } from './generate-sitemap.mjs';
import { catalog, filename, unitShippingEuro } from './generate-product-pages.mjs';
import { models } from './generate-model-pages.mjs';
import { committedAvailabilityStarts } from './availability-starts.mjs';

const xmlEscape = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// Google: preorder, weil die Anhaenger nicht lagernd sind, sondern auf Bestellung
// gefertigt werden. availability_date ist derselbe committete Termin wie im JSON-LD.
// pickup_sla multi-week passt zu ca. 2–3 Wochen. Kein g:shipping, damit kein
// erfundener Frachtpreis im Feed steht.
export const PICKUP_LABEL = 'abholung-bielefeld';
// Alle Artikel ohne Abhol-Label: Paketversand. Preise und Versandpreise bleiben unverändert.
export const PARCEL_LABEL = 'paket';
// Google Business Profile / Merchant Center store_code. Nur hier ändern.
export const STORE_CODE = 'HEKU-BI';
export const LOCAL_INVENTORY_FILE = 'merchant-local-inventory.xml';

function accessoryItem(p, root) {
  const e = xmlEscape;
  const link = `${BASE}/${filename(p)}`;
  const image = `${BASE}/${p.image||p.imagePath}`;
  const description = p.desc ? `${p.name}. ${p.desc}` : p.name;
  const ship = unitShippingEuro(p, root).toFixed(2);
  return [
    '    <item>',
    `      <title>${e(p.name)}</title>`,
    `      <link>${e(link)}</link>`,
    `      <description>${e(description)}</description>`,
    `      <g:id>${e(p.sku)}</g:id>`,
    `      <g:title>${e(p.name)}</g:title>`,
    `      <g:description>${e(description)}</g:description>`,
    `      <g:link>${e(link)}</g:link>`,
    `      <g:image_link>${e(image)}</g:image_link>`,
    '      <g:availability>in_stock</g:availability>',
    `      <g:price>${e(p.price)} EUR</g:price>`,
    '      <g:condition>new</g:condition>',
    `      <g:brand>${e(p.brand)}</g:brand>`,
    `      <g:mpn>${e(p.sku)}</g:mpn>`,
    '      <g:identifier_exists>no</g:identifier_exists>',
    '      <g:shipping>',
    '        <g:country>DE</g:country>',
    `        <g:price>${ship} EUR</g:price>`,
    '      </g:shipping>',
    `      <g:shipping_label>${PARCEL_LABEL}</g:shipping_label>`,
    '    </item>'
  ].join('\n');
}

function trailerItem(m) {
  const e = xmlEscape;
  const link = `${BASE}/${m.slug}`;
  const image = `${BASE}/${m.bilder[0].src}`;
  const id = m.name.replace(/\s+/g, '');
  const title = `HEKU ${m.name} Bootsanhänger`;
  return [
    '    <item>',
    `      <title>${e(title)}</title>`,
    `      <link>${e(link)}</link>`,
    `      <description>${e(m.description)}</description>`,
    `      <g:id>${e(id)}</g:id>`,
    `      <g:title>${e(title)}</g:title>`,
    `      <g:description>${e(m.description)}</g:description>`,
    `      <g:link>${e(link)}</g:link>`,
    `      <g:image_link>${e(image)}</g:image_link>`,
    '      <g:availability>preorder</g:availability>',
    `      <g:availability_date>${e(committedAvailabilityStarts())}</g:availability_date>`,
    `      <g:price>${e(m.preisAb)} EUR</g:price>`,
    '      <g:condition>new</g:condition>',
    '      <g:brand>HEKU</g:brand>',
    `      <g:mpn>${e(m.name)}</g:mpn>`,
    '      <g:identifier_exists>no</g:identifier_exists>',
    `      <g:shipping_label>${PICKUP_LABEL}</g:shipping_label>`,
    '      <g:pickup_sla>multi-week</g:pickup_sla>',
    '    </item>'
  ].join('\n');
}

function boltItems(root) {
  const cfg=JSON.parse(fs.readFileSync(path.join(root,'content/produkte/u-buegel-merchant.json'),'utf8'));
  if(!cfg.ready) return [];
  if(!['in_stock','out_of_stock'].includes(cfg.availability)) throw Error('Bestand der U-Bügel unbestätigt');
  const e=xmlEscape;
  return boltOffers(root).map(o=>`    <item>
      <title>${e(o.title)}</title><link>${e(o.url)}</link><description>${e(o.desc)}</description>
      <g:id>${o.id}</g:id><g:item_group_id>HEKU-UBUEGEL</g:item_group_id>
      <g:title>${e(o.title)}</g:title><g:description>${e(o.desc)}</g:description>
      <g:link>${e(o.url)}</g:link><g:image_link>${e(o.image)}</g:image_link>
      <g:size>${e(o.size)}</g:size><g:google_product_category>632</g:google_product_category>
      <g:condition>new</g:condition><g:availability>${cfg.availability}</g:availability>
      <g:price>${o.price}</g:price>${cfg.brand?'\n      <g:brand>'+e(cfg.brand)+'</g:brand>':''}${cfg.noManufacturerIdentifiers?'\n      <g:identifier_exists>no</g:identifier_exists>':''}
      <g:shipping><g:country>DE</g:country><g:price>${o.shipping}</g:price></g:shipping>
      <g:shipping_label>${PARCEL_LABEL}</g:shipping_label>
    </item>`);
}
export function renderFeed(products, trailers, root=ROOT) {
  const e = xmlEscape;
  const items = [
    ...products.map(p => accessoryItem(p, root)),
    ...trailers.filter(m => m.preisAb !== null).map(trailerItem), ...boltItems(root)
  ].join('\n');
  const channelDescription = 'Shop-Artikel mit Versand in Deutschland und Bootsanhänger zur Abholung im Werk Bielefeld.';
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">\n  <channel>\n    <title>HEKU Shop</title>\n    <link>${BASE}/shop.html</link>\n    <description>${e(channelDescription)}</description>\n${items}\n  </channel>\n</rss>\n`;
}

function trailerId(m) {
  return m.name.replace(/\s+/g, '');
}

function localInventoryItem(m) {
  const e = xmlEscape;
  return [
    '    <item>',
    `      <g:id>${e(trailerId(m))}</g:id>`,
    `      <g:store_code>${e(STORE_CODE)}</g:store_code>`,
    '      <g:availability>in_stock</g:availability>',
    '      <g:pickup_method>reserve</g:pickup_method>',
    '      <g:pickup_sla>multi_week</g:pickup_sla>',
    '    </item>'
  ].join('\n');
}

export function renderLocalInventoryFeed(trailers) {
  const items = trailers.filter(m => m.preisAb !== null).map(localInventoryItem).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">\n  <channel>\n    <title>HEKU Lokale Einträge</title>\n    <link>${BASE}/shop.html</link>\n    <description>Lokale Lagerbestände der Bootsanhänger zur Abholung im Werk Bielefeld.</description>\n${items}\n  </channel>\n</rss>\n`;
}

function writeIfChanged(root, name, xml, changed) {
  const target = path.join(root, name);
  if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== xml) {
    fs.writeFileSync(target, xml);
    changed.push(name);
  }
}

export function generateFeed(root=ROOT) {
  const products = catalog(root);
  const trailers = models(root);
  const xml = renderFeed(products, trailers, root);
  const localXml = renderLocalInventoryFeed(trailers);
  const changed = [];
  writeIfChanged(root, 'merchant-feed.xml', xml, changed);
  writeIfChanged(root, LOCAL_INVENTORY_FILE, localXml, changed);
  return {products, trailers, count: (xml.match(/<item>/g)||[]).length, localCount: (localXml.match(/<item>/g)||[]).length, changed};
}
