import { readFile,writeFile,mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { render,base,routePages,legacyPages,titles } from '../.ssr/entry-server.js';
const template=await readFile('dist/index.html','utf8');
const marker='<div id="root" data-page="home"></div>';
if(!template.includes(marker))throw new Error('Missing root');
const escapeHtml=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
async function write(path,file,title){
  const html=template.replace(marker,'<div id="root" data-page="home">'+render(path)+'</div>')
    .replace(/<title>.*?<\/title>/,'<title>'+escapeHtml(title)+' | Dorottya Szikszó-Szecskó</title>');
  await mkdir(dirname(file),{recursive:true});
  await writeFile(file,html);
}
for(const [page,path] of Object.entries(routePages)){
 await write(path,'dist'+path+'index.html',titles[page]);
 const legacy=legacyPages[page];
 if(legacy&&legacy!='/index.html')await write(legacy,'dist'+legacy,titles[page]);
}
await write('/not-found/','dist/404.html','Page not found');
