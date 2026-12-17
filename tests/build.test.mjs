import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
const collections=JSON.parse(await readFile('src/collections.json','utf8'));
const pages=['index','about','experience','work','contact','creative',...collections.filter(c=>c.images.length).map(c=>c.id)];
const base=new URL('https://example.test/portfolio/');
for(const page of pages)test(page+' is pre-rendered and links resolve beneath a repository subpath',async()=>{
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

test('public work showcase credits individual contributions and does not expose team artifacts',async()=>{
 const work=await readFile('dist/work.html','utf8');
 assert.match(work,/Human-centred design · Team project/);
 assert.match(work,/I independently created the primary user persona/);
 assert.match(work,/Service design · Team project/);
 assert.match(work,/Business &amp; analytics · Individual project/);
 for (const id of ['mealthinker','student-lunch']) {
  const section=work.match(new RegExp('<article id="'+id+'"[^>]*>[\\s\\S]*?<\\/article>'))?.[0];
  assert.ok(section,id+' overview exists');
  assert.doesNotMatch(section,/<img\b|<iframe\b|<video\b|href="/i);
 }
 assert.doesNotMatch(work,/fuller case study will follow/i);
});

test('contact routes and external links are distinct and accurate',async()=>{
 for(const page of pages){
  const html=await readFile('dist/'+page+'.html','utf8');
  assert.match(html,/<a[^>]*href="\.\/contact\.html"[^>]*>Let’s connect<\/a>/);
  assert.match(html,/<a[^>]*href="https:\/\/www\.linkedin\.com\/in\/dorottyaszecsko\/"[^>]*>Connect with me on LinkedIn<\/a>/);
 }
 const contact=await readFile('dist/contact.html','utf8');
 for(const url of ['mailto:dorottyaannaszecsko@gmail.com','https://www.linkedin.com/in/dorottyaszecsko/','https://github.com/dorottyaszikszo-szecsko'])assert.ok(contact.includes('href="'+url+'"'));
 assert.doesNotMatch(contact,/tel:|\+358406636676/);
});
test('MealThinker accurately credits project ownership and team contributions',async()=>{
 const work=await readFile('dist/work.html','utf8');
 for(const phrase of ['informal project management role','facilitated team meetings','both mid-progress reports and the final report','developed collaboratively by Team SHARK']) assert.ok(work.includes(phrase));
});
test('creative navigation exists and unpublished collections stay out of public build',async()=>{
 const creative=await readFile('dist/creative.html','utf8');
 const work=await readFile('dist/work.html','utf8');
 const about=await readFile('dist/about.html','utf8');
 assert.ok(work.includes('href="./creative.html"'));
 assert.ok(about.includes('href="./creative.html"'));
 for(const c of collections){
  assert.ok(creative.includes(c.title));
  if(!c.images.length){
   assert.ok(!creative.includes('href="./'+c.id+'.html"'));
   await assert.rejects(access('dist/'+c.id+'.html'));
  }else{
   assert.ok(creative.includes('href="./'+c.id+'.html"'));
   const gallery=await readFile('dist/'+c.id+'.html','utf8');
   assert.ok(gallery.includes('href="./creative.html"'));
   for(const img of c.images){
    assert.ok(img.alt.trim(),'gallery alt text required');
    assert.ok(gallery.includes('src="./assets/'+img.src+'"'));
   }
  }
 }
 assert.doesNotMatch(creative,/add your own|placeholder|coming soon/i);
});
