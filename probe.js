(async()=>{
 const B='https://api.stage.stormtrade.dev/api';
 const T=[
  ['GET','/telegram/users/me'],['GET','/telegram/posts'],['POST','/telegram/posts/create',{}],
  ['POST','/telegram/posts/distribute',{}],['POST','/telegram/bot/notify',{}],
  ['POST','/telegram/users/sync',{}],['GET','/telegram/whitelist/count'],
  ['POST','/builders/applications',{}],['GET','/recent-trades?limit=1'],
  ['GET','/telegram/referral/link/1'],['GET','/config'],['POST','/telegram/posts/image/by-url?url=https%3A%2F%2Fexample.com%2F&disableCache=true']
 ];
 for(const [m,p,b] of T){
  try{
   const h={'user-agent':'Mozilla/5.0'}; if(b!==undefined)h['content-type']='application/json';
   const r=await fetch(B+p,{method:m,headers:h,body:b!==undefined?JSON.stringify(b):undefined,redirect:'manual'});
   const x=await r.text();
   console.log('M',m,p,'S',r.status,'L',x.length,'B',x.slice(0,140).replace(/\n/g,' '));
  }catch(e){console.log('M',m,p,'ERR',String(e).slice(0,100));}
 }
})();
