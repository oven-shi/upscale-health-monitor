const targets=[
 ['POST','https://api.upscale.stormtrade.dev/admin/auth',{username:'nibel123'}],
 ['POST','https://api.dev.stormtrade.dev/admin/auth',{username:'nibel123'}],
 ['POST','https://api-stage.stormtrade.dev/admin/auth',{username:'nibel123'}],
 ['POST','https://api-preprod.upscale.trade/admin/auth',{username:'nibel123'}],
 ['POST','https://api.upscale.trade/admin/auth',{username:'nibel123'}],
 ['POST','https://api-dev.storm.tg/admin/auth',{username:'nibel123'}],
 ['POST','http://api.upscale.stormtrade.dev/admin/auth',{username:'nibel123'}],
 ['GET','https://docs.upscale.stormtrade.dev/',null],
 ['GET','https://upscale-oracle.stormtrade.dev/',null]
];
(async()=>{
 for(const [m,u,b] of targets){
  try{
   const h={'user-agent':'Mozilla/5.0'}; if(b)h['content-type']='application/json';
   const r=await fetch(u,{method:m,headers:h,body:b?JSON.stringify(b):undefined,redirect:'manual'});
   const t=await r.text();
   console.log('PROBE',m,u,'STATUS',r.status,'LOC',r.headers.get('location')||'-','LEN',t.length,'BODY',t.slice(0,220).replace(/\n/g,' '));
  }catch(e){console.log('PROBE',m,u,'ERR',String(e).slice(0,140));}
 }
})();
