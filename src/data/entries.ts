export type Cat = 'sports' | 'ai' | 'stats';

export const CATS: { id: Cat; label: string }[] = [
  { id: 'sports', label: 'Sports' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'stats', label: 'Stats' },
];

export interface Link { href: string; label: string }
export interface Figure { src: string; alt: string; caption: string; w: number; h: number; wide?: boolean }

export interface Entry {
  slug: string;
  name: string;
  /** one line: what it does */
  what: string;
  /** the "price" */
  stat: { value: string; label: string };
  cats: Cat[];
  /** plate colour family for the item picture */
  plate: Cat;
  when: string;
  where: string;
  stack: string[];
  built: string[];
  results: string[];
  links: Link[];
  figures?: Figure[];
  /** card picture: an inline data drawing (src/assets/thumbs/<slug>.svg) or a photo */
  pic: { kind: 'svg' } | { kind: 'img'; src: string; alt: string; caption?: string };
  /** interactive charts on the detail view */
  charts?: ('qb' | 'journal' | 'journal-dow' | 'tennis' | 'fg' | 'replay')[];
  /** jump points in the demo video */
  chapters?: { t: number; label: string }[];
  /** clip: a shorter loop for the home card (skips intros) */
  video?: { src: string; poster: string; label: string; clip?: string };
  note?: string;
  /** short backstory, in my words, shown above the demo */
  story?: string;
  /** starters get the big cards at the top */
  starter?: boolean;
}

