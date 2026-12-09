import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './generate-sitemap.mjs';
import { boltOffers } from './ubolt-offers.mjs';
test('All ten bolt offers reference an exact variant, its own real image file, retail price and single-unit shipping',()=>{
 const rows=boltOffers(),prices=['4.70','4.70','5.40','4.92','4.80','5.00','6.63','7.00','7.50','8.00'];
 assert.equal(new Set(rows.map(o=>o.url)).size,10); const xml=fs.readFileSync(path.join(ROOT,'merchant-feed.xml'),'utf8');
 const cfg=JSON.parse(fs.readFileSync(path.join(ROOT,'content/produkte/u-buegel-merchant.json'),'utf8'));
 for(const [i,o] of rows.entries()){
   assert.equal(o.price,prices[i]+' EUR');assert.equal(o.shipping,'9.76 EUR');assert.equal(new URL(o.url).searchParams.get('buegel'),String(20001+i));
   const img=fs.readFileSync(path.join(ROOT,new URL(o.image).pathname.slice(1)));assert.equal(img.readUInt32BE(16),1500);assert.equal(img.readUInt32BE(20),1500);
   const item=xml.match(/<item>[\s\S]*?<\/item>/g).find(s=>s.includes('<g:id>'+o.id+'</g:id>'));
   if(!cfg.ready){assert.equal(item,undefined);continue;}
   for(const v of [o.url,o.price,o.shipping,o.size,o.image,'<g:item_group_id>HEKU-UBUEGEL</g:item_group_id>'])assert.ok(item.includes(v),v);
 }
});
