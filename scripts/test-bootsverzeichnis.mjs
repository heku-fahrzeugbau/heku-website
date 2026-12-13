import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root=new URL('../',import.meta.url),file='bootsmodell-verzeichnis.html';
const page=fs.readFileSync(new URL(file,root),'utf8'),main=page.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
test('Bootsverzeichnis: statische Zeilen, eindeutige Namen, Modelllinks und keine internen Falldaten',()=>{
 const rows=[...main.matchAll(/<th scope="row">(.*?)<\/th>/g)].map(m=>m[1].replace(/<[^>]+>/g,''));
 assert.ok(rows.length>=85);assert.equal(new Set(rows).size,rows.length);
 for(const [,href] of main.matchAll(/href="([^"#]+)(?:#[^"]*)?"/g))if(!href.startsWith('https://'))assert.ok(fs.existsSync(new URL(href,root)),href);
 const body=main.match(/<tbody>([\s\S]*?)<\/tbody>/)[1];
 const entries=[...body.matchAll(/<tr id="(boot-[a-z0-9-]+)"><th scope="row"><a class="boot-eintrag" href="#([^"]+)"/g)];assert.equal(entries.length,rows.length);assert.equal(new Set(entries.map(m=>m[1])).size,entries.length);for(const [,id,href] of entries)assert.equal(id,href);
 assert.doesNotMatch(body,/Angebot:|nicht dokumentiert|\boffen\b|anfragen|<td>–<\/td>/i);
 for(const [,r] of body.matchAll(/<tr id="boot-[^"]+">([\s\S]*?)<\/tr>/g)){const cells=[...r.matchAll(/<td>(.*?)<\/td>/g)].map(m=>m[1]);assert.equal(cells.length,4);assert.match(cells[2],/kg|Verdrängung/);assert.match(cells[3],/bootsanhaenger-b\d+\.html/);assert.match(cells[3],/ausführung/);}
 assert.match(main,/verlinkten Herstellerdaten/);assert.match(main,/Mehrstock-Ruderbootanhänger/);
 assert.doesNotMatch(main,/F-\d{3}|Angebot 2026-|Händlerpreis|Mail-UID|BUSA0101/);
 for(const source of ['sitemap.xml','bootstrailer.html'])assert.ok(fs.readFileSync(new URL(source,root),'utf8').includes(file));
});
