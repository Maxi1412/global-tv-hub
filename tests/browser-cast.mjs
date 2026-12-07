import fs from 'node:fs/promises';
import {spawn} from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
const chrome='C:/Program Files/Google/Chrome/Application/chrome.exe';
const root=process.cwd();
const profile=await fs.mkdtemp(path.join(os.tmpdir(),'tvhub-cast-'));
const server=http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://127.0.0.1');
  const file=path.resolve(root,'.'+url.pathname.replace(/\/$/,'/index.html'));
  if(!file.startsWith(root+path.sep))throw Error();
  const types={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.webp':'image/webp','.png':'image/png'};
  res.setHeader('content-type',types[path.extname(file)]||'application/octet-stream');
  res.end(await fs.readFile(file));
 }catch{res.statusCode=404;res.end();}
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const start=process.env.TVH_BASE||('http://127.0.0.1:'+server.address().port+'/');
const proc=spawn(chrome,['--headless=new','--disable-gpu','--disable-background-networking','--no-first-run','--no-default-browser-check','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore',windowsHide:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
try {
 let port;for(let i=0;i<80;i++){try{port=(await fs.readFile(path.join(profile,'DevToolsActivePort'),'utf8')).split(/\r?\n/)[0];break}catch{await sleep(125)}}
 assert(port,'Chrome did not start');const pages=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();ws=new WebSocket(pages.find(x=>x.type==='page').webSocketDebuggerUrl);
 await new Promise((ok,bad)=>{ws.addEventListener('open',ok,{once:true});ws.addEventListener('error',bad,{once:true})});
 let n=0,pending=new Map(),errors=[];
 ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);if(p)m.error?p[1](Error(m.error.message)):p[0](m.result)}else if(m.method==='Runtime.exceptionThrown'){errors.push(m.params.exceptionDetails.text)}});
 const send=(method,params={})=>new Promise((resolve,reject)=>{let id=++n;pending.set(id,[resolve,reject]);ws.send(JSON.stringify({id,method,params}));});
 const ev=async expression=>{let r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true,userGesture:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;};
 const wait=async(expression,ms=12000)=>{const end=Date.now()+ms;while(Date.now()<end){if(await ev(expression).catch(()=>false))return;await sleep(150)}throw new Error('Wait failed: '+expression)};
 await send('Page.enable');await send('Runtime.enable');
 await send('Page.addScriptToEvaluateOnNewDocument',{source:`(()=>{
  if(!location.href.includes('mockcast'))return;
  let session=null, onState=()=>{};
  const noDevices=location.search.includes('mockcast=none');
  const ctx={getCastState:()=>noDevices?'NO_DEVICES_AVAILABLE':'NOT_CONNECTED',setOptions(opts){window.opts=opts},addEventListener(_,fn){onState=fn},getCurrentSession(){return session},
    requestSession(){window.chooserCalls=(window.chooserCalls||0)+1;session={getCastDevice:()=>({friendlyName:'Test LG'}),loadMedia(req){window.request=req;return Promise.resolve()}};onState();return Promise.resolve();},
    endCurrentSession(){session=null;onState()}};
  window.cast={framework:{CastContext:{getInstance:()=>ctx},CastContextEventType:{SESSION_STATE_CHANGED:'session',CAST_STATE_CHANGED:'cast'},CastState:{NO_DEVICES_AVAILABLE:'NO_DEVICES_AVAILABLE'}}};
  window.chrome.cast={AutoJoinPolicy:{ORIGIN_SCOPED:'origin'},media:{DEFAULT_MEDIA_RECEIVER_APP_ID:'CC1AD845',MediaInfo:function(id,type){this.contentId=id;this.contentType=type},GenericMediaMetadata:function(){},StreamType:{LIVE:'LIVE',BUFFERED:'BUFFERED'},HlsSegmentFormat:{FMP4:'fmp4'},HlsVideoSegmentFormat:{FMP4:'fmp4'},LoadRequest:function(media){this.media=media}}};
 })()`});
 for(const [w,h,m] of [[390,844,true],[1280,900,false]]){
  await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:m?2:1,mobile:m});
  await send('Page.navigate',{url:start+'?mockcast='+w+'#live?channel=ard'});
  await wait(`document.querySelector('#device-panel') && document.querySelector('#player-status').textContent.includes('Das Erste')`);
  assert.equal(await ev('document.querySelector("#device-link").value'),start+'tv.html#live?channel=ard');
  await ev('document.querySelector("#device-panel summary").click()');
  await wait('window.opts?.receiverApplicationId==="CC1AD845"');
  assert(await ev('document.documentElement.scrollWidth <= innerWidth+1'),'no overflow '+w);
  await ev('document.querySelector("[data-device=cast]").click()');
  await wait('document.querySelector("#device-status").textContent.includes("Test LG")');
  assert.equal(await ev('window.request.media.metadata.title'),'Das Erste');
  assert.equal(await ev('window.request.media.contentType'),'application/x-mpegURL');
  assert.equal(await ev('window.request.autoplay'),true);
  assert(await ev('!document.querySelector("[data-device=disconnect]").hidden'));
  await ev('document.querySelector("#device-panel").scrollIntoView()');
  const box=await ev('(()=>{let b=document.querySelector("#device-panel").getBoundingClientRect();return {x:b.x,y:b.y+scrollY,width:b.width,height:b.height,scale:1}})()');
  const shot=await send('Page.captureScreenshot',{format:'png',clip:box,captureBeyondViewport:true});
  await fs.writeFile(path.resolve('..','TV Hub Cast '+w+'.png'),Buffer.from(shot.data,'base64'));
  await ev('document.querySelector("[data-device=disconnect]").click()');
  assert(await ev('document.querySelector("#device-status").textContent.includes("Casting stopped")'));
  await ev('location.hash="#live?channel=zdf"');
  await wait('document.querySelector("#device-link")?.value.endsWith("channel=zdf")');
 }
 // With the real playback engine and no Cast stub, verify the receiver link selects a channel and Play advances.
 await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true});
 await send('Emulation.setUserAgentOverride',{userAgent:'Mozilla/5.0 (Linux; Android 15; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36'});
 await send('Page.navigate',{url:start+'?mockcast=none#live?channel=ard'});
 await wait('document.querySelector("#device-panel")');
 await ev('document.querySelector("#device-panel summary").click()');
 await wait('document.querySelector("#device-status").textContent.includes("No Google Cast device detected")');
 await ev('document.querySelector("[data-device=cast]").click()');
 await wait('document.querySelector("[data-device=cast]").textContent==="Check for Google Cast"');
 assert.equal(await ev('window.chooserCalls||0'),0,'known no-device state must not open Android chooser');
 assert(await ev('Array.from(document.querySelectorAll("#device-panel a")).some(a=>a.href.endsWith("tv.html"))'));
 assert.equal(await ev('document.querySelector("#android-mirror")?.getAttribute("href")'),'intent:#Intent;action=android.settings.CAST_SETTINGS;category=android.intent.category.BROWSABLE;end');
 assert(await ev('document.querySelector("#android-mirror").getBoundingClientRect().height>=44'));
 await ev(`(()=>{const video=document.querySelector('video');window.mirrorInitialVideo=video;document.querySelector('#android-mirror').addEventListener('click',e=>e.preventDefault(),{once:true});document.querySelector('#android-mirror').click()})()`);
 assert(await ev('document.querySelector("video")===window.mirrorInitialVideo && (window.chooserCalls||0)===0'),'screen mirroring must not replace the player or call Google Cast');
 const mobileBox=await ev('(()=>{let p=document.querySelector("#device-panel");p.scrollIntoView();let b=p.getBoundingClientRect();return {x:b.x,y:b.y+scrollY,width:b.width,height:b.height,scale:1}})()');
 const mobileShot=await send('Page.captureScreenshot',{format:'png',clip:mobileBox,captureBeyondViewport:true});
 await fs.writeFile(path.resolve('..','TV Hub No Cast.png'),Buffer.from(mobileShot.data,'base64'));
 await send('Emulation.setDeviceMetricsOverride',{width:1280,height:720,deviceScaleFactor:1,mobile:false});
 await send('Emulation.setUserAgentOverride',{userAgent:''});
 await send('Page.navigate',{url:start+'tv.html#live?channel=ard'});
 await wait('document.body.classList.contains("tv-mode")&&document.activeElement?.matches(".player-actions [data-attempt]")');
 assert(await ev('document.querySelector("#player-status").textContent.includes("Das Erste") && !document.querySelector("#device-panel")'));
 await send('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowRight',windowsVirtualKeyCode:39});
 await send('Input.dispatchKeyEvent',{type:'keyUp',key:'ArrowRight',windowsVirtualKeyCode:39});
 assert(await ev('document.activeElement.matches("#channel-list-panel [data-channel]")'));
 await send('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowLeft',windowsVirtualKeyCode:37});
 await send('Input.dispatchKeyEvent',{type:'keyUp',key:'ArrowLeft',windowsVirtualKeyCode:37});
 assert(await ev('document.activeElement.matches(".player-actions [data-attempt]")'));
 const tvShot=await send('Page.captureScreenshot',{format:'png'}); await fs.writeFile(path.resolve('..','TV Hub TV Mode.png'),Buffer.from(tvShot.data,'base64'));
 await ev('document.activeElement.click()');
 if(process.env.TVH_VERIFY_LIVE==='1'){try{await wait(`document.querySelector('#player-status')?.textContent.startsWith('Signal decoded') && document.querySelector('video').videoWidth>0`,45000);}catch(e){throw Error(await ev('document.querySelector("#player-status")?.textContent')||e.message)}}else await wait(`document.querySelector('#player-status')?.textContent.includes('Connecting')||document.querySelector('video')?.currentSrc`);
 assert.deepEqual(errors,[]);
 console.log('PASS: Chrome mobile and desktop Cast controls with simulated receiver; no-device fallback, TV remote arrow navigation and ARD Play action.');
}finally{ws?.close();proc.kill();server.close();await sleep(800);if(path.dirname(path.resolve(profile))===path.resolve(os.tmpdir())&&path.basename(profile).startsWith('tvhub-cast-'))await fs.rm(profile,{recursive:true,force:true,maxRetries:4,retryDelay:200}).catch(()=>{});}

