const https=require('https');
function get(host,path,method){return new Promise(res=>{
 const req=https.request({host,path,method:method||'GET',timeout:15000,headers:{'user-agent':'Mozilla/5.0','accept':'application/json,*/*'},rejectUnauthorized:false},r=>{let b='';r.on('data',d=>{if(b.length<600000)b+=d});r.on('end',()=>res({status:r.statusCode,ct:r.headers['content-type']||'',len:b.length,body:b}));});
 req.on('timeout',()=>{req.destroy();res({status:'TIMEOUT',ct:'',len:0,body:''})});req.on('error',e=>res({status:'ERR',ct:'',len:0,body:String(e)}));req.end();});}
const H='api.stage.stormtrade.dev';
(async()=>{
 const mt=await get(H,'/v3-node-0/metrics'); const ls=mt.body.split('\n').filter(l=>/^(go_info|process_start_time_seconds|process_cpu_seconds_total)|url=|endpoint=/.test(l)).slice(0,15); console.log('METRICS2',mt.status,mt.len); for(const l of ls) console.log('MET',l.slice(0,200));
 const mk=await get(H,'/api/markets'); let ids=[]; try{const a=JSON.parse(mk.body); if(Array.isArray(a)){for(const x of a.slice(0,3)) ids.push(x.address||x.id||x.market||'');}}catch(e){}
 console.log('IDS',JSON.stringify(ids));
 const T=[['/tma-api/telegram/users/sync','GET'],['/tma-api/telegram/users/me','GET'],['/tma-api/webhook','GET'],['/api/trader-stats/leaderboard?period=1','GET'],['/api/trader-stats/0:8221b1f3328861c26e213de1a3a5e214e7207090079107a93ef62dbee65fc9a2/profile?period=1','GET'],['/api/telegram/users/by-wallet/0:bace67070aa9b99801698deed63b545f53f0a2295b2ebff5b76a15644b81b9e7','GET'],['/api/telegram/users/me/prepare-share-message','GET']];
 for(const id of ids.slice(0,2)){ if(id){T.push(['/api/pre-market/'+encodeURIComponent(id),'GET']);T.push(['/api/pre-market/'+encodeURIComponent(id)+'/whitelist','GET']);} }
 for(const [p,m] of T){const r=await get(H,p,m);console.log('PROBE',JSON.stringify({p,m,status:r.status,ct:r.ct,len:r.len,body:r.body.slice(0,200).replace(/\s+/g,' ')}));await new Promise(x=>setTimeout(x,3000));}
})();
