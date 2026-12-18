// Vite copies public assets verbatim. Keep the readable originals for development.
import {transform} from 'esbuild';
import {readFile,writeFile,readdir} from 'node:fs/promises';
for(const file of await readdir('dist',{recursive:true})){
  if(file.startsWith('assets/')) continue;
  const path='dist/'+file;
  if(/\.(js|css)$/.test(file)){
    const {code}=await transform(await readFile(path,'utf8'),{loader:file.endsWith('.css')?'css':'js',minify:true});
    await writeFile(path,code);
  }else if(file.endsWith('.html')){
    // Preserve whitespace between inline elements and leave scripts and preformatted text intact.
    const html=await readFile(path,'utf8');
    await writeFile(path,html.replace(/<(script|pre|textarea|style)\b[^>]*>[\s\S]*?<\/\1>|>\s+(?=<(?:section|div|main|footer|head|meta|link|nav|article)\b)/gi,
      match=>match.startsWith('>')?'>':match));
  }
}
