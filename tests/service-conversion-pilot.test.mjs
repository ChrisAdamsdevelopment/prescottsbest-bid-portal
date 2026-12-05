import test from 'node:test';
import assert from 'node:assert/strict';
import {marketingPage,sitemapPaths} from '../marketing/site.mjs';
const page=path=>marketingPage('/remodeling-preview'+path,{indexable:true,origin:'https://prescottsbestconstruction.com',cleanPaths:true});
test('priority service pages lead with estimate and customer decision support',()=>{
 for(const path of ['/bathroom-remodeling','/kitchen-remodeling','/shower-conversions','/room-conversions','/finish-carpentry','/custom-cabinetry','/deck-building-outdoor-carpentry']){
  const html=page(path);
  assert.ok(html.indexOf('class="service-pagehead-copy"')<html.indexOf('class="site-section service-conversion"'));
  const top=html.slice(html.indexOf('class="service-pagehead-copy"'),html.indexOf('class="site-section service-conversion"'));
  assert.match(top,/href="(?:\/remodeling-preview)?\/schedule\?project=[^"]+"/);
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
