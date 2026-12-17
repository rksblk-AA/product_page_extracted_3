import {readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import {join} from 'node:path';
function scan(dir){
  for(const file of readdirSync(dir,{withFileTypes:true})){
    const path=join(dir,file.name);
    if(file.isDirectory()){scan(path);continue}
    assert(!/^(\.env|\.git)|\.map$/.test(file.name),path);
    if(!/\.(js|html|css|json|txt|csv)$/.test(file.name))continue;
    const text=readFileSync(path,'utf8');
    assert(!/DEFAULT_OWNER_PIN|script\.google\.com\/macros\/s\/|blogAdminTitle|AIRO_ADMIN_HASH|AIRO_SHEET_TOKEN|cdn\.tailwindcss\.com|cdn\.jsdelivr\.net\/npm\/chart/.test(text),'Check private configuration or external scripts in '+path);
    if(file.name==='index.html')assert.equal(text.match(/src="\/events\.js"/g)?.length,1,path);
  }
}
scan('dist');
console.log('Build privacy and tracking checks passed');
