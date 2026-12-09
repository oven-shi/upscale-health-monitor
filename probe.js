const out=[];
async function req(tag,url,opt={}){try{const r=await fetch(url,opt);const t=await r.text();out.push(['PROBE',tag,r.status,t.length,JSON.stringify(Object.fromEntries([...r.headers].filter(([k])=>['access-control-allow-origin','access-control-allow-credentials','content-type','server','location','x-cache'].includes(k)))),t.slice(0,160).replace(/\n/g,' ')].join(' | '));}catch(e){out.push(['PROBE',tag,'ERR',String(e).slice(0,120)].join(' | '));}}
(async()=>{
 const UA={'user-agent':'Mozilla/5.0'};
 const POST=(b)=>({method:'POST',headers:{...UA,'content-type':'application/json'},body:JSON.stringify(b)});
 await req('s_app_root','https://app.upscale.stormtrade.dev/',{headers:UA});
 await req('s_app_config','https://app.upscale.stormtrade.dev/api/config',{headers:UA});
 await req('s_app_user','https://app.upscale.stormtrade.dev/api/user',{headers:UA});
 await req('s_app_adminauth','https://app.upscale.stormtrade.dev/api/admin/auth',POST({username:'nibel123'}));
 await req('s_app_openapi','https://app.upscale.stormtrade.dev/api/openapi.json',{headers:UA});
 await req('s_app_health','https://app.upscale.stormtrade.dev/api/health',{headers:UA});
 await req('s_app_docs','https://app.upscale.stormtrade.dev/api/api-docs-json',{headers:UA});
 await req('s_api_config','https://api.upscale.stormtrade.dev/config',{headers:UA});
 await req('s_api_adminauth','https://api.upscale.stormtrade.dev/admin/auth',POST({username:'nibel123'}));
 await req('s_api_wellknown','https://api.upscale.stormtrade.dev/.well-known/openid-configuration',{headers:UA});
 console.log(out.join('\n'));
})();
