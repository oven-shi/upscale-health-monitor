const urls=[
 'https://argocd.160.202.131.221.nip.io/api/version',
 'https://argocd.k8s.160.202.131.221.nip.io/api/version',
 'https://dex.160.202.131.221.nip.io/.well-known/openid-configuration',
 'https://sentry.160.202.131.221.nip.io/',
 'https://argocd.160.202.131.221.sslip.io/api/version',
 'https://argocd.160.202.131.109.nip.io/api/version',
 'https://vault.160.202.131.109.nip.io/v1/sys/health',
 'https://argocd.83.217.192.231.nip.io/api/version',
 'https://argocd.67.213.113.102.nip.io/api/version',
 'https://dex.64.34.85.79.sslip.io/.well-known/openid-configuration'
];
(async()=>{for(const u of urls){try{const r=await fetch(u,{headers:{'user-agent':'Mozilla/5.0'},redirect:'manual'});const t=await r.text();console.log('EDGE',u,'STATUS',r.status,'LOC',r.headers.get('location')||'-','LEN',t.length,'BODY',t.slice(0,120).replace(/\n/g,' '));}catch(e){console.log('EDGE',u,'ERR',String(e).slice(0,100));}await new Promise(x=>setTimeout(x,3000));}})();
