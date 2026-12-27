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
  420:['industrial-kitchen-filtration','High-volume bulk cooking exhaust','For a large cooking manifold, obtain the combined design airflow from the mechanical consultant. Confirm the delivery route, support arrangement and service clearance with the site engineer.']
};
const notes={
  105:'The suction measurements refer to the inlet side only. Confirm the duct opening, outlet size and service clearance before installation.',
};
const fmt=n=>n.toLocaleString('en-US');
const cmh=m=>fmt(m.minCmh)+'–'+fmt(m.maxCmh);
const cfm=m=>fmt(m.minCfm)+'–'+fmt(m.maxCfm);
const size=m=>[m.l,m.w,m.h].join(' × ')+' mm';
const row=([k,v])=>'<tr><th scope="row">'+k+'</th><td>'+v+'</td></tr>';
export function comparison(active){
  return `<div class="scroll" tabindex="0" role="region" aria-label="AESP model comparison">
<table><thead><tr><th>Model</th><th>Airflow (CMH)</th><th>Approx. CFM</th><th>Dimensions (L × W × H)</th><th>Supply</th></tr></thead>
<tbody>${range.map(m=>`<tr ${active===m?'class="current"':''}><td>${active===m?'<strong>'+m.id+'</strong>':'<a href="'+m.url+'">'+m.id+'</a>'}</td>${m.pending?'<td colspan="4"><strong>Engineering review required</strong></td>':`<td>${cmh(m)}${m.review?' *':''}</td><td>${cfm(m)}</td><td>${size(m)}</td><td>${m.power}</td>`}</tr>`).join('\n')}</tbody></table></div>
<p class="fine">Allow space for duct connections and maintenance in addition to the cabinet dimensions.</p>`;
}
const photos=[
 ['esp_unit_front','Front','AESP series cabinet with control panel'],
 ['esp_open_door','Interior','AESP series collector chamber with the access door open'],
 ['kitchen_install','Duct layout','Example of a kitchen exhaust duct layout']
];
export function generateProducts({site,tag,headNav}){
 for(const m of range){
  const iso=m.id==='AESP 105';
  const gallery=iso? [['aesp-105-isometric','Isometric','AESP 105 kitchen ESP viewed from above showing the control door and collector cells'],...photos.slice(1)] : photos;
  const asset=pic=>'/assets/'+pic+(pic==='aesp-105-isometric'?'.webp':'.jpg');
  const [guide,application,advice]=applications[m.number];
  const note=notes[m.number] || 'Confirm the duct connections and service clearance for your site.';
  const status = m.review ? 'Engineering review required' : 'Preliminary selection';
  const specs=m.pending ? [['Model',m.id],['Status',status]] : [
   ['Model',m.id],['Airflow',cmh(m)+' CMH'],['Approximate airflow',cfm(m)+' CFM'],
   ['Cabinet (L × W × H)',size(m)],['Electrical supply',m.power],['Configuration',m.tierLabel],
   ...(m.suction ? [
     ['Suction side (inner)',m.suction.inner],['Suction side (outer)',m.suction.outer]
   ] : []),
   ...(m.review ? [['Status',status]] : [])
  ];
  const dir='public'+m.url;
  mkdirSync(dir,{recursive:true});
  const file=m.slug+'-specifications.csv';
  const csv=[...specs,['Selection note',note],['Power consumption, pressure drop and efficiency','Request model-specific data from AIRoTAKE'],['Product page',site+m.url]];
  writeFileSync(dir+file,'\uFEFF'+csv.map(r=>r.map(v=>'"'+v.replaceAll('"','""')+'"').join(',')).join('\r\n'));
  const example={
    'AESP 140':'<strong>Hotel riser at 8,000 CFM.</strong> At peak service, a shared riser carrying about 13,592 CMH falls within the 13,500–14,500 CMH range. Compared with the <a href="/products/aesp-105/">AESP 105</a>, the cabinet is 520 mm shorter in length but twice as tall. Check the space below the ceiling beam before fixing the duct route.',
    'AESP 210':'<strong>Three food court branches at 7,000 CMH each.</strong> If all three discharge through one unit at full flow, the total is 21,000 CMH. That exceeds the <a href="/products/aesp-140/">AESP 140</a> limit of 14,500 CMH. Both cabinets are 1,360 mm high, but the AESP 210 needs another 520 mm in length. Measure the plant room opening and the turn into the room.',
    'AESP 280':'<strong>Two frying lines on a common header.</strong> At 14,000 CMH per line, simultaneous operation gives 28,000 CMH. The <a href="/products/aesp-210/">AESP 210</a> stops at 21,500 CMH. The AESP 280 keeps the same 1,760 × 550 mm footprint and adds 680 mm in height. Check access to the upper cells from the service platform.',
    'AESP 315':'<strong>Banquet kitchen at 31,500 CMH.</strong> A 19,000 CMH hot line and a 12,500 CMH preparation line reach this flow when both feed one riser at full duty. The <a href="/products/aesp-280/">AESP 280</a> has the same cabinet dimensions but a maximum of 28,500 CMH. Send the fan schedule for both full service and quieter periods.',
    'AESP 420':'<strong>Bulk cooking exhaust at 42,000 CMH.</strong> Three simultaneous 14,000 CMH branches on one manifold exceed the <a href="/products/aesp-315/">AESP 315</a> limit of 32,000 CMH. The AESP 420 is 2,280 mm long, an extra 520 mm at the same height. Check the delivery route and share the manifold layout before ordering.',
    'AESP 35':'<strong>One hood at 2,000 CFM</strong> moves about 3,398 CMH, within the 3,000–4,000 CMH range. The <a href="/products/aesp-70/">AESP 70</a> starts at 6,500 CMH. For a tight ceiling space, check the 720 mm cabinet length and leave room to withdraw the collector.',
    'AESP 70':'<strong>Two hoods on one common duct</strong> at 2,000 CFM each give about 6,796 CMH when both run at design flow. This exceeds the <a href="/products/aesp-35/">AESP 35</a> range and falls within 6,500–7,500 CMH. Check the fan duty at the combined flow. Size independent ducts separately.',
    'AESP 105':'<strong>Is 6,000 CFM a fit?</strong> At about 10,194 CMH, this exceeds the 7,500 CMH upper limit of the <a href="/products/aesp-70/">AESP 70</a> and falls within the AESP 105 range. Share your duct size, fan schedule and project city so we can check space and available fan pressure before quoting.'
  }[m.id];
  const drawing='https://wa.me/916302104702?text='+encodeURIComponent('Hello Team AiroTake, please share the latest GA drawing for '+m.id+' showing inlet and outlet dimensions, airflow direction and service clearance. My project city is ___.');
  const quote='/?model='+m.slug+'#contact';
  const wa='https://wa.me/916302104702?text='+encodeURIComponent(m.review
    ? 'Hello Team AiroTake, please review '+m.id+' for my project and confirm the airflow and cabinet dimensions.'
    : 'Hello Team AiroTake, please share a quotation and technical details for '+m.id+' ('+cmh(m)+' CMH, '+size(m)+').');
  const title=m.review ? m.id+' Kitchen ESP | Engineering Review | AiroTake' : m.id+' Kitchen ESP | '+cmh(m)+' CMH | AIRoTAKE';
  const description=m.review ? 'Request an engineering review for the '+m.id+' kitchen ESP. Confirm the airflow and cabinet dimensions with Team AiroTake before planning duct connections.' : 'Review the AIRoTAKE '+m.id+' kitchen ESP for '+cmh(m)+' CMH. Check cabinet dimensions, supply and service access, compare models and request a quote.';
  const url=site+m.url;
  const schema={'@context':'https://schema.org','@graph':[
    // Quote-only models have no public offer or verified reviews.
    {'@type':'ItemPage','@id':url+'#page',url,name:title,description,publisher:company,
     image:gallery.slice(0,iso?1:2).map(([pic])=>site+asset(pic))},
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
<meta property="og:image" content="${site+asset(gallery[0][0])}">
<meta name="twitter:image" content="${site+asset(gallery[0][0])}">
<meta property="og:site_name" content="AIRoTAKE"><meta property="og:image:alt" content="${gallery[0][2]}">
<meta name="twitter:image:alt" content="${gallery[0][2]}">
<link rel="icon" href="/assets/airotake_logo.png">
<link rel="stylesheet" href="/guide.css"><link rel="stylesheet" href="/products.css">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
${tag}<script defer src="/events.js"></script></head><body>
<header><div class="wrap bar"><a href="/"><img src="/assets/airotake_logo.png" alt="AIRoTAKE home"></a>
${headNav}<details><summary>Menu</summary>${headNav}</details><a class="btn" href="${quote}">Request a Quote</a></div></header>
<main><div class="hero"><div class="wrap">
<nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/commercial-kitchen-esp/">Kitchen ESP</a> / <span aria-current="page">${m.id}</span></nav>
<div class="split"><div><span class="tag">AIRoTAKE · ${m.pending?'AESP series':m.tierLabel+' · AESP series'}</span>
<h1>${m.id} ${m.id==='AESP 105'?`<span style="font-size:clamp(1.1rem,3vw,1.65rem);overflow-wrap:anywhere">Electrostatic Precipitator for Commercial Kitchens</span>`:`<span>Kitchen ESP</span>`}</h1>
<p>${m.id==='AESP 105'?`Captures oil mist and smoke particles in kitchen exhaust.`:`Electrostatic precipitator for smoke particles and oil mist in commercial kitchen exhaust.`}</p>
<div class="duty${m.review?' review':''}">${m.review?'<strong>Engineering review required</strong>':''}
${m.pending?'<span>Send your design airflow and duct size. We will check availability and cabinet dimensions before quoting.</span>':m.review?`<span>Reference only · ${cmh(m)} CMH (approx. ${cfm(m)} CFM). Confirm the specifications before selection.</span>`:`<strong>${cmh(m)} CMH</strong><span>Approx. ${cfm(m)} CFM</span>`}</div>
<div class="actions"><a class="btn" href="${quote}">${m.review?'Request review of':'Get a quote for'} ${m.id}</a><a href="${wa}">WhatsApp enquiry</a></div>
<div class="actions"><a href="${drawing}" target="_blank" rel="noopener">Request GA drawing via WhatsApp</a><a href="#specs">Specifications ↓</a><a href="#compare">Compare models ↓</a></div></div>
<div class="gallery" role="group" aria-label="Series gallery">
${gallery.map(([pic,label,alt],i)=>`<input type="radio" id="view${i}" name="view" ${i===0?'checked':''}><label for="view${i}">${label}</label><img ${i?'loading="lazy"':''} src="${asset(pic)}" alt="${alt}">`).join('\n')}
<small>${iso?'AESP 105 isometric view. Interior and duct layout are reference images.':'Series reference images. Cabinet configuration varies by model.'}</small></div></div>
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
<section class="block"><h2>Planning for ${m.id}</h2>${example?'<p>'+example+'</p>':''}<div class="grid">
<article><h3><a href="/${guide}/">${application}</a></h3><p>${advice}</p></article>
<article><h3>Installation space</h3><p>${m.review?'Confirm the cabinet size for your site. Allow space for transitions, door swing and cell withdrawal.':`Allow for the ${size(m)} cabinet plus transitions, service door swing and cell withdrawal.`} Confirm airflow direction and support requirements with the project engineer.</p></article>
<article><h3>Maintenance access</h3><p>Keep the service side accessible and plan cleaning around grease loading and operating hours. Arrange internal work through qualified personnel.</p><a href="/esp-service-maintenance/">Service planning →</a></article>
</div></section>
<section class="block" id="compare"><h2>Compare ${m.id} with the AESP range</h2>${comparison(m)}
<div class="actions"><a href="/#selector">Open model selector</a><a href="${quote}">${m.review?'Request engineering review for '+m.id:'Request a '+m.id+' quotation'} →</a></div></section>
</div></main>
<footer><div class="wrap"><strong>AIRoTAKE · Uniservice Solutions</strong><a href="/downloads/">Downloads</a><a href="/contact-us/">Contact</a><a href="mailto:sales@airotake.com">sales@airotake.com</a></div></footer>
</body></html>`));
 }
}

