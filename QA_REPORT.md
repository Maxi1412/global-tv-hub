# Global TV Hub — QA report

## v0.17.1 Kabel Eins repair — published 5 December 2026

- Spain network context was checked separately around 14:35 UTC: ARTE's intended live-playback API identified the PC connection as `ES`; no IP address/token was recorded. Reading that diagnostic API inside the localhost browser was CORS-blocked by the `127.0.0.1` origin, not a Kabel Eins playback error. The Kabel Eins sample below is from this PC/Spain network context.
- Tested the actual configured local app with unmodified `data.js`, not a temporary player/DOM override. The player loaded the direct HTTPS HLS source inside the PWA, not a website iframe. Browser CORS fetch returned 200. Manifest: H.264/AAC, 25 fps, one 1024×576 rendition, about 1.15 Mbps average/1.42 Mbps peak. There was no DRM/geographic bypass, credential extraction or forged Referer.
- Final sample at `2026-12-05T14:34:05.256Z`: startup 1.4637 seconds; 103.8881 seconds post-first-frame observation, 103.81291 seconds of media advance, 1,754,877 additional audio-decoder bytes and 2,595 produced frames. Output remained 1024×576, ready state 4 and unpaused, with zero dropped frames, zero post-start waiting events/stall milliseconds and no video error. This short dated pass is not an uptime guarantee.
- Programme pictures inspected around 14:32:31 and 14:33:13 UTC showed the Kabel 1 watermark and Hawaii Five-0 actors, consistent with the app's current EPG. Delivered quality is **576p SD**, not native/full HD. Third-party operator ownership and rights-holder authorisation remain unverified; technical playback does not establish licensing.
- Published inventory: 59 entries, 25 HLS channels, two existing official embeds and 32 unconfigured. At `2026-12-05T14:31:36Z`, 28/28 retained paths passed the limited probe; 22 advertised 1080p and six were below. These are path/rendition counts, not a new full-59-channel playback audit. Syntax/smoke/QA/diff passed. No UI, storage or charge change; RTL/RTLZWEI/ZDF/Pro7 remain unconnected.
- Implementation `43ec962fc9831f176de356209880fcd52bf9ce06`/cache v19 passed [GitHub QA](https://github.com/Maxi1412/global-tv-hub/actions/runs/47531605624) and [Pages deployment](https://github.com/Maxi1412/global-tv-hub/actions/runs/47531604723). Public index/app/data/service-worker/styles/EPG/main-audit/handoff files returned HTTP 200 and hashes matched the tested local build. A fresh public-app Kabel Eins click, without a DOM/source override, used the native player and showed the actual Kabel 1 programme watermark at 1024×576 after 1.409 seconds; volume 1/unmuted, ready state 4, unpaused, no video error and zero console errors. This is separate from the local sample above.

- Final public configured sample at `2026-12-05T14:41:29.178Z`, without source/DOM overrides: 121.0931 seconds after first frame, 121.014455 seconds of media advance, 2,014,154 additional audio-decoder bytes and 3,025 produced frames. Startup was 1.409 seconds; output remained 1024×576, ready state 4, unpaused, unmuted at volume 1, with zero dropped frames, zero post-start waiting events/stall milliseconds, no video error and zero console errors. Two different inspected frames, early and around 76 seconds, showed actual Kabel 1 watermarked Hawaii Five-0 pictures consistent with the guide. Clicking Tomorrow displayed 14 programmes with `aria-pressed=true`, while the same video object continued without restart. This is a dated two-minute published-player sample, not a full-59-channel audit, future guarantee or licensing proof.

## Earlier documentation follow-up — 5 December, 13:25 UTC

Seven documentation files updated on top of automated EPG commit `56d91cc`; runtime/player/source files are unchanged. Syntax, smoke, QA and diff checks passed. The limited source-path probe passed 27/27 manifests/playlists/segment samples at `2026-12-05T13:25:07.330Z`; this is not a new full-channel browser playback audit. See the [dated validation and CXTv test](MAIN_CHANNEL_AUDIT_2026-12-05.md).

## v0.17.0 published — release audit 4 December, follow-up 5 December 2026

v0.17.0 is published at canonical implementation merge `824a11f2e19b992f8cd8b7bd4f1922560a9c3f7e`, containing feature commit `3175772594d2d126e1318839f0aa98b0de48f6e1` and non-destructively retaining automated EPG commit `3300ff9`. GitHub QA/Pages, public-file hashes and the exact deployed 59-entry browser audit passed; final release evidence is below. The goal of making every listed channel playable is not achieved; no new supported connections were found for the 33 unavailable entries. Historical sections below must not be used as current-device or current-programme proof.

- User-supplied CXTv follow-up at `2026-12-05T13:19:39.481Z`: actual ProSieben HD/Family Guy played on CXTv at 1920×1080, advancing 22.539811 seconds over 22.541 seconds with increasing audio, 563 new frames and zero new dropped frames/video error. A separate temporary normal iframe on the real PWA origin failed with Chrome's SAMEORIGIN refusal. Removed the test frame; no production player/source changed. This is a confirmed external-page playback sample and failed in-app framing test, not a Pro7 repair. See [full evidence](MAIN_CHANNEL_AUDIT_2026-12-05.md#user-supplied-cxtv-prosieben-lead--5-december-13191321-utc).

- Fresh main-channel public-app check at `2026-12-05T08:12:19Z`: Das Erste showed real branded children's/family programming at 1920×1080 with 15.13 seconds of advance and 242,179 additional audio-decoder bytes. Its preceding evening rights notice was programme-dependent, not a dead URL. ZDF, Pro7/ProSieben, RTL and RTLZWEI remain unconnected. See [main-channel audit](MAIN_CHANNEL_AUDIT_2026-12-05.md); no success is claimed for those four.

- Fresh actual-public-app baseline audit completed at `2026-12-04T22:09:10Z`: all 59 entries selected, 24 advancing HLS transports, two advancing official embeds, 33 honest unsupported states, zero unstable transports, zero audit failures and zero browser console errors. Seventeen HLS samples rendered 1920×1080, six rendered 1280×720 and QVC rendered 960×540. A correct unavailable-state check does not mean that channel played.
- First source-path pass reached media on 27 of 28 paths. The failure was Teledeporte's obsolete c21 fallback DNS; its main RTVE source passed. All 27 retained candidate paths subsequently passed expanded media-timing/codec/frame-rate probes. Twenty supplied media clocks with sampled edge ages at most 23.5 seconds, seven supplied no usable clocks, and none had an end-of-playlist marker. Edge age is not end-to-end playback latency. Media-timing fixtures are included in smoke coverage.
- Reproduced an independent application failure: a Live TV filter changed the player DOM rather than just the list. Candidate filtering now preserves the exact video element, HLS instance, selected quality and embedded-player iframe. Full-route rendering releases the prior HLS owner. No source was substituted to conceal this lifecycle defect.
- Focused real Chrome regression: Das Erste stayed at 1920×1080 and advanced 4.98 seconds across filter/favourite/guide updates. Added `tests/player-lifecycle.cjs`, required by smoke, plus a browser continuity regression so future filter updates cannot silently stop the selected channel.
- Saved decoder diagnostics now become historical after reopening instead of claiming playback “now.” The change preserves storage keys and data. A saved success is not a fresh on-device test.
- Fresh ARTE intended-playback API evidence at `2026-12-04T22:10:21.598Z`: current connection `ES`, `streams:[]`, `restrictedArea:true`, `ERROR_GEOLOCATION`. ONE, phoenix, ZDF-family and ARTE HLS candidates returned 403; Joyn/ZDF/RTL+ retain framing restrictions. No external IP-lookup service or access-control bypass was used. Source and publisher-integration details are in `SOURCES.md`.
- Candidate cache v18 and the approved dark layout, favourites, custom feeds, logos and guide remain in scope for regression. The [full candidate channel audit](CHANNEL_AUDIT_2026-12-04.md) completed at `2026-12-04T22:18:42Z`: 24 HLS transports and two official embeds advanced, 33 unsupported states stayed honest, and unstable transports/audit failures/browser console errors were zero. Short HLS measurement windows recorded zero buffering events after warmup; this is not a long-duration no-stall guarantee.
- The pre-release full audit ran before ALEX/NRWision cap removal and observed 17 HLS samples at 1080p, six at 720p and QVC at 540p. Supplemental 30-second manual and 15-second Auto tests sustained 1080p on both channels. Auto startup: ALEX 5.22 seconds, NRWision 6.61 seconds; both ready with no errors. ALEX recorded ten initial dropped frames then stability; NRWision recorded zero. Their caps are removed, and the later exact deployed full-catalogue pass independently confirmed 19 HLS samples at 1080p, four at 720p and QVC at 540p. The earlier measurements are retained rather than rewritten.
- Dated 4 December pictures showed rights notices on Das Erste, hr, BR Nord, BR Süd and ARD-alpha. Das Erste's slate displayed `02:08 Uhr` above `Tagesschau`, the broadcaster's next-programme time, not a countdown/our EPG; its separate 5 December programme pass is above. Dokusat's earlier local pictures were advertising but the later public picture showed a real branded programme. Hamburg 1 showed teleshopping. Teledeporte's archival rally footage and FIFA+'s local Brazil–Italy 1994 replay do not establish native-HD production or live match coverage; FIFA+'s later public sample showed a station break. Basketball TV's renamed card preserves its stable ID/subscription status without creating entitlement.
- FloHockey's privacy-host player went black at 60 seconds and remained black through 211 seconds, despite its earlier short audit pass. Changing only the host to standard official `www.youtube.com/embed/9aMu8HuYpRk` restored actual Flo-branded ECHL hockey for a 90-second sample: 80.47 seconds of advance between 10–90-second measurements, increasing audio, ready state 4, unpaused and no errors at 480p Auto. This does not prove the general cause or an HD ceiling. The host change is implemented, the separate configured-app 1080p gate below passed, and normal YouTube privacy/cookie behaviour applies; no account/token extraction, DRM or advertising bypass was used.
- Local release gates, canonical publication, GitHub QA/Pages, exact public-file hashes and the deployed 59-entry browser-audit gate passed. Physical Android/TV-browser and long-duration playback remain separate future coverage, not newly certified by these short release checks. The user has now authorised provider contact and strictly no-charge agreements, with charges prohibited. Information-only RTL International and Zattoo enquiries were sent and verified on 5 December; the 10:04 +01:00 check found one outbound message each and no replies. No account/agreement/subscription/activation/charge or usable stream URL resulted, and RTL/RTLZWEI/ZDF/Pro7 remain unconnected. See the [non-secret outreach record](MAIN_CHANNEL_AUDIT_2026-12-05.md).

Candidate mobile/offline checks passed at `2026-12-04T22:26:02Z`: 390×844, nine direct sports cards, all 59 logos decoded, Tomorrow active with 59 guide rows, zero horizontal overflow, and cache v18 reloaded v0.17 offline. These were local checks; separate published-build checks subsequently passed as recorded below.

A controlled Red Bull primary-request abort confirmed automatic backup playback after 2.51 seconds at 1920×1080, followed by 5.02 seconds of advancing video and increasing audio. The repeatable check is retained in `tests/browser-source-fallback.js`; this does not assert that the primary is currently broken or that every provider fallback will behave identically.

Final local configured FloHockey gate passed at `2026-12-04T22:34:10Z`: fresh app navigation used the standard official YouTube host from `data.js`, without a DOM override. Selecting 1080p in the official quality menu sustained 15 seconds at 1920×1080 with 14.98 seconds of advance, 244,870 additional audio-decoder bytes, ready state 4, unpaused, no ad/error and a visibly inspected real Flo-branded ECHL picture. This local check was followed by the successful published-build checks below; it is not being reused as deployed evidence.

Deployed v0.17 verification completed at `2026-12-04T22:51:00.509Z`: all 59 entries selected, 24 advancing HLS transports, two advancing official embeds, 33 honest unsupported states, zero unstable transports, zero audit failures and zero browser console errors. HLS output was 19 at 1920×1080, four at 1280×720 and QVC at 960×540; startups ranged from 2.281 to 8.400 seconds. All 24 short HLS post-warmup measurement windows recorded zero buffering events/zero buffering milliseconds—not a long-duration guarantee. Embedded Auto samples were FloHockey 426×240 and Hamburg 1 854×480, both with advancing audio; do not describe those samples as 1080p.

Published mobile/offline checks passed at `2026-12-04T22:44:16Z`: nine direct sports cards, 59 decoded logos, Tomorrow with 59 guide rows, no overflow and offline v18 reload. The published lifecycle regression passed at `2026-12-04T22:44:26Z`: Das Erste at 1080p advanced 4.25 seconds, the official iframe was retained, replaced-video cleanup passed, and Home/reload correctly labelled saved diagnostics historical. A separate published FloHockey check at `2026-12-04T22:46:32Z` used the configured standard official host and its 1080p menu: actual ECHL hockey was viewed, video advanced 90.4757 seconds with 1,476,282 additional audio-decoder bytes, ready state remained valid and no advertising/error was present. Retained FloHockey pictures show real ECHL play at 30 and 60 seconds, then a continuing branded BRB countdown at 90 seconds—not black video. This was uninterrupted 1080p transport including a station break, not 90 seconds of continuous game action.

Published canonical implementation merge: `824a11f2e19b992f8cd8b7bd4f1922560a9c3f7e` (feature commit `3175772594d2d126e1318839f0aa98b0de48f6e1`, preserving automated EPG commit `3300ff9` non-destructively). [GitHub PWA QA](https://github.com/Maxi1412/global-tv-hub/actions/runs/47440413239) and [Pages deployment](https://github.com/Maxi1412/global-tv-hub/actions/runs/47440411290) succeeded. Public app/data/service-worker/styles/EPG files returned HTTP 200 and their SHA-256 hashes matched the tested build. See the [complete deployed channel audit](CHANNEL_AUDIT_2026-12-04.md) and [5 December main-channel follow-up](MAIN_CHANNEL_AUDIT_2026-12-05.md).

## Historical published v0.16.0 playback repair and sports expansion (23 October 2026)

This section records the October release, not current December verification. Implementation `4f5f18f798cb584287f75ddbc79e8b767ea36700` was published after GitHub QA and Pages deployment passed. The goal of making every listed channel playable was not achieved.

- Fresh actual-app baseline: all 57 published entries selected. Twenty-two HLS transports and the Hamburg 1 embed advanced; Tennis Channel International failed Chrome's manifest/CORS path; 33 entries remained unsupported. This was a real new source failure, despite the v0.15 dated pass.
- Root cause for Tennis: the old Amagi/Rakuten master returned a manifest to a network client but omitted `Access-Control-Allow-Origin`. Its replacement public LG international FAST master returned 200 for master, 1080p media playlist and segment with compatible CORS. The actual PWA showed tennis at 1920×1080 after about four seconds and sustained advancing video/audio for 15 seconds.
- New Billiard TV owner-published HLS: actual app startup about 4.8 seconds, 1920×1080, sustained advancing video/audio for 15 seconds and branded billiards instruction visibly inspected.
- New FloHockey 24/7 official YouTube embed `9aMu8HuYpRk`: actual hockey game inspected after preroll advertising and a station break. Auto initially selected 480p; manually selecting 1080p sustained video/audio for 15 seconds. Neither advertising nor an iframe load was counted as proof of hockey programming. This is selected live/delayed games and replays, not complete NHL access.
- Final local [per-channel audit](CHANNEL_AUDIT_2026-10-23.md), completed 23 October at 00:32:59 Europe/Paris (`2026-10-22T22:32:59.298Z`): all 59 catalogue entries selected; 24/24 HLS transports sustained the ten-second gate, two official embeds advanced non-advertising video, 33 unsupported entries stayed honest, and unstable transports/audit failures/browser errors were all zero. Seventeen HLS samples rendered 1080p, six rendered 720p and QVC rendered 540p. An unsupported-state pass is not a channel-playback pass.
- Candidate HLS quality ceilings: 17 at 1080p, six at 720p (ALEX, hr, Teledeporte, FIFA+, tagesschau24, NRWision), QVC at 540p. Both official embeds sustained 1080p through YouTube's quality settings. Hamburg 1's new 1920×1080 sample showed a branded interview, separate from advertising, and advanced for five seconds after the YouTube quality preference persisted from the FloHockey test. Earlier 480p Auto samples were not source ceilings.
- Picture audit of the 22 existing working HLS transports: 18 actual programmes and four broadcaster rights notices, on hr, BR Nord, BR Süd and ARD-alpha. Das Erste showed its programme. The repaired Tennis and added Billiard samples increase this window to 20 actual HLS programmes and four rights notices. These are dated programme observations, independent of transport availability.
- Candidate player correction: HD-preferred startup retains per-channel automatic ceilings, then permits bitrate adaptation instead of keeping a permanent manual quality lock. Explicit manual choices remain available. At a 1.76 Mbps throttle, video adapted from 1080p to 360p and advanced 37.62 seconds over a 40-second sample, with a brief rebuffer during adaptation. After restoring the network it advanced 10.02 seconds over ten seconds; the result does not promise zero buffering.
- ARD's initial short 3.5-second candidate audit sample briefly appeared unstable. A focused follow-up sustained 25 seconds of continuous video while adapting 1080→540→720→1080, with no errors. The final full-catalogue audit used a three-second warmup and ten-second HLS stability interval and passed ARD along with all other configured HLS transports.
- Syntax, deterministic QA/smoke and diff checks passed. All 28 retained HLS URLs passed manifest/media-playlist/segment probes. The 390×844 mobile Sports Hub showed nine direct cards with decoded logos and zero horizontal overflow.
- New local logos and shell cache v17 cover the two new stations. Exact EPG mappings cover 54 of 59 candidate channels; Terra Mater WILD, FIFA+ FAST, Tennis Channel, Billiard TV and FloHockey retain empty schedules until exact IDs are verified.
- Broad research included Reddit/Famelack, current broadcaster pages and alternative providers. Famelack repeats geo-blocked broadcaster feeds and ANTIK operator/test playlists for the missing mainstream channels. ntv's own player declares DRM and restricts framing; its public media returned 403. ONE's hyphen hostname resolves but returned 403, while its officially published dot hostname fails DNS. No new supported integration for the 33 unsupported entries was established.
- Offline v17 app-shell reload passed. [GitHub PWA QA](https://github.com/Maxi1412/global-tv-hub/actions/runs/39866109234) and [Pages deployment](https://github.com/Maxi1412/global-tv-hub/actions/runs/39866108564) passed for implementation `4f5f18f798cb584287f75ddbc79e8b767ea36700`. Its retained exact deployed audit completed at `2026-10-22T22:44:32.088Z`: 24 HLS transports and two official embeds advanced, 33 entries stayed unavailable, and unstable transports/audit failures were zero. Ten console errors were YouTube advertising requests, not ten channel failures. Public-file hashes and the mobile/offline checks passed in that dated release window.

## v0.15.0 free FAST sports expansion (22 October 2026)

- Reviewed the supplied platform research and rejected device-only catalogues, provider login pages, customer/test retransmissions, protected subscription playback and private restreams as direct PWA sources.
- Added two partner-hosted free FAST sources with open browser delivery: FIFA+ German FAST through Wurl and Tennis Channel International through Amagi/Rakuten. Samsung's current German channel list independently identifies both brands in its free sports catalogue.
- Before integration, both sources returned HLS manifests, media playlists and media bytes; `ffprobe` decoded H.264/AAC; Chrome decoded audio and 1280×720 video; FIFA+ visibly showed a football match replay and Tennis Channel showed branded moving programming.
- Full final local browser audit: 57/57 catalogue entries resolved correctly — 23 advancing HLS transports, one advancing official embed, 33 honest unavailable states, zero unstable transports, zero audit failures and zero browser errors.
- Quality result: 15 HLS channels at 1920×1080, seven at 1280×720 and QVC at 960×540. The two new FAST channels are accurately labelled `720p source maximum`, not invented Full HD.
- During the first expanded pass, NRWision's 1080p rendition timed out twice even though its manifest/segments answered. Capping it to 720p restored stable browser playback; the final full audit passed it at 1280×720 with audio.
- Spain network-path audit: 27/27 retained HLS URLs returned a root manifest, selected media playlist and segment sample; 20 advertised a 1080p rendition. This remains transport support, not visible-programme proof.
- Programme snapshot regenerated: 57 catalogue keys, 54 with exact listings and 3,262 current/upcoming programme records. The new FAST feeds are explicitly unmatched instead of borrowing another channel's schedule.
- Sports-specific playback audit: all seven in-app sports channels advanced with decoded dimensions and no failures; four rendered 1920×1080 and Teledeporte/FIFA+/Tennis Channel rendered 1280×720.
- Sports UI audit: all 33 provider-only cards kept the viewport at the top and displayed their own heading/status; the `Play in app` filter returned seven cards; the 390×844 mobile view had no horizontal overflow.
- Implementation commit `bdc6795fcd165ba6ebab93077e551727e8d15b1c`: GitHub PWA QA PASS — https://github.com/Maxi1412/global-tv-hub/actions/runs/39788315271 ; Pages deployment PASS — https://github.com/Maxi1412/global-tv-hub/actions/runs/39788315100 .
- Exact published Pages audit: 23/23 HLS transports advanced with audio, the Hamburg 1 inner video advanced at 854×480, 33 unavailable entries stayed honest, and there were zero unstable transports or audit failures. The only console entry was YouTube's own non-fatal `compute-pressure` permissions-policy warning inside its cross-origin embed; no app JavaScript error occurred.

## v0.14.1 alternate-source recheck (22 October 2026)

- Re-ran `tests/browser-full-playback-audit.js` against the published Pages build after the request to use third-party alternatives. Result: 55/55 catalogue entries resolved correctly, with 21 advancing HLS transports, one advancing official Hamburg 1 embed, 33 honest unavailable states, zero unstable configured transports, zero audit failures and zero browser errors.
- The HLS quality matrix was unchanged: 16 transports decoded at 1920×1080 and five decoded below Full HD because of their real source ceilings. This confirms that the currently configured group was not the reported failure group during this test window.
- Rechecked the current public `iptv-org` Germany list for ZDF, 3sat, ARTE, phoenix, RTL, VOX, RTLZWEI, n-tv, ProSieben-family and other missing entries. The broadcaster CDN entries remain explicitly geo-blocked; other tempting entries were private IP restreams or ANTIK test playlists.
- ANTIK's own documentation describes ANTIK TV as a customer retransmission service supplied under a subscription/contract. A reachable ANTIK test playlist is therefore not an authorised public feed for redistribution by this PWA and was not added.
- Zattoo Free cannot be used abroad. Paid Zattoo EU portability requires an eligible account and still restricts RTL/ProSiebenSat.1 channels on some web/mobile packages. waipu.tv and MagentaTV similarly require an eligible German-resident account and provider-controlled playback; Joyn Free live TV remains Germany-only. None of these consumer services grants a reusable stream or iframe permission to this GitHub Pages origin.
- No source was changed in this pass. Doing so solely because an exposed playlist currently answers would convert a verified provider/territory restriction into an unauthorised and fragile restream, not a reliable repair.

## v0.14.1 deployed visible-programme audit (21 October 2026)

- Reproduced the user's report in the real Windows Chrome app. Das Erste decoded 1920×1080 with audio on both configured official feeds, but the actual picture was ARD's blue “not available for legal reasons” slate. The previous automated success label was therefore false for programme availability.
- Opened ZDF, ProSieben and SAT.1 through the deployed PWA on the PC. ZDF correctly had no player; ProSieben and SAT.1 also had no authorised in-app integration.
- Opened Joyn's own ProSieben and SAT.1 pages from the same Spain network. ProSieben's consumer player displayed `CODE: GEO_BLOCKED` / “not available in your country.” SAT.1 created no video element and the Joyn entitlement-token request returned HTTP 400.
- Response-header check: Joyn restricts `frame-ancestors` to Joyn-controlled domains; ZDF sends `X-Frame-Options: SAMEORIGIN`. A working consumer website is therefore not an embeddable PWA source.
- Visible-content capture: 21/21 configured HLS channels produced two frames 2.5 seconds apart after stable startup. Human review found 20 real programme pictures and one programme blackout (Das Erste). The five direct sports channels all showed actual sports/motoring content in the captured frames.
- Revised full 55-entry candidate audit: 21 transport confirmations, one advancing official embed, 33 honest unavailable states, zero failures and zero browser errors. Sixteen HLS transports were 1080p, four were 720p and QVC was 540p; resolution does not override rights status.
- Exact deployed v0.14.0 rerun at 22:22 local time: 21/21 HLS transports advanced with audio, the official Hamburg 1 embed advanced, 33 unavailable entries exposed no false playback controls, and browser/audit failures remained zero. The new two-frame set showed 19 actual programme pictures; Das Erste was now showing its real 1080p programme while BR Fernsehen Nord and Süd showed BR's official legal-rights slate.
- Manual Windows Chrome checks on the published build agreed with the automation: Das Erste and Deutsche Welle showed real 1920×1080 pictures; ZDF remained unavailable in Spain; ProSieben reported Joyn `CODE: GEO_BLOCKED`; SAT.1's official Joyn entitlement path remained unavailable.
- Final v0.14.1 local mobile regression at 390×844: all 55 entries passed the same channel-by-channel gate (21 HLS transports, one advancing official embed, 33 honest unavailable states, zero failures and zero browser errors); document width equalled the 390px viewport.
- Implementation parent `8a2f7ae16239e41716cc17f7199715e336ea2d0f`: GitHub Actions PWA QA PASS — https://github.com/Maxi1412/global-tv-hub/actions/runs/39668439518 ; GitHub Pages deployment PASS — https://github.com/Maxi1412/global-tv-hub/actions/runs/39668437021 .
- `node --check app.js`, `node --check data.js`, `node tests/smoke.cjs` and `git diff --check`: PASS before deployment.
- The UI now distinguishes `Signal decoded`, `Programme blocked`, `Unavailable from Spain` and `No in-app player`. An older locally cached `Playback confirmed` result is explicitly downgraded to “Previously decoded · picture was not certified.” The viewer action is labelled `Report rights slate`, avoiding a false claim that every currently visible picture is blocked.

## v0.13.0 full channel playback and status audit (21 October 2026)

- Reproduced the reported installed/mobile failure on the exact v0.12 Pages app: loading `#live` directly left Das Erste on “Preparing in-app source” for more than 22 seconds with a 0×0 inactive video. Selecting Das Erste then produced 1920×1080 advancing playback in 3.03 seconds. Root cause: the initial hash route rendered the player but did not call the click-triggered playback path.
- v0.13 removes the false pending state. A direct `#live` load says `Ready · press Play to test this source on this device`; tapping a configured catalogue channel still initiates playback immediately.
- Corrected the header from the ambiguous `55 channels · 22 in-app sources` to `55 listed · 21 HLS + 1 official embed`.
- Full Android-Chrome-emulation audit opened all 55 channels through the actual Live TV UI on an ES network: 21 HLS playback confirmations, one official embed playback confirmation, 33 honest unavailable states, zero audit/UI failures and zero browser console/page errors.
- HLS proof required a successful app confirmation plus decoded dimensions, non-paused ready state, buffer and at least 2.5 seconds of advance during a separate 3.5-second stability sample. All 21 advanced approximately 3.5 seconds and exposed increasing audio-decoder bytes.
- Quality result: 16 HLS channels rendered 1920×1080; ALEX, hr, Teledeporte and tagesschau24 rendered 1280×720; QVC rendered 960×540. All five sports HLS channels passed: More Than Sports TV, Motorvision, World of Freesports and Red Bull TV at 1080p, Teledeporte at 720p.
- Observed HLS startup confirmations ranged from approximately 2.1 to 9.3 seconds in the full candidate pass. This is a short join-time sample, not an SLA.
- Hamburg 1 was not counted merely because its iframe loaded. The official YouTube frame's inner video advanced 3.52 seconds, reported 854×480, ready state 4, not paused and audio enabled.
- Every one of the 33 entries without a configured browser player exposed zero playback/retry controls and kept the HLS video inactive. This includes the ZDF family, ARTE/DF1/private German channels and protected Sky/Eurosport/DAZN/SPORT1 entries.
- A repeatable audit lives in `tests/browser-full-playback-audit.js`; deterministic syntax, smoke, QA and diff checks remain required before deployment.
- Network-path regression after the browser pass: 25/25 retained HLS URLs returned a root manifest, selected media playlist and capped segment sample from Elche, Spain; 20 advertised a 1080p rendition. This is supporting transport evidence, not a replacement for playback.
- Scope: these are short playback samples from the dated ES test window. They do not guarantee future CDN uptime, every ISP/device, long-run buffering performance or that a rights-restricted programme will remain viewable.

## v0.12.0 programme-guide audit (21 October 2026)

- XMLTV generation: 55/55 catalogue keys, 54 channels with exact real listings, 3,184 current/upcoming programme records in the compact rolling window and one explicit unmatched channel (Terra Mater WILD).
- The player view now renders programme data directly beneath the video; Today, Tomorrow and day-after controls update only the schedule panel and do not restart playback.
- The full Guide route shows now/next listings and category filters. Browser times are derived from ISO instants and shown in the viewer's local timezone.
- Premium, blocked and unavailable channel listings remain visually separate from playback capability; no guide record creates or unlocks a stream.
- The approved dark dashboard, existing playback sources, favourites, custom streams and local storage keys are preserved.
- `node --check` for app/data/service worker/EPG updater, `node tests/smoke.cjs`, `node tests/qa.cjs` and `git diff --check`: PASS.
- Desktop 1280×720: current programme loaded, Tomorrow switched to 14 following programmes, document width equalled viewport width and the console reported zero errors or warnings.
- Mobile 390×844: schedule remained visible beneath the player, its width matched the stage (364px), 24-hour times rendered correctly and horizontal overflow was zero.
- Full Guide on mobile: 55 rows, 54 with current-day programmes and one honest empty state; Tomorrow produced real listings for 53 channels and zero horizontal overflow.
- Published implementation commit: `65edc2c732aec31e0176a22765512b9cb9c473ae`.
- GitHub Actions PWA QA: PASS — https://github.com/Maxi1412/global-tv-hub/actions/runs/39610304485
- GitHub Pages build/deployment: PASS — https://github.com/Maxi1412/global-tv-hub/actions/runs/39610303875
- Exact deployed 390×844 player: v0.12.0 loaded real Das Erste current/next data; Tomorrow rendered 14 programmes, schedule width matched the 364px player stage and the 390px document had zero horizontal overflow.
- Exact deployed full Guide: 55 rows rendered; 54 contained current-day data and 53 contained next-day data. Today/Tomorrow navigation worked and the browser console reported zero errors or warnings.

## v0.11.0 channel-logo audit (21 October 2026)

- Every one of the 55 fixed catalogue channels has a local PNG logo and deterministic existence coverage in `tests/smoke.cjs`.
- Local HTTP/browser load: all 51 unique logo files returned successfully; shared network marks cover the remaining regional/language variants.
- Mobile 390×844 Home and Live TV: all visible logos decoded, channel list reported 55/55 logo elements, document overflow was zero and the console reported zero errors or warnings.
- Desktop 1440×900 Home: six featured broadcaster marks decoded at their stored native dimensions with zero broken images and zero horizontal overflow.
- Text fallback remains available for custom M3U channels or a future failed image decode.
- The approved dark dashboard, source status badges and playback behaviour remained intact; the release cache is `global-tv-hub-shell-v11`.
- Post-change ES network regression: 25/25 retained HLS paths returned a root manifest, media playlist and segment sample.
- GitHub Actions PWA QA: PASS — https://github.com/Maxi1412/global-tv-hub/actions/runs/39563456219
- GitHub Pages build/deployment: PASS — https://github.com/Maxi1412/global-tv-hub/actions/runs/39563454331
- Exact deployed v0.11 app: 55/55 Live TV logo images loaded with non-zero native dimensions; zero fallback/broken images, zero mobile horizontal overflow and zero console errors or warnings.

## v0.10.0 sports interaction and playback audit (21 October 2026)

- `node --check app.js`, `node --check data.js`, `node tests/smoke.cjs`, `node tests/qa.cjs` and `git diff --check`: PASS.
- Sports card browser audit: 33 provider-only cards clicked; zero forced-scroll failures, missing headings or missing access statuses.
- Sports filters: Play in app (5), Basketball (2), Ice Hockey (2), Golf (2), Cricket (1), Rugby (1), Handball (1), American Football (1) and Athletics (1): PASS.
- Mobile 390×844 Sports Hub: 390px document width, no horizontal overflow.
- Five direct sports channels: 5/5 decoded and advanced. Four rendered 1920×1080; Teledeporte rendered 1280×720. Startup confirmation was approximately 2.9–4.1 seconds in this short local Spain pass.
- Remaining direct HLS regression: 16/16 decoded and advanced. Twelve rendered 1920×1080, ALEX/hr/tagesschau24 rendered 1280×720, and QVC rendered 960×540.
- Network path audit: 25/25 root manifests, media playlists and segment samples passed; 20 URLs advertised a 1080p rendition.
- Browser scripts are retained in `tests/browser-sports-audit.js`, `tests/browser-sports-playback.js`, `tests/browser-channel-regression.js` and `tests/browser-embed-audit.js` for repeatable local or deployed verification.
- GitHub Actions PWA QA: PASS — https://github.com/Maxi1412/global-tv-hub/actions/runs/39560452576
- GitHub Pages build/deployment: PASS — https://github.com/Maxi1412/global-tv-hub/actions/runs/39560451626
- Exact deployed app: 33/33 provider cards passed the no-scroll/distinct-status audit; 5/5 sports HLS and 16/16 other HLS channels advanced at the documented resolutions. Hamburg 1's official YouTube frame loaded in-app. Mobile 390×844 remained overflow-free.

## v0.9.0 Full HD and platform audit (21 October 2026)

### Channel-by-channel playback result

- Re-ran all 25 retained HLS URLs from an ES network: 25 root manifests, 25 media playlists and 25 sampled segment paths passed.
- Exercised every one of the 21 configured HLS channels in Chrome, forced the highest stable rendition, verified non-zero decoded dimensions, advancing time, ready state and no media error, and captured/visually inspected a frame from every channel.
- The frame contact sheet matched the expected station/programme identities; this was real moving video, not a poster or transient `playing` event.
- 16 channels decoded at 1920×1080: Dokusat, BR Nord, Terra Mater WILD, Red Bull TV, More Than Sports TV, Motorvision, World of Freesports, Das Erste, KiKA, NDR International, WDR, NRWision, DW English, DW Español, ARD-alpha and BR Süd.
- Four channels have a verified 1280×720 ceiling: ALEX Berlin (its advertised 1080p rendition stalled), hr-fernsehen, Teledeporte and tagesschau24. QVC's source ceiling is 960×540. Hamburg 1's official YouTube live player decoded at 854×480.
- ARD and hr showed actual programming in this pass. Earlier rights slates remain valid evidence that restricted programmes can replace the picture at another time.
- All 33 catalogue entries without an in-app source were clicked. None exposed a retry control or pretended to play; each remained inside the PWA with an unavailable-source explanation.

### v0.9 player regression

- The HLS player now selects the highest stable rendition up to 1080p before confirming playback. It no longer caps quality to the compact dashboard player's CSS size.
- A per-channel ceiling prevents ALEX's broken 1080p rendition from replacing reliable 720p playback. Auto remains in the quality menu.
- Post-change local browser regression confirmed all 21 HLS channels again: 16 at 1080p, four at 720p and QVC at 540p.
- Approved layout and all three design references remain unchanged.

### Lawful platform/source research

- Joyn and Zattoo are legitimate German platforms, but require their own accounts/territories and expose no licensed static-PWA playback integration.
- FIFA+ on DAZN is a useful free football selection after registration; it is not a general substitute for premium football rights. DAZN's current Spain terms prohibit framing without consent.
- Complete Formula 1 coverage in Spain is DAZN-controlled through 2030. Sky/WOW, Sky Sports/NOW and RTL's selected German free-TV races do not provide an authorised feed for this project.
- Official phoenix, ONE, MDR, rbb, SWR and Radio Bremen HLS sources were individually extracted from their broadcaster pages and returned HTTP 403 from Spain; they were not added.
- No suitable licensed cross-origin EPG was verified, so no programme titles or fixtures were fabricated.

### v0.9 deployed Pages verification

- Published implementation commit: `ec3c4843d82d198649fdf8a45ab923333af19476`.
- GitHub Actions PWA QA completed successfully: https://github.com/Maxi1412/global-tv-hub/actions/runs/39514584540
- GitHub Pages build and deployment completed successfully: https://github.com/Maxi1412/global-tv-hub/actions/runs/39514584773
- The exact public build exposed v0.9.0 and the Full-HD-first selection logic.
- All 21 HLS channels reached `Playback confirmed` with advancing time, non-zero decoded dimensions and no media error: 16 at 1920×1080, four at 1280×720 and QVC at 960×540.
- Hamburg 1's official YouTube live video advanced at 854×480 inside the PWA. ZDF remained correctly unavailable with no retry control, iframe or video URL.
- At 390×844, the deployed Guide had no horizontal overflow. The `global-tv-hub-shell-v9` cache populated and reloaded the complete app shell offline.

## v0.8.0 Spain browser playback pass (18 October 2026)

### Environment and scope

- Exact live baseline tested first: `https://maxi1412.github.io/global-tv-hub/` at `16ef64bac6a4ca556c7d1868b2689d934a479c83`.
- Test machine network exit independently returned country code `ES`.
- Browser: Chrome on Windows through Playwright; every configured HLS channel was selected in the live PWA, media state was inspected and a player-frame screenshot was captured.
- Samples were approximately 9–18 seconds. “Moving video” means non-zero dimensions, advancing `currentTime`, no final media error, and a visually inspected frame. It does not establish long-run stability, audible sound, future uptime or rights clearance.
- The three approved design-reference PNGs were inspected and remain unmodified.

### Baseline defect reproduced

Chromium reported native HLS support as `maybe`, so v0.7.1 bypassed HLS.js. DW Español, NDR International, tagesschau24, hr, ALEX Berlin and Teledeporte briefly fired `playing`, then stopped at 0:00 with `DEMUXER_ERROR_COULD_NOT_PARSE`; the app incorrectly retained “Video signal connected.” Motorvision also failed in the built-in route despite a valid manifest.

Forcing the exact same seven URLs through HLS.js produced advancing, visually confirmed video. v0.8 therefore prefers HLS.js whenever supported, falls back to native HLS only when necessary, and waits for at least 1.5 seconds of advancing decoded video before storing success. Later video errors now trigger fallback instead of being ignored after the first `playing` event.

### v0.8 local-build regression result

- All 21 retained HLS channels reached `Playback confirmed` in the repaired app with advancing video and non-zero decoded dimensions.
- Hamburg 1's official YouTube live embed played inside the existing dashboard at 854×480; the obsolete HLS endpoint was removed.
- ARD and hr transported video but showed official programme-rights slates during the visual sample. They are classified as `programme-blackout`, not viewable programming.
- ZDF, 3sat, ZDFinfo and ZDFneo returned 403/ORB from Spain. ZDF's own help states its 24/7 channel streams are Germany-only. Their automatic sources were removed.
- ARTE direct endpoints returned 403/ORB and the official ARTE embed explicitly reported that the current programme was unavailable in the country. Its unstable direct attempts were removed.
- DF1's former hostname no longer resolved. The current `live_stream` URL published by DF1's own site returned a CloudFront country-block message in Spain, so no replacement was presented as playable.
- Premium RTL+/Joyn/Sky/WOW/DAZN/Eurosport channels still have no licensed third-party playback integration in this static PWA. They remain unavailable in app rather than being backed by pirate feeds.

### Spain network-path audit after source cleanup

`AUDIT_REGION='Spain (ES) network, local machine; NOT visual playback' node tests/probe-sources.cjs`

- 25 public HLS URLs checked across 21 channels.
- 25 valid root manifests.
- 25 valid media-playlist paths and successful 32 KiB media-segment samples.
- Advertised maximum resolution was recorded separately from rendered browser resolution.
- The probe does not claim actual playback, sound, programme availability or rights; those claims require the browser evidence above.

### Deterministic QA

- `node --check app.js`, `data.js`, `sw.js`, and `tests/probe-sources.cjs`: PASS.
- `node tests/smoke.cjs`: PASS.
- Smoke coverage now includes HLS.js-first selection, advancing-video confirmation, Spain source metadata, the official Hamburg 1 embed, and the absence of retry controls for known blocked DF1/ZDF sources.
- Approved visual design remains intact; changes are limited to player behavior, factual source labels, the embedded video surface, and documentation.
- Responsive browser QA passed at 390×844 for the Guide with published source status visible and no console errors.
- Desktop 1440×900 QA confirmed the official Hamburg 1 player inside the existing dashboard frame.
- Offline reload returned the complete app shell from service-worker cache; live television correctly remains network-dependent.

See `SOURCES.md` for the channel-by-channel matrix.

### v0.8 deployed Pages verification (21 October 2026)

- Published implementation commit: `12e33b5ca9470fc090669fea47ec74585f9d7e15`.
- GitHub Actions PWA QA completed successfully: https://github.com/Maxi1412/global-tv-hub/actions/runs/39510956085
- GitHub Pages build and deployment completed successfully: https://github.com/Maxi1412/global-tv-hub/actions/runs/39510955441
- The exact public app returned HTTP 200 and exposed v0.8.0, the advancing-playback confirmation code and the Spain source audit.
- All 21 retained HLS channels reached `Playback confirmed` on the deployed site with advancing time, non-zero decoded dimensions and no final media error. Short confirmation times were approximately 2.2–6.5 seconds.
- Hamburg 1's official YouTube player loaded inside the deployed PWA. ZDF showed `Unavailable from Spain` with no retry control.
- The deployed Guide at 390×844 showed channel health, had no horizontal overflow and produced no browser console errors. Two benign warnings came from iframe compatibility/browser graphics handling.

## v0.7.1 live-manifest audit (17 October 2026)
GitHub-hosted audit of 34 public HLS candidate endpoints: 25 returned a syntactically valid HLS manifest, 9 failed. This check occurred from a GitHub Actions runner, not a phone in Spain, and does NOT guarantee playable images or any broadcasting rights. Failure examples: Motorvision's Rakuten fallback returned HTTP 400 and is removed; DF1 and Hamburg1 had network/region errors; ZDF, ZDFinfo, ZDFneo, 3sat and ARTE returned HTTP 403 from the US test runner, consistent with possible geographic restrictions. Do not assume these streams have failed in Spain without on-device testing.

Fixes: Mobile Live TV now shows channels immediately beneath playback instead of the nonfunctional programme placeholder list. A Direct feeds filter makes it easy to find channel entries with configured sources. The Programme Guide remains available as a separate tab. The remaining raw HLS candidates require Spanish playback testing; no paid channel is represented as a free working feed.

GitHub Actions audit: https://github.com/Maxi1412/global-tv-hub/actions/runs/39066994621

# QA update — Global TV Hub v0.3, 17 October 2026

- `node --check` for all JavaScript: PASS.
- `node tests/smoke.cjs`: PASS, 28 channel entries, six unverified HLS candidates, new official Sky/Eurosport entries and manifest-based quality menu.
- Chromium automation attempted through local HTTP and file URL. Both failed before page load with `ERR_BLOCKED_BY_ADMINISTRATOR` in this execution environment. **No browser visual test or device playback is claimed.**
- Sky Deutschland confirms Sky Sport 1 HD, 2 HD and F1 HD exist, subscription required.
- NOW UK confirms Sky Sports services and that Full HD depends on plan/device; access from Spain is not verified and may be refused.
- Official F1 rights for Spain through 2030: DAZN/F1 joint announcement, September 8, 2026.
- HLS source URLs are old candidates, not verified broadcasting rights, resolution or real-time operation. No fictitious live indicators or EPG fixtures.
- Remaining: actual browser QA, GitHub Pages deployment verification, Spain playback checks, HD bitrate/manifest resolution auditing, supported EPG source, licences for embedded pay TV.

# Global TV Hub — QA and improvement report

**Build:** v0.2 | **Date:** 2026-10-17 | **Status:** functional source-code prototype; deployment / broadcast access pending

## Confirmed locally
- `node --check app.js`, `data.js`, `sw.js` — PASS.
- `node tests/smoke.cjs` — PASS: 19 stations, six direct HLS **candidates**, unique catalogue IDs, 7 navigation routes, direct-player vs official-link differentiation, News and football filters, free Sportschau link, search transition, Settings button, external URL sanity and first-party-only cache behaviour.
- Verified linked artwork assets exist in the project.
- `.nojekyll` and dependency-free GitHub Actions test workflow added for repository-based QA.
- Original three user-approved design images remain unmodified under `design-reference/`.

## Bugs corrected in the QA improvement loop
1. Settings not reachable from mobile navigation: add Settings button in mobile topbar.
2. Search from Live TV did not stop playback: stop active media before replacing player view.
3. Clear-history command left current UI unchanged: render after clearing.
4. Failed network fetch of HLS.js could prevent retries: reset cached promise on failure.
5. Corrupt/non-array localStorage values could break app startup: validate saved collections.
6. Cache-first service worker could pin outdated UI after GitHub commits: network-first same-origin resources with offline fallback.

## External sources added or corrected
- ARD Das Erste live: https://www.ardmediathek.de/LIVE
- tagesschau24: https://www.ardmediathek.de/tagesschau24/live/Y3JpZDovL2Rhc2Vyc3RlLmRlL3RhZ2Vzc2NoYXUvbGl2ZXN0cmVhbQ
- phoenix: https://www.ardmediathek.de/live/phoenix/Y3JpZDovL3dkci5kZS9CZWl0cmFnLTE3YTg4ZDdmLWI5NTAtNDcyNy05M2E0LWE3NzI3YjkxNjVkZQ
- ONE: https://www.ardmediathek.de/live/one/Y3JpZDovL3dkci5kZS9CZWl0cmFnLTkxOWU4MzNlLWYxYTktNDdmYi1iNmYwLTNmMTllNjVkMDBkMQ
- KiKA: https://www.ardmediathek.de/live/kika/Y3JpZDovL2tpa2EuZGUvTGl2ZXN0cmVhbS1LaUth
- ARD Sportschau: https://www.ardmediathek.de/sport
- ZDF: https://www.zdf.de/live-tv

These are **official viewing pages verified via public search**, not proof that video works embedded or from Spain. No new unlicensed HLS URLs were added.

## Unverified / next QA gates
- Visual screenshots and responsive layout across real phone/tablet/desktop: Chromium headless in this runtime timed out. No visual pass claim.
- Browser PWA install, offline reload and update behaviour in a real HTTPS deployment: not yet validated.
- Real HLS playback, CORS/DRM, regional rights and performance from user's actual connection in Spain: not validated.
- Official broadcaster pages' account requirements and paywalls can change without notice.
- No live match schedule, EPG, account sync or server persistence has been connected yet.
- `Maxi1412/global-tv-hub` repository must be created and GitHub Pages configured; no URL is live as part of this report.


## v0.4 playback regression checks

- Node smoke tests: routes, channel selection, no outgoing channel-watch buttons, per-channel source form, sports in-app navigation, quality picker, source catalog and cache.
- PWA cannot confirm actual CDN video playback from the container: outgoing HTTP/DNS are unavailable.
- Free streams can still be blocked by a browser's CORS policy, carrier filters, broadcast rights, or disconnected origin. User network QA is necessary.

## v0.5 QA (17 October 2026)

- `node --check app.js`, `node --check data.js`, `node --check sw.js`: pass.
- `node tests/smoke.cjs`: pass; covers sports free/subscription filters, channel mapping, app navigation, private HLS setup, diagnostics and source transparency.
- Headless Chromium: desktop 1440x900 and mobile 390x844 smoke tests passed by exercising Sports filters, Sky F1 source handling and Live TV routes. Screenshot output inspected. Browser test used an inlined static shell because local network/file navigation was administratively blocked.
- Limitations: No live HLS feed was verified in the user's Spain browser; no provider DRM license, streaming subscription or international rights were acquired; public HLS candidates remain unverified.

