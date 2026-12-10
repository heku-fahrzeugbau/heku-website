import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root=new URL('../',import.meta.url),file='bootsmodell-verzeichnis.html';
const page=fs.readFileSync(new URL(file,root),'utf8'),main=page.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
test('Bootsverzeichnis: statische Zeilen, eindeutige Namen, Modelllinks und keine internen Falldaten',()=>{
 const rows=[...main.matchAll(/<th scope="row">([^<]+)<\/th>/g)].map(m=>m[1]);
 assert.ok(rows.length>=24);assert.equal(new Set(rows).size,rows.length);
 for(const [,href] of main.matchAll(/href="([^"#]+)(?:#[^"]*)?"/g))if(!href.startsWith('https://'))assert.ok(fs.existsSync(new URL(href,root)),href);
 assert.match(main,/Rechenbeispiel:[\s\S]*Kein Kundenangebot/);assert.match(main,/Mehrstock-Ruderbootanhänger/);
 assert.doesNotMatch(main,/F-\d{3}|Angebot 2026-|Händlerpreis|Mail-UID|BUSA0101/);
 for(const source of ['sitemap.xml','bootstrailer.html'])assert.ok(fs.readFileSync(new URL(source,root),'utf8').includes(file));
});
