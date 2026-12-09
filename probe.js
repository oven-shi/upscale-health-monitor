const https=require('https');
function req(url,opts={}){return new Promise(res=>{
 const u=new URL(url); const h=Object.assign({'user-agent':'Mozilla/5.0','accept':'*/*'},opts.headers||{});
 const r=https.request({hostname:u.hostname,port:u.port||443,path:u.pathname+u.search,method:opts.method||'GET',headers:h,rejectUnauthorized:false},x=>{
  let b=''; x.on('data',d=>b+=d); x.on('end',()=>res({url,status:x.statusCode,headers:x.headers,body:b}));});
 r.on('error',e=>res({url,status:'ERR',err:String(e).slice(0,120)})); r.setTimeout(15000,()=>{r.destroy();res({url,status:'TIMEOUT'})}); r.end(opts.body);});}
const pick=h=>{const o={};for(const k of ['server','x-vercel-id','x-vercel-cache','x-nextjs-cache','x-powered-by','cf-cache-status','cache-control','location','set-cookie','content-type','x-gitbook','via','age'])if(h[k]!==undefined)o[k]=String(h[k]).slice(0,120);return o;};
(async()=>{
 const out=[];
 const t=[
  ['docs-root','https://docs.upscale.trade/',{}],
  ['docs-sitemap','https://docs.upscale.trade/sitemap.xml',{}],
  ['docs-robots','https://docs.upscale.trade/robots.txt',{}],
  ['docs-wk','https://docs.upscale.trade/.well-known/security.txt',{}],
  ['docs-api','https://docs.upscale.trade/api/',{}],
  ['docs-llms','https://docs.upscale.trade/api/llms',{}],
  ['docs-gitbook','https://docs.upscale.trade/~gitbook/',{}],
  ['land-root','https://upscale.trade/',{}],
  ['land-llms','https://upscale.trade/api/llms',{}],
  ['app-tonmanifest','https://app.upscale.trade/ton-connect.manifest.json',{}],
  ['app-assetlinks','https://app.upscale.trade/.well-known/assetlinks.json',{}],
  ['app-manifest','https://app.upscale.trade/manifest.webmanifest',{}],
  ['app-aasa','https://app.upscale.trade/apple-app-site-association',{}],
  ['app-config','https://app.upscale.trade/api/config',{}],
  ['app-user','https://app.upscale.trade/api/user',{}],
  ['privy-app','https://auth.privy.io/api/v1/apps/cmn4rvn4i00660dl7t9xr5nos',{}],
 ];
 for(const [tag,u,o] of t){const r=await req(u,o); const b=r.body||''; let marks='';
  if(tag==='docs-root'||tag==='land-root'){ const m=[]; for(const re of [/data-dpl-id="([^"]+)"/,/https:\/\/[a-zA-Z0-9.-]+\.vercel\.app[^"' )]*/g,/generator" content="([^"]+)"/,/gitbook/i,/__NEXT_DATA__/]) { const mm=b.match(re); if(mm) m.push(String(mm[0]).slice(0,100)); } marks=m.join(' | '); }
  out.push({tag,status:r.status,headers:pick(r.headers||{}),len:(r.body||'').length,marks,snip:b.slice(0,160).replace(/\n/g,' ')});
  await new Promise(z=>setTimeout(z,2500));
 }
 console.log('PLATFORM_PROBE '+JSON.stringify(out,null,1));
})();
