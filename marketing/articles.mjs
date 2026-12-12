// Homeowner education library: factual, carefully scoped planning guidance, not bids or permit decisions.
// Content is first-party editorial and must be reviewed whenever local requirements change.
import {additionalArticles} from './new-homeowner-articles.mjs';
const escapeHtml=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export const articles=[
 ...additionalArticles,
 {slug:'compare-fixed-price-and-cost-plus',title:'Fixed Price vs. Cost-Plus Remodeling: What Homeowners Should Compare',
 excerpt:'Learn how scope, allowances, allowable costs, contractor fees and changes affect a remodeling agreement.',
 category:'Budgeting and contracts',date:'2026-11-03',sections:[
 ['Start with the scope, not just the number','A fixed-price proposal normally identifies a price for specified work, assumptions and exclusions. A cost-plus agreement generally ties payment to eligible actual costs and an agreed contractor fee. Neither structure replaces clear written scope, change procedures and a realistic understanding of hidden conditions.'],
 ['Questions for a fixed-price proposal','Ask whether demolition, hauling, drywall, waterproofing, fixture allowances, permits, taxes and subcontractors are included. Ask how concealed damage and owner-requested upgrades are documented, priced and approved.'],
 ['Questions for a cost-plus agreement','Request a written definition of allowable costs: labor, burden, supervision, materials, freight, subcontractors, disposal, permit costs and sales or transaction taxes, where applicable. Confirm whether the contractor fee is fixed or percentage-based and which costs it applies to. Ask what records and receipts you may review.'],
 ['Contingency and allowances','A planning reserve is not automatically money spent. An allowance is a budget placeholder for a selection, not a guaranteed supplier quote. Make sure the agreement explains how unused allowances, overruns and contractor fees are reconciled.'],
 ['A practical next step','List three must-have outcomes and three optional upgrades. Ask each contractor to price the same scope and identify assumptions before comparing totals.'],
 ],links:[['Arizona Registrar of Contractors','https://roc.az.gov/']]},
 {slug:'bathroom-remodel-planning-checklist',title:'Bathroom Remodel Planning Checklist: Before You Request a Quote',
 excerpt:'Prepare measurements, shower goals, fixture choices and questions that can change a bathroom remodel scope.',
 category:'Bathroom remodeling',date:'2026-11-03',sections:[
 ['How the room works today','List the problems you want solved: storage, accessibility, ventilation, water damage, cramped clearances or dated fixtures. Photos and approximate dimensions make an initial discussion more useful; precise measurements are verified on site.'],
 ['Wet-area decisions','Decide whether to keep the tub, add a shower, alter the enclosure or move a drain. Ask which waterproofing system is proposed and whether wall or floor conditions must be evaluated before selecting tile.'],
 ['Materials and choices','Prepare ideas for vanity size, sinks, faucets, fixtures, flooring, grout, lighting and storage. Identify items the homeowner plans to purchase, because procurement, warranty and compatibility responsibilities should be clear.'],
 ['Work that changes scope','Electrical work, plumbing relocation, changes to framing and concealed moisture can affect trades, cost, scheduling and permitting. Do not assume a project is permit-exempt solely because the room is small.'],
 ['During construction','Ask about household access, protection of adjacent rooms, water shutoffs, debris disposal, inspections and how change decisions will be recorded.'],
 ],links:[['Arizona Registrar of Contractors','https://roc.az.gov/']]},
 {slug:'kitchen-budget-decisions',title:'Kitchen Remodeling Budget: Decisions That Usually Affect Scope',
 excerpt:'Understand why cabinetry, layout changes, surfaces and temporary kitchen needs make a difference when planning.',
 category:'Kitchen remodeling',date:'2026-11-03',sections:[
 ['Keep the layout or change it?','Keeping sinks and major appliances near their existing locations may reduce trade coordination, but the condition of wiring, plumbing and framing still needs evaluation. A new wall, moved sink or expanded opening can change scope materially.'],
 ['Cabinets and storage','Compare refacing, replacement and custom cabinetry by condition, function and lead time. A cabinet allowance should identify what quality, finish, hardware and installation it assumes.'],
 ['Counters, backsplash and floors','Countertop material, edge treatment, fabrication, substrate and backsplash design can affect installed cost. Account for demolition, dust protection, transitions and floor leveling where needed.'],
 ['Appliances and electrical','List appliance models and dimensions as early as possible. New circuits, exhaust arrangements, lighting or outlet placement can require qualified trades and approvals.'],
 ['Plan for daily life','Discuss where cooking, cleanup and storage will happen during construction and which work needs inspections before finishes can be installed.'],
 ],links:[['Arizona Registrar of Contractors','https://roc.az.gov/']]},
 {slug:'prescott-permit-questions-homeowners',title:'Prescott-Area Remodeling Permits: Questions to Ask Before Starting',
 excerpt:'A homeowner guide to verifying the correct jurisdiction, permit type and responsibility for residential remodels.',
 category:'Permits and approvals',date:'2026-11-03',sections:[
 ['First confirm who has jurisdiction','A Prescott mailing address does not always mean the home is within the City of Prescott. Verify whether the property is in Prescott, Prescott Valley, an unincorporated Yavapai County area, or another jurisdiction. Rules and submittal processes differ.'],
 ['Describe the actual work','Tell the building department whether the project includes structural changes, electrical circuits, plumbing relocation, heating or ventilation, window or door openings, or changes of use. A broad label like “bathroom refresh” is not enough to determine permit requirements.'],
 ['Ask about the current procedure','Permit forms, review paths and online portals can change. Confirm the current process, whether a contractor or homeowner may apply, which drawings or trade permits are needed, applicable fees and when inspections must occur. Do not rely on an old blog post as a permit authorization.'],
 ['Clarify contractor responsibilities','Discuss which party submits plans, schedules inspections and keeps approved documentation. Verify the contractor license and classification independently through Arizona ROC.'],
 ['Before work begins','Get project-specific instructions from the relevant authority and a written agreement covering permit responsibility and changes discovered after opening walls.'],
 ],links:[
 ['City of Prescott','https://www.prescott-az.gov/'],
 ['Town of Prescott Valley','https://prescottvalley-az.gov/'],
 ['Yavapai County','https://www.yavapaiaz.gov/'],
 ['Arizona Registrar of Contractors','https://roc.az.gov/']
 ]},
];
// V01 construction intelligence references stay internal (see source IDs in this map).
const craftsmanshipNotes={"bathroom-remodel-planning-checklist":["Look beyond the finished surfaces","Before choosing tile, discuss floor and wall condition, drain height, waterproofing at niches and corners, and where support may be needed behind the wall. Those decisions shape what can be built and how the finished room will work.","BA01 BA03 BA05 BA06 BA13"],"walk-in-shower-conversion-guide":["Why the floor height matters","A flush entry is planned from the structure upward. At Crystal Creek, floor framing was reworked to make the shower entry level with the surrounding floor. Drain placement, floor shape and the selected tile all belong in the same discussion.","BA02 BA07"],"aging-in-place-bathroom-remodel":["Plan for the way you use the room","A comfortable shower is more than a lower threshold. Consider whether controls are reachable from a seat, where solid backing belongs and how the door and glass affect movement. Make these decisions before closing the walls.","BA13 BA14"],"compare-fixed-price-and-cost-plus":["How material choices affect the budget","With a cost-plus arrangement, eligible project costs and the contractor fee are defined separately. If you purchase agreed materials directly, clarify who orders them, confirms compatibility and handles returns. Both approaches can work well with a clear scope and change process.","EC01 EC02 EC03 EC05"],"kitchen-budget-decisions":["Work backward from the finished kitchen","Before ordering cabinets or counters, plan appliance clearances, finish heights and the relationship between adjacent surfaces. Decisions about layout and material selection can then be made against the same scope.","PH01 PH05 EC05"],"kitchen-layout-and-storage-questions":["Make the small clearances count","Cabinet doors, appliance openings and adjacent trim need room to work together. Measure the items and openings first; then compare storage arrangements rather than choosing a cabinet style in isolation.","PH01 PH05"],"interior-door-trim-finish-carpentry":["What furniture-style joinery brings to trim","For a cherry-wood trim project, Andrew assembled the window casings on the bench using biscuits, glue and miter clamps, sanded the joints flush and installed each frame together. This approach helps create closely fitted corners.","PH06"],"prescott-remodeling-project-timeline":["Protect finished work as the job progresses","Andrew has described using protective floor coverings with a rigid overlay and cushioning vulnerable counters beneath plywood. Planning how trades move through a room helps reduce damage to surfaces that are already finished.","PH02 PH04"],"custom-cabinets-built-ins-prescott":["A fit that looks intentional","Walls, floors and openings can vary in an existing home. Planning for those variations through measured layouts, appropriate fillers and carefully fitted trim helps the built-in look like part of the room.","PH05"],"cabinet-refacing-vs-replacement-vs-custom":["Consider the surrounding finishes","The cabinet choice also affects reveals, transitions, countertop heights and nearby doors. Compare the finished arrangement before ordering parts or changing the layout.","PH01 PH05"],"concealed-home-office-workstation":["Plan backward from the finished workstation","Start with how the equipment will be used and serviced, then locate openings, doors and storage around those needs. The finished appearance is easier to achieve when the clearances are understood early.","PH01"],"garage-room-conversion-arizona":["Connect the new room to the old one","Plan finished floor elevations and adjoining transitions early. When the existing structure or services affect the desired layout, address the condition before choosing finishes.","PH01 PH03"],"deck-building-prescott-valley":["Plan the junction with the home","Think about how the new surface meets existing door thresholds, where water travels and how the supporting structure fits the design. The layout and materials should be coordinated before the finish is chosen.","PH01 PH07"],"wood-vs-composite-decking-prescott":["Plan for movement and compatibility","Wood responds to moisture changes, and other decking materials have their own movement characteristics. The selected product and compatible fastening system should be considered together.","PH07"],"seasonal-exterior-carpentry-maintenance":["Look for the reason a finish is failing","If a surface keeps deteriorating, examine water exposure, movement and underlying material conditions before deciding whether a repair or replacement is appropriate.","PH03 PH07"],"remodeling-contractors-near-me-prescott":["Ask how the work is planned","A useful project discussion should cover the finished result, existing conditions and the order in which trades will work. Ask for examples of how the contractor protects finishes and handles discoveries during construction.","PH01 PH02 PH04"],"hoa-architectural-approval-vs-permit":["Keep design decisions connected to the written scope","Plan the proposed finished layout, materials and visible changes before committing to an order. Record any changes to the scope after reviewing the applicable approvals.","PH01 EC05"],"prescott-permit-questions-homeowners":["Describe the concealed work as well as the finishes","A new shower or converted room may involve framing, drainage or utility changes that are not visible when the project is complete. Describe the actual work to the relevant authority before treating the scope as settled.","PH03 BA01 EC05"]};
function serviceFor(a){
 const slug=a.slug;
 if(slug.includes('aging-in-place'))return ['/accessible-aging-in-place-remodeling','Accessible remodeling'];
 if(slug.includes('shower'))return ['/shower-conversions','Tub-to-shower conversions'];
 if(slug.includes('deck')||slug.includes('exterior'))return ['/deck-building-outdoor-carpentry','Decks and outdoor carpentry'];
 if(slug.includes('cabinet')||slug.includes('home-office'))return ['/custom-cabinetry','Custom cabinetry and built-ins'];
 if(slug.includes('kitchen'))return ['/kitchen-remodeling','Kitchen remodeling'];
 if(slug.includes('bathroom'))return ['/bathroom-remodeling','Bathroom remodeling'];
 if(slug.includes('garage'))return ['/room-conversions','Room and garage conversions'];
 if(slug.includes('door')||slug.includes('trim'))return ['/finish-carpentry','Finish carpentry'];
 return ['/process','Our remodeling process'];
}
function articleNext(a,link){
 const [path,label]=serviceFor(a);
 const plan=a.slug.includes('budget')||a.slug.includes('cost-plus')?['/estimate','Explore budget ranges']:['/start-here','Create a project checklist'];
 return '<section class="site-cta article-next" aria-label="Next steps"><h2>Ready to plan your own project?</h2><p>Explore <a href="'+link(path)+'">'+escapeHtml(label.toLowerCase())+'</a> or <a href="'+link(plan[0])+'">'+escapeHtml(plan[1].toLowerCase())+'</a> before you get started.</p><a class="site-button primary" href="'+link('/schedule')+'">Get a free on-site estimate</a></section>';
}
const cta=link=>'<section class="site-cta"><h2>Have a project in mind?</h2><p>Find a starting point with <a href="'+link('/start-here')+'">our planning checklist</a>, or discuss your home with Andrew.</p><a class="site-button primary" href="'+link('/schedule')+'">Get a free on-site estimate</a></section>';
function noteFor(a){
 const n=craftsmanshipNotes[a.slug];return n?'<section class="article-craftsmanship"><h2>'+escapeHtml(n[0])+'</h2><p>'+escapeHtml(n[1])+'</p></section>':'';
}
const groups=[
 ['Bathrooms and accessibility',a=>/bathroom|shower|aging-in-place/.test(a.slug)],
 ['Kitchens, cabinetry and interior spaces',a=>/kitchen|cabinet|home-office|garage|door|trim/.test(a.slug)],
 ['Decks and exterior maintenance',a=>/deck|exterior/.test(a.slug)],
 ['Costs, permits and planning',a=>true]
];
function articleGroups(link){
 const used=new Set();
 return groups.map(([title,match],i)=>{
  const selected=articles.filter(a=>!used.has(a.slug)&&match(a));selected.forEach(a=>used.add(a.slug));
  return '<section class="site-section knowledge-topic" id="knowledge-topic-'+i+'"><h2>'+escapeHtml(title)+'</h2><div class="blog-card-grid">'+selected.map(a=>'<article class="site-card blog-card"><h3>'+escapeHtml(a.title)+'</h3><p>'+escapeHtml(a.excerpt)+'</p><a href="'+link('/blog/'+a.slug)+'" aria-label="Read '+escapeHtml(a.title)+'">Read guide</a></article>').join('')+'</div></section>';
 }).join('');
}
export function articlePages(link){
 const entries=Object.fromEntries(articles.map(a=>{
  const path='/blog/'+a.slug;
  const page=()=>({title:a.title+' | Prescott’s Best Construction',description:a.excerpt,
   kind:'blog',published:a.date,modified:craftsmanshipNotes[a.slug]?'2026-12-05':a.date,headline:a.title,
   body:'<header class="site-pagehead article-header"><span class="kicker">'+escapeHtml(a.category)+'</span><h1>'+escapeHtml(a.title)+'</h1><p class="lede">'+escapeHtml(a.excerpt)+'</p><p class="micro">Published '+a.date+' · Homeowner information only. Check current local requirements and obtain a property-specific assessment.</p></header>'+
   '<article class="site-section site-article blog-article">'+a.sections.map(([h,text])=>'<section><h2>'+escapeHtml(h)+'</h2><p>'+escapeHtml(text)+'</p></section>').join('')+noteFor(a)+
   '<section class="resource-links"><h2>Sources and places to check</h2><ul>'+a.links.map(([label,url])=>'<li><a rel="noopener noreferrer" target="_blank" href="'+escapeHtml(url)+'">'+escapeHtml(label)+'</a></li>').join('')+'</ul></section></article>'+articleNext(a,link)});
  return [path,page];
 }));
 entries['/blog']=()=>({title:'Remodeling Knowledge Center | Prescott’s Best Construction',
  description:'Practical homeowner articles about bathrooms, kitchens, permits, pricing and planning in the greater Prescott area.',
  body:'<div class="site-pagehead"><span class="kicker">HOMEOWNER KNOWLEDGE CENTER</span><h1>Remodeling guides for Prescott-area homeowners</h1><p class="lede">Find practical answers before you choose materials, compare estimates or start a remodel.</p><nav class="knowledge-topics" aria-label="Browse guide topics">'+groups.map(([title],i)=>'<a href="#knowledge-topic-'+i+'">'+escapeHtml(title)+'</a>').join('')+'<a href="#knowledge-planning">Remodeling guides</a><a href="#knowledge-resilience">Home protection</a>'+'</nav></div>'+
  articleGroups(link)+'<section class="site-section knowledge-topic" id="knowledge-planning"><h2>Remodeling guides</h2><div class="blog-card-grid">'+[['How to plan a bathroom remodel','/guides/how-to-plan-a-bathroom-remodel','Start with layout, measurements and materials.'],['Fixed price or cost-plus?','/guides/fixed-price-vs-cost-plus','Understand how construction pricing works.'],['Prescott-area remodeling permits','/guides/prescott-remodeling-permits','Find the right local authority before work begins.'],['Hiring a remodeling contractor','/resources/hiring-a-remodeling-contractor','Questions to ask before you hire.']].map(([title,path,copy])=>'<article class="site-card blog-card"><h3>'+title+'</h3><p>'+copy+'</p><a href="'+link(path)+'">Read guide</a></article>').join('')+'</div></section>'+
  '<section class="site-section knowledge-topic" id="knowledge-resilience"><h2>Home protection and recovery</h2><div class="blog-card-grid"><article class="site-card blog-card"><h3>Storm and flood recovery</h3><p>Safety, damage documentation and insurance questions.</p><a href="'+link('/storm-flood-damage-prescott')+'">Read the recovery guide</a></article><article class="site-card blog-card"><h3>Wildfire home readiness</h3><p>What to consider when planning exterior improvements.</p><a href="'+link('/wildfire-home-readiness')+'">Explore wildfire home readiness</a></article></div></section>'+cta(link)});
 return entries;
}
