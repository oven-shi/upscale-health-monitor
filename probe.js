const UA='Mozilla/5.0';
async function g(u){try{const r=await fetch(u,{headers:{'user-agent':UA}});const t=await r.text();console.log('GET',u,r.status,t.length);return t;}catch(e){console.log('GET',u,'ERR',String(e).slice(0,100));return '';}}
(async()=>{
 const j=await g('https://docs.storm.tg/docs.json');
 for(const kw of ['admin','backoffice','internal','stage','dokploy','vpn','secret','token']){
  const idx=[];let i=j.toLowerCase().indexOf(kw);let n=0;
  while(i>=0&&n<3){idx.push(j.slice(Math.max(0,i-80),i+120).replace(/\n/g,' '));i=j.toLowerCase().indexOf(kw,i+1);n++;}
  if(idx.length)console.log('KW',kw,JSON.stringify(idx));
 }
 const f=await g('https://docs.storm.tg/llms-full.txt');
 for(const kw of ['admin','backoffice','internal','dokploy','vpn']){
  const i=f.toLowerCase().indexOf(kw); if(i>=0)console.log('LLMS',kw,f.slice(Math.max(0,i-100),i+200).replace(/\n/g,' '));
 }
})();
