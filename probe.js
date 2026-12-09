process.env.NODE_TLS_REJECT_UNAUTHORIZED='0';
const https=require('https');
const H='template-renderer.stormtrade.dev', HU='template-renderer.upscale.stormtrade.dev';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function req(tag,host,method,path,body,headers,full){
 return new Promise(res=>{
  const opts={host,port:443,path,method,rejectUnauthorized:false,headers:Object.assign({'user-agent':'Mozilla/5.0','accept':'*/*'},headers||{})};
  if(body)opts.headers['content-type']=opts.headers['content-type']||'application/json';
  const r=https.request(opts,resp=>{let d=[];let n=0;resp.on('data',c=>{n+=c.length;if(n<200000)d.push(c);});resp.on('end',()=>{const b=Buffer.concat(d).toString('utf8');console.log('PROBE',tag,host,method,path,'STATUS',resp.statusCode,'LEN',n,'CT',resp.headers['content-type']||'-','BODY',(full?b:b.slice(0,220)).replace(/\n/g,' '));res();});});
  r.on('error',e=>{console.log('PROBE',tag,'ERR',String(e).slice(0,140));res();});
  r.setTimeout(20000,()=>{r.destroy();console.log('PROBE',tag,'TIMEOUT');res();});
  if(body)r.write(typeof body==='string'?body:JSON.stringify(body));
  r.end();
 });
}
(async()=>{
 const paths=['/actuator','/actuator/','/actuator/health','/actuator/info','/actuator/env','/actuator/heapdump','/actuator/mappings','/actuator/threaddump','/actuator/loggers','/actuator/configprops','/actuator/gateway/routes','/error','/'];
 for(const p of paths){await req('GET',H,'GET',p,null,null,p==='/' );await sleep(1100);}
 await req('GET',HU,'GET','/healthz');await sleep(1100);
 await req('GET',HU,'GET','/actuator/health');await sleep(1100);
 await req('GET',HU,'GET','/actuator/env');
})();
