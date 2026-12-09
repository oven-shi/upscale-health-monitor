const https=require('https');
const targets=[
 ['api.stage.stormtrade.dev','/api/config'],
 ['api.stage.stormtrade.dev','/api/recent-trades'],
 ['api.stage.stormtrade.dev','/api/api-docs-json'],
 ['api.stage.stormtrade.dev','/api/openapi.json'],
 ['api.stage.stormtrade.dev','/api/telegram/whitelist/count'],
 ['api.stage.stormtrade.dev','/api/telegram/users/me'],
 ['api.stage.stormtrade.dev','/api/v3-node-0/swagger/doc.json'],
 ['api.stage.stormtrade.dev','/api/v3-node-0/metrics'],
 ['api.stage.stormtrade.dev','/api/v3-node-0/stats'],
 ['api.stage.stormtrade.dev','/api/tma-api'],
 ['api.stage.stormtrade.dev','/api/instant-trading/health'],
 ['api.stage.stormtrade.dev','/backoffice/api/banners'],
 ['api.stage.stormtrade.dev','/api/backoffice/api/banners'],
 ['api.stage.stormtrade.dev','/api/upscale/api/config'],
 ['anton.stage.stormtrade.dev','/api/v0/version']
];
function get(host,path){return new Promise(res=>{
 const req=https.request({host,path,method:'GET',timeout:12000,headers:{'user-agent':'Mozilla/5.0','accept':'application/json,*/*'},rejectUnauthorized:false},r=>{
  let b='';r.on('data',d=>{if(b.length<6000)b+=d});r.on('end',()=>res({host,path,status:r.statusCode,ct:r.headers['content-type']||'',len:b.length,body:b.slice(0,280).replace(/\s+/g,' ')}));});
 req.on('timeout',()=>{req.destroy();res({host,path,status:'TIMEOUT',ct:'',len:0,body:''})});
 req.on('error',e=>res({host,path,status:'ERR',ct:'',len:0,body:String(e).slice(0,120)}));
 req.end();});}
(async()=>{for(const [h,p] of targets){const r=await get(h,p);console.log('PROBE',JSON.stringify(r));await new Promise(x=>setTimeout(x,3000));}})();
