import {boltFamilies} from './ubolt-families.mjs';
// content/produkte/produkte.json is the ONLY source of public product data.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createHash } from 'node:crypto';
import { ROOT, BASE } from './generate-sitemap.mjs';
import { applyToHtml as applyBetriebsferienHtml, excluded as betriebsferienAusnahmen } from './betriebsferien.mjs';

export const categories = {
  winden: ['windenstaende-winden.html', 'Windenstände & Winden'],
  stuetzraeder: ['stuetzraeder-bootsanhaenger.html', 'Stützräder'],
  rollen: ['kielrollen-stuetzrollen.html', 'Kiel- & Stützrollen'],
  auflagen: ['auflagen-polsterkissen.html', 'Auflagen & Kissen'],
  raeder: ['raeder-reifen-bootsanhaenger.html', 'Räder & Reifen'],
  beleuchtung: ['beleuchtung-bootsanhaenger.html', 'Beleuchtung'],
  sonstiges: ['weiteres-bootsanhaenger-zubehoer.html', 'Weiteres Zubehör']
};
// Verified HEKU-logo placeholder, not a product photograph. A replacement photo
// gets a different hash automatically, including when its filename stays the same.
// Seiten, die auf alle Kategorieseiten verlinken. Ohne sie erreicht Google die
// Kategorie- und Artikelseiten nur ueber shop.html.
export const categoryHubs = ['ratgeber-bootsanhaenger.html', 'bootstrailer.html', 'ersatzteile-bootsanhaenger.html'];
export const placeholderHash = '0264856e2beb5e286d719e2520c0897f8a607620f1ee8873a24d1242999ddde8';
export const productDataFile = 'content/produkte/produkte.json';
export const inquiryDataFile = 'content/produkte/anfrageprodukte.json';
export const filename = p => `artikel/${p.sku}.html`;
// Bewusst stillgelegte Artikel-URL: noindex, sofortiger Meta-Refresh und derselbe
// location.replace wie bei produkte/index.html. Solche Dateien bleiben liegen;
// der Generator löscht sie nicht und überschreibt sie nicht.
export function isRetiredArticleRedirect(html) {
  let noindex = false, target = '';
  for (const tag of html.matchAll(/<meta\b[^>]*>/gi)) {
    const t = tag[0];
    if (/\bname\s*=\s*["']robots["']/i.test(t) && /\bcontent\s*=\s*["'][^"']*\bnoindex\b/i.test(t)) noindex = true;
    const refresh = t.match(/\bhttp-equiv\s*=\s*["']refresh["'][^>]*\bcontent\s*=\s*["']([^"']*)["']/i)
      || t.match(/\bcontent\s*=\s*["']([^"']*)["'][^>]*\bhttp-equiv\s*=\s*["']refresh["']/i);
    const url = refresh && /^0;\s*url=(\/[^"'\s]+)$/i.exec(refresh[1]);
    if (url) target = url[1];
  }
  return Boolean(noindex && target && html.includes(`location.replace("${target}")`));
}
export const escapeHTML = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
export function plain(s) {
  if (/<[^>]+>/.test(s)) throw new Error('Produkttext muss Klartext sein, kein HTML.');
  return s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (_,e) => {
    if(e[0]==='#') return String.fromCodePoint(e[1].toLowerCase()==='x'?parseInt(e.slice(2),16):Number(e.slice(1)));
    return {amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '}[e.toLowerCase()];
  }).trim();
}
// Optionale technische_daten je Artikel: Liste aus {bezeichnung, wert}.
// Fehlende oder leere Liste: kein Abschnitt und kein additionalProperty.
export function technicalData(record, sku) {
  if(!record || record.technische_daten==null) return [];
  const rows=record.technische_daten;
  if(!Array.isArray(rows)) throw new Error('technische_daten muss eine Liste sein: '+sku);
  return rows.map((row,index)=>{
    const where=`${sku}, Eintrag ${index+1}`;
    if(!row||typeof row!=='object'||Array.isArray(row)) throw new Error('Ungültiger Eintrag in technische_daten: '+where);
    const keys=Object.keys(row);
    if(keys.length!==2||!keys.includes('bezeichnung')||!keys.includes('wert')) throw new Error('technische_daten-Eintrag braucht genau bezeichnung und wert: '+where);
    if(typeof row.bezeichnung!=='string'||typeof row.wert!=='string') throw new Error('Bezeichnung und Wert müssen Text sein: '+where);
    const bezeichnung=plain(row.bezeichnung), wert=plain(row.wert);
    if(!bezeichnung||!wert) throw new Error('Leere Bezeichnung oder leerer Wert: '+where);
    return {bezeichnung,wert};
  });
}
export function catalog(root=ROOT) {
  const source=path.join(root,productDataFile);
  let records;
  try { records=JSON.parse(fs.readFileSync(source,'utf8')); }
  catch(error) { throw new Error(`Produktdaten konnten nicht gelesen werden (${productDataFile}): ${error.message}`); }
  if(!Array.isArray(records)||!records.length) throw new Error('Produktdaten müssen eine nicht-leere Liste sein.');
  const seen=new Set(), ids=new Set();
  return records.map((record,index)=>{
    if(!record||typeof record!=='object'||Array.isArray(record)) throw new Error(`Ungültiger Produktdatensatz an Position ${index+1}.`);
    const id=String(record.id??''), sku=String(record.sku??''), category=String(record.category??'');
    if(!/^\d+$/.test(sku)||!/^\d+$/.test(id)||!categories[category]||seen.has(sku)||ids.has(id)) throw new Error('Ungültige/doppelte Artikelnummer, ID oder Kategorie: '+sku);
    seen.add(sku); ids.add(id);
    if(typeof record.name!=='string'||typeof record.description!=='string'||typeof record.price!=='string'||typeof record.image!=='string') throw new Error('Produktfelder haben einen ungültigen Datentyp: '+sku);
    const name=plain(record.name??''), desc=plain(record.description??''), price=String(record.price??''), src=String(record.image??'');
    if(!name||!/^\d+\.\d{2}$/.test(price)||Number(price)<=0) throw new Error('Fehlender Name oder ungültiger Preis: '+sku);
    if(!desc) throw new Error('Beschreibung fehlt: '+sku);
    if(/PRÜFEN|patentiert/i.test(desc)) throw new Error('Beschreibung enthält unzulässige Wörter: '+sku);
    const priceText=Number(price).toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
    if(!new RegExp(`^assets/produkte/produkt-${id}\\.(jpg|jpeg|png|webp)$`,'i').test(src)||!fs.existsSync(path.join(root,src))) throw new Error('Ungültiges/fehlendes Artikelbild: '+sku);
    const hash=createHash('sha256').update(fs.readFileSync(path.join(root,src))).digest('hex');
    const specs=technicalData(record,sku);
        let brand='HEKU';
    if(Object.prototype.hasOwnProperty.call(record,'brand')||Object.prototype.hasOwnProperty.call(record,'hersteller')) {
      const named=record.brand??record.hersteller;
      if(typeof named!=='string') throw new Error('Marke muss Text sein: '+sku);
      brand=plain(named);
      if(!brand) throw new Error('Leere Marke: '+sku);
    }
    let imageAlt=null;
    if(Object.prototype.hasOwnProperty.call(record,'imageAlt')) {
      if(typeof record.imageAlt!=='string') throw new Error('imageAlt muss Text sein: '+sku);
      imageAlt=plain(record.imageAlt);
      if(!imageAlt) throw new Error('Leerer imageAlt: '+sku);
    }
    return {id,sku,category,name,desc,price,priceText,imagePath:src,image:hash===placeholderHash?null:src,specs,brand,imageAlt};
  });
}
export function inquiryCatalog(root=ROOT) {
  const source=path.join(root,inquiryDataFile);
  let records;
  try { records=JSON.parse(fs.readFileSync(source,'utf8')); }
  catch(error) { throw new Error(`Anfrageprodukte konnten nicht gelesen werden (${inquiryDataFile}): ${error.message}`); }
  if(!Array.isArray(records)||!records.length) throw new Error('Anfrageprodukte müssen eine nicht-leere Liste sein.');
  const ids=new Set(), codes=new Set(), models=new Set();
  return records.map((record,index)=>{
    if(!record||typeof record!=='object'||Array.isArray(record)) throw new Error(`Ungültiges Anfrageprodukt an Position ${index+1}.`);
    const id=String(record.id??''), code=String(record.code??''), model=plain(String(record.model??''));
    if(!/^\d+$/.test(id)||!/^achse-b\d+$/.test(code)||!/^B \d+$/.test(model)||ids.has(id)||codes.has(code)||models.has(model)) throw new Error('Ungültige/doppelte ID, Code oder Modell beim Anfrageprodukt: '+code);
    if(typeof record.name!=='string'||typeof record.description!=='string'||typeof record.braked!=='boolean') throw new Error('Anfrageproduktfelder haben einen ungültigen Datentyp: '+code);
    const name=plain(record.name), desc=plain(record.description);
    if(!name||!desc) throw new Error('Name oder Beschreibung fehlt beim Anfrageprodukt: '+code);
    if(record.braked!==!['B 350','B 500','B 750'].includes(model)) throw new Error('Bremsstatus passt nicht zum HEKU-Modell: '+model);
    const brakeText='inklusive Edelstahl Bremsseil';
    if(record.braked!==desc.includes(brakeText)) throw new Error('Hinweis zum Edelstahl Bremsseil ist falsch: '+model);
    ids.add(id); codes.add(code); models.add(model);
    // Dummy-Bilder: ungebremste Achse (B 350 bis B 750) und gebremste Achse mit Bremstrommeln (übrige Modelle).
    const imagePath=record.braked?'assets/produkte/achse-gebremst.jpg':'assets/produkte/achse-ungebremst.jpg';
    const imageAlt=(record.braked?'Gebremste Achse mit Bremstrommeln für HEKU Bootsanhänger ':'Ungebremste Achse für HEKU Bootsanhänger ')+model+', Beispielbild';
    const shared=record.daten_wie ? records.find(other=>other.code===record.daten_wie) : record;
    if(!shared || (record.daten_wie && (shared.daten_wie || !shared.technische_daten || record.technische_daten || shared.braked!==record.braked))) throw new Error('Ungueltige gemeinsame Achsdaten: '+code);
    return {id,code,model,braked:record.braked,name,desc,specs:technicalData(shared,code),category:'achsen',inquiry:true,imagePath,imageAlt};
  });
}
// Menge 1 aus calcVersand() in shop.html. Dieselbe Funktion wie der Warenkorb,
// keine zweite Preisliste. Artikel- und Feed-Versand bleiben dadurch gleich.
export function calcShopVersand(cartItems, root=ROOT) {
  const shop=fs.readFileSync(path.join(root,'shop.html'),'utf8');
  const src=shop.match(/function calcVersand\(cartItems\) \{[\s\S]*?return versand;[\s\S]*?\}/);
  if(!src) throw new Error('calcVersand nicht in shop.html gefunden');
  return vm.runInNewContext('('+src[0]+')')(cartItems);
}
export function unitShippingEuro(p, root=ROOT) {
  return calcShopVersand([{cat:p.category,qty:1,name:p.name,artnr:Number(p.sku)}], root);
}
export const shippingSchema = value => ({'@type':'OfferShippingDetails',
  shippingRate:{'@type':'MonetaryAmount',value:value.toFixed(2),currency:'EUR'},
  shippingDestination:{'@type':'DefinedRegion',addressCountry:'DE'},
  deliveryTime:{'@type':'ShippingDeliveryTime',
    handlingTime:{'@type':'QuantitativeValue',minValue:1,maxValue:2,unitCode:'DAY'},
    transitTime:{'@type':'QuantitativeValue',minValue:1,maxValue:3,unitCode:'DAY'}}});

// Spiegel der Organization-Richtlinie: 14 Tage, DE, Kunde traegt die Ruecksendung.
export const accessoryReturnPolicy = {'@type':'MerchantReturnPolicy',applicableCountry:'DE',returnPolicyCountry:'DE',returnPolicyCategory:'https://schema.org/MerchantReturnFiniteReturnWindow',merchantReturnDays:14,returnMethod:'https://schema.org/ReturnByMail',returnFees:'https://schema.org/ReturnFeesCustomerResponsibility',merchantReturnLink:BASE+'/widerruf.html'};

const cardCategoryLabels = {winden:'Winden & Ständer',stuetzraeder:'Stützräder',rollen:'Kiel- & Stützrollen',auflagen:'Auflagen & Kissen',raeder:'Räder & Reifen',sonstiges:'Sonstiges',beleuchtung:'Beleuchtung'};
export function renderProductCard(p) {
  const e=escapeHTML;
  return `      <article class="product-card" id="artikel-${p.id}" data-id="${p.id}" data-artnr="${p.sku}" data-cat="${p.category}">
        <div class="product-img"><img src="${e(p.imagePath)}" alt="${e(p.imageAlt||p.name)}" loading="lazy" decoding="async"></div>
        <div class="product-body">
          <p class="product-cat">${e(cardCategoryLabels[p.category])} <span class="product-artnr">Art. ${p.sku}</span></p>
          <h2 class="product-name">${e(p.name)}</h2>
          <p class="product-desc">${e(p.desc)}</p>
          <!-- product-detail-link --><a class="product-details-link" href="${filename(p)}" aria-label="Details: ${e(p.name)}, Art. ${p.sku}">Artikeldetails ansehen</a><!-- /product-detail-link -->
          <div class="product-footer">
            <data class="product-price" value="${p.price}">${e(p.priceText)}</data>
            <button type="button" class="btn-add" id="btn-${p.id}" onclick="addToCart(${p.id})" aria-label="${e(p.name)}, Art. ${p.sku} in den Warenkorb" disabled>+ Warenkorb</button>
          </div>
        </div>
      </article>`;
}
export function renderInquiryCard(p) {
  const e=escapeHTML, href=`kontakt.html?produkt=${encodeURIComponent(p.code)}#formWrap`;
  return `      <article class="product-card product-card-inquiry" id="artikel-${p.id}" data-id="${p.id}" data-code="${e(p.code)}" data-cat="achsen" data-inquiry="true">
        <div class="product-img"><img src="${e(p.imagePath)}" alt="${e(p.imageAlt)}" width="800" height="600" loading="lazy" decoding="async"></div>
        <div class="product-body">
          <p class="product-cat">Achsen für Bootsanhänger <span class="product-artnr">Passend für ${e(p.model)}</span></p>
          <h2 class="product-name">${e(p.name)}</h2>
          <p class="product-desc">${e(p.desc)}</p>
          <a class="product-details-link" href="artikel/${e(p.code)}.html" aria-label="Details: ${e(p.name)}">Artikeldetails ansehen</a>
          <div class="product-footer">
            <span class="product-price product-price-inquiry">Preis auf Anfrage</span>
            <a class="btn-add btn-inquiry" href="${href}" aria-label="Preis anfragen: ${e(p.name)}">Preis auf Anfrage</a>
          </div>
        </div>
      </article>`;
}
const json = value => JSON.stringify(value).replace(/</g,'\\u003c');
export function renderProduct(p, all, shell, root=ROOT) {
  const e=escapeHTML, [guide,categoryName]=categories[p.category], url=BASE+'/'+filename(p);
  const ship=unitShippingEuro(p, root);
  const shipText=ship.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
  const title=`${p.name} | Art. ${p.sku} | HEKU`;
  // Suchergebnisse schneiden Descriptions bei rund 160 Zeichen ab. Erst die knappe
  // Fassung versuchen, sonst den Produktnamen an einer Wortgrenze kuerzen.
  const descTail=`Art. ${p.sku}: ${p.priceText} inkl. MwSt. Im HEKU-Shop bestellen.`;
  const descFull=`${p.name}${p.desc?'. '+p.desc:''}. ${descTail}`;
  const descShort=`${p.name}. ${descTail}`;
  const clampName=limit=>{
    const room=limit-descTail.length-3;
    const cut=p.name.slice(0,room);
    return `${cut.slice(0,cut.lastIndexOf(' '))}… ${descTail}`;
  };
  const description=descFull.length<=160?descFull:descShort.length<=160?descShort:clampName(160);
  // Fragment statt ?artikel=: jede Query-URL ist eine crawl-bare Kopie von shop.html.
  // #artikel-<id> waehlt dieselbe Karte und ist keine eigene URL.
  const shop=`shop.html#artikel-${p.id}`;
  // Shop-Zubehör ist bestellbar. Anhänger-Einzelfertigung steht auf den Modellseiten
  // als https://schema.org/MadeToOrder, nicht in diesem Katalog.
  // JSON-LD braucht ein Produktbild. Ohne Foto die vorhandene Platzhalterdatei
  // (HEKU-Logo) als absolute URL; das sichtbare Hinweis-Markup bleibt.
  const specs=p.specs??[];
  const additionalProperty=specs.map(row=>({'@type':'PropertyValue',name:row.bezeichnung,value:row.wert}));
  const product={'@type':'Product','@id':url+'#product',url,name:p.name,sku:p.sku,mpn:p.sku,brand:{'@type':'Brand',name:p.brand},...(p.desc?{description:p.desc}:{}),image:[BASE+'/'+(p.image||p.imagePath)],...(additionalProperty.length?{additionalProperty}:{}),offers:{'@type':'Offer',url,price:p.price,priceCurrency:'EUR',availability:'https://schema.org/InStock',shippingDetails:shippingSchema(ship),hasMerchantReturnPolicy:accessoryReturnPolicy}};
  const schema={'@context':'https://schema.org','@graph':[product,{'@type':'BreadcrumbList',itemListElement:[['HEKU',BASE+'/'],['Shop',BASE+'/shop.html'],[categoryName,BASE+'/'+guide],[p.name,url]].map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))}]};
  const related=all.filter(x=>x.category===p.category&&x.sku!==p.sku).slice(0,3);
  const specsHtml=specs.length?`\n    <section class="detail-specs" aria-labelledby="specsTitle"><h2 id="specsTitle">Technische Daten</h2><dl>\n${specs.map(row=>`      <div><dt>${e(row.bezeichnung)}</dt><dd>${e(row.wert)}</dd></div>`).join('\n')}\n    </dl></section>`:'';
  const main=`<main id="articleContent" class="detail-main">
    <div class="detail-breadcrumb" role="navigation" aria-label="Brotkrümelnavigation"><a href="/">HEKU</a><span aria-hidden="true">/</span><a href="shop.html">Shop</a><span aria-hidden="true">/</span><a href="${guide}">${e(categoryName)}</a><span aria-hidden="true">/</span><span aria-current="page">Art. ${p.sku}</span></div>
    <section class="detail-hero ${p.image?'has-photo':'no-photo'}" aria-labelledby="articleTitle">
      <div class="detail-info"><h1 id="articleTitle">${e(p.name)}</h1><p class="detail-sku">Artikelnummer ${p.sku}</p>
        ${p.desc?`<p class="detail-description">${e(p.desc)}</p>`:''}
        <div class="detail-purchase"><p class="detail-price"><data value="${p.price}">${e(p.priceText)}</data></p><p class="detail-tax">Inkl. 19 % MwSt., zzgl. ${shipText} Versand innerhalb Deutschlands bei Einzelbestellung. Bei mehreren Artikeln berechnet der <a href="${shop}">Warenkorb</a> die tatsächlichen Versandkosten; Einzelheiten in den <a href="agb.html">AGB</a>.</p><a class="detail-buy" href="${shop}">Im Shop bestellen</a><p class="detail-handoff">Öffnet diesen Artikel im Shop. Menge und Versandkosten sehen Sie im Warenkorb.</p><button type="button" class="detail-guarantee" onclick="openGuaranteeNotice()" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4.5 5v5.8c0 5 3.2 9.2 7.5 11.2 4.3-2 7.5-6.2 7.5-11.2V5L12 2Zm0 2.2 5.5 2.2v4.4c0 3.9-2.2 7.3-5.5 9.1-3.3-1.8-5.5-5.2-5.5-9.1V6.4L12 4.2Z"/></svg> GESETZLICHE GEWÄHRLEISTUNG</button></div>
        ${!p.image?'<p class="detail-missing-photo">Für diesen Artikel ist derzeit kein Produktfoto hinterlegt.</p>':''}
      </div>
      ${p.image?`<figure class="detail-photo"><img src="${e(p.image)}" alt="${e(p.imageAlt||p.name+', Art. '+p.sku)}" decoding="async" fetchpriority="high"><figcaption>Artikel ${p.sku} aus dem HEKU-Shop.</figcaption></figure>`:''}
    </section>${specsHtml}
    <section class="detail-help" aria-labelledby="fitTitle"><div><h2 id="fitTitle">Passt der Artikel zu Ihrem Anhänger?</h2><p>Wenn Sie bei der Zuordnung unsicher sind, nennen Sie uns die Artikelnummer ${p.sku} und die Bezeichnung Ihres Anhängers. Fotos der vorhandenen Baugruppe helfen bei der Anfrage.</p>${String(p.sku) === "50200" ? "<p><strong>So messen Sie für die Passformprüfung:</strong> Messen Sie am vorgesehenen Befestigungspunkt Breite und Höhe des Rahmenprofils in Millimetern. Fotografieren Sie die vorhandene Klemmung von der Seite und von vorn. Falls ein Stand montiert ist, nennen Sie den senkrechten Abstand von der Rahmenoberkante zur Mitte des Buganschlags. Senden Sie diese Angaben mit der Artikelnummer 50200 an HEKU. Das Bootsgewicht allein bestätigt nicht, dass die Befestigung passt.</p>" : ""}</div><div class="detail-help-links"><a href="kontakt.html">Zuordnung mit HEKU klären</a><a href="tel:+49521200066">0521 200066</a><a href="${guide}">Auswahlhilfe: ${e(categoryName)}</a></div></section>
    ${related.length?`<section class="detail-related"><h2>Weitere Artikel dieser Kategorie</h2><ul>${related.map(x=>`<li><a href="${filename(x)}"><span>${e(x.name)}</span><span class="detail-related-sku">Art. ${x.sku}${x.desc?' · '+e(x.desc):''}</span></a></li>`).join('')}</ul><a class="detail-all" href="${guide}#kategorie-artikel">Alle Artikel: ${e(categoryName)}</a></section>`:''}
  </main>`;
  const head=`<title>${e(title)}</title>
  <meta name="description" content="${e(description)}">
  <link rel="canonical" href="${url}">
  <meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(description)}">
  <meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:locale" content="de_DE">
  ${p.image?`<meta property="og:image" content="${BASE}/${p.image}">`:''}
  <meta name="twitter:card" content="${p.image?'summary_large_image':'summary'}"><meta name="twitter:title" content="${e(title)}"><meta name="twitter:description" content="${e(description)}">
  <script type="application/ld+json">${json(schema)}</script>`;
  return shell.replace('{{HEAD}}',()=>head).replace('{{MAIN}}',()=>main)
    // Custom domain serves at /. Keep navigation/assets anchored there from nested pages.
    .replace(/\b(href|src)="([^"#/:][^":]*)"/g, (_,attr,value) => attr+'="/'+value+'"')
    .replace(/[ \t]+$/gm,'');
}
// Model-based inquiry detail: do not infer an axle SKU, load or a sale offer.
function renderAxle(p,shell) {
  const e=escapeHTML, url=BASE+'/artikel/'+p.code+'.html';
  const head=`<title>${e(p.name)} | HEKU</title><link rel="canonical" href="${url}">
  <meta name="description" content="${e(p.desc)} Preis bei HEKU anfragen.">
  <meta name="robots" content="noindex,follow">`;
  const rows=[{bezeichnung:'Anhängermodell',wert:'HEKU '+p.model},{bezeichnung:'Ausführung',wert:p.braked?'Gebremst':'Ungebremst'},...p.specs];
  const main=`<main id="articleContent" class="detail-main">
    <div role="navigation" class="detail-breadcrumb" aria-label="Brotkrümelnavigation"><a href="/">HEKU</a> / <a href="/shop.html?kategorie=achsen#shopContent">Achsen für Bootsanhänger</a> / ${e(p.model)}</div>
    <section class="detail-hero has-photo"><div class="detail-info"><h1 id="articleTitle">${e(p.name)}</h1><p class="detail-description">${e(p.desc)}</p>
    <div class="detail-purchase"><a class="detail-buy" href="/kontakt.html?produkt=${p.code}#formWrap">Preis anfragen</a></div></div>
    <figure class="detail-photo"><img src="/${e(p.imagePath)}" alt="${e(p.imageAlt)}"><figcaption>Beispielbild</figcaption></figure></section>
    <section class="detail-specs" aria-labelledby="specsTitle"><h2 id="specsTitle">Technische Daten</h2><dl>${rows.map(r=>`<div><dt>${e(r.bezeichnung)}</dt><dd>${e(r.wert)}</dd></div>`).join('')}</dl></section>
    </main>`;
  return shell.replace('{{HEAD}}',()=>head).replace('{{MAIN}}',()=>main)
    .replace(/\b(href|src)="([^"#/:][^":]*)"/g, (_,attr,value)=>attr+'="/'+value+'"').replace(/[ \t]+$/gm,'');
}
export function generateProducts(root=ROOT) {
  const all=catalog(root), inquiries=inquiryCatalog(root), shell=fs.readFileSync(path.join(root,'scripts/templates/product-page.tpl'),'utf8');
  const planned=new Map(all.map(p=>[filename(p),renderProduct(p,all,shell,root)]));
  for(const p of inquiries) planned.set(`artikel/${p.code}.html`, renderAxle(p,shell));
  const families=boltFamilies(fs.readFileSync(path.join(root,'shop.html'),'utf8'),shell,{shippingDetails:shippingSchema(calcShopVersand([{cat:'u-buegel',qty:1}],root)),hasMerchantReturnPolicy:accessoryReturnPolicy});
  for(const f of families)planned.set(f.file,f.html);
  const legacy=fs.readdirSync(root).filter(x=>/^shop-artikel-\d+\.html$/.test(x));
  if(legacy.length) throw new Error('Alte flache Artikel-URLs gefunden. Migration/Weiterleitungen bewusst planen: '+legacy.join(', '));
  const articleRoot=path.join(root,'artikel');
  const old=fs.existsSync(articleRoot)?fs.readdirSync(articleRoot).filter(x=>/\.html$/.test(x)).map(x=>'artikel/'+x):[];
  const obsolete=old.filter(x=>!planned.has(x)&&!isRetiredArticleRedirect(fs.readFileSync(path.join(root,x),'utf8')));
  if(obsolete.length) throw new Error('Entfernte/geänderte Artikelnummern: '+obsolete.join(', ')+'. Alte URLs zuerst bewusst stilllegen/weiterleiten; kein automatisches Löschen.');
  let shop=fs.readFileSync(path.join(root,'shop.html'),'utf8');
  const grid=/(      <div class="product-grid" id="productGrid">\r?\n)[\s\S]*?(      <\/div>\r?\n      <p id="shopEmpty")/;
  if(!grid.test(shop)) throw new Error('Produktbereich in shop.html nicht gefunden. Abbruch statt unvollständigem Katalog.');
  const eol=shop.includes('\r\n')?'\r\n':'\n';
  const cards=[...all.map(renderProductCard),...families.map(f=>f.card),...inquiries.map(renderInquiryCard)].join('\n').replace(/\n/g,eol)
    // Preserve the established mixed line ending before generated detail links.
    .replace(/(<p class="product-desc">[^<]*<\/p>)\r\n/g,'$1\n');
  shop=shop.replace(grid,`$1${cards}${eol}$2`)
    .replace(/(<div class="shop-count" id="shopCount" role="status" aria-live="polite">)[^<]*(<\/div>)/,`$1${all.length+inquiries.length+families.length} Artikel$2`);
  planned.set('shop.html',shop);
  for(const [key,[file,label]] of Object.entries(categories)) {
    const links=all.filter(p=>p.category===key).map(p=>`<li><a href="${filename(p)}">${escapeHTML(p.name)}, Art. ${p.sku}${p.desc?' · '+escapeHTML(p.desc):''}</a></li>`).join('\n');
    const familyLinks=key==='sonstiges'?families.map(f=>`<li><a href="${f.file}">${f.title}</a></li>`).join(''):'';
    const block=`<!-- generated-product-links -->\n<section class="category-related" id="kategorie-artikel"><h2>Artikel: ${escapeHTML(label)}</h2><ul>${links}${familyLinks}</ul></section>\n<!-- /generated-product-links -->`;
    let s=fs.readFileSync(path.join(root,file),'utf8').replace(/\r\n/g,'\n');
    s=s.replace(/\s*<!-- generated-product-links -->[\s\S]*?<!-- \/generated-product-links -->/g,'');
    s=s.replace('</main>','\n'+block+'\n</main>');
    planned.set(file,s);
  }
  // Ohne diesen Block haengt der gesamte Shop-Zweig allein an shop.html: die sieben
  // Kategorieseiten sind sonst von keiner Hauptseite aus verlinkt. Zeilenenden der
  // Zielseite werden bewusst beibehalten.
  for(const file of categoryHubs) {
    const original=fs.readFileSync(path.join(root,file),'utf8');
    const eol=original.includes('\r\n')?'\r\n':'\n';
    const links=Object.entries(categories).map(([key,[target,label]])=>{
      const count=all.filter(p=>p.category===key).length+(key==='sonstiges'?families.length:0);
      return `<li><a href="${target}">${escapeHTML(label)}</a>: ${count} ${count===1?'Artikel':'Artikel'}</li>`;
    }).join('')+`<li><a href="shop.html?kategorie=achsen#shopContent">Achsen für Bootsanhänger</a>: ${inquiries.length} Artikel</li>`;
    const body=file==='ersatzteile-bootsanhaenger.html'
      ? `<h2>Ersatzteile nach Baugruppe auswählen</h2><p>Wählen Sie zuerst die Baugruppe. Auf jeder Kategorieseite finden Sie Auswahlhinweise und die zugehörigen Artikel.</p><ul>${links}</ul><div class="category-actions"><a class="category-primary" href="shop.html">Alle ${all.length+inquiries.length+families.length} Artikel im HEKU-Shop ansehen</a></div>`
      : `<h2>Ersatzteile und Zubehör für Bootsanhänger</h2><ul>${links}</ul><p><a href="shop.html">Alle ${all.length+inquiries.length+families.length} Artikel im HEKU-Shop ansehen</a></p><p><a href="ersatzteile-bootsanhaenger.html">Ersatzteil-Ratgeber und alle Kategorien im Überblick</a></p>`;
    const block=[
      '<!-- generated-category-links -->',
      `<section class="category-hub" id="ersatzteile-kategorien">${body}</section>`,
      '<!-- /generated-category-links -->'
    ].join(eol);
    let s=original.replace(/\s*<!-- generated-category-links -->[\s\S]*?<!-- \/generated-category-links -->/g,'');
    const pageAnchor='<!-- category-hub-anchor -->';
    const anchor=file==='ersatzteile-bootsanhaenger.html' ? pageAnchor : (s.includes('</main>')?'</main>':'<footer>');
    if(!s.includes(anchor)) throw new Error(`Kein Einfuegepunkt (${anchor}) in ${file} gefunden.`);
    s=s.replace(anchor,eol+block+eol+anchor);
    planned.set(file,s);
  }
  // Validate everything before changing any file. Only content changes are written.
  const changed=[];
  for(const [file,plannedContent] of planned) {
    const content=betriebsferienAusnahmen.has(file)?plannedContent:applyBetriebsferienHtml(plannedContent);
    const target=path.join(root,file);
    if(!fs.existsSync(target)||fs.readFileSync(target,'utf8')!==content) { fs.mkdirSync(path.dirname(target),{recursive:true}); fs.writeFileSync(target,content); changed.push(file); }
  }
  return {products:all,inquiries,changed};
}
