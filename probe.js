const ID = "query_id=AAGzIp0FAAAAALMinQUP8is1&user=%7B\"id\"%3A94184115%2C\"first_name\"%3A\"Andrey\"%2C\"last_name\"%3A\"\"%2C\"username\"%3A\"Andrey3160\"%2C\"language_code\"%3A\"en\"%2C\"is_premium\"%3Atrue%2C\"allows_write_to_pm\"%3Atrue%7D&auth_date=1723548093&hash=95df945b65e4ebd7f827643c449bb7c2904c2ea51e0e5c31ed914735a8f79ecf";
const out=[];
async function call(tag,url,opts){try{const r=await fetch(url,opts);const t=await r.text();out.push(tag+' STATUS '+r.status+' LEN '+t.length+' BODY '+t.slice(0,300).replace(/\n/g,' '));}catch(e){out.push(tag+' ERR '+String(e).slice(0,120));}}
(async()=>{
 const H={'Init-Data':ID,'user-agent':'Mozilla/5.0','accept':'application/json'};
 for(const host of ['https://academy.storm.tg','https://academy.stage.stormtrade.dev']){
  for(const ep of ['/api/v1/profile','/api/v1/courses','/api/v1/progress']){
   await call(host+ep, host+ep, {headers:H});
  }
 }
 // If profile worked, test share upload benign
 const p=out.find(x=>x.startsWith('https://academy.storm.tg/api/v1/profile')&&x.includes('STATUS 200'));
 if(p){
  try{
   const fd=new FormData(); fd.append('file',new Blob(['kuro-ping']),'kuro-ping.txt');
   const r=await fetch('https://academy.storm.tg/api/v1/share',{method:'POST',headers:{'Init-Data':ID,'user-agent':'Mozilla/5.0'},body:fd});
   const t=await r.text(); out.push('SHARE STATUS '+r.status+' LEN '+t.length+' BODY '+t.slice(0,300).replace(/\n/g,' '));
  }catch(e){out.push('SHARE ERR '+String(e).slice(0,120));}
 }
 for(const l of out) console.log('PROBE '+l);
})();
