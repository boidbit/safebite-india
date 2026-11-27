// site/pages/story.js -- /story/, a PREVIEW of a scroll-told home page.
//
// One full screen per idea: the pack turns over as you scroll, a glass shows
// how little of a "real mango" drink is mango, the label is decoded one word
// at a time, and a year of one-a-day sugar piles up. Plain HTML + CSS 3D and a
// small script (assets/story.js) that feeds each scene its scroll progress as
// --p -- no WebGL, so it stays light on cheap phones and search engines still
// read every word. Not in the sitemap and marked noindex until it's signed off.
//
// Numbers: the mango drink is the home page's made-up one (24 g sugar per
// 200 ml glass, the same as the home page's film demo). 4 g = 1 teaspoon is
// the app's GRAMS_PER_TEASPOON. WHO's 2015 sugars guideline: free sugars
// under 10% of energy, ideally under 5% -- about 25 g (6 teaspoons) a day.
import { APP_URL, playButton } from '../layout.js';
import { GRAMS_PER_TEASPOON } from '../../src/services/sugarProjection.js';

const SUGAR_PER_GLASS_G = 24;
const TSP_PER_GLASS = SUGAR_PER_GLASS_G / GRAMS_PER_TEASPOON; // 6
const YEAR_TSP = TSP_PER_GLASS * 365; // 2,190
const YEAR_KG = (SUGAR_PER_GLASS_G * 365) / 1000; // 8.76

// The label decoded, one word per step. Not all bad news: INS 330 is fine.
const STEPS = [
  { term: 'sugar', tone: 'bad', title: 'Sugar comes before the mango.', text: 'Ingredients are listed from most to least. So this drink has more sugar than mango pulp.' },
  { term: 'pct', tone: 'bad', title: 'Less than a fifth is mango.', text: '19.5% is mango pulp. The rest is mostly water and sugar.' },
  { term: 'ins110', tone: 'bad', title: 'INS 110 is Sunset Yellow.', text: 'A synthetic colour. Part of that orange isn’t mango at all.' },
  { term: 'ins330', tone: 'ok', title: 'INS 330 is just citric acid.', text: 'The same acid as in lemons. Nothing to worry about — not every number is bad.' },
];

const pack = `
<div class="pack st-pack" aria-hidden="true">
  <div class="pack-in">
    <div class="pack-face pack-front">
      <div class="pf-brand">Cruncho</div>
      <div class="pf-name">Masala noodles</div>
      <div class="pf-burst"><span><small>MADE WITH</small>Real veggies!</span></div>
      <div class="pf-tag">No added MSG*</div>
      <div class="pf-fine">*Contains flavour enhancers. Net wt. 70 g</div>
    </div>
    <div class="pack-face pack-back">
      <div class="pb-head">INGREDIENTS</div>
      <p class="pb-list"><mark>Refined wheat flour (maida) (68%)</mark>, <mark>palm oil</mark>, iodised salt, thickener (INS 412), <mark>dehydrated vegetables (1.2%)</mark>, sugar, spices, <mark>flavour enhancers (INS 627, INS 631)</mark>, acidity regulator (INS 501).</p>
      <div class="pb-stick">
        <div class="pb-score"><span>41</span></div>
        <div class="pb-verdict"><b>Poor</b><span>FoodGuard score</span></div>
        <div class="pb-chips"><span>Veggies: 1.2%</span><span>High salt</span><span>INS 627 · 631</span></div>
      </div>
    </div>
  </div>
</div>`;

const sel = (key, text) => `<span class="st-term" data-term="${key}">${text}<i class="st-h tl"></i><i class="st-h tr"></i><i class="st-h bl"></i><i class="st-h br"></i></span>`;

