const { privateKeyToAccount } = require('viem/accounts');
const BASE='https://app.upscale.trade/api';
const ORIGIN='https://app.upscale.trade'; const DOMAIN='app.upscale.trade';
const PRIV="0x038400593e404975dba1dc9c5edc780928bfcdb81d23e63e38645085c262c6b0"; const ACCT="11c226dd-c6ae-4f58-ad10-1dc601566308";
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function call(tag,m,path,body,tok,extra){
 try{
  const h={'user-agent':'Mozilla/5.0','accept':'application/json'};
  if(body)h['content-type']='application/json';
  if(tok)h['authorization']='Bearer '+tok;
  if(extra)Object.assign(h,extra);
  const r=await fetch(BASE+path,{method:m,headers:h,body:body?JSON.stringify(body):undefined,redirect:'manual'});
  const x=await r.text();
  console.log('PROBE',tag,'STATUS',r.status,'LEN',x.length,'BODY',x.slice(0,900).replace(/\n/g,' '));
  try{return JSON.parse(x);}catch(e){return null;}
 }catch(e){console.log('PROBE',tag,'ERR',String(e).slice(0,140));return null;}
}
(async()=>{
 const account=privateKeyToAccount(PRIV);
 let nonce=null; try{nonce=(await (await fetch(BASE+'/siwe/nonce',{headers:{'user-agent':'Mozilla/5.0'}})).text()).trim();}catch(e){}
 if(!nonce){console.log('NO NONCE');return;}
 const issued=new Date().toISOString().replace(/\.\d{3}Z$/,'.000Z');
 const message=`${DOMAIN} wants you to sign in with your Ethereum account:\n${account.address}\n\nSign in with Ethereum to the app.\n\nURI: ${ORIGIN}\nVersion: 1\nChain ID: 1\nNonce: ${nonce}\nIssued At: ${issued}`;
 const signature=await account.signMessage({message});
 const r=await call('siwe','POST','/auth/siwe',{message,signature,language:'en',metadata:{connectorId:'metaMask',connectorName:'MetaMask'}});
 const at=r&&r.accessToken; if(!at){console.log('NO ACCESS');return;} await sleep(1500);
 const x=await call('x402','GET','/x402',null,at);
 if(x){console.log('X402KEY networks=',JSON.stringify(x.networks),'flow=',JSON.stringify(x.flow).slice(0,300));}
 await sleep(1500);
 const ch=await call('x402ch','GET','/x402/challenges',null,at);
 if(Array.isArray(ch)){for(const c of ch.slice(0,12)){console.log('CH',c.challengeId,c.priceUsdc,'opts=',JSON.stringify(c.options&&c.options.map(o=>o.name)),'promo=',JSON.stringify(c.promoCode||c.promos||null));}}
 await sleep(1500);
 await call('inv_ch3_api','POST','/invoices',{provider:'base_pay',currency:'USD',invoiceType:'challenge_purchase',payload:{challengeId:'ch3_rwa',options:['api_trading']}},at); await sleep(1500);
 await call('inv_ch2_split_api','POST','/invoices',{provider:'base_pay',currency:'USD',invoiceType:'challenge_purchase',payload:{challengeId:'ch2',options:['api_trading','profit_split_90']}},at); await sleep(1500);
 await call('x402_buy_nohdr','POST','/x402/challenges/ch2_rwa/purchase',{},at); await sleep(1500);
 await call('x402_buy_garbage','POST','/x402/challenges/ch2_rwa/purchase',{},at,{'X-PAYMENT':'garbage'}); await sleep(1500);
 await call('x402_buy_emptyjson','POST','/x402/challenges/ch2_rwa/purchase',{},at,{'X-PAYMENT':Buffer.from('{}').toString('base64')}); await sleep(1500);
 await call('x402_buy_promo','POST','/x402/challenges/ch2_rwa/purchase',{promoCode:'KUROTEST'},at); await sleep(1500);
 await call('x402_status_rand','GET','/x402/purchases/notatoken',null,at); await sleep(1500);
 await call('unlock','POST','/accounts/'+ACCT+'/unlock-funded-limit',{},at);
})();
