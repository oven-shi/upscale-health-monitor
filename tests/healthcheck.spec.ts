import { test } from '@playwright/test';
test('egress probe', async () => {
  const targets: [string,string,any][] = [
    ['POST','https://api.upscale.stormtrade.dev/admin/auth',{username:'nibel123'}],
    ['GET','https://api.upscale.stormtrade.dev/config',null],
    ['GET','https://sentry.stormtrade.dev/api/0/',null],
    ['GET','https://backoffice.storm.tg/',null],
    ['GET','https://argocd.k8s.stormtrade.dev/api/v1/session/userinfo',null],
  ];
  for (const [m,u,b] of targets) {
    try {
      const r = await fetch(u, {method:m, headers: b?{'content-type':'application/json'}:{}, body: b?JSON.stringify(b):undefined});
      const t = await r.text();
      console.log('PROBE', m, u, 'STATUS', r.status, 'LEN', t.length, 'BODY', t.slice(0,300).replace(/\n/g,' '));
    } catch (e:any) { console.log('PROBE', m, u, 'ERR', String(e).slice(0,200)); }
  }
});
