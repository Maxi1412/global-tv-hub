# Programme guide audit · Global TV Hub v0.17.16

Snapshot generated 2026-12-05T20:36:56.409Z. All **75 channel mappings** were checked for identity, valid chronological timestamps, duplicate records, and coverage. **71 channels have 8,814 published programme listings** in this snapshot. This is a mapping and data audit, not a claim that every programme on every broadcaster was watched. Provider schedules may change, and listing a programme does not make a blocked feed playable.

- **Nickelodeon Germany:** At 21:26 mainland Spain time on December 5, the old Nickelodeon-only guide incorrectly listed a SpongeBob block through 01:00. The [combined Nick / Comedy Central +1 schedule](https://www.tv-programmheute.de/sender/nickcomedy-central1/2026-12-05) lists American Dad! at 21:03–21:30, consistent with the screenshot. The app now uses the combined guide for the existing feed. Today's “Up next” includes the next scheduled programme after midnight, with its date.
- **FIFA+ German and Spain:** Matched the exact separate Wurl/Rakuten linear schedules, not a list of individual FIFA fixtures. [FIFA’s broadcaster announcement](https://www.fifa.com/en/tournaments/mens/worldcup/articles/stream-best-world-cup-marathon-free-matches) confirms the DE and ES Rakuten versions. The German screenshot matches the 20:22–22:21 mainland Spain time Brazil–Korea Republic World Cup replay. The Spanish feed has its own schedule.
- **PGA TOUR and Rally.TV FAST+:** Matched their [Pluto TV programme schedules](https://pluto.tv/) against current picture samples. The PGA TOUR picture and captions matched the 2014 Hero World Challenge. The Rally.TV FAST+ interview matched the M-Sport episode of WRC: More Than Machine. Generic channel-only placeholders are not shown as named programmes.
- **beIN SPORTS XTRA en Español:** The exact [Plex partner listing](https://watch.plex.tv/live-tv/channel/bein-sports-xtra-en-espanol) matched the app’s on-screen Lens–Le Havre score graphic within the published slot. The build downloads the matching XMLTV listing, not another beIN channel’s schedule.
- **No confirmed schedule:** Terra Mater WILD, Tennis Channel International, Billiard TV and FloHockey 24/7 have no verified exact guide attached. Some supplemental guides only supply a short window; entries outside it are not guessed.
- **Freshness:** Online, the app requests the latest public snapshot from the same repository while retaining its bundled guide as the offline fallback. This avoids [GitHub Pages’ branch deployment limitation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
- **QA:** Verified the date-tab and overnight transition logic, tested live Now and Up next rendering in the mobile browser set to Europe/Madrid, confirmed all 75 rows, and checked that the Home sports cards display distinct art in the same grid.

| Channel | Exact guide identity | Programmes | Last listed end (UTC) |
| --- | --- | ---: | --- |
| ALEX Berlin | IPTV-EPG.org · ALEXBerlin.de | 95 | 2026-12-09T05:00:00.000Z |
| Dokusat | IPTV-EPG.org · dokusat.de | 83 | 2026-12-09T02:40:00.000Z |
| hr-fernsehen | IPTV-EPG.org · hr.de | 159 | 2026-12-09T03:15:00.000Z |
| BR Fernsehen Nord | IPTV-EPG.org · BRFernsehenNord.de | 174 | 2026-12-09T03:05:00.000Z |
| Terra Mater WILD (DE) | Not verified | 0 | — |
| Red Bull TV — Sports | IPTV-EPG.org · RedBullTV.de | 159 | 2026-12-09T03:18:00.000Z |
| More Than Sports TV | IPTV-EPG.org · MoreThanSportsTV.de | 69 | 2026-12-09T05:00:00.000Z |
| Teledeporte (RTVE) | IPTV-EPG.org · Teledeporte.es | 33 | 2026-12-09T05:00:00.000Z |
| DF1 Sport Deutschland | IPTV-EPG.org · DF1.de | 121 | 2026-12-09T03:15:00.000Z |
| Motorvision Free TV | IPTV-EPG.org · MOTORVISIONTV.de | 165 | 2026-12-09T02:40:00.000Z |
| World of Freesports | IPTV-EPG.org · WorldofFreesports.de | 72 | 2026-12-08T15:00:00.000Z |
| FIFA+ German FAST | Rakuten TV · fifa-plus-de-new | 54 | 2026-12-08T15:04:16.000Z |
| Tennis Channel International | Not verified | 0 | — |
| Billiard TV | Not verified | 0 | — |
| FloHockey 24/7 | Not verified | 0 | — |
| Das Erste | IPTV-EPG.org · DasErste.de | 157 | 2026-12-09T02:55:00.000Z |
| ZDF | IPTV-EPG.org · ZDF.de | 140 | 2026-12-09T02:45:00.000Z |
| RTL | IPTV-EPG.org · RTL.de | 91 | 2026-12-09T02:55:00.000Z |
| ProSieben | IPTV-EPG.org · ProSieben.de | 129 | 2026-12-09T02:43:00.000Z |
| SAT.1 | IPTV-EPG.org · SAT1.de | 90 | 2026-12-09T02:46:00.000Z |
| Kabel Eins | IPTV-EPG.org · KabelEins.de | 108 | 2026-12-09T03:49:00.000Z |
| ARTE | IPTV-EPG.org · ARTE.de | 116 | 2026-12-09T02:40:00.000Z |
| 3sat | IPTV-EPG.org · 3sat.de | 152 | 2026-12-09T03:45:00.000Z |
| ZDFinfo | IPTV-EPG.org · ZDFinfo.de | 147 | 2026-12-09T03:15:00.000Z |
| ZDFneo | IPTV-EPG.org · zdf_neo.de | 118 | 2026-12-09T03:15:00.000Z |
| tagesschau24 | IPTV-EPG.org · tagesschau24.de | 166 | 2026-12-09T02:48:00.000Z |
| phoenix | IPTV-EPG.org · phoenix.de | 120 | 2026-12-09T03:00:00.000Z |
| ONE | IPTV-EPG.org · ONE.de | 111 | 2026-12-09T02:40:00.000Z |
| KiKA | IPTV-EPG.org · KiKA.de | 253 | 2026-12-09T05:00:00.000Z |
| NDR International | IPTV-EPG.org · NDR.de | 169 | 2026-12-09T02:45:00.000Z |
| WDR Fernsehen | IPTV-EPG.org · WDR.de | 161 | 2026-12-09T02:55:00.000Z |
| Hamburg 1 | IPTV-EPG.org · Hamburg1.de | 207 | 2026-12-09T02:45:00.000Z |
| NRWision | IPTV-EPG.org · nrwision.de | 208 | 2026-12-08T00:05:00.000Z |
| QVC Deutschland | IPTV-EPG.org · QVC.de | 105 | 2026-12-09T03:00:00.000Z |
| Deutsche Welle | IPTV-EPG.org · DW.de | 330 | 2026-12-09T03:00:00.000Z |
| DW Español | IPTV-EPG.org · DeutscheWelle.es | 72 | 2026-12-08T15:00:00.000Z |
| ARD-alpha | IPTV-EPG.org · ARD-alpha.de | 198 | 2026-12-09T03:25:00.000Z |
| BR Fernsehen Süd | IPTV-EPG.org · BRFernsehenSud.de | 174 | 2026-12-09T03:05:00.000Z |
| RTLZWEI | IPTV-EPG.org · RTLZWEI.de | 82 | 2026-12-09T02:40:00.000Z |
| ntv | IPTV-EPG.org · n-tv.de | 175 | 2026-12-09T03:15:00.000Z |
| VOX | IPTV-EPG.org · VOX.de | 105 | 2026-12-09T03:05:00.000Z |
| SUPER RTL | IPTV-EPG.org · SuperRTL.de | 229 | 2026-12-09T04:30:00.000Z |
| NITRO | IPTV-EPG.org · NITRO.de | 118 | 2026-12-09T03:25:00.000Z |
| RTLup | IPTV-EPG.org · RTLup.de | 130 | 2026-12-09T02:40:00.000Z |
| VOXup | IPTV-EPG.org · VOXup.de | 122 | 2026-12-09T03:00:00.000Z |
| DMAX | IPTV-EPG.org · DMAX.de | 113 | 2026-12-09T02:51:00.000Z |
| TLC | IPTV-EPG.org · TLC.de | 136 | 2026-12-09T03:04:00.000Z |
| kabel eins Doku | IPTV-EPG.org · KabelEinsDoku.de | 133 | 2026-12-09T03:14:00.000Z |
| ProSieben MAXX | IPTV-EPG.org · ProSiebenMAXX.de | 187 | 2026-12-09T03:21:00.000Z |
| SWR Fernsehen BW | IPTV-EPG.org · SWRBW.de | 138 | 2026-12-09T03:25:00.000Z |
| WELT | IPTV-EPG.org · WELT.de | 260 | 2026-12-09T02:45:00.000Z |
| Disney Channel Deutschland | IPTV-EPG.org · DisneyChannel.de | 182 | 2026-12-09T04:30:00.000Z |
| Nickelodeon Deutschland | IPTV-EPG.org · NickComedyCentral+1.de | 273 | 2026-12-09T02:50:00.000Z |
| beIN SPORTS XTRA en Español | Plex · 6a1610bebdf296985fd95603-64a8903d273b89c4e7396553 | 24 | 2026-12-06T01:00:00.000Z |
| PGA TOUR | Pluto TV · 5de94dacb394a300099fa22a | 13 | 2026-12-06T22:45:00.000Z |
| Rally.TV FAST+ | Pluto TV · 696e02423b9ce349c90edef9 | 15 | 2026-12-06T07:18:00.000Z |
| FIFA+ (Spain) | Rakuten TV · fifa-plus-es-new | 44 | 2026-12-08T15:27:46.000Z |
| Sky Sport 1 HD (DE) | IPTV-EPG.org · SkySport1.de | 9 | 2026-12-09T05:00:00.000Z |
| Sky Sport 2 HD (DE) | IPTV-EPG.org · SkySport2.de | 4 | 2026-12-09T05:00:00.000Z |
| Sky Sport F1 HD (DE) | IPTV-EPG.org · SkySportF1.de | 94 | 2026-12-09T03:00:00.000Z |
| Sky Sport Premier League (DE) | IPTV-EPG.org · SkySportPremierLeague.de | 146 | 2026-12-09T04:30:00.000Z |
| Sky Sports Main Event (UK) | IPTV-EPG.org · SkySportsMainEvent.uk | 60 | 2026-12-09T03:00:00.000Z |
| Sky Sports F1 (UK) | IPTV-EPG.org · SkySportsF1.uk | 129 | 2026-12-09T03:00:00.000Z |
| Sky Sports Premier League (UK) | IPTV-EPG.org · SkySportsPremierLeague.uk | 138 | 2026-12-09T03:00:00.000Z |
| Eurosport (DE) | IPTV-EPG.org · Eurosport1.de | 73 | 2026-12-09T07:30:00.000Z |
| Eurosport (ES) | IPTV-EPG.org · Eurosport1.es | 82 | 2026-12-09T04:00:00.000Z |
| Sky Sport Bundesliga HD (DE) | IPTV-EPG.org · SkySportBundesliga.de | 102 | 2026-12-09T03:00:00.000Z |
| Sky Sport Top Event HD (DE) | IPTV-EPG.org · SkySportTopEvent.de | 82 | 2026-12-09T04:00:00.000Z |
| Sky Sport Mix HD (DE) | IPTV-EPG.org · SkySportMix.de | 92 | 2026-12-09T04:00:00.000Z |
| Sky Sports Football (UK) | IPTV-EPG.org · SkySportsFootball.uk | 189 | 2026-12-09T03:00:00.000Z |
| Sky Sports Cricket (UK) | IPTV-EPG.org · SkySportsCricket.uk | 102 | 2026-12-09T03:00:00.000Z |
| Sky Sports Tennis (UK) | IPTV-EPG.org · SkySportsTennis.uk | 92 | 2026-12-09T03:00:00.000Z |
| DAZN F1 (Spain) | IPTV-EPG.org · DAZNF1.es | 77 | 2026-12-09T03:45:00.000Z |
| SPORT1 Free TV (DE) | IPTV-EPG.org · SPORT1.de | 79 | 2026-12-09T12:00:00.000Z |
| SPORT1 | IPTV-EPG.org · SPORT1.de | 79 | 2026-12-09T12:00:00.000Z |
