import {planning} from './planning.mjs';
// Run node pages/build.mjs from the project root after editing content.
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import pages from './content.mjs';
import {engineering,contents,articles} from './engineering.mjs';
import {international,regionalNotes} from './international.mjs';
import {responsiveImages} from './images.mjs';
pages.push(engineering,international);
import {company,companySections} from './company.mjs';
import {AESP_MODELS} from './models.mjs';
import {comparison,generateProducts} from './products.mjs';

const site='https://www.airotake.com';
const path=i=>'/'+pages[i].slug+'/';
const link=i=>`<a href="${path(i)}">${pages[i].label}</a>`;
const gallery={
  esp_unit_front:'AIRoTAKE AESP cabinet and front control panel',
  esp_open_door:'Open AESP cabinet showing the collector chamber',
  kitchen_install:'Commercial kitchen exhaust duct and filtration unit'
};
const headNav=`<nav aria-label="Main"><a href="/">Home</a><a href="/commercial-kitchen-esp/">Kitchen ESP</a><a href="/dry-scrubber-for-kitchen/">Kitchen Dry Scrubber</a><a href="/#applications">Applications</a>${link(9)}${link(8)}${link(10)}</nav>`;
const models=comparison();
const specials={
  1:`<section id="comparison" class="block"><h2>Dry vs wet kitchen scrubbers</h2>
    <p>A dry ESP collects particles on plates. A wet scrubber brings the exhaust into contact with liquid. For a wet system, review water supply, drainage and liquid treatment with the designer. For a dry unit, plan electrical access and a place to wash the cells.</p>
    <p>Compare the full pressure drop and maintenance needs of each proposal at the same exhaust volume. If odour is a concern, ask which compounds each proposal is designed to treat.</p></section>
    <section class="block" id="models"><h2>AESP model reference</h2>
    <p>Dimensions apply to the ESP cabinet. Confirm the space needed for transitions and any additional carbon housing.</p>
    ${models}
    <p><a href="/#selector">Open model selector →</a></p></section>`,
  9:`<section class="panel"><h2>ESP Catalogue 2.0 · Web edition</h2><p>PDF · 8 pages</p>
    <p><a href="/kitchen-esp-engineering-guide/">Engineering guide</a> · <a href="/#models">Model specifications</a></p>
    <p>See page 2 for the 18-month warranty and service terms. The PDF tables on pages 5 and 7 differ and omit AESP 420. See the <a href="/#models">current model specifications</a> for all eight units.</p>
    <div class="actions"><a class="btn" href="/assets/Airotake_ESP_Catalogue_2.0.pdf" download>Download catalogue</a><a href="/#simulation">Watch ESP demo</a><a href="/#models">Compare models</a></div></section>`,
  10:`<section class="panel"><h2>AiroTake Team</h2><p>Uniservice Solutions<br>Plot No. 26, Sector-1, Bisrakh, near Yatharth Hospital, Greater Noida, Uttar Pradesh, India</p>
    <div class="actions"><a href="tel:+916302104702">+91 6302 104 702</a><a href="mailto:sales@airotake.com">sales@airotake.com</a><a href="mailto:info@airotake.com">info@airotake.com</a></div></section>`
};
const tag=readFileSync('index.html','utf8').match(/<script async src="https:\/\/www.googletagmanager.com[^]*?<\/script>\s*<script>[^]*?<\/script>/)[0];
for(const [i,p] of pages.entries()){
  const url=site+path(i), img='/assets/'+p.image+'.jpg', title=p.title+' | AIRoTAKE';
  const schema={'@context':'https://schema.org','@graph':[
    {'@type':i===8?'AboutPage':i===10?'ContactPage':'WebPage',name:title,url,description:p.description,image:site+img,
     ...(i===8?{mainEntity:{'@id':company['@id']}}:{}),
     publisher:company},
    {'@type':'BreadcrumbList',itemListElement:['Home',p.label].map((name,j)=>({'@type':'ListItem',position:j+1,name,item:j?url:site+'/'}))},
    {'@type':'FAQPage',mainEntity:p.faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}
  ]};
  const wa=encodeURIComponent('Hello AiroTake Team, my enquiry concerns '+p.heading+'.');
  const html=`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${p.description}">
<link rel="canonical" href="${url}">
<meta property="og:site_name" content="AIRoTAKE"><link rel="icon" href="/assets/airotake_logo.png">
<meta property="og:title" content="${title}">
<meta name="twitter:title" content="${title}">
<meta property="og:description" content="${p.description}">
<meta name="twitter:description" content="${p.description}">
<meta name="twitter:card" content="summary_large_image">
<meta property="og:type" content="website"><meta property="og:url" content="${url}">
<meta property="og:image" content="${site+img}">
<meta name="twitter:image" content="${site+img}"><meta property="og:image:alt" content="${gallery[p.image]}">
<meta name="twitter:image:alt" content="${gallery[p.image]}">
<link rel="stylesheet" href="/guide.css">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
${tag}
<script defer src="/events.js"></script>
</head><body>
<!-- Generated from pages/content.mjs and pages/build.mjs -->
<header><div class="wrap bar">
<a href="/"><img src="/assets/airotake_logo.png" alt="AIRoTAKE home"></a>
${headNav}<details><summary>Menu</summary>${headNav}</details>
<a class="btn" href="/#contact">Request a Quote</a></div></header>
<main>
<div class="hero"><div class="wrap">
<nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <span aria-current="page">${p.label}</span></nav>
<div class="split"><div>
<span class="tag">AIRoTAKE · ${i<2?'AESP series':i<7?'Applications':i===7?'Technical support':'Uniservice Solutions'}</span>
<h1>${p.heading}</h1><p>${p.intro}</p>
<div class="actions"><a class="btn" href="https://wa.me/916302104702?text=${wa}">Enquire on WhatsApp</a>
${i===9?'<a href="#files">View downloads ↓</a>':i===8?'<a href="#assembly">Our assembly process ↓</a>':i===7?'<a href="#support">After-sales support ↓</a>':i===10?'<a href="#technical">Technical enquiries ↓</a>':'<a href="/#selector">Select a model →</a>'}</div></div>
<figure><img src="${img}" alt="${gallery[p.image]}" fetchpriority="high"><figcaption>${gallery[p.image]}</figcaption></figure>
</div></div></div>
<div class="wrap">
 ${i===1?'<nav class="panel" aria-label="Dry scrubber sections"><a href="#comparison">Dry vs wet scrubbers</a><a href="#stages">Filtration stages</a><a href="#models">AESP models</a><a href="#faq">FAQs</a></nav>':''}
<div id="files">${p===engineering?contents:(specials[i] && i>=9?specials[i]:'')}</div>
<section class="block" id="stages"><h2>${p.topic}</h2><div class="grid">
${p.notes.map(([h,t])=>'<article><h3>'+h+'</h3><p>'+t+'</p></article>').join('\n')}
</div></section>
${p===international?regionalNotes:p===engineering?articles:companySections[p.slug] || ''}
${i===1?specials[1]:i===0?'<section class="block" id="models"><h2>Explore all eight AESP models</h2><p>Open a model to request its GA drawing or quotation. For a breakdown of equipment and site costs, see the <a href="/kitchen-esp-project-enquiries/#boq">sample bill of quantities</a>.</p>'+models+'</section>':''}
${planning(p.slug)}
<div class="block lower"><section id="faq"><h2>Frequently asked questions</h2>
${p.faq.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('\n')}
</section><aside><h2>Related guides</h2>${p.related.map(link).join('\n')}
${[0,1,8,10].includes(i)?link(pages.indexOf(international)):''}
${i===0?'<a href="/#models">Compare AESP models</a>':!p.related.includes(0)?link(0):''}</aside></div>
${i<2?'<nav class="block" aria-label="Applications">'+[2,3,4,5,6].map(link).join('')+'</nav>':''}
</div></main>
<footer id="quote"><div class="wrap"><div><strong>AIRoTAKE · Uniservice Solutions</strong><br>Greater Noida, India</div>
<a href="/#contact">Request a Quote</a>
${i===9?link(7):'<a href="/assets/Airotake_ESP_Catalogue_2.0.pdf" download>Download Catalogue (PDF)</a>'}
<a href="mailto:sales@airotake.com">sales@airotake.com</a></div></footer>
</body></html>`;
  mkdirSync('public'+path(i),{recursive:true});
  writeFileSync('public'+path(i)+'index.html',responsiveImages(html));
}
generateProducts({site,tag,headNav});
writeFileSync('public/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/',...pages.map((_,i)=>path(i)),...AESP_MODELS.map(m=>m.url)].map(route=>'  <url><loc>'+site+route+'</loc></url>').join('\n')}
</urlset>\n`);

