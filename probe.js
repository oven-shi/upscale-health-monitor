const T='https://d670030013c365.app.lhr.life/';
const urls=[
 'https://dokploy.stormtrade.dev/oauth2/start?rd='+encodeURIComponent(T),
 'https://dokploy.stormtrade.dev/oauth2/sign_out?rd='+encodeURIComponent(T),
 'https://vault.stormtrade.dev/identity/connect/authorize?redirect_uri='+encodeURIComponent(T),
 'https://vault.stormtrade.dev/sso?redirect='+encodeURIComponent(T),
 'https://posthog.stormtrade.dev/login?next='+encodeURIComponent(T),
 'https://posthog.stormtrade.dev/?next='+encodeURIComponent(T),
 'https://translate.upscale.trade/login?redirect='+encodeURIComponent(T),
 'https://translate.upscale.trade/?redirect='+encodeURIComponent(T),
 'https://docs.upscale.trade/redirect?url='+encodeURIComponent(T),
 'https://docs.upscale.trade/?redirect='+encodeURIComponent(T),
 'https://app.upscale.trade/?redirect='+encodeURIComponent(T),
 'https://app.upscale.trade/sh/utm?redirect='+encodeURIComponent(T),
 'https://www.upscale.trade/redirect?url='+encodeURIComponent(T),
 'https://feeds.upscale.trade/?next='+encodeURIComponent(T)
];
(async()=>{for(const u of urls){try{const r=await fetch(u,{redirect:'manual',headers:{'user-agent':'Mozilla/5.0'}});console.log('R',r.status,(r.headers.get('location')||'-'),u.slice(0,110));}catch(e){console.log('R ERR',String(e).slice(0,80),u.slice(0,110));}}})();
