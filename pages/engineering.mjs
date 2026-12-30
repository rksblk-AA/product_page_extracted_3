export const engineering = {
  slug:'kitchen-esp-engineering-guide',label:'Engineering guide',image:'esp_open_door',
  title:'Kitchen ESP Engineering Guide to Airflow',
  heading:'Kitchen ESP engineering guide',
  description:'Follow grease and smoke through a kitchen ESP. Compare filtration methods, convert CMH and CFM, and plan fan pressure, service access and rooftop layouts.',
  intro:'Start with the problem at the cooking line. Smoke escaping the hood, a visible plume at the outlet and a lingering smell each call for a different check.',
  topic:'What is an electrostatic precipitator?',
  notes:[
    ['01   Hood capture','A kitchen ESP is an electrical particle collector in the exhaust duct. First the hood must capture the plume. A grease baffle intercepts larger droplets, while fine oil mist and smoke particles can travel farther downstream.'],
    ['02   Ionisation','In the ionising section, an electric field produces ions that attach to suspended particles. This gives the droplets and smoke particles an electrical charge.'],
    ['03   Collector cells','The electric field between the plates directs charged particles onto collecting surfaces. Grease builds up on the plates over time. Access to remove and clean the cells matters as much as cabinet fit.']
  ],
  faq:[
    ['Can an ESP correct smoke spilling from the hood?','Only captured air reaches the ESP. If the plume escapes into the room, ask the ventilation designer to review hood coverage, make-up air and cross-draughts.'],
    ['Why does a kitchen still smell when the plume looks clear?','Some odour compounds travel as gases. Review the cooking source, discharge location and any carbon media separately from particle removal.'],
    ['What if my airflow falls between two AESP ranges?','Keep the original design flow on the schedule. Send it with the fan curve and layout for review. Avoid rounding down or assuming that parallel branches will share air equally.'],
    ['Can I use the online pressure chart for my fan schedule?','The chart is an illustration. Request the pressure drop at the actual flow for the proposed cabinet, filter stages and loading condition.'],
    ['What should a filtration report specify?','Check the model, test airflow, upstream and downstream sampling method, particle sizes and whether capture was measured by particle count or mass. Compare figures on the same basis.']
  ],
  related:[0,1,7,9,10]
};
export const contents=`<nav class="panel" aria-label="Guide contents">
<a href="#stages">How it works</a><a href="#methods">Filter comparison</a><a href="#airflow">Airflow</a>
<a href="#layout">Installation</a><a href="#maintenance">Maintenance</a><a href="#faq">FAQs</a></nav>`;
export const articles=`
<section id="methods" class="block">
<span class="tag">Treatment options</span><h2>ESP, mechanical filter or wet scrubber?</h2>
<p>Compare options at the same exhaust volume. A single hood may use more than one stage because grease droplets, fine particles and gases behave differently.</p>
<div class="scroll" role="region" tabindex="0" aria-label="Comparison of kitchen filtration methods">
<table class="methods"><thead><tr><th>Stage</th><th>How it works</th><th>What to plan for</th></tr></thead>
<tbody>
<tr><th scope="row">Mechanical filter</th><td>Baffles change the direction of the air so larger grease droplets strike a surface. Finer media can intercept smaller particles.</td><td>Check the grade, resistance as grease accumulates, and whether the element is washable or replaceable.</td></tr>
<tr><th scope="row">Dry ESP</th><td>Electrical charging and collection target airborne particles, including fine oil mist.</td><td>Allow for an electrical supply, cell withdrawal and cleaning. Review gaseous odours separately.</td></tr>
<tr><th scope="row">Wet scrubber</th><td>Particles contact liquid droplets and leave with the collected liquid. Performance depends on the contact arrangement.</td><td>Review water supply, drainage, liquid treatment and fan duty for the proposed design.</td></tr>
<tr><th scope="row">Activated carbon</th><td>Selected gas molecules adhere to the media surface. This process is called adsorption.</td><td>Check the odour source, contact time, upstream grease removal and media replacement access.</td></tr>
</tbody></table></div>
<h3>When the complaint is odour</h3>
<p>For a grill near an occupied terrace, record when the smell is strongest and which appliances are running. Review where exhaust can reach windows or air intakes. If carbon is proposed, ask how the media was selected and how its condition will be checked. Odour compounds can pass through as the media becomes loaded.</p>
</section>
<section id="airflow" class="block lower"><div>
<span class="tag">Worked example</span><h2>From a fan schedule to a model shortlist</h2>
<p>CMH means cubic metres per hour. CFM means cubic feet per minute. Use the design flow through the proposed cabinet. Keep each separate exhaust branch on its own row.</p>
<p><strong>Example:</strong> A branch carrying 6,000 CFM moves about 10,194 CMH. That falls within the listed AESP 105 range of 10,000–10,500 CMH. The next checks are the duct connections, access space and fan duty.</p><p><a href="/commercial-kitchen-esp/#models"><strong>Compare kitchen ESP models →</strong></a></p>
<a href="/products/aesp-105/">Review the AESP 105 cabinet →</a></div>
<aside class="company-note"><h3>Airflow conversion</h3>
<p>CMH × 0.588578 ≈ CFM</p><p>CFM × 1.699011 ≈ CMH</p>
<p>Round only the displayed result. Keep the original units in your project notes.</p>
<p>Compare airflow ranges in CMH and CFM before checking cabinet space. <a href="/commercial-kitchen-esp/#models">Compare all eight AESP models →</a></p><a href="/#selector">Use the model selector →</a></aside></section>
<section class="block" id="pressure"><h2>Pressure drop and energy use</h2>
<div class="grid">
<article><h3>Design target</h3><p>The consultant sets the required airflow and available fan pressure. Review losses through the hood, duct fittings, ESP, optional media and discharge along the same air path.</p></article>
<article><h3>Measured results</h3><p>Request pressure readings in pascals across the stated equipment at the design flow. Record whether the cells and filters were clean or loaded. A reading across the ESP alone excludes the rest of the duct system.</p></article>
<article><h3>Energy records</h3><p>Watts describe power. Kilowatt-hours measure energy over time. Compare meter readings over a known shift and record which loads are connected. The ESP supply voltage alone cannot establish power consumption.</p></article>
</div></section>
<section class="block" id="layout"><span class="tag">Installation planning</span><h2>Indoor and rooftop layouts</h2>
<p>Conceptual airflow path for discussion with the project engineer. Actual fan position and duct routing depend on the site.</p>
<ol class="airpath"><li>Hood and baffle</li><li>ESP collector</li><li>Optional carbon</li><li>Extract fan</li><li>Discharge</li></ol>
<div class="grid">
<article><h3>Indoor plant space</h3><p>Check the delivery route, door swing, full withdrawal length of the collector cells and the route to a wash area. Check for obstructions from nearby pipework and cable trays.</p></article>
<article><h3>Rooftop proposal</h3><p>Confirm outdoor suitability in writing for the selected unit. Ask the project engineer to review weather protection, structural support, drainage, access and separation from air intakes.</p></article>
<article><h3>Connection details</h3><p>Share the model, airflow direction, duct opening and service side. Confirm the connection sizes and available clearances before fabrication.</p><a href="/contact-us/#technical">Request technical details →</a></article>
</div></section>
<section class="block" id="maintenance"><h2>Plan maintenance around the cooking load</h2>
<p>A fryer that runs through two shifts may load the collector differently from a banquet line used on weekends. Record the menu, hours and visible changes at the discharge. Ask qualified service personnel to set inspection intervals using the equipment instructions and observed grease build-up.</p>
<p>Keep the service date, findings and next review date against the equipment ID. Track carbon changes separately from ESP cleaning. Leave internal inspection and electrical work to qualified personnel.</p>
<a href="/esp-service-maintenance/">Prepare a service request →</a></section>
<details class="panel"><summary>Further reading on filtration principles</summary>
<p>General engineering references from the US EPA. AiroTake equipment requires its own performance data.</p>
<nav><a href="https://www.epa.gov/air-emissions-monitoring-knowledge-base/monitoring-control-technique-electrostatic-precipitators">Electrostatic collection</a>
<a href="https://www.epa.gov/air-emissions-monitoring-knowledge-base/monitoring-control-technique-wet-scrubber-particulate-0">Wet scrubbing</a>
<a href="https://19january2017snapshot.epa.gov/air-emissions-monitoring-knowledge-base/monitoring-control-technique-activated-carbon-adsorber_.html">Carbon adsorption (archive)</a></nav></details>`;

