// New homeowner pages and verified legacy content restorations.
// Project story grounded in the original Wix publication and screenshots (2026-10-31).
// Never present concept illustrations as completed Prescott’s Best projects.
import {conceptMediaFigure} from './remodeling-concept-media.mjs';
import {instagramProjectMedia} from './instagram-project-proof.mjs';
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const header=(label,title,lead)=>'<header class="site-pagehead new-pagehead"><span class="kicker">'+esc(label)+'</span><h1>'+esc(title)+'</h1><p class="lede">'+esc(lead)+'</p></header>';
const cta=(link,title,copy)=>'<section class="site-cta"><h2>'+esc(title)+'</h2><p>'+esc(copy)+'</p><div class="site-actions"><a class="site-button primary" href="'+link('/schedule')+'">Get a free on-site estimate</a><a class="site-button outline" href="tel:+19283500940">Call (928) 350-0940</a></div></section>';
const section=(heading,copy)=>'<section class="new-info-card"><h3>'+esc(heading)+'</h3><p>'+esc(copy)+'</p></section>';
const accessibleIntro='Replace a bathtub with a wheelchair-accessible shower, make room to move around the bathroom, and put controls and storage within reach. Andrew visits your home to measure the space and look at what the floor and layout can accommodate.';
const accessibleEstimate=link=>'<a class="site-button primary" href="'+link('/schedule')+'?project=Bathroom%20remodeling">Get a free on-site estimate</a>';
export function accessibleRemodelingPage(link){
 const lead=header('ACCESSIBLE & AGING-IN-PLACE REMODELING','Wheelchair-accessible bathroom remodeling in Prescott & Prescott Valley',accessibleIntro);
 return {title:'Wheelchair-Accessible Bathroom & Aging-in-Place Remodeling | Prescott’s Best',description:'Plan a wheelchair-accessible bathroom or curbless shower in Prescott and Prescott Valley. See Andrew’s completed accessible shower and closet project, including structural floor work. Free on-site estimates.',body:
 lead+'<section class="site-section new-concept-hero accessibility-proof" aria-labelledby="accessible-project-heading"><div class="new-concept-hero-copy">'+accessibleEstimate(link)+
 '<h2 id="accessible-project-heading">A level-entry shower, built from the floor up</h2><p>At Crystal Creek, the homeowners needed a bathroom and closet they could use with a wheelchair. Andrew reworked the floor framing to recess the shower pan. In the tight crawlspace beneath the bathroom, he dug by hand and installed two concrete support posts. The finished space included a level-entry tiled shower, accessible closet and specialized toilet.</p>'+
 '<p><a href="'+link('/projects/crystal-creek-accessible-remodel')+'">See the project, construction video and photographs</a></p></div>'+
 '<figure class="new-hero-picture"><a href="'+link('/projects/crystal-creek-accessible-remodel')+'"><img src="/site-assets/real-projects/crystal-creek-project-01.webp" width="960" height="1200" decoding="async" alt="Crystal Creek tiled level-entry shower with window and showerhead"></a></figure></section>'+
 '<nav class="site-section knowledge-topics accessibility-topics" aria-label="Accessible remodeling topics"><a href="#accessible-layout">Shower &amp; bathroom layout</a><a href="#accessible-floor">Floor &amp; drainage</a><a href="#accessible-designs">Design ideas</a><a href="#accessible-questions">Common questions</a></nav>'+
 '<section class="site-section knowledge-topic" id="accessible-layout"><h2>Make room for the way you move</h2><div class="new-card-grid">'+
 section('Roll-in or walk-in shower','Compare a low threshold with a flush, curbless entry. Plan seating, reachable controls and a handheld shower around the person using the room.')+
 section('Doorways and fixture layout','Measure the wheelchair, doorway, approach and turning space. Check how the vanity, toilet and shower enclosure affect transfers and circulation.')+
 section('Support and storage','Plan grab bars and seat reinforcement before closing the walls. Choose storage and fixture locations that are comfortable to reach.')+'</div></section>'+
 '<section class="site-section new-split knowledge-topic" id="accessible-floor"><div><h2>What is underneath your bathroom floor?</h2><p>A zero-threshold shower needs room for drainage and the shower assembly below the finished floor. Andrew checks existing framing or slab conditions, floor heights and plumbing before proposing the layout. Where structural changes are needed, the plan must account for load support and any required permits or engineering.</p><p>Waterproofing, drain placement and slope belong in the same plan, along with splash control and appropriate tile.</p><p><a href="'+link('/shower-conversions')+'">Explore tub-to-shower conversions</a> · <a href="'+link('/blog/walk-in-shower-conversion-guide')+'">Read the shower planning guide</a></p></div>'+conceptMediaFigure('shower-cutaway')+'</section>'+
 '<section class="site-section knowledge-topic" id="accessible-designs"><h2>Design ideas for an easier-to-use home</h2><p>Explore shower seating, controls, entries and kitchen layouts.</p><details class="service-depth-item"><summary>Browse accessible design images and video</summary>'+
 '<div class="concept-feature-grid">'+conceptMediaFigure('access-shower-wide')+conceptMediaFigure('access-shower-close')+conceptMediaFigure('shower-blocking')+conceptMediaFigure('access-entry')+conceptMediaFigure('access-kitchen')+'</div>'+
 '<figure class="accessible-reel"><video controls playsinline preload="metadata" width="1280" height="720" poster="/site-assets/remodeling-concepts/accessibility-design-reel-poster.webp" aria-label="Accessible remodeling design concepts, a 20-second silent visual overview"><source src="/site-assets/remodeling-concepts/accessibility-design-reel.mp4" type="video/mp4"><track kind="captions" src="/site-assets/remodeling-concepts/accessibility-design-reel.vtt" srclang="en" label="Visual descriptions" default>Your browser does not support video.</video><figcaption>Accessible remodeling design ideas</figcaption></figure></details><p><a href="'+link('/kitchen-remodeling')+'">Accessible kitchen planning</a> · <a href="'+link('/custom-cabinetry')+'">Custom storage and cabinetry</a></p></section>'+
 '<section class="site-section knowledge-topic" id="accessible-questions"><h2>Questions about wheelchair-accessible bathrooms</h2>'+
 '<details class="service-depth-item"><summary>Can my existing tub become a roll-in shower?</summary><p>Often the tub area is a starting point, but a flush entry depends on floor construction, drain height and usable space. A site visit establishes what changes are needed.</p></details>'+
 '<details class="service-depth-item"><summary>Is a curbless shower automatically wheelchair-accessible?</summary><p>No. Entry height is only one part. The approach, doorway, turning and transfer space, seating and control locations must fit the person using the shower.</p></details>'+
 '<details class="service-depth-item"><summary>What will Andrew check during the free visit?</summary><p>We measure the room and doorway, discuss your daily routine, review the floor and plumbing conditions that can be assessed, and talk through layout and material choices before preparing the written estimate.</p></details>'+
 '<p><a href="'+link('/blog/aging-in-place-bathroom-remodel')+'">Read our aging-in-place bathroom guide</a> · <a href="'+link('/guides/prescott-remodeling-permits')+'">Remodeling permit questions</a></p></section>'+
 '<section class="site-cta"><h2>Let’s plan a bathroom that works for you.</h2><p>Meet Andrew at your home in Prescott, Prescott Valley, Chino Valley or Dewey-Humboldt.</p><div class="site-actions">'+accessibleEstimate(link)+'<a class="site-button outline" href="tel:+19283500940">Call (928) 350-0940</a></div></section>'};
}
const city='https://prescott-az.gov';
export function prescottPermitGuidePage(link){
 return {title:'Prescott Fast Track Permits & Remodeling Guide (2026) | Prescott’s Best',description:'Prescott’s July 2026 Fast Track program, eligible improvements, same-day application conditions, and why Prescott Valley follows its own permit process.',kind:'blog',headline:'Prescott Fast Track Permits: What Homeowners Should Know',published:'2026-10-30',modified:'2026-11-14',body:
 header('LOCAL HOMEOWNER GUIDE · UPDATED NOVEMBER 2026','Prescott remodeling permits: start with the right office.','A bathroom refresh, new shower or replacement door can raise different permit questions. The first step is finding out whether your home falls under the City of Prescott, Town of Prescott Valley or unincorporated Yavapai County.')+
 '<article class="site-section site-article new-article"><h2>What changed in Prescott in 2026?</h2>'+
 '<p>On July 6, 2026, the City of Prescott announced its Fast Track Permit Program for certain residential improvements. It is an expedited review process for eligible work—not a way to skip required permits or inspections.</p>'+
 '<p>The City says qualifying, complete applications submitted <strong>in person before 3 p.m.</strong> may receive same-day issuance. The City has official checklists, and it determines whether a particular project qualifies.</p>'+
 '<h2>What types of projects are on the City’s list?</h2><ul>'+
 '<li>Heating and cooling system replacements.</li><li>Water heater replacements.</li>'+
 '<li>Some accessory structure demolition and nonstructural reroofing.</li>'+
 '<li>Window and door replacements.</li><li>Interior plumbing repair or replacement.</li>'+
 '<li>Electrical panel replacements up to 200 amps.</li></ul>'+
 '<p>Those are categories the City has identified, not a guarantee that a specific application will be accepted through Fast Track. Ask about site-specific or historic-district/floodplain exclusions and the current checklist before making plans.</p>'+
 '<h2>Does a complete kitchen or bathroom remodel qualify?</h2>'+
 '<p>Not automatically. A permitted plumbing replacement is not the same thing as relocating fixtures, changing framing or rebuilding a whole kitchen. Once a project involves several trades, a new layout or structural questions, an ordinary review may be needed. The permit office makes that decision for the actual scope.</p>'+
 '<h2>Prescott Valley and Yavapai County are different jurisdictions.</h2>'+
 '<p>The City’s Fast Track announcement does not govern homes in the Town of Prescott Valley. The Town has its own permit information and GoPost application portal. Properties outside municipal boundaries may be handled by Yavapai County. A Prescott mailing address does not settle the jurisdiction.</p>'+
 '<h2>Five questions to ask before signing</h2><ol>'+
 '<li>Which jurisdiction is the home in?</li>'+
 '<li>Which parts of the planned work require permits or inspections?</li>'+
 '<li>Who will apply, pay the fees and coordinate inspections?</li>'+
 '<li>Will licensed plumbing, electrical or mechanical trades need to be involved?</li>'+
 '<li>Are there HOA, historic-area, floodplain or site restrictions?</li></ol>'+
 '<h2>Official resources</h2><div class="new-resource-links">'+
 '<a href="https://prescott-az.gov/fast-track-permits-program/" target="_blank" rel="noopener noreferrer">City of Prescott: 2026 Fast Track announcement</a>'+
 '<a href="https://prescott-az.gov/permit-center/permit-categories/building-permits/" target="_blank" rel="noopener noreferrer">City of Prescott: Building permit checklists</a>'+
 '<a href="https://gopost-prescottvalley.eplansoftreview.com/" target="_blank" rel="noopener noreferrer">Prescott Valley: GoPost permitting portal</a>'+
 '<a href="https://www.yavapaiaz.gov/Development-and-Permits/Development-Services" target="_blank" rel="noopener noreferrer">Yavapai County: Development Services</a>'+
 '<a href="https://roc.az.gov/" target="_blank" rel="noopener noreferrer">Arizona ROC: Check contractor license status</a></div>'+
 '<p class="micro">Information reviewed November 2026. Requirements, eligibility and application procedures can change. Confirm the current details with the issuing authority for your property.</p>'+
 '</article>'+cta(link,'Planning work on your home?','We can help you identify the questions to ask and explain the next steps for your project.')};
}
export function crystalCreekCaseStudyPage(link){
 return {title:'Crystal Creek Accessible Bathroom & Closet | Prescott’s Best',description:'See how Prescott’s Best Construction reworked floor framing in a tight two-foot crawlspace to build a flush, wheelchair-accessible shower and closet in Crystal Creek.',kind:'blog',headline:'A Home Designed to Stay In — Crystal Creek Accessible Bathroom',published:'2026-10-31',modified:'2026-12-12',body:
 header('PROJECT STORY · CRYSTAL CREEK','A Home Designed to Stay In: Wheelchair-Accessible Bathroom & Closet','The owners loved their home. They needed it to work differently so they could stay there. That meant looking beyond the visible tile and fixtures—and solving a difficult structural problem beneath the floor.')+
 '<article class="site-section site-article new-article"><div class="site-actions">'+accessibleEstimate(link)+'</div><h2>Start with the homeowner’s goal.</h2>'+
 '<p>When these Crystal Creek homeowners reached out to us, they were considering moving out of a house they wanted to keep because changing mobility needs had made everyday spaces harder to use. Andrew worked with them on a practical layout built around comfortable wheelchair access.</p>'+
 '<p>The project brought together a wheelchair-accessible closet, a spacious walk-in shower with a flush, level entry, and a specialized toilet. Every decision focused on making the house easier and safer to live in every day—not just giving the room a new look.</p>'+
 '<h2>The hardest work was under the shower.</h2>'+
 '<p>To make the shower entry truly flush with the bathroom floor, the existing subfloor framing and supports underneath had to be reworked. Beneath the bathroom was a tight crawlspace of roughly two feet with heating equipment running between the joists, leaving very little room to cut back the floor and recess the shower pan without compromising structural support.</p>'+
 '<p>Working inside that two-foot space, Andrew dug by hand with a garden trowel and installed two concrete support posts to carry the load properly. It is the kind of demanding structural work a finished photograph never shows, but it is what made a solid, zero-threshold shower possible.</p>'+
 '<h2>What made the result matter.</h2>'+
 '<p>Clean tile work, accessible fixtures, and custom finish details completed the bathroom and closet. The real outcome, though, was much more personal: the homeowners could stay in the home and neighborhood they loved, with everyday spaces built around how they actually live.</p>'+
 '<p>Every accessibility remodel starts with different framing, drainage, and floor elevations. This project is a good example of why careful on-site measurements, subfloor inspection, and an honest conversation about your daily routine belong at the very beginning of the plan.</p>'+
 '<div class="project-media-note"><h3>Watch the project take shape</h3>'+
 '<p>Follow the shower construction and explore the project photographs below. Every home’s framing and subfloor conditions are different, so we check what is beneath the existing floor before confirming a shower-entry plan.</p>'+
 '<a class="site-button outline" href="#pbc-project-reel-crystalProgress">Watch the project media and browse photos</a></div>'+
 '<section class="real-project-teaser" aria-labelledby="crystal-creek-proof-title"><span class="kicker">FROM OUR OWN JOBSITE · ORIGINAL INSTAGRAM POSTS</span>'+
 '<h2 id="crystal-creek-proof-title">Shower construction and finished details</h2>'+
 '<p>Follow the shower build, including the stage before the remaining fixtures and glass were installed. Browse the shower and closet finishes; the crawlspace work is described in the project account above.</p>'+
 '<div class="real-proof-grid">'+instagramProjectMedia('crystalProgress','Behind the walls and tile','Follow original construction footage from the preparation stages through the shower build.')+instagramProjectMedia('crystalPhotos','Shower and custom closet photo gallery','Browse twenty original photographs of the shower tile, fixtures, recessed niches and custom closet storage.')+'</div></section>'+
 '</article>'+
 '<section class="site-section homeowner-project-story"><div><span class="kicker">EXPLORE A SIMILAR IDEA</span><h2>Could your bathroom work better for you?</h2>'+
 '<p>See how low-entry showers, solid grab-bar backing, reachable storage, and comfortable doorway clearances can be planned around your own home.</p>'+
 '<a href="'+link('/accessible-aging-in-place-remodeling')+'" class="site-button primary">Explore accessible remodeling</a></div></section>'+
 cta(link,'Let’s talk about what would help at home.','We will listen to what needs to change, look at what your home’s structure can accommodate, and help you sort through the options.')};
}
export function projectsIndexPage(link){
 return {title:'Remodeling Work & Project Stories | Prescott’s Best',description:'Explore original Crystal Creek shower construction footage, a precision window-casing reel and project stories from Prescott’s Best Construction in the Prescott area.',body:
 header('THE WORK AND THE STORIES BEHIND IT','Built for how people really live.','Explore our project stories and workshop footage to discover how thoughtful planning and careful craftsmanship come together.')+
 '<section class="site-section new-project-card"><div><span class="kicker">FEATURED PROJECT · CRYSTAL CREEK</span>'+
 '<h2>Helping homeowners stay in the place they love.</h2>'+
 '<p>A wheelchair-accessible closet and level-entry shower called for careful work under the floor, including hand-excavated concrete support posts in a tight crawlspace. The challenge was worth solving because it helped the homeowners remain in their familiar home.</p>'+
 '<div class="site-actions"><a class="site-button primary" href="'+link('/projects/crystal-creek-accessible-remodel')+'">Read the project story</a>'+
 '<a class="site-button outline" href="'+link('/projects/crystal-creek-accessible-remodel')+'#pbc-project-reel-crystalProgress">Watch project video and see photos</a></div></div></section>'+
 '<section class="site-section real-project-teaser" aria-labelledby="real-casing-title"><div><span class="kicker">ORIGINAL WORKSHOP FOOTAGE · FINISH CARPENTRY</span>'+
 '<h2 id="real-casing-title">Precision window and door casings start at the workbench.</h2>'+
 '<p>Watch the original shop reel showing measured pieces and preassembled trim corners before installation.</p>'+
 '<div class="site-actions"><a class="site-button primary" href="'+link('/projects/precision-window-casings')+'">See the craftsmanship story</a>'+
 '<a class="site-button outline" href="'+link('/finish-carpentry')+'">Explore finish carpentry</a></div></div></section>'+
 '<section class="site-section"><div class="section-heading"><span class="kicker">EXPLORE MATERIALS AND LAYOUTS</span>'+
 '<h2>Design ideas you can make your own.</h2><p>Explore layouts, materials and finishes you might enjoy in your own home.</p></div>'+
 '<div class="concept-feature-grid">'+conceptMediaFigure('access-shower-wide')+conceptMediaFigure('builtins-living')+conceptMediaFigure('access-kitchen')+'</div></section>'+
 cta(link,'Have a project in mind?','Tell us what you are trying to achieve and ask about work similar to yours.')};
}
