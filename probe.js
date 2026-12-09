const https=require('https');
function get(host,path){return new Promise(res=>{
 const req=https.request({host,path,method:'GET',timeout:15000,headers:{'user-agent':'Mozilla/5.0','accept':'application/json,*/*'},rejectUnauthorized:false},r=>{let b='';r.on('data',d=>{if(b.length<500000)b+=d});r.on('end',()=>res({status:r.statusCode,ct:r.headers['content-type']||'',len:b.length,body:b}));});
 req.on('timeout',()=>{req.destroy();res({status:'TIMEOUT',ct:'',len:0,body:''})});
 req.on('error',e=>res({status:'ERR',ct:'',len:0,body:String(e)}));req.end();});}
const H='api.stage.stormtrade.dev';
(async()=>{
 const sw=await get(H,'/v3-node-0/swagger/doc.json'); console.log('V3SW',sw.status,sw.len);
 try{const j=JSON.parse(sw.body);console.log('V3PATHS',Object.keys(j.paths||{}).length);for(const p of Object.keys(j.paths||{}))console.log('V3PATH',p,Object.keys(j.paths[p]).join(','));}catch(e){console.log('V3SW_ERR',String(e));}
 const mt=await get(H,'/v3-node-0/metrics'); console.log('METRICS',mt.status,mt.len);
 if(mt.body){const lines=mt.body.split('\n');const pick=lines.filter(l=>/host|url|endpoint|db|vault|sentry|kube|node|build|version|go_info|process_start|pod/i.test(l)&&!l.startsWith('#')).slice(0,40);console.log('METRICS_PICK\n'+pick.join('\n'));}
 const mk=await get(H,'/api/markets'); console.log('MARKETS',mk.status,mk.len);
 let mid=''; try{const a=JSON.parse(mk.body);mid=(a[0]&&(a[0].address||a[0].id))||'';}catch(e){}
 const T=['/api/telegram/users/1','/api/telegram/users/by-wallet/0:8221b1f3328861c26e213de1a3a5e214e7207090079107a93ef62dbee65fc9a2','/api/telegram/users/sync','/api/telegram/users/1/referrer','/api/telegram/users/1/has-connected-wallet','/api/trader-stats/leaderboard','/api/trader-stats/0:8221b1f3328861c26e213de1a3a5e214e7207090079107a93ef62dbee65fc9a2/profile','/api/config/ui-bootstrap','/api/storm-token/summary','/api/referral/referrer/0:8221b1f3328861c26e213de1a3a5e214e7207090079107a93ef62dbee65fc9a2/earnings','/api/vaults'];
 if(mid){T.push('/api/pre-market/'+encodeURIComponent(mid));T.push('/api/pre-market/'+encodeURIComponent(mid)+'/whitelist');}
 for(const p of T){const r=await get(H,p);console.log('PROBE',JSON.stringify({p,status:r.status,ct:r.ct,len:r.len,body:r.body.slice(0,200).replace(/\s+/g,' ')}));await new Promise(x=>setTimeout(x,3000));}
})();
