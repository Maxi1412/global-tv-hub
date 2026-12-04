async page => {
  const base=await page.evaluate(() => location.origin+(location.pathname.endsWith('/')?location.pathname:location.pathname.replace(/[^/]*$/,'')));
  await page.goto(`${base}?player-lifecycle-audit=1#live`);
  await page.locator('[data-channel="ard"]').first().click();
  await page.waitForFunction(() => {
    const video=document.getElementById('stream-video');
    return video?.videoWidth>0&&!video.paused&&document.getElementById('player-status')?.textContent.startsWith('Signal decoded');
  },null,{timeout:30000});
  const before=await page.evaluate(() => {
    window.__lifecycleVideo=document.getElementById('stream-video');
    window.__lifecycleQuality=document.getElementById('quality-select');
    return {time:window.__lifecycleVideo.currentTime,width:window.__lifecycleVideo.videoWidth,height:window.__lifecycleVideo.videoHeight};
  });
  for(const filter of ['Configured players','German','News','All']){
    await page.locator(`[data-filter="${filter}"]`).click();
    const retained=await page.evaluate(() => window.__lifecycleVideo===document.getElementById('stream-video')&&window.__lifecycleVideo.isConnected&&window.__lifecycleQuality===document.getElementById('quality-select'));
    if(!retained)throw new Error(`Filter ${filter} replaced the active video or quality control`);
  }
  // Toggle twice so the test leaves the original favourite choice unchanged.
  await page.locator('.player-actions [data-fav="ard"]').click();
  await page.locator('.player-actions [data-fav="ard"]').click();
  await page.locator('[data-guide-day="1"]').click();
  await page.locator('[data-guide-day="0"]').click();
  await page.waitForTimeout(3000);
  const after=await page.evaluate(() => {
    const video=document.getElementById('stream-video');
    return {sameVideo:video===window.__lifecycleVideo,connected:video.isConnected,time:video.currentTime,paused:video.paused,width:video.videoWidth,height:video.videoHeight};
  });
  if(!after.sameVideo||!after.connected||after.paused||after.time-before.time<2.5)throw new Error('Video did not continue across filter/favourite/guide updates');
  await page.locator('[data-channel="hamburg1"]').first().click();
  await page.locator('#stream-embed').waitFor({state:'visible'});
  await page.evaluate(() => {window.__lifecycleEmbed=document.getElementById('stream-embed');});
  await page.locator('[data-filter="News"]').click();
  const embedRetained=await page.evaluate(() => document.getElementById('stream-embed')===window.__lifecycleEmbed&&window.__lifecycleEmbed.isConnected);
  if(!embedRetained)throw new Error('Filtering replaced the official embedded player');
  await page.locator('[data-nav="home"]').first().click();
  const homeStatus=await page.locator('[data-channel="ard"] .status-tag').first().textContent();
  if(homeStatus!=='PREVIOUSLY DECODED')throw new Error(`Stopped signal advertised as current: ${homeStatus}`);
  const detachedStopped=await page.evaluate(() => window.__lifecycleVideo.paused&&!window.__lifecycleVideo.getAttribute('src'));
  if(!detachedStopped)throw new Error('Old detached video retained an active source');
  await page.reload();
  const reloadedStatus=await page.locator('[data-channel="ard"] .status-tag').first().textContent();
  if(reloadedStatus!=='PREVIOUSLY DECODED')throw new Error(`Saved signal advertised as current after reload: ${reloadedStatus}`);
  return {testedAt:new Date().toISOString(),before,after,advancedSeconds:Number((after.time-before.time).toFixed(2)),embedRetained,detachedStopped,homeStatus,reloadedStatus};
}
