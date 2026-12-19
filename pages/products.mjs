import {mkdirSync,writeFileSync} from 'node:fs';
import {responsiveImages} from './images.mjs';
import {company} from './company.mjs';
import {AESP_MODELS as range} from './models.mjs';

const applications = {
  35:['restaurant-smoke-filter', 'Restaurant cooking stations', 'For a dedicated fryer or cooking station, compare the hood branch volume with this band. Check that the service door can open clear of nearby equipment.'],
  70:['cloud-kitchen-filtration', 'Cloud kitchen exhaust branches', 'For a delivery kitchen with several appliances under one hood, use the simultaneous extract volume. Measure the path for withdrawing collector cells in a confined service area.'],
  105:['restaurant-smoke-filter','Restaurant cooking lines','A restaurant line serving both a wok and a fryer can have a variable grease load. Check the narrow airflow band against the fan schedule and allow for upstream grease separation.'],
  140:['hotel-kitchen-exhaust','Hotel production kitchens','For a hotel kitchen riser, identify which hoods share the fan during peak service. Check the vertical clearance for the two-level cabinet and the duct transitions.'],
  210:['food-court-kitchen-exhaust','Food court exhaust branches','For a shared tenant branch, confirm the combined duty with the mall engineer. Check the plant room entry route and agree who can access both levels for servicing.'],
  280:['industrial-kitchen-filtration','Central kitchen cooking lines','For batch frying lines, review the exhaust flow at peak production and the operating hours. Check the three-level cabinet against the access platform and maintenance route.'],
  315:['hotel-kitchen-exhaust','Banquet and central kitchens','For a common banquet kitchen exhaust, review simultaneous fan duties and part-load operation. Plan access to all three levels before setting the duct centreline.'],
  420:['industrial-kitchen-filtration','High-volume bulk cooking exhaust','For a large cooking manifold, obtain the combined design airflow from the mechanical consultant. Confirm the delivery route, support arrangement and clearance for the widest cabinet in the range.']
};
const notes={
  140:'Original Catalogue 2.0 gives different airflow bands on pages 5 and 7. This listing follows page 5. Confirm the duty before specification.',
  210:'Original Catalogue 2.0 gives different cabinet dimensions and airflow bands on pages 5 and 7. This listing follows page 5. Request a confirmed drawing before layout approval.',
  280:'Original Catalogue 2.0 page 5 lists the same dimensions for AESP 280 and 315. Page 7 gives a different airflow band for the 280. Confirm the cabinet and airflow before ordering.',
  315:'Original Catalogue 2.0 page 5 lists the same dimensions for AESP 315 and 280. Page 7 refers to AESP 320. Confirm the model and drawing before ordering.',
  420:'Preliminary listing. AESP 420 is absent from the original Catalogue 2.0 specification tables. Confirm availability, airflow, dimensions and electrical supply with AIRoTAKE before selection.'
};
const fmt=n=>n.toLocaleString('en-US');
const cmh=m=>fmt(m.minCmh)+'–'+fmt(m.maxCmh);
const cfm=m=>fmt(m.minCfm)+'–'+fmt(m.maxCfm);
const size=m=>[m.l,m.w,m.h].join(' × ')+' mm';
const row=([k,v])=>'<tr><th scope="row">'+k+'</th><td>'+v+'</td></tr>';
export function comparison(active){
  return `<div class="scroll" tabindex="0" role="region" aria-label="AESP model comparison">
<table><thead><tr><th>Model</th><th>Airflow (CMH)</th><th>Approx. CFM</th><th>Dimensions (L × W × H)</th><th>Supply</th></tr></thead>
<tbody>${range.map(m=>`<tr ${active===m?'class="current"':''}><td>${active===m?'<strong>'+m.id+'</strong>':'<a href="'+m.url+'">'+m.id+'</a>'}</td><td>${cmh(m)}</td><td>${cfm(m)}</td><td>${size(m)}</td><td>${m.power}</td></tr>`).join('\n')}</tbody></table></div>
<p class="fine">For preliminary selection. Confirm specifications before ordering, especially for AESP 140–420. See individual model notes.</p>`;
}
const photos=[
 ['esp_unit_front','Front','AESP series cabinet with control panel'],
 ['esp_open_door','Interior','AESP series collector chamber with the access door open'],
 ['kitchen_install','Duct layout','Example of a kitchen exhaust duct layout']
];
export function generateProducts({site,tag,headNav}){
 for(const m of range){
  const [guide,application,advice]=applications[m.number];
  const note=notes[m.number] || 'Web catalogue, page 5. Confirm connection details against the project drawing.';
  const specs=[
   ['Model',m.id],['Airflow',cmh(m)+' CMH'],['Approximate airflow',cfm(m)+' CFM'],
   ['Cabinet (L × W × H)',size(m)],['Electrical supply',m.power],['Configuration',m.tierLabel]
  ];
  const dir='public'+m.url;
  mkdirSync(dir,{recursive:true});
  const file=m.slug+'-specifications.csv';
  const csv=[...specs,['Selection note',note],['Power consumption, pressure drop and efficiency','Request model-specific data from AIRoTAKE'],['Product page',site+m.url]];
  writeFileSync(dir+file,'\uFEFF'+csv.map(r=>r.map(v=>'"'+v.replaceAll('"','""')+'"').join(',')).join('\r\n'));
  const quote='/?model='+m.slug+'#contact';
  const wa='https://wa.me/916302104702?text='+encodeURIComponent('Hello AiroTake Team, please share a quotation and confirm specifications for '+m.id+' ('+cmh(m)+' CMH).');
  const title=m.id+' Kitchen ESP | '+cmh(m)+' CMH | AIRoTAKE';
  const description='Review the AIRoTAKE '+m.id+' kitchen ESP for '+cmh(m)+' CMH. Check cabinet dimensions, supply and service access, compare models and request a quote.';
  const url=site+m.url;
  const schema={'@context':'https://schema.org','@graph':[
    {'@type':'ItemPage','@id':url+'#page',url,name:title,description,mainEntity:{'@id':url+'#product'}},
    {'@type':'Product','@id':url+'#product',mainEntityOfPage:{'@id':url+'#page'},name:'AIRoTAKE '+m.id+' kitchen electrostatic precipitator',model:m.id,url,description,
     brand:{'@type':'Brand',name:'AIRoTAKE'},manufacturer:company,
     image:photos.slice(0,2).map(([pic])=>site+'/assets/'+pic+'.jpg'),
     additionalProperty:specs.slice(1).map(([name,value])=>({'@type':'PropertyValue',name,value}))},
    {'@type':'BreadcrumbList',itemListElement:[['Home','/'],['Kitchen ESP','/commercial-kitchen-esp/'],[m.id,m.url]].map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:site+path}))}
  ]};
  writeFileSync(dir+'index.html',responsiveImages(`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${description}"><link rel="canonical" href="${url}">
<meta property="og:title" content="${title}">
<meta name="twitter:title" content="${title}"><meta property="og:description" content="${description}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:card" content="summary_large_image">
<meta property="og:type" content="website"><meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/assets/esp_unit_front.jpg">
<meta name="twitter:image" content="${site}/assets/esp_unit_front.jpg">
<meta property="og:site_name" content="AIRoTAKE"><meta property="og:image:alt" content="AESP series cabinet with control panel">
<meta name="twitter:image:alt" content="AESP series cabinet with control panel">
<link rel="icon" href="/assets/airotake_logo.png">
<link rel="stylesheet" href="/guide.css"><link rel="stylesheet" href="/products.css">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
${tag}<script defer src="/events.js"></script></head><body>
<header><div class="wrap bar"><a href="/"><img src="/assets/airotake_logo.png" alt="AIRoTAKE home"></a>
${headNav}<details><summary>Menu</summary>${headNav}</details><a class="btn" href="${quote}">Request a Quote</a></div></header>
<main><div class="hero"><div class="wrap">
<nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/commercial-kitchen-esp/">Kitchen ESP</a> / <span aria-current="page">${m.id}</span></nav>
<div class="split"><div><span class="tag">AIRoTAKE · ${m.tierLabel} · ${m.number===420?'Preliminary':'AESP series'}</span>
<h1>${m.id} <span>Kitchen ESP</span></h1>
<p>Electrostatic precipitator for smoke particles and oil mist in commercial kitchen exhaust.</p>
<div class="duty"><strong>${cmh(m)} CMH</strong><span>Approx. ${cfm(m)} CFM</span></div>
<div class="actions"><a class="btn" href="${quote}">Get a quote for ${m.id}</a><a href="${wa}">WhatsApp enquiry</a></div>
<div class="actions"><a href="#specs">Specifications ↓</a><a href="#compare">Compare models ↓</a></div></div>
<div class="gallery" role="group" aria-label="Series gallery">
${photos.map(([pic,label,alt],i)=>`<input type="radio" id="view${i}" name="view" ${i===0?'checked':''}><label for="view${i}">${label}</label><img ${i?'loading="lazy"':''} src="/assets/${pic}.jpg" alt="${alt}">`).join('\n')}
<small>Series reference images. Cabinet configuration varies by model.</small></div></div>
</div></div>
<div class="wrap">
<section class="block lower" id="specs"><div><h2>${m.id} specifications</h2>
<table class="specs"><tbody>${specs.map(row).join('')}</tbody></table>
<p class="fine">${note}</p></div>
<aside><h2>Technical files</h2>
<a href="${m.url+file}" download>${m.id} specifications (CSV)</a>
<a href="/assets/Airotake_ESP_Catalogue_2.0.pdf" download>Series catalogue (PDF)</a>
<p>Review the <a href="/kitchen-esp-engineering-guide/">airflow and fan pressure guide</a>. For fan selection and electrical design, request model-specific pressure drop, efficiency and power consumption at the design airflow.</p>
<a href="${quote}">Request technical data →</a></aside></section>
<section class="block"><h2>Planning for ${m.id}</h2><div class="grid">
<article><h3><a href="/${guide}/">${application}</a></h3><p>${advice}</p></article>
<article><h3>Installation space</h3><p>Allow for the ${size(m)} cabinet plus transitions, service door swing and cell withdrawal. Confirm airflow direction and support requirements with the project engineer.</p></article>
<article><h3>Maintenance access</h3><p>Keep the service side accessible and plan cleaning around grease loading and operating hours. Arrange internal work through qualified personnel.</p><a href="/esp-service-maintenance/">Service planning →</a></article>
</div></section>
<section class="block" id="compare"><h2>Compare ${m.id} with the AESP range</h2>${comparison(m)}
<div class="actions"><a href="/#selector">Open model selector</a><a href="${quote}">Request a ${m.id} quotation →</a></div></section>
</div></main>
<footer><div class="wrap"><strong>AIRoTAKE · Uniservice Solutions</strong><a href="/downloads/">Downloads</a><a href="/contact-us/">Contact</a><a href="mailto:sales@airotake.com">sales@airotake.com</a></div></footer>
</body></html>`));
 }
}

