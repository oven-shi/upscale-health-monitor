const https=require('https');
function req(url,opts={}){return new Promise(res=>{
 const u=new URL(url); const h=Object.assign({'user-agent':'Mozilla/5.0','accept':'*/*'},opts.headers||{});
 const r=https.request({hostname:u.hostname,port:u.port||443,path:u.pathname+u.search,method:opts.method||'GET',headers:h,rejectUnauthorized:false},x=>{
  let b=''; x.on('data',d=>b+=d); x.on('end',()=>res({url,status:x.statusCode,headers:x.headers,body:b}));});
 r.on('error',e=>res({url,status:'ERR',err:String(e).slice(0,120)})); r.setTimeout(15000,()=>{r.destroy();res({url,status:'TIMEOUT'})}); r.end(opts.body);});}
const pick=h=>{const o={};for(const k of ['server','x-vercel-id','x-nextjs-cache','cf-cache-status','cache-control','location','content-type','set-cookie'])if(h[k]!==undefined)o[k]=String(h[k]).slice(0,110);return o;};
(async()=>{
 const out=[];
 const t=[
  ['privy-cfg','https://auth.privy.io/api/v1/apps',{headers:{'privy-app-id':'cmn4rvn4i00660dl7t9xr5nos'}}],
  ['docs-og','https://docs.upscale.trade/api/og',{}],
  ['docs-og-title','https://docs.upscale.trade/api/og?title=probe123',{}],
  ['docs-assets','https://docs.upscale.trade/api/assets/',{}],
  ['docs-assets-x','https://docs.upscale.trade/api/assets/probe123',{}],
  ['docs-gitbook','https://docs.upscale.trade/~gitbook/',{}],
  ['docs-gb-api','https://docs.upscale.trade/~gitbook/api/',{}],
  ['docs-gb-spaces','https://docs.upscale.trade/~gitbook/api/spaces',{}],
  ['docs-root2','https://docs.upscale.trade/',{}],
 ];
 for(const [tag,u,o] of t){const r=await req(u,o); let marks='';
  if(tag==='docs-root2'){const m=[];for(const re of [/_next\/static\/chunks\/[A-Za-z0-9._~-]+\.js/g,/https:\/\/[A-Za-z0-9.-]+\.vercel\.(app|sh)[^"' )]*/g,/"buildId":"([^"]+)"/,/_next\/static\/[A-Za-z0-9_-]+\/_buildManifest/g]){const mm=(r.body||'').match(re);if(mm)m.push(...mm.slice(0,5).map(s=>String(s).slice(0,90)));}marks=[...new Set(m)].slice(0,8).join(' | ');}
  out.push({tag,status:r.status,headers:pick(r.headers||{}),len:(r.body||'').length,marks,snip:(r.body||'').slice(0,140).replace(/\n/g,' ')});
  await new Promise(z=>setTimeout(z,2500));
 }
 // follow-up: fetch one chunk map if chunk found
 const root=out.find(x=>x.tag==='docs-root2');
 const chunkSrc=(root&&root.marks||'').split(' | ').find(s=>s.startsWith('/_next/static/chunks/'));
 if(chunkSrc){const r=await req('https://docs.upscale.trade'+chunkSrc+'.map');out.push({tag:'chunk-map',url:r.url,status:r.status,headers:pick(r.headers||{}),len:(r.body||'').length,snip:(r.body||'').slice(0,120)});}
 console.log('PLATFORM2 '+JSON.stringify(out,null,1));
})();
