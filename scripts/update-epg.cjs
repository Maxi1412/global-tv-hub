/**
 * Build the small, same-origin EPG snapshot consumed by the static PWA.
 *
 * The upstream country guides are intentionally downloaded only by this
 * maintenance script. Shipping their multi-megabyte XML files to every phone
 * would be wasteful, so this script keeps only mapped Global TV Hub channels
 * and a rolling three-day window.
 */
const { readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { gzipSync, gunzipSync } = require('node:zlib');

const root = join(__dirname, '..');
const provider = 'IPTV-EPG.org';
const sourceBase = 'https://iptv-epg.org/files';
const rakutenChannels = Object.freeze({
  fifaplusfast: { market:'de', classification:'307', channelId:'fifa-plus-de-new', numericalId:6132 },
  fifapluses: { market:'es', classification:'5', channelId:'fifa-plus-es-new', numericalId:6128 }
});
const rakutenBase = 'https://gizmo.rakuten.tv/v3/live_channels/';
const rakutenProvider = 'Rakuten TV';
const plutoBase='https://api.pluto.tv/v2/channels';
const plutoChannels=Object.freeze({
  pgatourfast:{channelId:'5de94dacb394a300099fa22a',slug:'pga-tour',country:'us',aggregate:false},
  rallyfast:{channelId:'696e02423b9ce349c90edef9',slug:'rally-tv-es',country:'es',aggregate:true}
});


const knownChannelMap = Object.freeze({
  "es-clan": ['tdt-es', "Clan.TV"],
  "es-la-8-mediterraneo": ['tdt-es', "8M.TV"],
  "es-bon-dia-tv": ['tdt-es', "BonDiaTV_CAT.TV"],
  "es-rtve-la-promesa": ['tdt-es', "RTVE_Promesa.TV"],
  "es-bom-cine": ['tdt-es', "BOM.TV"],
  "es-squirrel": ['tdt-es', "Squirrel.TV"],
  "es-tvg": ['tdt-es', "TVGAL.TV"],
  "es-tvg-2": ['tdt-es', "TVG2.TV"],
  "es-tv-canaria": ['tdt-es', "Canarias.TV"],
  "es-etb-1": ['tdt-es', "ETB1.TV"],
  "es-etb-2": ['tdt-es', "ETB2.TV"],
  "es-tv3": ['tdt-es', "TV3.TV"],
  "es-33": ['tdt-es', "C33.TV"],
  "es-3catinfo": ['tdt-es', "324.TV"],
  "es-squirrel2": ['tdt-es', "Squirrel2.TV"],
  "es-el-toro-tv": ['tdt-es', "ElToroTV.TV"],
  "es-negocios-tv": ['tdt-es', "Negocios.TV"],
  "es-esport3": ['tdt-es', "E3.TV"],
  "es-hola-play": ['tdt-es', "HOLA_Play.TV"],
  "es-cuentame-rtve": ['tdt-es', "RTVE_Cuentame.TV"],
  "es-somos-cine-rtve": ['tdt-es', "RTVE_SomosCine.TV"],
  "es-7tv-andalucia": ['tdt-es', "7TV_Andalucía.TV"],
  "es-onda-cadiz": ['tdt-es', "OndaCadiz.TV"],
  "es-interalmeria-tv": ['tdt-es', "InterAlmeria.TV"],
  "es-beteve": ['tdt-es', "BTV.TV"],
  "es-canal-extremadura": ['tdt-es', "Extremadura.TV"],
  "es-popular-tv-murcia": ['tdt-es', "PopularMU.TV"],

  alexberlin: ['de', 'ALEXBerlin.de'],
  dokusat: ['de', 'dokusat.de'],
  hr: ['de', 'hr.de'],
  brnorth: ['de', 'BRFernsehenNord.de'],
  terramater: null,
  redbulltv: ['de', 'RedBullTV.de'],
  morethansports: ['de', 'MoreThanSportsTV.de'],
  la1: ['es', 'LA1.es'],
  la2: ['es', 'LA2.es'],
  rtve24: ['es', '24Horas.es'],
  telemadrid: ['es', 'Telemadrid.es'],
  canalsur: ['es', 'CanalSurAndalucia.es'],
  teledeporte: ['es', 'Teledeporte.es'],
  df1: ['de', 'DF1.de'],
  motorvision: ['de', 'MOTORVISIONTV.de'],
  worldfreesports: ['de', 'WorldofFreesports.de'],
  fifaplusfast: null,
  tennischannel: null,
  billiardtv: null,
  flohockey: null,
  ard: ['de', 'DasErste.de'],
  zdf: ['de', 'ZDF.de'],
  rtl: ['de', 'RTL.de'],
  prosieben: ['de', 'ProSieben.de'],
  sat1: ['de', 'SAT1.de'],
  kabeleins: ['de', 'KabelEins.de'],
  arte: ['de', 'ARTE.de'],
  '3sat': ['de', '3sat.de'],
  zdfinfo: ['de', 'ZDFinfo.de'],
  zdfneo: ['de', 'zdf_neo.de'],
  tagesschau24: ['de', 'tagesschau24.de'],
  phoenix: ['de', 'phoenix.de'],
  one: ['de', 'ONE.de'],
  kika: ['de', 'KiKA.de'],
  ndrworld: ['de', 'NDR.de'],
  wdr: ['de', 'WDR.de'],
  hamburg1: ['de', 'Hamburg1.de'],
  nrwision: ['de', 'nrwision.de'],
  qvc: ['de', 'QVC.de'],
  dw: ['de', 'DW.de'],
  dwes: ['es', 'DeutscheWelle.es'],
  ardalpha: ['de', 'ARD-alpha.de'],
  brsouth: ['de', 'BRFernsehenSud.de'],
  rtlzwei: ['de', 'RTLZWEI.de'],
  ntv: ['de', 'n-tv.de'],
  vox: ['de', 'VOX.de'],
  // BEGIN EXPANSION
  superrtl: ["de","SuperRTL.de"],
  nitro: ["de","NITRO.de"],
  rtlup: ["de","RTLup.de"],
  voxup: ["de","VOXup.de"],
  dmax: ["de","DMAX.de"],
  tlc: ["de","TLC.de"],
  kabeleinsdoku: ["de","KabelEinsDoku.de"],
  prosiebenmaxx: ["de","ProSiebenMAXX.de"],
  swrbw: ["de","SWRBW.de"],
  welt: ["de","WELT.de"],
  disneyde: ["de","DisneyChannel.de"],
  // This feed shares its evening slot with Comedy Central +1.
  nickde: ["de","NickComedyCentral+1.de"],
  beinxtraes: null,
  pgatourfast: null,
  rallyfast: null,
  fifapluses: null,
  // END EXPANSION
  skyde1: ['de', 'SkySport1.de'],
  skyde2: ['de', 'SkySport2.de'],
  skydef1: ['de', 'SkySportF1.de'],
  skydepl: ['de', 'SkySportPremierLeague.de'],
  skyukmain: ['gb', 'SkySportsMainEvent.uk'],
  skyukf1: ['gb', 'SkySportsF1.uk'],
  skyukpl: ['gb', 'SkySportsPremierLeague.uk'],
  eurosportde: ['de', 'Eurosport1.de'],
  eurosportes: ['es', 'Eurosport1.es'],
  skybuli: ['de', 'SkySportBundesliga.de'],
  skytop: ['de', 'SkySportTopEvent.de'],
  skymix: ['de', 'SkySportMix.de'],
  skyukfootball: ['gb', 'SkySportsFootball.uk'],
  skyukcricket: ['gb', 'SkySportsCricket.uk'],
  skyuktennis: ['gb', 'SkySportsTennis.uk'],
  daznf1es: ['es', 'DAZNF1.es'],
  sport1free: ['de', 'SPORT1.de'],
  sport1: ['de', 'SPORT1.de']
});
const catalogueScope={window:{}};
require('node:vm').runInNewContext(readFileSync(join(root,'data.js'),'utf8'),catalogueScope,{filename:'data.js'});
const channelMap=Object.freeze(Object.fromEntries(catalogueScope.window.TV_DATA.channels.map(c=>[c.id,knownChannelMap[c.id]??null])));


function decodeXml(value = '') {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, number) => String.fromCodePoint(Number(number)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function textOf(body, tag) {
  const match = body.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return match ? decodeXml(match[1]).slice(0, tag === 'desc' ? 480 : 180) : '';
}

function parseXmltvDate(value) {
  const match = String(value).trim().match(/^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})(?:\s*([+-])(\d{2})(\d{2})|\s+UTC)?$/);
  if (!match) return null;
  const [, year, month, day, hour, minute, second, sign, offsetHour, offsetMinute] = match;
  let time = Date.UTC(+year, +month - 1, +day, +hour, +minute, +second);
  const nominal = new Date(time);
  if (nominal.getUTCFullYear()!==+year || nominal.getUTCMonth()!==+month-1 || nominal.getUTCDate()!==+day || nominal.getUTCHours()!==+hour || nominal.getUTCMinutes()!==+minute || nominal.getUTCSeconds()!==+second || (sign && (+offsetHour>23 || +offsetMinute>59))) return null;
  if (sign) {
    const offset = (+offsetHour * 60 + +offsetMinute) * 60_000;
    time += sign === '+' ? -offset : offset;
  }
  return new Date(time);
}

