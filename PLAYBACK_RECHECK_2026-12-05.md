# Global TV Hub v0.17.14 · December 5, 2026

- **Artwork:** The PGA TOUR card uses a local golf photograph. All 16 additions from v0.17.13 now have authentic, locally cached channel logos in the TV grid, player list and guide. [Artwork source credits](SOURCES.md#channel-artwork--december-5-2026).
- **NRWision:** The previously selected 1080p adaptive rendition timed out. Normal Play with the broadcaster’s alternate official source showed actual NRWision/Kanal21 concert programming at 1280×720. The picture advanced for 7.42 seconds with 118,798 additional decoded audio bytes. The separately tested official 360p rendition is kept as a fallback. [NRWision programme page](https://www.nrwision.de/tv/06-12-2026?cHash=e14f7d8b23ae988bbcba9cc939ddafd1).
- **ARD-alpha:** The user’s screenshot showed the broadcaster’s programme-specific rights notice. The official international HLS variant delivered the same slate in a second check. Reaching an HLS signal does not mean the requested programme is available.
- **ONE and phoenix:** Rechecked the current official player sources. One was unavailable upstream and the other returned access denied in the test. No working exact alternative was verified.
- **Missing sports:** Rechecked publicly available exact-channel leads for Sky UK and Germany, Eurosport DE/ES and DAZN F1 Spain. New leads were unavailable, sign-in or region restricted, unsuitable for direct HTTPS browser playback, or a different channel. No changes were made to these channel entries.
- **Scope:** No added server, no credential, subscription or region workarounds, and no replacement of channel identities or local favourites. A browser playback sample is not a guarantee of uptime.

[Earlier full 75-channel audit](PLAYBACK_AUDIT_2026-12-05.md)
