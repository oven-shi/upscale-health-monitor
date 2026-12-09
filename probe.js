const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';
const items=[
  {"method": "GET", "url": "https://api.stage.stormtrade.dev/api/internal", "tag": "s-internal"},
  {"method": "GET", "url": "https://api.stage.stormtrade.dev/api/admin", "tag": "s-admin"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/admin/auth", "tag": "s-admin-auth"},
  {"method": "GET", "url": "https://api.stage.stormtrade.dev/api/metrics", "tag": "s-metrics"},
  {"method": "GET", "url": "https://api.stage.stormtrade.dev/api/health", "tag": "s-health"},
  {"method": "GET", "url": "https://api.stage.stormtrade.dev/api/debug", "tag": "s-debug"},
  {"method": "GET", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "s-graphql"},
  {"method": "GET", "url": "https://api.stage.stormtrade.dev/api/version", "tag": "s-version"},
  {"method": "GET", "url": "https://api.stage.stormtrade.dev/api/export", "tag": "s-export"},
  {"method": "GET", "url": "https://api.stage.stormtrade.dev/api/users", "tag": "s-users"},
  {"method": "GET", "url": "https://api.stage.stormtrade.dev/api/telegram/users", "tag": "s-tg-users"},
  {"method": "GET", "url": "https://api.stage.stormtrade.dev/api/backups", "tag": "s-backups"},
  {"method": "GET", "url": "https://api-preprod.upscale.trade/internal", "tag": "p-internal"},
  {"method": "GET", "url": "https://api-preprod.upscale.trade/metrics", "tag": "p-metrics"},
  {"method": "GET", "url": "https://api-preprod.upscale.trade/health", "tag": "p-health"},
  {"method": "GET", "url": "https://api-preprod.upscale.trade/admin/debug", "tag": "p-admin-debug"},
  {"method": "GET", "url": "https://api-preprod.upscale.trade/graphql", "tag": "p-graphql"},
  {"method": "GET", "url": "https://api-preprod.upscale.trade/version", "tag": "p-version"},
  {"method": "GET", "url": "https://api-preprod.upscale.trade/debug", "tag": "p-debug"},
  {"method": "GET", "url": "https://api-preprod.upscale.trade/symbols", "tag": "p-symbols"},
  {"method": "GET", "url": "https://api-preprod.upscale.trade/accounts/gifts", "tag": "p-gifts"},
  {"method": "GET", "url": "https://api-preprod.upscale.trade/opposite-positions", "tag": "p-opposite"}
];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
for(const it of items){try{const h={'user-agent':UA,'accept':'application/json'};if(it.method==='POST')h['content-type']='application/json';const r=await fetch(it.url,{method:it.method||'GET',headers:h,body:it.body?JSON.stringify(it.body):undefined,redirect:'manual'});const t=await r.text();console.log('PROBE',it.tag,r.status,r.headers.get('location')||'-',t.length,'BODY',t.slice(0,200).replace(/\n/g,' '));}catch(e){console.log('PROBE',it.tag,'ERR',String(e).slice(0,100));}await sleep(2000);}})();
