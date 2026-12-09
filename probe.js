const b='https://api5.storm.tg/api';
async function g(tag,url){try{const r=await fetch(url,{headers:{'user-agent':'Mozilla/5.0'}});const t=await r.text();console.log('PROBE',tag,r.status,t.length,t.slice(0,200).replace(/\n/g,' '));return t;}catch(e){console.log('PROBE',tag,'ERR',String(e).slice(0,120));return null;}}
(async()=>{
 const m=await g('markets',b+'/markets');
 let cands=[];
 try{const j=JSON.parse(m);const arr=Array.isArray(j)?j:(j.markets||j.data||[]);
  for(const x of arr){const s=JSON.stringify(x).toLowerCase(); if(s.includes('premarket')||s.includes('pre_market')||s.includes('pre-market')||x.isPreMarket){cands.push(x.address||x.id);} }
  for(const x of arr){if(cands.length<3 && (x.status==='pending'||x.status==='upcoming')) cands.push(x.address||x.id);}
 }catch(e){console.log('PROBE parse ERR',e.message);}
 console.log('PROBE cands',JSON.stringify(cands.slice(0,3)));
 for(const c of cands.slice(0,3)){ if(!c) continue; await g('whitelist_'+c.slice(0,10),b+'/pre-market/'+c+'/whitelist'); await g('settings_'+c.slice(0,10),b+'/pre-market/'+c+'/settings'); await g('tradestatus_'+c.slice(0,10),b+'/trade-status/market/'+c); }
 await g('mstats',b+'/markets/stats');
})();
