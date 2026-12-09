const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';
async function get(tag,url){
 try{const r=await fetch(url,{headers:{'user-agent':UA},redirect:'manual'});const t=await r.text();
  console.log('GET',tag,'STATUS',r.status,'LOC',r.headers.get('location')||'-','LEN',t.length,'HEAD',t.slice(0,70).replace(/\n/g,' '));}catch(e){console.log('GET',tag,'ERR',String(e).slice(0,100));}
}
(async()=>{
 await get('tr_login_redirect','https://translate.upscale.trade/login?redirect=https://example.com');
 await get('tr_login_finalUrl','https://translate.upscale.trade/login?finalUrl=https://example.com');
 await get('tr_login_redir','https://translate.upscale.trade/login?redirectUrl=https://example.com');
 await get('docs_redirect','https://docs.upscale.trade/redirect?to=https://example.com');
 await get('app_redirect','https://app.upscale.trade/redirect?url=https://example.com');
 await get('app_api_redirect','https://app.upscale.trade/api/redirect?url=https://example.com');
 await get('feeds_redirect','https://feeds.upscale.trade/?redirect=https://example.com');
 await get('www_redirect','https://www.upscale.trade/redirect?url=https://example.com');
 await get('vault_redirect','https://vault.stormtrade.dev/redirect?redirectUrl=https://example.com');
 await get('academy_redirect','https://academy.storm.tg/redirect?to=https://example.com');
})();
