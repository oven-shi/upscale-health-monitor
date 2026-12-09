const tls=require('tls'),net=require('net');
const probes=[
 // [kind, ip, port, sni, host, path]
 ['tls','45.32.235.118',443,'grafana.k8s.stormtrade.dev','grafana.k8s.stormtrade.dev','/'],
 ['tls','108.61.164.181',443,'sentry.stormtrade.dev','sentry.stormtrade.dev','/'],
 ['tls','209.250.248.117',443,'landing.stormtrade.dev','landing.stormtrade.dev','/'],
 ['tls','209.250.248.117',443,'certificates.upscale.stormtrade.dev','certificates.upscale.stormtrade.dev','/'],
 ['tls','67.213.113.102',443,'argocd.k8s.stormtrade.dev','argocd.k8s.stormtrade.dev','/'],
 ['tls','67.213.113.102',443,'grafana.k8s.stormtrade.dev','grafana.k8s.stormtrade.dev','/'],
 ['tls','67.213.113.103',443,'sentry.stormtrade.dev','sentry.stormtrade.dev','/'],
 ['http','67.213.113.102',80,'argocd.k8s.stormtrade.dev','argocd.k8s.stormtrade.dev','/'],
 ['tls','160.202.131.221',443,'app.upscale.trade','argocd.k8s.stormtrade.dev','/'],
 ['tls','160.202.131.221',443,'argocd.k8s.stormtrade.dev','app.upscale.trade','/'],
 ['http','160.202.131.221',80,'argocd.k8s.stormtrade.dev','argocd.k8s.stormtrade.dev','/'],
 ['tls','160.202.131.221',8443,'argocd.k8s.stormtrade.dev','argocd.k8s.stormtrade.dev','/'],
 ['tls','160.202.131.221',9443,'argocd.k8s.stormtrade.dev','argocd.k8s.stormtrade.dev','/'],
 ['tls','160.202.131.221',8000,'argocd.k8s.stormtrade.dev','argocd.k8s.stormtrade.dev','/'],
 ['tls','160.202.131.221',8081,'argocd.k8s.stormtrade.dev','argocd.k8s.stormtrade.dev','/'],
 ['raw','160.202.131.221',443,'argocd.k8s.stormtrade.dev','app.upscale.trade','GET https://argocd.k8s.stormtrade.dev/ HTTP/1.1'],
 ['raw','160.202.131.221',443,'app.upscale.trade','argocd.k8s.stormtrade.dev','GET https://app.upscale.trade/ HTTP/1.1'],
 ['raw','160.202.131.221',443,'argocd.k8s.stormtrade.dev','argocd.k8s.stormtrade.dev','CONNECT argocd.k8s.stormtrade.dev:443 HTTP/1.1'],
];
function run(p){return new Promise(res=>{
 const [kind,ip,port,sni,host,path]=p; let done=false; const t0=Date.now();
 const finish=(s)=>{if(done)return;done=true;res({p,s,ms:Date.now()-t0});};
 const payload = kind==='raw'? `${path}\r\nHost: ${host}\r\nConnection: close\r\n\r\n`
   : `${kind==='tls'?'GET':'GET'} ${path} HTTP/1.1\r\nHost: ${host}\r\nUser-Agent: Mozilla/5.0\r\nConnection: close\r\n\r\n`;
 const onData=(buf)=>{const s=buf.toString('latin1'); const line=s.split('\r\n')[0]; const loc=(s.match(/^location:\s*(.+)$/im)||[])[1]||''; const srv=(s.match(/^server:\s*(.+)$/im)||[])[1]||''; finish({line,loc:loc.trim(),srv:srv.trim(),len:s.length,head:s.slice(0,180).replace(/\r?\n/g,' ')});};
 let c;
 if(kind==='http'){c=net.connect(port,ip);}
 else {c=tls.connect({host:ip,port,servername:sni,rejectUnauthorized:false,ALPNProtocols:['http/1.1']});}
 c.setTimeout(9000,()=>{try{c.destroy()}catch(e){} finish({line:'TIMEOUT'});});
 c.on('connect',()=>{}); c.on('secureConnect',()=>{try{c.write(payload)}catch(e){}});
 if(kind==='http'){c.on('connect',()=>{try{c.write(payload)}catch(e){}});}
 c.on('data',onData); c.on('error',e=>finish({line:'ERR',err:String(e).slice(0,80)})); c.on('close',()=>finish({line:'CLOSED'}));
});}
(async()=>{for(const p of probes){const r=await run(p); console.log('PROBE',JSON.stringify({ip:p[1],port:p[2],sni:p[3],host:p[4],kind:p[0],res:r.s})); await new Promise(r=>setTimeout(r,3000));}})();
