import test from 'node:test';
import assert from 'node:assert/strict';
import {marketingPage,sitemapPaths} from '../marketing/site.mjs';

test('public marketing uses positive project language without defensive authenticity comparisons',()=>{
 const forbidden=/not renderings|when it[’']s real|not AI.generated design concepts|not a concept rendering|not photographs of (?:our )?completed|planning concepts are labeled separately|real spaces\. real transformations|real work\. real craftsmanship|outdoor living, done for real|real shower work, not a concept image/i;
 for(const path of sitemapPaths()){
  const html=marketingPage(path,{indexable:true,origin:'https://prescottsbestconstruction.com',cleanPaths:true});
  assert.ok(html,path);
  const visible=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'');
  assert.doesNotMatch(visible,forbidden,path);
 }
 const home=marketingPage('/remodeling-preview',{indexable:true,origin:'https://prescottsbestconstruction.com',cleanPaths:true});
 assert.match(home,/Thoughtful craftsmanship\. Beautiful spaces\./);
 assert.match(home,/Explore our project gallery/);
});
