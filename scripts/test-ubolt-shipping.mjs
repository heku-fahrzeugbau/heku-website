import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const shop=fs.readFileSync(new URL('../shop.html',import.meta.url),'utf8');
test('HEKU U-bolts: one S parcel per cart, otherwise explicit quote',()=>{
 const calc=vm.runInNewContext('('+shop.match(/function calcVersand\(cartItems\) \{[\s\S]*?return versand;[\s\S]*?\}/)[0]+')');
 const bolt=qty=>({cat:'u-buegel',qty}),stand={cat:'winden',name:'Windenstand',qty:1};
 assert.equal(calc([bolt(1)]),9.76);assert.equal(calc([bolt(3),bolt(7)]),9.76);assert.equal(calc([bolt(10),bolt(1)]),null);
 assert.equal(calc([bolt(1),stand]),null);assert.equal(calc([stand]),30);
});
