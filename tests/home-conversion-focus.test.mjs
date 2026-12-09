import test from 'node:test';
import assert from 'node:assert/strict';
import {marketingPage,sitemapPaths} from '../marketing/site.mjs';
const env={indexable:true,origin:'https://prescottsbestconstruction.com',cleanPaths:true};
test('home prioritizes services and estimates without educational content blocks',()=>{
 const html=marketingPage('/remodeling-preview',env);
 const main=html.match(/<main[^>]*>([\s\S]*?)<\/main>/)[1];
 for(const path of ['/bathroom-remodeling','/kitchen-remodeling','/shower-conversions','/custom-cabinetry','/finish-carpentry','/room-conversions','/deck-building-outdoor-carpentry','/accessible-aging-in-place-remodeling','/concierge','/holiday-lighting','/estimate','/visual-design-preview','/process','/schedule','/projects/gallery']){
  assert.ok(main.includes(path),path);
 }
 assert.match(main,/data-brand-film="home"/);
 assert.doesNotMatch(main,/Helpful answers for local homeowners|pbc-quality-home-heading|class="site-section accessible-home-feature"|process-home-teaser|class="city-grid"/);
 assert.doesNotMatch(main,/workbench-board/);
 for(const path of ['/blog','/guides/prescott-remodeling-permits','/wildfire-home-readiness','/storm-flood-damage-prescott']){
  assert.ok(sitemapPaths().includes('/remodeling-preview'+path),path);
  const route=marketingPage('/remodeling-preview'+path,env);
  assert.ok(route.includes('<link rel="canonical" href="https://prescottsbestconstruction.com'+path+'">'),path);
  assert.doesNotMatch(route,/id="home-hero-heading"/,path);
 }
 assert.match(html,/Knowledge Center/);
});
