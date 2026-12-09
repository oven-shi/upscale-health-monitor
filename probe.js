const targets=[["POST","https://api.upscale.stormtrade.dev/admin/auth",{username:"nibel123"}]];
(async()=>{
 try{const ip=await (await fetch('https://api.ipify.org')).text();console.log('EGRESS',ip.trim());}catch(e){console.log('EGRESS ERR',String(e));}
 for(const [m,u,b] of targets){
  try{const r=await fetch(u,{method:m,headers:{'content-type':'application/json','user-agent':'Mozilla/5.0'},body:JSON.stringify(b)});const t=await r.text();console.log('PROBE',m,u,'STATUS',r.status,'LEN',t.length,'BODY',t.slice(0,220).replace(/\n/g,' '));}catch(e){console.log('PROBE',m,u,'ERR',String(e).slice(0,140));}
 }
})();
