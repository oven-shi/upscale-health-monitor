const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';
const IMG='https://upscale.trade/_next/image;.png?w=64&q=75&url=';
const enc=u=>encodeURIComponent(u);
async function opt(tag,target){
 try{const r=await fetch(IMG+enc(target),{headers:{'user-agent':UA},redirect:'manual'});const b=Buffer.from(await r.arrayBuffer());
  console.log('OPT',tag,'T',target,'STATUS',r.status,'LEN',b.length,'HEAD',JSON.stringify(b.slice(0,70).toString('latin1')));}catch(e){console.log('OPT',tag,'ERR',String(e).slice(0,100));}
}
async function get(tag,url){
 try{const r=await fetch(url,{headers:{'user-agent':UA},redirect:'manual'});const t=await r.text();
  console.log('GET',tag,'U',url,'STATUS',r.status,'LOC',r.headers.get('location')||'-','LEN',t.length,'HEAD',t.slice(0,90).replace(/\n/g,' '));}catch(e){console.log('GET',tag,'ERR',String(e).slice(0,100));}
}
(async()=>{
 await get('www_root','https://www.upscale.trade/');
 await get('www_env','https://www.upscale.trade/env-config.js');
 await get('oauth_start','https://dokploy.stormtrade.dev/oauth2/start?rd=https%3A%2F%2Fexample.com');
 await get('google_cb','https://app.upscale.trade/api/auth/google/browser/callback?code=x&state=y');
 await get('ph_login_next','https://posthog.stormtrade.dev/login?next=https%3A%2F%2Fexample.com');
 await get('vw_sso','https://vault.stormtrade.dev/identity/connect/authorize?client_id=web&redirect_uri=https%3A%2F%2Fexample.com&response_type=code');
 await opt('oauth_start','https://dokploy.stormtrade.dev/oauth2/start?rd=%2F');
 await opt('www_root2','https://www.upscale.trade/');
 await opt('ph_login','https://posthog.stormtrade.dev/login');
})();
