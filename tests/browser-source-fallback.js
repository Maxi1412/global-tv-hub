async page => {
  const base=await page.evaluate(()=>location.origin+(location.pathname.endsWith('/')?location.pathname:location.pathname.replace(/[^/]*$/,'')));
  await page.goto(`${base}?fallback-regression=1#live`);
  const primary=await page.evaluate(()=>window.TV_DATA.channels.find(channel=>channel.id==='redbulltv').stream);
  let blocked=0;
  const failPrimary=route=>{blocked++;return route.abort('failed');};
  await page.route(primary,failPrimary);
  const start=Date.now();
  try{
    await page.locator('[data-channel="redbulltv"]').first().click();
    await page.waitForFunction(()=>{
      const status=document.querySelector('#player-status')?.textContent||'';
      return status.startsWith('Signal decoded')&&status.includes('partner EU');
    },null,{timeout:50000});
    const startupMs=Date.now()-start;
    const sample=()=>page.locator('#stream-video').evaluate(video=>({time:video.currentTime,width:video.videoWidth,height:video.videoHeight,paused:video.paused,ready:video.readyState,audio:Number(video.webkitAudioDecodedByteCount||0)}));
    const before=await sample();await page.waitForTimeout(5000);const after=await sample();
    const result={testedAt:new Date().toISOString(),blockedPrimaryRequests:blocked,startupMs,before,after,advance:after.time-before.time,audioAdded:after.audio-before.audio,status:await page.locator('#player-status').textContent()};
    if(!blocked||result.advance<4.5||result.audioAdded<=0||after.paused||after.ready<3)throw Error('Automatic fallback failed: '+JSON.stringify(result));
    return result;
  }finally{await page.unroute(primary,failPrimary);}
}
