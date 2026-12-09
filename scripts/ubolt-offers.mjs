import fs from 'node:fs';
import path from 'node:path';
import { ROOT,BASE } from './generate-sitemap.mjs';
import {calcShopVersand} from './generate-product-pages.mjs';
export function boltOffers(root=ROOT) {
 const html=fs.readFileSync(path.join(root,'shop.html'),'utf8');
 const options=html.match(/<select id="buegelVar">([\s\S]*?)<\/select>/)?.[1];
 if(!options) throw Error('U-Bügel-Auswahl fehlt');
 const rows=[...options.matchAll(/<option value="(\d+)" data-cent="(\d+)">(M\d+) · (\d+) × (\d+) mm · G (\d+) mm<\/option>/g)];
 if(rows.length!==10||new Set(rows.map(r=>r[1])).size!==10) throw Error('U-Bügel-Auswahl geändert: Feed prüfen');
 const shipping=calcShopVersand([{cat:'u-buegel',qty:1}],root).toFixed(2)+' EUR';
 return rows.map(([,id,cents,m,b,l,g])=>{
 const image='assets/produkte/u-buegel/'+id+'.png';
 if(!fs.existsSync(path.join(root,image)))throw Error('Fehlendes Bild '+image);
 const title='U-Bügelschraube '+m+' – '+b+' × '+l+' mm, Gewindelänge '+g+' mm';
 const url=BASE+'/artikel/u-buegel-'+m.toLowerCase()+'.html?buegel='+id;
 const desc='Ein U-Bügel ohne Mutter und Unterlegscheibe. Innenbreite '+b+' mm, Innenlänge '+l+' mm, Gewindelänge '+g+' mm. Gewinde '+m+'.';
 return {id:'UB-'+id,title,desc,url,image:BASE+'/'+image,size:m+' / '+b+' × '+l+' mm / G '+g+' mm',price:(Number(cents)/100).toFixed(2)+' EUR',shipping};
 });
}
