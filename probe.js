const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function get(tag,url){try{const r=await fetch(url,{headers:{'user-agent':UA},redirect:'manual'});const t=await r.text();console.log('GET',tag,r.status,t.length,t.slice(0,600).replace(/\n/g,' '));return t;}catch(e){console.log('GET',tag,'ERR',String(e).slice(0,120));return '';}}
(async()=>{
 for(const base of ['https://docs.storm.tg','https://academy.storm.tg']){
  const html=await get('ROOT '+base,base+'/');
  const m=html.match(/agent:endpoint"\s+content="([^"]+)"/)||html.match(/agent:endpoint[^>]+content="([^"]+)"/);
  console.log('ENDPOINT',base,m?m[1]:'none');
  const ep=m?m[1]:base+'/.well-known/search?q={query}';
  for(const q of ['admin','backoffice','internal','api','developers','dokploy','vpn','deposit','withdraw']){
   const u=ep.replace('{query}',encodeURIComponent(q));
   await get('SEARCH '+base+' '+q,u); await sleep(1200);
  }
  await get('LLMS '+base,base+'/llms.txt'); await sleep(800);
 }
})();
