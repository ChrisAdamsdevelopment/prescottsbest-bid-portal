import test from 'node:test';
import assert from 'node:assert/strict';
import {marketingPage} from '../marketing/site.mjs';
import {serviceEditorial,editorialPaths} from '../marketing/editorial-voice.mjs';
import {readFile} from 'node:fs/promises';

const env={indexable:false};
const page=path=>marketingPage('/remodeling-preview'+path,env);

test('home leads with a useful human introduction and clear contact choice',()=>{
 const html=page('/');
 assert.match(html,/Kitchen and bathroom remodeling in Prescott &amp; Prescott Valley|Kitchen and bathroom remodeling in Prescott & Prescott Valley/);
 assert.match(html,/Work directly with Andrew/i);
 assert.ok(html.indexOf('home-trust-proof')<html.indexOf('HOW CAN WE HELP?'),'real work and reviews precede service grid');
 const actions=html.indexOf('class="cinema-actions"');
 const section=html.slice(actions,actions+900);
 assert.ok(section.indexOf('Get a free on-site estimate')>=0);
 assert.ok(section.indexOf('Explore our project stories')>=0);
 assert.ok(section.indexOf('Get a free on-site estimate')<section.indexOf('Explore our project stories'));
});

test('About replaces defensive compliance heading with a genuine local-contractor introduction',()=>{
 const html=page('/about');
 assert.match(html,/Meet Andrew, your local remodeling contractor/);
 assert.match(html,/Carpentry is the work Andrew loves/);
 assert.doesNotMatch(html,/What we will not do/);
 assert.match(html,/343141/);
 assert.match(html,/roc\.az\.gov/);
});

test('seven service pages have specific homeowner language and relevant FAQs',()=>{
 assert.equal(editorialPaths.length,7);
 const expected=new Map([
  ['/bathroom-remodeling','replace my tub'],
  ['/kitchen-remodeling','keep our kitchen layout'],
  ['/shower-conversions','zero-threshold shower'],
  ['/room-conversions','garage become living space'],
  ['/finish-carpentry','match trim in an older Prescott home'],
  ['/custom-cabinetry','existing desk or sewing machine'],
  ['/deck-building-outdoor-carpentry','before choosing decking']
 ]);
 for(const [path,question] of expected){
  const html=page(path);
  assert.match(html,new RegExp(question,'i'),path);
  assert.match(html,/Design inspiration.*Remodeling visualization|Design concept|concept/i,path);
  assert.doesNotMatch(html,/practical project sequencing/i,path);
  assert.doesNotMatch(html,/Can we keep the existing layout\?/i,path);
  const e=serviceEditorial(path);
  assert.equal(e.faqs.length,3,path);
 }
});

test('Process explains work and proposal without exposing software roadmap or repeating warnings',()=>{
 const html=page('/process');
 assert.match(html,/Know where your budget goes/);
 assert.match(html,/walk through the finished project with you/);
 assert.doesNotMatch(html,/developing organized Google Drive sharing/);
 assert.doesNotMatch(html,/general self-service account/);
 assert.doesNotMatch(html,/not a photograph of a completed customer project or a guaranteed final design/);
 assert.doesNotMatch(html,/<figcaption>[^<]*Design concept/);
 assert.match(html,/coating manufacturer/);
 assert.match(html,/flashing and drainage/);
 assert.match(html,/STEP 01/);
 assert.match(html,/STEP 04/);
});

test('budget retry is warm but preserves the real API route and privacy-safe calculations',async()=>{
 const js=await readFile(new URL('../public/marketing.js',import.meta.url),'utf8');
 assert.match(js,/fetch\('\/api\/public\/budget'/);
 assert.match(js,/The budget range did not load this time/);
 assert.match(js,/Try again/);
 assert.doesNotMatch(js,/Could not calculate this example:/);
});

test('rejected generated door illustration is nowhere in public code',async()=>{
 const [site,imagery,extra]=await Promise.all(['site.mjs','imagery.mjs','extra-pages.mjs'].map(n=>readFile(new URL('../marketing/'+n,import.meta.url),'utf8')));
 assert.ok(![site,imagery,extra].some(s=>/bad image of door\.png/i.test(s)));
});
