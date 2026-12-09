const https=require('https');
function get(host,path){return new Promise(res=>{
 const req=https.request({host,path,method:'GET',timeout:12000,headers:{'user-agent':'Mozilla/5.0','accept':'application/json,*/*'},rejectUnauthorized:false},r=>{let b='';r.on('data',d=>{if(b.length<400000)b+=d});r.on('end',()=>res({status:r.statusCode,ct:r.headers['content-type']||'',len:b.length,body:b}));});
 req.on('timeout',()=>{req.destroy();res({status:'TIMEOUT',ct:'',len:0,body:''})});
 req.on('error',e=>res({status:'ERR',ct:'',len:0,body:String(e)}));req.end();});}
(async()=>{
 const s=await get('api.stage.stormtrade.dev','/api/api-docs-json');
 console.log('SWAGGER',s.status,s.len);
 try{const j=JSON.parse(s.body);const ps=Object.keys(j.paths||{});
  console.log('PATHS_COUNT',ps.length);
  for(const p of ps) console.log('PATH',p,Object.keys(j.paths[p]).join(','));
  console.log('SEC',JSON.stringify(j.components&&j.components.securitySchemes||{}));
 }catch(e){console.log('PARSE_ERR',String(e));}
 const T=[['api.stage.stormtrade.dev','/v3-node-0/swagger/doc.json'],['api.stage.stormtrade.dev','/v3-node-0/metrics'],['api.stage.stormtrade.dev','/v3-node-0/stats'],['api.stage.stormtrade.dev','/tma-api'],['api.stage.stormtrade.dev','/instant-trading/'],['api.stage.stormtrade.dev','/backoffice/api/alert/1'],['api.stage.stormtrade.dev','/api/integrations/tonradar/aggregated'],['api.stage.stormtrade.dev','/api/stats/cumulative'],['api.stage.stormtrade.dev','/api/telegram/whitelist']];
 for(const [h,p] of T){const r=await get(h,p);console.log('PROBE',JSON.stringify({h,p,status:r.status,ct:r.ct,len:r.len,body:r.body.slice(0,220).replace(/\s+/g,' ')}));await new Promise(x=>setTimeout(x,3000));}
})();
