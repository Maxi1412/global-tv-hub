# Global TV Hub changelog

## v0.17.23 — 2026-12-08

- Added country sections for Spain, the UK, Ireland, and US TV & Movies. National broadcasters are listed first, with regional and themed stations visibly separated.
- Added 68 channels: 33 Spanish, 15 UK, two Irish community channels in their official players, and 18 US. Direct streams were tested with normal Play; two official Irish embeds were checked on the broadcaster pages.
- Added 27 exact Spanish guide matches. No unverified flagship feed or fabricated programme listing was added. See the [international playback audit](PLAYBACK_AUDIT_2026-12-08-INTERNATIONAL.md). Shell cache v41.

## v0.17.22 — 2026-12-08

- Added regional shortcuts on Home and matching filters on TV Channels, the live sidebar and the guide.
- Added 18 direct-play stations, including Spanish public and regional TV, Ireland’s TG4, UK and English-language news, US news and film channels, RTLup, and Kabel Eins Doku.
- Das Erste now starts with the picture-checked public feed listed by 2ix2. ARD’s official international feed is a backup and can still show programme-specific rights notices. The broadcasts are not guaranteed and presence in a third-party player does not establish licensing.
- Added exact guide matches for five Spanish stations; unconfirmed guides remain blank. Offline shell v40. Existing favourites, Sports and Cast behavior are retained.

## v0.17.18 — 2026-12-06

- Rechecked the lineup through normal Play, repaired available German sources, and removed channels and provider-only cards that could not play in the app.
- Added international cricket, rugby, golf, football, ice hockey, college sports, combat and tennis feeds. Sports categories now contain direct-play cards only.
- Existing matched programme guides and on-device favourites are retained; unmatched guides stay blank. See the [lineup audit](PLAYBACK_AUDIT_2026-12-06-LINEUP.md). Shell cache v36.

## v0.17.17 — 2026-12-06

- Recheck normal playback across all 75 catalogue channels and publish the [channel-by-channel audit](PLAYBACK_AUDIT_2026-12-06.md).
- Show the same verification badge and measured resolution in TV and Sports, and show current pixel dimensions alongside the live player.
- Keep prior same-feed programme checks available when a new sample catches only a break. Rights notices, unchecked embeds, and listings without an in-app feed stay distinct. Shell cache v35.

## v0.17.16 — 2026-12-05

- Fetch the newest public programme guide snapshot from the same GitHub repository on the published app. A scheduled guide update no longer has to wait for a website rebuild to reach viewers.
- Keep the bundled guide for offline use and do not replace newer listings with an older response. Shell cache v34.

## v0.17.15 — 2026-12-05

- Give the FIFA+ (Spain) and PGA TOUR cards distinct action artwork and align all Home sports cards.
- Correct the German Nickelodeon guide to its combined Nick / Comedy Central +1 schedule and show “Up next” across midnight.
- Add exact schedule sources for both FIFA+ feeds, PGA TOUR, Rally.TV FAST+ and beIN SPORTS XTRA en Español. Remove the per-day programme limit that hid later broadcasts.
- See the [complete programme guide audit](PROGRAMME_GUIDE_AUDIT_2026-12-05.md). Shell cache v33.

## v0.17.14 — 2026-12-05

- Give PGA TOUR a golf-photo card and all 16 recent channel additions their authentic local logo assets. The new artwork is cached with the rest of the app shell.
- Restore NRWision through its official 720p stream, with an official 360p fallback. Updated the channel’s latest playback record after picture, motion and audio passed in the mobile browser.
- Recheck ARD-alpha and the missing sports feeds. No exact working replacement was verified for the broadcaster’s ARD-alpha rights slate or for the disconnected Sky, Eurosport or DAZN F1 channels. No proxy or unrelated substitute. [See the focused recheck](PLAYBACK_RECHECK_2026-12-05.md).

## v0.17.13 — 2026-12-05

- Separate **TV Channels** and **Sports** navigation. The shared in-app player, local favourites and custom feeds are unchanged.
- Expand German entertainment and free sports with exact linear streams, including SUPER RTL, NITRO, FIFA+ (Spain), PGA TOUR, Rally.TV FAST+ and beIN SPORTS XTRA en Español.
- Replace “Ready to test” with dated playback status and refresh the matched programme guide. Short playback checks distinguish actual programmes, rights notices and unverified transport. Shell cache v31.
- See [the channel-by-channel release audit](PLAYBACK_AUDIT_2026-12-05.md).

## v0.17.12 — 2026-12-05

