# International lineup check · 8 December 2026

Country cards put national/public broadcasters first, followed by local/regional and themed streams. This is a playback shortlist, not a ranked audience survey.

| Section | Added | Total |
| --- | ---: | ---: |
| Spanish | 33 | 43 |
| UK | 15 | 16 |
| Ireland | 2 | 3 |
| US TV & Movies | 18 | 23 |

Spanish includes the existing Teledeporte stream as well as the Sports Hub listing. No existing German or Sports Hub entry was removed. DW English and France 24 English remain in All TV/News; they are not counted as UK or Irish outlets.

## What was excluded

- Spain: Spanish government’s [national DTT list](https://television.digital.gob.es/television-digital/tdt/canales-tdt) guided the shortlist. Antena 3 and laSexta were not added without a tested direct source; the [Atresplayer live service](https://www.atresplayer.com/actualidad/cuanto-cuesta-atresplayer-que-planes-ofrece_202605226a108c283ce3f96345d11ea6.html) requires registration. Telecinco and Cuatro were not verified in the app. TRECE decoded a rights notice instead of the programme. An ambiguous Euronews sample was also excluded.
- UK: no supported in-app BBC One, BBC Two, ITV1, Channel 4 or 5 feed was verified. The [ITVX live service](https://help.itv.com/support/solutions/articles/204000073892-i-m-abroad-and-can-t-watch-shows%29) and [5 live service](https://help.channel5.com/hc/en-gb/articles/207354075-Can-I-watch-5-if-I-am-outside-the-UK) document geographic limits. BBC News International, BBC Studios themed feeds and ITV Studios’ Graham Norton-themed feed are not the equivalent of their domestic national networks.
- Ireland: the [Saorview lineup](https://saorview.ie/en/get-saorview-tv/) includes limited distinct domestic stations and time-shifted versions. RTÉ One/Two and Virgin Media’s main channels did not pass in-app testing. Oireachtas’s public player showed a licensing error. TG4 and the two identified Irish community broadcasters are distinct services.
- USA: ABC News Live, NBC News NOW, LiveNOW from FOX, FOX Weather and Bloomberg Television US are news services, not the general network broadcasts. CW Forever and CW Gold are themed, not The CW’s national broadcast feed. No eligible CBS, main ABC/NBC/FOX or local PBS affiliate was verified. [PBS documents its local streaming limits](https://help.pbs.org/support/solutions/articles/12000069454-pbs-live-streaming-faq-and-troubleshooting).

## Evidence and limits

Per-channel source and tested resolution are recorded in `data.js`. For direct HLS, the candidate had to show advancing decoded video through normal Play in Chromium; visual programme samples were reviewed separately. Cork Community TV and Dublin Community Television use the exact embeds published on [Cork’s home page](https://corkcommunitytv.ie/) and [Dublin’s live page](https://www.dctv.ie/live). Their branded video was independently checked in the broadcaster’s official Dacast player. Cloud playback is not a guarantee of availability on every connection or across every programme. No VPN, origin spoofing, credentials, or geoblock bypass was used.

Spain’s guide uses [TDTChannels](https://www.tdtchannels.com/epg/) only for checked channel IDs, never name guessing. Unmatched listings stay blank.
