import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const source=fs.readFileSync('site/assets/serial-version-probe.js','utf8');
const {probeSerialVersion}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const {targetIdentity}=await import('data:text/javascript;base64,'+Buffer.from(fs.readFileSync('site/assets/usb-target-identity.js','utf8')).toString('base64'));
const never=()=>new Promise(()=>{});
const parse=line=>line==='MAYDAY_INFO|OK' ? {ok:true} : null;
function port(options={}) {
  const events=[];
  return {events,
    writable:{getWriter:()=>({write:async()=>{events.push('write'); if(options.write) return options.write();},releaseLock:()=>events.push('writer-release'),abort:async()=>events.push('abort')})},
    readable:{getReader:()=>({read:options.read || (async()=>({value:new TextEncoder().encode('demo\nMAYDAY_INFO|OK\n'),done:false})),cancel:options.cancel || (async()=>events.push('cancel')),releaseLock:()=>events.push('reader-release')})},
    close:options.close || (async()=>events.push('close')),
    open:options.open || (async()=>events.push('open'))
  };
}
const limits={timeoutMs:25,cleanupMs:25};
let p=port(); assert.deepEqual(await probeSerialVersion(p,'INFO?\n',parse,limits),{ok:true}); assert.deepEqual(p.events.slice(-2),['close','open']);
p=port({read:never}); assert.equal(await probeSerialVersion(p,'INFO?\n',parse,limits),null); assert(p.events.includes('cancel'));
p=port({write:never}); assert.equal(await probeSerialVersion(p,'INFO?\n',parse,limits),null); assert(p.events.includes('abort')); assert(p.events.includes('open'));
p=port({cancel:never}); await assert.rejects(probeSerialVersion(p,'INFO?\n',parse,limits),/CANCEL_TIMEOUT/);
p=port({close:never}); await assert.rejects(probeSerialVersion(p,'INFO?\n',parse,limits),/CLOSE_TIMEOUT/);
p=port({open:never}); await assert.rejects(probeSerialVersion(p,'INFO?\n',parse,limits),/OPEN_TIMEOUT/);
p=port({open:async()=>{throw Error('Disconnected')}}); await assert.rejects(probeSerialVersion(p,'INFO?\n',parse,limits),/Disconnected/);

// Exercise the real factory-only integration hook with a port that must never be queried.
let initialized=0, queried=0;
class Dialog {
  async _initialize(){initialized++;}
  _closeDialog(){}
}
const code=fs.readFileSync('site/assets/deskgear-dialog.js','utf8').replace(/^import .*;\r?\n/gm,'').replace('export async function installVersionDialogIntegration','async function installVersionDialogIntegration').replace("await import('https://unpkg.com/esp-web-tools@10.4.0/dist/web/install-dialog-im156JnI.js?module');",'');
const context=vm.createContext({document:{documentElement:{lang:'en'}},customElements:{get:()=>Dialog},URL,location:{href:'https://example.com/'},MutationObserver:class{observe(){}},console,probeSerialVersion,targetIdentity});
vm.runInContext(code+'\nglobalThis.integrate=installVersionDialogIntegration;',context);
const url=new URL('https://example.com/factory.json');
await context.integrate(url,{factoryOnly:true});
const dialog=new Dialog();
Object.assign(dialog,{manifestPath:url.href,shadowRoot:{},addEventListener(){},requestUpdate(){},port:{get writable(){queried++;throw Error('Factory probe forbidden');}}});
await dialog._initialize();
assert.equal(initialized,1); assert.equal(queried,0); assert.equal(dialog._maydayVersionReport.device,null);

console.log('8 serial cleanup and factory bypass scenarios passed');
