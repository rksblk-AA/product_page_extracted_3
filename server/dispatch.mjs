import {createHash, scrypt, timingSafeEqual} from 'node:crypto';
import {promisify} from 'node:util';
import {limits, validate, sheetCell} from '../pages/validation.mjs';
import {studio} from './studio.mjs';

export async function derive(password,salt){
  return promisify(scrypt)(password,salt,64,{N:32768,r:8,p:3,maxmem:64*1024*1024});
}
const rates=new Map(), recent=new Map();
function prune(map){
  const now=Date.now();
  for (const [key,item] of map) if(item.until<=now) map.delete(key);
}
function allowed(key,max){
  prune(rates);
  if(!rates.has(key)){
    if(rates.size>=5000) return false;
    rates.set(key,{until:Date.now()+60000,count:0});
  }
  return ++rates.get(key).count<=max;
}
async function read(req){
  if(Number(req.headers['content-length'])>16384) throw Error();
  if(req.body!==undefined){
    const raw=typeof req.body==='string'?req.body:JSON.stringify(req.body);
    if(Buffer.byteLength(raw)>16384) throw Error();
    return JSON.parse(raw);
  }
  const chunks=[];
  let size=0;
  for await(const part of req){
    size+=part.length;
    if(size>16384) throw Error();
    chunks.push(part);
  }
  return JSON.parse(Buffer.concat(chunks).toString());
}
async function deliver(url,payload,transport){
  const signal=AbortSignal.timeout(10000);
  let response=await transport(url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},
    body:JSON.stringify(payload),redirect:'manual',signal});
  // Apps Script ContentService returns a one-time read URL.
  if([302,303].includes(response.status)){
    const target=new URL(response.headers.get('location'));
    if(target.origin!=='https://script.googleusercontent.com'||target.username||target.password)return false;
    response=await transport(target,{redirect:'error',signal});
  }
  if(response.status!==200) return false;
  const body=(await response.text()).trim();
  // Existing doPost returns plain text only after appendRow completes.
  // A token-protected deployment must acknowledge the exact request ID.
  if(!payload.token && /^text\/plain(?:;|$)/i.test(response.headers.get('content-type')||'') && body==='Success')return true;
  const ack=JSON.parse(body);
  return ack?.ok===true && ack.saved===true && ack.requestId===payload.requestId;
}

export async function dispatch(kind,req,res,env=process.env,transport=fetch){
  const send=(status,data={ok:false})=>{
    res.writeHead(status,{'Cache-Control':'no-store','Content-Type':'application/json','X-Content-Type-Options':'nosniff'});
    res.end(JSON.stringify(data));
  };
  try {
    if(req.method!=='POST')return send(405);
    const origin=req.headers.origin;
    if(!origin || !['https://'+req.headers.host,'http://'+req.headers.host].includes(origin) ||
       (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site']!=='same-origin'))return send(403);
    if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return send(415);
    const ip=env.VERCEL==='1'?req.headers['x-vercel-forwarded-for']||req.socket?.remoteAddress:req.socket?.remoteAddress;
    if(!allowed(kind+':'+ip,kind==='admin'?5:8))return send(429);
    let data;
    try{data=await read(req)}catch{return send(400)}
    if(!data||typeof data!=='object'||Array.isArray(data))return send(400);
    if(kind==='admin'){
      const [salt,digest]=(env.AIRO_ADMIN_HASH||'').split(':');
      if(!/^[a-f0-9]{32}$/.test(salt)||!/^[a-f0-9]{128}$/.test(digest))return send(503);
      if(typeof data.password!=='string'||data.password.length>256||!data.password)return send(401);
      if(!allowed('admin-global',30))return send(429);
      const actual=await derive(data.password,salt);
      if(!timingSafeEqual(actual,Buffer.from(digest,'hex')))return send(401);
      return send(200,{ok:true,studio});
    }
    if(kind!=='enquiry')return send(404);
    if(data.website || validate(data) || !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(data.requestId))return send(422);
    const url=env.AIRO_ENQUIRY_URL||'';
    if(!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url))return send(503);
    const fields=Object.fromEntries(Object.keys(limits).map(k=>[k,sheetCell(data[k].trim())]));
    const id=createHash('sha256').update(JSON.stringify(fields)).digest('hex');
    prune(recent);
    if(recent.has(id))return send(409);
    if(recent.size>=5000)return send(429);
    recent.set(id,{until:Date.now()+60000});
    const payload={...fields,requestId:data.requestId};
    if(env.AIRO_SHEET_TOKEN)payload.token=env.AIRO_SHEET_TOKEN;
    const confirmed=await deliver(url,payload,transport);
    if(!confirmed)return send(502);
    recent.set(id,{until:Date.now()+600000});
    return send(200,{ok:true,saved:true,requestId:data.requestId});
  }catch{return send(502)}
}
