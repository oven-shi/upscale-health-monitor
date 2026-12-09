const https=require('https');
function get(host,path){
 return new Promise(res=>{
  const req=https.request({host,port:443,path:path||'/',method:'GET',rejectUnauthorized:false,timeout:8000,headers:{'user-agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64)','accept':'*/*'}},r=>{
   let d=''; r.on('data',c=>{if(d.length<4000)d+=c.toString()}); r.on('end',()=>res({s:r.statusCode,h:r.headers,b:d}));
  });
  req.on('timeout',()=>{req.destroy();res({s:'TIMEOUT'})});
  req.on('error',e=>res({s:'ERR',e:String(e).slice(0,70)}));
  req.end();
 });
}
const hosts=[
 ['auth-admin.stormtrade.dev','/'],['auth-admin.stormtrade.dev','/auth/admin/'],
 ['bitwarden.stormtrade.dev','/'],['bitwarden.stormtrade.dev','/admin'],
 ['jaeger.stormtrade.dev','/'],['jaeger.stormtrade.dev','/api/services'],
 ['dex.stormtrade.dev','/.well-known/openid-configuration'],
 ['template-renderer.stormtrade.dev','/'],['template-renderer.stormtrade.dev','/openapi.json'],
 ['template-renderer.upscale.stormtrade.dev','/'],['template-renderer.upscale.stormtrade.dev','/openapi.json'],
 ['whm.stormtrade.dev','/'],['whm.storm.tg','/'],
 ['longhorn.stormtrade.dev','/'],['sonarqube.stormtrade.dev','/api/system/status'],
 ['superset.stormtrade.dev','/'],['nocodb.stormtrade.dev','/api/v1/health'],
 ['pgadmin.stormtrade.dev','/'],['nexus.stormtrade.dev','/service/rest/v1/status'],
 ['registry.stormtrade.dev','/v2/'],['harbor.stormtrade.dev','/api/v2.0/health'],
 ['docker.stormtrade.dev','/v2/'],['push-docker.stormtrade.dev','/v2/'],
 ['oauth2.stormtrade.dev','/'],['plane-mcp.stormtrade.dev','/'],
 ['admin-mcp.upscale.stormtrade.dev','/'],['mcp.k8s.stormtrade.dev','/'],
 ['grafana.k8s.stormtrade.dev','/api/health'],['grafana.cozy.stormtrade.dev','/api/health'],
 ['loki-dev.stormtrade.dev','/ready'],['prom-dev.stormtrade.dev','/-/healthy'],
 ['prometheus-vlan.k8s.stormtrade.dev','/-/healthy'],['alerta.cozy.stormtrade.dev','/api/health'],
 ['pyroscope.k8s.stormtrade.dev','/'],['vault-prod.stormtrade.dev','/v1/sys/health'],
 ['vault-stage.stormtrade.dev','/v1/sys/health'],['openclaw.vm.stormtrade.dev','/'],
 ['openclaw.vm.stormtrade.dev','/api/health'],['plane-staging.vm.stormtrade.dev','/'],
 ['warpgate.stormtrade.dev','/']
];
(async()=>{
 for(const [h,p] of hosts){
  const r=await get(h,p);
  const title=(r.b&&r.b.match(/<title>([^<]{0,80})/i)||[])[1]||'';
  console.log('VHOST',h,p,'S',r.s,'SRV',(r.h&&r.h.server)||'-','LOC',(r.h&&r.h.location)||'-','CT',(r.h&&r.h['content-type'])||'-','LEN',(r.b||'').length,'T',title,'B',(r.b||'').replace(/\s+/g,' ').slice(0,90));
  await new Promise(z=>setTimeout(z,3000));
 }
})();
