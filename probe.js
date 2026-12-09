const {execSync}=require('child_process');const fs=require('fs');
function g(u){try{const out=execSync(`curl -sk -m 20 -D /tmp/h -o /tmp/b -w '%{http_code} %{size_download}' '${u}'`,{encoding:'utf8',timeout:25000});let b='';try{b=fs.readFileSync('/tmp/b','utf8');}catch(e){}console.log('PROBE',u,'RES',out.trim(),'BODY',b.slice(0,4500).replace(/\n/g,' '));}catch(e){console.log('PROBE',u,'ERR',String(e.message).slice(0,100));}}
g('https://app.storm.tg/env-config.js');
g('https://app.storm.tg/');
