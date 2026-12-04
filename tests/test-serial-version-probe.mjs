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
p=port({write:never}); await assert.rejects(probeSerialVersion(p,'INFO?\n',parse,limits),/WRITE_TIMEOUT/); assert(p.events.includes('abort'));
p=port({cancel:never}); await assert.rejects(probeSerialVersion(p,'INFO?\n',parse,limits),/CANCEL_TIMEOUT/);
p=port({close:never}); await assert.rejects(probeSerialVersion(p,'INFO?\n',parse,limits),/CLOSE_TIMEOUT/);
p=port({open:never}); await assert.rejects(probeSerialVersion(p,'INFO?\n',parse,limits),/OPEN_TIMEOUT/);
p=port({open:async()=>{throw Error('Disconnected')}}); await assert.rejects(probeSerialVersion(p,'INFO?\n',parse,limits),/Disconnected/);


console.log('7 serial timeout and cleanup scenarios passed');
