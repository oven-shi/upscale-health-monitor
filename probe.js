const https=require('https'), http=require('http');
function req(tag,url,opts={}){
  return new Promise(res=>{
    const u=new URL(url);
    const mod=u.protocol==='http:'?http:https;
    const o={method:opts.method||'GET',hostname:u.hostname,port:u.port||(u.protocol==='http:'?80:443),path:u.pathname+u.search,headers:Object.assign({'user-agent':'Mozilla/5.0','accept':'*/*'},opts.headers||{}),rejectUnauthorized:false,timeout:15000};
    if(opts.absolute) o.path=url;
    const r=mod.request(o,x=>{
      let d='';x.on('data',c=>d+=c);x.on('end',()=>{
        console.log('PROBE',tag,'STATUS',x.statusCode,'LEN',d.length,'SERVER',x.headers.server||'-','LOC',x.headers.location||'-','CT',x.headers['content-type']||'-','BODY',d.slice(0,80).replace(/\n/g,' '));
        res();
      });
    });
    r.on('timeout',()=>{console.log('PROBE',tag,'TIMEOUT');r.destroy();res();});
    r.on('error',e=>{console.log('PROBE',tag,'ERR',String(e.code||e.message).slice(0,60));res();});
    r.end();
  });
}
(async()=>{
 const L='https://landing.stormtrade.dev';
 await req('landing_root',L+'/');
 await req('landing_favicon',L+'/favicon.ico');
 await req('landing_healthz',L+'/healthz');
 await req('landing_wellknown',L+'/.well-known/security.txt');
 await req('landing_assets',L+'/assets/');
 await req('landing_OPTIONS',L+'/',{method:'OPTIONS'});
 await req('landing_HEAD',L+'/',{method:'HEAD'});
 await req('landing_http80','http://landing.stormtrade.dev/');
 await req('landing_XFF',L+'/',{headers:{'x-forwarded-for':'127.0.0.1'}});
 await req('landing_CFIP',L+'/',{headers:{'cf-connecting-ip':'127.0.0.1'}});
 await req('landing_XREAL',L+'/',{headers:{'x-real-ip':'127.0.0.1'}});
 await req('landing_XFFchain',L+'/',{headers:{'x-forwarded-for':'127.0.0.1, 10.0.0.1'}});
 await req('landing_FWD',L+'/',{headers:{forwarded:'for=127.0.0.1'}});
 await req('landing_TCIP',L+'/',{headers:{'true-client-ip':'127.0.0.1'}});
 await req('argocd_ctl','https://argocd.k8s.stormtrade.dev/');
})();