export const entries: Entry[] = [
  {
    slug: 'ucla-football-ai-assistant',
    name: 'UCLA Football AI Assistant',
    what: 'Built for UCLA Football’s strength staff: coaches ask about player data in plain English and get charts and reports.',
    stat: { value: '100%', label: 'eval fact checks' },
    starter: true,
    cats: ['sports', 'ai'],
    plate: 'ai',
    pic: { kind: 'img', src: '/thumbs/ucla-football-ai-assistant.jpg', alt: 'A coach question in the chat (Which offensive linemen have the weakest hamstrings? Show me a chart.) and the assistant answer with a bar chart' , caption: 'Asked live in the chat: “Which offensive linemen have the weakest hamstrings? Show me a chart.” Answered in 6.6 s, on synthetic data.' },
    video: { src: '/media/team-pulse.mp4', clip: '/media/team-pulse-loop.mp4', poster: '/media/team-pulse-poster.jpg', label: 'Captioned walkthrough of Team Pulse and the AI Assistant, on synthetic data' },
    when: '2026',
    where: 'UCLA Football strength staff, via Bruin Sports Analytics',
    stack: ['R / Shiny', 'Anthropic API', 'Tool use', 'dplyr'],
    built: [
      'AI tab inside UCLA Football’s strength-and-conditioning dashboard (7 data feeds)',
      '17 R tools the model calls to query real data instead of guessing',
      'Fallback: model writes an allow-listed dplyr pipeline, R runs it',
      'Metric dictionary for 60+ measurements and which direction is better',
      'Answers as charts, tables, CSVs, or a downloadable HTML report',
      'Team Pulse tab: 13 alert checks per athlete, availability, GPS load, load schedule, force testing, VBT, leaderboards',
      'Athlete view and a printable report for every page; dashboards staff can customize and save',
    ],
    results: [
      '32-question eval, all factual checks pass',
      'Cheaper model failed the eval on facts, so I kept the bigger one',
      'Demo on synthetic data; real-athlete use waiting on privacy approval',
    ],
    links: [{ href: '#demo', label: 'Watch demo' }],
    note: 'Recorded on synthetic data. Every athlete name and number is fake.',
    figures: [{ src: '/img/ai-assistant-answer.jpg', alt: 'Full Performance Assistant screen: the coach question, the written answer, and a bar chart', caption: 'The full screen: question on the right, answer and chart below.', w: 1600, h: 1084, wide: true }],
  },
  {
    slug: 'nfl-overtime-4th-down',
    name: '4th-Down OT Engine',
    what: 'Go, punt, or kick in NFL overtime. I built its field-goal model.',
    stat: { value: '0.78', label: 'AUC · my FG model' },
    starter: true,
    cats: ['sports', 'ai'],
    plate: 'sports',
    when: 'Feb – Mar 2026',
    where: 'Bruin Sports Analytics · 8-person team',
    stack: ['Python', 'XGBoost', 'scikit-learn', 'nfl_data_py'],
    built: [
      'Every unblocked NFL field goal 2016–2024 (8,742 kicks)',
      '15 features: distance, wind gusts, temperature, surface, altitude, kicker form, game pressure',
      'XGBoost tuned on Brier score, then isotonic-calibrated so 70% means 70%',
      'Feeds the live decision engine with three other sub-models',
      'Rebuilt the live app: one-pass scoring, a faster server, a new look, and a fix for a win-probability bug that said go for it from deep in your own end',
    ],
    results: [
      'Held-out ROC-AUC 0.78',
      'Brier 0.104 vs 0.122 for guessing the league rate',
      'Live at playbyplay.football',
      'Monotone constraints so a longer kick, stronger wind, or worse kicker never raises the odds; a fitted taper past 57 yd, where only 77 NFL attempts exist',
    ],
    links: [
      { href: 'https://playbyplay.football', label: 'Live tool' },
      { href: 'https://github.com/Bruin-Sports-Analytics/nfl-ot-4th-down-model/tree/feature/fg-probability-model', label: 'Code' },
    ],
    pic: { kind: 'img', src: '/thumbs/nfl-overtime-4th-down.jpg', alt: 'The live decision engine on 4th and 5 at midfield in overtime, calling a punt: 47.1% to win vs 45.6% going for it', caption: 'The live tool: 4th & 5 at midfield on the first OT possession, it calls the punt.' },
    charts: ['fg'],
    figures: [
      { src: '/img/fg-explainer.png', alt: 'Four-panel chart of field goal make probability by distance, kicker quality, weather, and game scenario', caption: 'The summary slide I presented.', w: 1600, h: 891, wide: true },
      { src: '/img/fg-heatmap.png', alt: 'Heatmap of make probability by kick distance and wind gust speed', caption: 'Distance × wind gust, league-average kicker.', w: 1600, h: 1002 },
    ],
  },
  {
    slug: 'qb-clutch-optimality',
    name: 'QB Clutch Ratings',
    what: 'Which QBs beat expectations in close games, from tracking data.',
    stat: { value: 'Herbert', label: '#1 clutch QB (2021)' },
    starter: true,
    cats: ['sports', 'stats'],
    plate: 'sports',
    when: 'Spring 2026',
    where: 'Bruin Sports Analytics · research team',
    stack: ['Python', 'XGBoost', 'SciPy', 'Big Data Bowl tracking'],
    built: [
      'Pipeline joining 10 Hz NFL tracking (2021, wks 1–8) to play-by-play',
      'Pass-rusher features; fixed data leakage across the team’s code',
      'XGBoost predicts EPA per dropback from pocket, pressure, QB, and game state',
      'Clutch = Q4/OT plays that are close (40–60% win prob), a 4th down within one score, or a 2-minute drill',
      'Clutch rating = performance vs. expected on clutch plays, minus the QB’s own average',
    ],
    results: [
      'Leave-one-week-out RMSE 1.57 EPA',
      'Top: Herbert, Goff, L. Jackson. Bottom: Brady, Wentz',
      'Small samples (11–41 clutch dropbacks per QB): a first look',
    ],
    links: [{ href: 'https://github.com/Bruin-Sports-Analytics/qb-optimality', label: 'Code' }],
    pic: { kind: 'img', src: '/thumbs/qb-clutch-optimality.jpg', alt: "Real 2021 Chargers play from tracking data: the pocket at the snap (dashed) and at the throw (filled), with the nearest rusher 1.2 yards from Herbert" , caption: 'A real play from the data (2021, Chargers at Chiefs, clutch dropback, +2.7 EPA): pocket at the snap (dashed) vs. at the throw (filled). Nearest rusher 1.2 yd from Herbert.' },
    charts: ['replay', 'qb'],
  },
  {
    slug: 'same-sky',
    name: 'Same Sky',
    what: 'Can AI predict which co-op puzzles people will fail? I trained one on human games and tested it.',
    stat: { value: '0.695', label: 'AUC on boards it never saw' },
    cats: ['ai', 'stats'],
    plate: 'ai',
    when: 'Dec 2026 – now',
    where: 'Personal project',
    stack: ['Python', 'PyTorch', 'Qwen3 + LoRA', 'vLLM', 'scikit-learn', 'JavaScript'],
    built: [
      'Fine-tuned a 4B language model on 4,289 human games of a two-player star puzzle',
      'Two copies play each other: 50 games on every board, so how often they lose becomes a difficulty score',
      'Ran it all on free GPUs, with a small test batch that stops a broken run before it wastes hours',
      'Wrote the scoring rules down before each run and kept the test boards locked until the end',
      'A site where you can take the AI’s seat or play with a friend, with no server and nothing recorded',
    ],
    results: [
      'On 737 locked boards, people failed 10% of the fifth the AI found safest and 49% of the fifth it found riskiest',
      'AUC 0.695 (95% 0.651 to 0.736) from the AI alone. Simple facts about the board score 0.682',
      'It missed the bar I set: adding the AI to those facts gained 0.020, and I needed at least 0.03',
      'A 3x bigger model (Qwen3 14B) did slightly better on practice boards but also missed: +0.022',
      'Why: with one human game per board, even a perfect predictor had only about +0.045 of room, and a real +0.022 passes my test 1 time in 4',
    ],
    links: [
      { href: 'https://eshaandhavala.github.io/same-sky/', label: 'Play it' },
      { href: 'https://github.com/EshaanDhavala/same-sky', label: 'Code' },
    ],
    note: 'The human games are from OneCommon (Udagawa and Aizawa). I generated every sky shown here, and the AI wrote every chat.',
    pic: { kind: 'img', src: '/thumbs/same-sky.jpg', alt: 'Two overlapping round star plates lined up, with one shared star circled in red and blue, next to a chat between two players', caption: 'After you pick, both views line up. Red is your pick, blue is your partner’s.' },
  },
  {
    slug: 'usaa-closure-reasons',
    name: 'Card Closure Reasons',
    what: 'Why members really closed their cards, mined from call transcripts.',
    stat: { value: '28→66%', label: 'captured' },
    cats: ['ai', 'stats'],
    plate: 'stats',
    when: 'Summer 2026',
    where: 'USAA · Data Science Intern',
    stack: ['SQL', 'Snowflake', 'Python', 'BERTopic'],
    built: [
      'Found 72% of a year’s closures logged as “No longer needed” (25,000+ cards)',
      'BERTopic + clustering on call transcripts',
      'Surfaced hidden reasons: financial hardship, competitor rates, fraud',
    ],
    results: [
      'Reason capture rate 28% → 66%',
      'Pitched 3 fixes to senior leadership: rep training, a better dropdown, predicting the reason before the call',
    ],
    links: [],
    pic: { kind: 'img', src: '/thumbs/usaa-closure-reasons-photo.jpg', alt: 'Eshaan at USAA headquarters in San Antonio during his data science internship', caption: 'At USAA in San Antonio, summer 2026.' },
    figures: [{ src: '/thumbs/usaa-closure-reasons.jpg', alt: 'Graphic: a closure-reason dropdown set to No longer needed, 72% of closures, reasons captured 28% to 66%', caption: 'The finding in one picture (a graphic, not company data).', w: 1280, h: 800 }],
    links: [{ href: 'mailto:eshaandhavala@gmail.com?subject=USAA%20project%20walkthrough', label: 'Ask for a walkthrough' }],
    note: 'Internal work. No company data shown.',
  },
  {
    slug: 'playscan',
    name: 'PlayScan',
    what: 'Calls run, pass, or special teams live from a TV broadcast.',
    stat: { value: '93%', label: 'accuracy · 37% baseline' },
    cats: ['sports', 'ai'],
    plate: 'sports',
    when: 'Jun – Sep 2025',
    where: 'Personal project',
    stack: ['PyTorch', 'ResNet18', 'LSTM', 'OpenCV'],
    built: [
      'Cut and hand-labeled 1,174 clips (326 pass, 419 run, 429 special teams)',
      '16 frames per play → ResNet18 → LSTM → class',
      'Live mode: detects each snap from screen motion, overlays the call',
    ],
    results: ['93% on held-out validation clips: 219 of 236 (majority-class baseline: 37%)', 'Demo: 6 validation plays it never trained on, with its real probabilities'],
    links: [{ href: '#demo', label: 'Watch demo' }, { href: 'https://github.com/EshaanDhavala/PlayScan', label: 'Code' }],
    pic: { kind: 'img', src: '/thumbs/playscan.jpg', alt: 'PlayScan calling a run play over an NFL broadcast' },
  },
  {
    slug: 'journal-to-data',
    story: 'I didn’t want to forget what college actually felt like day to day, so I started tracking everything: sleep, gym, classes, mood. Filling in a spreadsheet every night got old fast. So I flipped it: I just write a normal journal entry, and an LLM pulls the numbers out for me.',
    name: 'JournalToData',
    what: 'An LLM turns my nightly journal into daily metrics.',
    stat: { value: '15+', label: 'metrics per entry' },
    cats: ['ai'],
    plate: 'ai',
    when: 'Jan – Jun 2026',
    where: 'Personal project',
    stack: ['Python', 'Streamlit', 'OpenAI API', 'Google Sheets', 'Pydantic'],
    built: [
      'Extracts 15+ fields per entry: sleep, training, food, screen time, mood',
      'Pydantic validation; asks a follow-up when something’s missing',
      'Streamlit app: log, dashboard, weekly review, chat with your data',
    ],
    results: [
      '131 of 132 nights logged · 57 gym days · 8.2 h avg sleep',
      'Best mood: Fridays (8.3/10). Lowest: Tuesdays (7.5)',
      'Gym schedule: Mon/Tue 68%, Thu 58%, Sun 11%. Split: 21 push, 19 pull, 11 legs',
      'Sleep and mood barely move together (r = −0.12); gym days and rest days had the same mood',
      'Study hours had the strongest link to mood, and it was negative (r = −0.37)',
    ],
    links: [{ href: 'https://github.com/EshaanDhavala/Journal-to-Data-Base', label: 'Code' }],
    pic: { kind: 'img', src: '/thumbs/journal-to-data.jpg', alt: "The JournalToData dashboard: mood, study hours, screen time, workouts, and habits over Feb to June 2026" , caption: 'The real dashboard (my photo and weight cropped out).' },
  },
  {
    slug: 'tennis-scouting',
    name: 'Tennis Scouting',
    what: 'Serve/return analytics, a scouting app, and a travel map.',
    stat: { value: '8', label: 'opponents scouted' },
    cats: ['sports', 'stats'],
    plate: 'sports',
    when: 'Mar 2025 – Jun 2026',
    where: 'Bruin Sports Analytics · Tennis',
    stack: ['Python', 'Plotly Dash', 'R Leaflet'],
    built: [
      'Python ETL: serve accuracy, shot selection, return rates over 26 matches',
      'Dash app plotting every return by serve, side, stroke, spin, and score',
      'Leaflet travel map: venues, live weather, court conditions',
      'Built data for 12 untracked away matches from video',
    ],
    results: ['Scouting graphics for 8 opponents', 'Travel map used by players on the road'],
    links: [],
    pic: { kind: 'img', src: '/thumbs/tennis-scouting.jpg', alt: 'Travel dashboard map with a venue card showing live weather for SMU in Dallas' , caption: 'The travel dashboard: venue card with live weather.' },
  },
  {
    slug: 'amazon-household-size',
    name: 'Household Size Model',
    what: 'Predicts how many people live in a household from its Amazon orders.',
    stat: { value: '1st of 72', label: 'Kaggle private leaderboard' },
    cats: ['stats', 'ai'],
    plate: 'stats',
    when: 'Fall 2026',
    where: 'UCLA STATS 101C · team project',
    stack: ['R', 'XGBoost', 'glmnet', 'data.table'],
    built: [
      'My part: the model, from features to final blend',
      '1.8M Amazon orders turned into 76 features per person, for 5,027 people',
      '59 engineered features: kid and baby items, signs of a partner, pets, bulk buying, spending, timing',
      '17 stacked features: ridge regressions read the item titles, categories, and products, then feed their predictions to XGBoost',
      'Training-set ridge predictions are out-of-fold, so nobody’s own answer leaks into their features',
      'Final model: 80% XGBoost (5 seeds averaged) + 20% elastic net',
    ],
    results: [
      '1st of 72 on the final private leaderboard: RMSE 1.00214, next best 1.00341',
      'First to final submission, private RMSE: 1.080 → 1.002. Public RMSE: 1.063 → 0.976',
      '5-fold CV RMSE 0.980 vs 1.100 for guessing the average',
      'The blend scored slightly worse than XGBoost alone on the public board, but better on the private one',
      'Still about one person off on a 1 to 4+ scale: orders only say so much about who lives there',
    ],
    links: [{ href: 'https://doi.org/10.1038/s41597-024-03329-6', label: 'Dataset paper' }],
    note: 'Team project for a class Kaggle competition. Data: the public Open e-commerce 1.0 dataset; only group averages and model results are shown here.',
    pic: { kind: 'img', src: '/thumbs/amazon-household-size.jpg', alt: 'Report figure: average household size of people who bought each product category, led by breast pumps and bottle nipples, against an overall average of 2.44', caption: 'Report figure: buyers of baby and kid items live in bigger households than the 2.44 average (dashed line).' },
    figures: [
      { src: '/img/household-scores.png', alt: 'Bar chart of cross-validation, public, and private RMSE for the last three models', caption: 'RMSE for the last three models, lower is better (the axis starts near 0.97). M1: first stacked XGBoost. M2: tuned, with word pairs. M3: the final blend, best on the private board.', w: 1300, h: 800 },
      { src: '/img/household-pdp.png', alt: 'Four partial dependence plots: predicted household size rises with the ridge predictions, the chance of a 4+ household, and the share of kid items', caption: 'How the prediction moves with four of the top features. It jumps once kid items pass about 10% of orders.', w: 1600, h: 1100 },
    ],
  },
  {
    slug: 'house-prices',
    name: 'House Price Model',
    what: '7-predictor regression for a class Kaggle competition.',
    stat: { value: '0.888', label: 'Kaggle leaderboard R²' },
    cats: ['stats'],
    plate: 'stats',
    when: 'Mar 2026',
    where: 'UCLA STATS 101A · team of 3',
    stack: ['R', 'Linear regression'],
    built: [
      'log(price) on 7 predictors',
      'Engineered log total sq ft, centered year built, log lot area',
      'One interaction: quality × log(sq ft)',
      'Compared 3 candidate models on adj. R², AIC, BIC; checked diagnostics',
    ],
    results: [
      'Kaggle leaderboard R² 0.888 on 3,000 test homes',
      'Train adj. R² 0.761 on log price, up from 0.534 for the baseline',
      'AIC 11,565 vs 16,226 for the baseline',
    ],
    links: [],
    note: 'Class Kaggle dataset: the sale prices are synthetic, per the assignment.',
    pic: { kind: 'img', src: '/thumbs/house-prices.jpg', alt: "Report figure: log price vs log square footage by overall quality, showing non-parallel lines" , caption: 'The interaction the model is built on: price climbs faster with size in higher-quality houses.' },
  },
  {
    slug: 'adhd-diagnosis',
    name: 'ADHD Care Gap',
    what: 'How ADHD severity and treatment track family income.',
    stat: { value: '2.4×', label: 'severe rate, low vs high income' },
    cats: ['stats'],
    plate: 'stats',
    when: 'Spring 2026',
    where: 'DataLearn · team of 3',
    stack: ['Python', 'Survey weights', 'Logistic regression', 'CDC NS-DATA'],
    built: [
      'My part: severity and co-occurring conditions',
      'Severity by household income, survey-weighted',
      'Co-occurrence across 13 conditions',
      'Team logistic regression on who gets treated',
    ],
    results: [
      'Severe ADHD: 29% in the poorest households vs 12% in the highest (95% CI on the ratio 1.6–3.7×)',
      'Same severity, lower odds of any treatment in the poorest group (OR 0.47)',
      '69% have at least one other diagnosed condition',
    ],
    links: [],
    pic: { kind: 'img', src: '/thumbs/adhd-diagnosis.jpg', alt: 'The project chart: stacked bars of ADHD severity by household income, survey-weighted', caption: 'The team chart, re-run with survey weights.' },
  },
  {
    slug: 'souschef',
    name: 'SousChef',
    what: 'Tell it what’s in your kitchen, get recipes you can make.',
    stat: { value: 'Vertex AI', label: 'recipe agent' },
    cats: ['ai'],
    plate: 'ai',
    when: 'Apr – Jun 2024',
    where: 'Personal project',
    stack: ['Google Vertex AI', 'Python'],
    built: [
      'Scraped recipes from PDF cookbooks into a knowledge base',
      'Vertex AI agent with intent recognition for messy ingredient lists',
      'Matches what you have to recipes you can make',
    ],
    results: [],
    links: [],
    note: 'The original app wasn’t preserved, so the picture is an illustration of the flow, not a screenshot.',
    pic: { kind: 'img', src: '/thumbs/souschef.jpg', alt: "Illustration: a pantry question, ingredient chips, and three matching recipes" , caption: 'Illustration of the flow; the original app wasn’t preserved.' },
  },
];

export const bySlug = (slug: string) => {
  const e = entries.find((x) => x.slug === slug);
  if (!e) throw new Error(`Unknown entry: ${slug}`);
  return e;
};
