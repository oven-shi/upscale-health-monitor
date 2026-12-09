const https=require('https');
const hosts=[
 'gitlab.stormtrade.dev','gitlab.k8s.stormtrade.dev','jenkins.stormtrade.dev','ci.stormtrade.dev',
 'drone.stormtrade.dev','woodpecker.stormtrade.dev','teamcity.stormtrade.dev','build.stormtrade.dev',
 'builders.stormtrade.dev','buildkite.stormtrade.dev','runners.stormtrade.dev','pipelines.stormtrade.dev',
 'argocd.stormtrade.dev','harbor.stormtrade.dev','nexus.stormtrade.dev','registry.stormtrade.dev'
];
function get(h,p){return new Promise(res=>{
 const req=https.request({host:h,path:p,method:'GET',rejectUnauthorized:false,timeout:12000,headers:{'user-agent':'Mozilla/5.0','accept':'*/*'}},r=>{
  let b='';r.on('data',d=>{if(b.length<600)b+=d});r.on('end',()=>res({h,p,st:r.statusCode,len:r.headers['content-length']||'',ct:r.headers['content-type']||'',srv:r.headers['server']||'',loc:r.headers['location']||'',body:b.slice(0,80).replace(/\s+/g,' ')}));
 });
 req.on('timeout',()=>{req.destroy();res({h,p,st:'TIMEOUT'})});req.on('error',e=>res({h,p,st:'ERR',body:String(e).slice(0,80)}));req.end();
});}
(async()=>{for(const h of hosts){const r=await get(h,'/');console.log('PROBE',JSON.stringify(r));await new Promise(x=>setTimeout(x,3000));}})();
