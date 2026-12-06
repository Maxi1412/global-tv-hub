# Global TV Hub v0.17.18 · Playback and lineup audit · December 6, 2026

Cloud Chromium, normal in-app Play paths. Playback passing means advancing picture and increasing decoded audio. A current or earlier same-feed programme identification is tracked separately from ad breaks. This is not a guarantee of uptime or playback in Spain. Newly added sports streams were also visually identified before publication.

- 75 previous catalogue listings checked; 62 public TV listings and 29 direct-play sports cards in this build.
- 14 added sports feeds, 11 built-in sources updated, 27 retired TV entries (including one duplicate).
- Provider-only sports cards were removed. The Sports filters show categories only when they have in-app entries. Match replays, studio shows and instructional channels are not represented as full live coverage.
- No new accounts, playback servers, geographic workarounds, or session tokens were added. Local favorites and personal streams remain on the device.
- Newly added feeds show no guide until exact listings are available; existing schedules are retained for channels with a verified match.

## New sports
| Channel | Category | Measured pixels | Programme observed |
|---|---|---|---|
| Cricket Gold | Cricket | 1920×1080 | Archive cricket bowling and match footage |
| RugbyPass TV FAST | Rugby | 1280×720 | RugbyPass-branded match with live-action players and scoreboard |
| After Foot TV | Football | 1920×1080 | RMC After Foot-branded studio analysis |
| Sportitalia | Football | 1920×1080 | Italian football match, with Sportitalia branding and match graphics |
| Sportitalia SoloCalcio | Football | 1920×1080 | Football match and scoreboard on the official SoloCalcio distribution |
| NHL FAST | Ice Hockey | 1920×1080 | NHL Rangers–Flyers game footage; archive channel, not a promise of live NHL |
| 30A Golf Kingdom | Golf | 1280×720 | Golf Kingdom logo and golf instruction in a labelled studio |
| GLORY Kickboxing | Combat Sports | 1280×720 | GLORY fight programming, not a blank frame |
| PFL MMA | Combat Sports | 1280×720 | PFL-branded MMA bout with scoreboard |
| TrillerTV 24/7 | Combat Sports | 1920×1080 | SENSHI kickboxing bout on the TrillerTV 24/7 feed |
| FIFA+ Women | Football | 1280×720 | FIFA+ Women watermark and Germany–Argentina match footage |
| Tennis Channel 2 | Tennis | 1920×1080 | T2 Tennis Channel watermark and Shelton–Alcaraz match footage |
| ACC Digital Network | Basketball | 1920×1080 | ACCDN-branded college sports broadcast with running scores |
| Golf Channel Czechia | Golf | 1280×720 | Golf Channel Czechia watermark and feature programming |

## Source changes
Motorvision Free TV, Das Erste, ZDF, RTL, SAT.1, Kabel Eins, ARD-alpha, RTLZWEI, ntv, VOX, SUPER RTL.

## Removed from app
| Channel | Reason |
|---|---|
| phoenix | No in-app source was configured |
| ONE | No in-app source was configured |
| Hamburg 1 | Official player found but programme playback was not verified in the mobile browser |
| RTLup | No sustained playback confirmed; no verified alternate |
| VOXup | No sustained playback confirmed; no verified alternate |
| DMAX | No sustained playback confirmed; no verified alternate |
| TLC | No sustained playback confirmed; no verified alternate |
| kabel eins Doku | No sustained playback confirmed; no verified alternate |
| ProSieben MAXX | No sustained playback confirmed; no verified alternate |
| Disney Channel Deutschland | No sustained playback confirmed; no verified alternate |
| Sky Sport 1 HD (DE) | No in-app source was configured |
| Sky Sport 2 HD (DE) | No in-app source was configured |
| Sky Sport F1 HD (DE) | No in-app source was configured |
| Sky Sport Premier League (DE) | No in-app source was configured |
| Sky Sports Main Event (UK) | No in-app source was configured |
| Sky Sports F1 (UK) | No in-app source was configured |
| Sky Sports Premier League (UK) | No in-app source was configured |
| Eurosport (DE) | No in-app source was configured |
| Eurosport (ES) | No in-app source was configured |
| Sky Sport Bundesliga HD (DE) | No in-app source was configured |
| Sky Sport Top Event HD (DE) | No in-app source was configured |
| Sky Sport Mix HD (DE) | No in-app source was configured |
| Sky Sports Football (UK) | No in-app source was configured |
| Sky Sports Cricket (UK) | No in-app source was configured |
| Sky Sports Tennis (UK) | No in-app source was configured |
| DAZN F1 (Spain) | No in-app source was configured |
| SPORT1 Free TV (DE) | Duplicate of SPORT1 using the same feed |

