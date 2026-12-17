import { readFile,writeFile } from 'node:fs/promises';
import { render,activeCollections } from '../.ssr/entry-server.js';
for(const [file,page] of [['index','home'],['about','about'],['experience','experience'],['work','work'],['contact','contact'],['creative','creative'],...activeCollections.map(id=>[id,id])]){
 const loc='dist/'+file+'.html';
 const html=await readFile(loc,'utf8');
 const marker='<div id="root" data-page="'+page+'"></div>';
 if(!html.includes(marker))throw new Error('Missing root: '+file);
 await writeFile(loc,html.replace(marker,marker.replace('</div>',render(page)+'</div>')));
}
