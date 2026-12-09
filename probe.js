const https=require('https');
const hosts=[
 'certificates.stormtrade.dev',
 'certificates.upscale.stormtrade.dev',
 'certificates.upscale-preprod.stormtrade.dev',
 'landing.stormtrade.dev',
 'landing.upscale.stormtrade.dev',
 'static-ui.stormtrade.dev',
 'stage-twa-api.stormtrade.dev',
 'landing.k8s.stormtrade.dev',
 'whm.landing.k8s.stormtrade.dev'
];
const paths=['/','/health','/healthz','/api','/config','/env-config.js','/robots.txt','/api-docs-json'];
function get(host,path){return new Promise(res=>{
 const req=https.request({host,port:443,path,method:'GET',rejectUnauthorized:false,timeout:15000,headers:{'user-agent':'Mozilla/5.0','accept':'*/*'}},r=>{
  let b='';r.on('data',d=>{if(b.length<20000)b+=d.toString()});
  r.on('end',()=>{const t=(b.match(/<title>([^<]*)/i)||[])[1]||'-';res({s:r.statusCode,len:b.length,srv:r.headers['server']||'-',loc:r.headers['location']||'-',ct:r.headers['content-type']||'-',title:t,body:b.slice(0,160).replace(/\n/g,' ')})});
 });
 req.on('error',e=>res({err:String(e).slice(0,80)}));
 req.on('timeout',()=>{req.destroy();res({err:'timeout'})});
 req.end();
});}
(async()=>{
 for(const h of hosts){for(const p of paths){
  let o;try{o=await get(h,p)}catch(e){o={err:String(e).slice(0,80)}}
  if(o.err)console.log('PROBE',h+p,'ERR',o.err);
  else console.log('PROBE',h+p,'STATUS',o.s,'LEN',o.len,'SRV',o.srv,'CT',o.ct,'LOC',o.loc,'TITLE',o.title,'BODY',o.body);
  await new Promise(r=>setTimeout(r,3000));
 }}
})();
