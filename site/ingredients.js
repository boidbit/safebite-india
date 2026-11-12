// site/ingredients.js -- one guide per common ingredient (/ingredients/<slug>/)
// and the list of them (/ingredients/). Rendered by scripts/build-site.js.
//
// House rules for what goes in here:
//  - Every claim that is not common knowledge carries a source below it.
//    Add a guide only with its sources; if the evidence is thin or mixed, say so.
//  - Neutral wording: "worth knowing", "eat less often" -- never "toxic" or
//    "avoid". Allowed-in-India is stated plainly, the same way the product
//    pages do it.
//  - Numbers about our own catalog ("X of Y products") are computed at build
//    time from the products on the site, never typed in.
import { APP_URL, CONTACT_EMAIL, esc } from './layout.js';
import { verdictFor } from '../src/services/scoringEngine.js';

const REVIEWED = '2026-11-12';

export const INGREDIENTS = [
  {
    slug: 'palm-oil',
    name: 'Palm oil',
    // How it is written on Indian labels. Palm sugar / palm jaggery are different foods.
    match: /\bpalm\s*(oil|olein|kernel|fat)|palmolein|palm\s*olein/i,
    labelNames: ['Palm oil', 'Refined palm oil', 'Palmolein / palm olein', 'RBD palmolein', 'Palm kernel oil', 'Palm fat'],
    title: 'Palm oil in packaged food: is it bad for you?',
    description: 'What palm oil is, why it is in so many Indian biscuits, namkeen and noodles, how much saturated fat it brings, and what WHO and EFSA say — with sources.',
    lead: 'Palm oil is the most common cooking fat in packaged snacks in India. It is legal and cheap, and it is not toxic — the real questions are how much saturated fat it adds and how the oil is refined.',
    short: [
      'About half of the fat in palm oil is saturated fat. Palm kernel oil, a different oil from the same plant, is about four-fifths saturated.',
      'WHO advises keeping saturated fat under 10% of daily energy — about 22 g on a 2,000 kcal day.',
      'Refining palm oil at high heat creates processing contaminants (glycidyl esters, 3-MCPD esters). EFSA found the highest levels in palm oils and fats.',
      'It is not banned or unsafe to eat. It is a reason to eat fried and baked packaged snacks less often, not a reason to panic.',
    ],
    sections: [
      { h: 'What it is', html: `<p>Palm oil is pressed from the fruit of the oil palm. It stays stable at high heat and is semi-solid at room temperature, which is why manufacturers use it for fried snacks, biscuits, instant noodles, chocolate coatings and bakery fillings. It is also cheap.</p>
<p>On a pack it can appear as <em>palm oil</em>, <em>refined palm oil</em>, <em>palmolein</em> (the more liquid part), <em>RBD palmolein</em>, <em>palm kernel oil</em> or <em>palm fat</em>. If a pack only says “edible vegetable oil” without naming the oil, the label does not tell you whether it is palm.</p>` },
      { h: 'What it does to the fat count', html: `<p>Fats are mixes of saturated and unsaturated fatty acids. Roughly half of palm oil is saturated. Palm kernel oil is far more saturated, at about 80%. Most other common cooking oils (sunflower, groundnut, soybean, rice bran) are lower in saturated fat.</p>
<p>WHO’s 2023 guideline says fat should be mainly unsaturated, with <strong>saturated fat under 10% of total energy</strong> and trans fat under 1% for everyone from 2 years of age. On a 2,000 kcal day, 10% is 200 kcal, or about 22 g of saturated fat. Some fried snacks and biscuits can use up a large share of that in one serving, which is why the nutrition panel matters more than the oil’s name.</p>
<p>One fair point in its favour: palm oil is naturally semi-solid, so manufacturers can use it instead of partially hydrogenated fats, which are the main source of industrial trans fat.</p>` },
      { h: 'Refining by-products: what EFSA found', html: `<p>Refined vegetable oils are deodorised at high temperature (above about 200 °C). This forms contaminants called <strong>glycidyl esters</strong> and <strong>3-MCPD esters</strong>. In its 2016 opinion, the European Food Safety Authority (EFSA) found the highest levels in <strong>palm oils and palm fats</strong>, followed by other refined oils and fats.</p>
<p>EFSA judged that glycidol, released from glycidyl esters, is genotoxic and carcinogenic, so it did not set a safe level for them. For 3-MCPD, EFSA’s tolerable daily intake was later set at 2 µg per kg of body weight per day (2018). EFSA flagged the greatest concern for infants and younger age groups; for infants, infant formula was a large part of the exposure.</p>
<p>What this means for a packet of biscuits: the amount depends on how the oil was refined, which a label does not show. We mention it so you know it is an active area of food-safety work, not to say any specific product is unsafe.</p>` },
      { h: 'Is it allowed in India?', html: `<p>Yes. Palm oil and palmolein are permitted edible oils in India, and FSSAI’s labelling rules (Labelling and Display Regulations, 2020) govern how the oil in a packaged food must be declared. Always check the pack in your hand: recipes change, and the regulation text is the final word.</p>` },
      { h: 'How to read a label', html: `<ul>
<li><strong>Look at saturated fat per serving</strong> on the nutrition panel, not only the ingredient list.</li>
<li><strong>Position matters.</strong> Ingredients are listed from most to least, so palm oil near the front means a lot of it.</li>
<li><strong>Compare within a shelf.</strong> Two namkeens or two biscuits can differ a lot in saturated fat. Our product pages show the nutrition panel next to the score.</li>
<li><strong>Think about frequency.</strong> A packet now and then is different from a daily snack, especially for children, or for anyone told by a doctor to watch cholesterol or heart health.</li>
</ul>
<p>Palm farming has also been linked to deforestation. That is a separate question from health, and this page only covers health.</p>` },
    ],
    sources: [
      { label: 'WHO — updated guidelines on fats and carbohydrates (July 2023)', url: 'https://www.who.int/news/item/17-07-2023-who-updates-guidelines-on-fats-and-carbohydrates' },
      { label: 'EFSA — revised safe intake for 3-MCPD in vegetable oils and food (January 2018)', url: 'https://www.efsa.europa.eu/cs/press/news/180110' },
      { label: 'EFSA CONTAM Panel (2016) — Risks for human health related to the presence of 3- and 2-MCPD and their fatty acid esters, and glycidyl fatty acid esters in food. EFSA Journal 14(5):4426', url: 'https://www.efsa.europa.eu/en/efsajournal/pub/4426' },
    ],
  },
  {
    slug: 'maltodextrin',
    name: 'Maltodextrin',
    match: /maltodextrin/i,
    labelNames: ['Maltodextrin'],
    title: 'Maltodextrin in packaged food: what is it and is it safe?',
    description: 'What maltodextrin is, why it is in instant noodles, masala mixes and sports drinks, how fast it digests, and what the research on blood sugar and gut health says — with sources.',
    lead: 'Maltodextrin is a starch-based powder that behaves like sugar in your body but often does not show up as sugar on the label. It is not a poison; it is worth knowing about if you watch your blood sugar.',
    short: [
      'Maltodextrin is made by breaking starch (usually from maize/corn) into short chains of glucose.',
      'Digestible maltodextrin is absorbed quickly in the small intestine, much like other fast carbohydrates.',
      'A 2022 review of 70 trials found that in most of them maltodextrin itself had measurable effects on the body or gut bacteria. That means it is not a neutral filler, not that it is proven harmful.',
      'The amount matters. A pinch in a masala mix is different from a main ingredient in an energy drink or a mass gainer.',
    ],
    sections: [
      { h: 'What it is', html: `<p>Maltodextrin is a white, mildly sweet powder made by breaking down starch with water and enzymes. It is classed by its <em>dextrose equivalent</em> (DE): digestible maltodextrins have a DE between 3 and 20, which means they are mostly longer chains of glucose and only partly broken down into simple sugars.</p>
<p>Food makers use it to add bulk, carry flavour (masala and seasoning powders), thicken, improve texture and keep powders from clumping. You see it in instant noodle tastemakers, soups, chips seasoning, protein and energy powders, sweets and baby foods.</p>` },
      { h: 'How the body handles it', html: `<p>Digestible maltodextrin is broken down into glucose and absorbed rapidly in the small intestine (Hofman, van Buul and Brouns, 2016). It gives about 4 kcal per gram, like any carbohydrate. Many sources describe its glycaemic index as high, but published figures vary widely and there is no single authoritative value, so we do not quote a number.</p>
<p>It is usually not counted in the “sugars” line of the nutrition panel, because it is a chain of glucose rather than a free sugar. A product that says <em>no added sugar</em> can still contain maltodextrin, and the carbohydrate still reaches your blood quickly.</p>` },
      { h: 'What the research says about gut health', html: `<p>A 2022 systematic review (Almutairi and colleagues) looked at randomised placebo-controlled trials in which maltodextrin was used as the inactive placebo. Of 216 studies on maltodextrin and the microbiome, 70 trials were analysed, and <strong>60% of them reported effects on physiology, gut microbial products or the microbiome</strong> that were linked to the maltodextrin. The effects differed by dose, form, duration and group of people.</p>
<p>The authors concluded that maltodextrin may be a poor placebo. <strong>This does not show that it harms health.</strong> It shows that scientists cannot treat it as a neutral ingredient, and that long-term effects of eating it regularly are still being studied. Many of the louder claims you may read online come from animal or lab studies and should be treated with care.</p>` },
      { h: 'Who should pay attention', html: `<ul>
<li><strong>People managing blood sugar</strong> (diabetes, pre-diabetes): maltodextrin as a main ingredient counts like a fast carbohydrate. Ask your doctor or dietitian how it fits your plan.</li>
<li><strong>Anyone choosing sports and protein products:</strong> in many powders it is the main carbohydrate. Check how much per serving.</li>
<li><strong>Everyone else:</strong> the small amount in a seasoning sachet is unlikely to matter on its own. What counts is the whole pattern of what you eat.</li>
</ul>` },
      { h: 'How to read a label', html: `<ul>
<li><strong>Position matters.</strong> Ingredients are listed from most to least. Maltodextrin in the first few places means a lot of it.</li>
<li><strong>Check total carbohydrate</strong>, not only sugars, on the nutrition panel.</li>
<li><strong>“No added sugar” is not “no fast carbohydrate”.</strong> Read the list.</li>
</ul>` },
    ],
    sources: [
      { label: 'Hofman DL, van Buul VJ, Brouns FJ (2016). Nutrition, health, and regulatory aspects of digestible maltodextrins. Crit Rev Food Sci Nutr (PubMed 25674937)', url: 'https://pubmed.ncbi.nlm.nih.gov/25674937/' },
      { label: 'Almutairi R, Basson AR, Wearsh P, Cominelli F, Rodriguez-Palacios A (2022). Validity of food additive maltodextrin as placebo and effects on human gut physiology: systematic review of placebo-controlled clinical trials (PubMed 35230477)', url: 'https://pubmed.ncbi.nlm.nih.gov/35230477/' },
    ],
  },
];

