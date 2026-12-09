const list=[
 ['GET','https://api.storm.tg/backoffice/api/banners'],
 ['GET','https://api.storm.tg/backoffice/api/alert/1'],
 ['GET','https://api.storm.tg/backoffice/api/auth'],
 ['GET','https://api.storm.tg/backoffice/api/version'],
 ['GET','https://api.storm.tg/backoffice/api/config'],
 ['GET','https://api.storm.tg/backoffice/api/swagger'],
 ['GET','https://api.storm.tg/backoffice/api/api-docs'],
 ['GET','https://api.storm.tg/backoffice/api/users'],
 ['GET','https://api.storm.tg/backoffice/api/admin'],
 ['GET','https://api.storm.tg/backoffice/api/health'],
 ['GET','https://api5.storm.tg/backoffice/api/banners'],
 ['GET','https://api.stormtrade.sh/backoffice/api/banners'],
 ['GET','https://api.storm.tg/api/config?format=compact']
];
(async()=>{
 try{const ip=await (await fetch('https://ifconfig.me')).text();console.log('EGRESS',ip.trim());}catch(e){}
 for(const [m,u] of list){
  try{const r=await fetch(u,{method:m,headers:{'user-agent':'Mozilla/5.0','accept':'*/*'},redirect:'manual'});const t=await r.text();
   console.log('P',m,u,'ST',r.status,'LEN',t.length,'LOC',r.headers.get('location')||'-','B',t.slice(0,240).replace(/\n/g,' '));
  }catch(e){console.log('P',m,u,'ERR',String(e).slice(0,140));}
  await new Promise(r=>setTimeout(r,1200));
 }
})();
