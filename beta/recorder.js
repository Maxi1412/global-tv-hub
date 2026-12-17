(() => {
'use strict';
const TEST='tvhub-recording-live-test', DB='global-tv-hub-beta-recordings-v1', KEY='gtvh-beta-recording-jobs-v1';
const MAX=128*1024*1024, LATE=15_000;
const fmt=t=>new Date(t).toLocaleString();
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]').slice(-80);}catch{return [];}};
let jobs=read(), active=null, screenLock=null, keepAwake=false, modal=null, playbackUrl=null;
let appContext=()=>null, tune=()=>false, hiddenSince=document.hidden?Date.now():null;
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
function gate(sel){
 return !supported()?'Recording is unavailable in this browser.':!sel?'Open a channel to record.':sel.restriction||(!sel.playing?'Press Play, then wait for the direct feed to start.':'');
}
function paintStatus(redraw=false){
 const recent=jobs[jobs.length-1];
 const summary=active?'Recording '+active.job.name+' • '+Math.max(0,Math.ceil((active.job.end-Date.now())/1000))+'s remaining':
  [recent&&recent.state!=='Scheduled'?recent.name+' · '+recent.state+(recent.note?' · '+recent.note:''):'',jobs.filter(j=>j.state==='Scheduled').length+' scheduled'].filter(Boolean).join(' · ');
 for(const n of document.querySelectorAll('.beta-rec-status'))if(n.textContent!==summary)n.textContent=summary;
 const restriction=gate(appContext());
 for(const area of document.querySelectorAll('.beta-rec-player')){
  area.querySelector('[data-beta-rec=now]').disabled=!!restriction||!!active;
  area.querySelector('[data-beta-rec=timer]').disabled=!!restriction;
  area.querySelector('[data-beta-rec=stop]').hidden=!active;
  const n=area.querySelector('.beta-rec-reason');if(n.textContent!==restriction)n.textContent=restriction;
  const submit=area.querySelector('.beta-rec-form button[type=submit]');if(submit)submit.disabled=!!restriction;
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
function mediaOptions(input,video){
 const mimeType=mediaType(), track=input.stream.getVideoTracks()[0]?.getSettings?.()||{};
 const {width=video?.videoWidth||0,height=video?.videoHeight||0,frameRate=30}=track;
 // Preserve incoming dimensions; prefer enough encoder bits per source pixel.
 // Browser may choose a different actual bitrate; never imply lossless.
 const pixels=width*height;
 const videoBitsPerSecond=pixels?Math.max(1_200_000,Math.min(16_000_000,Math.round(pixels*Math.max(24,Math.min(60,frameRate))*.14))):4_000_000;
 return { ...(mimeType?{mimeType}:{}), videoBitsPerSecond, audioBitsPerSecond:160_000 };
}
function mediaType(){return ['video/webm;codecs=vp8,opus','video/webm','video/mp4'].find(x=>MediaRecorder.isTypeSupported(x));}
function begin(job){
 if(!supported())return update(job,'Failed','Recording is unavailable in this browser.');
 if(active)return update(job,'Missed','Another recording was running.');
 // Preserve valid rec2 jobs; refuse only an older explicitly disallowed entry.
 if(job.allowed===false)return update(job,'Failed','This timer was not authorized.');
 if(job.kind==='timer'&&job.id!==TEST){
  const cur=appContext();
  if(!cur||cur.id!==job.id||!cur.playing||sourceId(cur.source)!==job.sourceId)
   return update(job,'Missed','The selected feed wasn’t playing in this visible beta.');
 }
 if(document.hidden)return update(job,'Missed','TV Hub was not visible at the scheduled time.');
 let input;
 try{
  input=getCapture(job);const video=appContext()?.video, options=mediaOptions(input,video),rec=new MediaRecorder(input.stream,options);
  const settings=input.stream.getVideoTracks()[0]?.getSettings?.()||{};
  job.width=settings.width||video?.videoWidth||0;job.height=settings.height||video?.videoHeight||0;
  const run={job,rec,input,chunks:[],bytes:0,failure:'',limit:false};active=run;
  rec.ondataavailable=e=>{if(e.data.size){run.chunks.push(e.data);run.bytes+=e.data.size;if(run.bytes>=MAX){run.limit=true;finish();}}};
  rec.onerror=()=>{run.failure='Browser refused or interrupted capture.';finish();};
  rec.onstop=async()=>{
   input.release();if(active===run)active=null;
   if(run.failure||!run.bytes)return update(job,'Failed',run.failure||'No playable media was captured.');
   try{const b=new Blob(run.chunks,{type:rec.mimeType||'video/webm'});await blobs('put',job.key,b);
    job.mime=b.type;job.size=b.size;job.captured=Math.max(0,Date.now()-job.started);update(job,'Saved',run.limit?'Stopped at the browser recording size limit.':run.note||'');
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
  else if(!cur||cur.id!==active.job.id||sourceId(cur.source)!==active.job.sourceId||cur.video?.paused){active.note='Stopped when playback changed or paused.';finish();}
 }
 if(active&&Date.now()>=active.job.end)finish();
 for(const j of jobs){if(j.state!=='Scheduled'||j.start>Date.now())continue;
  if(document.hidden){update(j,'Missed','TV Hub was not visible at the scheduled time.');continue;}
  if(j.end-Date.now()<2000||Date.now()-j.start>LATE){update(j,'Missed',j.tuning?'The exact feed did not start in time. Open the channel and press Play before the timer.':'TV Hub was not ready at the scheduled start.');continue;}
  if(j.autoTune&&j.id!==TEST&&!active){
   const cur=appContext();
   if(cur?.playing&&(cur.id!==j.id||sourceId(cur.source)!==j.sourceId)){update(j,'Missed','Another feed was playing; TV Hub did not interrupt it.');continue;}
   if(!cur?.playing){
    if(j.tuning&&cur?.restriction){update(j,'Missed',cur.restriction);continue;}
    if(j.tuning&&cur?.id!==j.id){update(j,'Missed','You left the selected channel while it was connecting.');continue;}
    if(!j.tuning){
     j.tuning=true;
     if(!tune(j.id,url=>sourceId(url)===j.sourceId)){update(j,'Missed','The matching authorized feed is no longer available, or another player is open.');}
    }
    continue;
   }
  }
  begin(j);
 }
 paintStatus();
}
function create(selection,start,seconds,allowed,kind,autoTune=false){
 if(!allowed||!Number.isFinite(start)||!Number.isInteger(seconds)||seconds<5||seconds>7200)throw new Error('Choose a valid start and a duration between 5 and 7,200 seconds.');
 const end=start+seconds*1000;
 if(jobs.some(j=>['Scheduled','Recording'].includes(j.state)&&start<j.end&&end>j.start))throw new Error('Another recording overlaps this time.');
 const j={key:crypto.randomUUID?.()||String(Date.now()),id:selection.id,name:selection.name,sourceId:sourceId(selection.source),start,end,allowed,kind,autoTune,state:'Scheduled',note:''};
 jobs.push(j);persist();if(kind==='now')begin(j);return j;
}
function whenLocal(t){const date=new Date(t-dateOffset(t));return date.toISOString().slice(0,19);}
function dateOffset(t){return new Date(t).getTimezoneOffset()*60_000;}
function inlineAction(b,mode){
 const area=b.closest('.beta-rec-player'), slot=area?.querySelector('.beta-rec-inline'), sel=appContext();
 if(!slot||gate(sel))return;
 if(mode==='now'){
  slot.replaceChildren();
  try{
   const now=Date.now(), next=Math.min(Infinity,...jobs.filter(j=>j.state==='Scheduled'&&j.start>now).map(j=>j.start));
   const duration=Math.min(sel.own?10:7200,Math.floor((next-now)/1000));
   if(duration<5)throw new Error('A timer starts in less than five seconds.');
   create(sel,now,duration,true,'now');
  }
  catch(ex){slot.append(el('p',{className:'beta-rec-error',role:'status'},ex.message));}
  return;
 }
 if(slot.querySelector('form')){slot.replaceChildren();return;}
 slot.replaceChildren();
 const form=el('form',{className:'beta-rec-form'});
 const seconds=el('input',{type:'number',min:5,max:7200,value:sel.own?'10':'60',required:true});
 const dl=el('label',{},'Duration in seconds');dl.append(seconds);
 const start=el('input',{type:'datetime-local',step:1,required:true,value:whenLocal(Date.now()+60_000)});
 const sl=el('label',{},'Start date and local time');sl.append(start);
 const auto=el('input',{type:'checkbox'}), al=el('label',{},'Open this exact feed at the timer start if nothing is playing');
 al.prepend(auto);
 const err=el('p',{className:'beta-rec-error',role:'status'});
 const submit=el('button',{type:'submit',className:'btn small primary'},'Save timer');
 form.append(el('p',{},'Keep this beta visible and unlocked.'+(sel.own?'':' Leave the same feed playing, or choose auto-tune.')),sl,dl,...(sel.own?[]:[al]),submit,button('Cancel',()=>slot.replaceChildren()),err);
 if(navigator.wakeLock){const awake=button(screenLock&&!screenLock.released?'Screen awake · Turn off':'Keep screen awake for timers',async()=>{if(!keepAwake||!screenLock){keepAwake=true;await wake();}else await toggleAwake();awake.textContent=screenLock&&!screenLock.released?'Screen awake · Turn off':keepAwake?'Screen wake failed · Retry':'Keep screen awake for timers';});form.append(awake);}
 slot.append(form);
 form.onsubmit=e=>{e.preventDefault();try{
  const time=new Date(start.value).getTime(), current=appContext(), reason=gate(current);
  if(!Number.isFinite(time)||time<=Date.now()+1000)throw new Error('Choose a time in the future.');
  if(reason)throw new Error(reason);
  if(current.id!==sel.id||sourceId(current.source)!==sourceId(sel.source))throw new Error('The active feed changed. Open the timer again for this feed.');
  create(current,time,Number(seconds.value),true,'timer',auto.checked);
  slot.replaceChildren(el('p',{role:'status'},'Timer saved for '+fmt(time)+'.'));
  paintStatus();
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
  const row=el('div',{className:'beta-rec-row'});row.append(el('strong',{},j.name+' · '+j.state),el('p',{},fmt(j.start)+(j.width&&j.height?' · '+j.width+'×'+j.height+' at start':'')+(j.note?' · '+j.note:'')));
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
 const escape=t=>t.replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
 const reason=gate(sel), disabled=reason?' disabled':'';
 return '<section class="beta-rec-player"><div class="beta-rec-bar"><small class="beta-rec-revision">Web recording quality/timer test</small><span class="beta-rec-status" aria-live="polite"></span> <button class="btn small" type="button" data-beta-rec="now"'+disabled+'>● Record now</button><button class="btn small" type="button" data-beta-rec="timer"'+disabled+'>Schedule recording</button><button class="btn small" type="button" data-beta-rec="stop" hidden>Stop &amp; save</button><button class="btn small" type="button" data-beta-rec="library">My Recordings</button></div><p class="beta-rec-reason small-text">'+escape(reason)+'</p><p class="small-text">Only record sources you’re allowed to record. Captures use the playing feed’s resolution. Stop &amp; save ends a recording; HD can reach the 128 MB limit well before 2 hours.</p><div class="beta-rec-inline"></div></section>';
}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-beta-rec]');if(!b||b.disabled)return;const mode=b.dataset.betaRec;if(mode==='library')return library();if(mode==='stop')return finish();inlineAction(b,mode);});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){hiddenSince=Date.now();if(active){active.note='Stopped when TV Hub went to the background.';finish();}return;}
 if(hiddenSince!==null){
  const now=Date.now();
  for(const j of jobs)if(j.state==='Scheduled'&&j.start>=hiddenSince&&j.start<=now)update(j,'Missed','TV Hub was not visible at the scheduled time.');
  hiddenSince=null;
 }
 wake();tick();
});
window.addEventListener('pagehide',()=>{if(active)finish();});
for(const j of jobs)if(j.state==='Recording')update(j,'Failed','Browser closed before the recording could finish.');
setInterval(tick,500);
window.TVH_BETA_REC = Object.freeze({TEST,markup,playTestVideo,setContext(f){appContext=f;},setTune(f){tune=f;},refresh:paintStatus,stopWatching(){if(active&&active.job.id!==TEST)finish();}});
})();
