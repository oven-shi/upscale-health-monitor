const targets=[
 ['POST','https://api.upscale.stormtrade.dev/admin/auth',{username:'nibel123'}],
 ['POST','https://api.stage.stormtrade.dev/admin/auth',{username:'nibel123'}],
 ['POST','https://api-stage.stormtrade.dev/admin/auth',{username:'nibel123'}],
 ['POST','https://app.upscale.stormtrade.dev/api/admin/auth',{username:'nibel123'}],
 ['POST','https://stage.stormtrade.dev/admin/auth',{username:'nibel123'}],
 ['POST','https://api.stormtrade.dev/admin/auth',{username:'nibel123'}],
 ['POST','https://api.preprod.stormtrade.dev/admin/auth',{username:'nibel123'}],
 ['GET','https://api.upscale.stormtrade.dev/config',null],
 ['GET','https://api.stage.stormtrade.dev/config',null],
 ['GET','https://api-stage.stormtrade.dev/config',null],
 ['GET','https://app.upscale.stormtrade.dev/api/config',null],
 ['GET','https://stage.stormtrade.dev/',null],
 ['GET','https://api.stormtrade.dev/',null],
 ['GET','https://api.preprod.stormtrade.dev/config',null],
 ['GET','https://api.upscale.stormtrade.dev/admin/auth',null],
 ['GET','https://api.upscale.stormtrade.dev/api/admin/auth',null]
];
(async()=>{
 try{const ip=await (await fetch('https://ifconfig.me/ip')).text();console.log('EGRESS',ip.trim());}catch(e){console.log('EGRESS ERR',String(e).slice(0,80));}
 for(const [m,u,b] of targets){
  try{
   const h={'user-agent':'Mozilla/5.0'}; if(b)h['content-type']='application/json';
   const r=await fetch(u,{method:m,headers:h,body:b?JSON.stringify(b):undefined,redirect:'manual'});
   const t=await r.text();
   console.log('RES',m,u,'STATUS',r.status,'LOC',r.headers.get('location')||'-','LEN',t.length,'BODY',t.slice(0,200).replace(/\n/g,' '));
  }catch(e){console.log('RES',m,u,'ERR',String(e).slice(0,120));}
 }
})();
