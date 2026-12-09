const ID="query_id=AAGzIp0FAAAAALMinQUP8is1&user=%7B\"id\"%3A94184115%2C\"first_name\"%3A\"Andrey\"%2C\"last_name\"%3A\"\"%2C\"username\"%3A\"Andrey3160\"%2C\"language_code\"%3A\"en\"%2C\"is_premium\"%3Atrue%2C\"allows_write_to_pm\"%3Atrue%7D&auth_date=1723548093&hash=95df945b65e4ebd7f827643c449bb7c2904c2ea51e0e5c31ed914735a8f79ecf";
(async()=>{
 for(const [m,u,h] of [['GET','https://academy.storm.tg/api/v1/courses',{}],['GET','https://academy.storm.tg/api/v1/profile',{'Init-Data':ID}],['GET','https://academy.dev.stormtrade.dev/api/v1/profile',{'Init-Data':ID}],['GET','https://academy.stage.stormtrade.dev/api/v1/profile',{'Init-Data':ID}]]){
  try{const r=await fetch(u,{method:m,headers:Object.assign({'user-agent':'Mozilla/5.0'},h)});const t=await r.text();console.log('PROBE',m,u,'STATUS',r.status,'LEN',t.length,'BODY',t.slice(0,300).replace(/\n/g,' '));}catch(e){console.log('PROBE',m,u,'ERR',String(e).slice(0,160));}
 }
})();