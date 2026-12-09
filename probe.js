const https=require('https');
const t=[
 ['netbird.stormtrade.dev','//example.com','netbird_norm'],
 ['netbird.stormtrade.dev','/%2f%2fexample.com','netbird_pct'],
 ['academy.stormtrade.dev','//example.com','academy_norm'],
 ['app.stage.stormtrade.dev','//example.com','appstage_norm'],
 ['api.stage.stormtrade.dev','//example.com','apistage_norm'],
 ['oracle.upscale.trade','//example.com','oracle_norm'],
 ['mcp.upscale.trade','//example.com','mcp_norm'],
 ['feeds.upscale.trade','//example.com','feeds_norm'],
 ['static.upscale.trade','//example.com','static_norm'],
 ['mirror.upscale.trade','//example.com','mirror_norm'],
 ['ru.upscale.trade','//example.com','ru_norm'],
 ['strapi.upscale.trade','//example.com','strapi_norm'],
 ['app-preprod.upscale.trade','//example.com','apppre_norm'],
 ['api-preprod.upscale.trade','//example.com','apipre_norm'],
 ['translate.stormtrade.dev','//example.com','tolgeestorm_norm'],
 ['mcp.upscale.stormtrade.dev','//example.com','mcpstage_norm'],
 ['docs.upscale.trade','//example.com','docs_norm2'],
 ['www.upscale.trade','/%5c%5cexample.com','www_pctbs']
];
function req(host,path){return new Promise(res=>{const o={hostname:host,port:443,path:path,method:'GET',headers:{'user-agent':'Mozilla/5.0','accept':'*/*'},rejectUnauthorized:false,timeout:15000};const r=https.request(o,x=>{let b='';x.on('data',d=>b+=d);x.on('end',()=>res({s:x.statusCode,loc:x.headers.location||'-',len:b.length,body:b.slice(0,80)}));});r.on('error',e=>res({s:'ERR',loc:String(e).slice(0,60),len:0,body:''}));r.on('timeout',()=>{r.destroy();res({s:'TO',loc:'-',len:0,body:''})});r.end();});}
(async()=>{
 for(const [h,p,tag] of t){const r=await req(h,p);console.log('PROBE',tag,h,p,'S',r.s,'LOC',r.loc,'LEN',r.len,'B',r.body.replace(/\n/g,' '));await new Promise(z=>setTimeout(z,2500));}
})();