const bySlug = new Map(INGREDIENTS.map((g) => [g.slug, g]));
export const ingredientPath = (g) => `/ingredients/${g.slug}/`;

/** The guides that cover any of a product's ingredient names (for a "read more" line on its page). */
export function guidesFor(ingredients = []) {
  const names = ingredients.map((i) => i?.name || '');
  return INGREDIENTS.filter((g) => names.some((n) => g.match.test(n)));
}

/**
 * How many of the products on the site list each ingredient, and a few of
 * the most-scanned ones. `products` is the built set ({id, name, brand, slug,
 * score, scan_count, ingredients}). Returns Map slug -> {count, total, examples}.
 */
export function ingredientStats(products, pathFor) {
  const out = new Map();
  for (const g of INGREDIENTS) {
    const hits = products.filter((p) => (p.ingredients || []).some((i) => g.match.test(i?.name || '')));
    const examples = hits
      .sort((a, b) => (b.scan_count || 0) - (a.scan_count || 0))
      .slice(0, 10)
      .map((p) => ({ name: p.name, brand: p.brand, score: p.score, verdict: verdictFor(p.score), href: pathFor(p) }));
    out.set(g.slug, { count: hits.length, total: products.length, examples });
  }
  return out;
}

const list = (items) => `<ol class="ing-sources">${items.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join('')}</ol>`;

