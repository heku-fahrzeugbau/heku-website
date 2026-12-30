import {boltInquirySizes,inquiryKey} from '../assets/u-buegel-anfragemasse.mjs';
export function boltFamilies(shop, shell, terms) {
 const groups=[...shop.matchAll(/<optgroup label="(M10|M12)">([\s\S]*?)<\/optgroup>/g)];
 if(groups.length!==2) throw Error('U-Bügel-Variantengruppen fehlen');
 return groups.map(([,thread,options])=>{
 const variants=[...options.matchAll(/value="(\d+)" data-cent="(\d+)">([^<]+)/g)];
 const stockDims=variants.map(v=>v[3].match(/· (\d+) × (\d+) mm/).slice(1).map(Number));
 const enquiryOpts=boltInquirySizes[thread].map(([b,l])=>{
   if(stockDims.some(([w,h])=>Math.abs(w-b)<=2 && Math.abs(h-l)<=2))throw Error('Doppelte U-Bügelgröße '+thread+' '+b+'×'+l);
   stockDims.push([b,l]);
   return `<option value="${inquiryKey(thread,b,l)}" data-inquiry>${thread} · ${b} × ${l} mm · auf Anfrage</option>`;
 }).join('');
 const title='U-Bügelschraube '+thread, file='artikel/u-buegel-'+thread.toLowerCase()+'.html';
 const euro=n=>(n/100).toFixed(2).replace('.',',')+' €', min=euro(Math.min(...variants.map(v=>+v[2])));
 const desc='Eckiger U-Bügel mit '+thread+'-Gewinde. Einzeln, ohne Mutter und Unterlegscheibe.';
 const card=`      <article class="product-card bolt-family" data-family="${thread}" data-inquiry-sizes="${boltInquirySizes[thread].map(([b,l])=>b+' × '+l+' mm').join(' · ')}" id="u-buegel-${thread.toLowerCase()}">
        <div class="product-img"><img src="/assets/img/u-buegel-schema.svg" alt="Maßzeichnung U-Bügel ${thread}" loading="lazy"></div>
        <div class="product-body"><p class="product-cat">Sonstiges</p><h2 class="product-name">${title}</h2><p class="product-desc">${desc}</p>
        <a class="product-details-link" href="/${file}">Artikeldetails ansehen</a><div class="product-footer"><span class="product-price">ab ${min}</span><a class="btn-add" href="/${file}">Maße wählen</a></div></div></article>`;
 const base='https://heku-fahrzeugbau.de/', schema={'@context':'https://schema.org','@type':'ProductGroup',name:title,productGroupID:'HEKU-UB-'+thread,description:desc,brand:{'@type':'Brand',name:'HEKU'},variesBy:['https://schema.org/size'],hasVariant:variants.map(([,id,cent,size])=>({'@type':'Product',sku:'UB-'+id,description:desc+' '+size,name:title+' · '+size,size,image:base+'assets/produkte/u-buegel/'+id+'.png',offers:{'@type':'Offer',...terms,price:(cent/100).toFixed(2),priceCurrency:'EUR',availability:'https://schema.org/InStock',url:base+file+'?buegel='+id}}))};
 const head=`<title>${title} für Bootsanhänger | HEKU</title><script type="application/ld+json">${JSON.stringify(schema)}</script><meta name="description" content="${desc} Passende Maße wählen und im HEKU-Shop bestellen."><link rel="canonical" href="https://heku-fahrzeugbau.de/${file}"><style>.bolt-order label{display:block;margin:12px 0}.bolt-order input,.bolt-order select{display:block;font:inherit;max-width:100%;padding:8px}.bolt-order input{width:5em}.bolt-order button{font:inherit;cursor:pointer}</style>`;
 const main=`<main id="articleContent" class="detail-main"><div class="detail-breadcrumb"><a href="/shop.html">Shop</a> / ${title}</div><section class="detail-hero has-photo"><div class="detail-info"><h1 id="articleTitle">${title}</h1><p class="detail-description">${desc} Weitere Maße sind auf Anfrage erhältlich.</p>
 <form id="boltOrder" class="detail-purchase bolt-order"><label>Variante (Innenbreite × Innenlänge · Gewindelänge)<select id="buegelVar"><optgroup label="Direkt bestellbar">${options}</optgroup><optgroup label="Weitere Maße auf Anfrage">${enquiryOpts}</optgroup></select></label><p class="detail-price" id="buegelPreis" aria-live="polite">${euro(variants[0][2])}</p><p class="detail-tax" id="boltTax">Pro Stück inkl. MwSt., zzgl. Versand.</p><label>Stückzahl<input type="number" id="buegelQty" required min="1" max="999" step="1" value="1"></label><button class="detail-buy" disabled>In den Warenkorb</button><p id="boltError" role="alert"></p><noscript>Für den Warenkorb bitte JavaScript aktivieren oder <a href="/kontakt.html">HEKU kontaktieren</a>.</noscript></form></div>
 <figure class="detail-photo"><img id="buegelBild" src="/assets/img/u-buegel-schema.svg" alt="Messpunkte am U-Bügel: L Innenlänge, B Innenbreite, G Gewindelänge"><figcaption>L: Innenlänge · B: Innenbreite · G: Gewindelänge</figcaption></figure></section>
 <section class="detail-specs"><h2>Versand innerhalb Deutschlands</h2><p>Für direkt bestellbare Varianten: 1–10 Bügel zusammen: 9,76 € inkl. Verpackung und MwSt. M10 und M12 sind kombinierbar. Bei größeren Mengen oder zusammen mit anderen Artikeln erstellen wir ein Versandangebot.</p></section></main><script defer src="/assets/u-buegel-artikel.js?v=inventur1"></script>`;
 return {file,title,card,html:shell.replace('{{HEAD}}',()=>head).replace('{{MAIN}}',()=>main).replace(/\b(href|src)="([^"#/:][^":]*)"/g,(_,a,v)=>a+'="/'+v+'"')};
 });
}
