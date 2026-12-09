const B='https://upscale.trade';
async function g(tag,u){try{const r=await fetch(B+'/_next/image;.png?url='+encodeURIComponent(u)+'&w=64&q=75',{redirect:'manual',headers:{'user-agent':'Mozilla/5.0'}});const t=await r.text();console.log('PROBE',tag,'STATUS',r.status,'LEN',t.length,'BODY',t.slice(0,110).replace(/\s+/g,' '));}catch(e){console.log('PROBE',tag,'ERR',String(e).slice(0,110));}}
(async()=>{
 await g('api_openapi','https://api.upscale.trade/openapi.json');
 await g('strapi_init','https://strapi.upscale.trade/admin/init');
 await g('sentry_fav','https://sentry.stormtrade.dev/favicon.ico');
 await g('backoffice','https://backoffice.storm.tg/');
 await g('dokploy_deploy','https://dokploy.stormtrade.dev/api/deploy/x');
 await g('vault_fav','https://vault.stormtrade.dev/favicon.ico');
 await g('kc_favsvg','https://auth.stormtrade.dev/auth/resources/49ugc/login/storm/img/favicon.svg');
 await g('mcp_wk','https://mcp.upscale.trade/.well-known/oauth-protected-resource');
 await g('www','https://www.upscale.trade/');
 await g('static_storm','https://static.storm.tg/translate/298b9a6d106fe113072f0d2bb67c450e');
})();