export function ingredientPage(g, stat = null) {
  const others = INGREDIENTS.filter((o) => o.slug !== g.slug);
  const pct = stat && stat.total ? Math.round((stat.count / stat.total) * 100) : null;
  const catalog = stat && stat.total >= 50 && stat.count > 0 ? `
<h2>In packaged foods on FoodGuard India</h2>
<p><strong>${stat.count.toLocaleString('en-IN')} of the ${stat.total.toLocaleString('en-IN')} products</strong> we have rated list ${esc(g.name.toLowerCase())}${pct !== null ? ` (about ${pct}%)` : ''}. These are the most-scanned ones. Being on this list says nothing about whether a product is good or bad — open one to see its whole score.</p>
<ul class="ing-products">${stat.examples.map((e) => `<li><a href="${esc(e.href)}">${e.brand && !e.name.toLowerCase().includes(String(e.brand).toLowerCase()) ? `${esc(e.brand)} ` : ''}${esc(e.name)}</a></li>`).join('')}</ul>` : '';
  const article = {
    '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.description,
    dateModified: REVIEWED, author: { '@type': 'Organization', name: 'FoodGuard India' }, publisher: { '@type': 'Organization', name: 'FoodGuard India' },
    mainEntityOfPage: `https://foodguards.space${ingredientPath(g)}`,
  };
  return {
    path: ingredientPath(g),
    title: g.title,
    description: g.description,
    body: `
<script type="application/ld+json">${JSON.stringify(article).replace(/</g, '\\u003c')}</script>
<div class="page-head"><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/ingredients/">Ingredients</a></nav>
  <div class="eyebrow">Ingredient guide</div>
  <h1>${esc(g.name)}</h1>
  <p>${esc(g.lead)}</p>
</div></div>
<div class="wrap"><div class="prose">

<div class="note"><p style="margin:0 0 8px"><strong>In short</strong></p><ul style="margin:0">${g.short.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>

${g.sections.map((s) => `<h2>${esc(s.h)}</h2>\n${s.html}`).join('\n\n')}
${catalog}

<h2>Sources</h2>
${list(g.sources)}
<p style="font-size:14px">Last reviewed ${REVIEWED}. Typical names on Indian labels: ${esc(g.labelNames.join(', '))}.</p>

<div class="note"><p style="margin:0">General information, not medical or dietary advice. If you have a health condition, talk to a doctor or a registered dietitian. Found a mistake? Write to <a href="mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Correction: ${g.name} guide`)}">${CONTACT_EMAIL}</a> and we will fix it.</p></div>

