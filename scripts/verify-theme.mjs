import assert from 'node:assert/strict';
import vm from 'node:vm';
import {themeBootstrap,readTheme,setTheme,subscribeTheme} from '../lib/theme.ts';
for (const [stored,expected] of [[null,'light'],['dark','dark'],['light','light'],['invalid','light']]) {
 const document={documentElement:{dataset:{}}};
 vm.runInNewContext(themeBootstrap,{document,localStorage:{getItem:()=>stored}});
 assert.equal(document.documentElement.dataset.theme,expected);
}
const document={documentElement:{dataset:{}}};
vm.runInNewContext(themeBootstrap,{document,localStorage:{getItem(){throw Error('blocked')}}});
assert.equal(document.documentElement.dataset.theme,'light');
globalThis.document=document;globalThis.window=new EventTarget();let saved;
globalThis.localStorage={setItem:(key,value)=>{saved=[key,value]}};
let notified=0;const unsubscribe=subscribeTheme(()=>notified++);
setTheme('dark');assert.equal(readTheme(),'dark');assert.deepEqual(saved,['fos-theme','dark']);assert.equal(notified,1);
setTheme('light');assert.equal(readTheme(),'light');
globalThis.localStorage.setItem=()=>{throw Error('blocked')};setTheme('dark');assert.equal(readTheme(),'dark');
const event=new Event('storage');Object.assign(event,{key:'fos-theme',newValue:'light'});window.dispatchEvent(event);assert.equal(readTheme(),'light');
const clear=new Event('storage');Object.assign(clear,{key:null,newValue:null});setTheme('dark');window.dispatchEvent(clear);assert.equal(readTheme(),'light');
unsubscribe();const previous=notified;setTheme('dark');assert.equal(notified,previous);
console.log('PASS default light, saved preference, invalid/blocked storage, toggling, cross-tab sync and listener cleanup');
