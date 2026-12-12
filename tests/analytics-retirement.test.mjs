import test from 'node:test';
import assert from 'node:assert/strict';
import {marketingPage,sitemapPaths} from '../marketing/site.mjs';
import {publicApi} from '../marketing/api.mjs';
test('all marketing routes exclude analytics interface and collector script',()=>{
 for(const path of sitemapPaths()){
  const html=marketingPage(path,{indexable:true,origin:'https://prescottsbestconstruction.com',cleanPaths:true});
  assert.ok(html,path);
  assert.doesNotMatch(html,/analytics-client\.js|analytics-settings|pbc-analytics-consent|Allow analytics/i,path);
 }
 const form=marketingPage('/remodeling-preview/schedule',{});
 assert.match(form,/id="lead-consent" required/);
});
test('cached clients cannot submit tracking events',async()=>{
 let result;
 await publicApi({method:'POST',headers:{}},{},'/api/public/analytics',{input:()=>{throw Error('must not read payload')},reply:(_res,status,body)=>{result={status,body}}});
 assert.deepEqual(result,{status:410,body:{accepted:0,retired:true}});
});
