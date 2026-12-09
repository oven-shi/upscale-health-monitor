process.env.NODE_TLS_REJECT_UNAUTHORIZED='0';
const https=require('https');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function req(tag,host,method,path,body){
 return new Promise(res=>{
  const opts={host,port:443,path,method,rejectUnauthorized:false,headers:{'user-agent':'Mozilla/5.0','accept':'*/*'}};
  if(body)opts.headers['content-type']='application/json';
  const r=https.request(opts,resp=>{let d=[];let n=0;resp.on('data',c=>{n+=c.length;if(n<300000)d.push(c);});resp.on('end',()=>{const b=Buffer.concat(d).toString('utf8');console.log('PROBE',tag,host,method,path,'STATUS',resp.statusCode,'LEN',n,'CT',resp.headers['content-type']||'-','BODY',JSON.stringify(b.slice(0,300)));res();});});
  r.on('error',e=>{console.log('PROBE',tag,'ERR',String(e).slice(0,140));res();});
  r.setTimeout(18000,()=>{r.destroy();console.log('PROBE',tag,'TIMEOUT');res();});
  if(body)r.write(JSON.stringify(body));
  r.end();
 });
}
(async()=>{
 await req('EXACT','template-renderer.stormtrade.dev','GET','/');
 await sleep(1000);
 await req('EXACT','template-renderer.stormtrade.dev','GET','/actuator/health');
 await sleep(1000);
 await req('OPTIONS','template-renderer.stormtrade.dev','OPTIONS','/');
 await sleep(1000);
 await req('HEAD','template-renderer.stormtrade.dev','HEAD','/healthz');
 await sleep(1000);
 const r3=['/api/v1/render','/api/render/template','/v1/templates','/documents','/html-to-pdf','/screenshot','/og','/meta','/render/1','/templates/1','/api/templates','/v1/html'];
 for(const p of r3){await req('R3','template-renderer.stormtrade.dev','GET',p);await sleep(900);}
 for(const h of ['certificates.stormtrade.dev','render.stormtrade.dev','templates.stormtrade.dev','pdf.stormtrade.dev','og.stormtrade.dev']){
  await req('HOST',h,'GET','/');await sleep(900);
  await req('HOST',h,'GET','/healthz');await sleep(900);
 }
})();