export default function story() {
  return {
    path: '/story/',
    title: 'Ulta karke dekho',
    description: 'Turn the pack over: what the back of an Indian food label really says, told one screen at a time.',
    noindex: true,
    styles: ['/assets/story.css'],
    scripts: ['/assets/story.js'],
    body: `
<div class="st">

<section class="st-scene st-turn" data-scene style="--len:3">
  <div class="st-stick">
    <div class="st-turn-words">
      <p class="st-kick">Scroll to turn it over</p>
      <h1 class="st-big"><span class="st-a">Front pe:<br /><em>“Real veggies!”</em></span><span class="st-b">Back pe:<br /><em>1.2% veggies.</em></span></h1>
    </div>
    ${pack}
    <p class="st-note">A made-up pack. The trick on it is real.</p>
  </div>
</section>

<section class="st-scene st-glass" data-scene style="--len:2.5">
  <div class="st-stick">
    <div class="st-glass-words">
      <p class="st-kick">A “real mango” drink, 1 litre</p>
      <p class="st-num"><span data-count="19.5" data-dec="1">19.5</span>%</p>
      <h2 class="st-big st-mid">is mango. <em>The rest is water and sugar.</em></h2>
    </div>
    <div class="st-cup" aria-label="A glass: 19.5% mango pulp at the bottom, the rest water and sugar">
      <div class="st-fill st-rest"><span>Water + sugar</span></div>
      <div class="st-fill st-mango"><span>Mango 19.5%</span></div>
    </div>
  </div>
</section>

<section class="st-scene st-decode" data-scene data-steps="${STEPS.length}" style="--len:${STEPS.length}">
  <div class="st-stick">
    <div class="st-decode-in">
      <div class="st-label">
        <p class="st-label-k">INGREDIENTS · MANGO DRINK, 1 L</p>
        <p class="st-label-t">Water, ${sel('sugar', 'Sugar')}, Mango Pulp ${sel('pct', '(19.5%)')}, Acidity Regulator ${sel('ins330', '(INS 330)')}, Stabiliser (INS 440), Antioxidant (INS 300), Colour ${sel('ins110', '(INS 110)')}.</p>
      </div>
      <ol class="st-calls">
        ${STEPS.map((s, i) => `<li class="st-call st-${s.tone}" data-step="${i}" data-for="${s.term}"><b>${s.title}</b><span>${s.text}</span></li>`).join('')}
      </ol>
    </div>
    <p class="st-step-no" aria-hidden="true"><span data-stepno>1</span> / ${STEPS.length}</p>
  </div>
</section>

<section class="st-scene st-year" data-scene style="--len:4">
  <div class="st-stick">
    <div class="st-year-words">
      <p class="st-kick">One glass a day · ${SUGAR_PER_GLASS_G} g sugar · ${TSP_PER_GLASS} teaspoons</p>
      <p class="st-num st-day">Day <span data-count="365" data-from="1">365</span></p>
      <p class="st-tsp"><b data-count="${YEAR_TSP}" data-from="${TSP_PER_GLASS}">${YEAR_TSP.toLocaleString('en-IN')}</b> teaspoons of sugar</p>
      <h2 class="st-big st-mid st-end">That’s <em>${YEAR_KG.toFixed(1)} kg</em> in a year.</h2>
      <p class="st-small">WHO suggests keeping free sugar to about 25 g (6 teaspoons) a day for most adults. One glass is the whole day.</p>
    </div>
    <canvas class="st-jar" width="360" height="460" aria-label="A jar filling with one sugar cube for each day of the year"></canvas>
  </div>
</section>

<section class="st-cta">
  <div class="wrap">
    <h2 class="st-big">Pehle check karo.<br /><em>Phir khareedo.</em></h2>
    <p>FoodGuard reads the back of any pack sold in India — name, label photo or barcode. Free, no ads, no sign-up.</p>
    <div class="h-ctas">${playButton({ place: 'story' })}<a class="text-link" href="${APP_URL}">Or use it in your browser →</a></div>
  </div>
</section>

</div>`,
  };
}
