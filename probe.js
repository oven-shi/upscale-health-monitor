const targets=[
 ['GET','https://api.upscale.stormtrade.dev/config',null],
 ['GET','https://api.upscale.stormtrade.dev/admin/auth',null],
 ['POST','https://api.upscale.stormtrade.dev/admin/auth',{username:'nibel123'}],
 ['POST','https://api.upscale.stormtrade.dev/admin/auth',{username:'nibel123'}],
 ['GET','https://app.upscale.stormtrade.dev/api/config',null],
 ['GET','https://app.upscale.stormtrade.dev/',null]
];
(async()=>{
 for(const [m,u,b] of targets){
  try{
   const h={'user-agent':'Mozilla/5.0'}; if(b)h['content-type']='application/json';
   const r=await fetch(u,{method:m,headers:h,body:b?JSON.stringify(b):undefined,redirect:'manual'});
   const t=await r.text();
   console.log('PROBE',m,u,'STATUS',r.status,'LOC',r.headers.get('location')||'-','SRV',r.headers.get('server')||'-','LEN',t.length,'BODY',t.slice(0,200).replace(/\n/g,' '));
  }catch(e){console.log('PROBE',m,u,'ERR',String(e).slice(0,140));}
  await new Promise(r=>setTimeout(r,1500));
 }
})();
