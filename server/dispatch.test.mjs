import assert from 'node:assert/strict';
import {randomBytes,randomUUID} from 'node:crypto';
import {dispatch,derive} from './dispatch.mjs';
const password=randomBytes(32).toString('hex'), salt=randomBytes(16).toString('hex');
const env={AIRO_ADMIN_HASH:salt+':'+(await derive(password,salt)).toString('hex'),AIRO_ENQUIRY_URL:'https://script.google.com/macros/s/mock/exec'};
const msg={requestId:randomUUID(),name:'Sample',company:'=test',phone:'+12025550123',email:'test@example.invalid',airflow:'6000 CFM',projectType:'Hotel',message:'Local mock'};
let calls=0;
async function post(body,kind='enquiry',transport,settings=env,ip=randomUUID(),origin='http://localhost:3000'){
  let status,result;
  const headers={host:'localhost:3000',origin,'content-type':'application/json'};
  await dispatch(kind,{method:'POST',body,headers,socket:{remoteAddress:ip}},
    {writeHead(code){status=code},end(raw){result=JSON.parse(raw)}},settings,transport||(()=>{calls++;throw Error('No network in tests')}));
  return {status,result};
}
assert.equal((await post({password},'admin')).result.studio.includes('blogAdminModal'),true);
assert.equal((await post({password:'wrong'},'admin')).status,401);
assert.equal((await post({password},'admin',null,{})).status,503);
assert.equal((await post(msg,'enquiry',null,env,'test','https://example.invalid')).status,403);
for(const change of [{phone:'123'},{email:'not-email'},{name:' '},{website:'bot'},{message:'x'.repeat(2001)},{requestId:'bad'}]){
  assert.equal((await post({...msg,...change})).status,422);
}
for(let i=0;i<9;i++)assert.equal((await post({},'enquiry',null,env,'limited')).status,i===8?429:422);
assert.equal((await post(msg,'enquiry',null,{})).status,503);
assert.equal(calls,0);
let stored;
const transport=async (url,opt)=>{
  if(opt.method==='POST'){
    calls++;stored=JSON.parse(opt.body);
    return Response.redirect('https://script.googleusercontent.com/mock',302);
  }
  return Response.json({ok:true,saved:true,requestId:stored.requestId});
};
const [a,b]=await Promise.all([post(msg,'enquiry',transport),post(msg,'enquiry',transport)]);
assert.equal(a.status,200);assert.equal(b.status,409);assert.equal(calls,1);
assert.equal(stored.company,"'=test");assert.equal(stored.phone,"'+12025550123");
assert.equal((await post({...msg,requestId:randomUUID()},'enquiry',transport)).status,409);
// Mirror the supplied doPost column order and the ContentService redirect.
const legacy={...msg,requestId:randomUUID(),name:'Sample Buyer',company:'Example',phone:'1234567890'};
const rows=[];
const receipt=await post(legacy,'enquiry',async (url,options)=>{
  if(options.method==='POST'){
    const d=JSON.parse(options.body);
    rows.push([new Date(),d.name,d.company,d.email,d.phone,d.airflow,d.projectType,d.message]);
    return Response.redirect('https://script.googleusercontent.com/mock',302);
  }
  return new Response('Success',{headers:{'Content-Type':'text/plain; charset=utf-8'}});
});
assert.deepEqual(rows.map(row=>row.slice(1)),[[legacy.name,legacy.company,legacy.email,legacy.phone,legacy.airflow,legacy.projectType,legacy.message]]);
assert.deepEqual(receipt,{status:200,result:{ok:true,saved:true,requestId:legacy.requestId}});
const strict={...env,AIRO_SHEET_TOKEN:randomUUID()};
assert.equal((await post({...msg,name:randomUUID()},'enquiry',()=>new Response('Success'),strict)).status,502);
assert.equal((await post({...msg,name:randomUUID()},'enquiry',transport,strict)).status,200);
for(const reply of [()=>new Response('Success',{status:500}),()=>new Response('Success',{headers:{'Content-Type':'text/html'}}),
  ()=>new Response('Success: failed'),()=>new Response('OK'),()=>Response.json({ok:true}),()=>Response.json({ok:true,saved:true,requestId:'other'}),()=>Response.redirect('https://example.invalid/'),()=>{throw Error('timeout')}]){
  const res=await post({...msg,name:randomUUID(),requestId:randomUUID()},'enquiry',reply);
  assert.equal(res.status,502);assert.equal(res.result.ok,false);
}
console.log('Admin, input validation, rate limits, duplicate guard and delivery receipt tests passed with mock transport.');