<h2>Check a product yourself</h2>
<p>Scan a barcode or photograph the label in the <a href="${APP_URL}">web app</a> or the Android app, and every ingredient is explained.</p>
${others.length ? `<p>More guides: ${others.map((o) => `<a href="${ingredientPath(o)}">${esc(o.name)}</a>`).join(', ')}.</p>` : ''}
</div></div>
`,
  };
}

export function ingredientsIndex() {
  return {
    path: '/ingredients/',
    title: 'Ingredient guides',
    description: 'Plain-language guides to common ingredients in Indian packaged food — what they are, what the research says, and how to read them on a label. Every guide cites its sources.',
    body: `
<div class="page-head"><div class="wrap">
  <div class="eyebrow">Research</div>
  <h1>Ingredient guides</h1>
  <p>What common ingredients are, what the research says and how to read them on a label. Every claim is sourced, and we say so when the evidence is mixed.</p>
</div></div>
<div class="wrap"><div class="prose">
<ul class="ing-guides">${INGREDIENTS.map((g) => `<li><a href="${ingredientPath(g)}"><strong>${esc(g.name)}</strong></a><br />${esc(g.lead)}</li>`).join('')}</ul>
<p>More guides are on the way. Want one covered? Write to <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>
</div></div>
`,
  };
}

export const ingredientGuide = (slug) => bySlug.get(slug);
