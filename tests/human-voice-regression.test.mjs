import test from 'node:test';
import assert from 'node:assert/strict';
import {marketingPage} from '../marketing/site.mjs';
const page=p=>marketingPage('/remodeling-preview'+p,{indexable:true,origin:'https://prescottsbestconstruction.com',cleanPaths:true});
test('priority marketing pages retire the reviewed defensive and generic copy',()=>{
 const banned=/we cannot promise to accept every repair request|we consider selected interior improvements|practical planning, thoughtful craftsmanship and clear communication|request a conversation|we can help you choose a sensible next step|we build to the product, not just the picture|a better kitchen is not always a bigger kitchen|not every home improvement is a full remodel|the part you don.t see can matter the most|a local builder who cares about the details|do not send private information without checking/i;
 for(const p of ['/','/about','/concierge','/process','/schedule','/kitchen-remodeling','/bathroom-remodeling','/projects']){
  const html=page(p);assert.ok(html,p);
  const body=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
  assert.doesNotMatch(body,banned,p);
 }
 const about=page('/about');assert.match(about,/glued and clamped the miters/);assert.match(about,/andrew-craftsmanship-poster.webp/);assert.match(about,/cost-plus pricing/);
 const repairs=page('/concierge');assert.match(repairs,/Door adjustments, baseboards and trim repairs/);assert.doesNotMatch(repairs,/packages starting at/);
 const contact=page('/schedule');assert.match(contact,/id="lead-consent" required/);assert.match(contact,/privacy information/);
});
