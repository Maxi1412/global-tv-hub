# Global TV Hub — 4 December 2026 channel audit

Build: v0.17.0. Target: published implementation824a11f2e19b992f8cd8b7bd4f1922560a9c3f7e. Measured at 2026-12-04T22:51:00.509Z. Windows Chrome on the user PC; ARTE's intended playback API separately identified this connection as ES.

59 catalogue entries selected individually: 24 advancing HLS transports, 2 advancing official embeds, 33 unavailable listings, 0 unstable transports, 0 audit failures, 0 console errors. **This is not 59 working channels.**

Observed HLS output in this run: 19 Full HD and 5 lower-resolution samples. ALEX and NRWision separately passed 30-second manual and 15-second Auto 1080p samples; their historical 720p caps are removed. Source output ceilings are now 19×1080p, four×720p and QVC×540p. Decoder output does not establish native production quality: archive footage can be SD within an HD stream.

## Method and limitations

HLS requires decoded dimensions, unpaused/ready video, at least nine seconds of media advance in the ten-second measurement and increasing decoded audio bytes. Buffering and dropped frames are measured, not inferred from a manifest. Embedded video must advance outside YouTube preroll; the updated audit also requires increasing decoded audio. A channel-owned station break is separately classified by the picture review. Short samples cannot certify future uptime, long-run stability or every programme right.

Five HLS pictures showed legal-rights notices: Das Erste, hr, BR Nord, BR Süd and ARD-alpha. These are advancing transports but unavailable scheduled programmes. Dated picture findings below are separate from transport metrics.

