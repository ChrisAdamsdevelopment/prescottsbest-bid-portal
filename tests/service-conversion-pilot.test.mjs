import test from 'node:test';
import assert from 'node:assert/strict';
import {marketingPage,sitemapPaths} from '../marketing/site.mjs';
const page=path=>marketingPage('/remodeling-preview'+path,{indexable:true,origin:'https://prescottsbestconstruction.com',cleanPaths:true});
test('priority service pages lead with estimate and customer decision support',()=>{
 for(const path of ['/bathroom-remodeling','/kitchen-remodeling','/shower-conversions','/room-conversions','/finish-carpentry','/custom-cabinetry','/deck-building-outdoor-carpentry']){
  const html=page(path);
  assert.ok(html.indexOf('class="service-pagehead-copy"')<html.indexOf('class="site-section service-conversion"'));
  const top=html.slice(html.indexOf('class="service-pagehead-copy"'),html.indexOf('class="site-section service-conversion"'));
  const expected={'/bathroom-remodeling':'Bathroom remodeling','/kitchen-remodeling':'Kitchen remodeling','/shower-conversions':'Shower or bath conversion','/room-conversions':'Room or garage conversion','/finish-carpentry':'Finish carpentry','/custom-cabinetry':'Custom cabinetry and built-ins','/deck-building-outdoor-carpentry':'Deck or outdoor carpentry'}[path];
  const estimate=top.match(/href="(?:\/remodeling-preview)?\/schedule\?project=([^"]+)"/);
  assert.ok(estimate,path);
  assert.equal(decodeURIComponent(estimate[1]),expected,path);
  const start=html.indexOf('class="site-section service-conversion"');
  const section=html.slice(start,html.indexOf('</section>',start));
  assert.match(section,/What happens when you reach out/);
  assert.match(section,/Read our Google reviews/);
  assert.match(section,/Get a free on-site estimate/);
  assert.match(section,/href="(?:\/remodeling-preview)?\/process"/);
  assert.ok(html.indexOf('What could change in your home?')>start);
  for(const m of section.matchAll(/href="([^"]+)"/g)){
   if(m[1].startsWith('/')) assert.ok(sitemapPaths().includes(m[1].startsWith('/remodeling-preview')?m[1].split('?')[0]:'/remodeling-preview'+m[1].split('?')[0]),m[1]);
  }
 }
 assert.doesNotMatch(page('/process'),/class="site-section service-conversion"/);
});
