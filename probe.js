const https=require('https');
function req(method,url,body){return new Promise(res=>{try{const u=new URL(url);const o={method,headers:{'user-agent':'Mozilla/5.0','referer':'https://app.storm.tg/','origin':'https://app.storm.tg','x-requested-with':'app.storm.tg','content-type':'application/json'},rejectUnauthorized:false};const r=https.request(u,o,x=>{let d='';x.on('data',c=>d+=c);x.on('end',()=>res({s:x.statusCode,b:d,allow:x.headers['allow']}));});r.on('error',e=>res({s:'ERR',b:String(e)}));r.setTimeout(12000,()=>{r.destroy();res({s:'TIMEOUT',b:''})});if(body)r.write(body);r.end();}catch(e){res({s:'ERR',b:String(e)})}});}
(async()=>{
 const B='https://api.storm.tg';
 const tests=[
  ['OPTIONS','/backoffice/api/banners',null],
  ['OPTIONS','/backoffice/api/alert/upscale_ui',null],
  ['POST','/backoffice/api/banners','{}'],
  ['PUT','/backoffice/api/banners','{}'],
  ['POST','/backoffice/api/alert/upscale_ui','{}'],
  ['GET','/backoffice/',null],
  ['GET','/backoffice/webhook',null],
  ['GET','/backoffice/api/../api/config',null],
  ['GET','/api/admin',null],
  ['GET','/api/admin/auth',null],
  ['GET','/api/internal',null],
  ['GET','/api/users',null],
  ['GET','/api/withdrawals',null],
  ['GET','/api/transparency',null]
 ];
 for(const [m,p,b] of tests){const r=await req(m,B+p,b);console.log('T',m,p,r.s,'allow='+(r.allow||'-'),(r.b||'').replace(/\n/g,' ').slice(0,110));}
})();
