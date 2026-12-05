import {extraPages} from './extra-pages.mjs';
import {serviceEditorial} from './editorial-voice.mjs';
import {serviceConversionSection,conversionPilotPaths,serviceEstimatePath} from './service-conversion.mjs';
import {serviceDepth} from './service-depth.mjs';
import {serviceBudgetContent} from './service-budget-content.mjs';
import {conceptMediaFigure,conceptSectionForService,conceptImageObjectsForPage} from './remodeling-concept-media.mjs';
import {cityPaths,cityLinks,cityPage,cityDirectory} from './city-pages.mjs';
import {jandjPath,jandjProjectPage,jandjTeaser} from './jandj-project.mjs';
import {accessibleRemodelingPage,prescottPermitGuidePage,crystalCreekCaseStudyPage,projectsIndexPage} from './restored-homeowner-pages.mjs';
import {windowCasingCaseStudyPage} from './instagram-project-proof.mjs';
import {realProjectGalleryPage,realProjectVideoPage,realProjectsHomeSection,realProjectsDirectorySection,realProjectServiceSection,realGalleryAssetNames} from './real-project-gallery.mjs';
import {installationHomeSection,installationProcessSection,installationServiceSection} from './installation-standards.mjs';
import {guidePage} from './guide-page.mjs';
import {articlePages,articles} from './articles.mjs';
import {holidayPages} from './holiday-pages.mjs';
import {holidayImages} from './holiday-assets.mjs';
import {visualExplorerSection,visualExplorersForService,visualImageObjectsForPage,visualQuickLinks} from './visual-catalog.mjs';
import {previewCopy,previewPromo,previewSteps,previewHubPage} from './visual-preview-copy.mjs';
import {inspirationPanel,inspirationSummary} from './inspiration-view.mjs';
import {designCenterNav} from './design-center-nav.mjs';
import {brandFilm,brandFilmForPath,brandFilmJsonLd} from './brand-films.mjs';
import {voiceGuideForPath} from './voice-guides.mjs';
import {wildfirePages} from './wildfire-page.mjs';
import {stormPages} from './storm-page.mjs';
import {conceptCardImage,conceptServiceImage,conceptHero,conceptEditorialImage} from './imagery.mjs';
// Search-friendly server-rendered preview pages. All pages stay noindex until owner approves canonical domain.
const base='/remodeling-preview';
const root='Prescott’s Best Construction';
const contact='andrew@prescottsbestconstruction.com';
const maps='https://www.google.com/maps/search/?api=1&query=Prescotts+Best+Construction&query_place_id=ChIJuVpyA3ojLYcRZ4nEjfpJBIU';
// Independently opened this verified Place ID in Google Maps (owner profile, 2026-11-18).
const mapsIdentity='https://www.google.com/maps/place/?q=place_id:ChIJuVpyA3ojLYcRZ4nEjfpJBIU';
const link=(p)=>base+(p==='/'?'':p);
const services=[
 {path:'/bathroom-remodeling',name:'Bathroom remodeling',desc:'Refresh finishes or plan a complete bathroom renovation, with practical options for layout, surfaces, showers and accessibility.',icon:'BATH',title:'Bathroom Remodeling in Prescott & Prescott Valley',detail:'Bathroom projects often begin with a problem: damaged surfaces, awkward storage, a dated shower or a layout that no longer works. We help homeowners define what should stay, what should change and where the major cost and scheduling questions are. A site visit can confirm whether plumbing, ventilation, waterproofing or electrical work changes the plan.'},
 {path:'/kitchen-remodeling',name:'Kitchen remodeling',desc:'Cabinetry, counters, flooring, fixtures and carefully scoped kitchen improvements.',icon:'KITCHEN',title:'Kitchen Remodeling in Prescott Valley & Prescott',detail:'A kitchen project may be a refresh of cabinets and surfaces or a larger coordinated remodel. The difference has a significant effect on trade work, temporary kitchen use, lead times and contingency. Our first step is to understand your goals, evaluate the current layout and explain the decisions that affect the budget.'},
 {path:'/shower-conversions',name:'Showers & bath conversions',desc:'Replace an unused bathtub with a walk-in shower designed around how you move, bathe and care for your home. We’ll assess the floor, drain and layout before recommending the right entry.',icon:'SHOWER',title:'Tub-to-Shower Conversions in Prescott & Prescott Valley',detail:'Replacing a tub with a shower changes more than appearance. Accessibility, drainage, waterproofing, tile, wall conditions, ventilation and fixture selection all matter. We can discuss thresholds, grab-bar backing and practical maintenance preferences, with final construction details confirmed during a visit.'},
 {path:'/room-conversions',name:'Room & garage conversions',desc:'Explore turning existing square footage into usable finished interior space, subject to local requirements.',icon:'SPACE',title:'Room and Garage Conversions in Prescott & Prescott Valley',detail:'Converting space often raises questions about permits, insulation, egress, electrical work and the use that is legally allowed. We start with the proposed use and site conditions before discussing finishes or pricing. We do not promise an existing garage can become living space without local review.'},
 {path:'/finish-carpentry',name:'Finish carpentry',desc:'Doors, trim, baseboards and detailed interior finishes done with attention to the surrounding home.',icon:'DETAIL',title:'Finish Carpentry in Prescott & Prescott Valley',detail:'Well-executed trim, doors and finish details can make an entire room feel complete. We discuss material choices, transitions, surface condition, protection and the desired finish. Have a door, trim or finish project in mind? Tell us what needs attention and we will let you know whether it fits our schedule.'}
];
// Focused local service inquiries, with project-specific licensing and permit review.
services.push(
 {path:'/custom-cabinetry',name:'Custom cabinetry & built-ins',desc:'Purpose-designed cabinets, concealed workstations, shelving and storage tailored to your room.',icon:'BUILT-IN',title:'Custom Cabinetry and Built-Ins in Prescott & Prescott Valley',detail:'Plan cabinets around the way you actually use your space: real equipment dimensions, working height, corner turns, existing furniture, opening doors, knee room, lighting and pull-out storage. We compare material and hardware options and develop measured drawings before final fabrication. Reach out about offices, hobby rooms, kitchens, room-specific built-ins and trim coordination.'},
 {path:'/deck-building-outdoor-carpentry',name:'Decks & outdoor carpentry',desc:'Discuss deck planning, stairs, exterior trim, material choices and outdoor living improvements.',icon:'DECK',title:'Deck Building and Outdoor Carpentry in Prescott & Prescott Valley',detail:'A deck starts with a usable layout, but footings, framing, attachments, stairs, railings, drainage, material selection and approvals determine whether the design is practical. We can discuss your outdoor project and assess whether its construction is within our license classification and current scope before offering a proposal. Permits, HOA review and structural design are confirmed for the actual site.'}
);
const guides=[
 {path:'/guides/how-to-plan-a-bathroom-remodel',name:'How to plan your bathroom remodel',desc:'A homeowner-friendly checklist covering goals, measurements, finish selections and trade questions.',body:'Start with what must change and what should stay. Take photographs of the room, note whether a single bathroom must remain available during construction, and list the fixtures you use every day. Decide if your main priority is durability, accessibility, storage or appearance. Keep a contingency for concealed damage. Before purchasing fixtures, verify dimensions and compatibility with the existing plumbing and structure. A contractor’s site assessment is needed before the final scope and price can be confirmed.'},
 {path:'/guides/fixed-price-vs-cost-plus',name:'Fixed price versus cost plus',desc:'Understand defined-scope pricing, open-book actual costs, allowances and change orders.',body:'A fixed-price agreement normally defines work and a price for that defined work. Changes, hidden conditions and exclusions can still affect the final contract. Cost-plus generally uses agreed allowable actual costs plus a disclosed fee, so the customer can see documented spending but does not automatically have a guaranteed maximum. Ask what costs are included, how the fee is calculated, whether tax and permits are separate, how allowances work and whether a contingency is a reserve or a charge. Always review the exact written agreement rather than choosing based on a website example.'},
 {path:'/guides/prescott-remodeling-permits',name:'Remodeling permits in Prescott and Prescott Valley',desc:'How to identify the correct jurisdiction and prepare permit questions before work.',body:'Permit rules depend on the property’s jurisdiction and the actual scope, not simply the mailing address. Plumbing, electrical, structural, egress and occupancy changes can require different reviews. Before construction, confirm the municipal or county authority, the project description and who is responsible for submitting applications. Ask for a documented permit determination where the scope is uncertain. Visit the official City of Prescott, Town of Prescott Valley or Yavapai County permitting resources for current requirements; a blog post is not a permit decision.'}
];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const button=(text,target,cls='primary')=>'<a class="site-button '+cls+'" href="'+link(target)+'">'+esc(text)+'</a>';
const priceLink=button('Explore a budget range','/estimate','outline');
const projectLink=button('Explore our project stories','/projects','outline');
const consultLink=button('Get a free on-site estimate','/schedule','primary');
const aiLink=button('Ask the optional AI Project Guide','/project-guide','outline');
const reviewLink='<a href="'+maps+'" target="_blank" rel="noopener noreferrer">Read customer reviews directly on Google Maps</a>';
const logo='<img class="site-logo" src="/site-assets/pbc-logo.webp" alt="Prescott’s Best Construction badge — remodel and finish carpentry" width="120" height="85"/>';
const trust='<div class="trust-line"><span>Prescott Valley & the greater Prescott area</span><span>Arizona ROC #343141 · <a href="https://roc.az.gov/contractor-search" target="_blank" rel="noopener">Verify license</a></span><a href="'+maps+'" target="_blank" rel="noopener noreferrer" aria-label="Read Google reviews, rated 4.8 out of 5 from 17 reviews as of November 2026">★ 4.8/5 on Google · 17 reviews <small>(Nov 2026)</small></a></div>';
const navLinks=[['/bathroom-remodeling','Bathrooms'],['/kitchen-remodeling','Kitchens'],['/holiday-lighting','Holiday Lighting'],['/projects','Our Projects'],['/about','About'],['/process','Our Process'],['/schedule','Get an Estimate']];
const navEntries=navLinks.map(([href,label])=>'<a href="'+link(href)+'">'+label+'</a>').join('');
const serviceNav=[['/holiday-lighting','Holiday Lighting'],['/bathroom-remodeling','Bathroom Remodeling'],['/kitchen-remodeling','Kitchen Remodeling'],['/shower-conversions','Tub-to-Shower Conversions'],['/accessible-aging-in-place-remodeling','Accessible Remodeling'],['/custom-cabinetry','Custom Cabinetry'],['/finish-carpentry','Finish Carpentry'],['/room-conversions','Room & Garage Conversions'],['/deck-building-outdoor-carpentry','Decks & Outdoor Carpentry'],['/concierge','Home Concierge']];
const planningNav=[['/projects','Our Projects'],['/process','Our Process'],['/estimate','Budget Explorer'],['/visual-design-preview','Design Inspiration'],['/blog','Knowledge Center'],['/service-areas','Service Areas'],['/about','About Us']];
const navGroup=(heading,entries)=>'<div class="menu-group"><strong>'+heading+'</strong>'+entries.map(([href,label])=>'<a href="'+link(href)+'">'+esc(label)+'</a>').join('')+'</div>';
const mobileEntries=navGroup('Services',serviceNav)+navGroup('Plan your project',planningNav)+'<a class="menu-estimate" href="'+link('/schedule')+'">Get a free on-site estimate</a>';
function cards(rows,key='service'){
 return '<div class="site-card-grid">'+rows.map(s=>'<article class="site-card">'+(key==='service'?(conceptCardImage(s.path)||'<div class="site-card-icon">'+esc(s.icon||'STEP')+'</div>'):'<div class="site-card-icon">GUIDE</div>')+'<div class="site-card-body"><h3>'+esc(s.name)+'</h3><p>'+esc(s.desc)+'</p><a href="'+link(s.path)+'">Explore '+esc(s.name.toLowerCase())+' <span aria-hidden="true">→</span></a></div></article>').join('')+'</div>';
}
function faq(rows){return '<div class="faqs">'+rows.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('')+'</div>'}
const call='<a href="tel:+19283500940" class="text-link">Call (928) 350-0940</a>';
function home(){
 return {title:'Prescott Valley Kitchen & Bathroom Remodeling | Prescott’s Best',description:'Remodel your kitchen or bathroom with Andrew and the team at Prescott’s Best Construction. Explore our projects and get a free on-site estimate in Prescott Valley or Prescott.',body:
 '<section class="site-hero concept-hero commercial-hero cinema-hero cinema-home" aria-labelledby="home-hero-heading">'+
 '<div class="cinema-scene">'+brandFilm('home',{hero:true})+'<div class="cinema-vignette" aria-hidden="true"></div>'+
 '<div class="cinema-message" aria-hidden="true"><span>LOCAL CRAFTSMANSHIP · PRESCOTT AREA</span><strong>Made for the way you live.</strong></div></div>'+
 '<div class="hero-copy cinema-copy"><div class="cinema-editorial"><span class="kicker">HANDS-ON REMODELING IN PRESCOTT VALLEY</span>'+
 '<h1 id="home-hero-heading">Bathroom and kitchen remodeling, built around your home.</h1>'+
 '<p>From walk-in showers and kitchen updates to custom cabinetry and detailed finish carpentry, Andrew and the team help Prescott-area homeowners turn ideas into practical, well-planned improvements. Free on-site estimates include visiting your property, hearing your ideas and evaluating the space.</p></div>'+
 '<div class="cinema-actions"><div class="site-actions">'+consultLink+projectLink+'</div>'+
 '<p class="cinema-secondary">Prefer to plan first? <a href="'+link('/estimate')+'">Explore budget ranges</a>. You can also '+call+'.</p><p class="hero-seasonal-link"><a href="'+link('/holiday-lighting')+'">Holiday lighting installation</a> · <a href="'+link('/holiday-lighting/design')+'">Explore lighting designs</a></p></div></div></section>'+
 trust+
 '<section class="site-section home-trust-proof" aria-label="Remodeling projects and customer reviews"><div class="home-trust-proof-copy"><span class="kicker">OUR WORK · CUSTOMER REVIEWS</span><h2>See the work. Know who you’re hiring.</h2><p>Explore the Crystal Creek accessible-remodeling project and discover how Andrew approaches the details behind a beautiful, usable space. Then read independent feedback from local customers on Google.</p><div class="site-actions"><a class="site-button primary" href="'+link('/projects/crystal-creek-accessible-remodel')+'">Explore the Crystal Creek remodel</a><a class="site-button outline" href="'+link('/projects/precision-window-casings#pbc-project-reel-casings')+'">Watch Andrew at the workbench</a><a class="site-button outline" href="'+link('/projects')+'">Browse project stories</a><a class="site-button outline" href="'+maps+'" target="_blank" rel="noopener noreferrer">Read Google reviews</a></div></div><div class="home-trust-proof-note"><strong>Built around trust</strong><p>AZ ROC #343141 · owner-led, hands-on remodeling · written scope and project-specific planning.</p><p><a href="https://roc.az.gov/contractor-search" target="_blank" rel="noopener noreferrer">Verify our Arizona contractor license</a></p><p><a href="'+link('/process')+'">See how estimates, project options and written proposals work</a></p></div></section>'+
  '<section id="services" class="site-section"><div class="section-heading"><span class="kicker">HOW CAN WE HELP?</span><h2>Remodeling services tailored to your home</h2><p>Choose a starting point. We help clarify scope, timing and what may affect the cost.</p></div>'+cards(services)+'</section>'+
  jandjTeaser(link)+realProjectsHomeSection(link)+cityLinks(link)+
  installationHomeSection(link)+
 '<section class="site-section accessible-home-feature"><div><span class="kicker">REMODEL FOR COMFORT AND EASE</span><h2>A bathroom that feels easier to use.</h2><p>From a lower shower entry to practical support, comfortable lighting and storage you can reach, thoughtful changes can help a home work better for the people living in it.</p><a class="site-button primary" href="'+link('/accessible-aging-in-place-remodeling')+'">Explore accessible remodeling</a></div>'+conceptMediaFigure('access-shower-wide')+'</section>'+
 '<section class="site-section process-home-teaser"><div><span class="kicker">FREE ON-SITE ESTIMATES</span><h2>We measure, listen, design and explain the numbers.</h2><p>There is no charge for an on-site estimate. We come to your home, listen to your ideas and assess the measurements, materials and details that matter. You should understand the choices and the written scope before work begins.</p><a class="site-button outline" href="'+link('/process')+'">See our full remodeling process</a></div><figure class="process-home-preview"><img src="/site-assets/process/consultation-measurements.webp" width="1672" height="941" loading="lazy" alt="Design illustration of a contractor measuring a custom sewing room while homeowners discuss the design"></figure></section>'+
 previewPromo(link,{heading:previewCopy.homeHeading,copy:previewCopy.homeBody})+
 '<section class="site-band"><div><span class="kicker">PLAN WITH CONFIDENCE</span><h2>Have a project in mind but no idea what it could cost?</h2><p>Explore a practical budget range and see how fixed-price and cost-plus projects differ. We’ll refine your numbers after discussing the space, materials and scope.</p></div>'+priceLink+'</section>'+
 '<section class="site-section"><div class="section-heading"><span class="kicker">LEARN BEFORE YOU START</span><h2>Helpful answers for local homeowners</h2><p>Useful preparation is more important than pushing for a quick commitment.</p></div>'+cards(guides,'guide')+'<p class="resource-more"><a class="site-button outline" href="'+link('/blog')+'">Browse the Knowledge Center</a></p></section>'+
 '<section class="site-section home-next-steps"><div class="section-heading"><span class="kicker">SIMPLE NEXT STEPS</span><h2>A clear path from first question to written scope</h2><p>Tell us what you want to improve, talk through the space and priorities, then review next steps before any work is agreed.</p></div><div class="home-steps"><div><strong>1 · Reach out</strong><p>A short request is enough. Add photos only if they help.</p></div><div><strong>2 · Discuss your space</strong><p>We review your goals and coordinate a free on-site visit for projects that fit our services.</p></div><div><strong>3 · Review the plan</strong><p>Measurements, material options and a written scope shape your proposal.</p></div></div><div class="site-actions"><a class="site-button primary" href="'+link('/schedule')+'">Tell us about your project</a></div></section>'+
 '<section class="site-band"><div><span class="kicker">ALSO AVAILABLE · SEASONAL</span><h2>Holiday lighting without climbing ladders.</h2><p>Holiday lighting packages start at $899. Choose a classic roofline, add entry and landscape accents, and preview the look on your own home before requesting a quote.</p><p>'+linkText('Explore holiday lighting','/holiday-lighting')+' · '+linkText('Design lights on a house photo','/holiday-lighting/design')+'</p></div><a class="site-button outline" href="'+link('/holiday-lighting')+'">Explore holiday lights</a></section>'+
 '<section class="site-band"><div><span class="kicker">A PERSONAL APPROACH</span><h2>Experienced hands for projects big and small.</h2><p>Meet the people behind the work and see what to expect from the first conversation.</p><p>'+linkText('Meet Prescott’s Best','/about')+' · '+linkText('Smaller project concierge','/concierge')+'</p></div><a class="site-button outline" href="'+link('/projects')+'">See project media</a></section>'+
 '<section class="site-cta"><h2>Start with a free on-site estimate.</h2><p>Tell us what you have in mind. We can visit, walk through your ideas and prepare an estimate without charging for the consultation.</p><div class="site-actions">'+consultLink+'</div></section>'};
}
const relatedServiceGuides={
 '/custom-cabinetry':['custom-cabinets-built-ins-prescott','cabinet-refacing-vs-replacement-vs-custom','concealed-home-office-workstation'],
 '/deck-building-outdoor-carpentry':['deck-building-prescott-valley','wood-vs-composite-decking-prescott','seasonal-exterior-carpentry-maintenance'],
 '/bathroom-remodeling':['aging-in-place-bathroom-remodel','walk-in-shower-conversion-guide','bathroom-remodel-planning-checklist'],
 '/kitchen-remodeling':['kitchen-layout-and-storage-questions','cabinet-refacing-vs-replacement-vs-custom','kitchen-budget-decisions'],
 '/shower-conversions':['walk-in-shower-conversion-guide','aging-in-place-bathroom-remodel'],
 '/room-conversions':['garage-room-conversion-arizona','concealed-home-office-workstation'],
 '/finish-carpentry':['interior-door-trim-finish-carpentry','custom-cabinets-built-ins-prescott']
};
function serviceGuideList(path){
 const wanted=relatedServiceGuides[path]||[];
 const matches=wanted.map(slug=>articles.find(a=>a.slug===slug)).filter(Boolean);
 return '<section class="site-section"><h2>Plan this kind of project</h2><p>Detailed homeowner guides can help you ask better questions before requesting an estimate.</p><ul class="service-related-guides">'+matches.map(a=>'<li><a href="'+link('/blog/'+a.slug)+'">'+esc(a.title)+'</a></li>').join('')+'</ul></section>';
}
const serviceSearchDescriptions={
 '/shower-conversions':'Replace your tub with a walk-in shower in Prescott or Prescott Valley. Explore custom tile, low-entry and curbless options. Get a free on-site estimate.',
 '/bathroom-remodeling':'Bathroom renovations, walk-in showers, tile and accessible layouts in Prescott and Prescott Valley. Explore our projects and request a free on-site estimate.',
 '/kitchen-remodeling':'Plan your kitchen remodel in Prescott Valley or Prescott with custom cabinetry, countertops, flooring and layout options. Get a free on-site estimate.',
 '/finish-carpentry':'Custom trim, doors, baseboards and detailed finish carpentry in Prescott and Prescott Valley. Explore Andrew’s craftsmanship and request a free on-site estimate.'
};
function serviceVisualOptions(path){
 const items=visualExplorersForService(path);
 if(items.length<3)return items.map(config=>visualExplorerSection(config,link)).join('');
 return visualExplorerSection(items[0],link)+'<details class="service-design-options"><summary>Explore more finishes, materials and hardware</summary>'+visualQuickLinks(path)+items.slice(1).map(config=>visualExplorerSection(config,link)).join('')+'</details>';
}
function service(s){
 const heroImage=conceptServiceImage(s.path)||'<aside class="service-concept-text"><span class="kicker">YOUR PROJECT, YOUR SPACE</span><strong>Made for how you live.</strong><p>Discuss the dimensions, materials, function and approvals with a local contractor before settling on a design.</p></aside>';
 return {title:s.title+' | Prescott’s Best Construction',description:serviceSearchDescriptions[s.path]||s.desc+' Serving Prescott Valley and the greater Prescott area.',body:
 '<div class="site-pagehead service-pagehead"><div class="service-pagehead-copy"><span class="kicker">LOCAL RESIDENTIAL REMODELING</span><h1>'+esc(s.title)+'</h1><p class="lede">'+esc(s.desc)+'</p>'+(conversionPilotPaths.includes(s.path)?'<div class="site-actions">'+button('Get a free on-site estimate',serviceEstimatePath(s.path))+'</div>':'')+'</div>'+heroImage+'</div>'+
 serviceConversionSection(s.path,link,maps)+
 '<section class="site-section site-detail"><div><h2>What could change in your home?</h2><p>'+esc(serviceEditorial(s.path).approach)+'</p><p>'+esc(s.detail)+'</p></div></section>'+
 serviceBudgetContent(s.path,link)+
 serviceDepth(s.path)+
 realProjectServiceSection(s.path,link)+
 installationServiceSection(s.path,link)+
 (['/bathroom-remodeling','/shower-conversions'].includes(s.path)?'<section class="site-section real-project-teaser"><span class="kicker">SHOWER CRAFTSMANSHIP · CRYSTAL CREEK</span><h2>See what goes into the shower before the glass goes on.</h2><p>Original project footage shows preparation, waterproofing and tile details. Explore the project story and see the shower take shape.</p><a class="site-button outline" href="'+link('/projects/crystal-creek-accessible-remodel')+'">Explore the Crystal Creek project</a></section>':'')+
 (s.path==='/finish-carpentry'?'<section class="site-section real-project-teaser"><span class="kicker">FROM OUR WORKSHOP</span><h2>See how our window casings come together.</h2><p>Andrew measures, lays out and joins the trim before installation. Explore the original footage and the craftsmanship behind a finished opening.</p><a class="site-button outline" href="'+link('/projects/precision-window-casings')+'">View the precision-casing project</a></section>':'')+
 conceptSectionForService(s.path)+
 serviceVisualOptions(s.path)+
 previewPromo(link,{compact:true,project:({ '/bathroom-remodeling':'Bathroom remodeling','/kitchen-remodeling':'Kitchen remodeling', '/shower-conversions':'Shower or bath conversion','/room-conversions':'Room or garage conversion', '/finish-carpentry':'Finish carpentry','/custom-cabinetry':'Custom cabinetry and built-ins', '/deck-building-outdoor-carpentry':'Deck or outdoor carpentry'})[s.path]})+
 serviceGuideList(s.path)+'<section class="site-section"><h2>Questions homeowners often ask</h2>'+faq(serviceEditorial(s.path).faqs)+'</section><section class="site-cta"><h2>Tell us what you want to change.</h2><p>Free on-site estimates are available for remodeling projects we serve in Prescott Valley, Prescott and nearby communities.</p>'+button('Get a free on-site estimate',serviceEstimatePath(s.path))+'</section>'};
}
function guide(g){
 return {title:g.name+' | Prescott Remodeling Resource Center',description:g.desc,body:
 '<div class="site-pagehead"><span class="kicker">PRESCOTT REMODELING RESOURCE CENTER</span><h1>'+esc(g.name)+'</h1><p class="lede">'+esc(g.desc)+'</p><p class="micro">Last reviewed November 2026 · General information, not project-specific permit or pricing advice.</p></div>'+
 '<article class="site-section site-article"><h2>A practical starting point</h2><p>'+esc(g.body)+'</p><p>If you have questions about a particular property, start with the current official jurisdiction requirements and an on-site evaluation.</p><div class="resource-links"><a href="https://roc.az.gov/" target="_blank" rel="noopener">Arizona Registrar of Contractors</a><a href="https://www.prescott-az.gov/" target="_blank" rel="noopener">City of Prescott</a><a href="https://prescottvalley-az.gov/" target="_blank" rel="noopener">Town of Prescott Valley</a></div></article>'+
 '<section class="site-cta"><h2>Need help with your own project?</h2>'+priceLink+aiLink+consultLink+'</section>'};
}
function estimator(){
 return {title:'Remodeling Budget Explorer | Prescott Valley & Prescott',description:'Explore remodeling budget ranges for kitchens, bathrooms and room conversions. No email or account is needed to get started.',body:
 '<div class="site-pagehead"><span class="kicker">PLAN YOUR PROJECT</span><h1>Understand a possible remodeling budget.</h1><p class="lede">Choose a few simple details. See an example range and compare what fixed-price and cost-plus agreements mean. No sign-in or phone number required.</p></div>'+
 '<div class="preview-warning"><strong>Useful starting numbers:</strong> Get an initial budget range based on your project type, size and finishes. We refine the estimate after discussing measurements, material choices and site conditions.</div>'+
 '<section class="site-section estimator-wrap"><form id="budget-form" class="budget-form"><h2>Four easy questions</h2>'+
 '<label for="project">1. What would you like to remodel?</label><select id="project" name="project" required><option value="bath-full" selected>Full bathroom remodel (sample)</option>'+
 services.filter(s=>['/bathroom-remodeling','/kitchen-remodeling','/shower-conversions','/room-conversions'].includes(s.path)).map(s=>'<option value="'+(s.path==='/bathroom-remodeling'?'bath-full':s.path==='/kitchen-remodeling'?'kitchen-full':s.path==='/shower-conversions'?'shower':'conversion')+'">'+esc(s.name)+'</option>').join('')+
 '<option value="bath-refresh">Bathroom refresh</option><option value="kitchen-refresh">Kitchen refresh</option><option value="carpentry">Finish carpentry</option></select>'+
 '<label for="size">2. How big is the project area?</label><select id="size" name="size"><option value="small">Small</option><option value="medium" selected>Average</option><option value="large">Large</option></select>'+
 '<label for="finish">3. What level of finishes do you prefer?</label><select id="finish" name="finish"><option value="practical">Practical / budget-conscious</option><option value="standard" selected>Everyday midrange</option><option value="premium">Premium finishes</option></select>'+
 '<label for="condition">4. Will walls, plumbing or layouts change?</label><select id="condition" name="condition"><option value="straightforward">Mostly keep existing layout</option><option value="complex">Significant changes / uncertain conditions</option></select>'+
 '<button class="site-button primary" type="submit">Show example budget range</button></form>'+
 '<div class="budget-result" id="budget-result" aria-live="polite"><span class="kicker">SAMPLE BEFORE YOU START</span><h2>Full bathroom remodel — average size, standard finishes</h2><strong class="budget-sample-range">$16,100 – $43,800</strong><p>A model-based total project range for a typical starting configuration. Change the four questions to see your own ballpark and compare the pricing approaches. Actual contractor bids may differ.</p></div></section>'+
 previewPromo(link,{compact:true,heading:previewCopy.estimateHeading,copy:previewCopy.estimateBody})+
 '<section class="site-section"><h2>What is the difference?</h2><div class="two-cards"><div class="site-card"><h3>Fixed price</h3><p>A defined amount for a defined scope. Clarify exclusions, hidden conditions, and written change orders.</p></div><div class="site-card"><h3>Cost plus</h3><p>Actual allowable costs plus an agreed fee. The final amount varies; ask how costs, contingency and approvals are documented.</p></div></div></section>'+
 '<section class="site-cta"><h2>Want a number based on your actual home?</h2><p>We can discuss the scope, timing and site conditions.</p>'+consultLink+'</section>'};
}
const inquiryForm='<div id="lead-unavailable" class="site-callout" role="status" hidden><h3>Need another way to reach us?</h3><p>The online form is unavailable right now. <a href="tel:+19283500940">Call (928) 350-0940</a> or <a href="mailto:andrew@prescottsbestconstruction.com">email your project details</a>. Nothing in this form has been sent yet.</p></div><noscript><div class="site-callout"><p>To contact us without JavaScript, <a href="tel:+19283500940">call (928) 350-0940</a> or <a href="mailto:andrew@prescottsbestconstruction.com">email our team</a>.</p></div></noscript><form id="inquiry-form" class="inquiry-form"><label for="lead-name">Your name</label><input id="lead-name" name="name" required autocomplete="name" maxlength="120"/>'+
 '<label for="lead-email">Your email (so we can reply)</label><input type="email" id="lead-email" name="email" required autocomplete="email" maxlength="180"/>'+
 '<label for="lead-phone">Phone (optional, if you prefer a call)</label><input type="tel" id="lead-phone" name="phone" autocomplete="tel" maxlength="35"/>'+
 '<label for="lead-project">What type of project?</label><select name="project" id="lead-project" required><option value="">Choose a project</option><option>Bathroom remodeling</option><option>Kitchen remodeling</option><option>Shower or bath conversion</option><option>Room or garage conversion</option><option>Finish carpentry</option><option>Custom cabinetry and built-ins</option><option>Deck or outdoor carpentry</option><option>Other residential remodeling</option><option>Holiday lighting design and installation</option><option>Storm or flood damage reconstruction</option></select>'+
 '<details class="lead-extras"><summary>Add location or design preferences (optional)</summary><label for="lead-area">Where is the project? (optional)</label><select name="area" id="lead-area"><option value="">Prefer not to say / unsure</option><option>Prescott</option><option>Prescott Valley</option><option>Chino Valley</option><option>Dewey-Humboldt</option><option>Mayer or Cordes Lakes</option><option>Other Yavapai County</option><option>Elsewhere in Arizona</option></select>'+
 '<label class="visual-preview-request" for="lead-visual-preview"><input type="checkbox" id="lead-visual-preview" name="visualPreview" value="requested"/><span>Interested in a design preview? (optional)</span></label></details>'+
 '<label for="lead-notes">Tell us a little about the project</label><textarea id="lead-notes" name="notes" rows="4" maxlength="1600" placeholder="Location, current space, your goal, and a good time to contact you"></textarea>'+inspirationSummary(link)+
 '<details id="lead-photo-section" class="lead-photo-section" hidden><summary>Attach photos of your project (optional)</summary><label for="lead-photos">Up to 3 photos of your space or damage</label><p class="micro">Take a picture or choose one from your phone. Photos are resized and location metadata removed. Images are reviewed privately and can help us understand your project before a visit.</p><input type="file" id="lead-photos" name="photos" accept="image/*" multiple aria-describedby="lead-photo-status"/><ul id="lead-photo-list" class="lead-photo-list" aria-label="Selected images"></ul><p id="lead-photo-status" class="micro" role="status" aria-live="polite">Up to three photographs; no account required.</p><button class="site-button outline" id="lead-photos-clear" type="button" hidden>Remove selected photos</button><p class="micro">Uploaded images are stored privately and periodically removed after approximately 30 days. Copies delivered to the company mailbox may remain as business correspondence. Only share photos you have permission to provide; avoid IDs, policy numbers or other sensitive details.</p></details>'+
 '<label class="site-consent"><input type="checkbox" id="lead-consent" required/><span>I agree that Prescott’s Best may contact me about this project. I have read the <a href="'+link('/privacy')+'">privacy information</a>. Do not include financial or sensitive personal information.</span></label>'+
 '<input class="honeypot" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"/>'+
 '<div class="site-actions"><button class="site-button primary" type="submit">Send my project request</button></div><p class="micro">No account or commitment needed. Want to skip the form? <a href="tel:+19283500940">Call (928) 350-0940</a>.</p><button class="site-button outline" id="lead-copy" type="button">Copy details for my records</button><p id="lead-message" role="status" aria-live="polite" class="micro"></p></form>';
