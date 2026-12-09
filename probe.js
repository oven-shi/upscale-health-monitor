const b='https://api5.storm.tg/api';
const W='EQADKS96gaHjqG7FA5U-_4PZa5MhrougYiwcWDJS7zh9bmeB';
async function g(tag,url,opt){try{const r=await fetch(url,Object.assign({headers:{'user-agent':'Mozilla/5.0'}},opt||{}));const t=await r.text();console.log('PROBE',tag,r.status,t.length,t.slice(0,220).replace(/\n/g,' '));return t;}catch(e){console.log('PROBE',tag,'ERR',String(e).slice(0,120));return null;}}
(async()=>{
 const m=await g('markets',b+'/markets');
 let mk=null; try{const j=JSON.parse(m); const arr=Array.isArray(j)?j:(j.markets||j.data||[]); mk=(arr[0]||{}).address||(arr[0]||{}).id;}catch(e){}
 console.log('PROBE market',mk);
 if(mk){ await g('pm_settings',b+'/pre-market/'+mk+'/settings'); await g('pm_whitelist',b+'/pre-market/'+mk+'/whitelist'); await g('pm_limit',b+'/pre-market/'+mk+'/limit/'+W); }
 await g('preico_limit',b+'/pre-ico/purchase-limit/'+W);
 await g('claim_rp',b+'/claim-by-rp/limits/'+W);
 await g('leaderboard',b+'/trader-stats/leaderboard?limit=3');
 await g('ref_nft',b+'/referral/nft/'+W+'/referrals');
 await g('config',b+'/config');
 await g('bybit_verify',b+'/bybit/verify-by-wallet',{method:'POST',headers:{'content-type':'application/json','user-agent':'Mozilla/5.0'},body:'{}'});
 await g('gate_verify',b+'/gate/verify-by-wallet',{method:'POST',headers:{'content-type':'application/json','user-agent':'Mozilla/5.0'},body:'{}'});
})();
