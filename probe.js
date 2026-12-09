process.env.NODE_TLS_REJECT_UNAUTHORIZED='0';
const probe=async(tag,m,u,body,ct)=>{
 try{
  const h={'user-agent':'Mozilla/5.0'}; if(ct)h['content-type']=ct;
  const r=await fetch(u,{method:m,headers:h,body,redirect:'manual'});
  const t=await r.text();
  console.log('PROBE',tag,m,u,'STATUS',r.status,'LOC',r.headers.get('location')||'-','LEN',t.length,'BODY',t.slice(0,500).replace(/\n/g,' '));
 }catch(e){console.log('PROBE',tag,m,u,'ERR',String(e).slice(0,180));}
};
(async()=>{
 try{console.log('PROBE EGRESS',(await (await fetch('https://ifconfig.me')).text()).trim());}catch(e){console.log('PROBE EGRESS ERR');}
 await probe('wellknown-root','GET','https://dex.stormtrade.dev/.well-known/openid-configuration');
 await probe('wellknown-dex','GET','https://dex.stormtrade.dev/dex/.well-known/openid-configuration');
 await probe('dex-root','GET','https://dex.stormtrade.dev/dex');
 await probe('dex-auth-local','GET','https://dex.stormtrade.dev/dex/auth/local');
 await probe('dex-keys','GET','https://dex.stormtrade.dev/dex/keys');
 await probe('cc-example-app','POST','https://dex.stormtrade.dev/dex/token','grant_type=client_credentials&client_id=example-app&client_secret=ZXhhbXBsZS1hcHAtc2VjcmV0','application/x-www-form-urlencoded');
 await probe('cc-example-app-nosecret','POST','https://dex.stormtrade.dev/dex/token','grant_type=client_credentials&client_id=example-app','application/x-www-form-urlencoded');
})();
