const {execSync}=require('child_process');
function sh(c){try{return execSync(c,{encoding:'utf8',timeout:30000,stdio:['ignore','pipe','ignore']}).trim();}catch(e){return 'ERR '+(e.stdout||'').toString().slice(0,200);}}
(async()=>{
 let h=sh("curl -s -m 20 -A Mozilla/5.0 https://upscale.trade/en");
 let chunks=[...new Set((h.match(/\/_next\/static\/chunks\/[^\"']+\.js/g)||[]))].slice(0,4);
 console.log('CHUNKS',chunks.join(' '));
 for(const c of chunks){
   const b=sh(`curl -s -m 20 -A Mozilla/5.0 "https://upscale.trade${c}"`);
   const v=(b.match(/1[456]\.[0-9]{1,2}\.[0-9]{1,2}/g)||[]).slice(0,5);
   const nx=(b.match(/next@[0-9.]+|"next":"[0-9.]+"/g)||[]).slice(0,3);
   console.log('CHUNK',c,'len',b.length,'versions',JSON.stringify(v),'nxtag',JSON.stringify(nx));
 }
 console.log('NGINX_221',sh("curl -sk -m 15 --http2 -I -H 'Host: api.upscale.trade' https://160.202.131.221/ | head -1"));
 console.log('NGINX_NETBIRD',sh("curl -sk -m 15 --http2 -I https://netbird.stormtrade.dev/ | head -1"));
 console.log('NGINX_VAULT',sh("curl -sk -m 15 --http2 -I https://vault.stormtrade.dev/ | head -1"));
})();
