const targets=[
 ['GET','https://plane-staging.vm.stormtrade.dev/',null,{}],
 ['GET','https://plane-staging.vm.stormtrade.dev/api/v1/workspaces/',null,{}],
 ['GET','https://plane-staging.vm.stormtrade.dev/api/instances/',null,{}],
 ['GET','https://plane-staging.vm.stormtrade.dev/api/v1/users/me/',null,{}],
 ['GET','https://plane-staging.vm.stormtrade.dev/spaces/',null,{}],
 ['GET','https://plane-mcp.stormtrade.dev/',null,{}],
 ['GET','https://plane-mcp.stormtrade.dev/.well-known/oauth-protected-resource',null,{}],
 ['GET','https://plane-mcp.stormtrade.dev/.well-known/oauth-authorization-server',null,{}],
 ['POST','https://plane-mcp.stormtrade.dev/mcp',{jsonrpc:'2.0',id:1,method:'initialize',params:{protocolVersion:'2025-06-18',capabilities:{},clientInfo:{name:'p',version:'1'}}},{accept:'application/json, text/event-stream'}],
 ['GET','https://plane-mcp.stormtrade.dev/sse',null,{}],
 ['GET','https://plane-mcp.stormtrade.dev/api',null,{}],
 ['GET','https://admin-mcp.upscale.stormtrade.dev/',null,{}],
 ['GET','https://plane.stormtrade.dev/',null,{}]
];
(async()=>{
 try{console.log('EGRESS',(await (await fetch('https://ifconfig.me')).text()).trim());}catch(e){console.log('EGRESS ERR',String(e));}
 for(const [m,u,b,h] of targets){
  try{
   const hs=Object.assign({'user-agent':'Mozilla/5.0'},h||{}); if(b)hs['content-type']='application/json';
   const r=await fetch(u,{method:m,headers:hs,body:b?JSON.stringify(b):undefined,redirect:'manual'});
   const t=await r.text();
   console.log('PROBE',m,u,'STATUS',r.status,'LOC',r.headers.get('location')||'-','CT',r.headers.get('content-type')||'-','LEN',t.length,'BODY',t.slice(0,260).replace(/\n/g,' '));
  }catch(e){console.log('PROBE',m,u,'ERR',String(e).slice(0,140));}
 }
})();