function contactPage(){
 return {title:'Free On-Site Remodeling Estimate | Prescott’s Best Construction',description:'Request a free on-site remodeling estimate for a kitchen, bathroom, conversion or finish carpentry project in Prescott Valley, Prescott or nearby communities.',body:
 '<div class="site-pagehead"><span class="kicker">FREE ON-SITE ESTIMATES</span><h1>Request your free on-site estimate.</h1><p class="lede">Tell us what you want to improve. We will get in touch to arrange a visit, listen to your ideas, look at the space and prepare an estimate at no charge. Or call (928) 350-0940.</p></div>'+
'<section class="site-section site-detail"><div><h2>Tell us about your project</h2><p>Our on-site consultation and estimate are free, with no obligation to hire us. Tell us how to reach you and what you want to change. Photos and extra details are welcome but optional.</p>'+inquiryForm+'</div><aside class="site-callout consultation-aside">'+'<h3>Speak with our team</h3><p>Free on-site estimates for projects in Prescott Valley, Prescott and nearby communities.</p><p>'+call+'</p><p><a href="mailto:'+contact+'">'+contact+'</a></p><p>Arizona contractor license #343141 · <a href="https://roc.az.gov/contractor-search" target="_blank" rel="noopener noreferrer">verify license</a></p><p><a href="'+maps+'" target="_blank" rel="noopener noreferrer">See our 4.8-star Google reviews</a></p><p>Prefer a preliminary price range before contacting us? '+linkText('Try our budget explorer','/estimate')+'</p></aside></section>'};
}
function linkText(t,p){return '<a href="'+link(p)+'">'+esc(t)+'</a>'}
function processPage(){
 const processImages=[
  ['consultation-measurements.webp','A contractor measures a proposed built-in sewing and office workspace while homeowners discuss door clearance and reach heights'],
  ['design-review-materials.webp','Homeowners and a contractor review a design concept, wood samples, paint choices and a project folder'],
  ['finished-sewing-hidden-office.webp','Illustrative built-in sewing desk and concealable computer workspace with cabinets and storage'],
  ['protected-custom-installation.webp','Two workers install cabinetry over floor coverings with protected furnishings and organized tools']
 ];
 const photo=i=>'<figure class="process-visual"><img src="/site-assets/process/'+processImages[i][0]+'" width="1672" height="941" loading="lazy" decoding="async" alt="'+esc(processImages[i][1])+'"></figure>';
 const step=(n,title,body,image,reverse=false)=>'<section class="process-step'+(reverse?' process-step-reverse':'')+'"><div class="process-step-copy"><span class="kicker">STEP '+n+'</span><h2>'+title+'</h2>'+body+'</div>'+photo(image)+'</section>';
 return {title:'Our In-Home Remodeling Process | Prescott’s Best Construction',description:'How Prescott’s Best assesses your home, measures usable space, develops material options, explains cost-plus proposals and protects your home during installation.',body:
 '<div class="site-pagehead"><span class="kicker">BUILT AROUND THE WAY YOU ACTUALLY LIVE</span><h1>From your ideas to a plan that fits your home.</h1><p class="lede">Your on-site estimate is free, and the visit is more than a quick look and a number. We listen, measure the space, work through practical options and help you understand what goes into the proposal before work begins.</p><p class="micro"><a href="'+link('/projects/gallery')+'">See finished project photos</a> and get a feel for Andrew’s work.</p><div class="site-actions">'+consultLink+'</div></div>'+
 '<div class="site-section process-story">'+
 step('01','We listen, walk the space, and measure what is possible.',
 '<p>We start with your goals and how you will actually use the room. During your free on-site visit we look at the conditions, take measurements, note door swings and clearances, and discuss storage, accessibility and existing furniture or equipment you want to keep.</p><p>For example, a built-in sewing desk needs to work with the owner’s actual machine, comfortable working height and reachable upper cabinets. A second computer desk might need to fit into a concealed workstation without blocking access or interfering with another door. We consider the real dimensions, relevant code and permit questions, and the work required to turn the idea into something buildable.</p>',0)+
 step('02','We compare materials and work through the details.',
 '<p>We refine the layout and check the materials with suppliers, specialty shops and manufacturers as needed. Wood species, cabinet hardware, storage mechanisms, finish choices and lead times affect what is practical and what it will cost.</p><p>When stain versus paint matters, wood and finish samples help you compare grain, color and texture before making a selection.</p>',1,true)+
 step('03','You can picture the result before making decisions.',
 '<p>Where appropriate, we prepare drawings, reference images and design previews so you can compare possible layouts and finishes—including how your existing furnishings and equipment might fit. A rendering helps you visualize the direction, while final measurements, approved materials, technical details and written scope control what gets built.</p><p>Changes are discussed before they become part of the approved project. We want you to understand both the appearance and the everyday function.</p>',2)+
 installationProcessSection(link)+
 '<section class="process-copy-section"><span class="kicker">STEP 04</span><h2>We put the plan and the numbers in writing.</h2><p>Our cost-plus approach separates eligible project costs from the agreed contractor fee. That gives you room to compare material options and decide where to invest in the finished space. After checking labor and supplier pricing, we put the scope and pricing approach in writing. For a cost-plus proposal, that means explaining which project costs are included, how the contractor fee is calculated, what is an allowance, how supplier changes are handled, and how additional work must be approved. The written agreement defines the charges, supporting documentation and customer approvals.</p><p>Where a private proposal link is used, you can review available design options, selections and revisions. We make it easier to review the options and numbers before you make a decision. Ask us what project documents and selections we can share for your particular job.</p><div class="site-callout"><h3>What you can expect to review</h3><ul><li>Scope, measurements and what is excluded</li><li>Material choices, supplier quotes and applicable allowances</li><li>Labor and other allowable costs, plus the agreed contractor fee</li><li>Design selections and approved construction details</li><li>Changes, schedule assumptions and written approval steps</li></ul></div></section>'+
 step('05','We protect your home before work begins.',
 '<p>Protecting existing finishes is part of the work. Andrew has used protective floor coverings topped with melamine and cushioned vulnerable counters beneath plywood. The protection plan depends on the surfaces and the work ahead. Once the work is approved and scheduled, we discuss the work zones, access and cleanup. We discuss household access, disruption, cleanup, and any discoveries that could change the scope before proceeding under an agreed change process.</p><p>When the work is finished, we walk through the space with you, check it against the agreed plan, and talk through anything that still needs attention.</p>',3,true)+
 '</div>'+previewPromo(link,{compact:true,heading:'Ask whether a personalized concept would help your project',copy:'If a visual would help you compare the finished appearance, ask about a tailored design concept during planning. We review measurements, materials and feasibility before making a construction commitment.'})+
 '<section class="site-cta"><h2>Tell us about your space.</h2><p>Tell us what is working, what is not, and what you would love to change. We will discuss your free on-site estimate and next steps together.</p>'+consultLink+'</section>'};
}
function resources(){return {title:'Remodeling Guides for Prescott Homeowners | PBC',description:'Plain-English guides to remodeling costs, permits, bathrooms and choosing a construction contract in Prescott and Prescott Valley.',body:
 '<div class="site-pagehead"><span class="kicker">LOCAL HOMEOWNER LEARNING CENTER</span><h1>Better questions lead to better remodels.</h1><p class="lede">Find answers about project budgets, materials and approvals. Choose a guide below or explore the full <a href="'+link('/blog')+'">Knowledge Center</a>.</p></div><section class="site-section">'+cards(guides,'guide')+'</section><section class="site-cta"><h2>Ready to discuss your home?</h2><p>Bring your questions and ideas to a free on-site visit.</p>'+consultLink+'</section>'};}
