# Main German channels — 5 December 2026

## Das Erste normal playback — v0.17.3

The supplied 2ix2 feed is now the sole built-in Das Erste player source. It opens through the channel’s normal Play control, as with Kabel Eins. The source page is provenance only. The v0.17.2 alternative configuration below is historical.

## Das Erste alternate source — v0.17.2

The subsequent v0.17.2 update adds the user-supplied 2ix2 source as the first alternative, keeping the official international HD feed first. **Try another feed** cycles to 2ix2 when the official feed is active. The source is not represented as official or licensed. The comparison below predates the configuration change.

## Das Erste / ARD source comparison — 5 December, 15:38 UTC

- The existing Das Erste international HLS master advertised up to 1920×1080. Its playlist and current video segments were reachable. An inspected frame showed ARD’s programme-rights slate, not a transport failure, with Tagesschau listed next at 17:00 CET. The guide listed *Der Nikolaus im Haus* in the sampled window.
- The supplied [2ix2 ARD page](https://www.2ix2.com/ard-de/) exposed a separate third-party HLS source. Its master, variant playlist and sampled media segment returned HTTP 200 and permissive CORS headers. The inspected frames showed actual Das Erste-branded programming, with H.264 video at 1024×576 and AAC audio. This was a short cloud-network sample, not a Spain-device or long-duration playback test.
- The alternate source showed programming while the broadcaster’s international feed displayed a rights notice. Browser-compatible transport does not establish permission to reuse that feed in the published PWA in Spain. No permission was verified, so it was not added as a fallback. The existing official source, player code, app version and storage are unchanged. See [ARD’s explanation of international programme restrictions](https://hilfe.ard.de/artikel/fernsehprogramm-im-livestream/).

## Kabel Eins repair — v0.17.1 published

The user's `http://www.freeintertv.com/view/id-1656` lead supplied a stable, no-token HTTPS HLS source, documented in [SOURCES.md](SOURCES.md). It is now configured in the published app, with no DOM override or external website iframe. This is third-party/user-provided provenance; operator ownership and rights-holder authorisation remain unverified. It is not labelled official/licensed or declared illegal.

- Separate Spain network context check around 14:35 UTC: ARTE's intended live-playback API identified this PC's connection as `ES`; no IP/token was logged. The diagnostic API's localhost-browser read was CORS-blocked because of the `127.0.0.1` origin, not because Kabel Eins failed. The following candidate sample uses this PC/Spain context.
- Actual PWA-origin CORS fetch: HTTP 200. Manifest: H.264/AAC, 25 fps, a single 1024×576 rendition, about 1.15 Mbps average/1.42 Mbps peak. It is **576p SD**, not HD. No DRM/geo bypass, credentials, rotating token or forged Referer was used.
- Final configured-player sample at `2026-12-05T14:34:05.256Z`: startup 1.4637 seconds; 103.8881 seconds of post-first-frame observation, 103.81291 seconds media advance, 1,754,877 additional audio-decoder bytes and 2,595 produced frames. Ready state 4, unpaused, 1024×576, zero dropped frames, zero post-start waiting events/stall milliseconds and no video error.
- Two inspected pictures around 14:32:31 and 14:33:13 UTC showed the Kabel 1 watermark and Hawaii Five-0 actors, consistent with the current EPG. This establishes the dated programme/transport sample, not future uptime or rights-holder authorisation.
- Published inventory: 59 entries, 25 HLS channels, two existing official embeds and 32 unconfigured. The `2026-12-05T14:31:36Z` limited probe passed 28/28 paths; 22 advertised 1080p and six were below. This is not a new full-59-channel playback audit. Syntax/smoke/QA/diff passed.
- Implementation `43ec962fc9831f176de356209880fcd52bf9ce06`/cache v19 passed [GitHub QA](https://github.com/Maxi1412/global-tv-hub/actions/runs/47531605624) and [Pages deployment](https://github.com/Maxi1412/global-tv-hub/actions/runs/47531604723). Public index/app/data/service-worker/styles/EPG/main-audit/handoff files returned HTTP 200 with hashes matching the tested local build. Fresh public-app navigation and a normal Kabel Eins click, with no source/DOM override, used the native player and showed the actual Kabel 1 programme watermark: 1024×576, startup 1.409 seconds, unmuted/volume 1, ready state 4, unpaused, no video error and zero console errors. This published sample is separate from the earlier local evidence.

- Final public configured sample at `2026-12-05T14:41:29.178Z`, without source/DOM overrides: 121.0931 seconds after first frame, 121.014455 seconds of media advance, 2,014,154 additional audio-decoder bytes and 3,025 produced frames. Startup was 1.409 seconds; output remained 1024×576, ready state 4, unpaused, unmuted at volume 1, with zero dropped frames, zero post-start waiting events/stall milliseconds, no video error and zero console errors. Two different inspected frames, early and around 76 seconds, showed actual Kabel 1 watermarked Hawaii Five-0 pictures consistent with the guide. Clicking Tomorrow displayed 14 programmes with `aria-pressed=true`, while the same video object continued without restart. This is a dated two-minute published-player sample, not a full-59-channel audit, future guarantee or licensing proof.

RTL, RTLZWEI, ZDF and Pro7 remain unconnected. No charge, approved-layout or user-storage change is part of this source repair. The earlier published-main-channel audit below retains its original target/time/counts.

## Earlier published main-channel audit — v0.17.0

Test target: the real published Global TV Hub v0.17 app, implementation `824a11f2e19b992f8cd8b7bd4f1922560a9c3f7e`. Measured at `2026-12-05T08:12:19.441Z` in Windows Chrome. Each of the five requested channel entries was selected through the app UI.

- **Das Erste / ARD:** actual branded Kinder und Familie programming was visible, not a rights slate. Output was 1920×1080, ready/unpaused, with 15.13 seconds of video advance and 242,179 additional decoded-audio bytes. Its existing international HLS connection is unchanged. The prior evening's same feed showed the broadcaster's rights notice; a new URL was not required for this morning's programme.
- **ZDF:** no supported player is configured. The UI stayed inside the PWA and made no playback claim. Recent direct-CDN requests returned 403; ZDF's own continuous-channel rules restrict its 24/7 streams to Germany.
- **ProSieben / Pro7:** no supported player is configured. The official Joyn route has geographic/entitlement restrictions and explicitly restricts external framing. A normal consumer page is not a reusable player connection.
- **RTL:** no supported player is configured. RTL+ restricts framing and requires provider-controlled access. No free, independently embeddable 24/7 RTL feed was verified.
- **RTLZWEI / RTL2:** no supported player is configured. No authorised, browser-compatible independent feed was verified. Its presence in another platform's catalogue is not a connected source in this app.

The four unavailable entries exposed no misleading Play/retry control. Passing that UI check does not mean they played. **The request to make every main channel work is not achieved.** The app's newer per-channel ARD observation is dated separately from the full 4 December catalogue audit.

A separate same-morning request refreshed the restrictions rather than reusing yesterday's result: ZDF's `zdf-hls-15` master returned HTTP 403; ProSieben's Joyn page returned HTTP 200 but restricted frame ancestors to Joyn/its listed domains; both RTL and RTLZWEI RTL+ pages returned HTTP 200 with `X-Frame-Options: SAMEORIGIN` and restricted frame ancestors. None permits this PWA origin to frame the consumer page. No bypass headers or proxy were used.

## User-supplied CXTv ProSieben lead — 5 December, 13:19–13:21 UTC

The exact supplied [CXTv ProSieben page](https://www.cxtvlive.com/live-tv/prosieben) played actual programming in the current PC browser. Two inspected pictures showed Family Guy with the ProSieben HD watermark; the page's now/next listing also named Family Guy, followed by Die Simpsons. This is stronger evidence than a responding manifest, but it is playback on CXTv, not inside Global TV Hub.

- At `2026-12-05T13:19:39.481Z`, a 22.541-second measurement recorded 22.539811 seconds of media advance, 361,191 additional decoded-audio bytes, 563 additional frames and zero additional dropped frames. Output remained 1920×1080, unmuted/unpaused, ready state 4 and without a video error. Startup time and long-duration buffering were not instrumented; this sample does not establish native production resolution, exact broadcast latency or every-device reliability. Geographic location was not independently reverified during this particular test.
- The page returned HTTP 200 and `X-Frame-Options: SAMEORIGIN`. A temporary normal iframe was then tested on the real published PWA origin after selecting ProSieben. Chrome refused it because of that header and displayed a failed frame. The test frame was removed; it was a browser-only compatibility check, not a deployed player or production source change. No header stripping, proxy or origin spoofing was used.
- CXTv's [current terms §3](https://www.cxtvlive.com/terms-of-use), updated 15 October 2026, limit use to personal viewing and prohibit copying/redistributing streams. Its [copyright page](https://www.cxtvlive.com/copyright) says channel identification does not indicate a partnership. No documented external-player/API permission was found. This does not establish that CXTv's delivery arrangement is unlawful; it leaves this PWA's reuse permission unverified.
- Browser media requests identified only the delivery origin `https://dash4.antik.sk` for further provider research. No media path, session token, credential or reusable stream URL was extracted or published. ANTIK's [official catalogue](https://web.antik.sk/en/) lists ProSieben. Its published [2022 consumer terms §III.1](https://www.antik.sk/documents/view/81f1bed6-2d11-11e8-b210-005056b44b2b/785/ANTIK.TV.01112022.VZP.PDF) include EU service but restrict customer viewing to own purposes and prohibit making it available publicly/to third parties. Current exact-channel, external-PWA and zero-cost entitlement therefore still needs provider confirmation; Slovak hosting alone is not evidence that Spain is excluded.

Result: **CXTv programme playback confirmed at 1080p; normal full-page embedding on our actual origin failed; ProSieben remains unconnected in the PWA.** A permitted external player/API from CXTv or ANTIK is a specific integration lead. No account, agreement, new enquiry or charge was created for either provider during this check.

## Integration options checked separately

**glomex:** an actual publisher player/integration route, but its public offer of selected news/sport/live content does not establish entitlement to the exact continuous channels. [Publisher terms §3.1](https://exchange.glomex.com/docs/Publishers_Terms_Conditions.pdf) require an individual agreement for broadcasts; programme territory/time restrictions remain possible. Account approval, integration/playlist IDs, domain allowlisting, consent/advertising setup and root-domain ads.txt are required. No account or agreement was created. See the [publisher integration guide](https://docs.glomex.com/publisher/getting-started).

**Zattoo:** [Stream API/Playback SDK](https://www.thetvplatform.zattoo.com/products) and [wholesale licensing](https://zattoo.com/de/en/company/wholesale) are genuine custom-app routes. Its German consumer catalogue lists all five requested channels, but that does not establish their licensing for a new Spanish PWA contract. Confirm the exact linear channels, Spain rights, web/mobile compatibility, PWA origin, fees and permitted integration before implementing a provider adapter.

**RTL International:** the [official RTL Group description](https://company.rtl.com/de/business-units/overview/rtl-deutschland/unternehmen/rtl-international/) identifies it as the international cable/IPTV/OTT licensing route and publishes `Distribution@rtl.de`. This is a direct rights-holder route, not a public stream and not proof of RTLZWEI entitlement for this PWA.

## Authorised zero-cost provider enquiries — 5 December

The user has now authorised provider contact and strictly no-charge agreements, explicitly **no charges**. This supersedes the earlier approval-pending status; it does not mean an agreement has been accepted or a channel is connected.

- RTL International (`Distribution@rtl.de`): information-only enquiry about exact RTL/RTLZWEI Spain/PWA rights and a sanctioned zero-cost feed/embed/SDK, sent at `2026-12-05T10:02:18+01:00`; verified in Gmail Sent.
- Zattoo Partnerships (`partnerships@zattoo.com`): information-only enquiry about exact RTL/RTLZWEI/ZDF/Pro7 Spain/PWA integration, sent at `2026-12-05T10:02:47+01:00`; verified in Gmail Sent.
- Both enquiries required total EUR 0 and excluded setup, licence, subscription, usage, per-user and minimum fees; no paid trial, automatic billing, activation or invoice was requested or permitted.
- At 10:04 +01:00 each provider thread had one outbound message and no reply. No usable stream URL was supplied. No account, agreement, subscription or charge was created/accepted. All four unavailable channels remain unconnected; a future provider response is an external dependency, not an implemented fix.

Only non-secret status and public provider contacts belong in this repository. Sender identity, raw correspondence and message identifiers remain in the private journal outside Git.

## Documentation-update validation — 5 December, 13:25–13:26 UTC

- Fast-forwarded to automated EPG commit `56d91cc3a2b43ad55609608875af0c8c40233349`, preserving the new guide. This update changes seven documentation files only; app version, player, sources, service-worker cache and saved user data are unchanged.
- JavaScript syntax checks, `node tests/smoke.cjs`, `node tests/qa.cjs` and `git diff --check` passed. No new tests were added for prose changes.
- The existing limited path probe at `2026-12-05T13:25:07.330Z` passed all 27 retained manifest/playlist/segment paths: 22 advertised 1080p and five lower resolution. These are source paths including fallbacks, not 27 channels or a new on-device playback audit. Network location was not independently reverified during this probe.
- At `2026-12-05T13:26Z`, both previously contacted provider threads still contained only their one verified outbound Sent message. No reply or usable integration had arrived in either thread. No duplicate enquiry was sent.

## Published release checks

The [complete 4 December audit](CHANNEL_AUDIT_2026-12-04.md) selected all 59 catalogue entries: 24 HLS transports and two official embeds advanced, 33 entries remained unavailable, and there were zero unstable transports, audit failures or console errors. Nineteen HLS samples rendered 1080p, four rendered 720p and QVC rendered 540p. Programme-rights pictures, station breaks and original archive-footage quality remain separate from decoded transport dimensions.
