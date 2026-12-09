const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';
const items=[
  {"method": "GET", "url": "https://api.upscale.trade/internal", "tag": "b-internal"},
  {"method": "GET", "url": "https://api.upscale.trade/metrics", "tag": "b-metrics"},
  {"method": "GET", "url": "https://api.upscale.trade/health", "tag": "b-health"},
  {"method": "GET", "url": "https://api.upscale.trade/system/info", "tag": "b-system-info"},
  {"method": "GET", "url": "https://api.upscale.trade/admin/debug", "tag": "b-admin-debug"},
  {"method": "GET", "url": "https://api.upscale.trade/graphql", "tag": "b-graphql"},
  {"method": "GET", "url": "https://api.upscale.trade/version", "tag": "b-version"},
  {"method": "GET", "url": "https://api.upscale.trade/.env", "tag": "b-env"},
  {"method": "GET", "url": "https://api.upscale.trade/ops", "tag": "b-ops"},
  {"method": "GET", "url": "https://api.upscale.trade/integrations/user-stats", "tag": "b-integrations"},
  {"method": "GET", "url": "https://api.upscale.trade/debug/vars", "tag": "b-debug-vars"},
  {"method": "POST", "url": "https://api.upscale.trade/graphql", "tag": "b-graphql-post"},
  {"method": "GET", "url": "https://mcp.upscale.trade/mcp/authorize", "tag": "m-mcp-authorize"},
  {"method": "GET", "url": "https://mcp.upscale.trade/health", "tag": "m-health"},
  {"method": "GET", "url": "https://mcp.upscale.trade/metrics", "tag": "m-metrics"},
  {"method": "GET", "url": "https://mcp.upscale.trade/.well-known/openid-configuration", "tag": "m-wellknown"}
];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 for(const it of items){
  try{
   const h={'user-agent':UA,'accept':'application/json'};
   if(it.method==='POST')h['content-type']='application/json';
   const r=await fetch(it.url,{method:it.method||'GET',headers:h,body:it.body?JSON.stringify(it.body):undefined,redirect:'manual'});
   const t=await r.text();
   console.log('PROBE',it.tag,r.status,r.headers.get('location')||'-',t.length,'BODY',t.slice(0,220).replace(/\n/g,' '));
  }catch(e){console.log('PROBE',it.tag,'ERR',String(e).slice(0,120));}
  await sleep(2000);
 }
})();
