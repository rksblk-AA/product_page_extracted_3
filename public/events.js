// Analytics uses fixed event names and allowlisted product IDs only.
(() => {
  const emit = (name, fields = {}) => {
    if (typeof window.gtag === 'function') window.gtag('event', name, fields);
  };
  const model = location.pathname.match(/^\/products\/aesp-(35|70|105|140|210|280|315|420)\/$/);
  if (model) emit('view_item', {items:[{item_id:'aesp-'+model[1],item_name:'AESP '+model[1]}]});
  let used=false;
  function usage(event) {
    if (!used && event.target.closest('#selector,[data-load-model],[data-scale-id],#sizeForAppBtn')) {
      used=true;
      emit('calculator_use');
    }
  }
  document.addEventListener('input',usage);
  document.addEventListener('click',event=>{
    usage(event);
    const link=event.target.closest('a,button');
    if(!link)return;
    const href=link.getAttribute('href')||'';
    if(link.matches('[data-whatsapp]')||href.startsWith('https://wa.me/'))emit('whatsapp_click');
    else if(href.startsWith('tel:'))emit('phone_click');
    else if(href.startsWith('mailto:'))emit('email_click');
    else if(href.endsWith('Airotake_ESP_Catalogue_2.0.pdf'))emit('catalogue_download');
    else if(href.endsWith('-specifications.csv'))emit('specifications_download');
    else if(href.endsWith('#contact')||link.id==='prefillQuoteBtn')emit('quote_click');
  },true);
})();
