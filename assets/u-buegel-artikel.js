(() => {
 const select=document.querySelector('#buegelVar'), qty=document.querySelector('#buegelQty'), form=document.querySelector('#boltOrder');
 const url=new URL(location.href), wanted=url.searchParams.get('buegel');
 if([...select.options].some(o=>o.value===wanted)) select.value=wanted;
 function render(){const o=select.selectedOptions[0],img=document.querySelector('#buegelBild');
 img.src='/assets/img/u-buegel-masse/'+o.value+'.svg';img.alt='Maßzeichnung: '+o.textContent;
 document.querySelector('#buegelPreis').textContent=(Number(o.dataset.cent)/100).toLocaleString('de-DE',{style:'currency',currency:'EUR'});}
 render();select.addEventListener('change',()=>{render();url.searchParams.set('buegel',select.value);history.replaceState(null,'',url);});
 form.querySelector('button').disabled=false;
 form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;
 try{const key='heku-shop-cart-v1',cart=JSON.parse(sessionStorage.getItem(key)||'[]'),id=Number(select.value),n=qty.valueAsNumber,prev=cart.find(x=>x.id===id);
 if(prev)prev.qty+=n;else cart.push({id,qty:n});sessionStorage.setItem(key,JSON.stringify(cart));
 location.assign('/shop.html#warenkorb');}catch{document.querySelector('#boltError').textContent='Der Warenkorb konnte nicht gespeichert werden. Bitte erlauben Sie den Sitzungsspeicher oder kontaktieren Sie HEKU.';}
 });
})();
