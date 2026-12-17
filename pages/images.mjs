const files = {
  esp_unit_front:['kitchen-esp-cabinet',1400,1000],
  esp_open_door:['esp-collector-chamber',1332,1000],
  kitchen_install:['kitchen-exhaust-duct',1200,780],
  smart_esp:['esp-energy-monitor',1400,711],
  airotake_logo:['airotake-logo',640,207]
};
// Keep original JPEG/PNG fallbacks and social previews.
export function responsiveImages(html) {
  return html.replace(/<img\b[^>]*>/g,tag=>{
    const key=tag.match(/src="\.?\/assets\/(\w+)\.(?:jpg|png)"/)?.[1];
    if (!files[key] || /srcset=|readerImg/.test(tag)) return tag;
    const [name,width,height]=files[key];
    const base='/assets/'+name;
    const variants=key==='airotake_logo' ? 'srcset="'+base+'-640.webp"' :
      'srcset="'+base+'-480.webp 480w, '+base+'-960.webp 960w" sizes="(max-width:800px) 90vw, (max-width:1400px) 44vw, 620px"';
    return tag.replace('<img ',`<img width="${width}" height="${height}" ${variants} `);
  });
}
