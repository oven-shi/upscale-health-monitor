const https=require('https');
function req(tag,url,opts={}){
  return new Promise(res=>{const u=new URL(url);
    const o={method:opts.method||'GET',hostname:u.hostname,port:443,path:u.pathname+u.search,
      headers:Object.assign({'user-agent':'Mozilla/5.0','accept':'*/*'},opts.headers||{}),rejectUnauthorized:false,timeout:15000};
    const r=https.request(o,x=>{let d='';x.on('data',c=>d+=c);x.on('end',()=>{
      const keep={}; for(const k of ['allow','access-control-allow-origin','access-control-allow-methods','access-control-allow-headers','server','content-type','www-authenticate'])
        if(x.headers[k]!==undefined) keep[k]=x.headers[k];
      console.log('PROBE',tag,'STATUS',x.statusCode,'LEN',d.length,'HDR',JSON.stringify(keep),'BODY',d.slice(0,80).replace(/\n/g,' '));res();});});
    r.on('timeout',()=>{console.log('PROBE',tag,'TIMEOUT');r.destroy();res();});
    r.on('error',e=>{console.log('PROBE',tag,'ERR',String(e.code||e.message).slice(0,60));res();});
    r.end();});}
(async()=>{
 const S='https://api.upscale.stormtrade.dev';
 await req('OPT_nonexist',S+'/nonexistent-kuro-9f3a',{method:'OPTIONS'});
 await req('OPT_user',S+'/user',{method:'OPTIONS'});
 await req('OPT_refresh',S+'/auth/refresh',{method:'OPTIONS'});
 await req('OPT_docs',S+'/api-docs-json',{method:'OPTIONS'});
 await req('OPT_override_post',S+'/admin/auth',{method:'OPTIONS',headers:{'x-http-method-override':'POST','content-type':'application/json'}});
 await req('GET_override_opt',S+'/admin/auth',{method:'GET',headers:{'x-http-method-override':'OPTIONS'}});
 await req('OPT_prod_nonexist','https://app.upscale.trade/api/nonexistent-kuro-9f3a',{method:'OPTIONS'});
 await req('OPT_prod_user','https://app.upscale.trade/api/user',{method:'OPTIONS'});
})();
