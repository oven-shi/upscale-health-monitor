const tls=require('tls'),net=require('net');
const probes=[
 ['tls','67.213.113.102',443,'sentry.stormtrade.dev','sentry.stormtrade.dev','GET','/'],
 ['tls','67.213.113.102',443,'posthog.stormtrade.dev','posthog.stormtrade.dev','GET','/'],
 ['tls','67.213.113.102',443,'superset.k8s.stormtrade.dev','superset.k8s.stormtrade.dev','GET','/'],
 ['tls','67.213.113.102',443,'pgadmin.k8s.stormtrade.dev','pgadmin.k8s.stormtrade.dev','GET','/'],
 ['tls','67.213.113.102',443,'documentation.k8s.stormtrade.dev','documentation.k8s.stormtrade.dev','GET','/'],
 ['http','67.213.113.102',80,'sentry.stormtrade.dev','sentry.stormtrade.dev','GET','/'],
 ['tls','160.202.131.221',443,'argocd.k8s.stormtrade.dev','argocd.k8s.stormtrade.dev','HEAD','/'],
 ['tls','160.202.131.221',443,'argocd.k8s.stormtrade.dev','argocd.k8s.stormtrade.dev','OPTIONS','/'],
 ['tls','160.202.131.221',443,'argocd.k8s.stormtrade.dev','argocd.k8s.stormtrade.dev:443','GET','/'],
 ['tls','160.202.131.221',443,'argocd.k8s.stormtrade.dev','argocd.k8s.stormtrade.dev@127.0.0.1','GET','/'],
];
function run(p){return new Promise(res=>{const [kind,ip,port,sni,host,method,path]=p;let done=false;const t0=Date.now();
 const finish=s=>{if(done)return;done=true;res({s,ms:Date.now()-t0});};
 const payload=`${method} ${path} HTTP/1.1\r\nHost: ${host}\r\nUser-Agent: Mozilla/5.0\r\nConnection: close\r\n\r\n`;
 let c=kind==='http'?net.connect(port,ip):tls.connect({host:ip,port,servername:sni,rejectUnauthorized:false,ALPNProtocols:['http/1.1']});
 c.setTimeout(9000,()=>{try{c.destroy()}catch(e){};finish({line:'TIMEOUT'})});
 const w=()=>{try{c.write(payload)}catch(e){}};
 if(kind==='http')c.on('connect',w); else c.on('secureConnect',w);
 c.on('data',buf=>{const s=buf.toString('latin1');const line=s.split('\r\n')[0];const loc=((s.match(/^location:\s*(.+)$/im)||[])[1]||'').trim();finish({line,loc,len:s.length,head:s.slice(0,140).replace(/\r?\n/g,' ')});});
 c.on('error',e=>finish({line:'ERR',err:String(e).slice(0,70)}));c.on('close',()=>finish({line:'CLOSED'}));
});}
(async()=>{for(const p of probes){const r=await run(p);console.log('PROBE',JSON.stringify({ip:p[1],port:p[2],sni:p[3],host:p[4],method:p[5],res:r.s}));await new Promise(r=>setTimeout(r,3000));}})();
