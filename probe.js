const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';
const items=[
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-orders-ton", "ctype": "application/json", "raw": "{\"query\": \"{orders(trader:\\\"EQBQwk4uEjMlB54tkmVIuDQZSZivN3AT8ozcoa2ELqf2Im6U\\\"){__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-orders-evm", "ctype": "application/json", "raw": "{\"query\": \"{orders(trader:\\\"0x69f2ed780a4cec49e552dbcd35a60f41368bc362\\\"){__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-vault-ton", "ctype": "application/json", "raw": "{\"query\": \"{getVault(address:\\\"EQBQwk4uEjMlB54tkmVIuDQZSZivN3AT8ozcoa2ELqf2Im6U\\\"){__typename}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "q-market-evm", "ctype": "application/json", "raw": "{\"query\": \"{market(address:\\\"0x69f2ed780a4cec49e552dbcd35a60f41368bc362\\\"){__typename}}\"}"}
];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
for(const it of items){try{const h={'user-agent':UA,'accept':'application/json'};if(it.ctype)h['content-type']=it.ctype;const r=await fetch(it.url,{method:it.method||'GET',headers:h,body:it.raw||undefined,redirect:'manual'});const t=await r.text();console.log('PROBE',it.tag,r.status,r.headers.get('location')||'-',t.length,'BODY',t.slice(0,300).replace(/\n/g,' '));}catch(e){console.log('PROBE',it.tag,'ERR',String(e).slice(0,100));}await sleep(2000);}})();
