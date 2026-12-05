/* Deterministic regression checks for live UI updates and diagnostic freshness. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const saved={};
function boot(){
  const timers=new Map(), scripts=[]; let timerID=0;
  const nodes={};
  let fullRenders=0;
  const app={callbacks:{},addEventListener(type,callback){this.callbacks[type]=callback;}};
  Object.defineProperty(app,'innerHTML',{get(){return this.markup||'';},set(value){this.markup=value;fullRenders++;}});
  nodes.app=app;
  const location={hash:'#live',protocol:'file:',hostname:''};
  const window={location,history:{replaceState(_a,_b,hash){location.hash=hash;}},scrollTo(){},addEventListener(){},open(){}};
  const sandbox={window,document:{getElementById(id){return nodes[id]||null;},querySelectorAll(){return [];},createElement(){return {remove(){this.removed=true;}};},head:{appendChild(script){scripts.push(script);}}},location,
    localStorage:{getItem(key){return saved[key]??null;},setItem(key,value){saved[key]=value;}},
    navigator:{},setTimeout(fn,ms){const id=++timerID;timers.set(id,{fn,ms});return id;},clearTimeout(id){timers.delete(id);},URL,Blob,Date,Math};
  vm.runInNewContext(fs.readFileSync(path.join(root,'data.js'),'utf8'),sandbox);
  // Test-only instrumentation in memory; no production test hooks are exposed.
  const source=fs.readFileSync(path.join(root,'app.js'),'utf8').replace(/\}\)\(\);\s*$/,
    "window.__playerTest={state,lookup,recordHealth,catalogueStatus,statusText,render,stopPlayback,attemptPlayback,setHls(value){activeHls=value;},token(){return playToken;}};})();");
  vm.runInNewContext(source,sandbox);
  return {nodes,app,window,timers,scripts,api:window.__playerTest,renderCount(){return fullRenders;},
    click(name,value){app.callbacks.click({target:{closest(){return {dataset:{[name]:value}};}}});}};
}
const test=boot();
const ard=test.api.lookup('ard');
let destroyed=0,paused=0,loaded=0;
const video={pause(){paused++;},load(){loaded++;},removeAttribute(){},classList:{remove(){}}};
test.nodes['player-container']={};
test.nodes['stream-video']=video;
test.nodes['channel-list-panel']={innerHTML:''};
test.api.setHls({destroy(){destroyed++;}});
test.api.recordHealth('ard',{label:'Test feed'},'Signal decoded','1920×1080');
assert.match(test.api.catalogueStatus(ard),/^Signal decoded now/,'only the current active session may say now');
const renderCount=test.renderCount(),token=test.api.token();
for(const filter of ['Configured players','German','News','All']){
  test.click('filter',filter);
  assert.equal(test.renderCount(),renderCount,'channel filters must not replace the app/player DOM');
  assert.equal(test.api.token(),token,'filtering must not restart playback');
  assert.equal(destroyed,0,'filtering must not destroy the live HLS instance');
  assert.equal(paused,0,'filtering must not pause the live video');
  assert.ok(test.nodes['channel-list-panel'].innerHTML.includes('All Channels'),'channel list updates in place');
}
test.click('fav','ard');
test.click('fav','ard');
test.click('guideDay','1');
assert.equal(test.renderCount(),renderCount,'live favourites and guide-day changes must not rebuild the player');
assert.equal(test.nodes['stream-video'],video,'the same connected media element is retained');
test.api.render();
assert.equal(destroyed,1,'an unavoidable full render destroys the old HLS before replacing DOM');
assert.equal(paused,1,'an unavoidable full render stops the old video');
assert.equal(loaded,1,'the old media source is unloaded');
assert.match(test.api.catalogueStatus(ard),/^Previously decoded/,'stopped playback is not labelled now');
assert.equal(test.api.statusText(ard),'PREVIOUSLY DECODED');
test.api.recordHealth('ard',{label:'Test feed'},'Programme blocked','Viewer reported rights notice');
assert.match(test.api.catalogueStatus(ard),/^Programme blocked now/);
test.api.stopPlayback();
assert.match(test.api.catalogueStatus(ard),/^Previously reported programme blocked/);
const reload=boot();
assert.match(reload.api.catalogueStatus(reload.api.lookup('ard')),/^Previously reported programme blocked/,'saved rights reports remain dated history after reload');
saved['gtvh-streamHealth']=JSON.stringify({ard:{status:'Signal decoded',detail:'1920×1080',at:'2026-10-23T00:00:00Z'}});
const later=boot();
assert.match(later.api.catalogueStatus(later.api.lookup('ard')),/^Previously decoded/,'old persisted success must not become current proof');
assert.equal(later.api.statusText(later.api.lookup('ard')),'PREVIOUSLY DECODED');
assert.ok(saved['gtvh-favorites'],'existing local storage keys are preserved');
console.log('PASS — live filters/favourites/guide updates preserve media; full renders clean up HLS; saved signal and rights diagnostics never claim current playback.');

async function coldStart(){
 const t=boot();
 const events={};
 const v={paused:false,videoWidth:1024,currentTime:0,pause(){},load(){},removeAttribute(){},canPlayType(){return '';},classList:{add(){},remove(){}},
  addEventListener(name,fn){events[name]=fn;},removeEventListener(name){delete events[name];}};
 t.nodes['stream-video']=v;
 t.api.attemptPlayback();
 function timer(ms){return [...t.timers.entries()].find(([,e])=>e.ms===ms);}
 assert.ok(timer(12000),'CDN has its own deadline');
 assert.equal(timer(18000),undefined,'channel deadline must wait for the engine');
 const [id,expired]=timer(12000);t.timers.delete(id);expired.fn();
 assert.equal(t.scripts.length,2,'stalled first CDN falls back');
 assert.equal(t.scripts[0].removed,true);
 class FakeHls{static isSupported(){return true;}static Events={MEDIA_ATTACHED:'attach',MANIFEST_PARSED:'manifest',ERROR:'error'};on(){} attachMedia(){} destroy(){}}
 t.window.Hls=FakeHls;t.scripts[1].onload();
 await Promise.resolve();await Promise.resolve();await Promise.resolve();
 assert.ok(timer(18000),'channel gets full buffering time after engine loads');
 events.playing();assert.ok(timer(6000),'late first frame has time to prove advancement');
 assert.equal(timer(18000),undefined);
 v.currentTime=1;events.timeupdate();v.currentTime=3;events.timeupdate();
 assert.equal(timer(6000),undefined,'advancing picture cancels confirmation deadline');
}
coldStart().catch(err=>{console.error(err);process.exitCode=1;});
