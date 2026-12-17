(() => {
'use strict';
const app = document.getElementById('app');
const catalog = window.TV_DATA;
const tvMode=document.body?.classList?.contains('tv-mode')===true;
const betaRec=tvMode?null:window.TVH_BETA_REC;
const testStation=betaRec?{id:betaRec.TEST,name:'TV Hub Live Test',short:'LIVE TEST',category:'Test',genre:'App-owned live recording test',color:'#3767ad',logo:'./assets/icon-192.png',geo:'A live clock generated on this device. Recording is permitted.'}:null;
const fixedChannels=testStation?[testStation,...catalog.channels]:catalog.channels;
const isTest=c=>!!testStation&&c.id===testStation.id;
const sports = catalog.sports;
const APP_VERSION='0.17.23';
const ICONS={
  home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  tv:'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="m8 2 4 3 4-3M8 22h8"/>',
  trophy:'<path d="M8 21h8M12 17v4M7 3h10v7a5 5 0 0 1-10 0zM7 5H4v3a4 4 0 0 0 4 4M17 5h3v3a4 4 0 0 1-4 4"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19 13a7 7 0 0 0 0-2l2-2-2-3-3 1a7 7 0 0 0-2-1l-1-3h-3L9 6a7 7 0 0 0-2 1L4 6 2 9l2 2a7 7 0 0 0 0 2l-2 2 2 3 3-1a7 7 0 0 0 2 1l1 3h3l1-3a7 7 0 0 0 2-1l3 1 2-3z"/>',
  play:'<path d="m7 4 13 8-13 8z"/>',
  chevron:'<path d="m9 5 7 7-7 7"/>',
  external:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M20 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h6"/>',
  star:'<path d="m12 2 3.2 6.6 7.3 1-5.3 5.1 1.2 7.3L12 18.6 5.6 22l1.2-7.3-5.3-5.1 7.3-1z"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  copy:'<rect x="7" y="7" width="14" height="14" rx="2"/><path d="M17 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h2"/>',
  download:'<path d="M12 3v13m-5-5 5 5 5-5M4 18v3h16v-3"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a16 16 0 0 0 0 18M12 3a16 16 0 0 1 0 18"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7h.01"/>',
  arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
  close:'<path d="M5 5l14 14M19 5 5 19"/>'
};
const icon = (name) => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]||ICONS.info}</svg>`;
const esc = (v) => String(v??'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl = u => {try{const x=new URL(u);return ['https:','http:'].includes(x.protocol)?x.href:null;}catch{return null;}};
const storage = {
  get(k,def){try{const a=JSON.parse(localStorage.getItem('gtvh-beta-'+k));return a??def;}catch{return def;}},
  set(k,v){try{localStorage.setItem('gtvh-beta-'+k,JSON.stringify(v));}catch{}}
};
const savedCustom=storage.get('custom',[]);
let customChannels=(Array.isArray(savedCustom)?savedCustom:[]).filter(x => x && typeof x.name==='string' && typeof x.id==='string' && safeUrl(x.stream)).slice(0,150);
let channels = [...fixedChannels, ...customChannels];
const savedFavourites=storage.get('favorites',['ard','zdf','arte']);
let fav = new Set((Array.isArray(savedFavourites)?savedFavourites:[]).filter(x=>typeof x==='string').map(x=>x==='sport1free'?'sport1':x));
const savedHistory=storage.get('history',[]);
let recent=(Array.isArray(savedHistory)?savedHistory:[]).filter(x=>typeof x==='string').slice(0,12);
let state={page:'home',selected:'ard',filter:'All',tvFilter:'All TV',sportsFilter:'All Sports',guideFilter:'All',guideDay:0,search:'',playerStatus:'',playerError:false,loading:false};
let activeHls=null;let hlsScriptPromise=null;let toastTimeout=null;let deferredInstall=null;
let playToken=0;let playbackTimer=null;let playerCleanup=null;let startupProgressTimer=null;let activeSourceUrl=null;
// Persisted diagnostics are history, never evidence that a player is active now.
let currentHealth=null;
let epgState={status:'loading',data:null,error:''};
const savedFeeds=storage.get('linkedFeeds',{});
let linkedFeeds=(savedFeeds&&typeof savedFeeds==='object'&&!Array.isArray(savedFeeds))?savedFeeds:{};
const savedLastWorking=storage.get('workingSources',{});
let workingSources=(savedLastWorking&&typeof savedLastWorking==='object'&&!Array.isArray(savedLastWorking))?savedLastWorking:{};
function sourcesFor(c){
 const raw=[];const linked=safeUrl(linkedFeeds[c.id]);
 if(linked)raw.push({url:linked,label:'My authorised source'});
 if(c.stream)raw.push({url:c.stream,label:c.streamLabel||'Primary public feed'});
 if(Array.isArray(c.streams))for(const obj of c.streams)raw.push({url:obj.url,label:obj.label||'Alternative public feed'});
 const seen=new Set();return raw.filter(x=>{const u=safeUrl(x.url);if(!u||seen.has(u))return false;seen.add(u);x.url=u;return true;});
}
function embedFor(c){
 const u=safeUrl(c?.embed);if(!u)return null;
 const host=new URL(u).hostname.toLowerCase();
 return ['www.youtube-nocookie.com','www.youtube.com'].includes(host)||(c.id==='ie-cork-community-tv'&&u==='https://iframe.dacast.com/b/148054/c/521474')||(c.id==='ie-dublin-community-television'&&u==='https://iframe.dacast.com/live/cd894ea7-f644-2c7c-71d8-d90d74a8a9b5/47cfde4b-281f-95a7-09e3-f353130ce3f6')?u:null;
}
function hasInAppSource(c){return isTest(c)|| sourcesFor(c).length>0||!!embedFor(c);}
function sourceCount(){return channels.filter(hasInAppSource).length;}
function hlsChannelCount(){return channels.filter(c=>sourcesFor(c).length>0).length;}
function publishedAudit(c){return catalog.releaseAudit?.[c.id]||catalog.sourceAudit?.[c.id]||null;}
function matchesPublicSource(c,url){return (url==null&&!hasInAppSource(c))||!!url&&(url===c.embed||sourcesFor(c).some(s=>s.url===url));}
function configuredSourceAudit(c){const a=publishedAudit(c);return !a||a.sourceChanged||linkedSource(c.id)||!matchesPublicSource(c,a.sourceUrl)?null:a;}
function verifiedEvidence(c){const a=configuredSourceAudit(c);const v=a?.result==='playback-screened'?a:a?.lastVerified;return v?.resolution&&matchesPublicSource(c,v.sourceUrl)?v:null;}
function auditedPixels(resolution){const m=/^(\d+)×(\d+)$/.exec(resolution||'');return m?m[2]+'p':'';}
function publishedAuditSummary(c){
 const audit=configuredSourceAudit(c);if(!audit)return linkedSource(c.id)||c.category==='Custom'?'Private source. Public playback checks do not apply.':'No playback result recorded for this source.';
 const lead={
  'playback-screened':'Programme picture and sound verified',
  'transport-confirmed':'Video and audio checked; programme not confirmed',
  'browser-video-confirmed':'Moving video checked in the app',
  'picture-confirmed':'Programme picture checked',
  'not-playing':'Did not play in the latest browser check',
  'not-verified':'Playback could not be verified in the latest check',
  'ads-only':'Picture and sound worked; only advertising or a break seen',
  'embed-only':'Official player loaded; live programme not confirmed',
  'no-source':'No supported in-app feed configured',
  'advertising-observed':'Only advertising observed in the picture sample',
  'programme-blackout':'Broadcaster’s rights slate observed',
  'geo-blocked':'Unavailable in the test region'
 }[audit.result]||audit.result;
 const date=(audit.testedAt||catalog.sourceAuditMeta?.testedAt)?.slice(0,10)||'Undated';
 const previous=verifiedEvidence(c);
 const prior=previous&&previous!==audit?` Previously verified: ${previous.resolution} on ${previous.testedAt.slice(0,10)}.`:'';
 return `${date} · ${lead}${audit.resolution?' · '+audit.resolution:''}. ${audit.note}${prior}`;
}
function channelBadge(c){
 if(isTest(c))return {text:'LIVE TEST',tone:'good',detail:'App-owned, recordable live signal'};
 const local=streamHealth[c.id];const audit=configuredSourceAudit(c);const verified=verifiedEvidence(c);
 if(currentHealthFor(c.id,'Programme blocked'))return {text:'PROGRAMME BLOCKED',tone:'warning',detail:'Rights notice on this device now'};
 if(currentHealthFor(c.id,'Signal decoded')){const size=local?.detail?.match(/\d+×\d+/)?.[0];return {text:'PLAYING'+(size?' · '+auditedPixels(size):''),tone:'good',detail:'Signal advancing on this device'+(size?' · '+size:'')};}
 if(!hasInAppSource(c))return {text:'NO IN-APP FEED',tone:'',detail:'No supported in-app feed'};
 if(local?.status==='Failed'&&state.page==='live'&&state.selected===c.id&&state.playerError)return {text:'RETRY PLAYBACK',tone:'warning',detail:'Playback failed on this device'};
 const pixels=auditedPixels(audit?.resolution);const checked=pixels?' · '+pixels:'';
 if(audit?.result==='programme-blackout')return {text:'RIGHTS NOTICE',tone:'warning',detail:'Rights notice at last programme check'};
 if(['not-playing','not-verified','geo-blocked'].includes(audit?.result))return {text:'CHECK AVAILABILITY',tone:'warning',detail:'Did not play at the latest check'};
 if(verified)return {text:'VERIFIED · '+auditedPixels(verified.resolution),tone:'good',detail:'Verified · '+verified.resolution};
 if(audit?.result==='ads-only')return {text:'SIGNAL CHECKED'+checked,tone:'blue',detail:'Picture and sound checked; only advertising or a break seen'+checked};
 if(audit?.result==='picture-confirmed')return {text:'PICTURE CHECKED'+checked,tone:'blue',detail:'Live picture checked'+checked};
 if(audit?.result==='transport-confirmed')return {text:'SIGNAL CHECKED'+checked,tone:'blue',detail:'Video and audio decoded'+checked};
 if(audit?.result==='browser-video-confirmed')return {text:'VIDEO CHECKED'+checked,tone:'blue',detail:'Moving video decoded in the app'+checked};
 if(embedFor(c))return {text:'OFFICIAL PLAYER',tone:'blue',detail:'Official embedded player'};
 return {text:'PLAY IN APP',tone:'blue',detail:'In-app feed · play to check current availability'};
}
function catalogueStatus(c){return channelBadge(c).detail;}
const healthHistory=storage.get('streamHealth',{});
let streamHealth=(healthHistory&&typeof healthHistory==='object'&&!Array.isArray(healthHistory))?healthHistory:{};
function currentHealthFor(id,status){return state.page==='live'&&state.selected===id&&currentHealth?.channel===id&&currentHealth.status===status;}
function recordHealth(channel,source,status,detail=''){
 const prev=streamHealth[channel]||{};
 const entry={...prev,source:source?source.label:'None',status,detail:String(detail).slice(0,100),at:new Date().toISOString()};
 streamHealth[channel]=entry;
 currentHealth=['Signal decoded','Programme blocked'].includes(status)?{channel,status}:null;
 // Preserve diagnostics locally only; do not upload device URLs or telemetry to GitHub.
 const keys=Object.keys(streamHealth);if(keys.length>100)delete streamHealth[keys[0]];
 storage.set('streamHealth',streamHealth);
 const el=document.getElementById('source-health');if(el)el.textContent=sourceHealthSummary(channel);
 const live=document.getElementById('live-resolution');if(live){const pixels=status==='Signal decoded'?entry.detail.match(/\d+×\d+/)?.[0]:null;live.hidden=!pixels;if(pixels)live.textContent='Current video · '+pixels+' ('+auditedPixels(pixels)+')';}
}
function sourceHealthSummary(id){const r=streamHealth[id];if(!r){const c=lookup(id);return sourcesFor(c).length?'Live resolution appears above the schedule when playback starts.':embedFor(c)?'The official player controls playback quality.':'No in-app playback data.';}const prefix=currentHealthFor(id,r.status)?'This session':'Previous check';return `${prefix} · ${r.status}${r.detail?' · '+r.detail:''}`;}

function linkedSource(id){return !!safeUrl(linkedFeeds[id]);}
function channelLogo(c,variant=''){
 const src=typeof c.logo==='string'&&/^\.\/assets\/logos\/[a-z0-9-]+\.png$/i.test(c.logo)?c.logo:null;
 return `<span class="channel-logo-frame ${src?'has-logo ':''}${esc(variant)}" aria-hidden="true" style="--tile:${esc(c.color||'#34598a')}"><span class="channel-logo-fallback">${esc(c.short||c.name)}</span>${src?`<img class="channel-logo-image" src="${esc(src)}" alt="" loading="lazy" decoding="async" onerror="this.hidden=true;this.parentElement.classList.remove('has-logo')"/>`:''}</span>`;
}

function dayRange(offset=0){const start=new Date();start.setHours(0,0,0,0);start.setDate(start.getDate()+offset);const end=new Date(start);end.setDate(end.getDate()+1);return {start,end};}
function formatTime(value){return new Intl.DateTimeFormat(undefined,{hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(value));}
function formatGuideDate(offset){if(offset===0)return 'Today';if(offset===1)return 'Tomorrow';const {start}=dayRange(offset);return new Intl.DateTimeFormat(undefined,{weekday:'short',day:'numeric',month:'short'}).format(start);}
function epgList(id){const list=epgState.data?.channels?.[id];return Array.isArray(list)?list:[];}
function programmesForDay(id,offset=0){const {start,end}=dayRange(offset);return epgList(id).filter(item=>{const from=new Date(item.start);const to=new Date(item.stop);return from<end&&to>start&&to>from;});}
function programmeNow(id,at=Date.now()){return epgList(id).find(item=>Date.parse(item.start)<=at&&Date.parse(item.stop)>at)||null;}
function upcomingProgrammes(id,current,at=Date.now()){
 const from=Math.max(at,current?Date.parse(current.stop):at);
 return epgList(id).filter(item=>Date.parse(item.start)>=from&&Date.parse(item.start)<at+36*3600000);
}
function formatSlotTime(value,dayOffset=state.guideDay){
 const t=new Date(value), bounds=dayRange(dayOffset), other=+t<+bounds.start||+t>=+bounds.end;
 const day=other?new Intl.DateTimeFormat(undefined,{weekday:'short',day:'numeric',month:'short'}).format(t)+' · ':'';
 return day+formatTime(t);
}
function guideDateTabs(){return `<div class="epg-date-tabs" role="group" aria-label="Choose programme day">${[0,1,2].map(day=>`<button type="button" class="epg-date-tab ${state.guideDay===day?'active':''}" data-guide-day="${day}" aria-pressed="${state.guideDay===day}">${esc(formatGuideDate(day))}</button>`).join('')}</div>`;}
function scheduleAge(id=null){
 const mapping=id&&epgState.data?.mappings?.[id];
 const stamp=mapping?.provider?mapping.generatedAt:epgState.data?.generatedAt;
 const date=stamp?Date.parse(stamp):NaN;
 if(!Number.isFinite(date))return 'Update time unavailable';
 const hours=Math.max(0,Math.floor((Date.now()-date)/3600000));
 return hours<1?'Updated within the hour':hours>=36?`Guide is ${hours}h old`:`Updated ${hours}h ago`;
}
function programmeDescription(item){return item.description||item.subtitle||item.category||'';}
function epgTimeline(items){return `<div class="epg-timeline">${items.map(item=>`<article class="epg-programme"><time datetime="${esc(item.start)}">${esc(formatSlotTime(item.start))}<span>${esc(formatSlotTime(item.stop))}</span></time><span class="epg-line-dot" aria-hidden="true"></span><div><div class="epg-programme-title">${esc(item.title)}</div>${item.subtitle?`<p>${esc(item.subtitle)}</p>`:''}${item.category?`<span class="epg-category">${esc(item.category)}</span>`:''}</div></article>`).join('')}</div>`;}
function channelSchedule(c){
 const title=`${c.name} programme guide`;const mapping=epgState.data?.mappings?.[c.id];
 const source=mapping?(mapping.provider||epgState.data?.provider?.name||'Programme guide'):null;
 let body='';
 if(epgState.status==='loading')body=`<div class="epg-empty epg-loading"><span class="epg-spinner" aria-hidden="true"></span><div><strong>Loading programme times…</strong><p>The player stays available while the guide loads.</p></div></div>`;
 else if(epgState.status==='error')body=`<div class="epg-empty">${icon('info')}<div><strong>Programme guide temporarily unavailable</strong><p>${esc(epgState.error||'The schedule could not be loaded. Playback is unaffected.')}</p></div></div>`;
 else if(!mapping)body=`<div class="epg-empty">${icon('calendar')}<div><strong>No confirmed programme guide for this feed</strong><p>Playback and listings come from separate sources. No schedule from another channel is shown here.</p></div></div>`;
 else {
  const today=state.guideDay===0, at=Date.now(), current=today?programmeNow(c.id,at):null;
  const upcoming=(today?upcomingProgrammes(c.id,current,at):programmesForDay(c.id,state.guideDay)).slice(0,14);
  const progress=current?Math.min(100,Math.max(0,(at-Date.parse(current.start))/(Date.parse(current.stop)-Date.parse(current.start))*100)):0;
   const nowCard=current?`<article class="epg-now-card"><div class="epg-now-brand">${channelLogo(c,'epg-channel-logo')}<span class="epg-now-pill">NOW</span></div><div class="epg-now-copy"><span class="meta-label">Currently on ${esc(c.short||c.name)}</span><h3>${esc(current.title)}</h3><p>${esc(programmeDescription(current))}</p><div class="epg-progress" aria-label="Programme progress"><span style="width:${progress.toFixed(1)}%"></span></div><div class="epg-now-times"><strong>${formatTime(current.start)}–${esc(formatSlotTime(current.stop))}</strong><span>Times shown in your local time</span></div></div></article>`:'';

   const heading=today?(current?'Up next':'Next published programmes'):`${formatGuideDate(state.guideDay)} on ${c.name}`;
   const gap=today&&!current&&upcoming.length?'<p class="epg-notice">No confirmed listing at the current time. The next known programme is below.</p>':'';
   const empty=`<div class="epg-empty compact">${icon('calendar')}<div><strong>${today?'No upcoming listings from the guide':'No listings for '+esc(formatGuideDate(state.guideDay))}</strong><p>Playback is unaffected.</p></div></div>`;
   body=`${nowCard}${gap}${upcoming.length?`<div class="epg-list-head"><h3>${esc(heading)}</h3><span>${upcoming.length} programme${upcoming.length===1?'':'s'}</span></div>${epgTimeline(upcoming)}`:empty}`;
 }
 return `<section class="section epg-section" id="channel-schedule" aria-live="polite"><div class="epg-head"><div><span class="mini-label">PROGRAMME SCHEDULE</span><h2>${esc(title)}</h2></div>${source?`<span class="epg-source">${esc(scheduleAge(c.id))} · ${esc(source)}</span>`:''}</div>${guideDateTabs()}${body}<p class="epg-notice">Times are shown in your local time. Listings do not determine viewing rights.</p></section>`;
}
function updateChannelSchedule(){const target=document.getElementById('channel-schedule');if(!target||typeof document.createElement!=='function')return;const focused=target.contains?.(document.activeElement)?document.activeElement?.dataset?.guideDay:null;const template=document.createElement('template');template.innerHTML=channelSchedule(lookup(state.selected)).trim();const fresh=template.content.firstElementChild;target.replaceWith(fresh);if(focused!=null)fresh.querySelector?.('[data-guide-day="'+focused+'"]')?.focus({preventScroll:true});}
function guideGroupMatches(c){if(state.guideFilter==='All')return true;if(state.guideFilter==='Sports')return c.category==='Sports';if(state.guideFilter==='German TV')return tvRegion(c)==='German';if(tvRegions.some(r=>r.key===state.guideFilter))return tvRegion(c)===state.guideFilter;return ['News','Culture'].includes(c.category);}
function guideOverviewRow(c){
 const today=state.guideDay===0;
 const current=today?programmeNow(c.id):null;
 const items=today?upcomingProgrammes(c.id,current):programmesForDay(c.id,state.guideDay);
 const first=current||items[0], second=first&&items.find(item=>Date.parse(item.start)>=Date.parse(first.stop));
 const status=epgState.status==='loading'?'<span class="epg-overview-muted">Loading schedule…</span>':epgState.status==='error'?'<span class="epg-overview-muted">Guide unavailable</span>':first?`<div class="epg-overview-programme"><span>${current?'<b>NOW</b>':esc(formatSlotTime(first.start))}</span><strong>${esc(first.title)}</strong></div>${second?`<div class="epg-overview-programme next"><span>${esc(formatSlotTime(second.start))}</span><strong>${esc(second.title)}</strong></div>`:''}`:'<span class="epg-overview-muted">No verified listings for this day</span>';
 return `<div class="epg-overview-row"><div class="guide-station">${channelLogo(c,'guide-logo')}<span>${esc(c.name)}</span></div><div class="epg-overview-list">${status}</div><button class="btn small" data-channel="${esc(c.id)}" aria-label="Open ${esc(c.name)} player and schedule">Open ${icon('chevron')}</button></div>`;
}
const publishedEpgUrl='https://raw.githubusercontent.com/Maxi1412/global-tv-hub/main/epg.json.gz';
let epgLastRequest=0, epgRequestInFlight=null;
function isPublishedApp(){
 return location.origin==='https://maxi1412.github.io'&&location.pathname.startsWith('/global-tv-hub/');
}
function isNewerGuide(data,current){
 const next=Date.parse(data?.generatedAt), prev=Date.parse(current?.generatedAt);
 return Number.isFinite(next)&&(!Number.isFinite(prev)||next>prev);
}
async function fetchEpgSnapshot(url){
 const options={cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'};
 if(typeof AbortSignal!=='undefined'&&typeof AbortSignal.timeout==='function')options.signal=AbortSignal.timeout(10000);
 const response=await fetch(url,options);
 if(!response.ok)throw new Error('Schedule request returned '+response.status);
 if(typeof DecompressionStream!=='function'||!response.body)throw new Error('This browser cannot read the compressed programme guide');
 const data=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
 if(data?.schemaVersion!==1||!data.channels||typeof data.channels!=='object'||!data.mappings||!Number.isFinite(Date.parse(data.generatedAt)))throw new Error('Schedule file format is invalid');
 return data;
}
function applyEpgView(){
 if(state.page==='live')updateChannelSchedule();
 else if(state.page==='guide')render();
}
function loadEpg(){
 if(typeof fetch!=='function'){epgState={status:'error',data:null,error:'Schedule loading is unavailable in this environment.'};return;}
 if(epgRequestInFlight)return epgRequestInFlight;
 epgLastRequest=Date.now();
 // Automated guide commits update the public repository, but do not trigger a Pages rebuild.
 // Keep the bundled snapshot as an offline fallback; try the same repo’s latest guide in parallel.
 const paths=isPublishedApp()?['./epg.json.gz',publishedEpgUrl]:['./epg.json.gz'];
 epgRequestInFlight=Promise.allSettled(paths.map(async url=>{
   const data=await fetchEpgSnapshot(url);
   if(isNewerGuide(data,epgState.data)){epgState={status:'ready',data,error:''};applyEpgView();}
 })).then(results=>{
   if(!epgState.data){
     const failed=results.find(x=>x.status==='rejected');
     epgState={status:'error',data:null,error:failed?.reason?.message||'Schedule request failed'};applyEpgView();
   }
 }).finally(()=>{epgRequestInFlight=null;});
 return epgRequestInFlight;
}

const routes=['home','tv','live','sports','guide','favorites','search','settings'];
const routeLabel={home:'Home',tv:'TV Channels',live:'Player',sports:'Sports',guide:'Guide',favorites:'Favorites',search:'Search',settings:'Settings'};
const routeIcons={home:'home',tv:'tv',live:'play',sports:'trophy',guide:'calendar',favorites:'heart',search:'search',settings:'settings'};
function persist(){storage.set('favorites',[...fav]);storage.set('history',recent);storage.set('custom',customChannels);storage.set('linkedFeeds',linkedFeeds);storage.set('workingSources',workingSources);}
function lookup(id){return channels.find(x=>x.id===id)||channels[0];}
function stopPlayback(){betaRec?.stopWatching();playToken++;currentHealth=null;if(playbackTimer){clearTimeout(playbackTimer);playbackTimer=null;}if(startupProgressTimer){clearTimeout(startupProgressTimer);startupProgressTimer=null;}if(playerCleanup){playerCleanup();playerCleanup=null;}if(activeHls){activeHls.destroy();activeHls=null;}const vid=document.getElementById('stream-video');if(vid){vid.pause();vid.removeAttribute('src');vid.load();vid.classList.remove('active');}}
function navigate(to,params={},exactSource=null){if(!routes.includes(to))return;if(state.page==='live')stopPlayback();state.page=to;Object.assign(state,params);if(to==='live')state.filter='All';state.playerStatus='';state.playerError=false;window.history.replaceState(null,'',to==='live'&&window.TV_CAST&&fixedChannels.some(c=>c.id===state.selected)?'#live?channel='+encodeURIComponent(state.selected):'#'+to);render();if(to==='live'&&(isTest(lookup(state.selected))||sourcesFor(lookup(state.selected)).length))attemptPlayback(false,exactSource);window.scrollTo({top:0,behavior:'instant'});}
function openOfficial(url){const u=safeUrl(url);if(!u){toast('No verified official website for this item.');return;}window.open(u,'_blank','noopener,noreferrer');}
function toast(message){const t=document.getElementById('toast');if(!t)return;t.textContent=message;t.hidden=false;if(toastTimeout)clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>{t.hidden=true},4200);}
function toggleFavorite(id){if(fav.has(id))fav.delete(id);else fav.add(id);persist();if(state.page==='live'){
 document.querySelectorAll('[data-fav]').forEach(b=>{const itemId=b.dataset.fav;const isFav=fav.has(itemId);b.innerHTML=icon('heart')+' '+(isFav?'Remove favourite':'Add to favourites');b.setAttribute('aria-label',(isFav?'Remove':'Add')+' '+lookup(itemId).name+(isFav?' from':' to')+' favourites');});
 } else render();toast(fav.has(id)?'Added to favourites':'Removed from favourites');}
function remember(id){recent=[id,...recent.filter(x=>x!==id)].slice(0,12);persist();}
function channelTile(ch){const badge=channelBadge(ch);return `<button class="channel-tile" data-channel="${esc(ch.id)}" aria-label="Watch ${esc(ch.name)} inside Global TV Hub"><div class="channel-poster" style="--tile:${esc(ch.color)}"><span class="status-tag ${badge.tone}">${esc(badge.text)}</span>${channelLogo(ch,'poster-logo')}</div><div class="channel-name">${esc(ch.name)}</div><div class="channel-genre">${esc(ch.genre)}</div></button>`;}
function sportPlayable(s){return !!s?.channelId&&channels.some(c=>c.id===s.channelId&&hasInAppSource(c));}
function sportTile(s){
 const c=lookup(s.channelId),badge=channelBadge(c);
 const artwork=s.image?`<img src="./assets/${esc(s.image)}" alt="" loading="lazy"/>`:`<div class="sport-art sport-brand" aria-hidden="true">${channelLogo(c,'sport-channel-logo')}</div>`;
 return `<div class="sport-item"><button class="sport-tile" data-channel="${esc(s.channelId)}" aria-label="Watch ${esc(s.name)} within Global TV Hub">${artwork}<span class="sport-symbol" aria-hidden="true">${esc(s.icon||'🏟️')}</span><div class="sport-content"><strong>${esc(s.name)}</strong><span>${esc(s.coverage||s.description)}</span><span class="sport-tier ${esc(badge.tone)}">${esc(badge.text)}</span></div></button><button class="sport-heart" data-fav="${esc(s.id)}" aria-label="${fav.has(s.id)?'Remove':'Add'} ${esc(s.name)} ${fav.has(s.id)?'from':'to'} favourites" title="${fav.has(s.id)?'Remove favourite':'Add to favourites'}">${icon('heart')}</button></div>`;
}
function sectionHead(title,link,target){return `<div class="section-head"><h2>${esc(title)}</h2>${link?`<button class="section-link" data-nav="${target}">See all ${icon('chevron')}</button>`:''}</div>`;}
function providerList(){return `<div class="panel"><h2>How to watch</h2><div class="provider-row"><div class="provider-icon">TV</div><div><strong>TV Channels</strong><p>Browse German and international stations.</p></div></div><div class="provider-row"><div class="provider-icon">HD</div><div><strong>Adaptive quality</strong><p>Play starts at the best stable resolution, up to 1080p.</p></div></div></div>`;}
function panelWelcome(){const c=lookup(state.selected);return `<div class="panel"><h2>Featured channel <span class="tiny-stat">${icon('tv')} TV</span></h2><div class="panel-image"><img src="./assets/news.webp" alt="Stylised newsroom artwork"/></div><div class="big-channel">${esc(c.name)}</div><p class="small-text">Choose a channel to watch here. If no feed is configured, the app tells you instead of sending you elsewhere.</p><div class="quick-actions"><button class="btn small primary" data-channel="${esc(c.id)}">${icon('play')} Open player</button></div></div>`;}
function home(){return `<div class="home-layout"><div class="stage"><div class="hero home-hero"><div class="hero-content"><span class="mini-label">● &nbsp; Global TV Hub</span><h1>Live TV in one place</h1>${betaRec?'<div class="beta-rec-home"><button type="button" class="btn small" data-channel="'+betaRec.TEST+'">TV Hub Live Test</button><button type="button" class="btn small" data-beta-rec="library">My Recordings</button></div>':''}<p>Browse German, Spanish, English and Irish TV, US movies, and live sports.</p><button class="btn primary" data-open-region="All TV">${icon('play')} Browse TV channels</button><div class="hero-pills"><span class="hero-pill">German & international</span><span class="hero-pill">Live sports</span><span class="hero-pill">TV guide</span></div></div></div>${regionalShortcuts()}<section class="section">${sectionHead('Popular German Channels',false)}<div class="channel-grid">${channels.filter(ch=>['ard','zdf','rtl','prosieben','sat1','kabeleins'].includes(ch.id)).map(channelTile).join('')}</div></section><section class="section">${sectionHead('Sports Hub',true,'sports')}<div class="sports-grid">${sports.slice(0,4).map(sportTile).join('')}</div></section><section class="section">${sectionHead('Continue Watching',false)}${recent.length?`<div class="channel-grid">${recent.filter(id=>channels.some(x=>x.id===id)).map(lookup).slice(0,6).map(channelTile).join('')}</div>`:`<div class="muted-box">Your recently selected channels will appear here once you start exploring.</div>`}</section><div class="watch-footnote">Current, next and next-day programme listings are available in each channel player when the guide provider has a verified channel match. All viewing remains subject to each broadcaster's terms and territorial rights.</div></div><aside class="aside">${panelWelcome()}${providerList()}<div class="panel"><h2>Quick access</h2><div class="provider-row"><div class="provider-icon">${icon('trophy')}</div><div><strong>Sports Hub</strong><p>F1, football, tennis and more</p></div><button class="btn small" data-nav="sports">${icon('chevron')}</button></div><div class="provider-row"><div class="provider-icon">${icon('calendar')}</div><div><strong>TV Guide</strong><p>Now, next and tomorrow</p></div><button class="btn small" data-nav="guide">${icon('chevron')}</button></div></div></aside></div>`;}
const tvRegions=[
 {key:'German',label:'German',mark:'DE',description:'Das Erste, ZDF, RTL and more'},
 {key:'Spanish',label:'Spanish',mark:'ES',description:'National and regional television from Spain'},
 {key:'UK',label:'UK',mark:'UK',description:'British news, entertainment and regional TV'},
 {key:'Ireland',label:'Ireland',mark:'IE',description:'Irish news, culture and entertainment'},
 {key:'US TV & Movies',label:'US TV & Movies',mark:'US',description:'American TV and free movie channels'}
];
const germanExtra=new Set(['dokusat','terramater','arte','3sat','zdfinfo','tagesschau24','ardalpha','ntv','welt']);
function tvRegion(c){return c.region||(c.id==='dwes'?'Spanish':c.category==='German'||germanExtra.has(c.id)?'German':null);}
function tvFilterMatches(c,filter){return filter==='All TV'||(filter==='Verified playback'?channelBadge(c).tone==='good':tvRegions.some(r=>r.key===filter)?tvRegion(c)===filter:c.category===filter);}
function regionalShortcuts(){
 return `<section class="section"><div class="section-head"><h2>Explore by region</h2></div><div class="region-grid">${tvRegions.map(r=>`<button class="region-card" data-open-region="${esc(r.key)}"><span class="region-mark" aria-hidden="true">${r.mark}</span><span><strong>${esc(r.label)}</strong><small>${esc(r.description)} · ${channels.filter(c=>tvRegion(c)===r.key).length} channels</small></span>${icon('chevron')}</button>`).join('')}</div></section>`;
}
const tvTiers=[
 ['National','National & public TV'],
 ['Regional','Regional & local TV'],
 ['Themed','Movies, entertainment & specialist TV']
];
function renderCountryLineup(list){
 const tierOf=c=>c.tier||'Themed';
 return tvTiers.map(([key,label])=>{
  const nationalOrder=['la1','la2','rtve24','es-clan','teledeporte','uk-bbc-news-international','skynews','uk-gb-news','uk-talk','tg4','abcnews','nbcnews','us-livenow-from-fox','us-fox-weather','us-bloomberg-television-us'];
  const rank=c=>nationalOrder.includes(c.id)?nationalOrder.indexOf(c.id):nationalOrder.length;
  const group=list.filter(c=>tierOf(c)===key);
  if(key==='National')group.sort((a,b)=>rank(a)-rank(b));
  return group.length?`<section class="section tv-tier">${sectionHead(label,false)}<div class="channel-grid tv-channel-grid">${group.map(channelTile).join('')}</div></section>`:'';
 }).join('');
}
function tvView(){
 const country=tvRegions.some(r=>r.key===state.tvFilter);
 const regular=channels.filter(c=>c.category!=='Sports'||(country&&tvRegion(c)===state.tvFilter));
 const filters=['All TV',...tvRegions.map(r=>r.key),'Verified playback','News','Culture','Custom'];
 const shown=regular.filter(c=>tvFilterMatches(c,state.tvFilter));
 return `<div class="page-header"><div><h1>${state.tvFilter==='All TV'?'TV Channels':esc(state.tvFilter)+' · TV Channels'}</h1><p>${country?'National and regional stations are listed ahead of themed channels.':'Browse by region or genre. Dedicated sports channels are also in the Sports tab.'}</p></div><span class="tiny-stat">${shown.length} ${shown.length===1?'channel':'channels'}</span></div><div class="chips" role="group" aria-label="Filter TV channels">${filters.map(f=>`<button class="chip ${f===state.tvFilter?'active':''}" aria-pressed="${f===state.tvFilter}" data-tv-filter="${esc(f)}">${esc(f)}</button>`).join('')}</div>${shown.length?country&&state.tvFilter!=='German'?renderCountryLineup(shown):`<div class="channel-grid tv-channel-grid">${shown.map(channelTile).join('')}</div>`:'<div class="empty"><h2>No TV channels in this filter</h2><p>Choose another filter to browse the lineup.</p></div>'}`;
}
function sportsView(){
 const available=sports.filter(sportPlayable);
 const hasCategory=(s,category)=>s.category===category||s.tags?.includes(category);
 const cats=[...new Set(available.flatMap(s=>[s.category,...s.tags||[]]))].sort((a,b)=>a.localeCompare(b));
 const selected=cats.includes(state.sportsFilter)?state.sportsFilter:'All Sports';
 const shown=selected==='All Sports'?available:available.filter(s=>hasCategory(s,selected));
 return `<div class="sports-layout"><div class="stage"><div class="hero sport-hero"><div class="hero-content"><span class="mini-label">SPORTS HUB · ONE-TAP PLAYBACK</span><h1>Live sports TV,<br/>clearly labelled.</h1><p>${available.length} verified in-app sports feeds. Some carry selected live events; others show replays, highlights or analysis. Check the programme guide where available.</p><div class="hero-pills"><span class="hero-pill">TV feeds that play here</span><span class="hero-pill">Live events and replays labelled</span></div></div></div><div class="chips" role="group" aria-label="Filter sports channels">${['All Sports',...cats].map(c=>`<button class="chip ${selected===c?'active':''}" aria-pressed="${selected===c}" data-sport-filter="${esc(c)}">${esc(c)} <small>${c==='All Sports'?available.length:available.filter(s=>hasCategory(s,c)).length}</small></button>`).join('')}</div>${shown.length?`<div class="sports-grid">${shown.map(sportTile).join('')}</div>`:'<div class="empty"><h2>No sports channels available</h2></div>'}</div><aside class="aside">${providerList()}</aside></div>`;
}
function playerOverlay(c){
 const sourceList=sourcesFor(c);const embed=embedFor(c);
 if(embed)return `<iframe id="stream-embed" class="active" src="${esc(embed)}" title="${esc(c.embedLabel||c.name+' official player')}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
 const playable=isTest(c)||sourceList.length>0;
 const playableMessage=configuredSourceAudit(c)?.result==='programme-blackout'
  ?'A signal is available, but the latest picture check showed the broadcaster’s rights slate. Tap Play to see whether the programme has changed.'
  :configuredSourceAudit(c)?.result==='playback-screened'?catalogueStatus(c)+'. Tap Play to watch.':'Tap Play to load the channel. Availability can change.';
 return `<div class="player-back" id="player-back"></div><div class="player-overlay" id="player-overlay"><span class="play-symbol">${icon(playable?'play':'tv')}</span><h2>${esc(c.name)}</h2><p>${playable?playableMessage:'No in-app stream is available for this channel. '+esc(c.geo||'Provider access is required.')}</p><div class="quick-actions" style="justify-content:center">${playable?`<button class="btn primary" data-attempt="1">${icon('play')} Play in app</button>`:''}</div></div><video id="stream-video" ${(!fixedChannels.includes(c)||linkedSource(c.id))?'disableremoteplayback x-webkit-airplay="deny"':'x-webkit-airplay="allow"'} playsinline controls preload="none" aria-label="Live TV player"></video>`;
}
function playerPanel(c){
 const sourceList=sourcesFor(c);const embed=embedFor(c);
 const sourceText=embed?esc(c.embedLabel||'Official embedded player'):sourceList.length?'Use Play to start the channel in this app.':'No supported feed supplied. Proprietary / subscription broadcasts need an authorised provider integration.';
 return `<div class="panel"><h2>Channel details <span class="tiny-stat">${esc(c.category)}</span></h2><div class="big-channel">${esc(c.name)}</div><p class="small-text">${esc(c.genre)}</p><div class="callout"><div class="meta-label">In-app player</div><p class="small-text" style="margin:6px 0 0">${sourceText}</p></div><div style="height:13px"></div><div class="meta-label">Latest playback audit</div><p class="small-text">${esc(publishedAuditSummary(c))}</p><div class="meta-label">Playback on this device</div><p class="small-text" id="source-health">${esc(sourceHealthSummary(c.id))}</p><div class="meta-label">Regional access</div><p class="small-text">${esc(c.geo||'Check provider availability')}</p><div class="quick-actions"><button class="btn small" data-fav="${esc(c.id)}">${icon('heart')} ${fav.has(c.id)?'Favourited':'Add favourite'}</button></div>${sourceList.length?`<div class="quality-picker"><label for="quality-select">Video quality</label><select id="quality-select" aria-label="Choose stream quality"><option value="auto">Auto (adaptive)</option></select><p class="small-text">The player starts at the highest stable rendition up to 1080p. A 720p or 540p source cannot be turned into genuine Full HD.</p></div><div class="quick-actions" style="margin-top:8px"><button class="btn small" data-m3u="${esc(c.id)}">${icon('download')} Export for VLC</button></div>`:''}</div>`;
}
function channelListContents(){
 const cats=['All','Configured players',...tvRegions.map(r=>r.key),'News','Culture','Sports','Custom'];
 const arr=channels.filter(ch=>state.filter==='All'||(state.filter==='Configured players'?hasInAppSource(ch):tvFilterMatches(ch,state.filter)));
 return `<h2>All Channels <span class="tiny-stat">${channels.length}</span></h2><div class="chips" style="margin:6px 0 9px">${cats.map(x=>`<button class="chip ${x===state.filter?'active':''}" data-filter="${esc(x)}">${esc(x)}</button>`).join('')}</div><div class="channel-list">${arr.length?arr.map(ch=>`<button data-channel="${esc(ch.id)}" class="${state.selected===ch.id?'selected':''}" style="--tile:${esc(ch.color)}">${channelLogo(ch,'list-logo')}<span class="list-info"><strong>${esc(ch.name)}</strong><small>${esc(catalogueStatus(ch))}</small></span><span class="little-dot ${hasInAppSource(ch)?'with-feed':''}" title="${esc(catalogueStatus(ch))}"></span></button>`).join(''):'<p class="small-text">No channels in this group.</p>'}</div>`;
}
function updateChannelList(){
 const panel=document.getElementById('channel-list-panel');
 // Keep the video/iframe connected: rebuilding the whole app can reset playback.
 if(state.page==='live'&&panel)panel.innerHTML=channelListContents();else render();
}
let castContext=null,castName='',castBusy=false,castLoadSerial=0,castMessage='';
function castPublic(c){return !isTest(c)&&!!window.TV_CAST&&fixedChannels.includes(c);}
function androidMirroring(){return navigator.userAgentData?.platform==='Android'||/\bAndroid\b/i.test(navigator.userAgent);}
// A user-tapped Android intent opens the system settings where the OS exposes a browsable Cast screen.
const ANDROID_CAST_SETTINGS='intent:#Intent;action=android.settings.CAST_SETTINGS;category=android.intent.category.BROWSABLE;end';
function castMarkup(c){
 const publicChannel=castPublic(c), candidate=publicChannel&&!linkedSource(c.id)&&window.TV_CAST.publicCandidate(c,activeSourceUrl);
 const tvLink=publicChannel?window.TV_CAST.tvLink(location.href,c.id):'';
 const baseLink=publicChannel?window.TV_CAST.tvLink(location.href):'';
 const mirror=androidMirroring();
 return `<details class="device-panel" id="device-panel"><summary>${icon('tv')} Connect to another device</summary><div class="device-body"><div class="quick-actions">${mirror?`<a class="btn small primary" id="android-mirror" href="${ANDROID_CAST_SETTINGS}" aria-describedby="android-mirror-help">Mirror to LG / TV</a>`:''}${candidate?`<button class="btn small ${mirror?'':'primary'}" type="button" data-device="cast">Google Cast</button>`:''}<button class="btn small" type="button" data-device="airplay" hidden>AirPlay</button><button class="btn small" type="button" data-device="disconnect" hidden>Stop casting</button>${tvLink?'<button class="btn small" type="button" data-device="copy">Copy channel link</button>':''}</div>${mirror?'<p class="small-text" id="android-mirror-help">For an LG with Screen Share, open it on the TV if needed. Tap Mirror to open Android Cast settings, select your TV, accept on the TV if asked, then return to the playing channel. If settings do not open, use the Cast or Screen Mirroring shortcut.</p>':''}<p id="device-status" class="small-text" role="status">${esc(castMessage)}</p>${tvLink?`<label class="small-text" for="device-link"><strong>LG browser or PC</strong></label><p class="small-text">Open <a href="${esc(baseLink)}" target="_blank" rel="noopener">TV mode</a> in the LG browser. Choose a channel with the remote and press Play. The link below opens the same channel on a TV or PC without pairing.</p><input id="device-link" type="text" value="${esc(tvLink)}" readonly aria-label="Channel link for another device" spellcheck="false">`:'<p class="small-text">Custom streams stay on this device. Use your device’s screen mirroring if supported.</p>'}<p class="small-text">${candidate?'For Cast, use Chrome and put both devices on the same Wi-Fi. ':''}No Cast on your LG? Try LG Screen Share with your phone’s mirroring feature, or Win + K from Windows.</p>${publicChannel&&!candidate?'<p class="small-text">Direct Cast is not available for this player or a locally linked source. The channel link opens the public feed, never your private URL.</p>':''}</div></details>`;
}
function setDeviceStatus(message){
 castMessage=message;const el=document.getElementById('device-status');if(el)el.textContent=message;
}
function syncDevicePanel(){
 const panel=document.getElementById('device-panel');if(!panel)return;
 const stop=panel.querySelector('[data-device="disconnect"]');
 const cast=panel.querySelector('[data-device="cast"]');
 const air=panel.querySelector('[data-device="airplay"]');
 if(stop)stop.hidden=!castContext?.getCurrentSession();
 if(cast){
  cast.disabled=castBusy;
  cast.textContent=window.TV_CAST.noCastDevices(castContext,window.cast?.framework)?'Check for Google Cast':'Google Cast';
 }
 const video=document.getElementById('stream-video');
 if(air)air.hidden=typeof video?.webkitShowPlaybackTargetPicker!=='function'||!!linkedSource(state.selected)||!castPublic(lookup(state.selected));
}
function prepareCasting(){
 if(castContext)return Promise.resolve(castContext);
 return window.TV_CAST.prepare().then(ctx=>{
  if(!castContext){
   castContext=ctx;
   const stateEvent=window.cast.framework.CastContextEventType.CAST_STATE_CHANGED;
   if(stateEvent)ctx.addEventListener(stateEvent,()=>{syncDevicePanel();});
   ctx.addEventListener(window.cast.framework.CastContextEventType.SESSION_STATE_CHANGED,()=>{
    if(!ctx.getCurrentSession()&&castName){castName='';setDeviceStatus('Cast disconnected. Press Play to watch here.');}
    syncDevicePanel();
   });
  }
  syncDevicePanel();return castContext;
 });
}
function wireDevicePanel(){
 const panel=document.getElementById('device-panel');if(!panel)return;
 syncDevicePanel();
 panel.addEventListener('toggle',()=>{
  if(!panel.open||!panel.querySelector('[data-device="cast"]'))return;
  prepareCasting().then(ctx=>{
   if(document.getElementById('device-panel')===panel&&!castBusy&&window.TV_CAST.noCastDevices(ctx,window.cast?.framework))setDeviceStatus('No Google Cast device detected. For LG Screen Share, use Mirror to LG / TV on Android, or use TV mode.');
  }).catch(()=>{if(document.getElementById('device-panel')===panel&&!castBusy)setDeviceStatus('Google Cast is unavailable here. Use Android screen mirroring or TV mode.');});
 });
}
async function deviceAction(action){
 const c=lookup(state.selected), video=document.getElementById('stream-video');
 if(action==='copy'){
  const link=document.getElementById('device-link');if(!link)return;
  try{await navigator.clipboard.writeText(link.value);setDeviceStatus('Channel link copied.');}
  catch{link.focus();link.select();setDeviceStatus('Copy the selected link to open on another screen.');}
  return;
 }
 if(action==='disconnect'){
  castLoadSerial++;
  castContext?.endCurrentSession(true);castName='';setDeviceStatus('Casting stopped. Press Play to watch here.');syncDevicePanel();return;
 }
 if(action==='airplay'){
  if(!castPublic(c)||linkedSource(c.id)||typeof video?.webkitShowPlaybackTargetPicker!=='function')return;
  if(!video.src){setDeviceStatus('Press Play first, then choose AirPlay.');return;}
  try{video.webkitShowPlaybackTargetPicker();}catch{setDeviceStatus('AirPlay could not open. Use the channel link or Apple’s Screen Mirroring.');}
  return;
 }
 if(action!=='cast'||castBusy||!castPublic(c)||linkedSource(c.id))return;
 const source=window.TV_CAST.publicCandidate(c,activeSourceUrl);if(!source)return;
 castBusy=true;const serial=++castLoadSerial;syncDevicePanel();setDeviceStatus('Looking for Google Cast devices on your Wi-Fi…');
 try{
  const ctx=castContext||await prepareCasting();
  if(!ctx.getCurrentSession()&&window.TV_CAST.noCastDevices(ctx,window.cast?.framework)){
   setDeviceStatus('No Google Cast device detected. For LG Screen Share, use Mirror to LG / TV on Android, or use TV mode.');return;
  }
  if(!ctx.getCurrentSession())await ctx.requestSession();
  const session=ctx.getCurrentSession();
  if(!session)throw new Error('No Cast session');
  const fmp4=await window.TV_CAST.inspectFmp4(source);
  if(serial!==castLoadSerial||session!==ctx.getCurrentSession())return;
  await session.loadMedia(window.TV_CAST.loadRequest(c.name,source,window.chrome.cast.media,fmp4));
  if(serial!==castLoadSerial)return;
  castName=c.name;
  if(state.page==='live'&&state.selected===c.id){stopPlayback();for(const id of ['player-overlay','player-back']){const el=document.getElementById(id);if(el)el.style.display='block';}const pixels=document.getElementById('live-resolution');if(pixels)pixels.hidden=true;setAttemptControls('Play here');setPlayerStatus('Sent '+c.name+' to the TV.');}
  setDeviceStatus('Sent '+c.name+' to '+(session.getCastDevice()?.friendlyName||'your TV')+'. Check the picture on the TV.');
 }catch(err){
  if(serial!==castLoadSerial)return;
  const code=typeof err==='string'?err:err?.code;
  setDeviceStatus(code==='cancel'?'Device selection cancelled.':
   code==='receiver_unavailable'?'No Google Cast device found. Check the same Wi-Fi or try the LG TV browser option.':
   'Google Cast could not start this channel. Try the channel link or screen mirroring. Local playback was not stopped.');
 }finally{castBusy=false;syncDevicePanel();}
}

function recordingSelection(c=lookup(state.selected)){
 const own=isTest(c), video=document.getElementById('stream-video');
 const direct=sourcesFor(c).some(x=>x.url.startsWith('https:'));
 let restriction='';
 // The ZDF catalogue streams are viewing-only. Playback is not recording consent.
 if(!own&&['zdf','zdfneo','zdfinfo'].includes(c.id))restriction='ZDF catalogue playback is watch-only because saving it requires separate authorization.';
 else if(!own&&embedFor(c))restriction='This channel plays in an external embedded player. TV Hub cannot capture that player.';
 else if(!own&&!direct)restriction='No direct HTTPS stream is available for this channel.';
 else if(!own&&video&&!(video.captureStream||video.mozCaptureStream))restriction='This browser cannot capture the channel player.';
 const level=activeHls?.levels?.[activeHls.currentLevel], details=level?.details;
 const protectedFeed=!!video?.mediaKeys||!!video?.dataset.recEncrypted||!!details?.encryptedFragments?.length||
   !!details?.fragments?.some(fr=>fr.encrypted||(fr.decryptdata?.method&&fr.decryptdata.method!=='NONE'));
 if(!restriction&&protectedFeed)restriction='This source uses encryption or content protection. TV Hub cannot record it.';
 const playing=own||!!activeSourceUrl&&activeSourceUrl.startsWith('https:')&&!!details?.fragments?.length&&video&&!video.paused&&video.readyState>=2&&video.videoWidth>0;
 return {id:c.id,name:c.name,own,eligible:!restriction,restriction,playing,source:activeSourceUrl,video};
}
if(betaRec){
 betaRec.setContext(()=>state.page==='live'?recordingSelection():null);
 betaRec.setTune((id,matches)=>{
  const c=channels.find(entry=>entry.id===id);
  if(!c||embedFor(c)||['zdf','zdfneo','zdfinfo'].includes(id)||!sourcesFor(c).some(s=>s.url.startsWith('https:')&&matches(s.url)))return false;
  if(state.page==='live'&&(state.selected!==id||recordingSelection().playing))return false;
  navigate('live',{selected:id},matches);return true;
 });
}
function liveView(){
 const c=lookup(state.selected);const badge=channelBadge(c);
 const initialStatus=embedFor(c)?'Official embedded player loaded inside Global TV Hub':sourcesFor(c).length?(configuredSourceAudit(c)?.result==='programme-blackout'?'Tap Play · the latest picture check showed a rights notice':'Press Play to watch'):'Unavailable inside the app · '+(c.geo||'no authorised player configured');
 return `<div class="page-header"><div><h1>Live TV</h1><p>Choose a channel and press Play. The latest playback check appears in Channel details.</p></div><span class="tiny-stat">${channels.length} listed · ${hlsChannelCount()} HLS + ${channels.filter(c=>embedFor(c)).length} official embed</span></div><div class="live-layout"><div class="stage"><div class="player" id="player-container">${playerOverlay(c)}</div><div class="player-actions"><button class="btn small" data-fav="${esc(c.id)}">${icon('heart')} ${fav.has(c.id)?'Remove favourite':'Add to favourites'}</button>${sourcesFor(c).length?`<button class="btn small" data-attempt="1">${icon('play')} Play / retry</button>${!c.automaticFallbackOnly&&sourcesFor(c).length>1?`<button class="btn small" data-next-source="1">${icon('arrow')} Try another feed</button>`:''}<button class="btn small" data-rights="1">${icon('info')} Report rights slate</button><button class="btn small" data-m3u="${esc(c.id)}">${icon('download')} VLC export</button>`:''}</div>${betaRec?betaRec.markup(recordingSelection(c)):''}${tvMode?'':castMarkup(c)}<div class="playback-summary"><span class="playback-audit-badge ${esc(badge.tone)}" title="Published playback check">${esc(badge.text)}</span><p id="live-resolution" class="live-resolution" hidden></p></div><div id="player-status" class="player-status" aria-live="polite">Selected: ${esc(c.name)} · ${esc(initialStatus)}</div>${channelSchedule(c)}</div><aside class="aside"><div class="panel" id="channel-list-panel">${channelListContents()}</div>${playerPanel(c)}</aside></div>`;
}
function guideView(){const guideChannels=channels.filter(guideGroupMatches);return `<div class="page-header"><div><h1>TV Programme Guide</h1><p>Current, upcoming and next-day television programmes in your local time.</p></div><span class="tiny-stat">${epgState.status==='ready'?`${fixedChannels.filter(c=>epgState.data.channels[c.id]?.length).length} channels with listings`:epgState.status==='loading'?'Loading EPG':'EPG unavailable'}</span></div><div class="epg-guide-controls">${guideDateTabs()}<div class="chips">${['All','German TV',...tvRegions.slice(1).map(r=>r.key),'Sports','News & Culture'].map(group=>`<button class="chip ${state.guideFilter===group?'active':''}" data-guide-filter="${esc(group)}">${esc(group)}</button>`).join('')}</div></div><div class="status-line">${icon('info')} Programme titles from ${esc([epgState.data?.provider?.name,...(epgState.data?.secondaryProviders||[]).map(p=>p.name)].filter(Boolean).join(' and ')||'the guide provider')} · ${esc(scheduleAge())}. Listings do not unlock restricted channels.</div><section class="section epg-overview"><div class="epg-overview-head"><h2>${esc(formatGuideDate(state.guideDay))} · ${esc(state.guideFilter)}</h2><span>Now and next</span></div><div id="epg-rows">${guideChannels.map(guideOverviewRow).join('')}</div></section>`;}
function favoritesView(){
  const c=channels.filter(ch=>fav.has(ch.id));
  const s=sports.filter(sp=>fav.has(sp.id));
  let out=`<div class="page-header"><div><h1>My Favourites</h1><p>Your selected TV channels and sports, saved on this device.</p></div></div>`;
  if(c.length)out+=`<section class="section">${sectionHead('Channels',false)}<div class="channel-grid">${c.map(channelTile).join('')}</div></section>`;
  if(s.length)out+=`<section class="section">${sectionHead('Sports',false)}<div class="sports-grid">${s.map(sportTile).join('')}</div></section>`;
  if(!c.length&&!s.length)out+=`<div class="empty"><h2>No favourites yet</h2><p>Explore Live TV or Sports and add channels you want to find quickly.</p><button class="btn primary" data-nav="tv">Browse TV</button></div>`;
  return out;
}
function searchView(){const q=state.search.trim().toLowerCase();let c=channels.filter(x=>(x.name+' '+x.genre+' '+x.short+' '+(tvRegion(x)||'')).toLowerCase().includes(q)),s=sports.filter(x=>(x.name+' '+x.description+' '+x.provider).toLowerCase().includes(q));return `<div class="page-header"><div><h1>Search</h1><p>${q?`Results for “${esc(state.search)}”`:'Search TV channels and sports using the box above.'}</p></div></div>${c.length?`<section class="section">${sectionHead(`Channels (${c.length})`,false)}<div class="channel-grid">${c.map(channelTile).join('')}</div></section>`:''}${s.length?`<section class="section">${sectionHead(`Sports (${s.length})`,false)}<div class="sports-grid">${s.map(sportTile).join('')}</div></section>`:''}${!(c.length||s.length)?'<div class="empty"><h2>No results found</h2><p>Try a different channel, country or sport.</p></div>':''}`;}
function settingsView(){return `<div class="page-header"><div><h1>Settings & Sources</h1><p>Manage local playlists, streaming preferences and your dashboard.</p></div></div><div class="settings-grid"><div class="setting-card"><h2>Connect a channel to the in-app player</h2><p>If your TV/IPTV provider gives you an authorised direct HTTPS HLS address, attach it to a channel in this catalogue. It stays on this device and is used before public sources.</p><form id="link-feed-form"><label for="feed-channel">TV channel</label><select id="feed-channel" name="channel">${channels.filter(c=>c.category!=='Custom').map(c=>`<option value="${esc(c.id)}" ${c.id===state.linkChannel?'selected':''}>${esc(c.name)}${linkedSource(c.id)?' · connected':''}</option>`).join('')}</select><label for="feed-url">Your authorised HTTPS HLS stream URL</label><input id="feed-url" name="url" type="url" placeholder="https://your-provider.example/channel/master.m3u8" required/><button class="btn primary" type="submit">Save in-app source</button><button class="btn" type="button" data-unlink="1">Remove channel source</button></form><p class="small-text">Requires a provider-supplied browser-compatible stream. This cannot remove DRM, subscription or territory restrictions. URLs stay in browser storage, not GitHub.</p></div><div class="setting-card"><h2>Add your own stream</h2><p>Save a personal, authorised HLS (.m3u8) or compatible video URL. Playback depends on its format and browser permissions.</p><form id="custom-form"><label for="cname">Channel name</label><input id="cname" name="name" maxlength="60" required placeholder="My local TV channel"/><label for="curl">Stream URL (http or https)</label><input id="curl" name="url" type="url" required placeholder="https://provider.example/live.m3u8"/><button class="btn primary" type="submit">Add channel</button></form></div><div class="setting-card"><h2>Import M3U playlist</h2><p>Import your own legally obtained IPTV channel playlist. Entries are stored only in this browser. Up to 150 custom channels.</p><label for="m3u-file">Select .m3u or .m3u8 file</label><input id="m3u-file" type="file" accept=".m3u,.m3u8,text/plain,application/vnd.apple.mpegurl"/><button class="btn" id="import-button">${icon('download')} Import selected file</button><div class="player-debug">Importing a channel listing does not grant broadcast rights or make blocked streams available.</div></div><div class="setting-card"><h2>My custom channels</h2><p>${customChannels.length} custom channel(s). These can be removed individually.</p>${customChannels.length?customChannels.map(c=>`<div class="provider-row"><div style="flex:1;overflow-wrap:anywhere"><strong>${esc(c.name)}</strong><p>${esc(c.stream)}</p></div><button class="btn small" data-remove="${esc(c.id)}">${icon('close')} Remove</button></div>`).join(''):'<div class="muted-box">No additional streams configured.</div>'}</div><div class="setting-card"><h2>Playback diagnostics</h2><p>Playback success or failure is saved only in this browser. It helps identify unreliable feeds without sending private URLs anywhere.</p><div class="source-history">${channels.filter(c=>streamHealth[c.id]).slice(0,14).map(c=>`<div class="provider-row"><div><strong>${esc(c.name)}</strong><p>${esc(sourceHealthSummary(c.id))}</p></div></div>`).join('')||'<p class="small-text">Playback history appears here after you watch a channel.</p>'}</div><button class="btn" data-clear="health">Clear diagnostics</button></div><div class="setting-card"><h2>Local app information <span class="tiny-stat">v${APP_VERSION}</span></h2><p>Installed PWA shell works offline; television broadcasts require internet access. Playback history and favourites are stored locally.</p><div class="status-line">Catalogue researched: ${esc(catalog.researchDate)}<br/>HD availability is source-dependent. Published playback checks do not replace testing new or private streams on this device.</div><div style="height:11px"></div><button class="btn" data-clear="history">Clear recent channels</button> <button class="btn" data-clear="favorites">Reset favourites</button></div></div>`;}
 function render(){
 // Full route rendering must never leave HLS attached to a detached video.
 // Live filters, guide days and favourites use targeted updates instead.
 if(document.getElementById('player-container'))stopPlayback();
 const activeTab=state.page==='live'?(lookup(state.selected).category==='Sports'?'sports':'tv'):state.page;
 const nav=routes.filter(p=>p!=='live').map(p=>`<button type="button" data-page="${p}" data-nav="${p}" aria-label="${routeLabel[p]}" class="${activeTab===p?'active':''}" aria-current="${activeTab===p?'page':'false'}">${icon(routeIcons[p])}<span>${routeLabel[p]}</span></button>`).join('');const content={home:home,tv:tvView,live:liveView,sports:sportsView,guide:guideView,favorites:favoritesView,search:searchView,settings:settingsView}[state.page]();app.innerHTML=`<div class="app-shell"><aside class="sidebar"><div class="brand"><span class="brand-logo">${icon('play')}</span><span>Global TV Hub</span></div><nav class="nav" aria-label="Main navigation">${nav}</nav><div class="sidebar-bottom"><b>Global TV Hub · v${APP_VERSION}</b>Picture-verified audits<br/>Now, next & tomorrow<br/>Source status kept honest</div></aside><main class="main"><header class="topbar"><label class="top-search">${icon('search')}<input id="search-input" type="search" aria-label="Search channels and sports" placeholder="Search channels, shows, sports…" value="${esc(state.search)}" autocomplete="off" /></label><div class="top-right"><button class="mobile-settings" type="button" data-nav="settings" aria-label="Settings" title="Settings">${icon('settings')}</button><span class="date">German TV · Sports · International</span><button id="install-button" class="install-button" ${deferredInstall?'':'hidden'}>Install app</button><div class="avatar">TV</div></div></header>${content}<div class="watch-footnote">Global TV Hub is an independent personal dashboard, not affiliated with listed broadcasters. Channel brands belong to their owners. Availability, rights, subscriptions and geoblocking are controlled by providers.</div></main></div><div class="toast" id="toast" role="status" hidden></div>`;wireDevicePanel();}
function setPlayerStatus(message,isError=false){state.playerStatus=message;state.playerError=isError;const el=document.getElementById('player-status');if(el){el.textContent=message;el.classList.toggle('error',isError);}}
function setAttemptControls(label,disabled=false){document.querySelectorAll('[data-attempt]').forEach(button=>{button.disabled=disabled;button.innerHTML=icon('play')+' '+label;});}
function loadHlsScript(){
 if(window.Hls)return Promise.resolve(window.Hls);
 if(hlsScriptPromise)return hlsScriptPromise;
 const urls=['https://cdn.jsdelivr.net/npm/hls.js@1.7.3/dist/hls.min.js','https://unpkg.com/hls.js@1.7.3/dist/hls.min.js'];
 hlsScriptPromise=new Promise((resolve,reject)=>{
  let i=0;
  function loadNext(){
   if(i>=urls.length){reject(new Error('HLS player unavailable on both CDNs'));return;}
   const script=document.createElement('script');script.src=urls[i++];
   const cleanup=()=>{clearTimeout(timer);script.onload=null;script.onerror=null;};
   const failed=()=>{cleanup();script.remove();loadNext();};
   const timer=setTimeout(failed,12000);
   script.onload=()=>{if(!window.Hls){failed();return;}cleanup();resolve(window.Hls);};
   script.onerror=failed;document.head.appendChild(script);
  }
  loadNext();
 }).catch(err=>{hlsScriptPromise=null;throw err;});
 return hlsScriptPromise;
}
async function attemptPlayback(preferAlternative=false,exactSource=null){
 const c=lookup(state.selected);const candidates=sourcesFor(c).filter(s=>!exactSource||exactSource(s.url));const lastActive=activeSourceUrl;
 stopPlayback();activeSourceUrl=null;const token=playToken;const video=document.getElementById('stream-video');if(!video)return;
 // Mark EME-protected output without inspecting keys or changing provider controls.
 video.addEventListener('encrypted',()=>{video.dataset.recEncrypted='1';},{once:true});
 if(isTest(c)){
   playerCleanup=betaRec.playTestVideo(video);
   document.getElementById('player-overlay')?.setAttribute('hidden','');
   document.getElementById('player-back')?.setAttribute('hidden','');
   setPlayerStatus('App-owned live clock · Recording permitted');
   betaRec.refresh();return;
 }
 if(!candidates.length){setPlayerStatus('No authorised supported stream is available for this channel.',true);return;}
 setAttemptControls('Connecting…',true);
 const overlay=document.getElementById('player-overlay');const backdrop=document.getElementById('player-back');
 const restore=()=>{video.classList.remove('active');if(overlay)overlay.style.display='block';if(backdrop)backdrop.style.display='block';};
 const showVideo=()=>{video.classList.add('active');if(overlay)overlay.style.display='none';if(backdrop)backdrop.style.display='none';};
 const prepare=()=>{if(playbackTimer){clearTimeout(playbackTimer);playbackTimer=null;}if(startupProgressTimer){clearTimeout(startupProgressTimer);startupProgressTimer=null;}if(playerCleanup){playerCleanup();playerCleanup=null;}if(activeHls){activeHls.destroy();activeHls=null;}video.pause();video.removeAttribute('src');video.load();};
 let ordered=[...candidates];const last=workingSources[c.id];
 if(preferAlternative&&lastActive&&ordered.length>1){const idx=ordered.findIndex(s=>s.url===lastActive);if(idx>=0)ordered=[...ordered.slice(idx+1),...ordered.slice(0,idx+1)];}
 else if(c.id!=='ard'&&last&&!linkedSource(c.id)){ordered.sort((a,b)=>(a.url===last?-1:0)-(b.url===last?-1:0));}
 let current=-1;
 function next(reason){
  if(token!==playToken)return;prepare();current++;
  if(current>=ordered.length){recordHealth(c.id,null,'Failed',reason||'No source available');restore();setAttemptControls('Retry in app',false);setPlayerStatus('No compatible stream succeeded'+(reason?` (${reason})`:'')+'. The channel remains inside Global TV Hub; playback is unavailable on this network.',true);return;}
  const src=ordered[current];activeSourceUrl=src.url;setPlayerStatus(`Connecting in app · source ${current+1}/${ordered.length} · ${src.label}…`);showVideo();
  let finished=false;let started=false;let confirmed=false;let firstAdvancingTime=null;
  const fail=(detail)=>{if(finished||token!==playToken)return;finished=true;recordHealth(c.id,src,confirmed?'Interrupted':'Failed',detail);next(detail);};
  const updateConfirmedStatus=()=>{
   if(!confirmed||finished||token!==playToken)return;
   const rendered=video.videoHeight?`${video.videoWidth}×${video.videoHeight}`:'resolution pending';
   recordHealth(c.id,src,'Signal decoded',`Advancing media transport · ${rendered}`);
   const latestVisual=configuredSourceAudit(c)?.result==='programme-blackout'?' Last checked: broadcaster rights notice.':'';
   setAttemptControls('Reconnect',false);setPlayerStatus(`Signal decoded now on this device · ${src.label} · ${rendered}.${latestVisual}`);
  };
  const confirmPlayback=()=>{
   if(confirmed||finished||token!==playToken||video.paused||video.videoWidth<1)return;
   if(firstAdvancingTime===null){firstAdvancingTime=video.currentTime;return;}
   if(video.currentTime-firstAdvancingTime<1.5)return;
   confirmed=true;if(playbackTimer)clearTimeout(playbackTimer);playbackTimer=null;workingSources[c.id]=src.url;persist();
   updateConfirmedStatus();remember(c.id);
  };
  const startDeadline=(ms,detail)=>{if(playbackTimer)clearTimeout(playbackTimer);playbackTimer=setTimeout(()=>{playbackTimer=null;if(!confirmed)fail(detail);},ms);};
  const playing=()=>{
   if(token!==playToken||finished)return;
   if(!started){started=true;startDeadline(6000,'video did not advance');}
   if(confirmed)updateConfirmedStatus();else setPlayerStatus(`Video started · checking playback stability · ${src.label}…`);
  };
  const videoError=()=>fail(video.error?.message||'video error');
   const stalled=()=>{if(token!==playToken||finished||video.paused||video.seeking||startupProgressTimer)return;startupProgressTimer=setTimeout(()=>{startupProgressTimer=null;if(token!==playToken||finished)return;if(!video.paused&&!video.seeking&&video.readyState<3)fail('stream stalled');},16000);};
  const progressing=()=>{if(startupProgressTimer){clearTimeout(startupProgressTimer);startupProgressTimer=null;}confirmPlayback();};
  video.addEventListener('playing',playing);video.addEventListener('error',videoError);video.addEventListener('waiting',stalled);video.addEventListener('timeupdate',progressing);video.addEventListener('resize',updateConfirmedStatus);
  playerCleanup=()=>{video.removeEventListener('playing',playing);video.removeEventListener('error',videoError);video.removeEventListener('waiting',stalled);video.removeEventListener('timeupdate',progressing);video.removeEventListener('resize',updateConfirmedStatus);};
  // Downloading the player and buffering a source use separate time budgets.
  const startNative=()=>{startDeadline(18000,'startup timeout');video.src=src.url;video.play().catch(e=>{if(e.name==='NotAllowedError'){if(playbackTimer)clearTimeout(playbackTimer);playbackTimer=null;setAttemptControls('Play in app',false);setPlayerStatus('Stream loaded, but this browser blocked automatic start. Press Play in app or the video control.');}else fail('playback rejected');});};
  (async()=>{
   if(!src.url.startsWith('https:')&&location.protocol==='https:'){fail('HTTPS is required on this page');return;}
   const nativeHls=!!video.canPlayType('application/vnd.apple.mpegurl');
   try{
    // Safari needs a native media URL for AirPlay. Chromium still uses HLS.js.
    if(nativeHls&&navigator.vendor==='Apple Computer, Inc.'&&typeof video.webkitShowPlaybackTargetPicker==='function'){startNative();return;}
    const Hls=await loadHlsScript();if(token!==playToken||finished||current>=ordered.length)return;
    if(!Hls.isSupported()){if(nativeHls)startNative();else fail('HLS unsupported');return;}
     const hls=new Hls({enableWorker:true,lowLatencyMode:false,capLevelToPlayerSize:false,abrEwmaDefaultEstimate:8000000,maxBufferLength:25,backBufferLength:30});activeHls=hls;
    hls.on(Hls.Events.MEDIA_ATTACHED,()=>{if(token===playToken&&!finished)hls.loadSource(src.url);});
    hls.on(Hls.Events.MANIFEST_PARSED,()=>{if(token!==playToken||finished)return;const preferred=showQualityOptions(hls,c);if(preferred){hls.startLevel=preferred.i;hls.autoLevelCapping=preferred.i;setPlayerStatus(`Connecting in app · adaptive quality, ${preferred.height}p preferred · ${src.label}…`);}video.play().catch(e=>{if(e.name==='NotAllowedError'){if(playbackTimer)clearTimeout(playbackTimer);playbackTimer=null;setAttemptControls('Play in app',false);setPlayerStatus('Stream loaded, but this browser blocked automatic start. Press Play in app or the video control.');}else fail('playback rejected');});});
    let mediaRecoveryAttempted=false;
    hls.on(Hls.Events.ERROR,(_event,data)=>{if(!data.fatal||token!==playToken)return;if(data.type===Hls.ErrorTypes.MEDIA_ERROR&&!mediaRecoveryAttempted){mediaRecoveryAttempted=true;setPlayerStatus('Recovering player decoding inside the app…');hls.recoverMediaError();return;}fail(data.details||data.type||'HLS error');});
    startDeadline(18000,'startup timeout');hls.attachMedia(video);
   }catch(e){if(token!==playToken||finished)return;if(nativeHls)startNative();else fail(e.message||'player load error');}
  })();
 }
 next('');
}
function showQualityOptions(hls,c){
 const select=document.getElementById('quality-select');if(!select)return;
 select.innerHTML='<option value="auto">Auto (adaptive)</option>';const levels=Array.isArray(hls.levels)?hls.levels:[];
 const options=levels.map((level,i)=>({i,height:level.height||0,rate:level.bitrate||0})).filter(x=>x.height>0).sort((a,b)=>b.height-a.height||b.rate-a.rate);
 const seen=new Set();
 for(const level of options){const label=level.height+'p';if(seen.has(label))continue;seen.add(label);const el=document.createElement('option');el.value=String(level.i);el.textContent=label+(level.height>=720?' · HD':'');select.appendChild(el);}
 const ceiling=Number(c?.preferredMaxHeight)||1080;const preferred=options.find(x=>x.height<=ceiling)||options[0]||null;
 select.disabled=false;select.value='auto';return preferred;
}
function getM3u(c){const stream=sourcesFor(c)[0]?.url||'';return `#EXTM3U\n#EXTINF:-1 tvg-name="${c.name.replace(/[\r\n\"<>]/g,'')}" group-title="Global TV Hub",${c.name.replace(/[\r\n]/g,'')}\n${stream}\n`;}
function exportVlc(id){const c=lookup(id);if(!sourcesFor(c).length)return toast('This channel has no configured playback source.');const blob=new Blob([getM3u(c)],{type:'audio/x-mpegurl;charset=utf-8'});const object=URL.createObjectURL(blob);const a=document.createElement('a');a.href=object;a.download='global-tv-hub-'+c.id+'.m3u';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(object),1500);toast('VLC playlist downloaded. Open it in VLC; regional restrictions still apply.');}
async function copyStream(id){const c=lookup(id);if(!sourcesFor(c).length)return;try{await navigator.clipboard.writeText(sourcesFor(c)[0].url);toast('Stream URL copied for VLC.');}catch{toast('Clipboard unavailable. Use Export for VLC instead.');}}
function selectChannel(id){if(!channels.some(c=>c.id===id))return;state.selected=id;state.guideDay=0;navigate('live');}
function addCustom(name,url){if(customChannels.length>=150)throw Error('Maximum of 150 custom channels.');if(!safeUrl(url))throw Error('Enter a valid http(s) stream URL.');const cleaned=name.trim().slice(0,60);if(!cleaned)throw Error('Channel name cannot be empty.');const id='custom-'+cryptoSafeId();const ch={id,name:cleaned,short:cleaned.slice(0,12),category:'Custom',genre:'Your playlist · Unverified',color:'#34598a',official:null,stream:safeUrl(url),geo:'Source not validated',brand:'custom'};customChannels.push(ch);channels=[...fixedChannels,...customChannels];persist();}
function cryptoSafeId(){return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);}
function parseM3u(content){const lines=content.replace(/^\uFEFF/,'').split(/\r?\n/);if(!lines[0]?.trim().startsWith('#EXTM3U'))throw Error('This is not a recognised M3U playlist.');let pending=null;let count=0;for(const raw of lines.slice(1)){const l=raw.trim();if(l.startsWith('#EXTINF')){const m=l.match(/tvg-name="([^"]+)"/);pending=(m?m[1]:l.split(',').slice(1).join(','))||'IPTV Channel';}else if(l.startsWith('#')){continue;}else if(pending&&safeUrl(l)){if(customChannels.length>=150)break;addCustom(pending,l);count++;pending=null;}}return count;}
app.addEventListener('click', e => {const el=e.target.closest('[data-nav],[data-open-region],[data-channel],[data-official],[data-attempt],[data-device],[data-next-source],[data-rights],[data-fav],[data-copy],[data-m3u],[data-filter],[data-tv-filter],[data-sport-filter],[data-guide-day],[data-guide-filter],[data-remove],[data-clear],[data-link-channel],[data-unlink],#import-button,#install-button');if(!el)return;if(el.dataset.openRegion){navigate('tv',{tvFilter:el.dataset.openRegion});return;}if(el.dataset.nav){navigate(el.dataset.nav);return;}if(el.dataset.channel){selectChannel(el.dataset.channel);return;}if(el.dataset.official){const c=lookup(el.dataset.official);if(c.official)openOfficial(c.official);else toast('This custom channel has no official broadcaster page.');return;}if(el.dataset.device){void deviceAction(el.dataset.device);return;}if(el.dataset.attempt){attemptPlayback();return;}if(el.dataset.nextSource){attemptPlayback(true);return;}if(el.dataset.rights){recordHealth(state.selected,{label:'Broadcaster feed'},'Programme blocked','Viewer confirmed a rights slate instead of the advertised programme');if(!lookup(state.selected).automaticFallbackOnly&&sourcesFor(lookup(state.selected)).length>1)attemptPlayback(true);else setPlayerStatus('Programme blocked on this feed. Availability can vary by programme.',true);return;}if(el.dataset.linkChannel){state.linkChannel=el.dataset.linkChannel;navigate('settings');return;}if(el.dataset.unlink){const select=document.getElementById('feed-channel');if(select?.value){delete linkedFeeds[select.value];delete workingSources[select.value];persist();render();toast('Linked source removed.');}return;}if(el.dataset.fav){toggleFavorite(el.dataset.fav);return;}if(el.dataset.copy){copyStream(el.dataset.copy);return;}if(el.dataset.m3u){exportVlc(el.dataset.m3u);return;}if(el.dataset.filter){state.filter=el.dataset.filter;updateChannelList();return;}if(el.dataset.tvFilter){state.tvFilter=el.dataset.tvFilter;render();return;}if(el.dataset.sportFilter){state.sportsFilter=el.dataset.sportFilter;render();return;}if(Object.prototype.hasOwnProperty.call(el.dataset,'guideDay')){state.guideDay=Math.max(0,Math.min(2,Number(el.dataset.guideDay)||0));if(state.page==='live')updateChannelSchedule();else render();return;}if(el.dataset.guideFilter){state.guideFilter=el.dataset.guideFilter;render();return;}if(el.dataset.remove){customChannels=customChannels.filter(c=>c.id!==el.dataset.remove);channels=[...fixedChannels,...customChannels];if(state.selected===el.dataset.remove)state.selected='ard';persist();render();toast('Custom channel removed.');return;}if(el.dataset.clear==='health'){streamHealth={};storage.set('streamHealth',streamHealth);render();toast('Playback diagnostics cleared.');return;}if(el.dataset.clear==='history'){recent=[];persist();render();toast('Recent channels cleared.');return;}if(el.dataset.clear==='favorites'){fav.clear();persist();render();toast('Favourites cleared.');return;}if(el.id==='install-button'&&deferredInstall){deferredInstall.prompt();deferredInstall=null;render();return;}if(el.id==='import-button'){const file=document.getElementById('m3u-file')?.files?.[0];if(!file)return toast('Choose a playlist file first.');if(file.size>1024*1024)return toast('Playlist must be smaller than 1 MB.');file.text().then(t=>{const n=parseM3u(t);render();toast(`Imported ${n} playlist channels.`);}).catch(e=>toast(e.message));}});
app.addEventListener('change',e=>{if(e.target.id!=='quality-select'||!activeHls)return;
 const value=e.target.value;
 if(value==='auto'){activeHls.currentLevel=-1;setPlayerStatus('Automatic quality selected.');return;}
 const idx=Number(value);if(!Number.isInteger(idx)||idx<0||idx>=activeHls.levels.length)return;
 activeHls.currentLevel=idx;setPlayerStatus('Selected '+(activeHls.levels[idx].height||'available')+'p from broadcaster manifest.');
});
app.addEventListener('submit',e=>{if(e.target.id==='link-feed-form'){e.preventDefault();const form=e.target;const id=form.elements.channel.value;const u=safeUrl(form.elements.url.value);if(!channels.some(c=>c.id===id)||!u||!u.startsWith('https:')||!(/\.m3u8?(?:[?#]|$)/i.test(u))){toast('Please enter an authorised HTTPS HLS (.m3u8) URL.');return;}linkedFeeds[id]=u;delete workingSources[id];persist();state.linkChannel=id;render();toast('Source linked to '+lookup(id).name+'. Open Live TV to test playback here.');return;}if(e.target.id!=='custom-form')return;e.preventDefault();const form=e.target;try{addCustom(form.elements.name.value,form.elements.url.value);render();toast('Custom channel added.');}catch(err){toast(err.message||'Unable to add channel.');}});
app.addEventListener('input',e=>{if(e.target.id==='search-input'){const pos=e.target.selectionStart;state.search=e.target.value;if(state.page==='live')stopPlayback();state.page='search';window.history.replaceState(null,'','#search');render();const input=document.getElementById('search-input');input.focus();input.setSelectionRange(pos,pos);}});
window.addEventListener('hashchange',()=>{const parsed=window.TV_CAST?.parseRoute(location.hash,fixedChannels)||{route:location.hash.slice(1)};const p=parsed.route;if(routes.includes(p)&&(p!==state.page||(parsed.id&&parsed.id!==state.selected)))navigate(p,parsed.id?{selected:parsed.id}:{});});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;const button=document.getElementById('install-button');if(button)button.hidden=false;});
const initialRoute=window.TV_CAST?.parseRoute(location.hash,fixedChannels)||{route:location.hash.slice(1)};
state.page=tvMode?'live':routes.includes(initialRoute.route)?initialRoute.route:'home';if(initialRoute.id)state.selected=initialRoute.id;
render();
if(tvMode)setupTvRemote();
loadEpg();
function setupTvRemote(){
 const controls=()=>Array.from(document.querySelectorAll('.player-actions [data-attempt], #channel-list-panel [data-channel]')).filter(el=>el.offsetWidth>0&&!el.disabled);
 const playerButton=()=>document.querySelector('.player-actions [data-attempt]');
 const initial=playerButton();if(initial)initial.focus();
 document.addEventListener('keydown',e=>{
  if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;
  if(e.target?.matches?.('video, input, select, iframe'))return;
  const items=controls();if(!items.length)return;
  const active=document.activeElement, index=items.indexOf(active);
  let move=e.key==='ArrowDown'||e.key==='ArrowRight'?1:-1;
  if(e.key==='ArrowRight'&&active===playerButton())move=1;
  const target=items[Math.max(0,Math.min(items.length-1,index<0?0:index+move))];
  if(target){e.preventDefault();target.focus();}
 });
 app.addEventListener('click',e=>{if(e.target.closest('#channel-list-panel [data-channel]')){const p=playerButton();if(p&&!p.disabled)p.focus();}});
}
function refreshGuideClock(){
 if(document.visibilityState==='hidden')return;
 if(Date.now()-epgLastRequest>30*60*1000){loadEpg();return;}
 if(state.page==='live'&&state.guideDay===0)updateChannelSchedule();
 else if(state.page==='guide'&&state.guideDay===0){
   const rows=document.getElementById('epg-rows');
   if(rows&&!rows.contains(document.activeElement))rows.innerHTML=channels.filter(guideGroupMatches).map(guideOverviewRow).join('');
 }
}
if(typeof setInterval==='function')setInterval(refreshGuideClock,60000);
if(typeof document.addEventListener==='function')document.addEventListener('visibilitychange',refreshGuideClock);

if('serviceWorker'in navigator && (location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1')){
 const sw=navigator.serviceWorker;
 const expectedShell='global-tv-hub-beta-shell-rec4-local';
 let reloading=false;
 sw.addEventListener('message',evt=>{
   if(!reloading&&evt.source===sw.controller&&evt.data?.type==='gtvh-shell-version'&&evt.data.cache!==expectedShell){
     reloading=true;location.reload();
   }
 });
 sw.addEventListener('controllerchange',()=>sw.controller?.postMessage({type:'gtvh-shell-version'}));
 sw.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
   let lastCheck=0;
   const checkUpdate=()=>{
     if(document.visibilityState==='hidden'||Date.now()-lastCheck<30000)return;
     if(!reg)return;lastCheck=Date.now();reg.update().catch(()=>{});
   };
   document.addEventListener('visibilitychange',checkUpdate);
   checkUpdate();
 }).catch(()=>{});
}
})();
