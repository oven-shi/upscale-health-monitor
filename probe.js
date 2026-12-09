const https=require('https');
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';
function get(host,path){return new Promise(res=>{
 const req=https.request({host,port:443,path,method:'GET',rejectUnauthorized:false,headers:{'user-agent':UA,'accept':'*/*'},timeout:12000},r=>{
  let b='';r.on('data',d=>b+=d);r.on('end',()=>res({host,path,status:r.statusCode,len:b.length,server:r.headers['server']||'-',body:b.slice(0,240).replace(/\n/g,' ')}));
 });
 req.on('timeout',()=>{req.destroy();res({host,path,status:'TIMEOUT',len:0,server:'-',body:''})});
 req.on('error',e=>res({host,path,status:'ERR',len:0,server:'-',body:String(e).slice(0,100)}));
 req.end();
});}
const targets=[];
for(const p of ['/v1/sys/health','/v1/sys/init','/v1/sys/seal-status','/v1/sys/mounts','/v1/sys/leader','/v1/sys/auth','/v1/auth/','/ui/','/v1/secret/data','/v1/sys/version','/health','/metrics']) targets.push(['stronghold.stormtrade.dev',p]);
for(const p of ['/v1/sys/health','/ui/','/v1/sys/init']) targets.push(['stronghold.k8s.stormtrade.dev',p]);
for(const p of ['/v1/sys/health','/v1/sys/init']) targets.push(['vault-prod.stormtrade.dev',p]);
targets.push(['vault-stage.stormtrade.dev','/v1/sys/health']);
for(const p of ['/v1/sys/health','/v1/sys/init']) targets.push(['vault-api.stormtrade.sh',p]);
(async()=>{for(const [h,p] of targets){const r=await get(h,p);console.log('PROBE',r.host,r.path,'STATUS',r.status,'LEN',r.len,'SERVER',r.server,'BODY',r.body);await new Promise(x=>setTimeout(x,1200));}})();
