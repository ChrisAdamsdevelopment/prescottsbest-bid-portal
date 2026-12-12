// First-party, consent-based website telemetry. No IP addresses, email addresses, form contents,
// exact geolocation, URL query strings, or full referrer URLs are persisted.
import {readFile,readdir,rm} from 'node:fs/promises';
import {join} from 'node:path';
const clean=(value,max=90)=>typeof value==='string'?value.slice(0,max).replace(/[^a-zA-Z0-9._:/-]/g,''):'';
const label=(value,max=90)=>typeof value==='string'?value.slice(0,max).replace(/[<>\r\n]/g,'').trim():'';
const base=()=>join(process.env.DATA_DIR||join(process.cwd(),'.local-data'),'analytics');
let lastCleanup=0;
const DAY=86_400_000;
const dateStamp=at=>new Date(at).toISOString().slice(0,10);
const safeDay=s=>/^\d{4}-\d{2}-\d{2}$/.test(s);
const ageDays=(days)=>Math.max(1,Math.min(30,Number(days)||7));
async function cleanup(root){
 if(Date.now()-lastCleanup<DAY)return;
 lastCleanup=Date.now();
 try{
  for(const f of await readdir(root)){
   const match=/^events-(\d{4}-\d{2}-\d{2})\.jsonl$/.exec(f);
   if(!match||!safeDay(match[1]))continue;
   if(Date.now()-new Date(match[1]+'T00:00:00Z').getTime()>45*DAY)await rm(join(root,f),{force:true});
  }
 }catch{}
}
// Compatibility export: collection retired, historical reports remain read-only.
export async function recordAnalytics(){return {accepted:0};}
async function readEvents(days){
 await cleanup(base());
 const root=base(),now=Date.now(),cutoff=now-ageDays(days)*DAY;
 const events=[];
 for(let offset=0;offset<=ageDays(days);offset++){
  const day=dateStamp(now-offset*DAY);
  let contents;
  try{contents=await readFile(join(root,'events-'+day+'.jsonl'),'utf8');}catch(e){if(e.code==='ENOENT')continue;throw e;}
  // Do not hold unlimited traffic data in RAM. One day's file is bounded by upload rate limits.
  for(const line of contents.split('\n')){
   if(!line)continue;
   try{const e=JSON.parse(line);if(e.at>=cutoff&&e.at<=now+1000)events.push(e);}catch{}
  }
 }
 return events;
}
export async function analyticsSummary({days=7,leads=[]}={}){
 days=ageDays(days);const events=await readEvents(days),now=Date.now(),cutoff=now-days*DAY;
 const sessions=new Set(),active=new Set(),byPage=new Map(),bySource=new Map(),byDevice=new Map(),byZone=new Map(),byDay=new Map(),byEvent=new Map();
 const initPage=path=>({path,views:0,engagedSeconds:0,scroll75:0,contactClicks:0});
 const inc=(map,key,amount=1)=>map.set(key,(map.get(key)||0)+amount);
 let viewCount=0,activeSeconds=0;
 for(const e of events){
  sessions.add(e.session);
  if(e.at>now-5*60*1000)active.add(e.session);
  inc(byEvent,e.type);
  const page=byPage.get(e.path)||initPage(e.path);
  if(e.type==='page_view'){
   viewCount++;page.views++;inc(bySource,e.source||e.ref||'direct / unknown');inc(byDevice,e.device);inc(byZone,e.tz||'unknown');
   const d=dateStamp(e.at),current=byDay.get(d)||{day:d,views:0,engagedSeconds:0};current.views++;byDay.set(d,current);
  }
  if(e.type==='engagement'){
   const secs=e.ms/1000;activeSeconds+=secs;page.engagedSeconds+=secs;
   const d=dateStamp(e.at),current=byDay.get(d)||{day:d,views:0,engagedSeconds:0};current.engagedSeconds+=secs;byDay.set(d,current);
  }
  if(e.type==='scroll'&&e.depth===75)page.scroll75++;
  if(e.type==='cta_click'&&(e.action==='contact'||e.action==='phone'||e.action==='email'))page.contactClicks++;
  byPage.set(e.path,page);
 }
 // Prior synthetic QA inquiries verified in the production staff inbox; do not count them as customer opportunities.
 const knownTestLeadIds=new Set(['PBC-5689C544','PBC-33DADD91','PBC-5EC92476']);
 const allRecentLeads=leads.filter(l=>Date.parse(l.createdAt||'')>=cutoff);
 const lastLeads=allRecentLeads.filter(l=>!knownTestLeadIds.has(l.id));
 const leadsBySource=new Map(),leadsByProject=new Map(),leadsByArea=new Map();
 for(const lead of lastLeads){
  inc(leadsBySource,clean(lead.referral?.source,60).toLowerCase()||'direct / unknown');
  inc(leadsByProject,label(lead.project,90)||'other');inc(leadsByArea,label(lead.area,70)||'not supplied');
 }
 const top=(map,limit)=>[...map.entries()].sort((a,b)=>b[1]-a[1]).slice(0,limit).map(([name,count])=>({name,count}));
 return {
  generatedAt:new Date(now).toISOString(),days,
  scope:'Historical opt-in browser events only; new browser tracking retired December 12, 2026. Lead counts remain current and exclude three verified synthetic QA records.',
  privacy:{exactLocationTracked:false,anonymousEmailTracking:false,anonymousIPStored:false,collectionEnabled:false,consentRequired:true},
  totals:{pageViews:viewCount,observedSessions:sessions.size,activeSessions5m:active.size,
   engagedSeconds:Math.round(activeSeconds),avgEngagedSecondsPerView:viewCount?Math.round(activeSeconds/viewCount):0,
   leadRequests:lastLeads.length,testRequestsExcluded:allRecentLeads.length-lastLeads.length,formStarts:byEvent.get('form_start')||0,formSubmits:byEvent.get('form_submit')||0,
   budgetCompletions:byEvent.get('budget_complete')||0,stormChecklists:byEvent.get('storm_checklist')||0,
   contactClicks:[...byPage.values()].reduce((s,x)=>s+x.contactClicks,0)},
  pages:[...byPage.values()].sort((a,b)=>b.views-a.views).slice(0,30).map(p=>({...p,engagedSeconds:Math.round(p.engagedSeconds),avgEngagedSeconds:p.views?Math.round(p.engagedSeconds/p.views):0})),
  sources:top(bySource,20),devices:top(byDevice,10),browserTimezones:top(byZone,15),events:top(byEvent,25),
  daily:[...byDay.values()].sort((a,b)=>a.day.localeCompare(b.day)).map(x=>({...x,engagedSeconds:Math.round(x.engagedSeconds)})),
  leadSources:top(leadsBySource,20),leadProjects:top(leadsByProject,15),leadAreas:top(leadsByArea,15)
 };
}
