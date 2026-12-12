import test from 'node:test';
import assert from 'node:assert/strict';
import {marketingPage,sitemapPaths} from '../marketing/site.mjs';
const page=p=>marketingPage('/remodeling-preview'+(p==='/'?'':p),{indexable:true,origin:'https://prescottsbestconstruction.com',cleanPaths:true});
test('gallery deep links lead directly to the correct estimate',()=>{
 const html=page('/projects/gallery');
 for(const id of ['bathroom','bedroom','living','flex','conversion','utility']){
  const card=html.match(new RegExp('<article[^>]*id="project-'+id+'"[^>]*>[\\s\\S]*?</article>'))?.[0];
  assert.ok(card,id);
  assert.match(card,/href="\/remodeling-preview\/schedule\?project=[^"]+">Get a free on-site estimate/);
 }
 assert.match(html,/project=Bathroom%20remodeling/);
 assert.match(html,/project=Kitchen%20remodeling/);
 assert.match(html,/project=Deck%20or%20outdoor%20carpentry/);
 const home=page('/');
 assert.match(home,/class="service-card-photo-link" href="\/remodeling-preview\/bathroom-remodeling"/);
 assert.match(home,/href="\/remodeling-preview\/projects\/gallery#project-bathroom"/);
});
test('knowledge center is a topic hub and planning tools have a common entry point',()=>{
 const blog=page('/blog'),hub=page('/start-here');
 const nav=blog.match(/<nav class="knowledge-topics"[^>]*>(.*?)<\/nav>/)[1];
 for(const match of nav.matchAll(/href="#([^"]+)"/g))assert.ok(blog.includes('id="'+match[1]+'"'),match[1]);
 for(const route of ['/guides/how-to-plan-a-bathroom-remodel','/guides/fixed-price-vs-cost-plus','/guides/prescott-remodeling-permits','/resources/hiring-a-remodeling-contractor','/storm-flood-damage-prescott','/wildfire-home-readiness'])assert.ok(blog.includes(route),route);
 for(const route of ['/estimate','/visual-design-preview','/project-guide','/blog','/process','#planning-form'])assert.ok(hub.includes(route),route);
 for(const path of sitemapPaths()){
  const html=marketingPage(path,{indexable:true,origin:'https://prescottsbestconstruction.com',cleanPaths:true});
  assert.match(html,/class="header-estimate" href="\/remodeling-preview\/schedule"/);
 }
});
