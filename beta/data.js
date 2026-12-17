/* Global TV Hub public catalogue: channels shown only when in-app playback has evidence. */
window.TV_DATA = {
  channels:[
    {"id":"alexberlin","name":"ALEX Berlin","short":"ALEX HD","category":"German","genre":"Berlin · Community · Music · Culture","color":"#1668ab","brand":"custom","official":"https://www.alex-berlin.de/","stream":"https://alex-stream.rosebud-media.de/bounce/alexlivetv50.smil/index.m3u8","geo":"1080p video and audio sustained the fresh December browser test; automatic quality can adapt when bandwidth falls","logo":"./assets/logos/alexberlin.png"},
    {"id":"dokusat","name":"Dokusat","short":"Dokusat","category":"Culture","genre":"German documentary TV","color":"#3769a6","brand":"custom","official":"https://www.dokusat.de/","stream":"https://muc3.iptv-playoutcenter.de/dokusat/dokusat1/playlist.m3u8","geo":"Moving 1080p video screened from Spain; availability can still change","logo":"./assets/logos/dokusat.png"},
    {"id":"hr","name":"hr-fernsehen","short":"hr HD","category":"German","genre":"Regional Hessen · News · Culture","color":"#1660a4","brand":"custom","official":"https://www.hr-fernsehen.de/","stream":"https://dash4.antik.sk/live/test_hr_tizen/playlist.m3u8","preferredMaxHeight":720,"sourcePage":"https://1024rd.com/iptv/overseas/?country=DE","geo":"Third-party hr-fernsehen feed · 720p source maximum; availability can change","logo":"./assets/logos/hr.png"},
    {"id":"brnorth","name":"BR Fernsehen Nord","short":"BR Nord","category":"German","genre":"Bavaria · Regional television","color":"#326ea5","brand":"custom","official":"https://www.br.de/fernsehen/br-fernsehen/","stream":"https://mcdn.br.de/br/fs/bfs_nord/hls/de/master.m3u8","geo":"Latest Spain picture check showed BR’s official rights slate; availability changes by programme","logo":"./assets/logos/br.png"},
    {"id":"terramater","name":"Terra Mater WILD (DE)","short":"Terra WILD","category":"Culture","genre":"Nature · Wildlife · Free FAST TV","color":"#235c71","brand":"custom","official":"https://www.terramater.at/","stream":"https://53ff3982.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmxheHhUVi1ldV9UZXJyYU1hdGVyV2lsZF9ITFM/playlist.m3u8","geo":"Moving video screened from Spain; FAST availability can still change","logo":"./assets/logos/terramater.png"},
    {"id":"redbulltv","name":"Red Bull TV — Sports","short":"Red Bull TV","category":"Sports","genre":"Action sports · Motorsports · 24/7 free selection","color":"#c32244","brand":"custom","official":"https://www.redbull.tv/es_ES","stream":"https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8","streams":[{"url":"https://3ea22335.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWdiX1JlZEJ1bGxUVl9ITFM/playlist.m3u8","label":"Red Bull partner EU 1080p candidate"},{"url":"https://886bd3fbc782459f8de7555d32d7e9ce.mediatailor.us-west-2.amazonaws.com/v1/master/ba62fe743df0fe93366eba3a257d792884136c7f/LINEAR-957-WORBLATAMESFAST-WHALETVPLUS/957/whaletvplus/hls/master/playlist.m3u8","label":"Red Bull TV ES 1080p candidate"}],"geo":"Free 24/7 sports; selected events and streams vary by location. Not a Formula 1 live race feed.","logo":"./assets/logos/redbulltv.png"},
    {"id":"morethansports","name":"More Than Sports TV","short":"MTS HD","category":"Sports","genre":"German sports · Rugby · Football · Motorsport · Free","color":"#276cba","brand":"custom","official":"https://morethansports.tv/","stream":"https://mts1.iptv-playoutcenter.de/mts/mts-web/playlist.m3u8","geo":"Moving 1080p sports video screened from Spain; rights vary by programme.","logo":"./assets/logos/morethansports.png"},
    {"id":"teledeporte","name":"Teledeporte (RTVE)","short":"TDP","category":"Sports","genre":"Spain · Free sports · Live events","color":"#257eac","brand":"custom","official":"https://www.rtve.es/play/videos/directo/teledeporte/","stream":"https://rtvelivestream.rtve.es/rtvesec/tdp/tdp_main.m3u8","geo":"Spanish free broadcaster stream; current source tops out at 720p and individual events may be rights-restricted.","logo":"./assets/logos/teledeporte.png","region":"Spanish","tier":"National"},
    {"id":"df1","name":"DF1 Sport Deutschland","short":"DF1","category":"Sports","genre":"German free sports · MotoGP · Ice hockey · Football","color":"#135da5","brand":"custom","official":"https://df1.de/live/","stream":"https://d1snch6okm0se7.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-ipbqrot6z185d/playlist.m3u8","preferredMaxHeight":1080,"sourcePage":"https://df1.de/wp-content/uploads/2025/05/DF1_Pressemeldung_SAMSUNG-TV-Plus.pdf","geo":"DF1 linear TV via Samsung TV Plus distribution; programme and country availability can change","logo":"./assets/logos/df1.png"},
    {"id":"motorvision","name":"Motorvision Free TV","short":"Motorvision","category":"Sports","genre":"Automotive · Racing documentaries · Selected free events","color":"#ad384a","brand":"custom","official":"https://motorvision.tv/","stream":"https://mvg-mv.otteravision.com/mvg/mv/mv_1080p.m3u8","geo":"Programme availability and regional rights can change.","logo":"./assets/logos/motorvision.png","sourcePage":"https://motorvision.tv/"},
    {"id":"worldfreesports","name":"World of Freesports","short":"Freesports","category":"Sports","genre":"Outdoor sports · Action sports · Free TV","color":"#3f69c4","brand":"custom","official":"https://www.worldoffreesports.com/","stream":"https://mainstreammedia-worldoffreesportsintl-rakuten.amagi.tv/hls/amagi_hls_data_rakutenAA-mainstreammediafreesportsintl-rakuten/CDN/master.m3u8","geo":"Moving FAST video screened from Spain; future territory availability can change.","logo":"./assets/logos/worldfreesports.png"},
    {"id":"fifaplusfast","name":"FIFA+ German FAST","short":"FIFA+","category":"Sports","genre":"Football · Full-match replays · Highlights · Free FAST TV","color":"#3157d8","brand":"custom","official":"https://www.plus.fifa.com/","stream":"https://4397879b.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWRlX0ZJRkFQbHVzR2VybWFuX0hMUw/playlist.m3u8","preferredMaxHeight":720,"geo":"German-language free FAST feed screened from Spain at its 720p source maximum. It carries curated football, replays and selected live events, not every premium match.","logo":"./assets/logos/fifaplus.png"},
    {"id":"tennischannel","name":"Tennis Channel International","short":"Tennis TV","category":"Sports","genre":"Tennis · Matches · Replays · News · Free FAST TV","color":"#238b5a","brand":"custom","official":"https://www.tennis.com/news/articles/an-update-on-the-tennis-channel-international-app","stream":"https://cdn-uw2-prod.tsv2.amagi.tv/linear/amg01444-tennischannelth-tennischnlintl-lggb/playlist.m3u8","geo":"Free international FAST partner feed screened at 1080p. Programme and event rights vary by territory; this is not the US subscription channel.","logo":"./assets/logos/tennischannel.png"},
    {"id":"billiardtv","name":"Billiard TV","short":"Billiard TV","category":"Sports","genre":"Billiards · Pool · Matches · Instruction · Free FAST TV","color":"#76652b","brand":"custom","official":"https://www.watchbilliard.tv/live","stream":"https://bbb-billi-streamstak.otteravision.com/bbb/billi/billi.m3u8","geo":"Owner-published free 24/7 feed; branded billiards programming screened at 1080p with decoded audio.","logo":"./assets/logos/billiardtv.png"},
    {"id":"flohockey","name":"FloHockey 24/7","short":"FloHockey","category":"Sports","genre":"Ice hockey · Selected games · Replays · Free FAST TV","color":"#b93840","brand":"custom","official":"https://www.flohockey.tv/live/213946-flohockey-24-7","stream":"https://amg02278-amg02278c2-flosports-worldwide-9916.playouts.now.amagi.tv/playlist.m3u8","preferredMaxHeight":1080,"sourcePage":"https://invisiblenetwork.ai/live/FloHockey.us","geo":"Public FloSports FAST feed · selected games and replays; availability can change","logo":"./assets/logos/flohockey.png"},
    {"id":"ard","name":"Das Erste","short":"ARD 1","category":"German","genre":"Public TV · News · Entertainment","color":"#0961e6","official":"https://www.ardmediathek.de/LIVE","stream":"https://wer.hopslan.com/ardz/rewind-600.m3u8","sourcePage":"https://www.2ix2.com/ard-de/","geo":"Third-party live feed; availability can change. Official international backup may show programme-specific rights notices.","brand":"ard","logo":"./assets/logos/ard.png","streamLabel":"2ix2 public feed","automaticFallbackOnly":true,"streams":[{"url":"https://daserste-live.ard-mcdn.de/daserste/live/hls/int/master.m3u8","label":"Official international backup"}]},
    {"id":"zdf","name":"ZDF","short":"ZDF","category":"German","genre":"Public TV · News · Documentary","color":"#f58218","official":"https://www.zdf.de/live-tv","stream":"https://dash4.antik.sk/live/test_zdf_avc_25p/playlist.m3u8","sourcePage":"https://github.com/iptv-org/iptv/blob/master/streams/de.m3u","geo":"Programme availability and regional rights can change.","brand":"zdf","logo":"./assets/logos/zdf.png"},
    {"id":"rtl","name":"RTL","short":"RTL","category":"German","genre":"Entertainment · Series","color":"#513fc6","official":"https://plus.rtl.de/rtlde-rtl","stream":"https://dash4.antik.sk/live/test_rtl_ger_tizen/playlist.m3u8","sourcePage":"https://github.com/iptv-org/iptv/blob/master/streams/de.m3u","geo":"Programme availability and regional rights can change.","brand":"rtl","logo":"./assets/logos/rtl.png"},
    {"id":"prosieben","name":"ProSieben","short":"ProSieben","category":"German","genre":"Entertainment · Movies","color":"#c12246","official":"https://www.joyn.de/live-tv/prosieben","stream":"https://dash4.antik.sk/live/test_pro_sieben_tizen/playlist.m3u8","preferredMaxHeight":1080,"sourcePage":"https://www.cxtvlive.com/live-tv/prosieben","geo":"User-supplied third-party feed · 1080p source maximum; availability can change","brand":"prosieben","logo":"./assets/logos/prosieben.png"},
    {"id":"sat1","name":"SAT.1","short":"SAT.1","category":"German","genre":"Shows · Series","color":"#8846da","official":"https://www.joyn.de/live-tv/sat1","stream":"https://dash4.antik.sk/live/test_sat_eins_tizen/playlist.m3u8","sourcePage":"https://github.com/iptv-org/iptv/blob/master/streams/de.m3u","geo":"Programme availability and regional rights can change.","brand":"sat1","logo":"./assets/logos/sat1.png"},
    {"id":"kabeleins","name":"Kabel Eins","short":"Kabel 1","category":"German","genre":"Movies · Documentary","color":"#dc591d","official":"https://www.joyn.de/live-tv/kabel-eins","stream":"https://dash4.antik.sk/live/test_kabel_eins_tizen/playlist.m3u8","sourcePage":"https://github.com/iptv-org/iptv/blob/master/streams/de.m3u","geo":"Programme availability and regional rights can change.","brand":"kabel","logo":"./assets/logos/kabeleins.png"},
    {"id":"arte","name":"ARTE","short":"ARTE","category":"Culture","genre":"Documentaries · Art","color":"#fa552e","official":"https://www.arte.tv/de/live/","stream":"https://dash4.antik.sk/live/test_arte_avc_25p/playlist.m3u8","preferredMaxHeight":720,"sourcePage":"https://github.com/iptv-org/iptv/issues/30170","geo":"Third-party feed · 720p source maximum; availability can change","brand":"arte","logo":"./assets/logos/arte.png"},
    {"id":"3sat","name":"3sat","short":"3sat","category":"Culture","genre":"Culture · Documentary","color":"#e61f46","official":"https://www.zdf.de/live-tv","stream":"https://dash4.antik.sk/live/test_drei_sat_tizen/playlist.m3u8","preferredMaxHeight":720,"sourcePage":"https://github.com/iptv-org/iptv/blob/master/streams/de.m3u","geo":"Third-party feed · 720p source maximum; availability can change","brand":"3sat","logo":"./assets/logos/3sat.png"},
    {"id":"zdfinfo","name":"ZDFinfo","short":"ZDFinfo","category":"News","genre":"History · Investigations","color":"#e47818","official":"https://www.zdf.de/live-tv","stream":"https://r.eu.cdn-redge.media/livehls/oeu/mt/live/zdfinfo/live.livx/playlist.m3u8","preferredMaxHeight":720,"sourcePage":"https://github.com/iptv-org/iptv/blob/master/streams/de.m3u","geo":"Third-party feed · 720p source maximum; availability can change","brand":"zdf","logo":"./assets/logos/zdfinfo.png"},
    {"id":"zdfneo","name":"ZDFneo","short":"ZDFneo","category":"German","genre":"Series · Entertainment","color":"#e87d18","official":"https://www.zdf.de/live-tv","stream":"https://r.eu.cdn-redge.media/livehls/oeu/mt/live/zdfneo/live.livx/playlist.m3u8","preferredMaxHeight":720,"sourcePage":"https://github.com/iptv-org/iptv/blob/master/streams/de.m3u","geo":"Third-party feed · 720p source maximum; availability can change","brand":"zdf","logo":"./assets/logos/zdfneo.png"},
    {"id":"tagesschau24","name":"tagesschau24","short":"tagesschau24","category":"News","genre":"News · Politics","color":"#135db3","official":"https://www.ardmediathek.de/tagesschau24/live/Y3JpZDovL2Rhc2Vyc3RlLmRlL3RhZ2Vzc2NoYXUvbGl2ZXN0cmVhbQ","stream":"https://tagesschau.akamaized.net/hls/live/2020115/tagesschau/tagesschau_1/master.m3u8","geo":"ARD international news offer exists, with programme-specific rights restrictions","brand":"tagesschau","logo":"./assets/logos/tagesschau24.png"},
    {"id":"kika","name":"KiKA","short":"KiKA","category":"German","genre":"Children · Public Television","color":"#4694aa","official":"https://www.ardmediathek.de/live/kika/Y3JpZDovL2tpa2EuZGUvTGl2ZXN0cmVhbS1LaUth","stream":"https://dash4.antik.sk/live/test_kika_tizen/playlist.m3u8","preferredMaxHeight":720,"sourcePage":"https://publiciptv.com/countries/de/m3u","geo":"Third-party feed · 720p source maximum; availability can change","brand":"custom","logo":"./assets/logos/kika.png"},
    {"id":"ndrworld","name":"NDR International","short":"NDR Welt","category":"German","genre":"Regional TV · International feed","color":"#2259ac","official":"https://www.ndr.de/fernsehen/livestream/ndr-fernsehen-weltweiter-livestream,livestreamndrweltweit-100.html","stream":"https://ndrint.akamaized.net/hls/live/2020766/ndr_int/index.m3u8","geo":"NDR confirms an international feed; individual broadcasts can still differ","brand":"custom","logo":"./assets/logos/ndr.png"},
    {"id":"wdr","name":"WDR Fernsehen","short":"WDR","category":"German","genre":"Regional television · NRW","color":"#1463a5","official":"https://www.ardmediathek.de/wdr/live","stream":"https://wdr-live.ard-mcdn.de/wdr/live/hls/de/master.m3u8","geo":"Some broadcasts may be unavailable outside Germany","brand":"custom","logo":"./assets/logos/wdr.png"},
    {"id":"nrwision","name":"NRWision","short":"NRWision","category":"German","genre":"Independent regional television","color":"#3684af","official":"https://www.nrwision.de/","stream":"https://fms.nrwision.de/live/livestreamHD.stream_1080p/playlist.m3u8","streams":[{"url":"https://fms.nrwision.de/live/livestreamHD.stream_360p/playlist.m3u8","label":"Official 360p fallback"}],"preferredMaxHeight":720,"geo":"Official direct feed · up to 720p. Programme availability can change.","brand":"custom","logo":"./assets/logos/nrwision.png"},
    {"id":"qvc","name":"QVC Deutschland","short":"QVC","category":"German","genre":"German shopping channel","color":"#2e81d5","official":"https://www.qvc.de/","stream":"https://qvcde-live.akamaized.net/hls/live/2097104/qvc/master.m3u8","geo":"Moving video screened from Spain; current source tops out at 960×540","brand":"custom","logo":"./assets/logos/qvc.png"},
    {"id":"dw","name":"Deutsche Welle","short":"DW English","category":"News","genre":"International News · English","color":"#2686c7","official":"https://corporate.dw.com/de/livestream/a-2514651","stream":"https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/master.m3u8","geo":"Availability varies by feed","brand":"dw","logo":"./assets/logos/dw.png"},
    {"id":"dwes","name":"DW Español","short":"DW ES","category":"News","genre":"International News · Spanish","color":"#277ab2","official":"https://www.dw.com/es/","stream":"https://dwamdstream104.akamaized.net/hls/live/2015530/dwstream104/master.m3u8","geo":"International feed with moving video screened from Spain","brand":"dw","logo":"./assets/logos/dw.png"},
    {"id":"ardalpha","name":"ARD-alpha","short":"ARD α","category":"Culture","genre":"Education · Knowledge","color":"#1649a6","official":"https://www.ardalpha.de/","stream":"https://mcdn.br.de/br/fs/ard_alpha/hls/int/master.m3u8","geo":"Official international feed · individual programmes can be rights-blocked.","brand":"ard","logo":"./assets/logos/ardalpha.png","sourcePage":"https://www.ardalpha.de/"},
    {"id":"brsouth","name":"BR Fernsehen Süd","short":"BR Süd","category":"German","genre":"Bavaria · News · Regional TV","color":"#376fa2","official":"https://www.br.de/fernsehen/br-fernsehen/","stream":"https://mcdn.br.de/br/fs/bfs_sued/hls/de/master.m3u8","geo":"Latest Spain picture check showed BR’s official rights slate; availability changes by programme","brand":"custom","logo":"./assets/logos/br.png"},
    {"id":"rtlzwei","name":"RTLZWEI","short":"RTLZWEI","category":"German","genre":"Entertainment · Series","color":"#ed345c","official":"https://plus.rtl.de/rtlde-rtlzwei","stream":"https://dash4.antik.sk/live/test_rtl_zwei_tizen/playlist.m3u8","sourcePage":"https://github.com/iptv-org/iptv/blob/master/streams/de.m3u","geo":"Programme availability and regional rights can change.","brand":"rtl","logo":"./assets/logos/rtlzwei.png"},
    {"id":"ntv","name":"ntv","short":"ntv","category":"News","genre":"German News · Business","color":"#e73752","official":"https://www.n-tv.de/mediathek/livestream/24-Stunden-ntv-Livestream-article9511936.html","stream":"https://dash4.antik.sk/live/test_ntv_tizen/playlist.m3u8","sourcePage":"https://github.com/iptv-org/iptv/blob/master/streams/de.m3u","geo":"Programme availability and regional rights can change.","brand":"ntv","logo":"./assets/logos/ntv.png"},
    {"id":"vox","name":"VOX","short":"VOX","category":"German","genre":"Lifestyle · Entertainment","color":"#e75b32","official":"https://plus.rtl.de/rtlplus-root/live-tv-f_127","stream":"https://dash4.antik.sk/live/test_vox_tizen/playlist.m3u8","sourcePage":"https://github.com/iptv-org/iptv/blob/master/streams/de.m3u","geo":"Programme availability and regional rights can change.","brand":"vox","logo":"./assets/logos/vox.png"},
    {"id":"superrtl","name":"SUPER RTL","short":"SUPER RTL","category":"German","genre":"Kids · Family · Entertainment","color":"#ed3857","official":"https://plus.rtl.de/","stream":"https://dash4.antik.sk/live/test_super_rtl_tizen/playlist.m3u8","sourcePage":"https://github.com/iptv-org/iptv/blob/master/streams/de.m3u","geo":"Programme availability and regional rights can change.","logo":"./assets/logos/superrtl.png"},
    {"id":"nitro","name":"NITRO","short":"NITRO","category":"German","genre":"Series · Entertainment · Sports","color":"#899a32","official":"https://plus.rtl.de/","stream":"https://dash4.antik.sk/live/test_rtl_nitro_tizen/playlist.m3u8","preferredMaxHeight":576,"sourcePage":"https://github.com/iptv-org/iptv/blob/master/streams/de.m3u","geo":"Public direct feed. Availability can change.","logo":"./assets/logos/nitro.png"},
    {"id":"swrbw","name":"SWR Fernsehen BW","short":"SWR BW","category":"German","genre":"Baden-Württemberg · Regional TV","color":"#325a95","official":"https://www.swr.de/fernsehen/","stream":"https://dash4.antik.sk/live/test_swr_tizen/playlist.m3u8","preferredMaxHeight":720,"sourcePage":"https://github.com/iptv-org/iptv/blob/master/streams/de.m3u","geo":"Public direct feed. Availability can change.","logo":"./assets/logos/swrbw.png"},
    {"id":"welt","name":"WELT","short":"WELT","category":"News","genre":"German News · Current affairs","color":"#36719e","official":"https://www.welt.de/tv-programm-live-stream/","stream":"https://dash4.antik.sk/live/test_welt_tizen/playlist.m3u8","preferredMaxHeight":576,"sourcePage":"https://github.com/iptv-org/iptv/blob/master/streams/de.m3u","geo":"Public direct feed. Availability can change.","logo":"./assets/logos/welt.png"},
    {"id":"nickde","name":"Nickelodeon Deutschland","short":"Nickelodeon","category":"German","genre":"Kids · Animation · Comedy Central +1 in the evening","color":"#e76b0d","official":"https://www.nick.de/","stream":"https://ma.anixa.tv/clips/stream/nickelodeon/playlist.php","preferredMaxHeight":720,"sourcePage":"https://github.com/iptv-org/iptv/blob/master/streams/de.m3u","geo":"Public direct feed. Availability can change.","logo":"./assets/logos/nickde.png"},
    {"id":"beinxtraes","name":"beIN SPORTS XTRA en Español","short":"beIN XTRA","category":"Sports","genre":"Spanish-language multisport · Football, basketball and more","color":"#27559f","official":"https://www.beinsportsxtra.com/es/beinxtraespanol","stream":"https://dc1644a9jazgj.cloudfront.net/beIN_Sports_Xtra_Espanol.m3u8","preferredMaxHeight":1080,"sourcePage":"https://www.beinsportsxtra.com/es/beinxtraespanol","geo":"Free linear channel. Schedules and territorial availability can change.","logo":"./assets/logos/beinxtraes.png"},
    {"id":"pgatourfast","name":"PGA TOUR","short":"PGA TOUR","category":"Sports","genre":"Golf highlights, tournament replays and originals","color":"#27559f","official":"https://www.pgatour.com/products/fast-channels","stream":"https://d11k1mnrgfposz.cloudfront.net/playlist.m3u8","preferredMaxHeight":1080,"sourcePage":"https://www.pgatour.com/products/fast-channels","geo":"Free linear channel. Schedules and territorial availability can change.","logo":"./assets/logos/pgatourfast.png"},
    {"id":"rallyfast","name":"Rally.TV FAST+","short":"Rally.TV","category":"Sports","genre":"Rally coverage, highlights and archive programmes; not the subscription feed","color":"#27559f","official":"https://www.wrc.com/en/misc/broadcast-guide","stream":"https://di4fb7mbsq3nf.cloudfront.net/playlist.m3u8","preferredMaxHeight":1080,"sourcePage":"https://www.wrc.com/en/misc/broadcast-guide","geo":"Free linear channel. Schedules and territorial availability can change.","logo":"./assets/logos/rallyfast.png"},
    {"id":"fifapluses","name":"FIFA+ (Spain)","short":"FIFA+ ES","category":"Sports","genre":"Football replays and highlights on the Spain feed","color":"#27559f","official":"https://www.fifa.com/en/tournaments/mens/worldcup/articles/stream-best-world-cup-marathon-free-matches","stream":"https://d63fabad.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWVzX0ZJRkFQbHVzU3BhbmlzaF9ITFM/playlist.m3u8","preferredMaxHeight":720,"sourcePage":"https://www.fifa.com/en/tournaments/mens/worldcup/articles/stream-best-world-cup-marathon-free-matches","geo":"Free linear channel. Schedules and territorial availability can change.","logo":"./assets/logos/fifapluses.png"},
    {"id":"sport1","name":"SPORT1","short":"SPORT1","category":"Sports","genre":"Sports · News · Highlights","color":"#df3c32","official":"https://www.sport1.de/tv-video/tv","stream":"https://r.eu.cdn-redge.media/livehls/oeu/mt/live/sport1/live.livx/playlist.m3u8","preferredMaxHeight":540,"sourcePage":"https://github.com/iptv-org/iptv/blob/master/streams/de.m3u","geo":"Third-party feed · 540p source maximum; availability can change","brand":"sport1","logo":"./assets/logos/sport1.png"},
    {"id":"cricketgold","name":"Cricket Gold","short":"Cricket Gold","category":"Sports","genre":"English · Classic Tests, ODIs and T20s","color":"#2a6090","official":"https://www.cricket.com.au/cricket-gold","stream":"https://d382r3rgbxdixq.cloudfront.net/scheduler/scheduleMaster/418.m3u8","geo":"Public HTTPS sports feed · programme rights may vary","brand":"custom","logo":"./assets/logos/cricketgold.png"},
    {"id":"rugbyfast","name":"RugbyPass TV FAST","short":"RugbyPass TV FAST","category":"Sports","genre":"English · Rugby games and classic matches","color":"#2a6090","official":"https://rugbypass.tv/home","stream":"https://97bf7b92.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/U2Ftc3VuZy1nYl9SdWdieVBhc3NUVl9ITFM/playlist.m3u8","geo":"Public HTTPS sports feed · programme rights may vary","brand":"custom","logo":"./assets/logos/rugbyfast.png"},
    {"id":"afterfoot","name":"After Foot TV","short":"After Foot TV","category":"Sports","genre":"French · Football discussion and analysis, not a match feed","color":"#2a6090","official":"https://rmcsport.bfmtv.com/football/","stream":"https://d278gam2ft6q08.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-0ic4hqa502el6/AfterfootTV_FR.m3u8","geo":"Public HTTPS sports feed · programme rights may vary","brand":"custom","logo":"./assets/logos/afterfoot.png"},
    {"id":"sportitalia","name":"Sportitalia","short":"Sportitalia","category":"Sports","genre":"Italian · Selected live sport, football and analysis","color":"#2a6090","official":"https://www.sportitalia.com/","stream":"https://distribution.sportitalialive.it/sportitalia/sihd_abr2/playlist.m3u8","geo":"Public HTTPS sports feed · programme rights may vary","brand":"custom","logo":"./assets/logos/sportitalia.png"},
    {"id":"solocalcio","name":"Sportitalia SoloCalcio","short":"Sportitalia SoloCal","category":"Sports","genre":"Italian · Football coverage and selected matches","color":"#2a6090","official":"https://www.sportitalia.com/","stream":"https://distribution.sportitalialive.it/sportitalia/sisolocalcio_abr/playlist.m3u8","geo":"Public HTTPS sports feed · programme rights may vary","brand":"custom","logo":"./assets/logos/solocalcio.png"},
    {"id":"nhlfast","name":"NHL FAST","short":"NHL FAST","category":"Sports","genre":"English · Classic games and NHL highlights","color":"#2a6090","official":"https://www.nhl.com/news/nhl-fast-channel-on-roku-338231668","stream":"https://nhl-firetv.amagi.tv/playlist1080p.m3u8","geo":"Public HTTPS sports feed · programme rights may vary","brand":"custom","logo":"./assets/logos/nhlfast.png"},
    {"id":"golfkingdom","name":"30A Golf Kingdom","short":"30A Golf Kingdom","category":"Sports","genre":"English · Golf features and instruction","color":"#2a6090","official":"https://30a-tv.com/","stream":"https://30a-tv.com/feeds/vidaa/golf.m3u8","geo":"Public HTTPS sports feed · programme rights may vary","brand":"custom","logo":"./assets/logos/golfkingdom.png"},
    {"id":"gloryfast","name":"GLORY Kickboxing","short":"GLORY Kickboxing","category":"Sports","genre":"English · Kickboxing bouts, archive and highlights","color":"#2a6090","official":"https://glorykickboxing.com/news/glory-kickboxing-teams-up-with-sportstribal","stream":"https://6f972d29.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWV1X0dsb3J5S2lja2JveGluZ19ITFM/playlist.m3u8","geo":"Public HTTPS sports feed · programme rights may vary","brand":"custom","logo":"./assets/logos/gloryfast.png"},
    {"id":"pflfast","name":"PFL MMA","short":"PFL MMA","category":"Sports","genre":"English · MMA fight library and originals","color":"#2a6090","official":"https://pflmma.com/news/professional-fighters-league-launches-247-fast-channel","stream":"https://a883593c.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWV1X1BGTE1NQV9ITFM/playlist.m3u8","geo":"Public HTTPS sports feed · programme rights may vary","brand":"custom","logo":"./assets/logos/pflfast.png"},
    {"id":"fitefast","name":"TrillerTV 24/7","short":"TrillerTV 24/7","category":"Sports","genre":"English · Combat sports, replays and selected events","color":"#2a6090","official":"https://www.trillertv.com/","stream":"https://d3d85c7qkywguj.cloudfront.net/scheduler/scheduleMaster/263.m3u8","geo":"Public HTTPS sports feed · programme rights may vary","brand":"custom","logo":"./assets/logos/fitefast.png"},
    {"id":"fifawomen","name":"FIFA+ Women","short":"FIFA+ Women","category":"Sports","genre":"English · Women’s international football matches and replays","color":"#2a6090","official":"https://www.plus.fifa.com/","stream":"https://cffda8ff.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/U2Ftc3VuZy1nYl9GSUZBUGx1c3dvbWVuX0hMUw/playlist.m3u8","geo":"Public HTTPS sports feed · programme rights may vary","brand":"custom","logo":"./assets/logos/fifawomen.png"},
    {"id":"tennisplus2","name":"Tennis Channel 2","short":"Tennis Channel 2","category":"Sports","genre":"Tennis matches and magazine programmes","color":"#2a6090","official":"https://www.tennischannel.com/","stream":"https://mumbai-edge.smartplaytv.in/Tennis2/index.m3u8","geo":"Public HTTPS sports feed · programme rights may vary","brand":"custom","logo":"./assets/logos/tennisplus2.png"},
    {"id":"accdn","name":"ACC Digital Network","short":"ACC Digital Network","category":"Sports","genre":"English · College basketball and football replays, highlights and analysis","color":"#2a6090","official":"https://theacc.com/","stream":"https://raycom-accdn-firetv.amagi.tv/playlist.m3u8","geo":"Public HTTPS sports feed · programme rights may vary","brand":"custom","logo":"./assets/logos/accdn.png"},
    {"id":"golfcz","name":"Golf Channel Czechia","short":"Golf Channel Czechi","category":"Sports","genre":"Czech · Tournament coverage, replays and golf features","color":"#2a6090","official":"https://www.golfchannel.cz/","stream":"https://dash4.antik.sk/live/test_golf_channel/playlist.m3u8","geo":"Public HTTPS sports feed · programme rights may vary","brand":"custom","logo":"./assets/logos/golfcz.png"},
    {"id":"la1","name":"La 1 (RTVE)","short":"La 1","category":"International","region":"Spanish","genre":"Spanish public TV · General entertainment","color":"#ac4933","brand":"custom","official":"https://www.rtve.es/play/videos/directo/canales-lineales/la-1/","stream":"https://rtvelivestream.rtve.es/rtvesec/la1/la1_main_dvr.m3u8","geo":"Free public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/la1.png","tier":"National"},
    {"id":"la2","name":"La 2 (RTVE)","short":"La 2","category":"International","region":"Spanish","genre":"Culture · Documentaries · General TV","color":"#ac4933","brand":"custom","official":"https://www.rtve.es/play/videos/directo/canales-lineales/la-2/","stream":"https://rtvelivestream.rtve.es/rtvesec/la2/la2_main.m3u8","geo":"Free public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/la2.png","tier":"National"},
    {"id":"rtve24","name":"Canal 24 Horas (RTVE)","short":"24h","category":"News","region":"Spanish","genre":"Spanish live news","color":"#ac4933","brand":"custom","official":"https://www.rtve.es/play/videos/directo/canales-lineales/24h/","stream":"https://rtvelivestream.rtve.es/rtvesec/24h/24h_main_dvr.m3u8","geo":"Free public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/rtve24.png","tier":"National"},
    {"id":"telemadrid","name":"Telemadrid","short":"Telemadrid","category":"International","region":"Spanish","genre":"Madrid news · Entertainment","color":"#ac4933","brand":"custom","official":"https://www.telemadrid.es/emision-en-directo/","stream":"https://live.telemadrid.cross-media.es/6389770581112/eu-central-1/6416060453001/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJob3N0IjoiajI5YjgyLmVncmVzcy5haGc3NmwiLCJhY2NvdW50X2lkIjoiNjQxNjA2MDQ1MzAwMSIsImVobiI6ImxpdmUudGVsZW1hZHJpZC5jcm9zcy1tZWRpYS5lcyIsImlzcyI6ImJsaXZlLXBsYXliYWNrLXNvdXJjZS1hcGkiLCJzdWIiOiJwYXRobWFwdG9rZW4iLCJhdWQiOlsiNjQxNjA2MDQ1MzAwMSJdLCJqdGkiOiI2Mzg5NzcwNTgxMTEyIn0.kqriAMUkHT6m0V6wkCHJum_EUyL4PAi1zJMKlfmYHEU/playlist-hls.m3u8","geo":"Free public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/telemadrid.png","tier":"Regional"},
    {"id":"canalsur","name":"Canal Sur Andalucía","short":"Canal Sur","category":"International","region":"Spanish","genre":"Andalusian news · Regional shows","color":"#ac4933","brand":"custom","official":"https://www.canalsurmas.es/directos/","stream":"https://dfk2a268yviz9.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-ddiii1m6jt6of/CanalSurAndaluciaES.m3u8","geo":"Free public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/canalsur.png","tier":"Regional"},
    {"id":"apunt","name":"À Punt","short":"À Punt","category":"International","region":"Spanish","genre":"Valencian-language public TV · News · Culture","color":"#ac4933","brand":"custom","official":"https://www.apuntmedia.es/directe/televisio/","stream":"https://fastly.live.brightcove.com/1846756479408303045/eu-central-1/6057955885001/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJob3N0IjoiZWFxNWh4LmVncmVzcy53YzQ3bTEiLCJhY2NvdW50X2lkIjoiNjA1Nzk1NTg4NTAwMSIsImVobiI6ImZhc3RseS5saXZlLmJyaWdodGNvdmUuY29tIiwiaXNzIjoiYmxpdmUtcGxheWJhY2stc291cmNlLWFwaSIsInN1YiI6InBhdGhtYXB0b2tlbiIsImF1ZCI6WyI2MDU3OTU1ODg1MDAxIl0sImp0aSI6IjE4NDY3NTY0Nzk0MDgzMDMwNDUifQ.o6wb_VA-TVxl3ERgr7FKLlaTjY7smErmsf73QAydySE/playlist-hls-dvr.m3u8","geo":"Free public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/apunt.png","tier":"Regional"},
    {"id":"tv3cat","name":"TV3CAT","short":"TV3CAT","category":"International","region":"Spanish","genre":"Catalan-language international TV from 3Cat","color":"#ac4933","brand":"custom","official":"https://www.3cat.cat/3cat/directes/","stream":"https://directes3-tv-es.3catdirectes.cat/live-content/tvc-hls/master.m3u8","geo":"Free public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/tv3cat.png","tier":"Regional"},
    {"id":"mytimees","name":"MyTime Movie Network España","short":"MyTime ES","category":"International","region":"Spanish","genre":"Spanish-language films · Free linear channel","color":"#ac4933","brand":"custom","official":"https://www.rakuten.tv/es/live_channels","stream":"https://appletree-mytimespain-rakuten.amagi.tv/playlist.m3u8","geo":"Free public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/mytimees.png"},
    {"id":"tg4","name":"TG4","short":"TG4","category":"International","region":"Ireland","genre":"Irish-language TV · English subtitles on selected programmes","color":"#287c62","brand":"custom","official":"https://www.tg4.ie/en/player/watch-live/home/","stream":"https://fastly.live.brightcove.com/6384196213112/eu-west-1/1555966122001/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJob3N0IjoieDl2YzlnLmVncmVzcy55ODN1ZWIiLCJhY2NvdW50X2lkIjoiMTU1NTk2NjEyMjAwMSIsImVobiI6ImZhc3RseS5saXZlLmJyaWdodGNvdmUuY29tIiwiaXNzIjoiYmxpdmUtcGxheWJhY2stc291cmNlLWFwaSIsInN1YiI6InBhdGhtYXB0b2tlbiIsImF1ZCI6WyIxNTU1OTY2MTIyMDAxIl0sImp0aSI6IjYzODQxOTYyMTMxMTIifQ.Co2xR3kmJBoxTaFTpwU0b37lJ05vNt-y32-SwfM26EA/chunklist.m3u8","geo":"Free public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/tg4.png","tier":"National"},
    {"id":"f24en","name":"France 24 English","short":"France 24","category":"News","genre":"International news · English","color":"#287c62","brand":"custom","official":"https://www.france24.com/en/live","stream":"https://live.france24.com/hls/live/2037218/F24_EN_HI_HLS/master_5000.m3u8","geo":"Free public stream at the time of check. Programme rights and availability can vary."},
    {"id":"skynews","name":"Sky News","short":"Sky News","category":"News","region":"UK","genre":"British and international news","color":"#287c62","brand":"custom","official":"https://news.sky.com/watch-live","stream":"https://dash4.antik.sk/live/test_skynews/playlist.m3u8","geo":"Free public stream at the time of check. Programme rights and availability can vary.","tier":"National"},
    {"id":"abcnews","name":"ABC News Live","short":"ABC News","category":"News","region":"US TV & Movies","genre":"US national news and live events","color":"#5557a8","brand":"custom","official":"https://abcnews.go.com/Live","stream":"https://abcnews-livestreams.akamaized.net/out/v1/42a9b78d0a1f4b6599bbdfb1ae512bc4/abcn-live-01-cmaf-manifest/abcn-live-01-index.m3u8","geo":"Free public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/abcnews.png","tier":"National"},
    {"id":"nbcnews","name":"NBC News NOW","short":"NBC News NOW","category":"News","region":"US TV & Movies","genre":"US national news and interviews","color":"#5557a8","brand":"custom","official":"https://www.nbcnews.com/now","stream":"https://d1si3n1st4nkgb.cloudfront.net/10502/88896001/hls/master.m3u8?ads.xumo_channelId=88896001","geo":"Free public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/nbcnews.png","tier":"National"},
    {"id":"moviesphere","name":"MovieSphere","short":"MovieSphere","category":"International","region":"US TV & Movies","genre":"Lionsgate films · Free linear channel","color":"#5557a8","brand":"custom","official":"https://lionsgatechannels.com/movie-sphere","stream":"https://amg00353-lionsgatestudio-moviesphere-xumo-zh5u0.amagi.tv/playlist.m3u8","geo":"Free public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/moviesphere.png"},
    {"id":"rtlup","name":"RTLup","short":"RTLup","category":"German","region":"German","genre":"Courtroom series · German entertainment","color":"#375b95","brand":"custom","official":"https://plus.rtl.de/","stream":"https://wer.hopslan.com/RTLup0/rewind-600.m3u8","geo":"Free public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/rtlup.png","streamLabel":"2ix2 public feed","sourcePage":"https://www.2ix2.com/rtlup/"},
    {"id":"kabeleinsdoku","name":"Kabel Eins Doku","short":"Kabel Eins Doku","category":"German","region":"German","genre":"Documentaries · History · Technology","color":"#375b95","brand":"custom","official":"https://www.kabeleinsdoku.de/","stream":"https://wer.hopslan.com/dokuX/rewind-600.m3u8","geo":"Free public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/kabeleinsdoku.png","streamLabel":"2ix2 public feed","sourcePage":"https://www.2ix2.com/kabel-1-doku/"},
    {"id":"midnightpulp","name":"Midnight Pulp","short":"Midnight Pulp","category":"International","region":"US TV & Movies","genre":"Cult cinema · Classic horror and thrillers","color":"#5557a8","brand":"custom","official":"https://www.midnightpulp.com/","stream":"https://linear-897.frequency.stream/dist/cineverse/897/hls/master/playlist.m3u8","geo":"Free public stream at the time of check. Programme rights and availability can vary."},
    {"id":"amcthrillers","name":"AMC Thrillers","short":"AMC Thrillers","category":"International","region":"US TV & Movies","genre":"Thrillers · Free linear channel","color":"#5557a8","brand":"custom","official":"https://www.amcnetworks.com/","stream":"https://amc-rushbyamc-1-us.vizio.wurl.tv/playlist.m3u8","geo":"Free public stream at the time of check. Programme rights and availability can vary."},
    {"id":"es-clan","name":"Clan","short":"Clan","category":"International","region":"Spanish","tier":"National","genre":"RTVE · Children and family","color":"#ac4933","brand":"custom","official":"https://www.rtve.es/play/videos/directo/clan/","stream":"https://rtvelivestream.rtve.es/rtvesec/clan/clan_main_dvr.m3u8","sourcePage":"https://www.rtve.es/play/videos/directo/clan/","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-clan.png"},
    {"id":"es-la-8-mediterraneo","name":"La 8 Mediterráneo","short":"La 8 Mediterráneo","category":"International","region":"Spanish","tier":"Regional","genre":"Valencia · News and regional programmes","color":"#ac4933","brand":"custom","official":"https://laocho.tv/tv-en-directo/","stream":"https://newscript.gestec-video.com/hls/8TVEVENTOS.m3u8","sourcePage":"https://laocho.tv/tv-en-directo/","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-la-8-mediterraneo.png"},
    {"id":"es-bon-dia-tv","name":"Bon Dia TV","short":"Bon Dia TV","category":"International","region":"Spanish","tier":"Regional","genre":"Catalan-language culture and entertainment","color":"#ac4933","brand":"custom","official":"https://www.3cat.cat/bondiatv/","stream":"https://directes-tv-int.3catdirectes.cat/live-content/bondia-hls/master.m3u8","sourcePage":"https://www.3cat.cat/bondiatv/","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-bon-dia-tv.png"},
    {"id":"es-rtve-la-promesa","name":"RTVE La Promesa","short":"RTVE La Promesa","category":"International","region":"Spanish","tier":"Themed","genre":"RTVE · Spanish period drama · Free themed channel","color":"#ac4933","brand":"custom","official":"https://www.rtve.es/play/videos/directo/canales-rtve/play-promesa/","stream":"https://rtvelivestream.rtve.es/eventual/gofast/playm1_main.m3u8","sourcePage":"https://www.rtve.es/play/videos/directo/canales-rtve/play-promesa/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"es-rtve-la-revuelta","name":"RTVE La Revuelta","short":"RTVE La Revuelta","category":"International","region":"Spanish","tier":"Themed","genre":"RTVE · Comedy and interviews · Free themed channel","color":"#ac4933","brand":"custom","official":"https://www.rtve.es/play/videos/directo/canales-rtve/play-larevuelta/","stream":"https://rtvelivestream.rtve.es/eventual/gofast/playm5_main.m3u8","sourcePage":"https://www.rtve.es/play/videos/directo/canales-rtve/play-larevuelta/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"es-bom-cine","name":"BOM Cine","short":"BOM Cine","category":"International","region":"Spanish","tier":"Themed","genre":"Spanish free-to-air movie channel","color":"#ac4933","brand":"custom","official":"https://www.squirrelplus.com/videos/428852-bom-cine","stream":"https://squirrel.cdn.plenitas.pro/bomcine/hls/master.m3u8","sourcePage":"https://www.squirrelplus.com/videos/428852-bom-cine","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-bom-cine.png"},
    {"id":"es-squirrel","name":"Squirrel","short":"Squirrel","category":"International","region":"Spanish","tier":"National","genre":"National TDT · General entertainment and cinema","color":"#ac4933","brand":"custom","official":"https://www.squirrelplus.com/videos/428849-squirrel","stream":"https://squirrel.cdn.plenitas.pro/squirrel-es/hls/master.m3u8","sourcePage":"https://www.squirrelplus.com/videos/428849-squirrel","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-squirrel.png"},
    {"id":"es-tvg","name":"TVG","short":"TVG","category":"International","region":"Spanish","tier":"Regional","genre":"Galicia public television · Galician language","color":"#ac4933","brand":"custom","official":"https://www.agalega.gal/videos/76475-tvg","stream":"https://crtvg-europa.flumotion.cloud/playlist_dvr.m3u8","sourcePage":"https://www.agalega.gal/videos/76475-tvg","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-tvg.png"},
    {"id":"es-tvg-2","name":"TVG 2","short":"TVG 2","category":"International","region":"Spanish","tier":"Regional","genre":"Galicia public television · Second channel in Galician","color":"#ac4933","brand":"custom","official":"https://www.agalega.gal/videos/77550-tv-g2","stream":"https://crtvg-tvg2.flumotion.cloud/playlist_dvr.m3u8","sourcePage":"https://www.agalega.gal/videos/77550-tv-g2","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"es-canal-sur-mas-noticias","name":"Canal Sur Más Noticias","short":"Canal Sur Más Noticias","category":"News","region":"Spanish","tier":"Regional","genre":"Andalucía · Regional news","color":"#ac4933","brand":"custom","official":"https://www.canalsurmas.es/videos/131524-canal-sur-mas-live-14","stream":"https://rtva-channel42.flumotion.cloud/playlist.m3u8","sourcePage":"https://www.canalsurmas.es/videos/131524-canal-sur-mas-live-14","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"es-tv-canaria","name":"TV Canaria","short":"TV Canaria","category":"International","region":"Spanish","tier":"Regional","genre":"Canary Islands · Public television","color":"#ac4933","brand":"custom","official":"https://www.canariasplay.es/videos/314784-rtvc-en-directo","stream":"https://d1oyt3v08gcy18.cloudfront.net/index-events.m3u8","sourcePage":"https://www.canariasplay.es/videos/314784-rtvc-en-directo","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-tv-canaria.png"},
    {"id":"es-squirrel2","name":"Squirrel2","short":"Squirrel2","category":"International","region":"Spanish","tier":"National","genre":"Generalistas · General programming","color":"#ac4933","brand":"custom","official":"https://www.squirrelplus.com/videos/428850-squirreldos","stream":"https://squirrel.cdn.plenitas.pro/squirreldos/hls/master.m3u8","sourcePage":"https://www.squirrelplus.com/videos/428850-squirreldos","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-squirrel2.png"},
    {"id":"es-el-toro-tv","name":"El Toro TV","short":"El Toro TV","category":"International","region":"Spanish","tier":"National","genre":"Generalistas · General programming","color":"#ac4933","brand":"custom","official":"https://eltorotv.com/tv-en-directo","stream":"https://streaming-1.eltorotv.com/lb0/eltorotv-streaming-web/index.m3u8","sourcePage":"https://eltorotv.com/tv-en-directo","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-el-toro-tv.png"},
    {"id":"es-3catinfo","name":"3CatInfo","short":"3CatInfo","category":"International","region":"Spanish","tier":"Themed","genre":"Informativos · Live news","color":"#ac4933","brand":"custom","official":"https://www.3cat.cat/3cat/directes/3catinfo-tv/","stream":"https://directes-tv-cat.3catdirectes.cat/live-content/canal324-hls/master.m3u8","sourcePage":"https://www.3cat.cat/3cat/directes/3catinfo-tv/","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-3catinfo.png"},
    {"id":"es-negocios-tv","name":"Negocios TV","short":"Negocios TV","category":"International","region":"Spanish","tier":"Themed","genre":"Informativos · Live news","color":"#ac4933","brand":"custom","official":"https://www.negocios.com/directo","stream":"https://negociostv-negociostv-samsunges.amagi.tv/hls/amagi_hls_data_negociost-negociostv-samsunges/CDN/playlist.m3u8","sourcePage":"https://www.negocios.com/directo","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"es-esport3","name":"Esport3","short":"Esport3","category":"International","region":"Spanish","tier":"Themed","genre":"Deportivos · Sports","color":"#ac4933","brand":"custom","official":"https://www.3cat.cat/3cat/directes/esport3/","stream":"https://directes-tv-cat.3catdirectes.cat/live-origin/esport3-hls/master.m3u8","sourcePage":"https://www.3cat.cat/3cat/directes/esport3/","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-esport3.png"},
    {"id":"es-top-barca","name":"Top Barça","short":"Top Barça","category":"International","region":"Spanish","tier":"Themed","genre":"Deportivos · Sports","color":"#ac4933","brand":"custom","official":"https://www.rakuten.tv/es/live_channels/top-barca-es","stream":"https://amg17560-fcb-amg17560c2-samsung-es-9803.playouts.now.amagi.tv/ts-eu-w1-n2/playlist/amg17560-fcbarcelona-topbarcaspanish-samsunges/playlist.m3u8","sourcePage":"https://www.rakuten.tv/es/live_channels/top-barca-es","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"es-hola-play","name":"¡HOLA! Play","short":"¡HOLA! Play","category":"International","region":"Spanish","tier":"Themed","genre":"Eventuales · Themed or event programming","color":"#ac4933","brand":"custom","official":"https://hola.tv","stream":"https://hola-play-2108fd06-86d4-44e8-9867-c35b4895a1c1-es.fast.rakuten.tv/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-hls-aes128-rtv-6433-playout/master.m3u8","sourcePage":"https://hola.tv","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"es-cuentame-rtve","name":"Cuéntame (RTVE)","short":"Cuéntame (RTVE)","category":"International","region":"Spanish","tier":"Themed","genre":"Eventuales · Themed or event programming","color":"#ac4933","brand":"custom","official":"https://www.rtve.es/play/videos/directo/canales-rtve/play-cuentame/","stream":"https://ztnr.rtve.es/ztnr/6909843.m3u8","sourcePage":"https://www.rtve.es/play/videos/directo/canales-rtve/play-cuentame/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"es-somos-cine-rtve","name":"Somos Cine (RTVE)","short":"Somos Cine (RTVE)","category":"International","region":"Spanish","tier":"Themed","genre":"Eventuales · Themed or event programming","color":"#ac4933","brand":"custom","official":"https://www.rtve.es/play/videos/directo/canales-rtve/play-somoscine/","stream":"https://ztnr.rtve.es/ztnr/6909845.m3u8","sourcePage":"https://www.rtve.es/play/videos/directo/canales-rtve/play-somoscine/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"es-canal-sur-2-accesible","name":"Canal Sur 2 Accesible","short":"Canal Sur 2 Accesible","category":"International","region":"Spanish","tier":"Regional","genre":"Andalucía · Public, regional and local programming","color":"#ac4933","brand":"custom","official":"https://www.canalsurmas.es/videos/77595-canal-sur-2-accesible","stream":"https://rtva-channel22.flumotion.cloud/playlist.m3u8","sourcePage":"https://www.canalsurmas.es/videos/77595-canal-sur-2-accesible","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-canal-sur-2-accesible.png"},
    {"id":"es-7tv-andalucia","name":"7TV Andalucía","short":"7TV Andalucía","category":"International","region":"Spanish","tier":"Regional","genre":"Andalucía · Public, regional and local programming","color":"#ac4933","brand":"custom","official":"https://www.7tvandalucia.es/video/andalucia/directo/20250718114601000917.html","stream":"https://especial7tv.gestec-video.com/hls/regional.m3u8","sourcePage":"https://www.7tvandalucia.es/video/andalucia/directo/20250718114601000917.html","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-7tv-andalucia.png"},
    {"id":"es-onda-cadiz","name":"Onda Cádiz","short":"Onda Cádiz","category":"International","region":"Spanish","tier":"Regional","genre":"Andalucía · Public, regional and local programming","color":"#ac4933","brand":"custom","official":"https://ondacadiz.es/television-directo","stream":"https://ondacadiztv.es:30443/octv/directo_multi/playlist.m3u8","sourcePage":"https://ondacadiz.es/television-directo","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"es-interalmeria-tv","name":"Interalmería TV","short":"Interalmería TV","category":"International","region":"Spanish","tier":"Regional","genre":"Andalucía · Public, regional and local programming","color":"#ac4933","brand":"custom","official":"https://www.interalmeria.tv/directo/","stream":"https://interalmeria.tv/directo/live.m3u8","sourcePage":"https://www.interalmeria.tv/directo/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"es-tv3","name":"TV3","short":"TV3","category":"International","region":"Spanish","tier":"Regional","genre":"Cataluña · Public, regional and local programming","color":"#ac4933","brand":"custom","official":"https://www.3cat.cat/3cat/directes/tv3/","stream":"https://directes3-tv-cat.3catdirectes.cat/live-content/tv3-hls/master.m3u8","sourcePage":"https://www.3cat.cat/3cat/directes/tv3/","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-tv3.png"},
    {"id":"es-33","name":"33","short":"33","category":"International","region":"Spanish","tier":"Regional","genre":"Cataluña · Public, regional and local programming","color":"#ac4933","brand":"custom","official":"https://www.3cat.cat/3cat/directes/33/","stream":"https://directes-tv-cat.3catdirectes.cat/live-content/c33-super3-hls/master.m3u8","sourcePage":"https://www.3cat.cat/3cat/directes/33/","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-33.png"},
    {"id":"es-beteve","name":"betevé","short":"betevé","category":"International","region":"Spanish","tier":"Regional","genre":"Cataluña · Public, regional and local programming","color":"#ac4933","brand":"custom","official":"https://beteve.cat/en-directe/","stream":"https://cdnapisec.kaltura.com/p/2346171/sp/234617100/playManifest/entryId/1_vfibi2fe/protocol/https/format/applehttp/a.m3u8?referrer=aHR0cHM6Ly9iZXRldmUuY2F0","sourcePage":"https://beteve.cat/en-directe/","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-beteve.png"},
    {"id":"es-canal-extremadura","name":"Canal Extremadura","short":"Canal Extremadura","category":"International","region":"Spanish","tier":"Regional","genre":"Extremadura · Public, regional and local programming","color":"#ac4933","brand":"custom","official":"https://www.canalextremadura.app/videos/182630-canal-video-24h","stream":"https://d2ymuyhevki1a1.cloudfront.net/wct-ddd2992e-86fc-4611-a491-7f392259e9ba/continuous/9be76611-d2cd-474d-bf19-ef702ba31b02/index.m3u8","sourcePage":"https://www.canalextremadura.app/videos/182630-canal-video-24h","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-canal-extremadura.png"},
    {"id":"es-exn24-extremadura-noticias","name":"EXN24 (Extremadura Noticias)","short":"EXN24 (Extremadura Noticias)","category":"International","region":"Spanish","tier":"Regional","genre":"Extremadura · Public, regional and local programming","color":"#ac4933","brand":"custom","official":"https://www.canalextremadura.app/videos/289428-exn24","stream":"https://dsdhx5k1zli7y.cloudfront.net/wct-73d928aa-5bc9-408c-97c6-61d898009440/continuous/41fa7b5f-29f3-4b34-8dee-a68fa27a7080/index.m3u8","sourcePage":"https://www.canalextremadura.app/videos/289428-exn24","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"es-canal-4-tv-mallorca","name":"Canal 4 TV Mallorca","short":"Canal 4 TV Mallorca","category":"International","region":"Spanish","tier":"Regional","genre":"Illes Balears · Public, regional and local programming","color":"#ac4933","brand":"custom","official":"https://www.grup4.com","stream":"https://5caf24a595d94.streamlock.net:1937/8110/8110/playlist.m3u8","sourcePage":"https://www.grup4.com","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"es-etb-1","name":"ETB 1","short":"ETB 1","category":"International","region":"Spanish","tier":"Regional","genre":"País Vasco · Public, regional and local programming","color":"#ac4933","brand":"custom","official":"https://etbon.eus/ch/etb-1","stream":"https://cdn1.etbon.eus/etb1/index.m3u8","sourcePage":"https://etbon.eus/ch/etb-1","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-etb-1.png"},
    {"id":"es-etb-2","name":"ETB 2","short":"ETB 2","category":"International","region":"Spanish","tier":"Regional","genre":"País Vasco · Public, regional and local programming","color":"#ac4933","brand":"custom","official":"https://etbon.eus/ch/etb-2","stream":"https://cdn1.etbon.eus/etb2/index.m3u8","sourcePage":"https://etbon.eus/ch/etb-2","geo":"Public stream at the time of check. Programme rights and availability can vary.","logo":"./assets/logos/es-etb-2.png"},
    {"id":"es-popular-tv-murcia","name":"Popular TV Murcia","short":"Popular TV Murcia","category":"International","region":"Spanish","tier":"Regional","genre":"R. de Murcia · Public, regional and local programming","color":"#ac4933","brand":"custom","official":"https://populartvrm.com/directo","stream":"https://stream-us-east-1.getpublica.com/playlist.m3u8?network_id=12690&live=1","sourcePage":"https://populartvrm.com/directo","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"ie-cork-community-tv","name":"Cork Community TV","short":"Cork Community TV","category":"International","region":"Ireland","tier":"Regional","genre":"Cork · Community television and local programmes","color":"#287c62","brand":"custom","official":"https://corkcommunitytv.ie/","stream":null,"sourcePage":"https://corkcommunitytv.ie/","geo":"Official embedded player. Availability and controls are provided by Cork Community TV.","embed":"https://iframe.dacast.com/b/148054/c/521474","embedLabel":"Cork Community TV official player"},
    {"id":"ie-dublin-community-television","name":"Dublin Community Television","short":"Dublin Community Television","category":"International","region":"Ireland","tier":"Regional","genre":"Dublin · Community television and local programmes","color":"#287c62","brand":"custom","official":"https://www.dctv.ie/live","stream":null,"sourcePage":"https://www.dctv.ie/live","geo":"Official embedded player. Availability and controls are provided by Dublin Community Television.","embed":"https://iframe.dacast.com/live/cd894ea7-f644-2c7c-71d8-d90d74a8a9b5/47cfde4b-281f-95a7-09e3-f353130ce3f6","embedLabel":"Dublin Community Television official player"},
    {"id":"uk-talk","name":"Talk","short":"Talk","category":"News","region":"UK","tier":"National","genre":"British news and current affairs","color":"#287c62","brand":"custom","official":"https://talk.tv/how-to-watch/276/online-2","stream":"https://488f4ce4.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/TEctZ2JfVGFsa19ITFM/playlist.m3u8","sourcePage":"https://talk.tv/how-to-watch/276/online-2","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"uk-qvc-uk","name":"QVC UK","short":"QVC UK","category":"International","region":"UK","tier":"Themed","genre":"British shopping and lifestyle","color":"#287c62","brand":"custom","official":"https://plus.qvcuk.com/settings/support","stream":"https://qvcuk-live.akamaized.net/hls/live/2097112/qvc/master.m3u8","sourcePage":"https://plus.qvcuk.com/settings/support","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"uk-gb-news","name":"GB News","short":"GB News","category":"News","region":"UK","tier":"National","genre":"British news and current affairs","color":"#287c62","brand":"custom","official":"https://www.gbnews.com/watch-live","stream":"https://hlspackager.akamaized.net/live/DB/GB_NEWS/HLS/GB_NEWS.m3u8","sourcePage":"https://www.gbnews.com/watch-live","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"uk-great-movies","name":"GREAT! movies","short":"GREAT! movies","category":"International","region":"UK","tier":"Themed","genre":"British linear movie channel","color":"#287c62","brand":"custom","official":"https://www.greatnetwork.com/","stream":"https://amg01753-narrativeuk-amg01753c3-lg-gb-1833.playouts.now.amagi.tv/playlist/amg01753-narrativeuk-greatmovies-lggb/playlist.m3u8","sourcePage":"https://www.greatnetwork.com/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"uk-bbc-earth","name":"BBC Earth","short":"BBC Earth","category":"International","region":"UK","tier":"Themed","genre":"Nature documentaries · BBC Studios free themed stream, US edition","color":"#287c62","brand":"custom","official":"https://www.bbcearth.com/","stream":"https://amg00793-amg00793c6-xumo-us-2669.playouts.now.amagi.tv/BBCStudios-BBCEarthA-hls/playlist.m3u8","sourcePage":"https://www.bbcearth.com/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"uk-bbc-news-international","name":"BBC News International","short":"BBC News International","category":"News","region":"UK","tier":"National","genre":"International BBC news · Not BBC One or BBC Two","color":"#287c62","brand":"custom","official":"https://www.bbc.com/news","stream":"https://vs-hls-push-ww-live.akamaized.net/x=4/i=urn:bbc:pips:service:bbc_news_channel_hd/t=3840/v=pv14/b=5070016/main.m3u8","sourcePage":"https://www.bbc.com/news","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"uk-top-gear","name":"Top Gear","short":"Top Gear","category":"International","region":"UK","tier":"Themed","genre":"BBC Studios motoring · Free themed feed, US edition","color":"#287c62","brand":"custom","official":"https://www.bbcstudios.com/news/bbc-studios-expands-in-spain-with-new-madrid-based-channels-and-streaming-team/","stream":"https://amg00793-amg00793c5-vizio-us-2666.playouts.now.amagi.tv/playlist/amg00793-bbcstudios-bbctopgear8minother-vizious/playlist.m3u8","sourcePage":"https://www.bbcstudios.com/news/bbc-studios-expands-in-spain-with-new-madrid-based-channels-and-streaming-team/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"uk-latest-tv-brighton","name":"Latest TV Brighton","short":"Latest TV Brighton","category":"International","region":"UK","tier":"Regional","genre":"Brighton and Hove · Local TV","color":"#287c62","brand":"custom","official":"https://thelatest.co.uk/brighton/","stream":"https://5a0e89631aa14.streamlock.net/live/LatestTelevision/playlist.m3u8","sourcePage":"https://thelatest.co.uk/brighton/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"uk-pop","name":"POP","short":"POP","category":"International","region":"UK","tier":"Themed","genre":"British children’s entertainment","color":"#287c62","brand":"custom","official":"https://www.popfun.co.uk/","stream":"https://amg01753-narrativeentert-popkids-lggb-xyy5k.amagi.tv/ts-eu-w1-n2/playlist/amg01753-narrativeentert-popkids-lggb/playlist.m3u8","sourcePage":"https://www.popfun.co.uk/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"uk-midsomer-murders","name":"Midsomer Murders","short":"Midsomer Murders","category":"International","region":"UK","tier":"Themed","genre":"British crime series · Free themed feed, US edition","color":"#287c62","brand":"custom","official":"https://www.all3mediainternational.com/catalogue/midsomer-murders","stream":"https://all3media-midsomer-1-us.roku.wurl.tv/playlist.m3u8","sourcePage":"https://www.all3mediainternational.com/catalogue/midsomer-murders","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"uk-brit-asia-tv","name":"Brit Asia TV","short":"Brit Asia TV","category":"International","region":"UK","tier":"Themed","genre":"British Asian television and music · Language varies","color":"#287c62","brand":"custom","official":"https://britasia.tv/","stream":"https://hls.autopo.st/hls/britasiatv/index.m3u8","sourcePage":"https://britasia.tv/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"uk-horse-country-tv","name":"Horse & Country TV","short":"Horse & Country TV","category":"International","region":"UK","tier":"Themed","genre":"Equestrian features and selected sports · Free feed, Australia edition","color":"#287c62","brand":"custom","official":"https://horseandcountry.tv/","stream":"https://hnc-free-viewlift.amagi.tv/HNC_AUSTRALIA.m3u8","sourcePage":"https://horseandcountry.tv/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"uk-the-graham-norton-show","name":"The Graham Norton Show","short":"The Graham Norton Show","category":"International","region":"UK","tier":"Themed","genre":"British interviews and entertainment · Free themed channel","color":"#287c62","brand":"custom","official":"https://www.itvstudios.com/","stream":"https://amg00654-itv-amg00654c35-rakuten-gb-7598.playouts.now.amagi.tv/playlist.m3u8","sourcePage":"https://www.itvstudios.com/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"uk-bbc-series-spain-edition","name":"BBC Series (Spain edition)","short":"BBC Series (Spain edition)","category":"International","region":"UK","tier":"Themed","genre":"BBC Studios drama and comedy · Rakuten Spain edition","color":"#287c62","brand":"custom","official":"https://www.bbcstudios.com/news/bbc-studios-expands-in-spain-with-new-madrid-based-channels-and-streaming-team/","stream":"https://amg00793-amg00793c40-rakuten-es-5444.playouts.now.amagi.tv/playlist.m3u8","sourcePage":"https://www.bbcstudios.com/news/bbc-studios-expands-in-spain-with-new-madrid-based-channels-and-streaming-team/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"us-nbc-lx-home","name":"NBC LX Home","short":"NBC LX Home","category":"International","region":"US TV & Movies","tier":"Themed","genre":"Lifestyle and homes · Free themed channel · Not the NBC broadcast network","color":"#5557a8","brand":"custom","official":"https://www.plex.tv/watch-free/","stream":"https://plex-xumoent-ch485-e7l5l.fast.nbcuni.com/live/master_5.m3u8","sourcePage":"https://www.plex.tv/watch-free/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"us-filmrise-anime","name":"FilmRise Anime","short":"FilmRise Anime","category":"International","region":"US TV & Movies","tier":"Themed","genre":"Anime · Free themed channel","color":"#5557a8","brand":"custom","official":"https://filmrise.com/","stream":"https://dvu7aia8rjlfm.cloudfront.net/master.m3u8","sourcePage":"https://filmrise.com/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"us-fox-weather","name":"FOX Weather","short":"FOX Weather","category":"News","region":"US TV & Movies","tier":"National","genre":"US national weather news","color":"#5557a8","brand":"custom","official":"https://www.foxweather.com/live","stream":"https://247wlive.foxweather.com/stream/index.m3u8","sourcePage":"https://www.foxweather.com/live","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"us-livenow-from-fox","name":"LiveNOW from FOX","short":"LiveNOW from FOX","category":"News","region":"US TV & Movies","tier":"National","genre":"US national breaking news · Not the FOX broadcast network","color":"#5557a8","brand":"custom","official":"https://www.livenowfox.com/live","stream":"https://amg00488-foxdigital-livenowbyfox-lgus-y0a81.amagi.tv/playlist/amg00488-foxdigital-livenowbyfox-lgus/playlist.m3u8","sourcePage":"https://www.livenowfox.com/live","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"us-cw-forever","name":"CW Forever","short":"CW Forever","category":"International","region":"US TV & Movies","tier":"Themed","genre":"Series · Free themed channel · Not The CW broadcast network","color":"#5557a8","brand":"custom","official":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","stream":"https://d1sknsnbkyvie.cloudfront.net/playlist.m3u8","sourcePage":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"us-cw-gold","name":"CW Gold","short":"CW Gold","category":"International","region":"US TV & Movies","tier":"Themed","genre":"Classic series · Free themed channel · Not The CW broadcast network","color":"#5557a8","brand":"custom","official":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","stream":"https://d1d726ny1vain2.cloudfront.net/playlist.m3u8","sourcePage":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"us-gravitas-movies","name":"Gravitas Movies","short":"Gravitas Movies","category":"International","region":"US TV & Movies","tier":"Themed","genre":"Independent films · Free themed channel","color":"#5557a8","brand":"custom","official":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","stream":"https://d6dg3ebeih71x.cloudfront.net/Gravitas_Movies.m3u8","sourcePage":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"us-outersphere","name":"OuterSphere","short":"OuterSphere","category":"International","region":"US TV & Movies","tier":"Themed","genre":"Lionsgate science fiction and fantasy films and series","color":"#5557a8","brand":"custom","official":"https://lionsgatechannels.com/outer-sphere","stream":"https://d3o593mz1glx8d.cloudfront.net/OuterSphere_US.m3u8","sourcePage":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"us-filmrise-western","name":"FilmRise Western","short":"FilmRise Western","category":"International","region":"US TV & Movies","tier":"Themed","genre":"Classic Western films and TV series","color":"#5557a8","brand":"custom","official":"https://filmrise.com/","stream":"https://dz05z8iljgvbe.cloudfront.net/master.m3u8","sourcePage":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"us-bet-x-tyler-perry-drama","name":"BET x Tyler Perry Drama","short":"BET x Tyler Perry Drama","category":"International","region":"US TV & Movies","tier":"Themed","genre":"Tyler Perry drama series · Free themed channel","color":"#5557a8","brand":"custom","official":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","stream":"https://doumbtmvnsp0z.cloudfront.net/playlist.m3u8","sourcePage":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"us-mhz-mysteries","name":"MHz Mysteries","short":"MHz Mysteries","category":"International","region":"US TV & Movies","tier":"Themed","genre":"International mysteries · Original audio or subtitles may vary","color":"#5557a8","brand":"custom","official":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","stream":"https://mhz-samsung-linear-us.samsung.wurl.tv/playlist.m3u8","sourcePage":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"us-bloomberg-television-us","name":"Bloomberg Television US","short":"Bloomberg Television US","category":"News","region":"US TV & Movies","tier":"National","genre":"US business and markets news","color":"#5557a8","brand":"custom","official":"https://www.bloomberg.com/tv","stream":"https://www.bloomberg.com/media-manifest/streams/us.m3u8","sourcePage":"https://www.bloomberg.com/tv","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"us-hallmark-movies-more","name":"Hallmark Movies & More","short":"Hallmark Movies & More","category":"International","region":"US TV & Movies","tier":"Themed","genre":"Romance and family movies · Not the cable Hallmark Channel","color":"#5557a8","brand":"custom","official":"https://www.hallmarkchannel.com/","stream":"https://dbrb49pjoymg4.cloudfront.net/v1/master/3fec3e5cac39a52b2132f9c66c83dae043dc17d4/prod_default_xumo-ams-aws/master.m3u8?ads.xumo_channelId=99991709","sourcePage":"https://www.xumo.com/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"us-bet-x-tyler-perry-comedy","name":"BET x Tyler Perry Comedy","short":"BET x Tyler Perry Comedy","category":"International","region":"US TV & Movies","tier":"Themed","genre":"Tyler Perry comedy series · Free themed channel","color":"#5557a8","brand":"custom","official":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","stream":"https://d3vmpkkd3o2grv.cloudfront.net/playlist.m3u8","sourcePage":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"us-history-warfare-now","name":"History & Warfare Now","short":"History & Warfare Now","category":"International","region":"US TV & Movies","tier":"Themed","genre":"History and military documentaries","color":"#5557a8","brand":"custom","official":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","stream":"https://d1nzda2a2b3swt.cloudfront.net/History_Warfare_Now.m3u8","sourcePage":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"uk-antiques-roadshow-uk","name":"Antiques Roadshow UK","short":"Antiques Roadshow UK","category":"International","region":"UK","tier":"Themed","genre":"British antiques and collectibles · US streaming edition","color":"#287c62","brand":"custom","official":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","stream":"https://dbbg0ax8bgo7d.cloudfront.net/playlist.m3u8","sourcePage":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"us-dry-bar-comedy","name":"Dry Bar Comedy","short":"Dry Bar Comedy","category":"International","region":"US TV & Movies","tier":"Themed","genre":"Stand-up comedy specials","color":"#5557a8","brand":"custom","official":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","stream":"https://drybar-drybarcomedy-1-us.samsung.wurl.tv/playlist.m3u8","sourcePage":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"us-mytime-movie-network","name":"MyTime Movie Network","short":"MyTime Movie Network","category":"International","region":"US TV & Movies","tier":"Themed","genre":"Movies · US edition","color":"#5557a8","brand":"custom","official":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","stream":"https://mytimeuk-rakuten-samsung.amagi.tv/playlist.m3u8","sourcePage":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","geo":"Public stream at the time of check. Programme rights and availability can vary."},
    {"id":"us-the-jim-rome-show","name":"The Jim Rome Show","short":"The Jim Rome Show","category":"International","region":"US TV & Movies","tier":"Themed","genre":"US sports talk and interviews","color":"#5557a8","brand":"custom","official":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","stream":"https://d38ng35fgglvfs.cloudfront.net/The_Jim_Rome_Show.m3u8","sourcePage":"https://www.samsung.com/us/tvs/smart-tv/samsung-tv-plus/","geo":"Public stream at the time of check. Programme rights and availability can vary."}
  ],
  sports:[
    {"id":"beinxtraes-tv","name":"beIN SPORTS XTRA en Español","channelId":"beinxtraes","category":"Other Sports","tags":["Football","Basketball"],"icon":"⚽","description":"Spanish-language multisport · Football, basketball and more","provider":"beIN SPORTS","url":"https://www.beinsportsxtra.com/es/beinxtraespanol","access":"Free in-app channel; programme availability can change","accessTier":"Play in app","quality":"1080p checked","region":"Territorial availability can change","image":"football.webp","coverage":"Spanish · Selected live events and replays"},
    {"id":"pgatourfast-tv","name":"PGA TOUR","channelId":"pgatourfast","category":"Golf","icon":"⛳","description":"Golf highlights, tournament replays and originals","provider":"PGA TOUR FAST","url":"https://www.pgatour.com/products/fast-channels","access":"Free in-app channel; programme availability can change","accessTier":"Play in app","quality":"1080p checked","region":"Territorial availability can change","image":"golf.webp","coverage":"English · Tournament replays and features","tags":[]},
    {"id":"rallyfast-tv","name":"Rally.TV FAST+","channelId":"rallyfast","category":"Motorsport","icon":"🏁","description":"Rally coverage, highlights and archive programmes; not the subscription feed","provider":"Rally.TV FAST+","url":"https://www.wrc.com/en/misc/broadcast-guide","access":"Free in-app channel; programme availability can change","accessTier":"Play in app","quality":"1080p checked","region":"Territorial availability can change","image":"motogp.webp","coverage":"Rally stages, replays and highlights","tags":[]},
    {"id":"fifapluses-tv","name":"FIFA+ (Spain)","channelId":"fifapluses","category":"Football","icon":"⚽","description":"Football replays and highlights on the Spain feed","provider":"FIFA+ / Rakuten TV","url":"https://www.fifa.com/en/tournaments/mens/worldcup/articles/stream-best-world-cup-marathon-free-matches","access":"Free in-app channel; programme availability can change","accessTier":"Play in app","quality":"720p checked","region":"Territorial availability can change","image":"fifa-football.webp","coverage":"Spanish · Football replays and highlights","tags":[]},
    {"id":"mts-tv","name":"More Than Sports TV","category":"Football","icon":"⚽","description":"Direct German sports television · rugby, football, fighting and motorsport","image":"football.webp","provider":"More Than Sports TV","url":"https://morethansports.tv/","access":"Free in-app HLS · programme rights vary","accessTier":"Play in app","quality":"1080p verified","region":"German / rights dependent","channelId":"morethansports","coverage":"Selected live sport and replays","tags":["Rugby","Combat Sports","Motorsport"]},
    {"id":"teledeporte-tv","name":"Teledeporte","category":"Other Sports","icon":"🏟️","description":"Spanish free sports television · event-specific coverage","image":"tennis.webp","provider":"RTVE Spain","url":"https://www.rtve.es/play/videos/directo/teledeporte/","access":"Free in-app HLS · event rights vary","accessTier":"Play in app","quality":"720p source maximum","region":"Spain","channelId":"teledeporte","coverage":"Spanish · Selected live events and replays","tags":["Handball","Athletics"]},
    {"id":"motorvision-tv","name":"Motorvision Free TV","category":"Motorsport","icon":"🏎️","description":"Free FAST channel · motoring, racing history and selected events","image":"formula-hero.webp","provider":"Motorvision","url":"https://motorvision.tv/","access":"Free in-app HLS · not premium Formula 1","accessTier":"Play in app","quality":"1080p verified","region":"International / rights dependent","channelId":"motorvision","coverage":"Motor racing, replays and motoring features","tags":[]},
    {"id":"freesports-tv","name":"World of Freesports","category":"Other Sports","icon":"🏂","description":"Outdoor, adventure and action sports on free FAST television","image":"motogp.webp","provider":"World of Freesports","url":"https://www.worldoffreesports.com/","access":"Free in-app HLS · schedule varies","accessTier":"Play in app","quality":"1080p verified","region":"International / rights dependent","channelId":"worldfreesports","coverage":"Outdoor sport, features and replays","tags":[]},
    {"id":"redbulltv","channelId":"redbulltv","name":"Red Bull TV","category":"Motorsport","icon":"🚵","description":"Action sports, selected live events, replays and highlights","image":"motogp.webp","provider":"Red Bull TV","url":"https://www.redbull.tv/events","access":"Free in-app channel · event rights vary","accessTier":"Play in app","quality":"1080p verified","region":"International","coverage":"Action sports, selected live events and replays","tags":[]},
    {"id":"fifaplus-fast-tv","channelId":"fifaplusfast","name":"FIFA+ German FAST","category":"Football","icon":"⚽","description":"Football archive, full-match replays, highlights and selected live events","image":"football.webp","provider":"FIFA+ FAST partner feed","url":"https://www.plus.fifa.com/","access":"Free in-app HLS · schedule and event rights vary","accessTier":"Play in app","quality":"720p source maximum","region":"Germany / available in Spain test","coverage":"German · Football replays and highlights","tags":[]},
    {"id":"tennis-channel-fast-tv","channelId":"tennischannel","name":"Tennis Channel International","category":"Tennis","icon":"🎾","description":"Tennis matches, replays, news and continuous FAST programming","image":"tennis.webp","provider":"Tennis Channel FAST partner feed","url":"https://www.tennischannel.com/","access":"Free in-app HLS · event rights vary","accessTier":"Play in app","quality":"1080p verified","region":"International / rights dependent","coverage":"Tennis coverage, replays and features","tags":[]},
    {"id":"billiard-tv","channelId":"billiardtv","name":"Billiard TV","category":"Billiards","icon":"🎱","description":"Free 24/7 pool matches, billiards instruction and replay programming","provider":"Billiard TV / Triple B Media","url":"https://www.watchbilliard.tv/live","access":"Owner-published in-app HLS","accessTier":"Play in app","quality":"1080p verified","region":"International / rights dependent","coverage":"Pool matches and instruction","tags":[]},
    {"id":"flohockey-tv","channelId":"flohockey","name":"FloHockey 24/7","category":"Ice Hockey","icon":"🏒","description":"Selected live and delayed hockey games, replays and original shows","provider":"FloSports FAST","url":"https://www.flohockey.tv/live/213946-flohockey-24-7","access":"Public FAST feed in the normal app player","accessTier":"Play in app","quality":"1080p verified","region":"Worldwide / selected games","coverage":"English · Selected hockey games and replays","tags":[]},
    {"id":"df1-tv","name":"DF1 Germany","category":"Motorsport","icon":"🏍️","description":"German sports · selected MotoGP, ice hockey and football","image":"motogp.webp","provider":"DF1 / Samsung TV Plus","url":"https://df1.de/live/","access":"DF1 linear channel; programme and country availability can change","accessTier":"Play in app","quality":"1080p source maximum","channelId":"df1","region":"Availability varies","coverage":"German · Selected live sport and replays","tags":[]},
    {"id":"sport1","name":"SPORT1 Free TV","category":"Other Sports","icon":"🏟️","description":"Selected free-to-air events, sports news and highlights","image":"formula-hero.webp","provider":"SPORT1","url":"https://www.sport1.de/tv-video/tv","access":"Third-party feed for the free-to-air SPORT1 channel; availability can change","accessTier":"Play in app","quality":"540p verified","channelId":"sport1","region":"Availability varies","coverage":"German · Selected live sport and highlights","tags":[]},
    {"id":"cricketgold-tv","channelId":"cricketgold","name":"Cricket Gold","category":"Cricket","icon":"🏏","description":"English · Classic Tests, ODIs and T20s","provider":"Cricket Australia","url":"https://www.cricket.com.au/cricket-gold","coverage":"Classic Tests, ODIs and T20s","accessTier":"Play in app","quality":"1080p measured"},
    {"id":"rugbyfast-tv","channelId":"rugbyfast","name":"RugbyPass TV FAST","category":"Rugby","icon":"🏉","description":"English · Rugby games and classic matches","provider":"World Rugby","url":"https://rugbypass.tv/home","coverage":"Rugby games and classic matches","accessTier":"Play in app","quality":"720p measured"},
    {"id":"afterfoot-tv","channelId":"afterfoot","name":"After Foot TV","category":"Football","icon":"⚽","description":"French · Football discussion and analysis, not a match feed","provider":"RMC","url":"https://rmcsport.bfmtv.com/football/","coverage":"Football discussion and analysis, not a match feed","accessTier":"Play in app","quality":"1080p measured"},
    {"id":"sportitalia-tv","channelId":"sportitalia","name":"Sportitalia","category":"Football","icon":"⚽","description":"Italian · Selected live sport, football and analysis","provider":"Sportitalia","url":"https://www.sportitalia.com/","coverage":"Selected live sport, football and analysis","accessTier":"Play in app","quality":"1080p measured"},
    {"id":"solocalcio-tv","channelId":"solocalcio","name":"Sportitalia SoloCalcio","category":"Football","icon":"⚽","description":"Italian · Football coverage and selected matches","provider":"Sportitalia","url":"https://www.sportitalia.com/","coverage":"Football coverage and selected matches","accessTier":"Play in app","quality":"1080p measured"},
    {"id":"nhlfast-tv","channelId":"nhlfast","name":"NHL FAST","category":"Ice Hockey","icon":"🏒","description":"English · Classic games and NHL highlights","provider":"NHL","url":"https://www.nhl.com/news/nhl-fast-channel-on-roku-338231668","coverage":"Classic games and NHL highlights","accessTier":"Play in app","quality":"1080p measured"},
    {"id":"golfkingdom-tv","channelId":"golfkingdom","name":"30A Golf Kingdom","category":"Golf","icon":"⛳","description":"English · Golf features and instruction","provider":"30A TV","url":"https://30a-tv.com/","coverage":"Golf features and instruction","accessTier":"Play in app","quality":"720p measured"},
    {"id":"gloryfast-tv","channelId":"gloryfast","name":"GLORY Kickboxing","category":"Combat Sports","icon":"🥊","description":"English · Kickboxing bouts, archive and highlights","provider":"GLORY","url":"https://glorykickboxing.com/news/glory-kickboxing-teams-up-with-sportstribal","coverage":"Kickboxing bouts, archive and highlights","accessTier":"Play in app","quality":"720p measured"},
    {"id":"pflfast-tv","channelId":"pflfast","name":"PFL MMA","category":"Combat Sports","icon":"🥊","description":"English · MMA fight library and originals","provider":"Professional Fighters League","url":"https://pflmma.com/news/professional-fighters-league-launches-247-fast-channel","coverage":"MMA fight library and originals","accessTier":"Play in app","quality":"720p measured"},
    {"id":"fitefast-tv","channelId":"fitefast","name":"TrillerTV 24/7","category":"Combat Sports","icon":"🥊","description":"English · Combat sports, replays and selected events","provider":"TrillerTV","url":"https://www.trillertv.com/","coverage":"Combat sports, replays and selected events","accessTier":"Play in app","quality":"1080p measured"},
    {"id":"fifawomen-tv","channelId":"fifawomen","name":"FIFA+ Women","category":"Football","icon":"⚽","description":"English · Women’s international football matches and replays","provider":"FIFA+","url":"https://www.plus.fifa.com/","coverage":"Women’s international football matches and replays","accessTier":"Play in app","quality":"720p measured"},
    {"id":"tennisplus2-tv","channelId":"tennisplus2","name":"Tennis Channel 2","category":"Tennis","icon":"🎾","description":"Tennis matches and magazine programmes","provider":"Tennis Channel","url":"https://www.tennischannel.com/","coverage":"Tennis matches and magazine programmes","accessTier":"Play in app","quality":"1080p measured"},
    {"id":"accdn-tv","channelId":"accdn","name":"ACC Digital Network","category":"Basketball","icon":"🏀","description":"English · College basketball and football replays, highlights and analysis","provider":"Atlantic Coast Conference","url":"https://theacc.com/","coverage":"College basketball and football replays, highlights and analysis","accessTier":"Play in app","quality":"1080p measured","tags":["American Football"]},
    {"id":"golfcz-tv","channelId":"golfcz","name":"Golf Channel Czechia","category":"Golf","icon":"⛳","description":"Czech · Tournament coverage, replays and golf features","provider":"Golf Channel Czechia","url":"https://www.golfchannel.cz/","coverage":"Tournament coverage, replays and golf features","accessTier":"Play in app","quality":"720p measured"}
  ],
  sourceAudit:{
  "alexberlin": {
    "result": "playback-screened",
    "resolution": "1920×1080",
    "engine": "HLS.js plus visual frame review",
    "note": "The December manual 1080p recheck sustained 30 seconds of video/audio with zero dropped frames. The historical 720p cap is removed; Auto remains adaptive."
  },
  "dokusat": {
    "result": "playback-screened",
    "testedAt": "2026-12-04T22:44:02Z",
    "resolution": "1920×1080",
    "engine": "HLS.js plus visual frame review",
    "note": "The later deployed-app picture showed actual Dokusat-branded programming at 1080p after earlier samples captured only its linear advertising. Advertising availability alone was not counted as programme proof."
  },
  "hr": {
    "result": "programme-blackout",
    "sourceChanged": true,
    "resolution": "1280×720",
    "engine": "HLS.js plus visual frame review",
    "note": "The prior broadcaster feed showed a programme rights warning. That sample predates the current source."
  },
  "brnorth": {
    "result": "programme-blackout",
    "resolution": "1920×1080",
    "engine": "HLS.js plus visual frame review",
    "note": "The feed decoded and advanced at 1080p, but BR’s visible picture said the current programme was unavailable for legal reasons."
  },
  "terramater": {
    "result": "playback-screened",
    "resolution": "1920×1080",
    "engine": "HLS.js",
    "note": "Moving picture observed at the forced highest rendition."
  },
  "redbulltv": {
    "result": "playback-screened",
    "resolution": "1920×1080",
    "engine": "HLS.js",
    "note": "Moving picture observed; selected programming is not premium live F1."
  },
  "morethansports": {
    "result": "playback-screened",
    "resolution": "1920×1080",
    "engine": "HLS.js",
    "note": "Moving sports picture observed from Spain."
  },
  "teledeporte": {
    "result": "playback-screened",
    "resolution": "1280×720",
    "engine": "HLS.js",
    "note": "Moving sports picture observed at the highest advertised rendition."
  },
  "df1": {
    "result": "geo-blocked",
    "resolution": null,
    "engine": "official CDN",
    "sourceChanged": true,
    "note": "Old source no longer resolves; current official CDN returns an explicit country block in Spain."
  },
  "motorvision": {
    "result": "playback-screened",
    "resolution": "1920×1080",
    "engine": "HLS.js",
    "note": "Moving picture observed at the forced highest rendition."
  },
  "worldfreesports": {
    "result": "playback-screened",
    "resolution": "1920×1080",
    "engine": "HLS.js",
    "note": "Moving picture observed at the forced highest rendition."
  },
  "fifaplusfast": {
    "result": "playback-screened",
    "resolution": "1280×720",
    "engine": "HLS.js plus visual frame review",
    "note": "The partner-hosted German FIFA+ FAST feed decoded with audio and showed an actual football match replay. 720p is its highest advertised rendition."
  },
  "tennischannel": {
    "result": "playback-screened",
    "resolution": "1920×1080",
    "engine": "HLS.js plus visual frame review",
    "note": "Replaced the Rakuten master after its CORS header disappeared. The international LG partner feed started in about four seconds, sustained audio/video and showed a tennis programme at 1080p."
  },
  "billiardtv": {
    "result": "playback-screened",
    "resolution": "1920×1080",
    "engine": "HLS.js plus visual frame review",
    "note": "The feed published by Billiard TV’s own player sustained video/audio and showed branded billiards instruction at 1080p."
  },
  "flohockey": {
    "result": "official-embed",
    "resolution": "1920×1080",
    "engine": "Official standard YouTube embed plus visual frame review",
    "note": "The December privacy-host player went black after about 60 seconds and did not recover during 211 seconds. The standard official host restored actual ECHL hockey for 90 seconds at 480p Auto. A fresh configured-player test then sustained 1080p video/audio for 15 seconds after selecting the official quality menu. This does not guarantee future uptime."
  },
  "ard": {
    "result": "playback-screened",
    "testedAt": "2026-12-05T08:12:19.441Z",
    "resolution": "1920×1080",
    "engine": "HLS.js plus visual frame review",
    "note": "The 5 December public-app test showed the real Kinder und Familie programme at 1080p with 15.13 seconds of advancing video and decoded audio. The 4 December evening sample showed a legal-rights slate; availability changes by programme, not just by URL."
  },
  "kabeleins": {
    "result": "playback-screened",
    "testedAt": "2026-12-05T14:34:05.256Z",
    "resolution": "1024×576",
    "engine": "PWA HLS.js plus two-frame visual review",
    "note": "The feed from the user-supplied FreeInterTV page played inside the PWA with the Kabel Eins watermark and actual programming. The configured build started in 1.46 seconds and advanced 103.813 seconds over 103.888 seconds with 1,754,877 additional audio bytes, 2,595 frames, zero new dropped frames, zero post-start buffering events and no video error. The source offers 576p only; no HD claim or rights-holder partnership is implied."
  },
  "zdf": {
    "result": "geo-blocked",
    "resolution": null,
    "engine": "browser request",
    "note": "Manifest request blocked in Spain; ZDF states its 24/7 channel is Germany-only."
  },
  "prosieben": {
    "result": "geo-blocked",
    "resolution": null,
    "engine": "official Joyn player",
    "note": "The consumer player returned CODE: GEO_BLOCKED in Spain. Joyn also restricts framing to its own domains."
  },
  "sat1": {
    "result": "geo-blocked",
    "resolution": null,
    "engine": "official Joyn player",
    "note": "The consumer player made no video element and its entitlement-token request returned HTTP 400 in Spain. Joyn restricts framing to its own domains."
  },
  "arte": {
    "result": "geo-blocked",
    "resolution": null,
    "engine": "official player",
    "note": "Direct HLS returned 403/ORB and the official embed reported the programme unavailable in Spain."
  },
  "3sat": {
    "result": "geo-blocked",
    "resolution": null,
    "engine": "browser request",
    "note": "Manifest request blocked in Spain."
  },
  "zdfinfo": {
    "result": "geo-blocked",
    "resolution": null,
    "engine": "browser request",
    "note": "Manifest request blocked in Spain."
  },
  "zdfneo": {
    "result": "geo-blocked",
    "resolution": null,
    "engine": "browser request",
    "note": "Manifest request blocked in Spain."
  },
  "tagesschau24": {
    "result": "playback-screened",
    "resolution": "1280×720",
    "engine": "HLS.js",
    "note": "Moving picture observed at the highest advertised rendition."
  },
  "kika": {
    "result": "playback-screened",
    "resolution": "1920×1080",
    "engine": "HLS.js plus visual frame review",
    "note": "KiKA’s branded Bernd overnight loop was visible in the December sample. It is the channel’s overnight programming, not a new live event."
  },
  "ndrworld": {
    "result": "playback-screened",
    "resolution": "1920×1080",
    "engine": "HLS.js",
    "note": "Moving picture observed at the forced highest rendition."
  },
  "wdr": {
    "result": "playback-screened",
    "resolution": "1920×1080",
    "engine": "HLS.js",
    "note": "Moving picture observed at the forced highest rendition."
  },
  "nrwision": {
    "result": "playback-screened",
    "resolution": "1920×1080",
    "engine": "HLS.js plus visual frame review",
    "note": "The December manual 1080p recheck sustained 30 seconds of video/audio, with four dropped frames out of 752 and no stalls. The historical 720p cap is removed; Auto remains adaptive."
  },
  "qvc": {
    "result": "playback-screened",
    "resolution": "960×540",
    "engine": "HLS.js",
    "note": "Moving picture observed from Spain."
  },
  "dw": {
    "result": "playback-screened",
    "resolution": "1920×1080",
    "engine": "HLS.js",
    "note": "Moving picture and advancing playback observed from Spain."
  },
  "dwes": {
    "result": "playback-screened",
    "resolution": "1920×1080",
    "engine": "HLS.js",
    "note": "Moving picture observed at the forced highest rendition."
  },
  "ardalpha": {
    "result": "programme-blackout",
    "resolution": "1920×1080",
    "engine": "HLS.js plus visual frame review",
    "note": "The current picture is ARD-alpha’s official legal-rights slate. Its next programme time is shown by the broadcaster; transport alone is not programme availability."
  },
  "brsouth": {
    "result": "programme-blackout",
    "resolution": "1920×1080",
    "engine": "HLS.js plus visual frame review",
    "note": "The feed decoded and advanced at 1080p, but BR’s visible picture said the current programme was unavailable for legal reasons."
  }
},
  sourceAuditMeta:{
  "testedAt": "2026-12-04T22:51:00.509Z",
  "region": "ES",
  "browser": "Chrome 158 on Windows on the user PC; December full catalogue and visible-picture review",
  "sampleWindowSeconds": "10-second HLS stability audit; 30-second manual and 15-second Auto Full HD rechecks",
  "meaning": "All 59 entries selected: 24 HLS transports and two official embeds advanced; 33 entries remain without a supported player. The 4 December picture review found rights notices on Das Erste, hr, BR Nord, BR Süd and ARD-alpha. Newer per-channel dates supersede individual picture findings. ALEX and NRWision now sustain adaptive 1080p. FloHockey standard-host playback recovered actual hockey and its configured player sustained manual 1080p. ARTE’s intended playback API identified this connection as ES. Decoder resolution does not establish original archive-footage quality or live-event rights; these dated samples do not promise uptime."
},
  releaseAudit:{
    "es-clan": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://rtvelivestream.rtve.es/rtvesec/clan/clan_main_dvr.m3u8","resolution":"1280×720","note":"RTVE Clan watermark and programme footage seen in the in-app player."},
    "es-la-8-mediterraneo": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://newscript.gestec-video.com/hls/8TVEVENTOS.m3u8","resolution":"1920×1080","note":"La 8 programming and on-screen channel identification seen."},
    "es-bon-dia-tv": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://directes-tv-int.3catdirectes.cat/live-content/bondia-hls/master.m3u8","resolution":"1920×1080","note":"Bon Dia TV B mark and Catalan programme footage seen."},
    "es-rtve-la-promesa": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://rtvelivestream.rtve.es/eventual/gofast/playm1_main.m3u8","resolution":"1280×720","note":"RTVE La Promesa drama shown through normal Play."},
    "es-rtve-la-revuelta": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://rtvelivestream.rtve.es/eventual/gofast/playm5_main.m3u8","resolution":"1280×720","note":"RTVE La Revuelta presenter and set shown through normal Play."},
    "es-bom-cine": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://squirrel.cdn.plenitas.pro/bomcine/hls/master.m3u8","resolution":"1024×576","note":"BOM Cine watermark over a film scene."},
    "es-squirrel": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://squirrel.cdn.plenitas.pro/squirrel-es/hls/master.m3u8","resolution":"1024×576","note":"Squirrel watermark over movie programming."},
    "es-tvg": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://crtvg-europa.flumotion.cloud/playlist_dvr.m3u8","resolution":"1280×720","note":"Branded TVG Galician programming seen."},
    "es-tvg-2": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://crtvg-tvg2.flumotion.cloud/playlist_dvr.m3u8","resolution":"1280×720","note":"Branded TVG 2 Galician programming seen."},
    "es-canal-sur-mas-noticias": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://rtva-channel42.flumotion.cloud/playlist.m3u8","resolution":"1280×720","note":"Andalusian news on Málaga airport shown in the player."},
    "es-tv-canaria": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://d1oyt3v08gcy18.cloudfront.net/index-events.m3u8","resolution":"1280×720","note":"TV Canaria mark and studio programme shown."},
    "es-squirrel2": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://squirrel.cdn.plenitas.pro/squirreldos/hls/master.m3u8","resolution":"1024×576","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "es-el-toro-tv": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://streaming-1.eltorotv.com/lb0/eltorotv-streaming-web/index.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "es-3catinfo": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://directes-tv-cat.3catdirectes.cat/live-content/canal324-hls/master.m3u8","resolution":"1920×1080","note":"3CatInfo logo and news footage shown."},
    "es-negocios-tv": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://negociostv-negociostv-samsunges.amagi.tv/hls/amagi_hls_data_negociost-negociostv-samsunges/CDN/playlist.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "es-esport3": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://directes-tv-cat.3catdirectes.cat/live-origin/esport3-hls/master.m3u8","resolution":"1920×1080","note":"Esport3 programme and sports studio shown."},
    "es-top-barca": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://amg17560-fcb-amg17560c2-samsung-es-9803.playouts.now.amagi.tv/ts-eu-w1-n2/playlist/amg17560-fcbarcelona-topbarcaspanish-samsunges/playlist.m3u8","resolution":"1920×1080","note":"Branded Barça match coverage shown."},
    "es-hola-play": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://hola-play-2108fd06-86d4-44e8-9867-c35b4895a1c1-es.fast.rakuten.tv/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-hls-aes128-rtv-6433-playout/master.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "es-cuentame-rtve": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://ztnr.rtve.es/ztnr/6909843.m3u8","resolution":"1280×720","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "es-somos-cine-rtve": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://ztnr.rtve.es/ztnr/6909845.m3u8","resolution":"1280×720","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "es-canal-sur-2-accesible": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://rtva-channel22.flumotion.cloud/playlist.m3u8","resolution":"1280×720","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "es-7tv-andalucia": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://especial7tv.gestec-video.com/hls/regional.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "es-onda-cadiz": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://ondacadiztv.es:30443/octv/directo_multi/playlist.m3u8","resolution":"1280×720","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "es-interalmeria-tv": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://interalmeria.tv/directo/live.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "es-tv3": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://directes3-tv-cat.3catdirectes.cat/live-content/tv3-hls/master.m3u8","resolution":"1920×1080","note":"TV3 branded programming from the Catalan domestic feed, distinct from TV3CAT."},
    "es-33": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://directes-tv-cat.3catdirectes.cat/live-content/c33-super3-hls/master.m3u8","resolution":"1920×1080","note":"33 watermark and Catalan programme shown."},
    "es-beteve": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://cdnapisec.kaltura.com/p/2346171/sp/234617100/playManifest/entryId/1_vfibi2fe/protocol/https/format/applehttp/a.m3u8?referrer=aHR0cHM6Ly9iZXRldmUuY2F0","resolution":"1920×1080","note":"betevé news and Barcelona traffic footage shown."},
    "es-canal-extremadura": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://d2ymuyhevki1a1.cloudfront.net/wct-ddd2992e-86fc-4611-a491-7f392259e9ba/continuous/9be76611-d2cd-474d-bf19-ef702ba31b02/index.m3u8","resolution":"1920×1080","note":"Canal Extremadura mark and programme footage shown."},
    "es-exn24-extremadura-noticias": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://dsdhx5k1zli7y.cloudfront.net/wct-73d928aa-5bc9-408c-97c6-61d898009440/continuous/41fa7b5f-29f3-4b34-8dee-a68fa27a7080/index.m3u8","resolution":"1920×1080","note":"EXN24 branded Extremadura news shown."},
    "es-canal-4-tv-mallorca": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://5caf24a595d94.streamlock.net:1937/8110/8110/playlist.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "es-etb-1": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://cdn1.etbon.eus/etb1/index.m3u8","resolution":"1920×1080","note":"ETB 1 mark and Basque news studio shown."},
    "es-etb-2": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://cdn1.etbon.eus/etb2/index.m3u8","resolution":"1920×1080","note":"ETB 2 mark and programme footage shown."},
    "es-popular-tv-murcia": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://stream-us-east-1.getpublica.com/playlist.m3u8?network_id=12690&live=1","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "ie-cork-community-tv": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://iframe.dacast.com/b/148054/c/521474","resolution":"1920×1080","note":"Cork-branded 1920×1080 live programme advanced in the broadcaster’s official embedded player. Regional app playback can depend on the provider."},
    "ie-dublin-community-television": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://iframe.dacast.com/live/cd894ea7-f644-2c7c-71d8-d90d74a8a9b5/47cfde4b-281f-95a7-09e3-f353130ce3f6","resolution":"1920×1080","note":"Moving Dublin Community Television programming decoded at 1920×1080 in the broadcaster’s official embedded player. Regional app playback can depend on the provider."},
    "uk-talk": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://488f4ce4.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/TEctZ2JfVGFsa19ITFM/playlist.m3u8","resolution":"1920×1080","note":"TalkTV studio, live ticker and channel information shown."},
    "uk-qvc-uk": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://qvcuk-live.akamaized.net/hls/live/2097112/qvc/master.m3u8","resolution":"960×540","note":"QVC UK shopping presentation seen."},
    "uk-gb-news": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://hlspackager.akamaized.net/live/DB/GB_NEWS/HLS/GB_NEWS.m3u8","resolution":"1920×1080","note":"GB News watermark and parliamentary footage seen."},
    "uk-great-movies": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://amg01753-narrativeuk-amg01753c3-lg-gb-1833.playouts.now.amagi.tv/playlist/amg01753-narrativeuk-greatmovies-lggb/playlist.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "uk-bbc-earth": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://amg00793-amg00793c6-xumo-us-2669.playouts.now.amagi.tv/BBCStudios-BBCEarthA-hls/playlist.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "uk-bbc-news-international": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://vs-hls-push-ww-live.akamaized.net/x=4/i=urn:bbc:pips:service:bbc_news_channel_hd/t=3840/v=pv14/b=5070016/main.m3u8","resolution":"1280×720","note":"BBC News on-screen ticker and interview footage seen in the player."},
    "uk-top-gear": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://amg00793-amg00793c5-vizio-us-2666.playouts.now.amagi.tv/playlist/amg00793-bbcstudios-bbctopgear8minother-vizious/playlist.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "uk-latest-tv-brighton": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://5a0e89631aa14.streamlock.net/live/LatestTelevision/playlist.m3u8","resolution":"640×360","note":"Latest TV Brighton watermark and moving programme video shown."},
    "uk-pop": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://amg01753-narrativeentert-popkids-lggb-xyy5k.amagi.tv/ts-eu-w1-n2/playlist/amg01753-narrativeentert-popkids-lggb/playlist.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "uk-midsomer-murders": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://all3media-midsomer-1-us.roku.wurl.tv/playlist.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "uk-brit-asia-tv": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://hls.autopo.st/hls/britasiatv/index.m3u8","resolution":"1920×1080","note":"Brit Asia branding and music programme seen."},
    "uk-horse-country-tv": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://hnc-free-viewlift.amagi.tv/HNC_AUSTRALIA.m3u8","resolution":"1920×1080","note":"Horse & Country watermark and equestrian programme seen."},
    "uk-the-graham-norton-show": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://amg00654-itv-amg00654c35-rakuten-gb-7598.playouts.now.amagi.tv/playlist.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "uk-bbc-series-spain-edition": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://amg00793-amg00793c40-rakuten-es-5444.playouts.now.amagi.tv/playlist.m3u8","resolution":"1920×1080","note":"BBC Series watermark and Pride and Prejudice scene shown. Audio language was not confirmed."},
    "us-nbc-lx-home": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://plex-xumoent-ch485-e7l5l.fast.nbcuni.com/live/master_5.m3u8","resolution":"1920×1080","note":"Open House lifestyle programme seen, not the NBC broadcast network."},
    "us-filmrise-anime": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://dvu7aia8rjlfm.cloudfront.net/master.m3u8","resolution":"1280×720","note":"Animated programme seen through normal Play."},
    "us-fox-weather": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://247wlive.foxweather.com/stream/index.m3u8","resolution":"1280×720","note":"FOX Weather-branded weather coverage seen."},
    "us-livenow-from-fox": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://amg00488-foxdigital-livenowbyfox-lgus-y0a81.amagi.tv/playlist/amg00488-foxdigital-livenowbyfox-lgus/playlist.m3u8","resolution":"1280×720","note":"LiveNOW from FOX-branded live news shown."},
    "us-cw-forever": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://d1sknsnbkyvie.cloudfront.net/playlist.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "us-cw-gold": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://d1d726ny1vain2.cloudfront.net/playlist.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "us-gravitas-movies": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://d6dg3ebeih71x.cloudfront.net/Gravitas_Movies.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "us-outersphere": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://d3o593mz1glx8d.cloudfront.net/OuterSphere_US.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "us-filmrise-western": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://dz05z8iljgvbe.cloudfront.net/master.m3u8","resolution":"576×432","note":"Classic Western programme seen through normal Play."},
    "us-bet-x-tyler-perry-drama": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://doumbtmvnsp0z.cloudfront.net/playlist.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "us-mhz-mysteries": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://mhz-samsung-linear-us.samsung.wurl.tv/playlist.m3u8","resolution":"1280×720","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "us-bloomberg-television-us": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://www.bloomberg.com/media-manifest/streams/us.m3u8","resolution":"1280×720","note":"Bloomberg Television business news programme shown."},
    "us-hallmark-movies-more": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://dbrb49pjoymg4.cloudfront.net/v1/master/3fec3e5cac39a52b2132f9c66c83dae043dc17d4/prod_default_xumo-ams-aws/master.m3u8?ads.xumo_channelId=99991709","resolution":"1280×720","note":"Film scene played in the app on the free Hallmark Movies & More feed."},
    "us-bet-x-tyler-perry-comedy": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://d3vmpkkd3o2grv.cloudfront.net/playlist.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "us-history-warfare-now": {"result":"picture-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://d1nzda2a2b3swt.cloudfront.net/History_Warfare_Now.m3u8","resolution":"1920×1080","note":"History and aviation documentary programme footage seen."},
    "uk-antiques-roadshow-uk": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://dbbg0ax8bgo7d.cloudfront.net/playlist.m3u8","resolution":"1280×720","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "us-dry-bar-comedy": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://drybar-drybarcomedy-1-us.samsung.wurl.tv/playlist.m3u8","resolution":"1280×720","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "us-mytime-movie-network": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://mytimeuk-rakuten-samsung.amagi.tv/playlist.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
    "us-the-jim-rome-show": {"result":"browser-video-confirmed","testedAt":"2026-12-08T19:09:46+00:00","sourceUrl":"https://d38ng35fgglvfs.cloudfront.net/The_Jim_Rome_Show.m3u8","resolution":"1920×1080","note":"Moving video decoded through the ordinary in-app Play button in Chromium. Programme identity not visually checked in this sample."},
  "la1": {
    "result": "picture-confirmed",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://rtvelivestream.rtve.es/rtvesec/la1/la1_main_dvr.m3u8",
    "resolution": "1280×720",
    "note": "La 1 programme picture seen on decoded video. Browser-accessible manifest and video segment checked."
  },
  "la2": {
    "result": "picture-confirmed",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://rtvelivestream.rtve.es/rtvesec/la2/la2_main.m3u8",
    "resolution": "1280×720",
    "note": "La 2 watermark and coastal documentary seen on decoded video. Browser-accessible manifest and video segment checked."
  },
  "rtve24": {
    "result": "picture-confirmed",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://rtvelivestream.rtve.es/rtvesec/24h/24h_main_dvr.m3u8",
    "resolution": "1280×720",
    "note": "24h watermark and Spanish news package seen on decoded video. Browser-accessible manifest and video segment checked."
  },
  "telemadrid": {
    "result": "picture-confirmed",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://live.telemadrid.cross-media.es/6389770581112/eu-central-1/6416060453001/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJob3N0IjoiajI5YjgyLmVncmVzcy5haGc3NmwiLCJhY2NvdW50X2lkIjoiNjQxNjA2MDQ1MzAwMSIsImVobiI6ImxpdmUudGVsZW1hZHJpZC5jcm9zcy1tZWRpYS5lcyIsImlzcyI6ImJsaXZlLXBsYXliYWNrLXNvdXJjZS1hcGkiLCJzdWIiOiJwYXRobWFwdG9rZW4iLCJhdWQiOlsiNjQxNjA2MDQ1MzAwMSJdLCJqdGkiOiI2Mzg5NzcwNTgxMTEyIn0.kqriAMUkHT6m0V6wkCHJum_EUyL4PAi1zJMKlfmYHEU/playlist-hls.m3u8",
    "resolution": "1280×720",
    "note": "Telemadrid watermark and Caras del Día seen on decoded video. Browser-accessible manifest and video segment checked."
  },
  "canalsur": {
    "result": "picture-confirmed",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://dfk2a268yviz9.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-ddiii1m6jt6of/CanalSurAndaluciaES.m3u8",
    "resolution": "1920×1080",
    "note": "Canal Sur watermark and regional feature seen on decoded video. Browser-accessible manifest and video segment checked."
  },
  "apunt": {
    "result": "picture-confirmed",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://fastly.live.brightcove.com/1846756479408303045/eu-central-1/6057955885001/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJob3N0IjoiZWFxNWh4LmVncmVzcy53YzQ3bTEiLCJhY2NvdW50X2lkIjoiNjA1Nzk1NTg4NTAwMSIsImVobiI6ImZhc3RseS5saXZlLmJyaWdodGNvdmUuY29tIiwiaXNzIjoiYmxpdmUtcGxheWJhY2stc291cmNlLWFwaSIsInN1YiI6InBhdGhtYXB0b2tlbiIsImF1ZCI6WyI2MDU3OTU1ODg1MDAxIl0sImp0aSI6IjE4NDY3NTY0Nzk0MDgzMDMwNDUifQ.o6wb_VA-TVxl3ERgr7FKLlaTjY7smErmsf73QAydySE/playlist-hls-dvr.m3u8",
    "resolution": "1920×1080",
    "note": "À Punt branded regional programme seen on decoded video. Browser-accessible manifest and video segment checked."
  },
  "tv3cat": {
    "result": "picture-confirmed",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://directes3-tv-es.3catdirectes.cat/live-content/tvc-hls/master.m3u8",
    "resolution": "1920×1080",
    "note": "3Cat mark and Barcelona football coverage seen on decoded video. Browser-accessible manifest and video segment checked."
  },
  "mytimees": {
    "result": "picture-confirmed",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://appletree-mytimespain-rakuten.amagi.tv/playlist.m3u8",
    "resolution": "1920×1080",
    "note": "MyTime watermark and film footage seen on decoded video. Browser-accessible manifest and video segment checked."
  },
  "tg4": {
    "result": "picture-confirmed",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://fastly.live.brightcove.com/6384196213112/eu-west-1/1555966122001/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJob3N0IjoieDl2YzlnLmVncmVzcy55ODN1ZWIiLCJhY2NvdW50X2lkIjoiMTU1NTk2NjEyMjAwMSIsImVobiI6ImZhc3RseS5saXZlLmJyaWdodGNvdmUuY29tIiwiaXNzIjoiYmxpdmUtcGxheWJhY2stc291cmNlLWFwaSIsInN1YiI6InBhdGhtYXB0b2tlbiIsImF1ZCI6WyIxNTU1OTY2MTIyMDAxIl0sImp0aSI6IjYzODQxOTYyMTMxMTIifQ.Co2xR3kmJBoxTaFTpwU0b37lJ05vNt-y32-SwfM26EA/chunklist.m3u8",
    "resolution": "1920×1080",
    "note": "TG4 watermark and Irish-language programme with English subtitles seen on decoded video. Browser-accessible manifest and video segment checked."
  },
  "f24en": {
    "result": "picture-confirmed",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://live.france24.com/hls/live/2037218/F24_EN_HI_HLS/master_5000.m3u8",
    "resolution": "1920×1080",
    "note": "France 24 watermark and The Debate seen on decoded video. Browser-accessible manifest and video segment checked."
  },
  "skynews": {
    "result": "picture-confirmed",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://dash4.antik.sk/live/test_skynews/playlist.m3u8",
    "resolution": "720×576",
    "note": "Sky News studio and live report seen on decoded video. Browser-accessible manifest and video segment checked."
  },
  "abcnews": {
    "result": "picture-confirmed",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://abcnews-livestreams.akamaized.net/out/v1/42a9b78d0a1f4b6599bbdfb1ae512bc4/abcn-live-01-cmaf-manifest/abcn-live-01-index.m3u8",
    "resolution": "1920×1080",
    "note": "ABC News Live watermark and event coverage seen on decoded video. Browser-accessible manifest and video segment checked."
  },
  "nbcnews": {
    "result": "picture-confirmed",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://d1si3n1st4nkgb.cloudfront.net/10502/88896001/hls/master.m3u8?ads.xumo_channelId=88896001",
    "resolution": "1920×1080",
    "note": "NBC News NOW mark and feature report seen on decoded video. Browser-accessible manifest and video segment checked."
  },
  "moviesphere": {
    "result": "picture-confirmed",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://amg00353-lionsgatestudio-moviesphere-xumo-zh5u0.amagi.tv/playlist.m3u8",
    "resolution": "1920×1080",
    "note": "MovieSphere mark and movie footage seen on decoded video. Browser-accessible manifest and video segment checked."
  },
  "rtlup": {
    "result": "picture-confirmed",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://wer.hopslan.com/RTLup0/rewind-600.m3u8",
    "resolution": "960×576",
    "note": "RTLup watermark and courtroom programming seen on decoded video. Browser-accessible manifest and video segment checked."
  },
  "kabeleinsdoku": {
    "result": "picture-confirmed",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://wer.hopslan.com/dokuX/rewind-600.m3u8",
    "resolution": "720×576",
    "note": "K1 DOKU watermark and car documentary seen on decoded video. Browser-accessible manifest and video segment checked."
  },
  "midnightpulp": {
    "result": "picture-confirmed",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://linear-897.frequency.stream/dist/cineverse/897/hls/master/playlist.m3u8",
    "resolution": "1920×1080",
    "note": "Midnight Pulp watermark and classic film seen on decoded video. Browser-accessible manifest and video segment checked."
  },
  "amcthrillers": {
    "result": "picture-confirmed",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://amc-rushbyamc-1-us.vizio.wurl.tv/playlist.m3u8",
    "resolution": "1920×1080",
    "note": "Thriller film footage on the AMC Thrillers channel feed seen on decoded video. Browser-accessible manifest and video segment checked."
  },
  "ard": {
    "result": "playback-screened",
    "testedAt": "2026-12-08T18:41:57Z",
    "sourceUrl": "https://wer.hopslan.com/ardz/rewind-600.m3u8",
    "resolution": "1024×576",
    "note": "Das Erste watermark and live Sportschau handball coverage with AAC audio; the official international feed showed a broadcaster rights slate in the same slot. Third-party feed; availability may vary."
  },
  "alexberlin": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:40:06.783Z",
    "sourceUrl": "https://alex-stream.rosebud-media.de/bounce/alexlivetv50.smil/index.m3u8",
    "resolution": "1920×1080",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:33:42.221Z",
      "sourceUrl": "https://alex-stream.rosebud-media.de/bounce/alexlivetv50.smil/index.m3u8",
      "resolution": "1920×1080"
    }
  },
  "dokusat": {
    "result": "ads-only",
    "testedAt": "2026-12-06T22:40:06.766Z",
    "sourceUrl": "https://muc3.iptv-playoutcenter.de/dokusat/dokusat1/playlist.m3u8",
    "resolution": "1920×1080",
    "note": "Current check caught only the shopping ad block. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-04T22:44:02Z",
      "sourceUrl": "https://muc3.iptv-playoutcenter.de/dokusat/dokusat1/playlist.m3u8",
      "resolution": "1920×1080"
    }
  },
  "hr": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:40:06.646Z",
    "sourceUrl": "https://dash4.antik.sk/live/test_hr_tizen/playlist.m3u8",
    "resolution": "1280×720",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.1 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:33:42.114Z",
      "sourceUrl": "https://dash4.antik.sk/live/test_hr_tizen/playlist.m3u8",
      "resolution": "1280×720"
    }
  },
  "brnorth": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:40:06.430Z",
    "sourceUrl": "https://mcdn.br.de/br/fs/bfs_nord/hls/de/master.m3u8",
    "resolution": "1920×1080",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:31:31.864Z",
      "sourceUrl": "https://mcdn.br.de/br/fs/bfs_nord/hls/de/master.m3u8",
      "resolution": "1920×1080"
    }
  },
  "terramater": {
    "result": "ads-only",
    "testedAt": "2026-12-06T22:40:06.272Z",
    "sourceUrl": "https://53ff3982.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmxheHhUVi1ldV9UZXJyYU1hdGVyV2lsZF9ITFM/playlist.m3u8",
    "resolution": "1920×1080",
    "note": "Branded wildlife-channel break countdown. 7.3 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-05",
      "sourceUrl": "https://53ff3982.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmxheHhUVi1ldV9UZXJyYU1hdGVyV2lsZF9ITFM/playlist.m3u8",
      "resolution": "1920×1080"
    }
  },
  "redbulltv": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:40:06.326Z",
    "sourceUrl": "https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8",
    "resolution": "1920×1080",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.3 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:33:42.032Z",
      "sourceUrl": "https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8",
      "resolution": "1920×1080"
    }
  },
  "morethansports": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:40:37.346Z",
    "sourceUrl": "https://mts1.iptv-playoutcenter.de/mts/mts-web/playlist.m3u8",
    "resolution": "1920×1080",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:32:01.926Z",
      "sourceUrl": "https://mts1.iptv-playoutcenter.de/mts/mts-web/playlist.m3u8",
      "resolution": "1920×1080"
    }
  },
  "teledeporte": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:40:36.886Z",
    "sourceUrl": "https://rtvelivestream.rtve.es/rtvesec/tdp/tdp_main.m3u8",
    "resolution": "1280×720",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:37:43.597Z",
      "sourceUrl": "https://rtvelivestream.rtve.es/rtvesec/tdp/tdp_main.m3u8",
      "resolution": "1280×720"
    }
  },
  "df1": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:40:37.339Z",
    "sourceUrl": "https://d1snch6okm0se7.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-ipbqrot6z185d/playlist.m3u8",
    "resolution": "1920×1080",
    "note": "DF1 HD watermark and actual outdoor feature. 7.2 seconds of advancing video and increasing decoded audio."
  },
  "motorvision": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:42:51.214Z",
    "sourceUrl": "https://mvg-mv.otteravision.com/mvg/mv/mv_1080p.m3u8",
    "resolution": "1920×1080",
    "note": "Motoring footage on the Motorvision FAST distribution 7.2 seconds of advancing video and increasing decoded audio."
  },
  "worldfreesports": {
    "result": "ads-only",
    "testedAt": "2026-12-06T22:40:37.386Z",
    "sourceUrl": "https://mainstreammedia-worldoffreesportsintl-rakuten.amagi.tv/hls/amagi_hls_data_rakutenAA-mainstreammediafreesportsintl-rakuten/CDN/master.m3u8",
    "resolution": "1920×1080",
    "note": "Branded sports footage with an intermission countdown. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-05",
      "sourceUrl": "https://mainstreammedia-worldoffreesportsintl-rakuten.amagi.tv/hls/amagi_hls_data_rakutenAA-mainstreammediafreesportsintl-rakuten/CDN/master.m3u8",
      "resolution": "1920×1080"
    }
  },
  "fifaplusfast": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:40:37.056Z",
    "sourceUrl": "https://4397879b.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWRlX0ZJRkFQbHVzR2VybWFuX0hMUw/playlist.m3u8",
    "resolution": "1280×720",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:34:42.043Z",
      "sourceUrl": "https://4397879b.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWRlX0ZJRkFQbHVzR2VybWFuX0hMUw/playlist.m3u8",
      "resolution": "1280×720"
    }
  },
  "tennischannel": {
    "result": "ads-only",
    "testedAt": "2026-12-06T22:41:05.175Z",
    "sourceUrl": "https://cdn-uw2-prod.tsv2.amagi.tv/linear/amg01444-tennischannelth-tennischnlintl-lggb/playlist.m3u8",
    "resolution": "1920×1080",
    "note": "Branded Tennis Channel break screen. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-05",
      "sourceUrl": "https://cdn-uw2-prod.tsv2.amagi.tv/linear/amg01444-tennischannelth-tennischnlintl-lggb/playlist.m3u8",
      "resolution": "1920×1080"
    }
  },
  "billiardtv": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:41:04.781Z",
    "sourceUrl": "https://bbb-billi-streamstak.otteravision.com/bbb/billi/billi.m3u8",
    "resolution": "1920×1080",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:36:42.720Z",
      "sourceUrl": "https://bbb-billi-streamstak.otteravision.com/bbb/billi/billi.m3u8",
      "resolution": "1920×1080"
    }
  },
  "flohockey": {
    "result": "ads-only",
    "testedAt": "2026-12-06T22:41:04.734Z",
    "sourceUrl": "https://amg02278-amg02278c2-flosports-worldwide-9916.playouts.now.amagi.tv/playlist.m3u8",
    "resolution": "1920×1080",
    "note": "Branded FloHockey intermission; the earlier same-feed ECHL game check is retained. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:36:42.676Z",
      "sourceUrl": "https://amg02278-amg02278c2-flosports-worldwide-9916.playouts.now.amagi.tv/playlist.m3u8",
      "resolution": "1920×1080"
    }
  },
  "zdf": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:42:51.274Z",
    "sourceUrl": "https://dash4.antik.sk/live/test_zdf_avc_25p/playlist.m3u8",
    "resolution": "1280×720",
    "note": "ZDF watermark and drama programming 7.2 seconds of advancing video and increasing decoded audio."
  },
  "rtl": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:45:56.590Z",
    "sourceUrl": "https://dash4.antik.sk/live/test_rtl_ger_tizen/playlist.m3u8",
    "resolution": "1047×576",
    "note": "RTL watermark and identifiable German programme 7.1 seconds of advancing video and increasing decoded audio."
  },
  "prosieben": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:41:43.746Z",
    "sourceUrl": "https://dash4.antik.sk/live/test_pro_sieben_tizen/playlist.m3u8",
    "resolution": "1920×1080",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:36:24.478Z",
      "sourceUrl": "https://dash4.antik.sk/live/test_pro_sieben_tizen/playlist.m3u8",
      "resolution": "1920×1080"
    }
  },
  "sat1": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:43:05.278Z",
    "sourceUrl": "https://dash4.antik.sk/live/test_sat_eins_tizen/playlist.m3u8",
    "resolution": "1920×1080",
    "note": "SAT.1 HD watermark and Office Christmas Party 7.2 seconds of advancing video and increasing decoded audio."
  },
  "kabeleins": {
    "result": "ads-only",
    "testedAt": "2026-12-06T22:45:24.641Z",
    "sourceUrl": "https://dash4.antik.sk/live/test_kabel_eins_tizen/playlist.m3u8",
    "resolution": "1920×1080",
    "note": "Only advertising in the test window; the exact public Kabel Eins HD feed carried advancing audio and video 7.2 seconds of advancing video and increasing decoded audio."
  },
  "arte": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:41:44.165Z",
    "sourceUrl": "https://dash4.antik.sk/live/test_arte_avc_25p/playlist.m3u8",
    "resolution": "1280×720",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.1 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:36:24.292Z",
      "sourceUrl": "https://dash4.antik.sk/live/test_arte_avc_25p/playlist.m3u8",
      "resolution": "1280×720"
    }
  },
  "3sat": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:41:44.190Z",
    "sourceUrl": "https://dash4.antik.sk/live/test_drei_sat_tizen/playlist.m3u8",
    "resolution": "1280×720",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.1 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:36:24.538Z",
      "sourceUrl": "https://dash4.antik.sk/live/test_drei_sat_tizen/playlist.m3u8",
      "resolution": "1280×720"
    }
  },
  "zdfinfo": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:42:13.925Z",
    "sourceUrl": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/zdfinfo/live.livx/playlist.m3u8",
    "resolution": "1280×720",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:36:24.849Z",
      "sourceUrl": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/zdfinfo/live.livx/playlist.m3u8",
      "resolution": "1280×720"
    }
  },
  "zdfneo": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:42:43.138Z",
    "sourceUrl": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/zdfneo/live.livx/playlist.m3u8",
    "resolution": "1280×720",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-05",
      "sourceUrl": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/zdfneo/live.livx/playlist.m3u8",
      "resolution": "1280×720"
    }
  },
  "tagesschau24": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:42:14.415Z",
    "sourceUrl": "https://tagesschau.akamaized.net/hls/live/2020115/tagesschau/tagesschau_1/master.m3u8",
    "resolution": "1280×720",
    "note": "Actual documentary and news ticker, not a rights slate. 7.2 seconds of advancing video and increasing decoded audio."
  },
  "kika": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:42:14.325Z",
    "sourceUrl": "https://dash4.antik.sk/live/test_kika_tizen/playlist.m3u8",
    "resolution": "1280×720",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.1 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:37:18.313Z",
      "sourceUrl": "https://dash4.antik.sk/live/test_kika_tizen/playlist.m3u8",
      "resolution": "1280×720"
    }
  },
  "ndrworld": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:42:14.459Z",
    "sourceUrl": "https://ndrint.akamaized.net/hls/live/2020766/ndr_int/index.m3u8",
    "resolution": "1920×1080",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:37:18.364Z",
      "sourceUrl": "https://ndrint.akamaized.net/hls/live/2020766/ndr_int/index.m3u8",
      "resolution": "1280×720"
    }
  },
  "wdr": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:42:14.389Z",
    "sourceUrl": "https://wdr-live.ard-mcdn.de/wdr/live/hls/de/master.m3u8",
    "resolution": "1920×1080",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.1 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:37:18.222Z",
      "sourceUrl": "https://wdr-live.ard-mcdn.de/wdr/live/hls/de/master.m3u8",
      "resolution": "1920×1080"
    }
  },
  "nrwision": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:42:56.767Z",
    "sourceUrl": "https://fms.nrwision.de/live/livestreamHD.stream_1080p/playlist.m3u8",
    "resolution": "1280×720",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:37:37.278Z",
      "sourceUrl": "https://fms.nrwision.de/live/livestreamHD.stream_1080p/playlist.m3u8",
      "resolution": "1280×720"
    }
  },
  "qvc": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:42:56.817Z",
    "sourceUrl": "https://qvcde-live.akamaized.net/hls/live/2097104/qvc/master.m3u8",
    "resolution": "960×540",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:37:45.607Z",
      "sourceUrl": "https://qvcde-live.akamaized.net/hls/live/2097104/qvc/master.m3u8",
      "resolution": "960×540"
    }
  },
  "dw": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:42:43.700Z",
    "sourceUrl": "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/master.m3u8",
    "resolution": "1920×1080",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:37:43.798Z",
      "sourceUrl": "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/master.m3u8",
      "resolution": "960×540"
    }
  },
  "dwes": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:42:56.813Z",
    "sourceUrl": "https://dwamdstream104.akamaized.net/hls/live/2015530/dwstream104/master.m3u8",
    "resolution": "1920×1080",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:37:45.311Z",
      "sourceUrl": "https://dwamdstream104.akamaized.net/hls/live/2015530/dwstream104/master.m3u8",
      "resolution": "1920×1080"
    }
  },
  "ardalpha": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:42:50.754Z",
    "sourceUrl": "https://mcdn.br.de/br/fs/ard_alpha/hls/int/master.m3u8",
    "resolution": "1920×1080",
    "note": "ARD-alpha archival documentary on the official international feed; individual programmes may be restricted 7.1 seconds of advancing video and increasing decoded audio."
  },
  "brsouth": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:42:57.240Z",
    "sourceUrl": "https://mcdn.br.de/br/fs/bfs_sued/hls/de/master.m3u8",
    "resolution": "1920×1080",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:37:45.431Z",
      "sourceUrl": "https://mcdn.br.de/br/fs/bfs_sued/hls/de/master.m3u8",
      "resolution": "1920×1080"
    }
  },
  "rtlzwei": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:43:47.747Z",
    "sourceUrl": "https://dash4.antik.sk/live/test_rtl_zwei_tizen/playlist.m3u8",
    "resolution": "1047×576",
    "note": "RTLZWEI logo and programme 7.3 seconds of advancing video and increasing decoded audio."
  },
  "ntv": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:43:47.280Z",
    "sourceUrl": "https://dash4.antik.sk/live/test_ntv_tizen/playlist.m3u8",
    "resolution": "1024×576",
    "note": "ntv logo and news programming 7.3 seconds of advancing video and increasing decoded audio."
  },
  "vox": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:43:47.749Z",
    "sourceUrl": "https://dash4.antik.sk/live/test_vox_tizen/playlist.m3u8",
    "resolution": "1024×576",
    "note": "VOX logo and programme 7.3 seconds of advancing video and increasing decoded audio."
  },
  "superrtl": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:43:05.277Z",
    "sourceUrl": "https://dash4.antik.sk/live/test_super_rtl_tizen/playlist.m3u8",
    "resolution": "1047×576",
    "note": "RTL SUPER watermark and Christmas film 7.2 seconds of advancing video and increasing decoded audio."
  },
  "nitro": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:43:31.953Z",
    "sourceUrl": "https://dash4.antik.sk/live/test_rtl_nitro_tizen/playlist.m3u8",
    "resolution": "1047×576",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:37:57.519Z",
      "sourceUrl": "https://dash4.antik.sk/live/test_rtl_nitro_tizen/playlist.m3u8",
      "resolution": "785×576"
    }
  },
  "swrbw": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:44:25.711Z",
    "sourceUrl": "https://dash4.antik.sk/live/test_swr_tizen/playlist.m3u8",
    "resolution": "1280×720",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:38:18.619Z",
      "sourceUrl": "https://dash4.antik.sk/live/test_swr_tizen/playlist.m3u8",
      "resolution": "1280×720"
    }
  },
  "welt": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:44:25.674Z",
    "sourceUrl": "https://dash4.antik.sk/live/test_welt_tizen/playlist.m3u8",
    "resolution": "1024×576",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:38:18.638Z",
      "sourceUrl": "https://dash4.antik.sk/live/test_welt_tizen/playlist.m3u8",
      "resolution": "1024×576"
    }
  },
  "nickde": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:45:37.426Z",
    "sourceUrl": "https://ma.anixa.tv/clips/stream/nickelodeon/playlist.php",
    "resolution": "640×360",
    "note": "Comedy Central +1 night block, with South Park. 7.1 seconds of advancing video and increasing decoded audio."
  },
  "beinxtraes": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:45:37.248Z",
    "sourceUrl": "https://dc1644a9jazgj.cloudfront.net/beIN_Sports_Xtra_Espanol.m3u8",
    "resolution": "1920×1080",
    "note": "beIN match coverage and recognisable scoreboard. 7.2 seconds of advancing video and increasing decoded audio."
  },
  "pgatourfast": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:45:37.359Z",
    "sourceUrl": "https://d11k1mnrgfposz.cloudfront.net/playlist.m3u8",
    "resolution": "1920×1080",
    "note": "Hero World Challenge golf footage and scoreboard. 7.2 seconds of advancing video and increasing decoded audio."
  },
  "rallyfast": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:45:37.327Z",
    "sourceUrl": "https://di4fb7mbsq3nf.cloudfront.net/playlist.m3u8",
    "resolution": "1920×1080",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:38:44.134Z",
      "sourceUrl": "https://di4fb7mbsq3nf.cloudfront.net/playlist.m3u8",
      "resolution": "1920×1080"
    }
  },
  "fifapluses": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:44:47.941Z",
    "sourceUrl": "https://d63fabad.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWVzX0ZJRkFQbHVzU3BhbmlzaF9ITFM/playlist.m3u8",
    "resolution": "1280×720",
    "note": "The current browser sample confirmed advancing video and decoded audio. 7.1 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:38:44.442Z",
      "sourceUrl": "https://d63fabad.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWVzX0ZJRkFQbHVzU3BhbmlzaF9ITFM/playlist.m3u8",
      "resolution": "1280×720"
    }
  },
  "sport1": {
    "result": "transport-confirmed",
    "testedAt": "2026-12-06T22:46:13.144Z",
    "sourceUrl": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/sport1/live.livx/playlist.m3u8",
    "resolution": "960×540",
    "note": "The current browser sample confirmed advancing video and decoded audio. 12.2 seconds of advancing video and increasing decoded audio.",
    "lastVerified": {
      "testedAt": "2026-12-06T09:38:51.234Z",
      "sourceUrl": "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/sport1/live.livx/playlist.m3u8",
      "resolution": "960×540"
    }
  },
  "cricketgold": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:41:06.430Z",
    "sourceUrl": "https://d382r3rgbxdixq.cloudfront.net/scheduler/scheduleMaster/418.m3u8",
    "resolution": "1920×1080",
    "note": "Archive cricket bowling and match footage. 7.2 seconds of advancing video and increasing decoded audio."
  },
  "rugbyfast": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:41:07.536Z",
    "sourceUrl": "https://97bf7b92.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/U2Ftc3VuZy1nYl9SdWdieVBhc3NUVl9ITFM/playlist.m3u8",
    "resolution": "1280×720",
    "note": "RugbyPass-branded match with live-action players and scoreboard. 7.2 seconds of advancing video and increasing decoded audio."
  },
  "afterfoot": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:41:07.858Z",
    "sourceUrl": "https://d278gam2ft6q08.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-0ic4hqa502el6/AfterfootTV_FR.m3u8",
    "resolution": "1920×1080",
    "note": "RMC After Foot-branded studio analysis. 7.0 seconds of advancing video and increasing decoded audio."
  },
  "sportitalia": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:41:15.985Z",
    "sourceUrl": "https://distribution.sportitalialive.it/sportitalia/sihd_abr2/playlist.m3u8",
    "resolution": "1920×1080",
    "note": "Italian football match, with Sportitalia branding and match graphics. 7.2 seconds of advancing video and increasing decoded audio."
  },
  "solocalcio": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:41:29.063Z",
    "sourceUrl": "https://distribution.sportitalialive.it/sportitalia/sisolocalcio_abr/playlist.m3u8",
    "resolution": "1920×1080",
    "note": "Football match and scoreboard on the official SoloCalcio distribution. 7.1 seconds of advancing video and increasing decoded audio."
  },
  "nhlfast": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:41:23.174Z",
    "sourceUrl": "https://nhl-firetv.amagi.tv/playlist1080p.m3u8",
    "resolution": "1920×1080",
    "note": "NHL Rangers–Flyers game footage; archive channel, not a promise of live NHL. 7.0 seconds of advancing video and increasing decoded audio."
  },
  "golfkingdom": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:43:35.886Z",
    "sourceUrl": "https://30a-tv.com/feeds/vidaa/golf.m3u8",
    "resolution": "1280×720",
    "note": "Golf Kingdom logo and golf instruction in a labelled studio. 7.0 seconds of advancing video and increasing decoded audio."
  },
  "gloryfast": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:41:52.116Z",
    "sourceUrl": "https://6f972d29.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWV1X0dsb3J5S2lja2JveGluZ19ITFM/playlist.m3u8",
    "resolution": "1280×720",
    "note": "GLORY fight programming, not a blank frame. 7.1 seconds of advancing video and increasing decoded audio."
  },
  "pflfast": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:41:53.732Z",
    "sourceUrl": "https://a883593c.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWV1X1BGTE1NQV9ITFM/playlist.m3u8",
    "resolution": "1280×720",
    "note": "PFL-branded MMA bout with scoreboard. 7.1 seconds of advancing video and increasing decoded audio."
  },
  "fitefast": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:42:06.689Z",
    "sourceUrl": "https://d3d85c7qkywguj.cloudfront.net/scheduler/scheduleMaster/263.m3u8",
    "resolution": "1920×1080",
    "note": "SENSHI kickboxing bout on the TrillerTV 24/7 feed. 7.1 seconds of advancing video and increasing decoded audio."
  },
  "fifawomen": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:42:06.979Z",
    "sourceUrl": "https://cffda8ff.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/U2Ftc3VuZy1nYl9GSUZBUGx1c3dvbWVuX0hMUw/playlist.m3u8",
    "resolution": "1280×720",
    "note": "FIFA+ Women watermark and Germany–Argentina match footage. 7.4 seconds of advancing video and increasing decoded audio."
  },
  "tennisplus2": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:42:17.147Z",
    "sourceUrl": "https://mumbai-edge.smartplaytv.in/Tennis2/index.m3u8",
    "resolution": "1920×1080",
    "note": "T2 Tennis Channel watermark and Shelton–Alcaraz match footage. 7.0 seconds of advancing video and increasing decoded audio."
  },
  "accdn": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:43:30.161Z",
    "sourceUrl": "https://raycom-accdn-firetv.amagi.tv/playlist.m3u8",
    "resolution": "1920×1080",
    "note": "ACCDN-branded college sports broadcast with running scores. 7.2 seconds of advancing video and increasing decoded audio."
  },
  "golfcz": {
    "result": "playback-screened",
    "testedAt": "2026-12-06T22:43:30.050Z",
    "sourceUrl": "https://dash4.antik.sk/live/test_golf_channel/playlist.m3u8",
    "resolution": "1280×720",
    "note": "Golf Channel Czechia watermark and feature programming. 7.2 seconds of advancing video and increasing decoded audio."
  }
},
  logoSourceMeta:{
  "reviewedAt": "2026-12-05",
  "note": "Locally stored broadcaster marks matched through broadcaster media pages, Wikimedia Commons and the IPTV-org logo index. New Billiard TV and FloHockey logos come from owner-published assets. Marks belong to their respective owners."
},
  researchDate:"2026-12-08"
};
