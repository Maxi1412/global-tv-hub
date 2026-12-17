(() => {
'use strict';
const TEST='tvhub-recording-live-test', DB='global-tv-hub-beta-recordings-v1', KEY='gtvh-beta-recording-jobs-v1';
const MAX=128*1024*1024, LATE=15_000;
const fmt=t=>new Date(t).toLocaleString();
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]').slice(-80);}catch{return [];}};
let jobs=read(), active=null, screenLock=null, keepAwake=false, modal=null, playbackUrl=null;
let appContext=()=>null;
const supported=()=>typeof MediaRecorder==='function'&&Boolean(window.indexedDB);
function persist(){try{localStorage.setItem(KEY,JSON.stringify(jobs.slice(-80)));}catch{}}
function db(){
 return new Promise((ok,fail)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('recordings');r.onsuccess=()=>ok(r.result);r.onerror=()=>fail(r.error);});
}
async function blobs(kind,id,value){
 let d=await db();try{return await new Promise((ok,fail)=>{const t=d.transaction('recordings',kind==='get'?'readonly':'readwrite'),s=t.objectStore('recordings');const r=kind==='get'?s.get(id):kind==='put'?s.put(value,id):s.delete(id);t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>fail(t.error);});}finally{d.close();}
}
function el(tag, props={}, text=''){const e=document.createElement(tag);Object.assign(e,props);if(text)e.textContent=text;return e;}
function button(text, fn){const b=el('button',{type:'button',className:'btn small'},text);b.onclick=fn;return b;}
function update(job,state,note=''){Object.assign(job,{state,note});persist();paintStatus(true);}
function paintStatus(redraw=false){
 for(const n of document.querySelectorAll('.beta-rec-status')){
  n.textContent=active?'Recording '+active.job.name+' • '+Math.max(0,Math.ceil((active.job.end-Date.now())/1000))+'s remaining':jobs.filter(j=>j.state==='Scheduled').length+' scheduled';
 }
 if(redraw&&modal?.open&&modal.dataset.view==='library'&&!modal.querySelector('video'))libraryBody(modal);
}
function closeVideo(){if(playbackUrl){URL.revokeObjectURL(playbackUrl);playbackUrl=null;}}
function panel(title,view){
 if(modal?.open)modal.close();closeVideo();
 const d=el('dialog',{className:'beta-rec-dialog'});d.dataset.view=view;
 const head=el('div',{className:'beta-rec-head'});head.append(el('h2',{},title),button('Close',()=>d.close()));d.append(head);
 d.addEventListener('close',()=>{closeVideo();d.remove();if(modal===d)modal=null;});
 document.body.append(d);d.showModal();modal=d;return d;
}
function makeSignal(withSound=true){
 const canvas=el('canvas',{width:480,height:270}),ctx=canvas.getContext('2d',{alpha:false});
 function draw(){
  const now=new Date(),ms=now.getTime();
  ctx.fillStyle='#061730';ctx.fillRect(0,0,480,270);ctx.fillStyle='#1da6ec';ctx.fillRect(0,0,480,8);
  ctx.font='bold 34px system-ui';ctx.fillStyle='#eef8ff';ctx.fillText('TV Hub Live Test',25,70);
  ctx.font='22px monospace';ctx.fillText(now.toISOString(),25,118);
  ctx.font='16px system-ui';ctx.fillText('App-owned live signal · Recording permitted',25,149);
  ctx.fillStyle='#193c62';ctx.fillRect(25,198,430,10);ctx.fillStyle='#32d8ff';ctx.fillRect(25,198,430*(ms%10000)/10000,10);
  ctx.fillStyle='#becfe0';ctx.fillText('The clock is live, not a saved test clip.',25,235);
 }
 draw();const clock=setInterval(draw,1000/15),stream=canvas.captureStream(15);let audio;
 if(withSound&&typeof AudioContext==='function'){try{
  audio=new AudioContext();const dest=audio.createMediaStreamDestination(),osc=audio.createOscillator(),gain=audio.createGain();
  osc.frequency.value=520;gain.gain.value=.035;osc.connect(gain);gain.connect(dest);osc.start();
  for(const t of dest.stream.getAudioTracks())stream.addTrack(t);
  audio.resume().catch(()=>{});
 }catch{}}
 return {stream,release(){clearInterval(clock);for(const t of stream.getTracks())t.stop();if(audio)audio.close().catch(()=>{});}};
}
function playTestVideo(video){
 const demo=makeSignal(false);
 video.muted=true;video.srcObject=demo.stream;video.classList.add('active');video.play().catch(()=>{});
 return ()=>{video.srcObject=null;demo.release();};
}
function sourceId(url){
 // A local comparison marker only: bearer URLs are never stored in recording metadata.
 let hash=2166136261;for(const c of String(url||'')){hash=Math.imul(hash^c.charCodeAt(0),16777619);}return (hash>>>0).toString(16);
}
function getCapture(job){
 if(job.id===TEST)return makeSignal(job.kind==='now');
 const live=appContext();
 if(live?.restriction)throw new Error(live.restriction);
 if(!live||live.id!==job.id||!live.eligible||!live.playing||sourceId(live.source)!==job.sourceId||!live.video)
  throw new Error('Keep the same permitted channel feed playing in this visible beta at the scheduled time.');
 const capture=live.video.captureStream||live.video.mozCaptureStream;
 if(!capture)throw new Error('This browser cannot capture its channel player.');
 const from=capture.call(live.video),tracks=from.getTracks();if(!tracks.some(t=>t.kind==='video'&&t.readyState==='live'))throw new Error('This source does not expose a recordable picture.');
 const stream=new MediaStream(tracks.map(t=>t.clone()));
 return {stream,release(){for(const t of stream.getTracks())t.stop();}};
}
function mediaType(){return ['video/webm;codecs=vp8,opus','video/webm','video/mp4'].find(x=>MediaRecorder.isTypeSupported(x));}
function begin(job){
 if(!supported())return update(job,'Failed','Recording is unavailable in this browser.');
 if(active)return update(job,'Missed','Another recording was running.');
 if(!job.allowed)return update(job,'Failed','Recording permission was not confirmed.');
 if(document.hidden)return update(job,'Missed','TV Hub was not visible at the scheduled time.');
 let input;
 try{
  input=getCapture(job);const mimeType=mediaType(),rec=new MediaRecorder(input.stream,mimeType?{mimeType}:{});
  const run={job,rec,input,chunks:[],bytes:0,failure:'',limit:false};active=run;
  rec.ondataavailable=e=>{if(e.data.size){run.chunks.push(e.data);run.bytes+=e.data.size;if(run.bytes>=MAX){run.limit=true;finish();}}};
  rec.onerror=()=>{run.failure='Browser refused or interrupted capture.';finish();};
  rec.onstop=async()=>{
   input.release();if(active===run)active=null;
   if(run.failure||!run.bytes)return update(job,'Failed',run.failure||'No playable media was captured.');
   try{const b=new Blob(run.chunks,{type:rec.mimeType||'video/webm'});await blobs('put',job.key,b);
    job.mime=b.type;job.size=b.size;job.captured=Math.max(0,Date.now()-job.started);update(job,'Saved',run.limit?'Stopped at the browser recording size limit.':'');
   }catch{update(job,'Failed','Browser storage is full or unavailable.');}
  };
  rec.start(500);job.started=Date.now();update(job,'Recording');
  run.expiry=setTimeout(finish,Math.max(1,job.end-Date.now()));
 }catch(e){if(input)input.release();active=null;update(job,'Failed',e.message||'This source could not be captured.');}
}
function finish(){
 if(!active)return;
 const r=active;clearTimeout(r.expiry);if(r.rec.state!=='inactive')r.rec.stop();
}
function tick(){
 if(active&&active.job.id!==TEST){
  const cur=appContext();
  if(cur?.restriction){active.failure=cur.restriction;finish();}
  else if(!cur||cur.id!==active.job.id||sourceId(cur.source)!==active.job.sourceId)finish();
 }
 if(active&&Date.now()>=active.job.end)finish();
 for(const j of jobs){if(j.state!=='Scheduled'||j.start>Date.now())continue;
  if(Date.now()>j.end||Date.now()-j.start>LATE)update(j,'Missed','TV Hub was not ready at the scheduled start.');
  else begin(j);
 }
 paintStatus();
}
function create(selection,start,seconds,allowed,kind){
 if(!allowed||!Number.isFinite(start)||!Number.isInteger(seconds)||seconds<5||seconds>7200)throw new Error('Choose a valid start and a duration between 5 and 7,200 seconds.');
 const end=start+seconds*1000;
 if(jobs.some(j=>['Scheduled','Recording'].includes(j.state)&&start<j.end&&end>j.start))throw new Error('Another recording overlaps this time.');
 const j={key:crypto.randomUUID?.()||String(Date.now()),id:selection.id,name:selection.name,sourceId:sourceId(selection.source),start,end,allowed,kind,state:'Scheduled',note:''};
 jobs.push(j);persist();if(kind==='now')begin(j);return j;
}
function whenLocal(t){const date=new Date(t-dateOffset(t));return date.toISOString().slice(0,19);}
function dateOffset(t){return new Date(t).getTimezoneOffset()*60_000;}
function action(sel,kind){
 const d=panel((kind==='now'?'Record now: ':'Schedule: ')+sel.name,'form');
 const form=el('form',{className:'beta-rec-form'}),message=el('p',{},'Keep this beta visible and unlocked. Browser recordings and timers may pause or miss their start when the app is hidden, closed, or the phone is locked.');
 const seconds=el('input',{type:'number',min:5,max:7200,value:sel.id===TEST?'10':'60',required:true});
 const dl=el('label',{},'Duration in seconds');dl.append(seconds);
 const start=el('input',{type:'datetime-local',step:1,required:kind==='timer',value:whenLocal(Date.now()+60_000)});
 const sl=el('label',{},'Start date and local time');sl.append(start);
 const perm=el('input',{type:'checkbox',required:sel.id!==TEST});
 const pl=el('label',{},' I have permission to make a local recording of this exact feed.');pl.prepend(perm);
 const blocked=!supported()?'Recording is unavailable in this browser.':sel.restriction||'';
 form.append(message);
 if(blocked)form.append(el('p',{className:'beta-rec-error',role:'status'},blocked));
 else if(!sel.own)form.append(el('p',{},'Play this exact channel feed before saving. For a timer, keep it playing in this visible beta at the scheduled start.'));
 if(kind==='timer')form.append(sl);
 form.append(dl);if(sel.id!==TEST)form.append(pl);
 const submit=el('button',{type:'submit',className:'btn small primary'},kind==='now'?'Start recording':'Save timer'), err=el('p',{className:'beta-rec-error',role:'status'});
 submit.disabled=!!blocked;form.append(submit,err);d.append(form);
 form.onsubmit=e=>{e.preventDefault();try{
  const time=kind==='now'?Date.now():new Date(start.value).getTime();
  if(kind==='timer'&&time<=Date.now()+1000)throw new Error('Choose a time in the future.');
  const current=appContext();
  if(!current||current.id!==sel.id)throw new Error('Return to the selected channel and open these controls again.');
  if(current.restriction)throw new Error(current.restriction);
  if(!current.playing)throw new Error('Press Play on this channel first. Then try again.');
  if(!current.own&&sel.source&&current.source!==sel.source)throw new Error('The active feed changed. Open the recording controls again for this feed.');
  create(current,time,Number(seconds.value),current.id===TEST||perm.checked,kind);
  d.close();library();
 }catch(ex){err.textContent=ex.message;}};
}
async function wake(){
 if(!keepAwake||document.hidden||!navigator.wakeLock)return;
 try{screenLock=await navigator.wakeLock.request('screen');screenLock.addEventListener('release',()=>{screenLock=null;paintStatus(true);});}catch{screenLock=null;}
 paintStatus(true);
}
async function toggleAwake(){keepAwake=!keepAwake;if(!keepAwake&&screenLock){await screenLock.release();screenLock=null;}else await wake();paintStatus(true);}
function library(){libraryBody(panel('My Recordings','library'));}
function libraryBody(d){
 const old=d.querySelector('.beta-rec-list');if(old)old.remove();
 const box=el('section',{className:'beta-rec-list'});
 box.append(el('p',{},'Keep this page visible and the phone awake. Files stay in this browser. The owned test channel has a live clock; scheduled test captures are silent when sound cannot be started without a gesture.'));
 if(navigator.wakeLock){box.append(button(keepAwake?'Turn off Keep screen awake':'Keep screen awake for timers',toggleAwake),el('p',{},screenLock&&!screenLock.released?'Screen Wake Lock active.':'Screen Wake Lock not active.'));}
 if(!jobs.length)box.append(el('p',{},'No recordings or timers yet.'));
 for(const j of [...jobs].reverse()){
  const row=el('div',{className:'beta-rec-row'});row.append(el('strong',{},j.name+' · '+j.state),el('p',{},fmt(j.start)+(j.note?' · '+j.note:'')));
  if(j.state==='Recording'&&active?.job.key===j.key)row.append(button('Stop & save',finish));
  if(j.state==='Scheduled')row.append(button('Cancel timer',()=>update(j,'Cancelled')));
  if(j.state==='Saved')row.append(button('Play recording',async()=>{
   try{const b=await blobs('get',j.key);if(!b)throw Error('Recording unavailable in this browser storage.');
    closeVideo();playbackUrl=URL.createObjectURL(b);const previous=box.querySelector('video');if(previous)previous.remove();
    const v=el('video',{controls:true,playsInline:true,src:playbackUrl});box.append(v);v.play().catch(()=>{});
   }catch(e){update(j,'Failed',e.message);}
  }));
  box.append(row);
 }
 d.append(box);
}
function markup(sel){
 const reason=sel?.restriction||(!supported()?'Recording is unavailable in this browser.':'');
 const note=reason?'<p class="small-text">'+reason.replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))+'</p>':'';
 return '<div class="beta-rec-bar"><small class="beta-rec-revision">Web recording beta 2</small><span class="beta-rec-status" aria-live="polite"></span> <button class="btn small" type="button" data-beta-rec="now">● Record now</button><button class="btn small" type="button" data-beta-rec="timer">Schedule recording</button>'+note+'<button class="btn small" type="button" data-beta-rec="library">My Recordings</button></div>';
}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-beta-rec]');if(!b)return;const mode=b.dataset.betaRec;if(mode==='library')return library();const sel=appContext();if(sel)action(sel,mode);});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(active)finish();}else{wake();tick();}});
window.addEventListener('pagehide',()=>{if(active)finish();});
for(const j of jobs)if(j.state==='Recording')update(j,'Failed','Browser closed before the recording could finish.');
setInterval(tick,500);
window.TVH_BETA_REC = Object.freeze({TEST,markup,playTestVideo,setContext(f){appContext=f;},refresh:paintStatus,stopWatching(){if(active&&active.job.id!==TEST)finish();}});
})();