- Connect DF1 Sport Deutschland through its Samsung TV Plus distribution, using one direct 1080p HLS source for both Live TV and Sports. Do not retry the old country-blocked broadcaster feed. Shell cache v30.

## v0.17.11 — 2026-12-05

- Move FloHockey 24/7 from the stalled YouTube embed to the 1080p FloSports FAST feed, using normal Play in the Sports tab. Replace the hr-fernsehen feed that was showing a rights slate with the screened 720p source. No built-in alternate feeds. Shell cache v29.

## v0.17.10 — 2026-12-05

- Fix cold-start failures: loading the playback engine no longer consumes the channel buffering deadline, and the first decoded picture has time to prove advancement. Both engine CDNs are time-bounded; post-start stalls remain detectable. Shell cache v28.
- Connect KiKA to the 720p replacement after the existing player showed a rights slate. Normal Play uses this single feed.

## v0.17.9 — 2026-12-05

- Restore normal in-app Play for 3sat, ZDFinfo, ZDFneo and ARTE with third-party streams verified at 720p. Connect both existing SPORT1 listings and the Sports card to the same 540p free-to-air feed. No built-in alternates or redirects; other channels and saved preferences are unchanged. Shell cache v27.

## v0.17.8 — 2026-12-05

- Restore normal in-app Play for RTLZWEI, ZDF, VOX and ntv using individually verified 576p HLS feeds from the linked 2ix2 pages. No iframe or built-in alternate; other channels and saved preferences are unchanged. Shell cache v26.

## v0.17.7 — 2026-12-05

- Connect German RTL to normal Play with the supplied 2ix2 page’s 576p HLS feed. No iframe or built-in alternate; other channels and saved preferences are unchanged. Shell cache v25.

## v0.17.6 — 2026-12-05

- Connect ProSieben to normal Play with the 1080p HLS feed from the supplied CXTv page. No iframe or built-in alternate; other channels and saved preferences are unchanged. Shell cache v24.

## v0.17.5 — 2026-12-05

- Connect SAT.1 to normal Play using the supplied 2ix2 page’s 576p HLS feed. The page is retained as source provenance, not loaded as an iframe. There is no built-in alternate; other channels and saved preferences are unchanged. Shell cache v23.

## v0.17.4 — 2026-12-05

- Fix stale installed-app releases: version the player and catalogue script URLs, bypass the browser HTTP cache for shell updates, and refresh a controlled page when a new worker takes over. The sole built-in Das Erste source remains the supplied 576p feed. Favourites and settings are preserved. Shell cache v22.

## v0.17.3 — 2026-12-05

- Make the supplied 576p Das Erste feed the catalogue channel’s only built-in playback source. Normal Play now opens it directly in the existing player, without an alternate-feed selection. No other channel or saved setting is changed. Shell cache v21.

## v0.17.2 — 2026-12-05

- Add the supplied 2ix2 Das Erste HLS source as the first alternate source. The broadcaster’s international HD stream remains the default. Select **Try another feed** to switch to the 576p feed in the existing player; the original page is retained as provenance, not framed. Operator authorisation was not independently verified. Bump the offline shell cache to v20 without changing user storage.

## v0.17.1 published — 2026-12-05