const routes={'/':home,'/visual-design-preview':()=>{const hub=previewHubPage(link);return {...hub,body:hub.body+inspirationPanel(link)}},'/project-guide':()=>guidePage(link),'/estimate':estimator,'/schedule':contactPage,'/contact':contactPage,'/process':processPage,'/resources':resources};
Object.assign(routes,extraPages(link),articlePages(link),holidayPages(link),wildfirePages(link),stormPages(link));
for(const s of services)routes[s.path]=()=>service(s);
for(const g of guides)routes[g.path]=()=>guide(g);
// Restored and new homeowner pages. Original private proposal routes remain separate.
routes['/accessible-aging-in-place-remodeling']=()=>accessibleRemodelingPage(link);
routes['/projects']=()=>{const page=projectsIndexPage(link);return {...page,body:page.body.replace('<section class="site-section new-project-card">',jandjTeaser(link)+realProjectsDirectorySection(link)+'<section class="site-section new-project-card">')}};
routes[jandjPath]=()=>jandjProjectPage(link);
routes['/projects/gallery']=()=>realProjectGalleryPage(link);
routes['/projects/andrew-at-work']=()=>realProjectVideoPage(link);
routes['/projects/crystal-creek-accessible-remodel']=()=>crystalCreekCaseStudyPage(link);
routes['/projects/precision-window-casings']=()=>windowCasingCaseStudyPage(link);
routes['/guides/prescott-remodeling-permits']=()=>prescottPermitGuidePage(link);
routes['/service-areas']=()=>cityDirectory(link);
for(const path of cityPaths)routes[path]=()=>cityPage(path.split('/').at(-1),link);
const routenames=Object.keys(routes);
export function marketingPage(path,options={}){
 if(!path.startsWith(base))return null;
 const suffix=path.slice(base.length)||'/';
 const page=routes[suffix];
 if(!page)return null;
 const {title,description,body,kind,published:datePublished,modified:dateModified,headline}=page();
 const published=options.indexable===true&&typeof options.origin==='string'&&options.origin.startsWith('https://');
 const scottyWidget='<aside id="scotty-widget" class="scotty-widget" aria-label="Optional AI project help">'+
 '<button type="button" id="scotty-open" class="scotty-launch" aria-controls="scotty-panel" aria-expanded="false">Ask Scotty <span aria-hidden="true">✦</span><small>AI project assistant</small></button>'+
 '<section id="scotty-panel" class="scotty-panel" role="dialog" aria-modal="true" aria-label="Scotty AI conversation" hidden>'+
 '<header class="scotty-head"><div><strong>Scotty · AI virtual assistant</strong><span>Prescott’s Best Construction</span></div><button type="button" id="scotty-close" aria-label="Close Scotty chat">×</button></header>'+
 '<div class="scotty-response-announcement" id="scotty-response-announcement" role="status" aria-live="polite" hidden><span id="scotty-announce-text"></span><button type="button" id="scotty-jump" hidden>Read latest answer</button></div>'+
 '<div id="scotty-chat-log" class="scotty-chat-log" role="log" aria-live="polite"><p>Hi! I’m Scotty, the AI virtual assistant. Need help planning a remodel or holiday lighting? You can always speak with our team.</p></div>'+
 '<div class="scotty-shortcuts"><a href="'+link('/holiday-lighting/design')+'">Try lighting preview</a><a href="'+link('/estimate')+'">Explore budgets</a><a href="'+link('/schedule')+'">Contact our team</a></div>'+
 '<form id="scotty-form"><label for="scotty-question">Ask a home project question</label><textarea id="scotty-question" maxlength="600" rows="2" placeholder="What would you like to improve?"></textarea>'+
 '<label class="scotty-permission"><input id="scotty-consent" type="checkbox"><span>I agree to send my question and recent chat to Google Gemini. No names, addresses or private details. <a href="'+link('/privacy')+'">Privacy</a>.</span></label>'+
 '<button id="scotty-send" type="submit" disabled>Ask Scotty</button><p id="scotty-status" role="status">Optional AI help. Or call (928) 350-0940.</p></form></section></aside>';

 const canonical=published?options.origin.replace(/\/$/,'')+(options.cleanPaths===true?(suffix==='/'?'/':suffix):link(suffix)):null;
 const shareOrigin='https://prescottsbestconstruction.com';
 const shareUrl=shareOrigin+(suffix==='/'?'/':suffix);
 const articleSchema=kind==='blog'?{"@context":"https://schema.org","@type":"BlogPosting",
  headline,description,datePublished,dateModified,mainEntityOfPage:shareUrl,
  author:{"@type":"Organization",name:"Prescott’s Best Construction",url:"https://prescottsbestconstruction.com/about"},
  publisher:{"@type":"Organization",name:"Prescott’s Best Construction",url:"https://prescottsbestconstruction.com/"}}:null;
 const schema={"@context":"https://schema.org","@type":"GeneralContractor",name:"Prescotts Best Construction",
 telephone:"+1-928-350-0940",email:contact,
 // Only communities actually served, not fabricated storefronts or geographic pins.
 areaServed:["Prescott Valley","Prescott","Chino Valley","Dewey-Humboldt"].map(name=>({"@type":"City",name,address:{"@type":"PostalAddress",addressRegion:"AZ",addressCountry:"US"}})),
 "@id":shareOrigin+"/#business",url:shareOrigin+"/",sameAs:[mapsIdentity,'https://www.instagram.com/prescottsbestconstruction/'],
 image:shareOrigin+'/site-assets/pbc-logo.webp',
 // Corresponds exactly to the existing public service pages. No invented offers or prices.
 hasOfferCatalog:{"@type":"OfferCatalog",name:"Residential remodeling services",
  itemListElement:services.map(s=>({"@type":"Offer",itemOffered:{"@type":"Service",name:s.name,description:s.desc,url:shareOrigin+s.path}}))},
 hasCredential:{"@type":"EducationalOccupationalCredential",credentialCategory:"Arizona Registrar of Contractors License #343141"}};
 const gallerySchema=suffix==='/holiday-lighting'?{
  "@context":"https://schema.org","@type":"ImageGallery","@id":shareUrl+"#lighting-gallery",
  name:"Holiday Lighting, Patio and Backyard Design Inspiration",
  description:"Holiday-lighting design ideas for rooflines, patios, outdoor gatherings, windows and soffits.",
  url:shareUrl,
  image:holidayImages.map(image=>({
   "@type":"ImageObject",
   name:image.title,
   contentUrl:shareOrigin+'/site-assets/holiday-concepts/'+image.file,
   url:shareOrigin+'/site-assets/holiday-concepts/'+image.file,
   description:image.alt,
   caption:image.caption,
   width:image.width,height:image.height
  }))
 }:null;
  const featuredFilm=brandFilmForPath(suffix);
  const hasRealPhotoShare=suffix==='/projects/gallery'||suffix==='/projects/andrew-at-work';
  const socialPoster=suffix===jandjPath?'/site-assets/jandj/back.webp':suffix==='/projects/gallery'?'/site-assets/real-gallery/deck-stone-fireplace.webp':
    suffix==='/projects/andrew-at-work'?'/site-assets/real-gallery/andrew-craftsmanship-poster.webp':
    (featuredFilm?'/site-assets/brand-films/'+featuredFilm.slug+'-poster.webp':'/site-assets/pbc-social-card.jpg');
  const socialWidth=suffix===jandjPath?'1672':hasRealPhotoShare?(suffix==='/projects/gallery'?'1333':'638'):(featuredFilm?'1280':'1200');
  const socialHeight=suffix===jandjPath?'941':hasRealPhotoShare?(suffix==='/projects/gallery'?'890':'360'):(featuredFilm?'720':'630');
  const socialType=suffix===jandjPath?'image/webp':hasRealPhotoShare||featuredFilm?'image/webp':'image/jpeg';
  const socialAlt=suffix===jandjPath?'Prescott luxury residence exterior design illustration':suffix==='/projects/gallery'?'Finished deck with wood ceiling, fireplace and patio seating':
    suffix==='/projects/andrew-at-work'?'Andrew working beside a miter saw in original construction video':
    (featuredFilm?featuredFilm.posterAlt:'Prescott’s Best Construction official gold badge and remodeling message');
  const videoSchema=brandFilmJsonLd(suffix,shareOrigin);
 const originalCraftsmanshipVideoSchema=suffix==='/projects/andrew-at-work'?{
  '@context':'https://schema.org','@type':'VideoObject',
  name:'Andrew at Work — Finish Carpentry | Prescott’s Best Construction',
  description:'Original 33-second reel showing Andrew preparing and fitting carpentry materials. Watch here on the company website, with original sound.',
  thumbnailUrl:shareOrigin+'/site-assets/real-gallery/andrew-craftsmanship-poster.webp',
  contentUrl:shareOrigin+'/site-assets/real-gallery/andrew-craftsmanship-with-sound.mp4',
  embedUrl:shareUrl,uploadDate:'2025-07-30T00:00:00-07:00',duration:'PT33S'
 }:null;
 const realGallerySchema=suffix==='/projects/gallery'?{
  '@context':'https://schema.org','@type':'ImageGallery','@id':shareUrl+'#real-work',
  name:'Real Prescott’s Best Construction Project Photographs and Before/After',
  description:'Actual project photographs from Prescott’s Best Construction showing kitchen, bathroom, room conversion and deck work; before and after where shown.',
  url:shareUrl,
  image:realGalleryAssetNames.filter(name=>!name.includes('-before.webp')&&!name.includes('-after.webp')&&!name.includes('poster')).map(name=>({
   '@type':'ImageObject',contentUrl:shareOrigin+'/site-assets/real-gallery/'+name,url:shareOrigin+'/site-assets/real-gallery/'+name
  }))
 }:null;
 const accessibleReelSchema=suffix==='/accessible-aging-in-place-remodeling'?{'@context':'https://schema.org','@type':'VideoObject',name:'Accessible Remodeling Design Concepts | Prescott’s Best',description:'Silent 20-second concept walkthrough showing shower access, home entries, kitchens, and construction detail illustrations. Not footage of completed construction.',thumbnailUrl:shareOrigin+'/site-assets/remodeling-concepts/accessibility-design-reel-poster.webp',contentUrl:shareOrigin+'/site-assets/remodeling-concepts/accessibility-design-reel.mp4',embedUrl:shareUrl,uploadDate:'2026-11-14T00:00:00-07:00',duration:'PT20S',inLanguage:'en'}:null;
 const visualImages=visualImageObjectsForPage(suffix,shareOrigin);
 const newConceptImages=conceptImageObjectsForPage(suffix,shareOrigin);
 const newConceptGallerySchema=newConceptImages.length?{'@context':'https://schema.org','@type':'ImageGallery','@id':shareUrl+'#remodeling-concepts',name:'Remodeling Planning Concepts',description:'Remodeling design ideas and educational cutaway illustrations for project planning.',url:shareUrl,image:newConceptImages}:null;
 const visualGallerySchema=visualImages.length?{
  '@context':'https://schema.org','@type':'ImageGallery',
  '@id':shareUrl+'#visual-explorer',name:'Remodeling Design Inspiration',
  description:'Illustrative kitchen, cabinetry, cabinet hardware, wood stain and outdoor living design choices; not documented completed projects or product specifications.',
  url:shareUrl,image:visualImages
 }:null;
 return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><meta name="description" content="'+esc(description)+'">'+
 (published?'<link rel="canonical" href="'+esc(canonical)+'">':'<meta name="robots" content="noindex,nofollow">')+
 '<meta name="theme-color" content="#17231c"><meta name="color-scheme" content="light">'+
 '<link rel="icon" href="/site-assets/favicon.ico" sizes="any">'+
 '<link rel="icon" type="image/png" sizes="32x32" href="/site-assets/favicon-32x32.png">'+
 '<link rel="icon" type="image/png" sizes="16x16" href="/site-assets/favicon-16x16.png">'+
 '<link rel="apple-touch-icon" sizes="180x180" href="/site-assets/apple-touch-icon.png">'+
 '<link rel="manifest" href="/site-assets/site.webmanifest"><link rel="alternate" type="application/rss+xml" title="Prescott’s Best homeowner guides" href="/feed.xml">'+
 '<meta property="og:type" content="website"><meta property="og:site_name" content="Prescott’s Best Construction">'+
 '<meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(description)+'">'+
 '<meta property="og:url" content="'+esc(shareUrl)+'"><meta property="og:image" content="'+shareOrigin+socialPoster+'">'+
 '<meta property="og:image:width" content="'+socialWidth+'"><meta property="og:image:height" content="'+socialHeight+'"><meta property="og:image:secure_url" content="'+shareOrigin+socialPoster+'"><meta property="og:image:type" content="'+socialType+'">'+
 '<meta property="og:image:alt" content="'+esc(socialAlt)+'">'+
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+esc(title)+'">'+
 '<meta name="twitter:description" content="'+esc(description)+'"><meta name="twitter:image" content="'+shareOrigin+socialPoster+'">'+
 '<link rel="stylesheet" href="/jandj-project.css?v=20261126"><link rel="stylesheet" href="/marketing.css?v=real-project-media-20261118-inline-20261120-gallery-20261121-installation-city-20261126"><script defer src="/analytics-client.js"></script><script defer src="/photo-upload.js"></script><script defer src="/marketing.js"></script><script defer src="/guide.js"></script><script defer src="/scotty.js"></script><script defer src="/holiday.js"></script><script defer src="/storm.js"></script><script defer src="/inspiration-list.js"></script><script defer src="/visual-explorer.js"></script><script defer src="/brand-films.js?v=home-captions-20261115"></script><script defer src="/voice-guides.js?v=recorded-guides-20261109"></script>'+
 (body.includes('data-project-gallery=')?'<script defer src="/project-gallery.js"></script>':'')+
 (body.includes('data-pbc-compare')||body.includes('data-pbc-photo')?'<script defer src="/real-gallery.js"></script>':'')+
 '<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,'\\u003c')+'</script>'+
 (articleSchema?'<script type="application/ld+json">'+JSON.stringify(articleSchema).replace(/</g,'\\u003c')+'</script>':'')+
 (gallerySchema?'<script type="application/ld+json">'+JSON.stringify(gallerySchema).replace(/</g,'\\u003c')+'</script>':'')+
 (visualGallerySchema?'<script type="application/ld+json">'+JSON.stringify(visualGallerySchema).replace(/</g,'\\u003c')+'</script>':'')+(newConceptGallerySchema?'<script type="application/ld+json">'+JSON.stringify(newConceptGallerySchema).replace(/</g,'\\u003c')+'</script>':'')+(accessibleReelSchema?'<script type="application/ld+json">'+JSON.stringify(accessibleReelSchema).replace(/</g,'\\u003c')+'</script>':'')+(videoSchema?'<script type="application/ld+json">'+JSON.stringify(videoSchema).replace(/</g,'\\u003c')+'</script>':'')+(realGallerySchema?'<script type="application/ld+json">'+JSON.stringify(realGallerySchema).replace(/</g,'\\u003c')+'</script>':'')+
 (originalCraftsmanshipVideoSchema?'<script type="application/ld+json">'+JSON.stringify(originalCraftsmanshipVideoSchema).replace(/</g,'\\u003c')+'</script>':'')+
 '</head><body><a href="#site-main" class="skip-link">Skip to main content</a>'+
 '<header class="site-header"><a class="site-brand" href="'+link('/')+'">'+logo+'<span>Prescotts Best<small>CONSTRUCTION · REMODELING</small></span></a>'+
 '<nav class="desktop-nav" aria-label="Main navigation">'+navEntries+'</nav>'+
 '<details class="mobile-menu"><summary aria-label="Open navigation menu">Menu</summary><nav aria-label="Mobile navigation">'+mobileEntries+'</nav></details>'+
 '<a class="header-phone" href="tel:+19283500940">Call (928) 350-0940</a></header>'+
 '<main id="site-main">'+insertVoiceGuide(placeDesignNavigation(body,suffix),suffix)+'</main>'+scottyWidget+'<div class="mobile-actions" aria-label="Quick actions"><a href="tel:+19283500940">Call us</a><a href="'+link('/projects')+'">Our projects</a><a href="'+link('/schedule')+'">Get estimate</a></div><footer class="site-footer"><div class="footer-grid"><div>'+logo+'<h2>Prescott’s Best Construction</h2><p>Practical planning, thoughtful craftsmanship and clear communication.</p></div><div><h3>Services</h3>'+serviceNav.map(([href,label])=>linkText(label,href)).join('')+'</div><div><h3>Plan and learn</h3>'+linkText('Budget Explorer','/estimate')+linkText('Design Inspiration','/visual-design-preview')+'<a data-inspiration-link href="'+link('/visual-design-preview')+'#my-inspiration-list">My Inspiration List (<span data-inspiration-count>0</span>)</a>'+linkText('AI Project Guide','/project-guide')+linkText('Our Projects','/projects')+linkText('Our Process','/process')+linkText('Remodeling Guides','/resources')+linkText('Knowledge Center','/blog')+linkText('Storm and flood recovery','/storm-flood-damage-prescott')+linkText('Wildfire home readiness','/wildfire-home-readiness')+linkText('Service Areas','/service-areas')+linkText('About Us','/about')+'</div><div><h3>Reach us</h3><a href="tel:+19283500940">(928) 350-0940</a><a href="mailto:andrew@prescottsbestconstruction.com">andrew@prescottsbestconstruction.com</a><span>AZ ROC #343141</span><a href="https://roc.az.gov/contractor-search" target="_blank" rel="noopener noreferrer">Verify AZ ROC license #343141</a><a href="'+maps+'" target="_blank" rel="noopener">Verified Google reviews</a><a href="https://www.instagram.com/prescottsbestconstruction/" target="_blank" rel="noopener noreferrer">Original construction videos on Instagram</a></div></div><nav class="footer-utility" aria-label="Website information">'+linkText('Privacy','/privacy')+linkText('Accessibility','/accessibility')+'<button class="footer-analytics-settings" type="button" id="analytics-settings">Analytics choices</button></nav><p class="footer-disclosure">Online prices are starting points. Your written quote will confirm the scope, materials, installation and any selected options.<br><br>Serving Prescott Valley, Prescott, Chino Valley and Dewey-Humboldt, Arizona<br>Service-area contractor: consultation at your property by appointment; no walk-in storefront.</p></footer></body></html>';
}
function insertVoiceGuide(body,suffix){
 const guide=voiceGuideForPath(suffix);
 if(!guide)return body;
 const anchor={
  '/holiday-lighting/design':'<section class="site-section holiday-workspace">',
  '/visual-design-preview':'<section class="site-section" id="preview-examples">',
  '/estimate':'<section class="site-section estimator-wrap">'
 }[suffix];
 if(!anchor||!body.includes(anchor))throw new Error('Voice guide insertion anchor missing: '+suffix);
 return body.replace(anchor,guide+anchor);
}
function placeDesignNavigation(body,suffix){
 const nav=designCenterNav(link,suffix);
 if(!nav)return body;
 const before={
  '/visual-design-preview':'<section class="site-section" id="preview-examples">',
  '/kitchen-remodeling':'<section class="site-section site-detail">',
  '/custom-cabinetry':'<section class="site-section site-detail">',
  '/deck-building-outdoor-carpentry':'<section class="site-section site-detail">',
  '/holiday-lighting':'<section class="site-section"><div class="section-heading">',
  '/holiday-lighting/design':'<section class="site-section holiday-workspace">'
 }[suffix];
 if(!before||!body.includes(before))throw new Error('Design navigation insertion anchor missing: '+suffix);
 return body.replace(before,nav+before);
}
export function sitemapPaths(){return routenames.filter(k=>k!=='/contact').map(k=>link(k))}
export const publicSiteBase=base;
