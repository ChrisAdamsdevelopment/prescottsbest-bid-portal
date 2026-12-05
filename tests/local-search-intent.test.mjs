import test from 'node:test';
import assert from 'node:assert/strict';
import {marketingPage} from '../marketing/site.mjs';

const page=path=>marketingPage('/remodeling-preview'+path,{indexable:true,origin:'https://prescottsbestconstruction.com',cleanPaths:true});
test('primary service search titles and descriptions address local intent and free estimates',()=>{
 for(const [path,keyword] of [['/kitchen-remodeling','Kitchen Remodeling'],['/bathroom-remodeling','Bathroom Remodeling'],['/finish-carpentry','Finish Carpentry'],['/shower-conversions','Tub-to-Shower Conversions']]){
  const html=page(path);
  const title=html.match(/<title>(.*?)<\/title>/)[1];
  const description=html.match(/<meta name="description" content="([^"]*)"/)[1];
  assert.ok(title.includes(keyword)&&title.includes('Prescott Valley')&&title.includes('Prescott'),path);
  assert.match(description,/free on-site estimate/i);
  assert.ok(description.includes('Prescott Valley'),path);
 }
 const home=page('');
 assert.match(home,/href="(?:\/remodeling-preview)?\/kitchen-remodeling">Explore kitchen remodeling/);
 assert.match(home,/href="(?:\/remodeling-preview)?\/bathroom-remodeling">Explore bathroom remodeling/);
 assert.doesNotMatch(page('/bathroom-remodeling'),/not design renders/i);
});
