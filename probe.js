const B='https://upscale.trade';
async function g(tag,url,opts){try{const r=await fetch(url,Object.assign({redirect:'manual',headers:{'user-agent':'Mozilla/5.0'}},opts||{}));const t=await r.text();console.log('PROBE',tag,'STATUS',r.status,'LOC',r.headers.get('location')||'-','LEN',t.length,'BODY',t.slice(0,180).replace(/\s+/g,' '));return t;}catch(e){console.log('PROBE',tag,'ERR',String(e).slice(0,120));return '';}}
(async()=>{
 for(const q of ['','?slug=test','?locale=en','?page=1','?id=1','?url='+encodeURIComponent('http://127.0.0.1/'),'?path=/api/pages','?slug='+encodeURIComponent('../../api/pages'),'?slug[]=x','?populate=*']) await g('blog'+q,B+'/api/blog'+q);
 await g('blog_post',B+'/api/blog',{method:'POST',headers:{'user-agent':'Mozilla/5.0','content-type':'application/json'},body:'{"slug":"test"}'});
 for(const p of ['/api/pages','/api/news','/api/posts','/api/events','/api/faq','/api/partners','/api/content']) await g(p,B+p);
 const wa=await g('chunk_mainapp',B+'/_next/static/chunks/main-app-f3336e172256d2ab.js');
 const wb=await g('chunk_webpack',B+'/_next/static/chunks/webpack-2df143dab2c9d9c1.js');
 for(const [n,t] of [['mainapp',wa],['webpack',wb]]){
  const m=t.match(/(?:__NEXT_VERSION|next@|"version"\s*:\s*")([0-9][0-9.]+)/g);
  console.log('PROBE version_'+n, JSON.stringify((t.match(/1[0-9]\.[0-9]+\.[0-9]+/g)||[]).slice(0,6)));
 }
})();
