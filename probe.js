const { privateKeyToAccount } = require('viem/accounts');
const BASE='https://app.upscale.trade/api';
const ORIGIN='https://app.upscale.trade'; const DOMAIN='app.upscale.trade';
const PRIV="0x038400593e404975dba1dc9c5edc780928bfcdb81d23e63e38645085c262c6b0"; const ACCT="11c226dd-c6ae-4f58-ad10-1dc601566308";
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function call(tag,m,path,body,tok){
 try{
  const h={'user-agent':'Mozilla/5.0','accept':'application/json'};
  if(body)h['content-type']='application/json';
  if(tok)h['authorization']='Bearer '+tok;
  const r=await fetch(BASE+path,{method:m,headers:h,body:body?JSON.stringify(body):undefined,redirect:'manual'});
  const x=await r.text();
  console.log('PROBE',tag,'STATUS',r.status,'LEN',x.length,'BODY',x.slice(0,400).replace(/\n/g,' '));
  try{return JSON.parse(x);}catch(e){return null;}
 }catch(e){console.log('PROBE',tag,'ERR',String(e).slice(0,140));return null;}
}
(async()=>{
 const account=privateKeyToAccount(PRIV);
 let nonce=null; try{nonce=(await (await fetch(BASE+'/siwe/nonce',{headers:{'user-agent':'Mozilla/5.0'}})).text()).trim();}catch(e){console.log('NONCE ERR',String(e));}
 if(!nonce){console.log('NO NONCE');return;}
 const issued=new Date().toISOString().replace(/\.\d{3}Z$/,'.000Z');
 const message=`${DOMAIN} wants you to sign in with your Ethereum account:\n${account.address}\n\nSign in with Ethereum to the app.\n\nURI: ${ORIGIN}\nVersion: 1\nChain ID: 1\nNonce: ${nonce}\nIssued At: ${issued}`;
 const signature=await account.signMessage({message});
 const r=await call('siwe','POST','/auth/siwe',{message,signature,language:'en',metadata:{connectorId:'metaMask',connectorName:'MetaMask'}});
 const at=r&&r.accessToken; if(!at){console.log('NO ACCESS');return;}
 await sleep(1500);
 await call('user','GET','/user',null,at); await sleep(1500);
 await call('x402','GET','/x402',null,at); await sleep(1500);
 await call('x402ch','GET','/x402/challenges',null,at); await sleep(1500);
 await call('active','GET','/challenges/active',null,at); await sleep(1500);
 const inv=(tag,payload)=>call(tag,'POST','/invoices',{provider:'base_pay',currency:'USD',invoiceType:'challenge_purchase',payload},at);
 await inv('ch_plain',{challengeId:'ch2_rwa'}); await sleep(1500);
 await inv('ch_api',{challengeId:'ch2_rwa',options:['api_trading']}); await sleep(1500);
 await inv('ch_split',{challengeId:'ch2_rwa',options:['profit_split_90']}); await sleep(1500);
 await inv('ch_all',{challengeId:'ch2_rwa',options:['api_trading','profit_split_90','daily_drawdown_protection','ai_failed_report']}); await sleep(1500);
 const opt=(tag,name)=>call(tag,'POST','/invoices',{provider:'base_pay',currency:'USD',invoiceType:'account_option_purchase',payload:{accountId:ACCT,optionName:name}},at);
 for(const n of ['api_trading','profit_split_90','daily_drawdown_protection','ai_failed_report']){ await opt('opt_'+n,n); await sleep(1500); }
 await call('restore_rand','POST','/invoices',{provider:'base_pay',currency:'USD',invoiceType:'account_restore',payload:{accountId:ACCT,pricingRuleId:'00000000-0000-4000-8000-000000000000'}},at); await sleep(1500);
 await call('disc_rand','POST','/invoices',{provider:'base_pay',currency:'USD',invoiceType:'challenge_purchase',payload:{challengeId:'ch2_rwa',discountId:'00000000-0000-4000-8000-000000000000'}},at); await sleep(1500);
 await call('promo_rand','POST','/invoices',{provider:'base_pay',currency:'USD',invoiceType:'challenge_purchase',payload:{challengeId:'ch2_rwa',promoCode:'KUROTEST'}},at); await sleep(1500);
 await call('restore_offer','GET','/accounts/'+ACCT+'/restore-offer',null,at); await sleep(1500);
 await call('funded_limit','GET','/accounts/'+ACCT+'/funded-limit-info',null,at); await sleep(1500);
 await call('discounts','GET','/user/available-discounts',null,at);
})();
