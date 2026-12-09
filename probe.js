const {execSync}=require('child_process');const fs=require('fs');
const urls=[
 'https://app.storm.tg/',
 'https://app.storm.tg/env-config.js',
 'https://app.storm.tg/ton-connect.manifest.json',
 'https://app.storm.tg/api/config',
 'https://app.admin.storm.tg/',
 'https://app.dashboard.storm.tg/',
 'https://api.dashboard.storm.tg/',
 'https://api.dashboard.storm.tg/api',
 'https://api.dashboard.storm.tg/health',
 'https://app.portal.storm.tg/',
 'https://api.portal.storm.tg/',
 'https://api.portal.storm.tg/api',
 'https://app.bridge.storm.tg/',
 'https://api.bridge.storm.tg/',
 'https://app.backend.storm.tg/',
 'https://app.backend.storm.tg/api',
 'https://catalog.storm.tg/',
 'https://acs.storm.tg/',
 'https://checkout.play.storm.tg/'
];
for(const u of urls){
 try{
  const out=execSync(`curl -sk -m 15 -D /tmp/h -o /tmp/b -w '%{http_code} %{size_download} %{content_type}' '${u}'`,{encoding:'utf8',timeout:20000});
  let hd='';try{hd=fs.readFileSync('/tmp/h','utf8');}catch(e){}
  let bd='';try{bd=fs.readFileSync('/tmp/b','utf8');}catch(e){}
  const pick=(re)=>{const m=hd.match(re);return m?m[1].trim():'-';};
  console.log('PROBE',u,'RES',out.trim(),'SERVER',pick(/^server:\s*(.+)$/im),'LOC',pick(/^location:\s*(.+)$/im),'BODY',bd.slice(0,150).replace(/\n/g,' '));
 }catch(e){console.log('PROBE',u,'ERR',String(e.message).slice(0,120));}
 try{execSync('sleep 1');}catch(e){}
}
