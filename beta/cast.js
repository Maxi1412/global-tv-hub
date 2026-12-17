/* Public-channel casting. The receiver requests the broadcast directly from the provider. */
((root)=>{
'use strict';
let sdkPromise=null;
function parseRoute(hash,channels){
 const [route,query]=String(hash||'').replace(/^#/,'').split('?');
 const id=route==='live'?new URLSearchParams(query||'').get('channel'):null;
 return {route,id:id&&channels.some(c=>c.id===id)?id:null};
}
function channelLink(href,id){
 const u=new URL(href);
 u.search='';u.hash='live?channel='+encodeURIComponent(id);
 return u.href;
}
function tvLink(href,id){
 const u=new URL('./tv.html',href);return id?channelLink(u.href,id):u.href;
}
function noCastDevices(ctx,framework){
 const unavailable=framework?.CastState?.NO_DEVICES_AVAILABLE;
 return !!unavailable&&ctx?.getCastState?.()===unavailable;
}
function mediaType(url){
 try{
  const u=new URL(url);
  if(u.protocol!=='https:'||u.username||u.password)return null;
  if(/\.m3u8?$/i.test(u.pathname))return 'application/x-mpegURL';
  if(/\.mpd$/i.test(u.pathname))return 'application/dash+xml';
  if(/\.mp4$/i.test(u.pathname))return 'video/mp4';
 }catch{}
 return null;
}
function publicCandidate(channel,active){
 const listed=[channel.stream,...(channel.streams||[]).map(s=>s.url)];
 const candidates=listed.map(value=>{try{return new URL(value).href;}catch{return null;}}).filter(u=>u&&mediaType(u));
 return candidates.includes(active)?active:candidates[0]||null;
}
function context(){
 if(!root.cast?.framework||!root.chrome?.cast?.media)return null;
 const cf=root.cast.framework;
 const ctx=cf.CastContext.getInstance();
 ctx.setOptions({receiverApplicationId:root.chrome.cast.media.DEFAULT_MEDIA_RECEIVER_APP_ID,autoJoinPolicy:root.chrome.cast.AutoJoinPolicy.ORIGIN_SCOPED});
 return ctx;
}
function prepare(){
 if(sdkPromise)return sdkPromise;
 sdkPromise=new Promise((resolve,reject)=>{
  try{const ready=context();if(ready){resolve(ready);return;}}catch(e){reject(e);return;}
  const script=document.createElement('script');
  let done=false;
  const finish=(error,ctx)=>{
   if(done)return;done=true;clearTimeout(timer);delete root.__onGCastApiAvailable;
   script.onerror=null;if(error){script.remove();reject(error);}else resolve(ctx);
  };
  const timer=setTimeout(()=>finish(new Error('Google Cast did not initialise.')),9000);
  root.__onGCastApiAvailable=(available)=>{
   try{const ctx=available&&context();ctx?finish(null,ctx):finish(new Error('Google Cast is unavailable in this browser.'));}catch(e){finish(e);}
  };
  script.onerror=()=>finish(new Error('Google Cast could not load.'));
  script.src='https://www.gstatic.com/cv/js/sender/v1/cast_sender.js?loadCastFramework=1';script.async=true;document.head.appendChild(script);
 }).catch(e=>{sdkPromise=null;throw e;});
 return sdkPromise;
}
function loadRequest(name,url,castMedia,fmp4=false){
 const type=mediaType(url);
 if(!type)throw new Error('This feed cannot be sent directly to Google Cast.');
 const media=new castMedia.MediaInfo(url,type);
 media.metadata=new castMedia.GenericMediaMetadata();
 media.metadata.title=name;
 media.streamType=type==='video/mp4'?castMedia.StreamType.BUFFERED:castMedia.StreamType.LIVE;
 if(type==='application/x-mpegURL'&&fmp4){
  media.hlsSegmentFormat=castMedia.HlsSegmentFormat.FMP4;
  media.hlsVideoSegmentFormat=castMedia.HlsVideoSegmentFormat.FMP4;
 }
 const request=new castMedia.LoadRequest(media);request.autoplay=true;return request;
}
async function inspectFmp4(url){
 // A bounded two-manifest check; failure leaves the receiver's normal format detection in place.
 if(mediaType(url)!=='application/x-mpegURL')return false;
 const ctl=new AbortController();const timeout=setTimeout(()=>ctl.abort(),2800);
 try{
  const fetchText=async target=>{
   if(mediaType(target)!=='application/x-mpegURL'&&new URL(target).protocol!=='https:')return null;
   const r=await fetch(target,{credentials:'omit',signal:ctl.signal});return r.ok?{text:await r.text(),url:r.url||target}:null;
  };
  const master=await fetchText(url);
  if(!master||!master.text.startsWith('#EXTM3U'))return false;
  if(/^#EXT-X-MAP:/m.test(master.text))return true;
  const match=master.text.match(/^#EXT-X-STREAM-INF:[^\r\n]*[\r\n]+([^#\r\n][^\r\n]*)/m);
  const variant=match&&await fetchText(new URL(match[1].trim(),master.url).href);
  return !!variant&&/^#EXT-X-MAP:/m.test(variant.text);
 }catch{return false;}finally{clearTimeout(timeout);}
}
const api={parseRoute,channelLink,tvLink,noCastDevices,mediaType,publicCandidate,prepare,loadRequest,inspectFmp4};
if(typeof module==='object'&&module.exports)module.exports=api;else root.TV_CAST=api;
})(typeof window==='object'?window:globalThis);
