# Main German channels — 5 December 2026

Test target: the real published Global TV Hub v0.17 app, implementation `824a11f2e19b992f8cd8b7bd4f1922560a9c3f7e`. Measured at `2026-12-05T08:12:19.441Z` in Windows Chrome. Each of the five requested channel entries was selected through the app UI.

- **Das Erste / ARD:** actual branded Kinder und Familie programming was visible, not a rights slate. Output was 1920×1080, ready/unpaused, with 15.13 seconds of video advance and 242,179 additional decoded-audio bytes. Its existing international HLS connection is unchanged. The prior evening's same feed showed the broadcaster's rights notice; a new URL was not required for this morning's programme.
- **ZDF:** no supported player is configured. The UI stayed inside the PWA and made no playback claim. Recent direct-CDN requests returned 403; ZDF's own continuous-channel rules restrict its 24/7 streams to Germany.
- **ProSieben / Pro7:** no supported player is configured. The official Joyn route has geographic/entitlement restrictions and explicitly restricts external framing. A normal consumer page is not a reusable player connection.
- **RTL:** no supported player is configured. RTL+ restricts framing and requires provider-controlled access. No free, independently embeddable 24/7 RTL feed was verified.
- **RTLZWEI / RTL2:** no supported player is configured. No authorised, browser-compatible independent feed was verified. Its presence in another platform's catalogue is not a connected source in this app.

The four unavailable entries exposed no misleading Play/retry control. Passing that UI check does not mean they played. **The request to make every main channel work is not achieved.** The app's newer per-channel ARD observation is dated separately from the full 4 December catalogue audit.

A separate same-morning request refreshed the restrictions rather than reusing yesterday's result: ZDF's `zdf-hls-15` master returned HTTP 403; ProSieben's Joyn page returned HTTP 200 but restricted frame ancestors to Joyn/its listed domains; both RTL and RTLZWEI RTL+ pages returned HTTP 200 with `X-Frame-Options: SAMEORIGIN` and restricted frame ancestors. None permits this PWA origin to frame the consumer page. No bypass headers or proxy were used.

## Integration options checked separately

**glomex:** an actual publisher player/integration route, but its public offer of selected news/sport/live content does not establish entitlement to the exact continuous channels. [Publisher terms §3.1](https://exchange.glomex.com/docs/Publishers_Terms_Conditions.pdf) require an individual agreement for broadcasts; programme territory/time restrictions remain possible. Account approval, integration/playlist IDs, domain allowlisting, consent/advertising setup and root-domain ads.txt are required. No account or agreement was created. See the [publisher integration guide](https://docs.glomex.com/publisher/getting-started).

**Zattoo:** [Stream API/Playback SDK](https://www.thetvplatform.zattoo.com/products) and [wholesale licensing](https://zattoo.com/de/en/company/wholesale) are genuine custom-app routes. Its German consumer catalogue lists all five requested channels, but that does not establish their licensing for a new Spanish PWA contract. Confirm the exact linear channels, Spain rights, web/mobile compatibility, PWA origin, fees and permitted integration before implementing a provider adapter.

Provider contact was requested for user approval. Nothing has been sent; no account, contract, subscription or charge has been created or accepted. A provider response is an external dependency, not an already implemented channel connection.

## Published release checks

The [complete 4 December audit](CHANNEL_AUDIT_2026-12-04.md) selected all 59 catalogue entries: 24 HLS transports and two official embeds advanced, 33 entries remained unavailable, and there were zero unstable transports, audit failures or console errors. Nineteen HLS samples rendered 1080p, four rendered 720p and QVC rendered 540p. Programme-rights pictures, station breaks and original archive-footage quality remain separate from decoded transport dimensions.
