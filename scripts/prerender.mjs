import { readFile,writeFile,mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { render,base,routePages,legacyPages,titles,locales,localPath,translate } from '../.ssr/entry-server.js';
const template=await readFile('dist/index.html','utf8');
const marker='<div id="root" data-page="home"></div>';
if(!template.includes(marker))throw new Error('Missing root');
const escapeHtml=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
async function write(path,file,title,locale='en',canonicalPath){
  const site='https://dorottyaszikszo-szecsko.github.io'+base.replace(/\/$/,'');
  const alternatives=canonicalPath?locales.map(lang=>'<link rel="alternate" hreflang="'+lang+'" href="'+site+localPath(lang,canonicalPath)+'">').join('')+'<link rel="alternate" hreflang="x-default" href="'+site+canonicalPath+'">'+
  '<link rel="canonical" href="'+site+localPath(locale,canonicalPath)+'">':'';
  const html=template.replace(marker,'<div id="root" data-page="home">'+render(path)+'</div>')
    .replace(/<html lang="en"/,'<html lang="'+locale+'"')
    .replace(/<title>.*?<\/title>/,'<title>'+escapeHtml(translate(locale,title))+' | Dorottya Szikszó-Szecskó</title>'+alternatives)
    .replace(/(<meta name="description" content=")[^"]*"/,'$1'+escapeHtml(translate(locale,'Dorottya Szikszó-Szecskó: business, people, technology and human-centred design.'))+'"');
  await mkdir(dirname(file),{recursive:true});
  await writeFile(file,html);
}
for(const [page,path] of Object.entries(routePages)){
 for(const locale of locales){const route=localPath(locale,path);await write(route,'dist'+route+'index.html',titles[page],locale,path);}
 const legacy=legacyPages[page];
 if(legacy&&legacy!='/index.html')await write(legacy,'dist'+legacy,titles[page],'en',path);
}
await write('/not-found/','dist/404.html','Page not found');
