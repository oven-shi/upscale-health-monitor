const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';
const items=[
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "gql-api-json", "ctype": "application/json", "raw": "{\"query\": \"{__schema{queryType{name} mutationType{name} types{name kind}}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/graphql", "tag": "gql-root-json", "ctype": "application/json", "raw": "{\"query\": \"{__schema{queryType{name} mutationType{name} types{name kind}}}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "gql-typename", "ctype": "application/json", "raw": "{\"query\": \"{__typename}\"}"},
  {"method": "POST", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "gql-form", "ctype": "application/graphql", "raw": "{__typename}"},
  {"method": "GET", "url": "https://api.stage.stormtrade.dev/api/graphql", "tag": "gql-get"},
  {"method": "GET", "url": "https://api.stage.stormtrade.dev/graphiql", "tag": "graphiql"}
];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
for(const it of items){try{const h={'user-agent':UA,'accept':'application/json'};if(it.ctype)h['content-type']=it.ctype;const r=await fetch(it.url,{method:it.method||'GET',headers:h,body:it.raw||undefined,redirect:'manual'});const t=await r.text();console.log('PROBE',it.tag,r.status,r.headers.get('location')||'-',t.length,'BODY',t.slice(0,300).replace(/\n/g,' '));}catch(e){console.log('PROBE',it.tag,'ERR',String(e).slice(0,100));}await sleep(2000);}})();
