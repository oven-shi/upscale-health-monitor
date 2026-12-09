const B='https://upscale.trade';const BUILD='Iu8yg3KtVw5x8Y2umRngj';
async function g(tag,url,opts){try{const r=await fetch(url,Object.assign({redirect:'manual',headers:{'user-agent':'Mozilla/5.0'}},opts||{}));const t=await r.text();console.log('PROBE',tag,'STATUS',r.status,'LOC',r.headers.get('location')||'-','LEN',t.length,'BODY',t.slice(0,1700).replace(/\s+/g,' '));return t;}catch(e){console.log('PROBE',tag,'ERR',String(e).slice(0,120));return '';}}
(async()=>{
 await g('buildManifestFull',B+'/_next/static/'+BUILD+'/_buildManifest.js');
 await g('ssgManifestFull',B+'/_next/static/'+BUILD+'/_ssgManifest.js');
 const html=await g('rootFull',B+'/');
 const m=html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
 if(m){const d=m[1];console.log('PROBE nextdata LEN',d.length,'BODY',d.slice(0,1200).replace(/\s+/g,' '));try{const j=JSON.parse(d);console.log('PROBE nextdata_keys',Object.keys(j).join(','),'page',j.page,'buildId',j.buildId,'query',JSON.stringify(j.query).slice(0,200),'runtimeConfig',JSON.stringify(j.runtimeConfig||{}).slice(0,300));}catch(e){console.log('PROBE nextdata parse ERR',String(e));}}
 await g('data_about',B+'/_next/data/'+BUILD+'/about-us/who-we-are.json');
 await g('data_about_en',B+'/_next/data/'+BUILD+'/en/about-us/who-we-are.json');
 await g('data_blog',B+'/_next/data/'+BUILD+'/blog.json');
 await g('data_blog_en',B+'/_next/data/'+BUILD+'/en/blog.json');
 await g('page_about',B+'/about-us/who-we-are');
 await g('page_about_en',B+'/en/about-us/who-we-are');
 await g('page_blog',B+'/blog');
 await g('mw_none',B+'/api/llms',{headers:{'user-agent':'Mozilla/5.0','x-middleware-subrequest':'pages/_middleware'}});
})();
