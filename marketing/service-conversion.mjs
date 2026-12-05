// Service-specific conversion pilot: source-informed structure, owner facts, no invented claims.
const content={
 '/shower-conversions':{
  heading:'Ready to leave the bathtub behind?',
  questions:['Do you avoid the bathtub because stepping over the side is uncomfortable?','Would a shower with room to sit or move more freely work better?','Are you ready for a tiled shower that fits the rest of your bathroom?'],
  solution:'Start with the shower that fits your home.',
  options:[['A more comfortable entry','Compare a low threshold with a flush entry. Floor height, drainage and framing determine which option fits.','/accessible-aging-in-place-remodeling'],['A shower built around your routine','Discuss seating, controls, niches, tile and fixtures alongside the rest of your bathroom.','/bathroom-remodeling'],['A budget you can plan around','Compare the scope of a straightforward conversion with the additional work a custom layout may require.','/estimate']],
  proof:'At Crystal Creek, we reworked the floor framing from a tight crawlspace to create a flush shower entry for homeowners who wanted to stay in their home. That kind of detail matters when planning a comfortable shower.',
  proofUrl:'/projects/crystal-creek-accessible-remodel',proofLabel:'See the Crystal Creek shower project'
 },
 '/bathroom-remodeling':{
  heading:'What would you like to change about your bathroom?',
  questions:['Is stepping into the tub or shower becoming difficult?','Do you need more storage or a better layout?','Are worn tile, fixtures or surfaces ready for an update?'],
  solution:'Let’s make your bathroom work better for you.',
  options:[['Walk-in showers and tub conversions','Explore easier entry, seating, tile and fixtures with a layout suited to your home.','/shower-conversions'],['Accessible bathroom improvements','Plan for comfortable movement, reachable storage and support where you need it.','/accessible-aging-in-place-remodeling'],['Full bathroom remodeling','Bring your vanity, storage, lighting and finishes together in a plan that fits your space.','/estimate']],
  proof:'At Crystal Creek, Andrew worked through a difficult floor-framing challenge to help homeowners stay in the home they loved.',
  proofUrl:'/projects/crystal-creek-accessible-remodel',proofLabel:'Explore the Crystal Creek bathroom project'
 },
 '/kitchen-remodeling':{
  heading:'What would make your kitchen easier to live with?',
  questions:['Do you run out of room for cookware or everyday storage?','Does the layout make cooking or gathering awkward?','Are the cabinets, counters or lighting ready for a change?'],
  solution:'A kitchen planned around your everyday life.',
  options:[['Cabinetry and storage','Plan cabinets, drawers, built-ins and hardware around what you actually use.','/custom-cabinetry'],['Surfaces and finishes','Compare countertop, backsplash and flooring choices with the rest of the room in mind.','/visual-design-preview'],['Layout and budget','Explore what changes if you keep the layout or plan a more substantial renovation.','/estimate']],
  proof:'Explore our kitchen portfolio and Andrew’s approach to precise, carefully fitted finish carpentry.',
  proofUrl:'/projects/gallery',proofLabel:'Explore the project gallery'
 }
};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export const conversionPilotPaths=Object.freeze(Object.keys(content));
export function serviceConversionSection(path,link,reviewUrl){
 const c=content[path];if(!c)return '';
 // Existing quote and review paths remain the single sources of truth.
 return '<section class="site-section service-conversion" aria-labelledby="service-conversion-heading">'+
 '<div class="section-heading"><span class="kicker">BUILT AROUND YOUR HOME</span><h2 id="service-conversion-heading">'+esc(c.heading)+'</h2></div>'+
 '<ul>'+c.questions.map(q=>'<li>'+esc(q)+'</li>').join('')+'</ul>'+
 '<h2>'+esc(c.solution)+'</h2><div class="site-card-grid">'+c.options.map(([h,p,url])=>'<article class="site-card"><div class="site-card-body"><h3>'+esc(h)+'</h3><p>'+esc(p)+'</p><a href="'+link(url)+'">Explore options <span aria-hidden="true">→</span></a></div></article>').join('')+'</div>'+
 '<div class="site-callout"><h3>Meet the craftsmanship behind your project</h3><p>'+esc(c.proof)+'</p><p><a href="'+link(c.proofUrl)+'">'+esc(c.proofLabel)+'</a> · <a href="'+esc(reviewUrl)+'" target="_blank" rel="noopener noreferrer">Read our Google reviews</a></p></div>'+
 '<h2>What happens when you reach out?</h2><ol><li>Tell Andrew what you want to change.</li><li>Arrange a free on-site visit to review the space and your priorities.</li><li>Review the scope, material choices and written proposal before deciding.</li><li>When the project is finished, walk through the work together.</li></ol>'+
 '<div class="site-actions"><a class="site-button primary" href="'+link('/schedule')+'">Request a free on-site estimate</a><a class="site-button outline" href="'+link('/process')+'">See our remodeling process</a></div></section>';
}