- Connect Kabel Eins through direct in-app HTTPS HLS discovered from the user's freeintertv page, retaining the source-page provenance instead of framing the site. Publish its actual single-rendition 1024×576 SD ceiling; operator ownership/rights-holder authorisation are unverified, so no official/licensed claim is made.
- Verify the actual configured local player, Kabel 1 watermark and Hawaii Five-0 pictures consistent with the current guide. The dated 103.9-second sample sustained audio/video with no dropped frames, post-start waiting or video errors; details are in [the main-channel audit](MAIN_CHANNEL_AUDIT_2026-12-05.md).
- Publish implementation `43ec962fc9831f176de356209880fcd52bf9ce06`, v0.17.1/cache v19, after [GitHub QA](https://github.com/Maxi1412/global-tv-hub/actions/runs/47531605624) and [Pages](https://github.com/Maxi1412/global-tv-hub/actions/runs/47531604723) passed; public-file hashes match the tested build. Counts: 59 entries, 25 HLS channels, two existing official embeds, 32 unconfigured. All 28 paths passed the limited 14:31 UTC probe, not a new full-59-channel playback audit. Fresh public native Kabel Eins playback showed its actual programme at 1024×576 after 1.409 seconds; see `QA_REPORT.md`/main audit. Preserve UI, storage/no-charge rules and earlier dated evidence. RTL/RTLZWEI/ZDF/Pro7 remain unconnected.

## v0.17.0 published — 2026-12-04

- Publish canonical implementation merge `824a11f2e19b992f8cd8b7bd4f1922560a9c3f7e`, containing feature commit `3175772594d2d126e1318839f0aa98b0de48f6e1` and non-destructively preserving automated EPG commit `3300ff9`. GitHub QA/Pages, exact public-file checks and the deployed full-catalogue browser-audit gate passed; completed evidence is below.
- 5 December follow-up: actual public Das Erste at `2026-12-05T08:12:19Z` showed real branded children's/family programming at 1920×1080, with 15.13 seconds of video advance and 242,179 additional audio-decoder bytes. Its preceding evening rights slate was programme-dependent, not a dead URL. ZDF, Pro7/ProSieben, RTL and RTLZWEI remain unconnected. Record the [main-channel audit](MAIN_CHANNEL_AUDIT_2026-12-05.md) without a new stream URL or core-player change. After explicit authorisation for provider contact and strictly no-charge agreements, send/verify information-only RTL International and Zattoo enquiries; the 10:04 +01:00 check found no replies. No account/agreement/subscription/activation/charge was created; charges remain prohibited.
- Test the user's CXTv Pro7 lead on 5 December: actual branded Family Guy at 1080p with advancing video/audio, then a failed normal iframe on the real PWA origin because CXTv sends SAMEORIGIN. Record the measured external-page sample, terms/integration findings and ANTIK delivery-origin lead without connecting extracted media or claiming Pro7 repaired.
- Re-test all 59 entries on the exact public app at `2026-12-04T22:09:10Z`: 24 HLS transports and two official embeds advanced, 33 unavailable entries stayed honest, and unstable transports/audit failures/browser console errors were all zero. HLS samples rendered 17 at 1080p, six at 720p and QVC at 540p; these are transport samples, not current visible-programme certification.
- Remove Teledeporte's dead c21 fallback after DNS failure; retain its passing main RTVE source and 27 candidate HLS paths. No new supported connections were found for the 33 unavailable entries.
- Fix Live TV filters replacing the playing media DOM. Preserve the same video/HLS/selected quality/official iframe across list updates; clean up prior HLS ownership on full-route rendering.
- Label persisted decoder diagnostics historical after reopening instead of claiming current success. Preserve the approved dashboard, storage keys, favourites and custom feeds; bump the candidate shell cache to v18.
- Add `tests/player-lifecycle.cjs`, required by smoke, and a real browser continuity regression. A focused Das Erste Chrome sample retained 1080p with 4.98 seconds of advance across filter/favourite/guide changes.
- Refresh the provider-directory name to Basketball TV (formerly Courtside 1891), preserving its stable ID, subscription status and non-playable integration boundary. Distinguish delivered HD resolution from native-HD original footage during the ongoing archival-sports picture review.
- Complete the candidate full audit at `2026-12-04T22:18:42Z`: 24 HLS transports/two official embeds/33 unsupported, zero unstable transports, zero audit failures and zero browser console errors. Short HLS windows recorded zero buffering events after warmup, not a long-duration guarantee. The run preceded cap removal and rendered 17 HLS samples at 1080p, six at 720p and QVC at 540p.
- Re-test ALEX and NRWision at 1080p for 30 seconds in manual mode and 15 seconds in Auto. Both remained ready with no errors; Auto startup was 5.22/6.61 seconds. ALEX had ten initial dropped frames then stabilized; NRWision had zero. Remove their outdated 720p caps; updated source/stability ceilings are 19×1080p, four×720p and QVC at 540p, supported by these supplemental tests rather than a rewritten full-run result.
- Pass all 27 retained paths with expanded media-timing/codec/frame-rate probes and add timing fixtures to smoke. Twenty date-timed paths had sampled edge ages at most 23.5 seconds, seven had no usable clocks, and no path had an end-of-playlist marker; do not treat these as end-to-end live-latency guarantees.
- Refresh primary-source research: ARTE's intended playback API reported `ES`, no streams and `ERROR_GEOLOCATION`; ONE/phoenix/ZDF-family/ARTE candidates remained 403; Joyn/ZDF/RTL+ still restrict external framing. Record glomex as a publisher-integration lead, not a new exact linear-channel connection, and tagesschau24's announced year-end retirement.
- Record the 4 December rights notices on Das Erste, hr, BR Nord, BR Süd and ARD-alpha separately from the fresh 5 December ARD programme. Dokusat's initial local branded advertising changed to a real branded programme in the later public sample; Hamburg 1 showed teleshopping. FIFA+'s local replay and later public station break are distinct observations. Canonical publication, exact public-file checks and deployed browser audit passed. Correct the historical v0.16 documentation to show its actual publication and retained deployed result.
- Reproduce FloHockey's privacy-host player becoming black at 60 seconds and staying black through 211 seconds. Changing only to the standard official YouTube embed restored actual Flo-branded ECHL hockey for 90 seconds, with 80.47 seconds of advance between 10–90-second measurements, increasing audio, ready state 4, unpaused and no errors at 480p Auto. Implement that host change without claiming the general cause is proved; the separate configured-app 1080p gate below also passed. The standard player uses normal YouTube privacy/cookie behaviour, with no account/token extraction, DRM or advertising bypass.

Candidate mobile/offline checks passed at `2026-12-04T22:26:02Z`: 390×844, nine direct sports cards, all 59 logos decoded, Tomorrow active with 59 guide rows, zero horizontal overflow, and cache v18 reloaded v0.17 offline. These were local checks; separate published-build checks subsequently passed as recorded below.

A controlled Red Bull primary-request abort confirmed automatic backup playback after 2.51 seconds at 1920×1080, followed by 5.02 seconds of advancing video and increasing audio. The repeatable check is retained in `tests/browser-source-fallback.js`; this does not assert that the primary is currently broken or that every provider fallback will behave identically.

Final local configured FloHockey gate passed at `2026-12-04T22:34:10Z`: fresh app navigation used the standard official YouTube host from `data.js`, without a DOM override. Selecting 1080p in the official quality menu sustained 15 seconds at 1920×1080 with 14.98 seconds of advance, 244,870 additional audio-decoder bytes, ready state 4, unpaused, no ad/error and a visibly inspected real Flo-branded ECHL picture. This local check was followed by the successful published-build checks below; it is not being reused as deployed evidence.

Deployed v0.17 verification completed at `2026-12-04T22:51:00.509Z`: all 59 entries selected, 24 advancing HLS transports, two advancing official embeds, 33 honest unsupported states, zero unstable transports, zero audit failures and zero browser console errors. HLS output was 19 at 1920×1080, four at 1280×720 and QVC at 960×540; startups ranged from 2.281 to 8.400 seconds. All 24 short HLS post-warmup measurement windows recorded zero buffering events/zero buffering milliseconds—not a long-duration guarantee. Embedded Auto samples were FloHockey 426×240 and Hamburg 1 854×480, both with advancing audio; do not describe those samples as 1080p.

Published mobile/offline checks passed at `2026-12-04T22:44:16Z`: nine direct sports cards, 59 decoded logos, Tomorrow with 59 guide rows, no overflow and offline v18 reload. The published lifecycle regression passed at `2026-12-04T22:44:26Z`: Das Erste at 1080p advanced 4.25 seconds, the official iframe was retained, replaced-video cleanup passed, and Home/reload correctly labelled saved diagnostics historical. A separate published FloHockey check at `2026-12-04T22:46:32Z` used the configured standard official host and its 1080p menu: actual ECHL hockey was viewed, video advanced 90.4757 seconds with 1,476,282 additional audio-decoder bytes, ready state remained valid and no advertising/error was present. Retained FloHockey pictures show real ECHL play at 30 and 60 seconds, then a continuing branded BRB countdown at 90 seconds—not black video. This was uninterrupted 1080p transport including a station break, not 90 seconds of continuous game action.

Published canonical implementation merge: `824a11f2e19b992f8cd8b7bd4f1922560a9c3f7e` (feature commit `3175772594d2d126e1318839f0aa98b0de48f6e1`, preserving automated EPG commit `3300ff9` non-destructively). [GitHub PWA QA](https://github.com/Maxi1412/global-tv-hub/actions/runs/47440413239) and [Pages deployment](https://github.com/Maxi1412/global-tv-hub/actions/runs/47440411290) succeeded. Public app/data/service-worker/styles/EPG files returned HTTP 200 and their SHA-256 hashes matched the tested build. See the [complete deployed channel audit](CHANNEL_AUDIT_2026-12-04.md) and [5 December main-channel follow-up](MAIN_CHANNEL_AUDIT_2026-12-05.md).

## v0.16.0 — 2026-10-23

- Reproduce Tennis Channel International's new browser failure: its previously working Rakuten master no longer supplies CORS. Replace it with a public LG international FAST master that played actual tennis at 1920×1080 in the PWA and sustained video/audio for 15 seconds.
- Add owner-published Billiard TV HLS at 1080p and FloHockey 24/7's official YouTube embed. Inspect actual branded billiards instruction and hockey programming; FloHockey Auto selected 480p while manual 1080p sustained a 15-second sample. Do not imply complete NHL or premium tennis access.
- Expand the catalogue to 59 entries: 24 HLS channels, two official embeds and 33 unsupported entries; expand direct Sports Hub cards to nine and add Billiards discovery.
- Start HLS at the preferred HD rendition, apply per-channel automatic ceilings, then retain adaptive bitrate behavior. Remove the permanent manual quality lock while preserving explicit user choices and ALEX/NRWision's stable 720p caps.
- Confirm adaptive playback under a 1.76 Mbps throttle: 1080p reduced to 360p, with 37.62 seconds of video advance over 40 seconds and a brief adaptation rebuffer; restored-network playback continued. A focused ARD follow-up sustained 25 seconds while adapting through available renditions with no errors.
- Verify Hamburg 1's official YouTube player at 1920×1080 with a visible branded interview and five seconds of video advance. Its older 480p Auto result was a dated observation, not a source ceiling; quality remains controlled by the embedded player.
- Add local Billiard TV and FloHockey logos, shell cache v17, and explicit empty EPG mappings for the new stations. Exact programme-guide coverage remains 54 of 59 channels.
- Re-audit the 57-entry published baseline: 22 HLS transports and one official embed advanced, Tennis failed CORS and 33 entries remained unsupported. Visible-frame review of those 22 HLS transports found 18 actual programmes and four rights notices; repaired Tennis and new Billiard subsequently showed actual programmes.
- Extend alternative-source research to Reddit/Famelack, ntv's current DRM/frame policy, ONE's changed hostname and United TV/Techlive's contracted B2B distribution route. No account-free supported player was found for the 33 unsupported entries.
- Complete syntax/deterministic QA/smoke/diff checks, 28/28 retained HLS manifest/media/segment probes, 390×844 mobile nine-card sports/logo/overflow checks and offline v17 app-shell reload.
- Pass the final local 59-entry audit at 00:32:59 Europe/Paris: 24/24 HLS transports sustained the ten-second gate, 2/2 official embeds advanced non-advertising video, 33 unsupported entries stayed honest, and unstable transports/audit failures/browser errors were all zero. Seventeen HLS samples rendered 1080p, six rendered 720p and QVC rendered 540p. Retain the full evidence in `CHANNEL_AUDIT_2026-10-23.md`.
- Publish implementation `4f5f18f798cb584287f75ddbc79e8b767ea36700`; [GitHub PWA QA](https://github.com/Maxi1412/global-tv-hub/actions/runs/39866109234) and [Pages deployment](https://github.com/Maxi1412/global-tv-hub/actions/runs/39866108564) passed. Public app/data/service-worker/styles/EPG hashes matched the tested files. Published mobile checks confirmed nine sports cards, zero overflow, all 59 logos decoded, Tennis actual 1920×1080 in Auto and offline v17 shell reload. The 33 unsupported entries are not working channels.

The retained exact deployed v0.16 audit completed at `2026-10-22T22:44:32.088Z`: 24 HLS transports and two official embeds advanced, 33 entries stayed unavailable, and unstable transports/audit failures were zero. Ten YouTube advertising console errors were recorded separately from channel outcomes. This was an October release result, not December playback certification.

## v0.15.0 — 2026-10-22

- Add FIFA+ German FAST and Tennis Channel International as one-click in-app sports channels after manifest, segment, codec, audio, advancing-video and visible-frame verification from Spain.
- Publish their actual 1280×720 source ceiling and describe them as curated free FAST programming, not substitutes for every Sky/DAZN/premium football or tennis broadcast.
- Add real local FIFA+ and Tennis Channel logos and include them in offline shell cache v16.
- Expand the catalogue to 57 channels, 23 HLS players plus one official embed, and the Sports Hub to seven directly playable cards.
- Regenerate the guide with all 57 catalogue keys; 54 exact channel schedules remain populated and the three unmatched channels stay explicit.
- Detect repeated NRWision 1080p stalls and cap that source at its stable 720p rendition instead of retaining a higher but unreliable output.
- Make a resumed `playing` event retain the already-confirmed signal status instead of regressing the UI to “checking playback stability.”
- Final clean full-catalogue audit: 23 HLS transports and the official embed advanced, 33 unavailable entries stayed honest, and there were zero unstable transports, failures or browser errors. All 27 retained HLS URLs passed Spain manifest/playlist/segment sampling.
- Publish implementation commit `bdc6795fcd165ba6ebab93077e551727e8d15b1c`; GitHub PWA QA and Pages deployment passed, and the exact public build repeated all 57 channel-state checks with zero unstable transports or audit failures.

## v0.14.1 — 2026-10-21

- 22 October follow-up: re-run the deployed 55-entry audit after a request for third-party mirrors. All 21 configured HLS transports and the official embed advanced again; the remaining 33 entries still lack an authorised integration rather than suffering a newly dead configured source.
- Review current third-party listings and consumer platforms. Reject geo-blocked broadcaster endpoints, ANTIK subscriber/test retransmissions, private IP restreams and protected consumer-player URLs as unsafe or unauthorised production sources; document Zattoo/Joyn/waipu.tv/MagentaTV account and portability constraints.
- Re-run the full deployed 55-entry browser audit: 21 HLS transports and the official Hamburg 1 embed advanced, 33 unavailable entries remained honest, 16 streams decoded at 1080p, and there were zero audit or browser errors.
- Capture two fresh visible frames for all 21 HLS channels. Das Erste had changed from an earlier rights slate to its real 1080p programme; BR Fernsehen Nord and Süd currently showed BR's official programme-rights slate. Publish the latest time-dependent status without treating decoded transport as programme access.
- Rename the viewer feedback action from the misleading `Picture is rights-blocked` to `Report rights slate`, and refresh the offline shell cache to v15 without altering the approved dashboard design or local user data.

## v0.14.0 — 2026-10-21

- Correct the central audit flaw: decoded, advancing media is now labelled `Signal decoded`, not `Working now` or `Playback confirmed`.
- Add a second, visible-content audit that captures two real video frames per configured HLS channel for human review instead of inferring programme availability from decoder counters.
- Re-audit all 21 HLS channels from Spain. Twenty showed real moving programme pictures; both official Das Erste feeds showed ARD's legal-rights slate at 1920×1080 and are now published as a programme blackout.
- Re-test ProSieben and SAT.1 in Joyn's own consumer player from Spain. ProSieben returned `CODE: GEO_BLOCKED`; SAT.1 produced no video and its entitlement request returned HTTP 400.
- Verify that Joyn sends `frame-ancestors 'self' https://*.joyn.de ...` and ZDF sends `X-Frame-Options: SAMEORIGIN`, so neither consumer player can be embedded on the GitHub Pages origin.
- Rename the automated full-catalogue outcomes to transport confirmation, preserve 33 honest unavailable states, and add `tests/browser-visual-content-audit.js` as the visible-frame gate.
- Refresh the offline shell to v14 without changing the approved dark dashboard, favourites, custom streams, guide, logos or local source connections.

## v0.13.0 — 2026-10-21

- Fix the installed-PWA/direct-`#live` state that could remain indefinitely on “Preparing in-app source”; show an explicit ready/Play state instead.
- Replace the ambiguous “22 in-app sources” display with the exact capability count: 55 listed, 21 HLS players and one official embedded player.
- Separate dated Spain audit results from current-device results throughout channel tiles, the channel list, player status and channel details.
- Add `tests/browser-full-playback-audit.js`, which opens every one of the 55 channel entries through the actual UI and records startup, decoded resolution, ready/paused state, buffer, advancing time, audio-decoder bytes, embedded-video progress, unavailable-state correctness and browser errors.
- Reconfirm all 21 HLS channels and the Hamburg 1 embedded player through Android Chrome emulation on an ES network; retain 33 honest unavailable states with no false retry control.
- Publish exact observed quality: 16 HLS channels at 1080p, four at 720p, QVC at 540p and Hamburg 1 at 480p.
- Grey unavailable-channel dots and blue configured-player dots make capability clearer without changing the approved dashboard structure.
- Refresh the offline shell to v13 while preserving favourites, custom streams, guide data and playback diagnostics.

## v0.12.0 — Now, next and next-day programme guide

- Add a selected-channel programme panel directly below the existing player without redesigning the approved dark dashboard.
- Show the real current programme, progress, programme description, upcoming programmes and Today/Tomorrow/day-after navigation in local time.
- Replace the placeholder Guide route with real now/next listings and channel-category filters.
- Map all 55 fixed catalogue channels to exact XMLTV IDs where available; 54 currently have programme data and Terra Mater WILD remains explicitly unmatched rather than borrowing another schedule.
- Add `scripts/update-epg.cjs`, a compact compressed same-origin `epg.json.gz`, and a twice-daily credential-free GitHub Actions refresh.
- Keep schedules separate from playback rights: premium/blocked channels can have listings without being labelled playable.
- Bump the visible app release and offline shell cache to v0.12/v12 while preserving favourites, custom streams, playback sources and local diagnostics.

## v0.11.0 — Real channel logos throughout the PWA

- Replace generated text wordmarks with locally stored broadcaster/channel logos for every one of the 55 fixed catalogue channels.
- Show the same channel identity in Home/Search/Favourites cards, the Live TV channel list and both Guide views.
- Keep a text fallback for user-added custom streams and for any image that fails to decode.
- Add all logo assets to offline shell cache v11 so installed PWAs do not depend on third-party image hosts after installation.
- Preserve the approved dark dashboard, playback rules, source statuses, favourites and custom streams.
- Add deterministic coverage that fails if any fixed channel is missing its local logo asset.

## v0.10.0 — Sports playback rules and expanded discovery

- Fix non-playable sports cards forcing the page downward into the same repeated explanation.
- Apply one visual and behavioral rule to all sports cards: verified direct channels play inside the PWA; provider-controlled services show exact access details without redirecting or claiming playback.
- Publish the verified ceiling on every direct sports card: four 1080p channels and Teledeporte at 720p.
- Add dedicated basketball, ice hockey, golf, cricket, rugby, handball, American football and athletics filters with legitimate official services.
- Add repeatable browser audits for all sports cards, five sports streams, the remaining 16 HLS channels and mobile overflow.
- Bump the visible release and offline shell cache to v0.10/v10 while preserving the approved dark dashboard.

## v0.9.0 — Full-HD-first playback and current platform audit

- Re-test every catalogue channel and every retained HLS path from Spain, including decoded resolution, advancing time, errors and visually inspected station/programme frames.
- Prefer the highest stable HLS rendition up to 1080p instead of allowing the compact player size to hold an available Full HD feed at 360p/540p.
- Cap ALEX Berlin at its stable 720p rendition because its advertised 1080p path repeatedly stalled; retain Auto for bandwidth-sensitive playback.
- Publish the current quality matrix: 16 HLS channels at 1080p, four at 720p, QVC at 540p and Hamburg 1's official embed at 480p.
- Refresh lawful-source research for Joyn, Zattoo, ARD/ZDF, FIFA+ on DAZN, UEFA.tv, SPORT1, Sportschau, Formula 1, Sky/WOW/NOW and premium integrations.
- Recheck official phoenix, ONE, MDR, rbb, SWR and Radio Bremen streams individually; all remained 403-blocked from Spain and were not added.
- Keep the approved dark interface intact, bump the offline shell to v9, strengthen smoke tests and extend the network audit with Full HD counts.

## v0.8.0 — Spain browser playback and honest source health

- Test every configured HLS channel in the live GitHub Pages app from a confirmed ES network exit, with browser media state and screenshots separating moving video, decoder failure, rights slate, CORS/ORB block, DNS failure and timeout.
- Prefer HLS.js in Chromium even when `canPlayType()` reports native HLS as `maybe`; this restores moving playback for ALEX Berlin, DW Español, NDR International, tagesschau24, hr, Teledeporte and Motorvision.
- Require advancing `currentTime` and non-zero decoded dimensions before recording playback success. Fatal errors after an initial `playing` event now trigger failure/fallback instead of leaving a false connected status.
- Update the displayed rendered resolution when adaptive HLS changes level and seed adaptive bitrate selection for HD-preferred broadband playback. The quality selector still exposes manifest-advertised 720p/1080p options where available.
- Remove known non-working automatic attempts: obsolete DF1 and Hamburg 1 HLS URLs, and ZDF/3sat/ZDFinfo/ZDFneo/ARTE feeds that returned 403/ORB from Spain.
- Add Hamburg 1's official YouTube live embed inside the existing player; no redirect or manual URL is required.
- Publish channel-level Spain screening metadata in the catalogue and surface it separately from on-device diagnostics.
- Upgrade the network probe from manifest-only checks to manifest, media-playlist, advertised-resolution, CORS-header and 32 KiB segment-path sampling. The report states its execution region instead of always claiming GitHub Actions.
- Bump the offline shell cache to v8 and the visible release label to v0.8.0. Approved layout and design references remain unchanged.

## v0.7.1 — stream audit follow-up and mobile navigation
- GitHub CI probed 34 candidate HLS URLs: 25 returned valid manifests, 9 failed in the CI region (not a Spain playback test).
- Remove Motorvision Rakuten fallback returning HTTP 400.
- In mobile Live TV, remove redundant empty guide placeholders to reveal the channel list immediately; full Guide tab remains.
- Add 'Direct feeds' quick filter to channel list, excluding channels without configured streams.

## v0.7 — 17 October 2026: fixes from Spain playback screenshots
- Prioritize public broadcaster main feed before alternates. ARD now tries international HLS before domestic. Ignore historical last-working ARD source so saved blocked German stream cannot override international.
- Include viewer-controlled Try another feed and Programme blocked? controls while keeping player in-app.
- Correct the meaning of video 'playing': an HLS connection is not proof of viewable programming, especially on geoblocked channels.
- Remove generic football picture behind unrelated channels and show German public channels in the Channel Guide instead of first five sports stations.
- Add tagesschau24 and five further free German public/FAST stream candidates: ALEX Berlin, Dokusat, hr, BR Nord, Terra Mater WILD.
- Update tests and offline cache version. Actual Spanish device playback of new sources remains unverified.

## v0.6 — One-click free sports streaming
- Add six direct public HLS sports channels with multiple public-source fallbacks where available.
- Map six Sports Hub cards directly to the internal player; no source-entry prompt or external site redirect.
- Clarify unavailable Sky/DAZN premium channels and prevent misleading live-race claims.
- Bump offline PWA cache to v6 and extend smoke tests for stream-linked sports cards.
- Playback in Spain remains unverified; no authenticated or pirated Sky feeds included.

## v0.3 — 2026-10-17
- Add Sky Sport 1 HD, Sky Sport 2 HD, Sky Sport F1 HD and Sky Sport Premier League (Germany), plus Sky Sports UK Main Event/F1/Premier League and Eurosport German/Spanish channel launchers.
- Add more sports-provider discovery cards. Only authorised official sites are linked for subscription channels; no fabricated free feeds.
- Add a stream-manifest-based video quality dropdown: Auto by default, plus actual resolutions when a compatible HLS manifest loads.
- Preserve exact original three high-resolution approved design PNGs, and add same-resolution WebP reference alternatives for efficient browsing.
- Expand smoke tests for sport-provider entries and quality UI.
- Clarify that real browser screenshot automation and Spain live playback are not verified in this environment.

# Changelog

## v0.2 — 17 October 2026
- Added official live pages for phoenix, ONE and KiKA (no unverified direct streams).
- Added free ARD Sportschau and ZDF Sport to the Sports hub.
- Kept Settings reachable on mobile using an accessible toolbar button.
- Improved loading robustness with schema checks for saved favourites/history/custom channels.
- Fixed player cleanup on search, clearing history refresh and retriable HLS engine loading.
- Replaced stale cache-first service-worker strategy with network-first same-origin resources and offline fallback.
- Added GitHub Pages publishing marker, push/PR continuous smoke-test workflow and QA report.

## v0.1 — 17 October 2026
- Initial frontend prototype based on three approved visual concepts.
- Seven routes, channels, six HLS candidates, official provider links, local favourites, local M3U import, basic offline app shell and PWA manifest.


## v0.4 — In-app playback first
- Stop external redirects on channel/sports cards; add no-source state and source connector.
- Add ARD international HD, DW English/Spanish, NDR worldwide and other publicly listed German feeds (not Spain-tested).
- Add automatic retry across configured stream candidates with playback-status messages and quality selection.
- Bundle two CDN entry points for HLS player load resilience.
- Keep IPTV subscription credentials/user stream URLs out of GitHub by storing local source overrides.

## v0.5 · 2026-10-17 — Sports catalogue, access tiers and playback resilience

- Added Sky Sport Bundesliga, Mix and Top Event (Germany), Sky Sports Football, Tennis and Cricket (UK), DAZN F1 Spain and a SPORT1 free-TV listing. Paid entries intentionally have no false free direct HLS URLs.
- Added Red Bull TV, UEFA.tv, ServusTV On and RTL selected F1 free event research to Sports Hub, explicitly noting territory and provider restrictions.
- New Sports Hub filter tabs for `Free selection` and `Subscription` plus visible sport badges.
- In-app stream diagnostics: latest outcome, timestamp and source label, stored only on device with clear option.
- Better HLS fallback lifecycle: reset stall watchdog on new time updates; attempt one local media recovery when HLS reports a fatal decode error.
- Clearer labels distinguish unverified public in-app stream candidates from guaranteed playback.
- Desktop and mobile UI smoke-tested in headless Chromium using static inline assets; stream access not tested.

- Included FIFA+ on DAZN under the free football sports options, following the official May/June 2026 migration.

