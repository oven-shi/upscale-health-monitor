const list=[
 ['POST','https://api.storm.tg/backoffice/api/banners'],
 ['PUT','https://api.storm.tg/backoffice/api/banners'],
 ['PATCH','https://api.storm.tg/backoffice/api/banners'],
 ['DELETE','https://api.storm.tg/backoffice/api/banners'],
 ['POST','https://api.storm.tg/backoffice/api/alert/1'],
 ['PUT','https://api.storm.tg/backoffice/api/alert/1'],
 ['POST','https://api.storm.tg/backoffice/api/alert'],
 ['OPTIONS','https://api.storm.tg/backoffice/api/banners']
];
(async()=>{for(const [m,u] of list){try{const r=await fetch(u,{method:m,headers:{'user-agent':'Mozilla/5.0','accept':'*/*','content-type':'application/json'},body:(m==='POST'||m==='PUT'||m==='PATCH')?'{}':undefined,redirect:'manual'});const t=await r.text();console.log('W',m,u,'ST',r.status,'LEN',t.length,'CT',r.headers.get('content-type')||'-','B',t.slice(0,180).replace(/\n/g,' '));}catch(e){console.log('W',m,u,'ERR',String(e).slice(0,120));}await new Promise(r=>setTimeout(r,1200));}})();
