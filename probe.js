const https=require('https');
const urls=[
 'https://argocd.160.202.131.221.nip.io/api/version',
 'https://argocd.k8s.160.202.131.221.nip.io/api/version',
 'https://dex.160.202.131.221.nip.io/.well-known/openid-configuration',
 'https://sentry.160.202.131.221.nip.io/',
 'https://argocd.160.202.131.109.nip.io/api/version',
 'https://vault.160.202.131.109.nip.io/v1/sys/health',
 'https://argocd.83.217.192.231.nip.io/api/version',
 'https://argocd.67.213.113.102.nip.io/api/version'
];
function one(u){return new Promise(res=>{const r=https.request(u,{method:'GET',rejectUnauthorized:false,headers:{'user-agent':'Mozilla/5.0'}},x=>{let d='';x.on('data',c=>d+=c);x.on('end',()=>{console.log('EDGE3',u,'STATUS',x.statusCode,'LEN',d.length,'BODY',d.slice(0,100).replace(/\n/g,' '));res();});});r.on('error',e=>{console.log('EDGE3',u,'ERR',String(e).slice(0,90));res();});r.end();});}
(async()=>{for(const u of urls){await one(u);await new Promise(x=>setTimeout(x,3000));}})();
