/* Manifest timing is evidence of a current linear playlist, not a live sporting event. */
const assert=require('node:assert/strict');
const {mediaTiming,variants}=require('./probe-sources.cjs');
for(const sample of [
  '#EXTM3U\n#EXT-X-PROGRAM-DATE-TIME:2026-12-04T22:00:00Z\n#EXTINF:6,\na.ts\n#EXTINF:6,\nb.ts',
  '#EXTM3U\n#EXTINF:6,\n#EXT-X-PROGRAM-DATE-TIME:2026-12-04T22:00:00Z\na.ts\n#EXTINF:6,\n#EXT-X-PROGRAM-DATE-TIME:2026-12-04T22:00:06Z\nb.ts'
]){
  const timing=mediaTiming(sample);
  assert.equal(timing.estimatedEdgeDateTime,'2026-12-04T22:00:12.000Z');
  assert.equal(timing.windowSeconds,12);assert.equal(timing.segments,2);assert.equal(timing.ended,false);
}
assert.equal(mediaTiming('#EXTM3U\n#EXTINF:4,\na.ts\n#EXT-X-ENDLIST').ended,true);
assert.equal(mediaTiming('#EXTM3U\n#EXTINF:4,\na.ts').estimatedEdgeDateTime,null,'no fabricated clock for undated media');
const choice=variants('#EXTM3U\n#EXT-X-STREAM-INF:BANDWIDTH=4000000,RESOLUTION=1920x1080,FRAME-RATE=50,CODECS="avc1.64002a,mp4a.40.2"\nhd.m3u8','https://example.test/live/master.m3u8')[0];
assert.equal(choice.codecs,'avc1.64002a,mp4a.40.2');assert.equal(choice.frameRate,50);
assert.equal(choice.url,'https://example.test/live/hd.m3u8');
console.log('PASS — live playlist timing, end markers, codec and frame-rate parsing.');
