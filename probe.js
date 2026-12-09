const { Wallet } = require('ethers');
const V = {"a_at": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI5NTJlZGEwMy1hMmM4LTQ4ZWUtOTcwNS1jMDU5ODc4MjQ1YTkiLCJwdXJwb3NlIjoiYWNjZXNzIiwiaWF0IjoxNzk2NzM5Mzc4LCJleHAiOjE3OTY4MjU3Nzh9.wlK_r5jSYT4mWx9U30YR6iJ-eCm0lwsxPmnJLKek06jIsyzZrCEkwGBvZ0JLngmEGQzqRV3lJJz7_FqokDQMzXJav7TxPrec2LmpUNuB7cXc8ffYfDB8lF73I7USGCV2hipWOjqiW7bhYd8viWQsegou294w_4U5X_yPtzaBdUJ7YPOQRjAzOJ5Nssla0rLP4_pEx4ml5pOBtB0n81lGVUP9-udE793E-f9W1o_tOzN-c74y28sjw0GdoC5Fr0kYoIJcyJxPgA5SqGRYzkD41ZWo7VaF9U3r0NA6g9SOhIfzIUF9xPDiyhH1Sxw0GLQBUTIp4Lco0MkJyCA9blfv_A", "a_rt": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI5NTJlZGEwMy1hMmM4LTQ4ZWUtOTcwNS1jMDU5ODc4MjQ1YTkiLCJzaWQiOiI0MDE1YjRkNC1mNWQ0LTQ5MzItOTQ5NC1mZDY2NWVjODA0NDUiLCJwdXJwb3NlIjoicmVmcmVzaCIsImp0aSI6Ijg5NjVkMzNjLThhMjMtNGI4Zi1iOTRhLWNmNzVlMmVkOGI3ZCIsImlhdCI6MTc5NjczOTM3OCwiZXhwIjoxNzk5MzMxMzc4fQ.xHDm6-0DbA3fMFAbo931vxGWrR4sMfz1gB5COqRa2WpcPbOpVuAjB9hEypqiQlg7T_8UdOPMYNiYRP_vlXbGoqnaJhNfmvn7r61oQrEmd6ytITmMrYLWB8nwhfusYFNIH4-knpePSZDvFePRYdvc8Ez50c7qybBmtJIadAsCaHVxpgC7zJH0VMyIm9vZQwjE7hsHNHoPci5F1OQa7AH9qyKdo7dYqlJBg3AAUvyDObki5EDWm8xqZLSd8Ni6EnUzvSasSezAKRMlTv-5plrPnKhdMOrDi-fHvy4NwBJqSmE51d_wMY0WHO1QSQuNCFgYnbzoRo57PnCsvED3P2ZP8Q", "a_pk": "0x38400593e404975dba1dc9c5edc780928bfcdb81d23e63e38645085c262c6b0", "a_addr": "0x30E5898b90Fc02752fF9d0c650d735a486575012", "b_at": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI5MzM5NTI4Ni04N2IyLTQ3NWMtOWQ0ZC01YjE1YjVlOTdiY2QiLCJwdXJwb3NlIjoiYWNjZXNzIiwiaWF0IjoxNzk2Nzk2MTgwLCJleHAiOjE3OTY4ODI1ODB9.JV5lC2Mle0jZvvWxIh-LZ9rLXWsItHr7bu3o5RQYnKpvVOXjXP2KfN-FWjzDCsQwSv3u4FS_QtP6ZfgELSr7YjflqR8e3D8Bzd0fWjVAw2Cefvfh1Xz4Ayhwv-gVkElmU6Wz_uM00IHhhbFFkoJdfaRYXpSSTYbLjlF44ANTTKkQl2AzsoFMiWCVxrxT4ouo-kaM9_aPFioAav-6d61PnIrxrgjohKkoGjVjYeatDD8vJmLigloI36bdRykNNFrRHe5OL629xDwbUZvro3xqzK8bHSUZshCO6v1Dpr078NK6vkKgK1tLd6YexD3frJxDvK55encaThz4FIlJmeJPrQ", "b_rt": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI5MzM5NTI4Ni04N2IyLTQ3NWMtOWQ0ZC01YjE1YjVlOTdiY2QiLCJzaWQiOiJiMGE1MDg0ZS01MGE4LTQyM2EtOTMwMS05OWEyOTdiODQ5MDYiLCJwdXJwb3NlIjoicmVmcmVzaCIsImp0aSI6IjA0NDNhNTc0LWYyNWMtNDAxNi05YjkzLTRlNTM3MjUyNWM1ZSIsImlhdCI6MTc5Njc5NjE4MCwiZXhwIjoxNzk5Mzg4MTgwfQ.RFj4O4x53_IdeAUbE3m-LiQaW-90bGFwlqebEBMShHuZLVzdFs_Ul2xKyLiC0w4somuwJ750MujM0o4C6OV8zjXAINb1DrOODLze4SjGeCiTOeinNyWMtrb6bNbIVAKgKTU5AqP3FSoBwPKZjJcEJ5lk50AO-e_x0YTc41kSLrwH6eA02tK8lDmiAQ74vVpbWCypHj7pPR-z9jYGKGNUK56HOMwW5HFBsyPoKAHlrM-iyJzpARmfuVvUtQn_a94iV-4dMltTuNi4dMN1WVqriyIRId0Q4y-Sr9fYiyrgGTO7CZf01J640BQa0L4HA7J8dft9H30vlwEtpaaUMx_mjw", "b_pk": "0xe36c68f9983194af9a6c800254c53f3bd735023fd193c88e6879ce0282f25b8e", "b_addr": "0x0E24041f3dB40513a07f574b900ad3b895c55056"};
const BASE='https://app.upscale.trade/api';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function dec(t){try{return JSON.parse(Buffer.from(t.split('.')[1],'base64url').toString());}catch(e){return {err:'decode'};}}
async function call(tag,method,path,body,tok){
  const h={'user-agent':'Mozilla/5.0'}; if(body)h['content-type']='application/json'; if(tok)h['authorization']='Bearer '+tok;
  try{
    const r=await fetch(BASE+path,{method,headers:h,body:body?JSON.stringify(body):undefined,redirect:'manual'});
    const t=await r.text();
    let keys=''; try{const j=JSON.parse(t); keys=Object.keys(j).join(',');}catch(e){}
    console.log('PROBE',tag,'status',r.status,'len',t.length,'keys',keys,'body',t.slice(0,180).replace(/\n/g,' '));
    await sleep(1200);
    let json=null; try{json=JSON.parse(t);}catch(e){}
    return {status:r.status,body:json,text:t};
  }catch(e){console.log('PROBE',tag,'ERR',String(e).slice(0,140)); return {status:'ERR'};}
}
(async()=>{
 try{
  console.log('PROBE A_AT claims',JSON.stringify(dec(V.a_at)));
  console.log('PROBE A_RT claims',JSON.stringify(dec(V.a_rt)));
  const t1=await call('T1_refresh','POST','/auth/refresh',{token:V.a_rt});
  const newAT=t1.body&&t1.body.accessToken, newRT=t1.body&&t1.body.refreshToken;
  if(newAT) console.log('PROBE T1_new_AT claims',JSON.stringify(dec(newAT)));
  await call('T2_reuse_original_RT','POST','/auth/refresh',{token:V.a_rt});
  await call('T3_original_AT_user','GET','/user',null,V.a_at);
  if(newAT) await call('T4_new_AT_user','GET','/user',null,newAT);
  await call('T5_AT_as_refresh','POST','/auth/refresh',{token:V.a_at});
  await call('T6_RT_as_bearer','GET','/user',null,V.a_rt);
  if(newRT){
    const h={'content-type':'application/json','user-agent':'Mozilla/5.0'};
    const r1=fetch(BASE+'/auth/refresh',{method:'POST',headers:h,body:JSON.stringify({token:newRT})});
    const r2=fetch(BASE+'/auth/refresh',{method:'POST',headers:h,body:JSON.stringify({token:newRT})});
    const [x,y]=await Promise.all([r1,r2]);
    console.log('PROBE T7_concurrent_refresh statuses',x.status,y.status);
    await sleep(1200);
  }
  const nonce=await (await fetch(BASE+'/siwe/nonce',{headers:{'user-agent':'Mozilla/5.0'}})).text();
  const w=new Wallet(V.a_pk);
  const issued=new Date().toISOString().replace(/\.\d+Z$/,'.000Z');
  const msg=`app.upscale.trade wants you to sign in with your Ethereum account:\n${w.address}\n\nSign in with Ethereum to the app.\n\nURI: https://app.upscale.trade\nVersion: 1\nChain ID: 1\nNonce: ${nonce.trim()}\nIssued At: ${issued}`;
  const sig=await w.signMessage(msg);
  const body={message:msg,signature:sig,language:'en',metadata:{connectorId:'metaMask',connectorName:'MetaMask'}};
  await call('T8a_fresh_siwe','POST','/auth/siwe',body);
  await call('T8b_replay_same_body','POST','/auth/siwe',body);
  const nonce2=await (await fetch(BASE+'/siwe/nonce',{headers:{'user-agent':'Mozilla/5.0'}})).text();
  const msgOld=`app.upscale.trade wants you to sign in with your Ethereum account:\n${w.address}\n\nSign in with Ethereum to the app.\n\nURI: https://app.upscale.trade\nVersion: 1\nChain ID: 1\nNonce: ${nonce.trim()}\nIssued At: ${new Date().toISOString().replace(/\.\d+Z$/,'.000Z')}`;
  const sigOld=await w.signMessage(msgOld);
  await call('T9_used_nonce_with_new_request','POST','/auth/siwe',{message:msgOld,signature:sigOld,language:'en',metadata:{connectorId:'metaMask',connectorName:'MetaMask'}});
  for(const p of ['/auth/logout','/auth/signout','/auth/sign-out','/user/logout']){
    await call('T10_GET_'+p,'GET',p,null,V.a_at);
    await call('T10_POST_'+p,'POST',p,{},V.a_at);
  }
  const st=[];
  for(let i=0;i<7;i++){const r=await fetch(BASE+'/user',{headers:{'authorization':'Bearer '+V.a_at,'user-agent':'Mozilla/5.0'}}); st.push(r.status); await sleep(150);}
  console.log('PROBE T11_rate_7x_user',st.join(','));
  await sleep(1200);
  await call('T12_B_AT_user_control','GET','/user',null,V.b_at);
 }catch(e){console.log('PROBE FATAL',String(e).slice(0,200));}
 process.exit(0);
})();