async function download(country) {
  const url = country==='tdt-es'?'https://www.tdtchannels.com/epg/TV.xml.gz':`${sourceBase}/epg-${country}.xml.gz`;
  const response = await fetch(url, {
    redirect: 'follow',
    signal: AbortSignal.timeout(25000),
    headers: { 'user-agent': 'Global-TV-Hub-EPG/0.12 (+https://github.com/Maxi1412/global-tv-hub)' }
  });
  if (!response.ok) throw new Error(`${url} returned HTTP ${response.status}`);
  const compressed = Buffer.from(await response.arrayBuffer());
  if (compressed[0] !== 0x1f || compressed[1] !== 0x8b) throw new Error(`${url} did not return gzip data`);
  return {
    country,
    url,
    lastModified: response.headers.get('last-modified'),
    xml: gunzipSync(compressed).toString('utf8')
  };
}

function programmesFor(xml, xmltvIds, minTime, maxTime) {
  const wanted = new Set(xmltvIds);
  const results = Object.fromEntries(xmltvIds.map(id => [id, []]));
  const programmePattern = /<programme\s+([^>]*?)>([\s\S]*?)<\/programme>/g;
  for (const match of xml.matchAll(programmePattern)) {
    const attrs = match[1];
    const channel = attrs.match(/\bchannel="([^"]+)"/)?.[1];
    if (!wanted.has(channel)) continue;
    const start = parseXmltvDate(attrs.match(/\bstart="([^"]+)"/)?.[1]);
    const stop = parseXmltvDate(attrs.match(/\bstop="([^"]+)"/)?.[1]);
    if (!start || !stop || stop <= minTime || start >= maxTime || stop <= start) continue;
    const title = textOf(match[2], 'title');
    if (!title) continue;
    const entry = { start: start.toISOString(), stop: stop.toISOString(), title };
    const subtitle = textOf(match[2], 'sub-title');
    const category = textOf(match[2], 'category');
    if (subtitle) entry.subtitle = subtitle;
    if (category) entry.category = category;
    results[channel].push(entry);
  }
  for (const list of Object.values(results)) list.sort((a, b) => a.start.localeCompare(b.start));
  return results;
}

