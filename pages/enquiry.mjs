import {limits,validate} from './validation.mjs';

export function installEnquiry(){
  const el=id=>document.getElementById(id);
  const form=el('quoteForm'), submit=el('btnSubmit'), error=el('formError'), modal=el('quoteModal');
  const fields=Object.fromEntries(Object.keys(limits).map(k=>[k,el('q'+k[0].toUpperCase()+k.slice(1))]));
  for(const [key,input] of Object.entries(fields))if(input.tagName!=='SELECT')input.maxLength=limits[key];
  const city=el('qCity'), flow=fields.airflow, unit=el('flowUnit');
  const models=['35','70','105','140','210','280','315','420'];
  const requested=new URLSearchParams(location.search).get('model');
  const selected=models.find(n=>'aesp-'+n===requested);
  const model=el('quoteModel');
  if(selected)model.value='AESP '+selected;
  const original=fields.message.value;
  model.onchange=()=>{
    if(original && fields.message.value===original)fields.message.value='';
  };
  city.maxLength=80;
  fields.message.maxLength=1750;
  function sync(){
    flow.disabled=unit.value==='unknown';
    flow.placeholder=flow.disabled?'Airflow unknown':'e.g. 6000';
  }
  unit.onchange=sync;
  sync();
  el('prefillQuoteBtn').addEventListener('click',()=>{
    model.value=model.dataset.selection||'';
    if(!flow.value){unit.value='unknown';sync();}
    if(flow.value.includes('CMH')){
      flow.value=flow.value.split(' ')[0].replace(/,/g,'');
      unit.value='CMH';
      sync();
    }
  });
  function flag(input,text){
    input.setAttribute('aria-invalid','true');
    input.setAttribute('aria-describedby','formError');
    error.textContent=text;
    error.classList.remove('hidden');
    input.focus();
    input.scrollIntoView({block:'center'});
  }
  let busy=false,previous='',requestId='',message='';
  function close(){
    modal.classList.add('hidden');
    message='';
    submit.focus({preventScroll:true});
  }
  el('modalWhatsappBtn').addEventListener('click',()=>{
    if(message)window.open('https://wa.me/916302104702?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
  });
  el('closeModalBtn').addEventListener('click',close);
  modal.addEventListener('click',e=>{if(e.target===modal)close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.classList.contains('hidden'))close()});
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(busy)return;
    const data=Object.fromEntries(Object.entries(fields).map(([k,input])=>[k,input.value.trim()]));
    form.querySelectorAll('[aria-invalid]').forEach(i=>{i.removeAttribute('aria-invalid');i.removeAttribute('aria-describedby')});
    const raw=JSON.stringify([data,city.value,unit.value,model.value]);
    const place=city.value.trim();
    if(!data.name)return flag(fields.name,'Enter your company or name.');
    if(!place)return flag(city,'Enter the project city.');
    if(!data.phone&&!data.email)return flag(fields.phone,'Enter a phone number or email address.');
    if(!flow.disabled && (!/^\d+(\.\d+)?$/.test(data.airflow)||Number(data.airflow)<=0))return flag(flow,'Enter a positive airflow or choose Airflow unknown.');
    data.airflow=flow.disabled?'unknown':data.airflow+' '+unit.value;
    if(!data.message)return flag(fields.message,'Describe your requirement.');
    const notes=data.message;
    const item=model.value||'Selection required';
    const test=/TEST-AESP105/i.test(data.name+' '+notes);
    const first=window.airoFirstPage||'Unknown';
    data.message=['City: '+place,'Model: '+item,'Source: Website form','First page: '+first,
      test?'TEST-AESP105 | Exclude from sales':'',notes].filter(Boolean).join('\n');
    const issue=validate(data);
    error.textContent=issue;
    error.classList.toggle('hidden',!issue);
    if(issue)return flag(/email/.test(issue)?fields.email:/phone/.test(issue)?fields.phone:fields.message,issue);
    const key=JSON.stringify(data);
    if(previous!==key){
      requestId=crypto.randomUUID();
      previous=key;
    }
    busy=true;
    submit.disabled=true;
    form.setAttribute('aria-busy','true');
    submit.textContent='Submitting…';
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),14000);
    let saved=false;
    let status=0;
    try {
      const response=await fetch('/api/enquiry/',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...data,website:el('companyWebsite').value,requestId}),
        signal:controller.signal
      });
      status=response.status;
      const result=await response.json();
      saved=response.ok && result.ok===true && result.saved===true && result.requestId===requestId;
    }catch{/* Keep the original request ID when the response is uncertain. */}
    finally{
      clearTimeout(timer);
      busy=false;
      submit.disabled=false;
      form.removeAttribute('aria-busy');
      submit.textContent='Submit Enquiry';
    }
    const errors={
      409:'This enquiry was recently received or is still processing. Please check with us before resending.',
      422:'The form could not be accepted. Review the contact details.',
      429:'Too many attempts. Please wait a minute before retrying.',
      503:'Online submission is unavailable. Please contact us by WhatsApp or email.'
    };
    el('modalTitle').textContent=saved?'Enquiry received':'Delivery not confirmed';
    el('modalSummary').textContent=saved?'Thank you. Your enquiry has been recorded by AiroTake.':
      (errors[status]||'We could not verify that the enquiry was saved. Your details are still in the form. Please check with us on WhatsApp before resending.');
    message='Hello Team AiroTake, I need a kitchen ESP for a project in '+place+'. Airflow is '+data.airflow+'. Please confirm the model, GA drawing, supply scope and lead time. Model: '+item+'. '+notes;
    modal.classList.remove('hidden');
    el('closeModalBtn').focus();
    if(saved){
      if(raw===JSON.stringify([Object.fromEntries(Object.entries(fields).map(([k,i])=>[k,i.value.trim()])),city.value,unit.value,model.value])){form.reset();if(selected)model.value='AESP '+selected;sync();}
      previous='';
      if(!test && typeof window.gtag==='function')window.gtag('event','generate_lead',{project_type:data.projectType});
    }
  });
}
