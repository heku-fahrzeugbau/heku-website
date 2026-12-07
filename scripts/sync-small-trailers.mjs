import fs from 'node:fs';
import path from 'node:path';
export function syncSmallTrailers(root){
  const models=JSON.parse(fs.readFileSync(path.join(root,'content/modelle/modelle.json'),'utf8'));
  const keys={}, rows=[];
  for(const name of ['B 350','B 500']){
    const model=models.find(m=>m.name===name), code=name.replace(' ','').toLowerCase();
    for(const v of model.laengen){
      if(!/^\d+,\d{2} m$/.test(v.laenge)||!Number.isFinite(v.zuladung)||!Number.isFinite(Number(v.preis))) throw Error('Ungültige Variante: '+name);
      const key=code+'-'+v.laenge.replace(/\D/g,''); keys[key]=v.laenge;
      rows.push('<tr><th scope="row"><a href="'+model.slug+'">'+name+'</a></th><td>'+v.laenge+'</td><td>ca. '+v.zuladung+' kg</td><td>ab '+Number(v.preis).toLocaleString('de-DE')+' €</td><td><a href="kontakt.html?variante='+key+'#modell-'+code+'" aria-label="'+name+', '+v.laenge+' anfragen">Anfragen</a></td></tr>');
    }
  }
  const changed=[];
  for(const [file,marker,value] of [['bootstrailer.html','small-trailers',rows.join('\n')],['kontakt.html','variant-keys','const variantLengths = '+JSON.stringify(keys)+';']]){
    const p=path.join(root,file), s=fs.readFileSync(p,'utf8'), start=marker==='variant-keys'?'/* '+marker+' */':'<!-- '+marker+' -->',end=marker==='variant-keys'?'/* /'+marker+' */':'<!-- /'+marker+' -->';
    if(s.split(start).length!==2||s.split(end).length!==2)throw Error('Markierung fehlt: '+file);
    const v=s.slice(0,s.indexOf(start)+start.length)+'\n'+value+'\n'+s.slice(s.indexOf(end));
    if(v!==s){fs.writeFileSync(p,v);changed.push(file);}
  }
  return changed;
}