| Channel | Measured connection | Decoded output | Startup | Media advance | Buffering during sample | Picture / access finding |
|---|---|---:|---:|---:|---:|---|
| ALEX Berlin | Video + audio advanced | 1920x1080 | 5.75 s | 10.19 s | 0 / 0.00 s | Actual branded ALEX studio programme, at1080p Auto |
| Dokusat | Video + audio advanced | 1920x1080 | 3.54 s | 10.17 s | 0 / 0.00 s | Actual Dokusat-branded programme in final public sample, after earlier ad-only windows |
| hr-fernsehen | Video + audio advanced | 1280x720 | 2.98 s | 10.19 s | 0 / 0.00 s | Broadcaster legal-rights notice over programme |
| BR Fernsehen Nord | Video + audio advanced | 1920x1080 | 2.71 s | 10.18 s | 0 / 0.00 s | BR legal-rights notice |
| Terra Mater WILD (DE) | Video + audio advanced | 1920x1080 | 3.51 s | 10.21 s | 0 / 0.00 s | Branded wildlife documentary |
| Red Bull TV — Sports | Video + audio advanced | 1920x1080 | 2.86 s | 10.22 s | 0 / 0.00 s | Red Bull action-sports / Flugtag programme |
| More Than Sports TV | Video + audio advanced | 1920x1080 | 3.42 s | 10.23 s | 0 / 0.00 s | Branded IMSA motor-racing replay |
| Teledeporte (RTVE) | Video + audio advanced | 1280x720 | 2.46 s | 10.19 s | 0 / 0.00 s | Branded archive rally footage; original footage below HD |
| DF1 Sport Deutschland | Unavailable — no supported player | — | — | — | — | Official DF1 stream is country-blocked in Spain; no working in-app source is published. |
| Motorvision Free TV | Video + audio advanced | 1920x1080 | 3.69 s | 10.21 s | 0 / 0.00 s | Classic Ride motoring programme |
| World of Freesports | Video + audio advanced | 1920x1080 | 3.22 s | 10.21 s | 0 / 0.00 s | Branded outdoor/lifestyle programming; earlier local sample showed skiing |
| FIFA+ German FAST | Video + audio advanced | 1280x720 | 2.82 s | 10.15 s | 0 / 0.00 s | Station-break countdown in public short sample; earlier local sample showed Brazil–Italy1994 replay, not live premium football |
| Tennis Channel International | Video + audio advanced | 1920x1080 | 3.79 s | 10.2 s | 0 / 0.00 s | Branded tennis-match programming |
| Billiard TV | Video + audio advanced | 1920x1080 | 3.38 s | 10.17 s | 0 / 0.00 s | Branded pool match, followed by station ident |
| FloHockey 24/7 | Official non-ad video advanced | 426x240 | 27.10 s | 3.51 s | — | Short public sample was a station break at240p Auto. Separate published manual1080p test sustained90s of transport, with real ECHL hockey at30/60s and a continuing station break at90s. No black reset; original privacy-host failure retained in history |
| Das Erste | Video + audio advanced | 1920x1080 | 2.72 s | 10.18 s | 0 / 0.00 s | Das Erste legal-rights slate; next programme stated as Tagesschau at 02:08 |
| ZDF | Unavailable — no supported player | — | — | — | — | ZDF confirms its 24/7 channels are restricted to Germany; unavailable in Spain |
| RTL | Unavailable — no supported player | — | — | — | — | Subscription and regional restrictions may apply |
| ProSieben | Unavailable — no supported player | — | — | — | — | Official Joyn playback returned CODE: GEO_BLOCKED in Spain; Joyn cannot be framed by this PWA |
| SAT.1 | Unavailable — no supported player | — | — | — | — | Official Joyn playback failed its entitlement request from Spain; Joyn cannot be framed by this PWA |
| Kabel Eins | Unavailable — no supported player | — | — | — | — | Joyn Germany availability restrictions |
| ARTE | Unavailable — no supported player | — | — | — | — | Official ARTE player reported the current programme unavailable in Spain; no stable live embed is configured |
| 3sat | Unavailable — no supported player | — | — | — | — | ZDF-family 24/7 stream is restricted to Germany; unavailable in Spain |
| ZDFinfo | Unavailable — no supported player | — | — | — | — | ZDF confirms its 24/7 channels are restricted to Germany; unavailable in Spain |
| ZDFneo | Unavailable — no supported player | — | — | — | — | ZDF confirms its 24/7 channels are restricted to Germany; unavailable in Spain |
| tagesschau24 | Video + audio advanced | 1280x720 | 2.63 s | 10.15 s | 0 / 0.00 s | Branded news/weather programme with ticker |
| phoenix | Unavailable — no supported player | — | — | — | — | Availability may vary abroad |
| ONE | Unavailable — no supported player | — | — | — | — | ARD notes possible geoblocking outside Germany |
| KiKA | Video + audio advanced | 1920x1080 | 2.50 s | 10.17 s | 0 / 0.00 s | Branded Bernd overnight loop |
| NDR International | Video + audio advanced | 1920x1080 | 2.67 s | 10.19 s | 0 / 0.00 s | NDR-branded interview |
| WDR Fernsehen | Video + audio advanced | 1920x1080 | 2.58 s | 10.19 s | 0 / 0.00 s | WDR-branded simulcast interview |
| Hamburg 1 | Official non-ad video advanced | 854x480 | 3.65 s | 3.51 s | — | Advancing linear teleshopping in both initial and later samples; Auto rendered 480p, separate October manual 1080p evidence is historical |
| NRWision | Video + audio advanced | 1920x1080 | 8.40 s | 10.22 s | 0 / 0.00 s | Actual branded NRWision programme, at1080p Auto |
| QVC Deutschland | Video + audio advanced | 960x540 | 3.68 s | 10.17 s | 0 / 0.00 s | QVC fashion shopping programme |
| Deutsche Welle | Video + audio advanced | 1920x1080 | 2.76 s | 10.22 s | 0 / 0.00 s | DW English news programme |
| DW Español | Video + audio advanced | 1920x1080 | 3.04 s | 10.21 s | 0 / 0.00 s | DW Spanish documentary |
| ARD-alpha | Video + audio advanced | 1920x1080 | 2.74 s | 10.14 s | 0 / 0.00 s | ARD-alpha legal-rights notice |
| BR Fernsehen Süd | Video + audio advanced | 1920x1080 | 2.28 s | 10.15 s | 0 / 0.00 s | BR legal-rights notice |
| RTLZWEI | Unavailable — no supported player | — | — | — | — | RTL+ subscription and location restrictions |
| ntv | Unavailable — no supported player | — | — | — | — | The current ntv player uses protected media and permits framing only by ntv domains; no supported PWA feed is connected |
| VOX | Unavailable — no supported player | — | — | — | — | RTL+ access restrictions |
| Sky Sport 1 HD (DE) | Unavailable — no supported player | — | — | — | — | German subscription required; not confirmed accessible from Spain |
| Sky Sport 2 HD (DE) | Unavailable — no supported player | — | — | — | — | German subscription required; not confirmed accessible from Spain |
| Sky Sport F1 HD (DE) | Unavailable — no supported player | — | — | — | — | WOW/Sky Germany subscription; geographic restrictions may apply |
| Sky Sport Premier League (DE) | Unavailable — no supported player | — | — | — | — | German market subscription; geographic restrictions may apply |
| Sky Sports Main Event (UK) | Unavailable — no supported player | — | — | — | — | UK NOW membership, likely unavailable to subscribe or watch from Spain |
| Sky Sports F1 (UK) | Unavailable — no supported player | — | — | — | — | UK membership and region requirements; not an open HD feed |
| Sky Sports Premier League (UK) | Unavailable — no supported player | — | — | — | — | UK membership; provider states it may refuse access from other countries |
| Eurosport (DE) | Unavailable — no supported player | — | — | — | — | Live coverage is subscription-, event- and country-dependent |
| Eurosport (ES) | Unavailable — no supported player | — | — | — | — | Some content requires a subscription; event rights vary |
| Sky Sport Bundesliga HD (DE) | Unavailable — no supported player | — | — | — | — | German Sky/WOW subscription; streaming in Spain depends on entitlement |
| Sky Sport Top Event HD (DE) | Unavailable — no supported player | — | — | — | — | German Sky subscription required |
| Sky Sport Mix HD (DE) | Unavailable — no supported player | — | — | — | — | German Sky subscription required |
| Sky Sports Football (UK) | Unavailable — no supported player | — | — | — | — | UK subscription; streaming from Spain not confirmed |
| Sky Sports Cricket (UK) | Unavailable — no supported player | — | — | — | — | UK subscription; region restrictions |
| Sky Sports Tennis (UK) | Unavailable — no supported player | — | — | — | — | UK subscription; region restrictions |
| DAZN F1 (Spain) | Unavailable — no supported player | — | — | — | — | DAZN subscription in Spain; player access controlled by DAZN |
| SPORT1 Free TV (DE) | Unavailable — no supported player | — | — | — | — | SPORT1 free stream licensed for Germany, Austria and Switzerland, not Spain |
| SPORT1 | Unavailable — no supported player | — | — | — | — | Broadcast rights vary by event and territory |

