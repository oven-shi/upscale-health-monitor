const B='https://upscale.trade';
const H={'user-agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36','accept':'*/*'};
const SVG='https://vault.stormtrade.dev/icons/7ab64d3fff4a3d.app.lhr.life/icon.png';
const PNG='https://vault.stormtrade.dev/icons/1de46a7a39e379.app.lhr.life/icon.png';
async function get(u,o={}){try{const r=await fetch(u,{headers:Object.assign({},H,o.h||{}),redirect:o.r||'follow'});const b=Buffer.from(await r.arrayBuffer());return {s:r.status,ct:r.headers.get('content-type'),len:b.length,buf:b,h:Object.fromEntries(r.headers)};}catch(e){return {s:'ERR',ct:'',len:0,buf:Buffer.from(''),err:String(e)}};}
const enc=s=>encodeURIComponent(s);
const opt=(u,w=32)=>B+'/_next/image;.png?w='+w+'&q=75&url='+enc(u);
(async()=>{
 let r=await get(B+'/'); const t=r.buf.toString();
 console.log('ROOT',r.s,'len',r.len,'ct',r.ct);
 for(const k of ['server','via','x-vercel-id','x-vercel-cache','x-nextjs-cache','x-nextjs-prerender','x-powered-by','x-middleware-rewrite']) console.log(' HDR',k,'=',r.h[k]||'-');
 const scripts=[...t.matchAll(/src="([^"]+\.js)"/g)].map(m=>m[1]).slice(0,4); console.log('SCRIPTS',scripts.join(' '));
 const bid=(t.match(/_next\/static\/([A-Za-z0-9_-]+)\/_buildManifest/)||[])[1]||'?'; console.log('BID',bid);
 if(bid!=='?'){const m=await get(B+'/_next/static/'+bid+'/_buildManifest.js');console.log('MANIFEST',m.s,m.len);}
 for(const s of scripts.slice(0,2)){const base=s.startsWith('http')?s:B+s;const x=await get(base);const tx=x.buf.toString();const vers=[...new Set((tx.match(/(?:next|react)[@/ -]?(1[3-9]|2[0-9])\.[0-9]+\.[0-9]+/g)||[]).map(v=>v.slice(0,24)))];console.log('CHUNK',base.split('/').pop(),x.s,x.len,'VERS',JSON.stringify(vers.slice(0,6)));}
 const tests=[['vault-svg-as-png',SVG],['vault-png',PNG],['vault-ico','https://vault.stormtrade.dev/favicon.ico'],['argocd-svg','https://argocd.k8s.stormtrade.dev/api/badge?name=default']];
 for(const [n,u] of tests){const x=await get(opt(u));console.log('OPT',n,x.s,'ct',x.ct,'len',x.len,'head',x.buf.slice(0,80).toString('hex'));await new Promise(z=>setTimeout(z,1500));}
})();
