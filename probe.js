const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';
const items=[
  {"method": "GET", "url": "https://app.upscale.trade/api/accounts", "tag": "accounts"},
  {"method": "GET", "url": "https://app.upscale.trade/api/accounts/archive", "tag": "acc-archive"},
  {"method": "GET", "url": "https://app.upscale.trade/api/accounts/history", "tag": "acc-history"},
  {"method": "GET", "url": "https://app.upscale.trade/api/accounts/gifts", "tag": "acc-gifts"},
  {"method": "GET", "url": "https://app.upscale.trade/api/accounts/11c226dd-c6ae-4f58-ad10-1dc601566308/funded-payment", "tag": "funded-payment"},
  {"method": "GET", "url": "https://app.upscale.trade/api/accounts/11c226dd-c6ae-4f58-ad10-1dc601566308/analytics", "tag": "acc-analytics"},
  {"method": "GET", "url": "https://app.upscale.trade/api/accounts/11c226dd-c6ae-4f58-ad10-1dc601566308/certificates", "tag": "acc-certs"},
  {"method": "POST", "url": "https://app.upscale.trade/api/auth/email-login", "tag": "email-login"},
  {"method": "POST", "url": "https://app.upscale.trade/api/auth/google/app-return", "tag": "google-app-return"},
  {"method": "GET", "url": "https://app.upscale.trade/api/debug", "tag": "debug-root"},
  {"method": "GET", "url": "https://app.upscale.trade/api/debug/x", "tag": "debug-token"},
  {"method": "GET", "url": "https://app.upscale.trade/api/mcp/authorize", "tag": "mcp-authorize"},
  {"method": "POST", "url": "https://app.upscale.trade/api/notifications/debug/test-push", "tag": "test-push"},
  {"method": "GET", "url": "https://app.upscale.trade/api/opposite-positions", "tag": "opposite"},
  {"method": "GET", "url": "https://app.upscale.trade/api/opposite-positions/preview", "tag": "opposite-preview"},
  {"method": "POST", "url": "https://app.upscale.trade/api/payments/base-pay", "tag": "base-pay"},
  {"method": "GET", "url": "https://app.upscale.trade/api/promo/gifts", "tag": "promo-gifts"},
  {"method": "GET", "url": "https://app.upscale.trade/api/symbols", "tag": "symbols"},
  {"method": "GET", "url": "https://app.upscale.trade/api/gift/TESTCODE", "tag": "gift-code"},
  {"method": "POST", "url": "https://app.upscale.trade/api/telegram-sharing/gift-certificate", "tag": "gift-cert"},
  {"method": "GET", "url": "https://app.upscale.trade/api/internal", "tag": "internal"},
  {"method": "GET", "url": "https://app.upscale.trade/api/admin/debug", "tag": "admin-debug"},
  {"method": "GET", "url": "https://app.upscale.trade/api/system/info", "tag": "system-info"},
  {"method": "GET", "url": "https://app.upscale.trade/api/metrics", "tag": "metrics"},
  {"method": "GET", "url": "https://app.upscale.trade/api/graphql", "tag": "graphql"},
  {"method": "GET", "url": "https://app.upscale.trade/api/version", "tag": "version"}
];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 for(const it of items){
  try{
   const h={'user-agent':UA,'accept':'application/json'};
   if(it.method==='POST')h['content-type']='application/json';
   const r=await fetch(it.url,{method:it.method||'GET',headers:h,body:it.body?JSON.stringify(it.body):undefined,redirect:'manual'});
   const t=await r.text();
   console.log('PROBE',it.tag,r.status,r.headers.get('location')||'-',t.length,'BODY',t.slice(0,220).replace(/\n/g,' '));
  }catch(e){console.log('PROBE',it.tag,'ERR',String(e).slice(0,120));}
  await sleep(2000);
 }
})();
