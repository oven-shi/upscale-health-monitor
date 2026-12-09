const list=[
 ['GET','https://api.storm.tg/backoffice/api/banners'],
 ['GET','https://api.storm.tg/backoffice/api/alerts'],
 ['GET','https://api.storm.tg/backoffice/api/alert/0'],
 ['GET','https://api.storm.tg/backoffice/api/alert/2'],
 ['GET','https://api.storm.tg/backoffice/api/notifications'],
 ['GET','https://api.storm.tg/backoffice/api/promos'],
 ['GET','https://api.storm.tg/backoffice/api/promo'],
 ['GET','https://api.storm.tg/backoffice/api/referrals'],
 ['GET','https://api.storm.tg/backoffice/api/users'],
 ['GET','https://api.storm.tg/backoffice/api/me'],
 ['GET','https://api.storm.tg/backoffice/api/auth/login'],
 ['GET','https://api.storm.tg/backoffice/api/login'],
 ['GET','https://api.storm.tg/backoffice/api/admin/auth'],
 ['GET','https://api.storm.tg/backoffice/api/stats'],
 ['GET','https://api.storm.tg/backoffice/api/healthz'],
 ['GET','https://api.storm.tg/backoffice/api/metrics'],
 ['GET','https://api.storm.tg/backoffice/api/swagger-json'],
 ['GET','https://api.storm.tg/backoffice/api/openapi.json'],
 ['GET','https://api.storm.tg/backoffice/'],
 ['GET','https://api.storm.tg/backoffice/api/zzz-not-a-route']
];
(async()=>{for(const [m,u] of list){try{const r=await fetch(u,{method:m,headers:{'user-agent':'Mozilla/5.0','accept':'*/*'},redirect:'manual'});const t=await r.text();console.log('Q',m,u,'ST',r.status,'LEN',t.length,'CT',r.headers.get('content-type')||'-','B',t.slice(0,220).replace(/\n/g,' '));}catch(e){console.log('Q',m,u,'ERR',String(e).slice(0,120));}await new Promise(r=>setTimeout(r,1200));}})();
