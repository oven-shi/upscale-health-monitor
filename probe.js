(async()=>{
 const base='https://api.stage.stormtrade.dev';
 const t=await (await fetch(base+'/api/api-docs/swagger-ui-init.js',{headers:{'user-agent':'Mozilla/5.0'}})).text();
 console.log('LEN',t.length);
 for(const p of ['/telegram/posts/image/by-url','/telegram/posts/create','/telegram/posts/distribute','/telegram/posts/distribute/test','/telegram/bot/notify','/builders/applications','/telegram/users/sync']){
  const i=t.indexOf('"'+p+'"');
  console.log('=====',p,'idx',i);
  if(i>=0) console.log(t.slice(i,i+900).replace(/\n/g,' '));
 }
 const params=[...new Set([...t.matchAll(/"([a-zA-Z]*[Uu]rl[a-zA-Z]*|src|href|callback[a-zA-Z]*|webhook[a-zA-Z]*|contentUri)"\s*:/g)].map(m=>m[1]))];
 console.log('URLISH_PARAMS',JSON.stringify(params));
})();
