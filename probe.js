const https=require('https');
function req(url,headers){return new Promise(res=>{try{const u=new URL(url);const o={method:'GET',headers:Object.assign({'user-agent':'Mozilla/5.0'},headers||{}),rejectUnauthorized:false};const r=https.request(u,o,x=>{let d='';x.on('data',c=>d+=c);x.on('end',()=>res({s:x.statusCode,h:x.headers,b:d}));});r.on('error',e=>res({s:'ERR',h:{},b:String(e)}));r.setTimeout(15000,()=>{r.destroy();res({s:'TIMEOUT',h:{},b:''})});r.end();}catch(e){res({s:'ERR',h:{},b:String(e)})}});}
(async()=>{
 const H={'referer':'https://app.storm.tg/','origin':'https://app.storm.tg','x-requested-with':'app.storm.tg'};
 const idx=await req('https://app.storm.tg/',H);
 console.log('IDX',idx.s,(idx.b||'').length);
 const assets=[...new Set((idx.b||'').match(/\/assets\/[A-Za-z0-9._@-]+\.js/g)||[])].slice(0,15);
 console.log('ASSETS',assets.length);
 const all=new Set();
 for(const a of assets){const r=await req('https://app.storm.tg'+a,H);console.log('CHUNK',a,r.s,(r.b||'').length);for(const m of (r.b||'').match(/\/backoffice\/api\/[A-Za-z0-9_./{}-]+/g)||[])all.add(m);}
 console.log('BACKOFFICE_PATHS',JSON.stringify([...all]));
 const paths=['/backoffice/api/banners','/backoffice/api/alert/stormtrade_ui','/backoffice/api/version','/backoffice/api/config','/backoffice/api/users','/backoffice/api/transactions','/backoffice/api/banners/','/backoffice/api/alerts'];
 for(const p of paths){const r=await req('https://api.storm.tg'+p,H);console.log('BO',p,r.s,(r.b||'').slice(0,200).replace(/\n/g,' '));}
})();
