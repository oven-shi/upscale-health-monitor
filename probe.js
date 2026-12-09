const https=require('https'); const dns=require('dns'); const {execSync}=require('child_process');
function req(method,url,headers,body){ return new Promise(res=>{ const u=new URL(url); const opt={method,hostname:u.hostname,port:u.port||443,path:u.pathname+u.search,headers:Object.assign({'user-agent':'Mozilla/5.0'},headers||{}),rejectUnauthorized:false,timeout:15000}; if(body){opt.headers['content-type']='application/json';} const r=https.request(opt,x=>{let d='';x.on('data',c=>d+=c);x.on('end',()=>res({status:x.statusCode,loc:x.headers.location||'-',body:d.slice(0,200).replace(/\n/g,' ')}));}); r.on('error',e=>res({status:'ERR',body:String(e).slice(0,120)})); r.on('timeout',()=>{r.destroy();res({status:'TIMEOUT',body:''})}); if(body)r.write(JSON.stringify(body)); r.end();});}
(async()=>{
 let ip4='',ip6='',dns6=[];
 try{ip4=execSync('curl -s -m 10 https://ipv4.icanhazip.com').toString().trim();}catch(e){ip4='ERR';}
 try{ip6=execSync('curl -6 -s -m 10 https://ipv6.icanhazip.com').toString().trim();}catch(e){ip6='ERR';}
 try{dns6=await dns.promises.resolve6('api.upscale.stormtrade.dev');}catch(e){dns6=['none'];}
 console.log('EGRESS4',ip4,'EGRESS6',ip6,'AAAA_stage',JSON.stringify(dns6));
 const probes=[
  ['POST','https://api.upscale.stormtrade.dev/admin/auth',{'content-type':'application/json'},{username:'nibel123'}],
  ['GET','https://api.upscale.stormtrade.dev/config',null,null],
  ['GET','https://argocd.k8s.stormtrade.dev/',null,null],
  ['GET','https://app.upscale.trade/api/config',null,null],
  ['GET','https://api.upscale.trade/config',null,null],
  ['GET','https://upscale.trade/',null,null],
  ['GET','https://api.storm.tg/backoffice/api/banners',{'referer':'https://app.storm.tg/','origin':'https://app.storm.tg'},null],
 ];
 for(const [m,u,h,b] of probes){ const r=await req(m,u,h,b); console.log('PROBE',m,u,'STATUS',r.status,'LOC',r.loc,'BODY',r.body); await new Promise(s=>setTimeout(s,2500)); }
 const enc=encodeURIComponent('https://www.upscale.trade/');
 const r1=await req('GET','https://upscale.trade/_next/image;.png?url='+enc+'&w=64&q=75',null,null);
 console.log('PROBE optimizer_www_to_apex STATUS',r1.status,'BODY',r1.body); await new Promise(s=>setTimeout(s,2500));
 const enc2=encodeURIComponent('https://upscale.trade/');
 const r2=await req('GET','https://upscale.trade/_next/image;.png?url='+enc2+'&w=64&q=75',null,null);
 console.log('PROBE optimizer_apex_direct STATUS',r2.status,'BODY',r2.body);
})();