## Recheck of active channels
| Channel | Current check | Pixels |
|---|---|---|
| ALEX Berlin | transport-confirmed | 1920×1080 |
| Dokusat | ads-only | 1920×1080 |
| hr-fernsehen | transport-confirmed | 1280×720 |
| BR Fernsehen Nord | transport-confirmed | 1920×1080 |
| Terra Mater WILD (DE) | ads-only | 1920×1080 |
| Red Bull TV — Sports | transport-confirmed | 1920×1080 |
| More Than Sports TV | transport-confirmed | 1920×1080 |
| Teledeporte (RTVE) | transport-confirmed | 1280×720 |
| DF1 Sport Deutschland | playback-screened | 1920×1080 |
| Motorvision Free TV | playback-screened | 1920×1080 |
| World of Freesports | ads-only | 1920×1080 |
| FIFA+ German FAST | transport-confirmed | 1280×720 |
| Tennis Channel International | ads-only | 1920×1080 |
| Billiard TV | transport-confirmed | 1920×1080 |
| FloHockey 24/7 | ads-only | 1920×1080 |
| Das Erste | playback-screened | 960×540 |
| ZDF | playback-screened | 1280×720 |
| RTL | playback-screened | 1047×576 |
| ProSieben | transport-confirmed | 1920×1080 |
| SAT.1 | playback-screened | 1920×1080 |
| Kabel Eins | ads-only | 1920×1080 |
| ARTE | transport-confirmed | 1280×720 |
| 3sat | transport-confirmed | 1280×720 |
| ZDFinfo | transport-confirmed | 1280×720 |
| ZDFneo | transport-confirmed | 1280×720 |
| tagesschau24 | playback-screened | 1280×720 |
| KiKA | transport-confirmed | 1280×720 |
| NDR International | transport-confirmed | 1920×1080 |
| WDR Fernsehen | transport-confirmed | 1920×1080 |
| NRWision | transport-confirmed | 1280×720 |
| QVC Deutschland | transport-confirmed | 960×540 |
| Deutsche Welle | transport-confirmed | 1920×1080 |
| DW Español | transport-confirmed | 1920×1080 |
| ARD-alpha | playback-screened | 1920×1080 |
| BR Fernsehen Süd | transport-confirmed | 1920×1080 |
| RTLZWEI | playback-screened | 1047×576 |
| ntv | playback-screened | 1024×576 |
| VOX | playback-screened | 1024×576 |
| SUPER RTL | playback-screened | 1047×576 |
| NITRO | transport-confirmed | 1047×576 |
| SWR Fernsehen BW | transport-confirmed | 1280×720 |
| WELT | transport-confirmed | 1024×576 |
| Nickelodeon Deutschland | playback-screened | 640×360 |
| beIN SPORTS XTRA en Español | playback-screened | 1920×1080 |
| PGA TOUR | playback-screened | 1920×1080 |
| Rally.TV FAST+ | transport-confirmed | 1920×1080 |
| FIFA+ (Spain) | transport-confirmed | 1280×720 |
| SPORT1 | transport-confirmed | 960×540 |
| Cricket Gold | playback-screened | 1920×1080 |
| RugbyPass TV FAST | playback-screened | 1280×720 |
| After Foot TV | playback-screened | 1920×1080 |
| Sportitalia | playback-screened | 1920×1080 |
| Sportitalia SoloCalcio | playback-screened | 1920×1080 |
| NHL FAST | playback-screened | 1920×1080 |
| 30A Golf Kingdom | playback-screened | 1280×720 |
| GLORY Kickboxing | playback-screened | 1280×720 |
| PFL MMA | playback-screened | 1280×720 |
| TrillerTV 24/7 | playback-screened | 1920×1080 |
| FIFA+ Women | playback-screened | 1280×720 |
| Tennis Channel 2 | playback-screened | 1920×1080 |
| ACC Digital Network | playback-screened | 1920×1080 |
| Golf Channel Czechia | playback-screened | 1280×720 |