function compactWindow(list, minTime, maxTime) {
  // A fixed number of entries per calendar day truncated channels with short shows.
  // Limit by actual broadcast window instead, preserving overnight programmes.
  const seen = new Set();
  return [...list].sort((a,b)=>a.start.localeCompare(b.start)||a.stop.localeCompare(b.stop)).filter(programme=>{
    const start=Date.parse(programme.start), stop=Date.parse(programme.stop);
    const key=programme.start+'|'+programme.stop+'|'+programme.title;
    if (!programme.title||!Number.isFinite(start)||!Number.isFinite(stop)||start>=stop||stop<=+minTime||start>=+maxTime||seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function parseRakuten(payload, spec) {
  const d=payload?.data;
  if (d?.id!==spec.channelId||d.numerical_id!==spec.numericalId||d.content_aggregator_id!=='Wurl'||!Array.isArray(d.live_programs)) throw new Error('Rakuten channel identity did not match '+spec.channelId);
  const clip=(v,n)=>typeof v==='string'?v.replace(/\s+/g,' ').trim().slice(0,n):'';
  return d.live_programs.flatMap(p=>{
    const start=Date.parse(p.starts_at),stop=Date.parse(p.ends_at);
    if (!Number.isFinite(start)||!Number.isFinite(stop)||stop<=start||!clip(p.title,180)) return [];
    const title=clip(p.title,180);
    const programme={start:new Date(start).toISOString(),stop:new Date(stop).toISOString(),title:p.is_live===false?(title.replace(/^En directo\s*[|:–-]\s*/i,'')||title):title};
    if(clip(p.description,480))programme.description=clip(p.description,480);
    if(clip(p.subtitle,180))programme.subtitle=clip(p.subtitle,180);
    if(clip(p.genres?.[0]?.name,100))programme.category=clip(p.genres[0].name,100);
    // Rakuten explicitly exposes rerun status. A programme titled "En directo" can be a replay.
    if(typeof p.is_live==='boolean')programme.live=p.is_live;
    return [programme];
  });
}
async function downloadRakuten(spec,generatedAt){
  const hour=3600000, anchor=Math.floor(+generatedAt/hour)*hour;
  const minTime=new Date(anchor-2*hour), maxTime=new Date(anchor+67*hour);
  const u=new URL(spec.channelId,rakutenBase);
  u.search=new URLSearchParams({classification_id:spec.classification,device_identifier:'web',locale:spec.market,market_code:spec.market,device_stream_audio_quality:'2.0',device_stream_hdr_type:'NONE',device_stream_video_quality:'FHD',epg_duration_minutes:'360',epg_starts_at:minTime.toISOString(),epg_ends_at:maxTime.toISOString()});
  const response=await fetch(u,{signal:AbortSignal.timeout(15000)});
  if(!response.ok)throw new Error('Rakuten returned HTTP '+response.status);
  return parseRakuten(await response.json(),spec);
}
function parsePluto(payload,spec){
  const d=Array.isArray(payload)?payload.find(c=>c?._id===spec.channelId):payload;
  if(d?._id!==spec.channelId||d.slug!==spec.slug||!Array.isArray(d.timelines))throw new Error('Pluto channel identity did not match '+spec.channelId);
  return d.timelines.flatMap(p=>{
    const start=Date.parse(p.start),stop=Date.parse(p.stop);
    const title=typeof p.title==='string'?p.title.trim().slice(0,180):'';
    const description=typeof p.episode?.description==='string'?p.episode.description.trim().slice(0,480):'';
    if(!title||!Number.isFinite(start)||!Number.isFinite(stop)||stop<=start||/^no (?:info|program(?:me)? information)(?: available)?[.!]?$/i.test(description)||/^(?:pga tour|rally[. ]?tv(?: fast\+?)?|no info available)$/i.test(title)) return [];
    return [{start:new Date(start).toISOString(),stop:new Date(stop).toISOString(),title,...(description?{description}:{})}];
  });
}
async function downloadPluto(spec,generatedAt){
  const hour=3600000, anchor=Math.floor(+generatedAt/hour)*hour;
  const u=new URL(plutoBase+(spec.aggregate?'':'/'+spec.channelId));
  u.search=new URLSearchParams({start:new Date(anchor-2*hour).toISOString(),stop:new Date(anchor+24*hour).toISOString()});
  const response=await fetch(u,{signal:AbortSignal.timeout(20000),headers:{'accept':'application/json','accept-language':spec.country==='es'?'es-ES':'en-US'}});
  if(!response.ok)throw new Error('Pluto returned HTTP '+response.status);
  return parsePluto(await response.json(),spec);
}
const beinPlex={channelId:'6a1610bebdf296985fd95603-64a8903d273b89c4e7396553',country:'us',url:'https://i.mjh.nz/Plex/us.xml.gz'};
async function downloadBeinPlex(minTime,maxTime){
  const res=await fetch(beinPlex.url,{signal:AbortSignal.timeout(20000)});
  if(!res.ok)throw new Error('Plex guide returned HTTP '+res.status);
  const bytes=Buffer.from(await res.arrayBuffer());
  const xml=(bytes[0]===0x1f&&bytes[1]===0x8b?gunzipSync(bytes):bytes).toString('utf8');
  const id=beinPlex.channelId;
  const entry=[...xml.matchAll(/<channel\s+([^>]*)>([\s\S]*?)<\/channel>/g)].find(x=>x[1].includes('id="'+id+'"'));
  if(!entry||!/^beIN Sports Xtra en Español$/i.test(textOf(entry[2],'display-name')))throw new Error('Spanish beIN channel identity did not match Plex');
  return (programmesFor(xml,[id],minTime,maxTime)[id]||[]).filter(p=>!/^Episode \d+$/i.test(p.title)||p.subtitle);
}
function previousSnapshot(){
  try{return JSON.parse(gunzipSync(readFileSync(join(root,'epg.json.gz'))));}catch{return null;}
}

async function main() {
  const generatedAt = new Date();
  const minTime = new Date(generatedAt.getTime() - 26 * 60 * 60_000);
  const maxTime = new Date(generatedAt.getTime() + 78 * 60 * 60_000);
  const countries = [...new Set(Object.values(channelMap).filter(Boolean).map(([country]) => country))];
  const previous=previousSnapshot();
  const [downloads,extra,pluto,plex]=await Promise.all([
    Promise.all(countries.map(country=>country!=='tdt-es'?download(country):download(country).catch(e=>{
      console.warn('Optional TDTChannels guide: '+e.message);return null;
    }))),
    Promise.all(Object.entries(rakutenChannels).map(async ([id,spec])=>{
      // The public EPG is available to the build job; it sends no browser CORS header.
      try{const rows=await downloadRakuten(spec,generatedAt);if(!rows.length)throw new Error('No named programmes');return [id,rows,true];}
      catch(e){console.warn('Optional Rakuten guide for '+id+': '+e.message);return [id,previous?.mappings?.[id]?.channelId===spec.channelId?previous.channels[id]||[]:[],false];}
    })),
    Promise.all(Object.entries(plutoChannels).map(async ([id,spec])=>{
      try{const rows=await downloadPluto(spec,generatedAt);if(!rows.length)throw new Error('No named programmes');return [id,rows,true];}
      catch(e){console.warn('Optional Pluto guide for '+id+': '+e.message);return [id,previous?.mappings?.[id]?.channelId===spec.channelId?previous.channels[id]||[]:[],false];}
    })),
    downloadBeinPlex(minTime,maxTime).then(list=>{if(!list.length)throw new Error('No named programmes');return [list,true];}).catch(e=>{
      console.warn('Optional Plex guide for beinxtraes: '+e.message);
      return [previous?.mappings?.beinxtraes?.channelId===beinPlex.channelId?previous.channels.beinxtraes||[]:[],false];
    })
  ]);
  const byCountry = {};

  for (const source of downloads.filter(Boolean)) {
    const ids = [...new Set(Object.values(channelMap)
      .filter(mapping => mapping?.[0] === source.country)
      .map(([, xmltvId]) => xmltvId))];
    byCountry[source.country] = programmesFor(source.xml, ids, minTime, maxTime);
  }

  const channels = {};
  const mappings = {};
  for (const [appId, mapping] of Object.entries(channelMap)) {
    if (!mapping) {
      channels[appId] = [];
      mappings[appId] = null;
      continue;
    }
    const [country, xmltvId] = mapping;
    const previousExact=previous?.mappings?.[appId]?.country===country&&previous?.mappings?.[appId]?.xmltvId===xmltvId?previous.channels[appId]:[];
    channels[appId] = compactWindow(byCountry[country]?.[xmltvId] ?? previousExact ?? [], minTime, maxTime);
    mappings[appId] = { country, xmltvId, ...(country==='tdt-es'?{provider:'TDTChannels'}:{}) };
  }

  for (const [appId,list,fresh] of extra){
    const spec=rakutenChannels[appId];
    channels[appId]=compactWindow(list,minTime,maxTime);
    mappings[appId]={provider:rakutenProvider,country:spec.market,channelId:spec.channelId,generatedAt:fresh?generatedAt.toISOString():previous?.mappings?.[appId]?.generatedAt||null};
  }
  for (const [appId,list,fresh] of pluto){
    const spec=plutoChannels[appId];
    channels[appId]=compactWindow(list,minTime,maxTime);
    mappings[appId]={provider:'Pluto TV',country:spec.country,channelId:spec.channelId,generatedAt:fresh?generatedAt.toISOString():previous?.mappings?.[appId]?.generatedAt||null};
  }
  channels.beinxtraes=compactWindow(plex[0],minTime,maxTime);
  mappings.beinxtraes={provider:'Plex',country:beinPlex.country,channelId:beinPlex.channelId,generatedAt:plex[1]?generatedAt.toISOString():previous?.mappings?.beinxtraes?.generatedAt||null};
  const output = {
    schemaVersion: 1,
    generatedAt: generatedAt.toISOString(),
    validFrom: minTime.toISOString(),
    validTo: maxTime.toISOString(),
    provider: {
      name: provider,
      page: 'https://iptv-epg.org/guides',
      format: 'XMLTV',
      sources: downloads.filter(Boolean).map(({ country, url, lastModified }) => ({ country, url, lastModified }))
    },
    secondaryProviders: [{name:'TDTChannels',page:'https://www.tdtchannels.com/epg/',format:'XMLTV'},{name:rakutenProvider,page:'https://www.rakuten.tv/',format:'public JSON programme guide'},{name:'Pluto TV',page:'https://pluto.tv/',format:'public JSON programme guide'},{name:'Plex',page:'https://watch.plex.tv/live-tv/channel/bein-sports-xtra-en-espanol',format:'XMLTV mirror'}],
    notice: 'Programme times are informational and can change. Playback access remains controlled by each broadcaster.',
    mappings,
    channels
  };

  writeFileSync(join(root, 'epg.json.gz'), gzipSync(Buffer.from(JSON.stringify(output)), {level: 9}));
  const populated = Object.values(channels).filter(list => list.length).length;
  const programmeCount = Object.values(channels).reduce((sum, list) => sum + list.length, 0);
  console.log(`EPG updated: ${populated}/${Object.keys(channels).length} channels, ${programmeCount} programmes`);
}

module.exports={channelMap,rakutenChannels,parseXmltvDate,parseRakuten,parsePluto,plutoChannels,compactWindow,programmesFor};
if(require.main===module)main().catch(error => {
  console.error(`EPG update failed: ${error.message}`);
  process.exitCode = 1;
});
