(async()=>{
 const base='https://api.stage.stormtrade.dev';
 try{
  const r=await fetch(base+'/api/api-docs/swagger-ui-init.js',{headers:{'user-agent':'Mozilla/5.0'}});
  const t=await r.text();
  console.log('SWAGGER_STATUS',r.status,'LEN',t.length);
  const paths=[...new Set([...t.matchAll(/"(\/[a-zA-Z0-9_\/{}.:-]+)"\s*:\s*\{/g)].map(m=>m[1]))];
  console.log('PATHS_COUNT',paths.length);
  const hits=paths.filter(p=>/admin|auth|user|image|url|fetch|webhook|telegram|builder|proxy|upload|forward|callback|redirect/i.test(p));
  console.log('HITS',hits.length); hits.slice(0,60).forEach(p=>console.log('PATH',p));
  for(const kw of ['x-admin','adminToken','admin/auth','imageUrl','image_url','webhook','callbackUrl','redirectUrl','fetch(','proxy','forward']){
   const i=t.indexOf(kw); if(i>=0) console.log('KW',kw,'::',t.slice(Math.max(0,i-100),i+180).replace(/\n/g,' '));
  }
 }catch(e){console.log('SWAGGER_ERR',String(e).slice(0,160));}
 const tests=['/api/admin/auth','/api/admin','/api/auth','/api/user','/api/users','/api/telegram/users/1','/api/config','/api/api-docs'];
 for(const p of tests){try{const r=await fetch(base+p,{headers:{'user-agent':'Mozilla/5.0'},redirect:'manual'});const x=await r.text();console.log('GET',p,'STATUS',r.status,'LEN',x.length,'BODY',x.slice(0,120).replace(/\n/g,' '));}catch(e){console.log('GET',p,'ERR',String(e).slice(0,100));}}
})();
