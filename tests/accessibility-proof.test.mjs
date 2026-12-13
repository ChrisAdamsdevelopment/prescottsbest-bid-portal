import test from 'node:test';
import assert from 'node:assert/strict';
import {accessibleRemodelingPage,crystalCreekCaseStudyPage} from '../marketing/restored-homeowner-pages.mjs';
const link=p=>p;
test('accessible service prioritizes documented experience and a specific estimate action',()=>{
 const {body}=accessibleRemodelingPage(link);
 assert.match(body,/<h1>Wheelchair-accessible bathroom remodeling in Prescott &amp; Prescott Valley/);
 assert.ok(body.indexOf('/schedule?project=Bathroom%20remodeling')<body.indexOf('<h2 id="accessible-project-heading"'));
 assert.ok(body.indexOf('two concrete support posts')<body.indexOf('Design ideas for an easier-to-use home'));
 for(const m of body.matchAll(/href="#([^"]+)"/g))assert.ok(body.includes('id="'+m[1]+'"'));
 assert.match(body,/Is a curbless shower automatically wheelchair-accessible/);
 assert.match(body,/crystal-creek-project-01.webp/);
 assert.match(body,/load support and any required permits or engineering/);
 assert.doesNotMatch(body,/ADA-certified|ADA-compliant|guaranteed zero-threshold/);
 const story=crystalCreekCaseStudyPage(link).body;
 assert.ok(story.indexOf('/schedule?project=Bathroom%20remodeling')<story.indexOf('garden trowel'));
});
