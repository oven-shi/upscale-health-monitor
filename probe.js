process.env.NODE_TLS_REJECT_UNAUTHORIZED='0';
const H={'user-agent':'Mozilla/5.0','accept':'*/*'};
const hosts=[
 ['grafana.cozy.stormtrade.dev',['/api/health','/login']],
 ['jaeger.stormtrade.dev',['/api/services']],
 ['longhorn.k8s.stormtrade.dev',['/v1/']],
 ['superset.k8s.stormtrade.dev',['/health','/login/']],
 ['nocodb.k8s.stormtrade.dev',['/api/v1/health','/dashboard']],
 ['pgadmin.stormtrade.dev',['/login']],
 ['nexus.stormtrade.dev',['/service/rest/v1/status','/service/rest/v1/status/check']],
 ['sonarqube.k8s.stormtrade.dev',['/api/system/status','/api/server/version']],
 ['alerta.cozy.stormtrade.dev',['/api/health']],
 ['loki-dev.stormtrade.dev',['/ready','/metrics']],
 ['prom-dev.stormtrade.dev',['/-/healthy','/api/v1/status/config']],
 ['prometheus-vlan.k8s.stormtrade.dev',['/-/healthy','/api/v1/status/config']],
 ['pyroscope.k8s.stormtrade.dev',['/ready']],
 ['harbor.stormtrade.dev',['/api/v2.0/systeminfo','/v2/']],
 ['metabase.k8s.stormtrade.dev',['/api/health','/api/session/properties']]
];
async function g(u){const t0=Date.now();try{const r=await fetch(u,{headers:H,redirect:'manual'});const x=await r.text();const t=((x.match(/<title>([^<]*)/i)||[])[1]||'').trim();console.log('PR','GET',u,'ST',r.status,'LOC',r.headers.get('location')||'-','SRV',r.headers.get('server')||'-','LEN',x.length,'T',t.slice(0,60),'B',x.slice(0,160).replace(/\s+/g,' '));return r.status;}catch(e){console.log('PR','GET',u,'ERR',String(e.message||e).slice(0,100));return 0;}}
(async()=>{
 try{const r=await fetch('https://ifconfig.me',{headers:H});console.log('PR EGRESS',(await r.text()).trim());}catch(e){console.log('PR EGRESS ERR');}
 for(const [h,paths] of hosts){
  const st=await g('https://'+h+'/');
  await new Promise(r=>setTimeout(r,500));
  if(st && st!==403 && st!==404){for(const p of paths){await g('https://'+h+p);await new Promise(r=>setTimeout(r,500));}}
  else {console.log('PR SKIP',h,'root',st);}
  await new Promise(r=>setTimeout(r,2500));
 }
 console.log('PR DONE');
})();
