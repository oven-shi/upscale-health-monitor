async function hit(tag,m,u,body){
 try{
  const h={'user-agent':'Mozilla/5.0'}; if(body)h['content-type']='application/json';
  const r=await fetch(u,{method:m,headers:h,body:body?JSON.stringify(body):undefined,redirect:'manual'});
  const t=await r.text();
  console.log('PROBE',tag,'STATUS',r.status,'LOC',r.headers.get('location')||'-','LEN',t.length,'BODY',t.slice(0,220).replace(/\n/g,' '));
 }catch(e){console.log('PROBE',tag,'ERR',String(e).slice(0,140));}
}
(async()=>{
 const U='https://app-upscale-stage.storm.tg';
 await hit('aus_root','GET',U+'/');
 await hit('aus_adminauth','POST',U+'/admin/auth',{username:'nibel123'});
 await hit('aus_api_adminauth','POST',U+'/api/admin/auth',{username:'nibel123'});
 await hit('aus_debug','GET',U+'/debug/x');
 await hit('api_upscale_root','GET','https://api.upscale.stormtrade.dev/');
 await hit('api_upscale_adminauth','POST','https://api.upscale.stormtrade.dev/admin/auth',{username:'nibel123'});
 await hit('api_stage_adminauth','POST','https://api.stage.stormtrade.dev/admin/auth',{username:'nibel123'});
 await hit('stage_dev_root','GET','https://stage.stormtrade.dev/');
 await hit('stage_k8s_root','GET','https://stage.k8s.stormtrade.dev/');
 await hit('twa_root','GET','https://stage-twa-api.stormtrade.dev/');
 await hit('stage_storm_tg','GET','https://stage.storm.tg/');
 await hit('stage_storm_tg_admin','POST','https://stage.storm.tg/admin/auth',{username:'nibel123'});
})();
