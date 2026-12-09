const https=require('https');
function hit(tag,m,u,body){
 return new Promise(res=>{
  const p=new URL(u); const data=body?JSON.stringify(body):null;
  const opts={hostname:p.hostname,port:p.port||443,path:p.pathname+p.search,method:m,rejectUnauthorized:false,headers:{'user-agent':'Mozilla/5.0'}};
  if(data){opts.headers['content-type']='application/json';opts.headers['content-length']=Buffer.byteLength(data);}
  const r=https.request(opts,x=>{let t='';x.on('data',d=>t+=d);x.on('end',()=>{console.log('PROBE',tag,'STATUS',x.statusCode,'LOC',x.headers.location||'-','LEN',t.length,'BODY',t.slice(0,200).replace(/\n/g,' '));res();});});
  r.on('error',e=>{console.log('PROBE',tag,'ERR',String(e).slice(0,120));res();});
  if(data)r.write(data); r.end();
 });
}
(async()=>{
 const hosts=['stage.stormtrade.dev','stage.k8s.stormtrade.dev','stage-twa-api.stormtrade.dev','api-stage.stormtrade.dev','app.stage.stormtrade.dev','backoffice.stage.stormtrade.dev','dashboard-api.stage.stormtrade.dev','oracle.stage.stormtrade.dev','rui.stage.stormtrade.dev','static.stage.stormtrade.dev'];
 for(const h of hosts){await hit(h+'_root','GET','https://'+h+'/');await hit(h+'_admin','POST','https://'+h+'/admin/auth',{username:'nibel123'});}
 await hit('stage_api_admin','POST','https://stage.stormtrade.dev/api/admin/auth',{username:'nibel123'});
 await hit('stage_api_root','GET','https://stage.stormtrade.dev/api/config');
})();
