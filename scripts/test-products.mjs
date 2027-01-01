import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT, BASE, attributes, generate, pages, render, urlForFile } from './generate-sitemap.mjs';
import { catalog, categories, categoryHubs, filename, generateProducts, inquiryDataFile, isRetiredArticleRedirect, productDataFile, renderProduct, renderProductCard, technicalData, unitShippingEuro } from './generate-product-pages.mjs';
import { generateFeed, PICKUP_LABEL, PARCEL_LABEL, STORE_CODE, LOCAL_INVENTORY_FILE } from './generate-merchant-feed.mjs';
import { models } from './generate-model-pages.mjs';
import { committedAvailabilityStarts } from './availability-starts.mjs';
import { priceTableFiles, syncProductPriceTables } from './sync-product-price-tables.mjs';
const read=f=>fs.readFileSync(path.join(ROOT,f),'utf8');
const all=catalog();
const schema=s=>JSON.parse(s.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
test('Robin confirmed prices: Art. 50214 = 75 EUR, Art. 50215 = 185 EUR',()=>{
 for(const [sku,price] of [['50214','75.00'],['50215','185.00']]) {
  const p=all.find(p=>p.sku===sku); assert.ok(p); assert.equal(p.price,price);
  assert.equal(p.priceText,Number(price).toLocaleString('de-DE',{minimumFractionDigits:2})+' €');
  const s=read(filename(p));
  assert.ok(s.includes(`<data value="${price}">${p.priceText}</data>`));
  assert.equal(schema(s)['@graph'][0].offers.price,price);
 }
});
test('Every product has a canonical page, truthful visible price and Product/Offer',()=>{
 const titles=new Set();
 for(const p of all) {
  const s=read(filename(p)), product=schema(s)['@graph'][0];
  assert.equal((s.match(/<h1\b/g)||[]).length,1);
  assert.ok(s.includes(`<link rel="canonical" href="${BASE}/${filename(p)}">`));
  titles.add(s.match(/<title>([^<]+)<\/title>/)[1]);
  assert.equal(product.name,p.name); assert.equal(product.sku,p.sku);
  assert.equal(product.offers.price,p.price); assert.equal(product.offers.priceCurrency,'EUR');
  assert.equal(product.offers.url,BASE+'/'+filename(p));
  assert.equal(product.offers.availability,'https://schema.org/InStock');
  assert.ok(s.includes(`<data value="${p.price}">${p.priceText}</data>`));
  assert.ok(!product.aggregateRating&&!product.gtin);
  assert.equal(product.mpn,p.sku);
  if(p.image) assert.deepEqual(product.image,[BASE+'/'+p.image]);
  else {
   assert.deepEqual(product.image,[BASE+'/'+p.imagePath]);
   assert.match(product.image[0],/^https:\/\/heku-fahrzeugbau\.de\/assets\/produkte\/produkt-\d+\.(jpg|jpeg|png|webp)$/i);
   assert.ok(fs.existsSync(path.join(ROOT,p.imagePath)));
   assert.match(s,/kein Produktfoto hinterlegt/);
   assert.doesNotMatch(s,/<figure class="detail-photo"/);
  }
  assert.match(s,/<body>\s*<!--\s*THESIS:/);
  assert.match(s,/FINISH: unreviewed and undocumented is unfinished/);
 }
 assert.equal(titles.size,all.length);
 for(const sku of ['50246','50253','50244']) {
  const p=all.find(x=>x.sku===sku); assert.ok(p&&!p.image,sku);
  assert.deepEqual(schema(read(filename(p)))['@graph'][0].image,[BASE+'/'+p.imagePath]);
 }
 const articleFiles=fs.readdirSync(path.join(ROOT,'artikel')).filter(x=>/^\d+\.html$/.test(x));
 const retired=articleFiles.filter(x=>isRetiredArticleRedirect(read('artikel/'+x)));
 assert.deepEqual(retired,['50238.html']);
 assert.equal(articleFiles.length,all.length+retired.length);
});
test('Shop and category link every product; CTA uses a fragment and no second checkout',()=>{
 const shop=read('shop.html');
 assert.ok(shop.includes('<link rel="canonical" href="https://heku-fahrzeugbau.de/shop.html">'));
 for(const p of all) {
  const s=read(filename(p)), category=read(categories[p.category][0]);
  assert.ok(shop.includes(`href="${filename(p)}"`)); assert.ok(category.includes(`href="${filename(p)}"`));
  assert.equal((s.match(new RegExp(`href="/shop.html#artikel-${p.id}"`,'g'))||[]).length,2);
  assert.doesNotMatch(s,/shop\.html\?artikel=/);
  assert.doesNotMatch(s,/<form\b|function submitOrder|function addToCart/);
  assert.deepEqual(schema(s)['@graph'][1].itemListElement.map(x=>x.position),[1,2,3,4]);
 }
 for(const file of fs.readdirSync(path.join(ROOT,'artikel')).filter(x=>x.endsWith('.html'))) {
  assert.doesNotMatch(read('artikel/'+file),/shop\.html\?artikel=/,file);
 }
});
test('Product links, fragments and images resolve locally',()=>{
 for(const p of all) {
  const s=read(filename(p));
  for(const [,href] of s.matchAll(/href="([^"]+)"/g)) {
   const u=new URL(href,BASE+'/'+filename(p)); if(u.origin!==BASE) continue;
   const file=u.pathname==='/'?'index.html':decodeURIComponent(u.pathname.slice(1));
   assert.ok(fs.existsSync(path.join(ROOT,file)),href);
   if(u.hash&&file.endsWith('.html')) assert.ok(read(file).includes(`id="${u.hash.slice(1)}"`),href);
  }
  for(const [tag] of s.matchAll(/<img\b[^>]*>/g)) { const a=attributes(tag); assert.ok(a.alt); assert.ok(fs.existsSync(path.join(ROOT,a.src))); }
 }
});
test('Product images live only in assets/produkte',()=>{
 const images=fs.readdirSync(path.join(ROOT,'assets/produkte')).filter(x=>/^produkt-\d+\.(jpg|jpeg|png|webp)$/i.test(x));
 assert.equal(images.length,all.length);
 assert.deepEqual(fs.readdirSync(ROOT).filter(x=>/^produkt-\d+\.(jpg|jpeg|png|webp)$/i.test(x)),[]);
 for(const p of all) assert.match(p.image??`assets/produkte/produkt-${p.id}.jpg`,/^assets\/produkte\/produkt-\d+\.(jpg|jpeg|png|webp)$/i);
});
test('Article query and hash select a known product and never auto-order',()=>{
 const code=read('shop.html').match(/  const requestedArticle = [\s\S]*?  \/\/ End product page selection\./)[0];
 assert.match(code,/URLSearchParams\(window\.location\.search\)\.get\('artikel'\)/);
 assert.match(code,/\^#artikel-\(\\d\+\)\$/);
 assert.doesNotMatch(code,/addToCart|submitOrder/);
 const produkte=all.map(p=>({id:Number(p.id),artnr:Number(p.sku)}));
 function run({search='',hash=''}={}) {
  const input={value:''}; let filtered=false, scrolled=null;
  const cards=new Map(produkte.map(p=>['artikel-'+p.id,{id:'artikel-'+p.id,scrollIntoView(){scrolled=p.id;}}]));
  vm.runInNewContext(code,{URLSearchParams,window:{location:{search,hash}},PRODUKTE:produkte,document:{getElementById:id=>id==='shopSearch'?input:cards.get(id),querySelectorAll:()=>[{dataset:{cat:'alle'}}]},filterCat:el=>{assert.equal(el.dataset.cat,'alle');filtered=true;}});
  return {input,filtered,scrolled};
 }
 for(const query of ['', '?artikel=50241','?artikel=50242','?artikel=999999','?artikel=%3Cscript%3E']) {
  const sku=new URLSearchParams(query).get('artikel');
  const known=all.some(p=>p.sku===sku);
  const result=run({search:query});
  assert.equal(result.filtered,known); assert.equal(result.input.value,known?sku:''); assert.equal(result.scrolled,null);
 }
 for(const p of all) {
  const result=run({hash:'#artikel-'+p.id});
  assert.equal(result.filtered,true); assert.equal(result.input.value,p.sku); assert.equal(result.scrolled,Number(p.id));
 }
 for(const hash of ['', '#shopContent', '#artikel-', '#artikel-abc', '#artikel-999999', '#ARTIKEL-1', '#artikel-1extra', '#artikel-01']) {
  const result=run({hash});
  assert.equal(result.filtered,false,hash); assert.equal(result.input.value,'',hash); assert.equal(result.scrolled,null,hash);
 }
 const sample=all[0], other=all.find(p=>p.id!==sample.id);
 const queryWins=run({search:'?artikel='+sample.sku,hash:'#artikel-'+other.id});
 assert.equal(queryWins.input.value,sample.sku); assert.equal(queryWins.scrolled,null);
 const same=run({search:'?artikel='+sample.sku,hash:'#artikel-'+sample.id});
 assert.equal(same.input.value,sample.sku); assert.equal(same.scrolled,Number(sample.id));
 const fallback=run({search:'?artikel=999999',hash:'#artikel-'+sample.id});
 assert.equal(fallback.input.value,sample.sku); assert.equal(fallback.scrolled,Number(sample.id));
 const legacy=run({search:'?artikel='+sample.sku,hash:'#shopContent'});
 assert.equal(legacy.filtered,true); assert.equal(legacy.input.value,sample.sku); assert.equal(legacy.scrolled,null);
});
test('Catalog characters escaped in markup and JSON-LD',()=>{
  const p={...all[0],name:'Teil <script> & "Test"',desc:'</script><img src=x>'};
  const s=renderProduct(p,[p],read('scripts/templates/product-page.tpl'));
  assert.ok(s.includes('Teil &lt;script&gt; &amp; &quot;Test&quot;'));
  assert.equal(schema(s)['@graph'][0].name,p.name); assert.equal(schema(s)['@graph'][0].description,p.desc);
  assert.doesNotMatch(s,/<img src=x>/);
  assert.doesNotMatch(renderProductCard(p),/<script>|<img src=x>/);
});
test('Technical data renders only for articles that define it and extends Product JSON-LD',()=>{
 const expected=[
  {bezeichnung:'Spannung',wert:'12 V'},
  {bezeichnung:'Leistung',wert:'0,6 W'},
  {bezeichnung:'IP-Schutzart',wert:'IP 67'},
  {bezeichnung:'Lochabstand',wert:'90 mm'}
 ];
 const lamp=all.find(p=>p.sku==='85027');
 assert.deepEqual(lamp.specs,expected);
 const html=read(filename(lamp));
 const specsBlock=html.match(/<section class="detail-specs"[\s\S]*?<\/section>/);
 assert.ok(specsBlock,'Abschnitt Technische Daten fehlt bei Art. 85027');
 assert.match(specsBlock[0],/<h2 id="specsTitle">Technische Daten<\/h2>/);
 for(const row of expected) assert.ok(specsBlock[0].includes(`<dt>${row.bezeichnung}</dt><dd>${row.wert}</dd>`),row.bezeichnung);
 const hero=html.indexOf('class="detail-hero'), buy=html.indexOf('class="detail-buy"'), specsAt=html.indexOf('class="detail-specs"'), help=html.indexOf('class="detail-help"');
 assert.ok(hero<buy&&buy<specsAt&&specsAt<help,'Technische Daten stehen hinter dem Bestell-Link und vor der Zuordnungshilfe');
 const product=schema(html)['@graph'][0];
 assert.equal(product['@type'],'Product');
 assert.equal(product.offers.price,'20.25');
 assert.equal(product.offers.availability,'https://schema.org/InStock');
 assert.deepEqual(product.additionalProperty,expected.map(row=>({'@type':'PropertyValue',name:row.bezeichnung,value:row.wert})));
 assert.equal(schema(html)['@graph'][1]['@type'],'BreadcrumbList');
 for(const p of all.filter(x=>x.sku!=='85027')) {
  if (['50200','50201','50202','50203','50204'].includes(p.sku)) {
   const n=p.sku==='50200'?60:70;
   const rows=[{bezeichnung:'Befestigung',wert:'Klemmung mit U-Bügelschrauben'},{bezeichnung:'Rahmenprofil',wert:n+' × '+n+' mm (quadratisch)'}];
   const page=read(filename(p));
   assert.deepEqual(p.specs,rows);
   for(const r of rows) assert.ok(page.includes('<dt>'+r.bezeichnung+'</dt><dd>'+r.wert+'</dd>'));
   assert.deepEqual(schema(page)['@graph'][0].additionalProperty,rows.map(r=>({'@type':'PropertyValue',name:r.bezeichnung,value:r.wert})));
   assert.equal(schema(page)['@graph'][0].offers.availability,'https://schema.org/InStock');
   continue;
  }
  assert.deepEqual(p.specs,[]);
  const page=read(filename(p));
  assert.doesNotMatch(page,/class="detail-specs"|id="specsTitle"/,p.sku);
  assert.equal(schema(page)['@graph'][0].additionalProperty,undefined,p.sku);
  assert.equal(schema(page)['@graph'][0].offers.availability,'https://schema.org/InStock',p.sku);
 }
 const shell=read('scripts/templates/product-page.tpl');
 const nasty=renderProduct({...lamp,specs:[{bezeichnung:'Maß <script>',wert:'1 & 2'}]},[lamp],shell);
 const nastySpecs=nasty.match(/<section class="detail-specs"[\s\S]*?<\/section>/)[0];
 assert.match(nastySpecs,/<dt>Maß &lt;script&gt;<\/dt><dd>1 &amp; 2<\/dd>/);
 assert.doesNotMatch(nastySpecs,/<script>/);
 assert.match(nasty,/\\u003cscript>/);
 assert.equal(schema(nasty)['@graph'][0].additionalProperty[0].name,'Maß <script>');
 assert.equal(schema(nasty)['@graph'][0].additionalProperty[0].value,'1 & 2');
 assert.equal(schema(nasty)['@graph'][0].offers.price,lamp.price);
 const empty=renderProduct({...lamp,specs:[]},[lamp],shell);
 assert.doesNotMatch(empty,/class="detail-specs"|id="specsTitle"/);
 assert.equal(schema(empty)['@graph'][0].additionalProperty,undefined);
 assert.deepEqual(technicalData({},'1'),[]);
 assert.deepEqual(technicalData({technische_daten:null},'1'),[]);
 assert.deepEqual(technicalData({technische_daten:[]},'1'),[]);
 assert.throws(()=>technicalData({technische_daten:{bezeichnung:'a',wert:'b'}},'1'),/Liste/);
 assert.throws(()=>technicalData({technische_daten:[{name:'Spannung',value:'12 V'}]},'1'),/bezeichnung und wert/);
 assert.throws(()=>technicalData({technische_daten:[{bezeichnung:'Spannung',wert:'12 V',einheit:'V'}]},'1'),/bezeichnung und wert/);
 assert.throws(()=>technicalData({technische_daten:[{bezeichnung:'',wert:'12 V'}]},'1'),/Leere/);
 assert.throws(()=>technicalData({technische_daten:[{bezeichnung:'<b>Spannung</b>',wert:'12 V'}]},'1'),/Klartext/);
 assert.throws(()=>technicalData({technische_daten:[expected[0],{bezeichnung:'Leistung',wert:0.6}]},'85027'),/Text sein/);
});

test('Confirmed B-Serie ab prices on bootstrailer.html',()=>{
 const html=read('bootstrailer.html');
 const block=html.match(/const modelData=\{[\s\S]*?\n    \};/);
 assert.ok(block,'modelData fehlt in produkte.html');
 const expected={
  'B 350':'1.375',
  'B 500':'1.575',
  'B 750':'1.995',
  'B 900':'3.190',
  'B 1100':'3.390',
  'B 1300':'3.590',
  'B 1500':'3.850',
  'B 1800':'3.995',
  'B 2000':'4.655',
  'B 2500':'5.110',
  'B 2700':'5.310',
  'B 3000':'5.855',
  'B 3500':'6.555'
 };
 for(const [name,price] of Object.entries(expected)) {
  const row=block[0].match(new RegExp("\\{name:'"+name+"',price:'([^']+)'"));
  assert.ok(row,name+' fehlt in modelData');
  assert.equal(row[1],price,name+' ab-Preis');
 }
 assert.match(block[0],/\{name:'B 500',price:'1\.575'[\s\S]*?variants:\[\['4,50 m','450 kg · 1\.575 €'\],\['5,00 m','445 kg · 1\.650 €'\]\]\}/,'B 500 Laengenvarianten');
 assert.match(block[0],/\{name:'B 2700',price:'5\.310',[\s\S]*?variants:\[\['6,60 m','2\.150 kg · 5\.310 €'\]\],surcharge:209\}/,'B 2700 Preis und Länge');
 assert.doesNotMatch(block[0],/5\.150|5\.295|5\.450/);
});

test('Every product page links to the official EU legal-guarantee notice',()=>{
 for(const p of all) {
  const html=read(`artikel/${p.sku}.html`);
  assert.match(html,/class="detail-guarantee"[^>]+openGuaranteeNotice/);
  assert.match(html,/src="\/assets\/legal\/eu-gewaehrleistung-de\.svg"/);
  assert.match(html,/https:\/\/europa\.eu\/youreurope\/citizens\/consumers\/shopping\/guarantees\/index_de\.htm/);
  assert.match(html,/dialog\.showModal\(\)/);
 }
});
test('Confirmed product prices and SKU stay synchronized in every marked price table',()=>{
 const expected={50214:['63,03','75,00'],50215:['155,46','185,00'],50241:['144,54','172,00']};
 let count=0;
 for(const file of priceTableFiles) for(const row of read(file).matchAll(/<tr data-catalog-sku="(\d+)"><td class="pl-art">([^<]+)<\/td><td>[\s\S]*?<\/td><td class="pl-r pl-netto">([^ ]+) &euro;<\/td><td class="pl-r pl-brutto">([^ ]+) &euro;<\/td><\/tr>/g)) {
  const [,sourceSku,visibleSku,net,gross]=row;
  assert.equal(visibleSku,sourceSku,`${file}: sichtbare Artikelnummer`);
  assert.deepEqual([net,gross],expected[sourceSku],`${file}: Preis ${sourceSku}`);
  count++;
 }
 assert.equal(count,3);
 assert.match(read('bootstrailer.html'),/data-catalog-sku="50241"><td class="pl-art">50241<\/td><td>Reserverad 185 R-14C/);
});
test('Price-table synchronization repairs stale marked values and is idempotent',()=>{
 const root=fs.mkdtempSync(path.join(ROOT,'.price-table-test-'));
 try {
  for(const file of priceTableFiles) fs.copyFileSync(path.join(ROOT,file),path.join(root,file));
  const target=path.join(root,'bootstrailer.html');
  fs.writeFileSync(target,fs.readFileSync(target,'utf8').replace('data-catalog-sku="50214"><td class="pl-art">50214</td>','data-catalog-sku="50214"><td class="pl-art">99999</td>').replace('63,03 &euro;</td><td class="pl-r pl-brutto">75,00','1,00 &euro;</td><td class="pl-r pl-brutto">2,00'));
  const first=syncProductPriceTables(root,all);
  assert.ok(first.changed.includes('bootstrailer.html'));
  assert.match(fs.readFileSync(target,'utf8'),/data-catalog-sku="50214"><td class="pl-art">50214<\/td><td>[\s\S]*?63,03 &euro;<\/td><td class="pl-r pl-brutto">75,00 &euro;/);
  assert.deepEqual(syncProductPriceTables(root,all).changed,[]);
 } finally {
  if(path.dirname(root)!==ROOT||!path.basename(root).startsWith('.price-table-test-')) throw Error('Unsafe cleanup path');
  fs.rmSync(root,{recursive:true,force:true});
 }
});
test('Generator idempotence, price update, lastmod and fail-closed invalid/removed articles',()=>{
  const root=fs.mkdtempSync(path.join(ROOT,'.product-test-'));
  try {
    fs.mkdirSync(path.join(root,'scripts/templates'),{recursive:true});
    fs.mkdirSync(path.join(root,'artikel'),{recursive:true});
    fs.mkdirSync(path.join(root,'assets/produkte'),{recursive:true});
    fs.mkdirSync(path.join(root,'content/produkte'),{recursive:true});
    for(const f of ['shop.html','sitemap.xml',productDataFile,inquiryDataFile,'scripts/templates/product-page.tpl','artikel/50238.html','artikel/u-buegel-m10.html','artikel/u-buegel-m12.html',...Object.values(categories).map(x=>x[0]),...categoryHubs,...JSON.parse(read(inquiryDataFile)).map(p=>`artikel/${p.code}.html`),...all.map(filename)]) fs.copyFileSync(path.join(ROOT,f),path.join(root,f));
    for(const f of fs.readdirSync(path.join(ROOT,'assets/produkte')).filter(x=>/^produkt-\d+\.(?:jpg|jpeg|png|webp)$/i.test(x))) fs.copyFileSync(path.join(ROOT,'assets/produkte',f),path.join(root,'assets/produkte',f));
    for(const f of ['achse-ungebremst.jpg','achse-gebremst.jpg']) fs.copyFileSync(path.join(ROOT,'assets/produkte',f),path.join(root,'assets/produkte',f));
    assert.deepEqual(generateProducts(root).changed,[]);
    assert.equal(fs.readFileSync(path.join(root,'artikel/50238.html'),'utf8'),fs.readFileSync(path.join(ROOT,'artikel/50238.html'),'utf8'));
    const file=path.join(root,productDataFile), p=all[0], source=JSON.parse(fs.readFileSync(file,'utf8'));
    source.find(x=>String(x.id)===p.id).price='299.00'; fs.writeFileSync(file,JSON.stringify(source,null,2)+'\n');
    const result=generateProducts(root); assert.ok(result.changed.includes(filename(p)));
    assert.ok(result.changed.includes('shop.html'));
    assert.equal(schema(fs.readFileSync(path.join(root,filename(p)),'utf8'))['@graph'][0].offers.price,'299.00');
    assert.ok(fs.readFileSync(path.join(root,'shop.html'),'utf8').includes('value="299.00">299,00 €'));
    const xml=generate(root,{modifiedFiles:new Set(result.changed),modifiedDate:'2026-08-31'});
    assert.ok(xml.includes(`<loc>${BASE}/${filename(p)}</loc>\n    <lastmod>2026-08-31</lastmod>`));
    assert.deepEqual(generateProducts(root).changed,[]);
    source.find(x=>String(x.id)===p.id).price='1'; fs.writeFileSync(file,JSON.stringify(source,null,2)+'\n');
    assert.throws(()=>generateProducts(root),/ungültiger Preis/);
    source.splice(source.findIndex(x=>String(x.id)===p.id),1); fs.writeFileSync(file,JSON.stringify(source,null,2)+'\n');
    assert.throws(()=>generateProducts(root),/Alte URLs zuerst/);
  } finally {
  if(path.dirname(root)!==ROOT||!path.basename(root).startsWith('.product-test-')) throw Error('Unsafe cleanup path');
  fs.rmSync(root,{recursive:true,force:true});
 }
});
test('Central product data is complete and renders the public shop catalog',()=>{
 const source=JSON.parse(read(productDataFile)), shop=read('shop.html');
 assert.equal(source.length,55); assert.equal(all.length,source.length);
 assert.equal((shop.match(/<article class="product-card"/g)||[]).length,source.length);
 for(const p of all) {
  const record=source.find(x=>String(x.id)===p.id);
  assert.ok(record); assert.equal(record.sku,p.sku); assert.equal(record.price,p.price);
  assert.ok(shop.includes(`data-id="${p.id}" data-artnr="${p.sku}" data-cat="${p.category}"`));
 }
 assert.match(read('scripts/generate-product-pages.mjs'),/content\/produkte\/produkte\.json is the ONLY source/);
});
test('Workflow watches product data, builds/tests, commits managed pages, then explicitly requests Pages build',()=>{
 const w=read('.github/workflows/sitemap.yml');
 for(const s of ['content/produkte/**','content/modelle/**','pages: write','node scripts/build-site.mjs','scripts/test-products.mjs','scripts/test-models.mjs','artikel/','bootsanhaenger-b*.html','produkte.html motorbootanhaenger.html segelbootanhaenger.html','gh api --method POST','/pages/builds','merchant-feed.xml','merchant-local-inventory.xml']) assert.ok(w.includes(s),s);
 assert.equal((w.match(/node --test scripts\/test-seo\.mjs scripts\/test-products\.mjs scripts\/test-models\.mjs/g)||[]).length,2,'PR- und main-Job testen die Modellseiten');
 assert.doesNotMatch(w,/git push --force/);
});

test('Nested article sitemap preserves path separators and excludes non-public directories',()=>{
 assert.equal(urlForFile('artikel/50241.html'),BASE+'/artikel/50241.html');
 assert.ok(render(['artikel/test & foto.html']).includes('/artikel/test%20%26%20foto.html'));
 const root=fs.mkdtempSync(path.join(ROOT,'.product-test-'));
 try {
  const doc='<html><head><title>Test</title></head><body></body></html>';
  for(const f of ['index.html','artikel/50241.html','artikel/404.html','artikel/google123.html','scripts/template.html','docs/private.html','backup/old.html']) {
   fs.mkdirSync(path.dirname(path.join(root,f)),{recursive:true}); fs.writeFileSync(path.join(root,f),doc);
  }
  fs.writeFileSync(path.join(root,'artikel/hidden.html'),doc.replace('</head>','<meta name="robots" content="noindex"></head>'));
  assert.deepEqual(pages(root),['artikel/50241.html','index.html']);
 } finally {
  if(path.dirname(root)!==ROOT||!path.basename(root).startsWith('.product-test-')) throw Error('Unsafe cleanup path');
  fs.rmSync(root,{recursive:true,force:true});
 }
});

test('Nested pages use root-anchored internal navigation, CSS, scripts and images',()=>{
 for(const p of all) for(const [,attr,url] of read(filename(p)).matchAll(/\b(href|src)="([^"]+)"/g)) {
  assert.ok(/^(\/|#|https?:|tel:|mailto:)/.test(url),`${filename(p)} ${attr}=${url}`);
 }
 const w=read('.github/workflows/sitemap.yml');
 const pr=w.match(/  check-pr:[\s\S]*?(?=  sitemap:)/)[0];
 assert.match(pr,/github.event_name == 'pull_request'/);
 assert.doesNotMatch(pr,/git push|git commit|gh api --method POST|ref: main/);
});

// Die Artikelseite nennt Versandkosten und meldet sie im Offer-Schema. Der Warenkorb
// in shop.html bleibt die massgebliche Berechnung. Dieser Test fuehrt die echte
// calcVersand-Funktion aus shop.html aus und vergleicht sie fuer jeden Artikel mit
// unitShippingEuro, damit Anzeige und Berechnung nicht auseinanderlaufen.
test('Shipping shown on article pages matches the cart calculation for one unit',()=>{
 const shop=read('shop.html');
 const src=shop.match(/function calcVersand\(cartItems\) \{[\s\S]*?return versand;[\s\S]*?\}/);
 assert.ok(src,'calcVersand nicht in shop.html gefunden - Versandlogik umbenannt oder entfernt?');
 const calcVersand=vm.runInNewContext('('+src[0]+')');
 for(const p of all) {
  const cart=[{cat:p.category,qty:1,name:p.name,artnr:Number(p.sku)}];
  assert.equal(unitShippingEuro(p),calcVersand(cart),`Versandkosten weichen ab bei Art. ${p.sku} (${p.category})`);
  const page=read(filename(p));
  const expected=unitShippingEuro(p).toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
  assert.ok(page.includes(`zzgl. ${expected} Versand`),`Sichtbarer Versandhinweis fehlt oder weicht ab bei Art. ${p.sku}`);
  const offer=schema(page)['@graph'][0].offers;
  assert.equal(offer.shippingDetails.shippingRate.value,unitShippingEuro(p).toFixed(2));
  assert.equal(offer.shippingDetails.shippingRate.currency,'EUR');
  assert.equal(offer.shippingDetails.deliveryTime.handlingTime.minValue,1);
  assert.equal(offer.shippingDetails.deliveryTime.handlingTime.maxValue,2);
  assert.equal(offer.shippingDetails.deliveryTime.transitTime.minValue,1);
  assert.equal(offer.shippingDetails.deliveryTime.transitTime.maxValue,3);
  assert.equal(offer.shippingDetails.deliveryTime.handlingTime.unitCode,'DAY');
  assert.equal(offer.shippingDetails.deliveryTime.transitTime.unitCode,'DAY');
  const rp=offer.hasMerchantReturnPolicy;
  assert.equal(rp.merchantReturnDays,14);
  assert.equal(rp.applicableCountry,'DE');
  assert.equal(rp.returnPolicyCountry,'DE');
  assert.equal(rp.returnPolicyCategory,'https://schema.org/MerchantReturnFiniteReturnWindow');
  assert.equal(rp.returnMethod,'https://schema.org/ReturnByMail');
  assert.equal(rp.returnFees,'https://schema.org/ReturnFeesCustomerResponsibility');
  assert.equal(rp.merchantReturnLink,BASE+'/widerruf.html');
  const product=schema(page)['@graph'][0];
  assert.deepEqual(product.brand,{ '@type':'Brand', name:'HEKU' });
  assert.equal(product.gtin,undefined);
  assert.equal(product.mpn,p.sku);
  assert.equal(offer.gtin,undefined);
  assert.equal(offer.mpn,undefined);
 }
});
test('Art. 50261 shipping increases by 7 EUR for every started group of 10',()=>{
  const shop=read('shop.html');
  const src=shop.match(/function calcVersand\(cartItems\) \{[\s\S]*?return versand;[\s\S]*?\}/);
  assert.ok(src,'calcVersand nicht in shop.html gefunden');
  const calcVersand=vm.runInNewContext('('+src[0]+')');
  for(const [qty,expected] of [[1,7],[10,7],[11,14],[20,14],[21,21],[30,21]]) {
    assert.equal(calcVersand([{cat:'rollen',qty,name:'Kielrolle Ø 60×100',artnr:50261}]),expected,`${qty} Stück`);
  }
});

// Die Rueckgaberichtlinie gilt fuer den Shop site-weit ueber den Organization-Knoten.
// Sie muss zur Widerrufsbelehrung passen: 14 Tage, Deutschland, Kunde traegt Ruecksendung.
test('Site-wide return policy on Organization matches the Widerrufsbelehrung',()=>{
 const home=read('index.html');
 const blocks=[...home.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
 const org=blocks.find(b=>b['@type']==='Organization');
 assert.ok(org,'Organization-Knoten fehlt auf der Startseite');
 const rp=org.hasMerchantReturnPolicy;
 assert.ok(rp,'hasMerchantReturnPolicy fehlt am Organization-Knoten');
 assert.equal(rp.merchantReturnDays,14);
 assert.equal(rp.applicableCountry,'DE');
 assert.equal(rp.returnPolicyCategory,'https://schema.org/MerchantReturnFiniteReturnWindow');
 assert.equal(rp.merchantReturnLink,BASE+'/widerruf.html');
 assert.match(read('widerruf.html'),/vierzehn Tagen/);
});

// Jede oeffentliche Seite braucht Canonical, Description und Viewport.
test('Every indexable page has canonical, description and viewport',()=>{
 const skip=new Set(['404.html','heku-conversion-block.html','danke.html']);
 const files=fs.readdirSync(ROOT).filter(f=>f.endsWith('.html')&&!skip.has(f)&&!/^google[0-9a-f]+\.html$/.test(f));
 for(const f of files) {
  const s=read(f);
  assert.match(s,/<link[^>]+rel="canonical"/,`canonical fehlt in ${f}`);
  assert.match(s,/<meta[^>]+name="description"/,`description fehlt in ${f}`);
  assert.match(s,/name="viewport"/,`viewport fehlt in ${f}`);
 }
 assert.match(read('404.html'),/name="viewport"/,'404.html braucht ebenfalls ein Viewport-Meta');
});

test('Every article Product names brand HEKU, uses the article number as MPN and has no GTIN',()=>{
 for(const p of all) {
  const product=schema(read(filename(p)))['@graph'][0];
  assert.deepEqual(product.brand,{ '@type':'Brand', name:p.brand });
  assert.equal(product.mpn,p.sku);
  assert.equal(product.gtin,undefined);
  assert.equal(product.offers.gtin,undefined);
  assert.equal(product.offers.mpn,undefined);
  assert.equal(product.offers.availability,'https://schema.org/InStock');
 }
});
test('Merchant feed shipping matches calcVersand and trailers are pickup only',()=>{
 const xml=read('merchant-feed.xml');
 const trailers=models().filter(m=>m.preisAb!==null);
 assert.match(xml,/xmlns:g="http:\/\/base\.google\.com\/ns\/1\.0"/);
 assert.match(xml,/<rss version="2.0"/);
 const ids=[...xml.matchAll(/<g:id>([^<]+)<\/g:id>/g)].map(m=>m[1]);
 const items=[...xml.matchAll(/<item>[\s\S]*?<\/item>/g)].map(m=>m[0]);
 const itemById=id=>items.find(block=>block.includes(`<g:id>${id}</g:id>`));
 const boltCfg=JSON.parse(read('content/produkte/u-buegel-merchant.json'));
 const boltIds=boltCfg.ready?Array.from({length:10},(_,i)=>'UB-'+(20001+i)):[];
 assert.deepEqual(ids, [...all.map(p=>p.sku), ...trailers.map(m=>m.name.replace(/\s+/g,'')), ...boltIds]);
 assert.equal(ids.length,68+boltIds.length);
 assert.doesNotMatch(xml,/<g:gtin>|<g:sale_price>/);
 assert.equal((xml.match(/<g:mpn>[^<]+<\/g:mpn>/g)||[]).length,68);
 assert.equal((xml.match(/<g:identifier_exists>no<\/g:identifier_exists>/g)||[]).length,68+(boltCfg.noManufacturerIdentifiers?boltIds.length:0));
 assert.doesNotMatch(xml,/motorbootanhaenger\.html|segelbootanhaenger\.html|jollenanhaenger\.html|ruderbootanhaenger\.html|index\.html/);
 const shop=read('shop.html');
 const src=shop.match(/function calcVersand\(cartItems\) \{[\s\S]*?return versand;[\s\S]*?\}/);
 assert.ok(src,'calcVersand nicht in shop.html gefunden');
 const calcVersand=vm.runInNewContext('('+src[0]+')');
 const ships=new Set();
 for(const p of all) {
  const item=itemById(p.sku);
  assert.ok(item, p.sku);
  const expectedShip=calcVersand([{cat:p.category,qty:1,name:p.name,artnr:Number(p.sku)}]);
  assert.match(item, new RegExp(`<g:price>${p.price} EUR</g:price>`));
  assert.match(item, new RegExp(`<g:shipping>[\\s\\S]*<g:country>DE</g:country>[\\s\\S]*<g:price>${expectedShip.toFixed(2)} EUR</g:price>`));
  assert.equal(unitShippingEuro(p), expectedShip);
  ships.add(expectedShip);
  assert.match(item, /<g:availability>in_stock<\/g:availability>/);
  assert.equal((item.match(/<g:shipping_label>/g)||[]).length, 1, p.sku);
  assert.match(item, new RegExp(`<g:shipping_label>${PARCEL_LABEL}</g:shipping_label>`));
  assert.doesNotMatch(item, new RegExp(`<g:shipping_label>${PICKUP_LABEL}</g:shipping_label>`));
  assert.match(item, new RegExp(`<g:brand>${p.brand}</g:brand>`));
  assert.match(item, new RegExp(`<g:mpn>${p.sku}</g:mpn>`));
  assert.match(item, /<g:identifier_exists>no<\/g:identifier_exists>/);
  assert.doesNotMatch(item, /<g:gtin>/);
  assert.match(item, /<g:condition>new<\/g:condition>/);
  assert.match(item, new RegExp(`<g:link>${BASE}/artikel/${p.sku}\\.html</g:link>`));
  assert.match(item, new RegExp(`<g:image_link>${BASE}/`));
  const image=item.match(/<g:image_link>([^<]+)<\/g:image_link>/)[1];
  assert.ok(fs.existsSync(path.join(ROOT, image.slice((BASE+'/').length))), image);
  const page=read(filename(p));
  if(!page.includes('noindex') && page.includes('"@type":"Product"')) assert.match(xml, new RegExp(`<g:id>${p.sku}</g:id>`));
 }
 assert.ok(ships.size>1,'Versand ist nicht ein Pauschalpreis');
 assert.ok([...ships].every(v=>v>=7&&v<=40));
 const ready=committedAvailabilityStarts();
 for(const m of trailers) {
  const id=m.name.replace(/\s+/g,'');
  const item=itemById(id);
  assert.ok(item, m.name);
  assert.match(item, new RegExp(`<g:price>${m.preisAb} EUR</g:price>`));
  assert.match(item, new RegExp(`<g:link>${BASE}/${m.slug}</g:link>`));
  assert.match(item, /<g:availability>preorder<\/g:availability>/);
  assert.match(item, new RegExp(`<g:availability_date>${ready.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}</g:availability_date>`));
  assert.match(item, /<g:brand>HEKU<\/g:brand>/);
  assert.match(item, new RegExp(`<g:mpn>${m.name}</g:mpn>`));
  assert.match(item, /<g:identifier_exists>no<\/g:identifier_exists>/);
  assert.equal((item.match(/<g:shipping_label>/g)||[]).length, 1, id);
  assert.match(item, new RegExp(`<g:shipping_label>${PICKUP_LABEL}</g:shipping_label>`));
  assert.doesNotMatch(item, new RegExp(`<g:shipping_label>${PARCEL_LABEL}</g:shipping_label>`));
  assert.match(item, /<g:pickup_sla>multi-week<\/g:pickup_sla>/);
  assert.doesNotMatch(item, /<g:shipping>|<g:gtin>/);
  const image=item.match(/<g:image_link>([^<]+)<\/g:image_link>/)[1];
  assert.equal(image, `${BASE}/${m.bilder[0].src}`);
  assert.ok(fs.existsSync(path.join(ROOT, m.bilder[0].src)), image);
 }
 for(const file of fs.readdirSync(path.join(ROOT,'artikel')).filter(f=>f.endsWith('.html'))) {
  const page=read('artikel/'+file);
  if(page.includes('noindex') || !page.includes('"@type":"Product"')) continue;
  if(schema(page)["@type"]==="ProductGroup"){for(const v of schema(page).hasVariant)assert.ok(xml.includes("<g:id>"+v.sku+"</g:id>"));continue;}
  assert.match(xml, new RegExp(`<g:id>${file.replace(/\.html$/,'')}</g:id>`), file);
 }
 const labels=[...xml.matchAll(/<g:shipping_label>([^<]+)<\/g:shipping_label>/g)].map(m=>m[1]);
 assert.equal(labels.length, items.length);
 for(const item of items) assert.equal((item.match(/<g:shipping_label>/g)||[]).length, 1);
 assert.equal(labels.filter(l=>l===PICKUP_LABEL).length, 13);
 assert.equal(labels.filter(l=>l===PARCEL_LABEL).length, items.length-13);
 assert.ok(labels.every(l=>l===PICKUP_LABEL||l===PARCEL_LABEL));
 for(const id of boltIds) {
  const item=itemById(id);
  assert.ok(item, id);
  assert.equal((item.match(/<g:shipping_label>/g)||[]).length, 1, id);
  assert.match(item, new RegExp(`<g:shipping_label>${PARCEL_LABEL}</g:shipping_label>`));
 }
 assert.doesNotMatch(read('sitemap.xml'), /merchant-feed/);
 const robots=read('robots.txt');
 assert.equal((robots.match(/^Sitemap:/gm)||[]).length,1);
 assert.match(robots, /Sitemap: https:\/\/heku-fahrzeugbau\.de\/sitemap\.xml/);
 assert.doesNotMatch(robots, /merchant-feed/);
 assert.match(read('scripts/build-site.mjs'), /generateFeed/);
 assert.deepEqual(generateFeed().changed, []);
});
test('Local inventory feed lists the 13 trailers for store pickup without prices',()=>{
 const xml=read('merchant-feed.xml');
 const local=read(LOCAL_INVENTORY_FILE);
 const trailers=models().filter(m=>m.preisAb!==null);
 const trailerIds=trailers.map(m=>m.name.replace(/\s+/g,''));
 const mainIds=[...xml.matchAll(/<g:id>([^<]+)<\/g:id>/g)].map(m=>m[1]);
 const items=[...local.matchAll(/<item>[\s\S]*?<\/item>/g)].map(m=>m[0]);
 const ids=[...local.matchAll(/<g:id>([^<]+)<\/g:id>/g)].map(m=>m[1]);
 assert.equal(STORE_CODE, 'HEKU-BI');
 assert.match(read('scripts/generate-merchant-feed.mjs'), /export const STORE_CODE = 'HEKU-BI'/);
 assert.equal((read('scripts/generate-merchant-feed.mjs').match(/export const STORE_CODE/g)||[]).length, 1);
 assert.match(local, /xmlns:g="http:\/\/base\.google\.com\/ns\/1\.0"/);
 assert.match(local, /<rss version="2.0"/);
 assert.equal(trailerIds.length, 13);
 assert.deepEqual(ids, trailerIds);
 assert.equal(items.length, 13);
 assert.equal(new Set(ids).size, 13);
 for(const id of ids) assert.ok(mainIds.includes(id), id);
 for(const item of items) {
  assert.match(item, /<g:id>[^<]+<\/g:id>/);
  assert.match(item, new RegExp(`<g:store_code>${STORE_CODE}</g:store_code>`));
  assert.match(item, /<g:availability>in_stock<\/g:availability>/);
  assert.match(item, /<g:pickup_method>reserve<\/g:pickup_method>/);
  assert.match(item, /<g:pickup_sla>multi_week<\/g:pickup_sla>/);
  assert.doesNotMatch(item, /<g:price>|<price>/);
  assert.doesNotMatch(item, /<g:price>0(?:\.0+)?(?:\s*EUR)?<\/g:price>/);
 }
 assert.doesNotMatch(local, /<g:price>|<price>/);
 assert.doesNotMatch(read('sitemap.xml'), /merchant-local-inventory/);
 assert.doesNotMatch(read('robots.txt'), /merchant-local-inventory/);
 const htmlFiles=[];
 for(const dir of ['', 'artikel']) {
  const folder=path.join(ROOT, dir);
  for(const name of fs.readdirSync(folder)) if(name.endsWith('.html')) htmlFiles.push(dir?dir+'/'+name:name);
 }
 for(const file of htmlFiles) assert.doesNotMatch(read(file), /merchant-local-inventory/, file);
 assert.match(read('scripts/build-site.mjs'), /generateFeed/);
 assert.match(read('.github/workflows/sitemap.yml'), /merchant-local-inventory\.xml/);
 assert.match(read('.github/workflows/availability-starts.yml'), /merchant-local-inventory\.xml/);
 assert.equal(LOCAL_INVENTORY_FILE, 'merchant-local-inventory.xml');
});
test('Every accessory Product JSON-LD has a non-empty description',()=>{
 for(const p of all) {
  const product=schema(read(filename(p)))['@graph'][0];
  assert.equal(product['@type'],'Product',p.sku);
  assert.equal(typeof product.description,'string',p.sku);
  assert.ok(product.description.trim(),p.sku);
  assert.equal(product.description,p.desc,p.sku);
  assert.doesNotMatch(product.description,/PRÜFEN|patentiert/i,p.sku);
 }
 const articleFiles=fs.readdirSync(path.join(ROOT,'artikel')).filter(f=>f.endsWith('.html'));
 for(const file of articleFiles) {
  const page=read('artikel/'+file);
  if(page.includes('noindex')||!page.includes('"@type":"Product"')) continue;
  if(schema(page)['@type']==='ProductGroup'){for(const v of schema(page).hasVariant)assert.ok(v.description.trim());continue;}
  const product=schema(page)['@graph'][0];
  assert.equal(product['@type'],'Product',file);
  assert.equal(typeof product.description,'string',file);
  assert.ok(product.description.trim(),file);
  assert.doesNotMatch(product.description,/PRÜFEN|patentiert/i,file);
 }
});
