import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,readdir,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {recordAnalytics,analyticsSummary} from '../marketing/analytics.mjs';
const id='aaaa1111-bbbb-4444-cccc-abcdef123456';
test('retired analytics reject all browser events, even with prior opt-in, and keep historical reports read-only',async()=>{
 const previous=process.env.DATA_DIR;
 const directory=await mkdtemp(join(tmpdir(),'pbc-usage-'));
 process.env.DATA_DIR=directory;
 try{
  for(const consent of [true,false,undefined]){
   assert.deepEqual(await recordAnalytics({consent,events:[{type:'page_view',session:id,path:'/'}]}),{accepted:0});
  }
  assert.deepEqual(await readdir(directory),[]);
  const root=join(directory,'analytics');await mkdir(root);
  await writeFile(join(root,'events-'+new Date().toISOString().slice(0,10)+'.jsonl'),JSON.stringify({at:Date.now(),type:'page_view',session:id,path:'/',source:'',ref:'',device:'mobile',tz:''})+'\n');
  const report=await analyticsSummary({days:1});
  assert.equal(report.totals.pageViews,1);
  assert.equal(report.privacy.collectionEnabled,false);
  assert.match(report.scope,/Historical/);
 }finally{
  if(previous===undefined)delete process.env.DATA_DIR;else process.env.DATA_DIR=previous;
  await rm(directory,{recursive:true,force:true});
 }
});

test('customer opportunity metrics exclude known synthetic production QA submissions',async()=>{
 const rows=[
  {id:'PBC-5689C544',createdAt:new Date().toISOString(),project:'Storm or flood damage reconstruction'},
  {id:'PBC-33DADD91',createdAt:new Date().toISOString(),project:'Storm or flood damage reconstruction'},
  {id:'PBC-5EC92476',createdAt:new Date().toISOString(),project:'Storm or flood damage reconstruction'},
  {id:'PBC-88888888',createdAt:new Date().toISOString(),project:'Bathroom remodeling',area:'Prescott Valley'}
 ];
 const report=await analyticsSummary({days:1,leads:rows});
 assert.equal(report.totals.leadRequests,1);
 assert.equal(report.totals.testRequestsExcluded,3);
 assert.deepEqual(report.leadAreas,[{name:'Prescott Valley',count:1}]);
});
