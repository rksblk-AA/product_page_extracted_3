// Run after npm run build. No external requests.
import {readFileSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
const site='https://www.airotake.com';
const read=p=>readFileSync('dist'+p,'utf8');
const paths=[...read('/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(([,u])=>new URL(u).pathname);
const titles=new Set(), descriptions=new Set(),links=new Map();
assert.equal(paths.length,new Set(paths).size);
assert.ok(read('/robots.txt').includes(site+'/sitemap.xml'));
assert.ok(read('/404.html').includes('noindex'));
for (const path of paths){
  const html=read(path+'index.html');
  assert.equal(html.match(/<h1\b/g)?.length,1,path);
  assert.equal(html.match(/rel="canonical"/g)?.length,1,path);
  assert.ok(html.includes('rel="canonical" href="'+site+path+'"'),path);
  assert.ok(html.includes('property="og:url" content="'+site+path+'"'),path);
  assert.equal(html.match(/googletagmanager.com\/gtag\/js\?id=G-4VJJPXP4TM/g)?.length,1,path);
  const title=html.match(/<title>(.*?)<\/title>/)?.[1];
  const desc=html.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && desc && !titles.has(title) && !descriptions.has(desc),path);
  titles.add(title);descriptions.add(desc);
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([^]*?)<\/script>/)[1])['@graph'];
  assert.ok(graph.some(item=>item['@type']===(path.startsWith('/products/')?'ItemPage':path==='/'?'Organization':'BreadcrumbList')),path);
  const raw=html.replace(/<script\b[^]*?<\/script>/g,'');
  links.set(path,[]);
  for(const [,attr] of raw.matchAll(/(?:href|src|poster)="([^"]+)"/g)){
    const u=new URL(attr,site+path);
    if(u.origin!==site)continue;
    if(paths.includes(u.pathname)){
      if(u.hash)assert.ok(read(u.pathname+'index.html').includes('id="'+u.hash.slice(1)+'"'),attr);
    } else assert.ok(existsSync('dist'+u.pathname),path+' '+attr);
  }
  for(const [,href] of raw.matchAll(/<a\b[^>]*href="([^"]+)"/g)){
    const u=new URL(href,site+path);
    if(u.origin===site && paths.includes(u.pathname)) links.get(path).push(u.pathname);
  }
  for(const [,set] of raw.matchAll(/srcset="([^"]+)"/g)){
    for(const file of set.split(','))assert.ok(existsSync('dist'+file.trim().split(' ')[0]),file);
  }
}
const found=new Set(['/']);
for(const p of found)for(const target of links.get(p))found.add(target);
assert.deepEqual(paths.filter(p=>!found.has(p)),[]);
console.log('SEO and internal links passed for '+paths.length+' pages');

const modelPaths=paths.filter(p=>p.startsWith('/products/'));
assert.equal(modelPaths.length,8);
for (const path of paths){
  const html=read(path+'index.html');
  assert.equal(html.match(/name="twitter:card"/g)?.length,1,path);
  assert.ok(!/<img\b(?![^>]*\balt=)[^>]*>/i.test(html),path);
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([^]*?)<\/script>/)[1])['@graph'];
  assert.ok(!graph.some(e=>e['@type']==='Product'),path);
  const products=graph.filter(e=>e['@type']==='ItemPage');
  assert.equal(products.length,modelPaths.includes(path)?1:0,path);
  if(!path.includes('/products/') && path==='/'){
    const list=graph.find(e=>e['@type']==='ItemList');
    assert.deepEqual(list.itemListElement.map(e=>new URL(e.url).pathname).sort(),[...modelPaths].sort());
  }
  for(const product of products){
    assert.equal(product.url,site+path);
    assert.ok(product.publisher.legalName && product.description && product.name && product.image.length && graph.some(e=>e['@type']==='BreadcrumbList'));
    for(const src of product.image) assert.ok(existsSync('dist'+new URL(src).pathname),src);
    assert.ok(!product.offers && !product.aggregateRating && !product.review);
  }
}
console.log('Product, social card and image checks passed');
