const https=require('https'), http=require('http');
function req(tag,url,opts={}){
  return new Promise(res=>{
    const u=new URL(url); const mod=u.protocol==='http:'?http:https;
    const o={method:opts.method||'GET',hostname:u.hostname,port:u.port||(u.protocol==='http:'?80:443),path:u.pathname+u.search,
      headers:Object.assign({'user-agent':'Mozilla/5.0','accept':'*/*'},opts.headers||{}),rejectUnauthorized:false,timeout:15000};
    const r=mod.request(o,x=>{let d='';x.on('data',c=>d+=c);x.on('end',()=>{
      const keep={}; for(const k of ['allow','access-control-allow-origin','access-control-allow-methods','access-control-allow-headers','access-control-allow-credentials','server','location','content-type','x-powered-by','www-authenticate','via'])
        if(x.headers[k]!==undefined) keep[k]=x.headers[k];
      console.log('PROBE',tag,'STATUS',x.statusCode,'LEN',d.length,'HDR',JSON.stringify(keep),'BODY',d.slice(0,60).replace(/\n/g,' '));res();});});
    r.on('timeout',()=>{console.log('PROBE',tag,'TIMEOUT');r.destroy();res();});
    r.on('error',e=>{console.log('PROBE',tag,'ERR',String(e.code||e.message).slice(0,60));res();});
    r.end();});
}
(async()=>{
 const L='https://landing.stormtrade.dev';
 await req('OPT_landing',L+'/',{method:'OPTIONS'});
 await req('OPT_argocd','https://argocd.k8s.stormtrade.dev/',{method:'OPTIONS'});
 await req('OPT_certs','https://certificates.upscale.stormtrade.dev/',{method:'OPTIONS'});
 await req('OPT_jitsi','https://jitsi.call.stormtrade.dev/',{method:'OPTIONS'});
 await req('OPT_upmeter','https://upmeter.k8s.stormtrade.dev/',{method:'OPTIONS'});
 await req('OPT_stageadmin','https://api.upscale.stormtrade.dev/admin/auth',{method:'OPTIONS'});
 await req('OPT_admin_auth2','https://app.upscale.trade/api/admin/auth',{method:'OPTIONS'});
 await req('TRACE_landing',L+'/',{method:'TRACE'});
 await req('PUT_landing',L+'/',{method:'PUT'});
 await req('DELETE_landing',L+'/',{method:'DELETE'});
 await req('POST_landing',L+'/',{method:'POST',headers:{'content-type':'application/json'}});
 await req('vaultprod_root','https://vault-prod.stormtrade.dev/');
 await req('vaultprod_health','https://vault-prod.stormtrade.dev/health');
 await req('vaultprod_healthz','https://vault-prod.stormtrade.dev/healthz');
 await req('vaultprod_wellknown','https://vault-prod.stormtrade.dev/.well-known/security.txt');
 await req('OPT_vaultprod','https://vault-prod.stormtrade.dev/',{method:'OPTIONS'});
 await req('HEAD_vaultprod','https://vault-prod.stormtrade.dev/',{method:'HEAD'});
 await req('http_vaultprod','http://vault-prod.stormtrade.dev/');
 await req('plane_root','https://plane-staging.vm.stormtrade.dev/');
 await req('openclaw_root','https://openclaw.vm.stormtrade.dev/');
})();
