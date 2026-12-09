const targets=[
 ['POST','https://app.upscale.trade/api/auth/telegram-oauth',{userData:{id:123456789,first_name:'t',auth_date:1796800000},metadata:{},language:'en'},{}],
 ['POST','https://app.upscale.trade/api/auth/telegram-oauth',{userData:{id:123456789,first_name:'t',auth_date:1796800000,hash:''},metadata:{},language:'en'},{}],
 ['POST','https://app.upscale.trade/api/auth/telegram-oauth',{userData:{id:123456789,first_name:'t',auth_date:1796800000,hash:'deadbeef'},metadata:{},language:'en'},{}],
 ['POST','https://app.upscale.trade/api/auth/telegram-oauth',{userData:{id:123456789,first_name:'t',auth_date:1796800000,signature:'x'},metadata:{},language:'en'},{}],
 ['POST','https://app.upscale.trade/api/auth/telegram-oauth',{userData:JSON.stringify({id:123456789,first_name:'t',auth_date:1796800000}),metadata:{},language:'en'},{}],
 ['POST','https://app.upscale.trade/api/auth/telegram',{userData:{id:123456789,first_name:'t',auth_date:1796800000},metadata:{},language:'en'},{}],
 ['POST','https://app.upscale.trade/api/auth/telegram',{initData:'user=%7B%22id%22%3A123456789%2C%22first_name%22%3A%22t%22%7D&auth_date=1796800000'},{}],
 ['POST','https://app.upscale.trade/api/auth/telegram',{initData:'user=%7B%22id%22%3A123456789%2C%22first_name%22%3A%22t%22%7D&auth_date=1796800000&signature=abc'},{}],
 ['POST','https://app.upscale.trade/api/auth/telegram',{initData:'user=%7B%22id%22%3A1%7D&user=%7B%22id%22%3A2%7D&auth_date=1796800000&hash='},{}],
 ['POST','https://app.upscale.trade/api/auth/telegram-bot/init',{domain:'app.upscale.trade'},{}],
 ['GET','https://api.stage.stormtrade.dev/tma-api/',null,{}],
 ['GET','https://api.stage.stormtrade.dev/tma-api/health',null,{}],
 ['GET','https://api.stage.stormtrade.dev/tma-api/config',null,{}],
 ['GET','https://api.stage.stormtrade.dev/tma-api/bot',null,{}],
 ['GET','https://api.stage.stormtrade.dev/tma-api/debug',null,{}],
 ['GET','https://api.stage.stormtrade.dev/tma-api/user',null,{}],
 ['POST','https://api.stage.stormtrade.dev/tma-api/webhook',{},{}],
 ['GET','https://api.stage.stormtrade.dev/tma-api/telegram/users/1/has-connected-wallet',null,{}]
];
(async()=>{
 for(const [m,u,b,h] of targets){
  try{
   const hs=Object.assign({'user-agent':'Mozilla/5.0'},h||{});
   if(b)hs['content-type']='application/json';
   const r=await fetch(u,{method:m,headers:hs,body:b?JSON.stringify(b):undefined,redirect:'manual'});
   const t=await r.text();
   console.log('PROBE',m,u,'STATUS',r.status,'LEN',t.length,'BODY',t.slice(0,240).replace(/\n/g,' '));
  }catch(e){console.log('PROBE',m,u,'ERR',String(e).slice(0,120));}
  await new Promise(r=>setTimeout(r,2000));
 }
})();
