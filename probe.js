const hosts=['https://tma-api.storm.tg','https://tma-apic.storm.tg','https://twa-api6.storm.tg','https://api.stage.stormtrade.dev/tma-api'];
const paths=['/','/webhook','/telegram/webhook','/tma-api/webhook','/bot/webhook','/webhook/telegram','/api/webhook/telegram','/health','/api/health'];
const fake={update_id:1,message:{message_id:1,date:Math.floor(Date.now()/1000),chat:{id:999999001,type:'private'},from:{id:999999001,is_bot:false,first_name:'tma'},text:'/start PROBE'}};
async function call(tag,m,url,body,hdr){
 try{const h=Object.assign({'user-agent':'Mozilla/5.0'},hdr||{});if(body)h['content-type']='application/json';
  const r=await fetch(url,{method:m,headers:h,body:body?JSON.stringify(body):undefined,redirect:'manual'});
  const t=await r.text();console.log('PROBE',tag,'STATUS',r.status,'LEN',t.length,'BODY',t.slice(0,160).replace(/\n/g,' '));
 }catch(e){console.log('PROBE',tag,'ERR',String(e).slice(0,120));}
}
(async()=>{
 for(const h of hosts){await call('root '+h,'GET',h+'/');}
 for(const h of hosts){for(const p of paths.slice(1)){await call('wb '+h+p,'POST',h+p,{});}}
 await call('wb_fake_secret','POST','https://tma-api.storm.tg/webhook',fake,{'x-telegram-bot-api-secret-token':'probe'});
 await call('wb_fake_nosecret','POST','https://tma-api.storm.tg/telegram/webhook',fake);
})();
