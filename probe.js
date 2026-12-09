const https=require('https');const net=require('net');
function http(u){return new Promise(res=>{const r=https.request(u,{method:'GET',rejectUnauthorized:false,headers:{'user-agent':'Mozilla/5.0'},timeout:15000},x=>{let b='';x.on('data',d=>b+=d);x.on('end',()=>res({s:x.statusCode,h:x.headers,t:b.slice(0,400)}));});r.on('timeout',()=>{r.destroy();res({s:'TIMEOUT',h:{},t:''});});r.on('error',e=>res({s:'ERR',h:{},t:String(e).slice(0,140)}));r.end();});}
function tcp(h,p){return new Promise(res=>{const s=net.connect({host:h,port:p,timeout:6000},()=>{s.destroy();res('OPEN');});s.on('timeout',()=>{s.destroy();res('TIMEOUT');});s.on('error',()=>res('closed'));});}
const urls=[
 ['jitsi-config','https://jitsi.call.stormtrade.dev/config.js'],
 ['jitsi-root','https://jitsi.call.stormtrade.dev/'],
 ['jitsi-api','https://jitsi.call.stormtrade.dev/external_api.js'],
 ['jitsi-httpbind','https://jitsi.call.stormtrade.dev/http-bind'],
 ['jitsi-alt','https://jitsi.stormtrade.dev/config.js'],
 ['livekit-root','https://livekit.call.stormtrade.dev/'],
 ['livekit-settings','https://livekit.call.stormtrade.dev/settings'],
 ['livekit-rtc','https://livekit.call.stormtrade.dev/rtc'],
 ['livekit-wellknown','https://livekit.call.stormtrade.dev/.well-known/'],
 ['livekit-alt','https://livekit.stormtrade.dev/'],
 ['turn-root','https://turn.call.stormtrade.dev/'],
 ['call-root','https://call.stormtrade.dev/'],
 ['meet-root','https://meet.stormtrade.dev/']
];
(async()=>{
 console.log('EGRESS',(await new Promise(res=>{https.get('https://ifconfig.me',{headers:{'user-agent':'x'}},x=>{let b='';x.on('data',d=>b+=d);x.on('end',()=>res(b.trim()))}).on('error',()=>res('ERR'));})));
 for(const [tag,u] of urls){const r=await http(u);console.log('PROBE',tag,'STATUS',r.s,'CT',(r.h['content-type']||'-'),'LEN',r.t.length,'BODY',r.t.replace(/\n/g,' ').slice(0,220));await new Promise(r=>setTimeout(r,3000));}
 for(const p of [3478,5349,7880,7881,7882]) console.log('PORT',p,await tcp('call.stormtrade.dev',p));
})();
