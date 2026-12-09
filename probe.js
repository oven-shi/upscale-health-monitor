const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';
const items=[
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-mark", "ctype": "application/json", "raw": "{\"query\": \"{mark{__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-user", "ctype": "application/json", "raw": "{\"query\": \"{user{__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-order", "ctype": "application/json", "raw": "{\"query\": \"{order{__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-posit", "ctype": "application/json", "raw": "{\"query\": \"{posit{__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-stat", "ctype": "application/json", "raw": "{\"query\": \"{stat{__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-conf", "ctype": "application/json", "raw": "{\"query\": \"{conf{__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-tele", "ctype": "application/json", "raw": "{\"query\": \"{tele{__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-admini", "ctype": "application/json", "raw": "{\"query\": \"{admini{__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-referra", "ctype": "application/json", "raw": "{\"query\": \"{referra{__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-heal", "ctype": "application/json", "raw": "{\"query\": \"{heal{__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-market", "ctype": "application/json", "raw": "{\"query\": \"{market{__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-viewer", "ctype": "application/json", "raw": "{\"query\": \"{viewer{__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-me", "ctype": "application/json", "raw": "{\"query\": \"{me{__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-trad", "ctype": "application/json", "raw": "{\"query\": \"{trad{__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-vault", "ctype": "application/json", "raw": "{\"query\": \"{vault{__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-balance", "ctype": "application/json", "raw": "{\"query\": \"{balance{__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-account", "ctype": "application/json", "raw": "{\"query\": \"{account{__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-event", "ctype": "application/json", "raw": "{\"query\": \"{event{__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-leader", "ctype": "application/json", "raw": "{\"query\": \"{leader{__typename}}\"}"}
];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
for(const it of items){try{const h={'user-agent':UA,'accept':'application/json'};if(it.ctype)h['content-type']=it.ctype;const r=await fetch(it.url,{method:it.method||'GET',headers:h,body:it.raw||undefined,redirect:'manual'});const t=await r.text();console.log('PROBE',it.tag,r.status,r.headers.get('location')||'-',t.length,'BODY',t.slice(0,300).replace(/\n/g,' '));}catch(e){console.log('PROBE',it.tag,'ERR',String(e).slice(0,100));}await sleep(2000);}})();
