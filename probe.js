const https=require('https');
function hit(tag,m,u,body){return new Promise(res=>{const p=new URL(u);const data=body?JSON.stringify(body):null;const opts={hostname:p.hostname,port:p.port||443,path:p.pathname+p.search,method:m,rejectUnauthorized:false,headers:{'user-agent':'Mozilla/5.0'}};if(data){opts.headers['content-type']='application/json';opts.headers['content-length']=Buffer.byteLength(data);}const r=https.request(opts,x=>{let t='';x.on('data',d=>t+=d);x.on('end',()=>{console.log('PROBE',tag,'STATUS',x.statusCode,'LEN',t.length,'BODY',t.slice(0,260).replace(/\n/g,' '));res();});});r.on('error',e=>{console.log('PROBE',tag,'ERR',String(e).slice(0,120));res();});if(data)r.write(data);r.end();});}
(async()=>{
 await hit('appstage_meta','GET','https://app.stage.stormtrade.dev/');
 await hit('appstage_apiconfig','GET','https://app.stage.stormtrade.dev/api/config');
 await hit('appstage_api_adminauth','POST','https://app.stage.stormtrade.dev/api/admin/auth',{username:'nibel123'});
 await hit('appstage_api_user','GET','https://app.stage.stormtrade.dev/api/user');
 await hit('upscalestage_apiconfig','GET','https://app.upscale.stormtrade.dev/api/config');
 await hit('upscalestage_api_adminauth','POST','https://app.upscale.stormtrade.dev/api/admin/auth',{username:'nibel123'});
 await hit('dash_config','GET','https://dashboard-api.stage.stormtrade.dev/api/config');
 await hit('dash_users','GET','https://dashboard-api.stage.stormtrade.dev/api/users');
})();
