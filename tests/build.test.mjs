import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
const base=new URL('https://example.test/portfolio/');
for(const page of ['index','about','experience','work'])test(page+' is pre-rendered and links resolve beneath a repository subpath',async()=>{
 const html=await readFile('dist/'+page+'.html','utf8');
 assert.match(html,/<h1[ >]/);
 assert.match(html,/<html lang="en"/);
 assert.match(html,/href="#main"/);
 for(const [,value] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  const url=new URL(value,new URL(page+'.html',base));
  if(url.origin!==base.origin)continue;
  assert.ok(url.pathname.startsWith(base.pathname),value+' escapes Pages subpath');
  const rel=decodeURIComponent(url.pathname.slice(base.pathname.length))||'index.html';
  await access('dist/'+rel);
  if(url.hash){const target=await readFile('dist/'+rel,'utf8');const id=decodeURIComponent(url.hash.slice(1));assert.ok(target.includes('id="'+id+'"'),value+' has missing target');}
 }
});
