const https=require('https');
const targets=[
 ['boundary.stormtrade.dev','/'],
 ['boundary.stormtrade.dev','/v1/'],
 ['boundary.stormtrade.dev','/v1/scopes'],
 ['boundary.stormtrade.dev','/v1/scopes/global'],
 ['boundary.stormtrade.dev','/v1/auth-methods'],
 ['boundary.stormtrade.dev','/v1/controllers'],
 ['boundary.stormtrade.dev','/v1/health'],
 ['boundary.stormtrade.dev','/ui/'],
 ['boundary.stormtrade.dev','/v1/auth-tokens'],
 ['access.stormtrade.dev','/'],
 ['access.stormtrade.dev','/v1/'],
 ['access.stormtrade.dev','/v1/scopes'],
 ['access.stormtrade.dev','/v1/auth-methods'],
 ['access.stormtrade.dev','/v1/controllers'],
 ['access.stormtrade.dev','/v1/health'],
 ['access.stormtrade.dev','/ui/'],
 ['access.stormtrade.dev','/.well-known/openid-configuration']
];
function one(host,path){
 return new Promise(res=>{
  const req=https.request({host,path,method:'GET',rejectUnauthorized:false,timeout:12000,headers:{'user-agent':'Mozilla/5.0','accept':'*/*'}},r=>{
   let b='';r.on('data',d=>{if(b.length<4000)b+=d.toString()});r.on('end',()=>res('STATUS '+r.statusCode+' SERVER '+(r.headers.server||'-')+' LOC '+(r.headers.location||'-')+' LEN '+b.length+' BODY '+b.slice(0,200).replace(/\n/g,' ')));
  });
  req.on('timeout',()=>{req.destroy();res('TIMEOUT')});
  req.on('error',e=>res('ERR '+String(e).slice(0,120)));
  req.end();
 });
}
(async()=>{
 for(const [h,p] of targets){const r=await one(h,p);console.log('PROBE',h+p,r);await new Promise(x=>setTimeout(x,1200));}
})();
