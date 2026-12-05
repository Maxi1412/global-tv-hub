# Global TV Hub v0.17.13 playback and UI audit · 2026-12-05 UTC

Catalogue: **75 TV listings** and **46 Sports cards** (15 mapped to in-app Play). Provider cards explain access; they are not extra live feeds.

Normal Play sampled in cloud Chromium with a mobile viewport. This is not a measurement from the viewer’s device in Spain. A short check is not a promise of uptime, regional availability, original camera resolution or live-event rights.

UI QA covered TV vs Sports navigation, category filters, headline badges, search, favourites across reload, guide day controls, layout at 320px and 412px, desktop and offline shell. Existing local storage keys and custom sources are unchanged.

Programme guide: New German channels use verified matching XMLTV IDs. New FAST channels do not borrow listings from other channels.

### Playback summary

- 47 : playback-screened
- 4 : ads-only
- 2 : transport-confirmed
- 2 : programme-blackout
- 18 : no-source
- 1 : embed-only
- 1 : not-playing

### Channel-by-channel

| Channel | Result | Decoded picture | Evidence |
| --- | --- | --- | --- |
| ALEX Berlin | playback-screened | 1920×1080 | ALEX logo and studio interview programme. 7.4s of advancing playback with decoded audio. |
| Dokusat | ads-only | 1920×1080 | Short sample showed advertising or a channel break only. Moving picture and audio decoded. 7.3s of advancing playback with decoded audio. |
| hr-fernsehen | playback-screened | 1280×720 | Actual regional programme, no rights slate. 7.3s of advancing playback with decoded audio. |
| BR Fernsehen Nord | playback-screened | 1920×1080 | BR watermark and visible programme on the Nord feed, not a rights slate. 7.3s of advancing playback with decoded audio. |
| Terra Mater WILD (DE) | playback-screened | 1920×1080 | Terra Mater WILD watermark and wildlife programme. 7.2s of advancing playback with decoded audio. |
| Red Bull TV — Sports | playback-screened | 1920×1080 | Red Bull TV logo and actual snow sport. 7.3s of advancing playback with decoded audio. |
| More Than Sports TV | playback-screened | 1920×1080 | More Than Sports TV channel mark and actual motorsport. 7.2s of advancing playback with decoded audio. |
| Teledeporte (RTVE) | playback-screened | 1280×720 | RTVE Teledeporte watermark and handball programme. 7.2s of advancing playback with decoded audio. |
| DF1 Sport Deutschland | playback-screened | 1920×1080 | DF1 HD watermark and normal programme picture. 7.3s of advancing playback with decoded audio. |
| Motorvision Free TV | ads-only | 1920×1080 | Short sample showed advertising or a channel break only. Moving picture and audio decoded. 7.3s of advancing playback with decoded audio. |
| World of Freesports | playback-screened | 1920×1080 | World of Freesports logo and beach sports programme. 7.3s of advancing playback with decoded audio. |
| FIFA+ German FAST | playback-screened | 1280×720 | FIFA+ logo and World Cup match replay. 7.3s of advancing playback with decoded audio. |
| Tennis Channel International | playback-screened | 1920×1080 | Tennis Channel logo and match programming. 7.3s of advancing playback with decoded audio. |
| Billiard TV | ads-only | 1920×1080 | Short sample showed advertising or a channel break only. Moving picture and audio decoded. 7.3s of advancing playback with decoded audio. |
| FloHockey 24/7 | transport-confirmed | 1920×1080 | Moving picture and audio decoded; channel content not independently identified in this sample. 7.3s of advancing playback with decoded audio. |
| Das Erste | playback-screened | 1024×576 | ARD actual programme scene, not a rights slate. 7.3s of advancing playback with decoded audio. |
| ZDF | playback-screened | 1024×576 | ZDF Live watermark and studio programme. 7.3s of advancing playback with decoded audio. |
| RTL | playback-screened | 1024×576 | RTL watermark and actual programme. 7.3s of advancing playback with decoded audio. |
| ProSieben | playback-screened | 1920×1080 | ProSieben watermark and programme scene. 7.3s of advancing playback with decoded audio. |
| SAT.1 | playback-screened | 1024×576 | SAT.1 logo and moving programme picture. 7.4s of advancing playback with decoded audio. |
| Kabel Eins | ads-only | 1024×576 | Short sample showed advertising or a channel break only. Moving picture and audio decoded. 7.3s of advancing playback with decoded audio. |
| ARTE | playback-screened | 1280×720 | ARTE watermark and documentary programme. 7.4s of advancing playback with decoded audio. |
| 3sat | playback-screened | 1280×720 | 3sat HD watermark and live concert footage. 7.3s of advancing playback with decoded audio. |
| ZDFinfo | playback-screened | 1280×720 | ZDFinfo HD watermark and documentary. 7.3s of advancing playback with decoded audio. |
| ZDFneo | playback-screened | 1280×720 | ZDFneo watermark and series programming. 7.3s of advancing playback with decoded audio. |
| tagesschau24 | programme-blackout | 1280×720 | The picture showed the broadcaster’s territorial/rights message, not live programming. 7.3s of advancing playback with decoded audio. |
| phoenix | no-source | — | Listed in the catalogue; no supported in-app feed is configured. |
| ONE | no-source | — | Listed in the catalogue; no supported in-app feed is configured. |
| KiKA | playback-screened | 1280×720 | KiKA watermark and actual children’s television programme, not a rights slate. 7.3s of advancing playback with decoded audio. |
| NDR International | playback-screened | 1920×1080 | NDR watermark and programme picture on the international feed. 7.3s of advancing playback with decoded audio. |
| WDR Fernsehen | playback-screened | 1920×1080 | WDR HD watermark and drama programme. 8.2s of advancing playback with decoded audio. |
| Hamburg 1 | embed-only | — | The official frame loaded, but advancing audio/video was not verified. A programme-time check remains scheduled. |
| NRWision | not-playing | — | This cloud browser sample did not sustain moving picture and audio. Retry on your device; this is not an uptime verdict. |
| QVC Deutschland | transport-confirmed | 960×540 | Moving picture and audio decoded; channel content not independently identified in this sample. 7.3s of advancing playback with decoded audio. |
| Deutsche Welle | playback-screened | 1920×1080 | DW watermark, English ticker and English-language news programme. 7.3s of advancing playback with decoded audio. |
| DW Español | playback-screened | 1920×1080 | DW watermark and current programme on the Spanish feed. 7.2s of advancing playback with decoded audio. |
| ARD-alpha | programme-blackout | 1920×1080 | The picture showed the broadcaster’s territorial/rights message, not live programming. 7.3s of advancing playback with decoded audio. |
| BR Fernsehen Süd | playback-screened | 1920×1080 | BR watermark and visible film on the Süd feed, not a rights slate. 7.3s of advancing playback with decoded audio. |
| RTLZWEI | playback-screened | 1024×576 | RTLZWEI logo and movie programme. 7.3s of advancing playback with decoded audio. |
| ntv | playback-screened | 1024×576 | ntv news footage and current on-screen ticker. 7.3s of advancing playback with decoded audio. |
| VOX | playback-screened | 1024×576 | VOXup is listed separately; this sample shows the VOX watermark and programme. 7.4s of advancing playback with decoded audio. |
| SUPER RTL | playback-screened | 1024×576 | RTL SUPER watermark and Christmas movie matching the programme guide. 7.3s of advancing playback with decoded audio. |
| NITRO | playback-screened | 1047×576 | NITRO watermark and live Hannover–Hertha football matching the programme guide. 7.3s of advancing playback with decoded audio. |
| RTLup | playback-screened | 1024×576 | Exact RTLup branded programme identified on the corresponding decoded HLS source. 33.7s of advancing playback with decoded audio. |
| VOXup | playback-screened | 1024×576 | VOXup watermark and series programming. 7.3s of advancing playback with decoded audio. |
| DMAX | playback-screened | 1024×576 | DMAX watermark and Notaufnahme programme, not an ad. 33.9s of advancing playback with decoded audio. |
| TLC | playback-screened | 1024×576 | TLC watermark and Mystery programming. 33.7s of advancing playback with decoded audio. |
| kabel eins Doku | playback-screened | 1024×576 | kabel eins Doku watermark and documentary. 7.3s of advancing playback with decoded audio. |
| ProSieben MAXX | playback-screened | 1024×576 | MAXX watermark and Brooklyn Nine-Nine matching the guide. 7.3s of advancing playback with decoded audio. |
| SWR Fernsehen BW | playback-screened | 1280×720 | SWR HD watermark and regional programming. 7.3s of advancing playback with decoded audio. |
| WELT | playback-screened | 1024×576 | WELT channel watermark on its programme preview; stream identity verified. 7.4s of advancing playback with decoded audio. |
| Disney Channel Deutschland | playback-screened | 1024×576 | Disney Channel Germany watermark and German Disney Channel programme. 7.3s of advancing playback with decoded audio. |
| Nickelodeon Deutschland | playback-screened | 640×360 | Nickelodeon Germany watermark and children’s programme. 7.3s of advancing playback with decoded audio. |
| beIN SPORTS XTRA en Español | playback-screened | 1920×1080 | beIN SPORTS XTRA match programming; sampled football and previously FIBA 3x3. 7.3s of advancing playback with decoded audio. |
| PGA TOUR | playback-screened | 1920×1080 | Golf tournament programming and scoreboard; the 24/7 service features replays, highlights and originals. 7.3s of advancing playback with decoded audio. |
| Rally.TV FAST+ | playback-screened | 1920×1080 | Rally.TV FAST+ watermark and rally programming. 7.3s of advancing playback with decoded audio. |
| FIFA+ (Spain) | playback-screened | 1280×720 | FIFA+ watermark and Spain–USA match replay on the Spain feed. 12.2s of advancing playback with decoded audio. |
| Sky Sport 1 HD (DE) | no-source | — | Listed in the catalogue; no supported in-app feed is configured. |
| Sky Sport 2 HD (DE) | no-source | — | Listed in the catalogue; no supported in-app feed is configured. |
| Sky Sport F1 HD (DE) | no-source | — | Listed in the catalogue; no supported in-app feed is configured. |
| Sky Sport Premier League (DE) | no-source | — | Listed in the catalogue; no supported in-app feed is configured. |
| Sky Sports Main Event (UK) | no-source | — | Listed in the catalogue; no supported in-app feed is configured. |
| Sky Sports F1 (UK) | no-source | — | Listed in the catalogue; no supported in-app feed is configured. |
| Sky Sports Premier League (UK) | no-source | — | Listed in the catalogue; no supported in-app feed is configured. |
| Eurosport (DE) | no-source | — | Listed in the catalogue; no supported in-app feed is configured. |
| Eurosport (ES) | no-source | — | Listed in the catalogue; no supported in-app feed is configured. |
| Sky Sport Bundesliga HD (DE) | no-source | — | Listed in the catalogue; no supported in-app feed is configured. |
| Sky Sport Top Event HD (DE) | no-source | — | Listed in the catalogue; no supported in-app feed is configured. |
| Sky Sport Mix HD (DE) | no-source | — | Listed in the catalogue; no supported in-app feed is configured. |
| Sky Sports Football (UK) | no-source | — | Listed in the catalogue; no supported in-app feed is configured. |
| Sky Sports Cricket (UK) | no-source | — | Listed in the catalogue; no supported in-app feed is configured. |
| Sky Sports Tennis (UK) | no-source | — | Listed in the catalogue; no supported in-app feed is configured. |
| DAZN F1 (Spain) | no-source | — | Listed in the catalogue; no supported in-app feed is configured. |
| SPORT1 Free TV (DE) | playback-screened | 960×540 | SPORT1 logo, moving programme and audio in the two matching SPORT1 entries. 7.3s of advancing playback with decoded audio. |
| SPORT1 | playback-screened | 960×540 | SPORT1 logo, moving programme and audio in the two matching SPORT1 entries. 7.3s of advancing playback with decoded audio. |

### Known upcoming closures

[ARD and ZDF](https://www.ard.de/die-ard/presse-kontakt/ard-pressemeldungen/2026/03-04-ard-und-zdf-buendeln-angebote-und-stellen-drei-sender-ein-100.html) announced the end of ONE, ARD-alpha and the tagesschau24 linear channel by year-end. [Tagesschau24 announced December 23 for its last news programme](https://www.tagesschau.de/mehr/tagesschau24-nachrichten-102.html). Catalogue entries were not removed ahead of the closures.
