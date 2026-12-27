// Selection examples use the same operating ranges as the site calculator.
import {AESP_MODELS} from './models.mjs';
const plans = {
 'cloud-kitchen-filtration': [
  'Plan for overlapping delivery shifts',35,70,
  'Draw the cooking line as it runs during the busiest delivery window. A fryer that starts before the lunch rush may still be running when a second brand starts wok cooking. Record which hoods share a fan and which branches run independently. Give each branch a reference on the sketch so the calculated airflow can be traced to the right duct.',
  'In a compact unit, a cabinet may fit above a passage while its collector cannot slide out past a pipe. Mark the door swing and full withdrawal path on the ceiling plan. Agree where the team will carry and wash greasy cells without crossing the packing line. Review the first inspection after a representative peak shift.',
  'What should I check before adding a new delivery brand?',
  'Compare its appliances and hours with the original exhaust schedule. A new frying station can change grease loading even when the fan setting stays the same. Recheck capture and record any change in branch flow.'],
 'restaurant-smoke-filter': [
  'Trace smoke from the appliance to the outlet',70,105,
  'Start by recording where smoke first becomes visible. A plume escaping past a wok hood during a short burst calls for a capture review. If the hood captures the plume but oily haze appears at the discharge, review downstream particle collection. A short video of the busiest cooking cycle can help the designer distinguish the two.',
  'Identify the grease filters at the hood, the duct connection and the space for an inline collector. Allow access to inspect the inlet face after a busy weekend. Compare deposits across the face. Uneven loading is a reason to review the air distribution through the transition. Keep a cleaning log alongside changes to the menu and fryer operating hours.',
  'Will a clearer exhaust also solve a smell complaint?',
  'Some odour compounds travel as gases. Record the times of complaints and the position of nearby windows and fresh air intakes. Discuss discharge arrangements and any separate odour treatment with the consultant.'],
 'hotel-kitchen-exhaust': [
  'Build a schedule around banquet service',105,140,
  'List the breakfast kitchen, banquet line and room service separately. For each system, show which fans operate during food preparation, live service and clean-down. Highlight the period when banquet frying overlaps with regular dinner service. A combined daily meal count cannot tell the designer how much air passes through a particular collector.',
  'Trace each shaft to the discharge point and mark guest terraces, operable windows and outdoor air intakes. Coordinate cabinet delivery with lift and plant room openings. Before approving a location, walk the route that maintenance staff will use to remove and wash cells. Include the available service window between events in the handover schedule.',
  'Can the same quotation cover several hotel kitchens?',
  'Yes. Give each air system a separate reference, design duty and duct size. Ask for a line item per system so the project team can check the model, installation scope and maintenance access independently.'],
 'food-court-kitchen-exhaust': [
  'Compare tenant and shared filtration',140,210,
  'Mark each tenant connection on the site layout. Record the approved branch airflow, appliance mix and operating hours. A dedicated collector can make cleaning responsibility easier to assign. A shared collector needs a documented combined duty and a plan for access when several kitchens are open. Ask the consultant which branches are expected to operate together.',
  'For a common extract route, identify where the individual branches join and where the facilities team can inspect grease deposits. Check the available fan pressure with the proposed filtration stages included. Agree who tracks service intervals, who can authorise a shutdown and how tenants will be informed before work starts.',
  'What changes when a beverage kiosk becomes a frying outlet?',
  'Review the hood, branch flow and grease control at the new outlet. Update the combined load schedule and confirm that the proposed maintenance plan still fits the actual cooking pattern.'],
 'industrial-kitchen-filtration': [
  'Size around a production cycle',280,420,
  'Describe one batch from start-up through loading, cooking and emptying. For a continuous frying line, record the period of sustained production and any parallel lines connected to the same duct. Include measured exhaust conditions and identify steam, oil mist or other process emissions separately. The engineering team can then review whether a kitchen ESP is suitable for the stream.',
  'Provide the fan curve, duct layout and intended cabinet position. A large collector also needs a practical handling route for its removable sections. Mark lifting restrictions and the distance to the wash area. Compare inspection records across equivalent production runs to plan cleaning around scheduled downtime.',
  'Should the enquiry use a shift average?',
  'Show both the usual duty and the highest simultaneous extraction duty, with their durations. Identify whether the figures come from design calculations or site measurements so the reviewer can resolve discrepancies before selection.']
};
export function planning(slug) {
 if(slug==='downloads') return `<section class="panel"><h2>Which file should I send to the consultant?</h2>
 <p>Use the catalogue for an overview. For an equipment schedule, open the <a href="/commercial-kitchen-esp/">AESP model comparison</a> and choose a model to download its specification CSV. Keep the model reference and airflow units with the file when importing it into a spreadsheet.</p>
 <p>For a retrofit, attach the existing fan duty, duct opening and a photo of the service side. For a new project, identify the exhaust branch and its design airflow. Confirm the cabinet dimensions before fabrication.</p>
 <div class="actions"><a class="btn" href="/#contact">Request a quotation</a><a href="/kitchen-esp-engineering-guide/">Check airflow units</a></div></section>`;
 if(!plans[slug])return '';
 const [heading,a,b,overview,access,question,answer]=plans[slug];
 const model=n=>{
   const m=AESP_MODELS.find(x=>x.number===n);
   if(m.pending) return `<a href="${m.url}">${m.id}</a> (engineering review required)`;
   return `<a href="${m.url}">${m.id}</a> (${m.minCmh.toLocaleString('en-US')}–${m.maxCmh.toLocaleString('en-US')} CMH${m.review?', for review only':''})`;
 };
 return `<section class="block"><h2>${heading}</h2><p>${overview}</p>
 <h3>Installation and service planning</h3><p>${access}</p>
 <h3>Compare two example duties</h3><p>Match the airflow through the proposed ESP to the published range. Compare ${model(a)} and ${model(b)}. If the duty falls between ranges, request an engineering review before selecting a cabinet.</p>
 <p>Use the <a href="/kitchen-esp-engineering-guide/">engineering guide</a> to check CFM and CMH. Include the site location, exhaust airflow and cleaning access in your enquiry.</p>
 <h3>${question}</h3><p>${answer}</p>
 <div class="actions"><a class="btn" href="/#contact">Request a quotation</a><a href="/esp-service-maintenance/">Plan ESP service</a><a href="/downloads/">Catalogue and specifications</a></div></section>`;
}