## Manifest, codec and freshness evidence

27/27 retained paths passed master, media-playlist and media sampling at 2026-12-04T22:17:16.203Z. Twenty-seven paths remain after removal of Teledeporte's dead c21 backup. No retained playlist had an ENDLIST marker. 20 paths supplied programme-date-time; the maximum estimated edge age was 23.5 seconds. Other paths lack a reliable wall-clock marker and are not given an invented latency. Advertised codec/frame-rate and sample results are retained in the local probe artifact. A current linear feed can carry replays, adverts, overnight loops or rights notices; these checks do not prove a live sporting event.

## Additional regressions and remaining work

- ARD retained the same connected video and quality selector across channel filters, favourite toggles and Tomorrow/Today changes, advancing 4.98 seconds at 1080p. Official iframe retention and old-video cleanup passed.
- Saved diagnostics no longer claim current playback after navigation or reload. The deterministic regressions run through the existing smoke/CI command.
- Original premium dark styling, design references, favourites, custom streams and storage keys are preserved.
- The 33 unsupported entries still require supported provider/territory access. No extracted subscription token, geo/DRM bypass or unlicensed premium restream was added. glomex is a publisher-partner lead, not a connected exact linear channel.
- tagesschau24 is scheduled to retire at the end of 2026; reassess its source identity before claiming continuous service in 2027.

## Later main-channel recheck

On 5 December at `08:12:19.441Z`, the public app showed ARD's actual programme at 1080p with 15.13 seconds of video advance and increasing decoded audio. This supersedes ARD's previous-evening rights notice for that new sample; it does not rewrite the dated table above. ZDF, ProSieben, RTL and RTLZWEI remain unconnected. See [the exact main-channel findings](MAIN_CHANNEL_AUDIT_2026-12-05.md).
