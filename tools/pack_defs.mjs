// Topic taxonomy + pack registry for the trivia bank.
// Source of truth for data/taxonomy.json and tools/merge_packs.mjs.
// ES module; not used at runtime by the game client.

/**
 * @typedef {object} PackDef
 * @property {string} id
 * @property {string} name
 * @property {string} topic  topic id
 * @property {string} prefix 3-letter question-id prefix (unique)
 * @property {boolean} [existing] harvest authored data/categories/<id>.json first
 * @property {string[]} [existingFrom] harvest authored questions from these pack files
 * @property {string[]} [wikidata] tools/raw/wikidata/<id>.json stems to pull
 * @property {{file: string, any?: string[], all?: string[], none?: string[]}[]} [opentdb]
 * @property {{file: string, any?: string[]}[]} [tta]
 * @property {string[]} [fillFrom] OpenTDB raw stems used as overflow pools
 */

/** @type {{id: string, name: string, packs: string[]}[]} */
export const TOPICS = [
  {
    id: 'us-history',
    name: 'US History',
    packs: [
      'us-presidents',
      'us-civil-war',
      'american-revolution',
      'us-constitution',
      'wwii',
      'ww1',
      'cold-war',
      'us-civil-rights',
      'vietnam-war',
      'war-of-1812',
      'us-gilded-age',
    ],
  },
  {
    id: 'us-geography',
    name: 'US Geography',
    packs: [
      'us-state-capitals',
      'us-states',
      'us-national-parks',
      'us-rivers-mountains',
      'us-cities',
      'us-landmarks',
    ],
  },
  {
    id: 'world',
    name: 'World',
    packs: [
      'world-capitals',
      'world-countries',
      'countries-flags',
      'countries-currency',
      'countries-geography',
      'world-geography',
      'european-history',
      'ancient-civilizations',
      'world-leaders',
      'modern-history',
    ],
  },
  {
    id: 'science-nature',
    name: 'Science & Nature',
    packs: [
      'space',
      'human-body',
      'animals',
      'biology',
      'chemistry',
      'physics',
      'inventions',
      'technology',
      'environment',
      'weather',
      'dinosaurs',
      'medicine',
    ],
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    packs: [
      'movies',
      'tv',
      'music',
      'video-games',
      'books-literature',
      'comics',
      'cartoons',
      'anime',
      'celebrities',
      'theater-musicals',
      'board-games',
      'pop-culture',
      'sci-fi-fantasy',
    ],
  },
  {
    id: 'sports',
    name: 'Sports',
    packs: [
      'sports-general',
      'olympics',
      'football',
      'basketball',
      'baseball',
      'soccer',
      'other-sports',
      'golf',
      'tennis',
      'hockey',
    ],
  },
  {
    id: 'food-drink',
    name: 'Food & Drink',
    packs: [
      'food-drink',
      'world-cuisines',
      'cooking',
      'drinks-coffee',
      'desserts',
      'wine-beer',
    ],
  },
  {
    id: 'arts-letters',
    name: 'Arts & Letters',
    packs: [
      'art',
      'authors',
      'mythology',
      'philosophy',
      'architecture',
      'photography',
      'poetry',
      'classical-music',
    ],
  },
  {
    id: 'lifestyle-misc',
    name: 'Lifestyle & Misc',
    packs: [
      'general-knowledge',
      'math',
      'computers',
      'vehicles',
      'fashion',
      'languages',
      'true-crime',
      'holidays',
    ],
  },
];

/**
 * Full pack registry. Order matters: dedicated Wikidata packs claim raw
 * questions first, then OpenTDB keyword splits, then overflow fill.
 * @type {PackDef[]}
 */
export const PACKS = [
  // ---- US History ----
  {
    id: 'us-presidents', name: 'US Presidents', topic: 'us-history', prefix: 'usp',
    existingFrom: ['history'],
    wikidata: ['us-presidents'],
    opentdb: [
      { file: 'politics', any: ['president', 'white house', 'lincoln', 'washington', 'roosevelt', 'jefferson'] },
      { file: 'history', any: ['president', 'lincoln', 'washington', 'roosevelt', 'jefferson', 'kennedy', 'fdr', 'truman', 'reagan'] },
    ],
    fillFrom: ['history', 'politics'],
  },
  {
    id: 'us-civil-war', name: 'US Civil War', topic: 'us-history', prefix: 'ucw',
    existingFrom: ['history'],
    wikidata: ['us-civil-war'],
    opentdb: [
      { file: 'history', any: ['civil war', 'confederate', 'confederacy', 'union army', 'gettysburg', 'fort sumter', 'appomattox', 'emancipation', 'robert e lee', 'ulysses', 'grant', 'sherman', 'antietam', 'bull run'] },
      { file: 'politics', any: ['civil war', 'emancipation', 'confederate'] },
    ],
    fillFrom: ['history'],
  },
  {
    id: 'american-revolution', name: 'American Revolution', topic: 'us-history', prefix: 'are',
    existingFrom: ['history'],
    wikidata: ['american-revolution'],
    opentdb: [
      { file: 'history', any: ['revolutionary', 'revolution', '1776', 'declaration of independence', 'paul revere', 'boston tea', 'lexington', 'concord', 'yorktown', 'benjamin franklin', 'samuel adams', 'bunker hill', 'valley forge', 'continental congress'] },
    ],
    fillFrom: ['history', 'politics'],
  },
  {
    id: 'us-constitution', name: 'US Constitution', topic: 'us-history', prefix: 'ucn',
    existingFrom: ['history'],
    wikidata: ['us-constitution'],
    opentdb: [
      { file: 'politics', any: ['constitution', 'amendment', 'bill of rights', 'founding father', 'federalist', 'electoral', 'supreme court', 'congress'] },
      { file: 'history', any: ['constitution', 'amendment', 'bill of rights', 'federalist'] },
    ],
    fillFrom: ['politics', 'history'],
  },
  {
    id: 'wwii', name: 'World War II', topic: 'us-history', prefix: 'ww2',
    existingFrom: ['history'],
    wikidata: ['wwii'],
    opentdb: [
      { file: 'history', any: ['world war ii', 'world war 2', 'wwii', 'ww2', 'hitler', 'churchill', 'd-day', 'pearl harbor', 'stalingrad', 'normandy', 'hiroshima', 'nagasaki', 'auschwitz', 'roosevelt', 'axis', 'allies', 'mussolini', 'tojo', 'rommel', 'battle of britain', 'ok'] },
    ],
    fillFrom: ['history'],
  },
  {
    id: 'ww1', name: 'World War I', topic: 'us-history', prefix: 'ww1',
    existingFrom: ['history'],
    wikidata: ['ww1'],
    opentdb: [
      { file: 'history', any: ['world war i', 'world war 1', 'wwi', 'ww1', 'trench', 'somme', 'verdun', 'archduke', 'franz ferdinand', 'kaiser', 'armistice', '1918', '1914', 'gallipoli', 'luftwaffe'] },
    ],
    fillFrom: ['history'],
  },
  {
    id: 'cold-war', name: 'Cold War', topic: 'us-history', prefix: 'cld',
    existingFrom: ['history'],
    wikidata: ['cold-war'],
    opentdb: [
      { file: 'history', any: ['cold war', 'berlin wall', 'cuban missile', 'iron curtain', 'soviet', 'ussr', 'korea', 'soviet union', 'mccarthy', 'glasnost', 'perestroika', 'gagarin', 'space race', 'berlin airlift', 'truman doctrine', 'nato'] },
    ],
    fillFrom: ['history', 'politics'],
  },
  {
    id: 'us-civil-rights', name: 'US Civil Rights', topic: 'us-history', prefix: 'crt',
    existingFrom: ['history'],
    wikidata: ['us-civil-rights'],
    opentdb: [
      { file: 'history', any: ['civil rights', 'martin luther king', 'mlk', 'montgomery', 'selma', 'rosa parks', 'segregation', 'emancipation', 'abolition', 'suffrage', '19th amendment', 'voting rights', 'little rock'] },
      { file: 'politics', any: ['civil rights', 'segregation', 'suffrage'] },
    ],
    fillFrom: ['history', 'politics'],
  },
  {
    id: 'vietnam-war', name: 'Vietnam War', topic: 'us-history', prefix: 'vnm',
    existingFrom: ['history'],
    wikidata: ['vietnam-war'],
    opentdb: [
      { file: 'history', any: ['vietnam', 'saigon', 'ho chi minh', 'gulf of tonkin', 'tet offensive', 'my lai', 'agent orange', 'khe sanh', 'viet cong', 'napalm'] },
    ],
    fillFrom: ['history'],
  },
  {
    id: 'war-of-1812', name: 'War of 1812', topic: 'us-history', prefix: 'w12',
    existingFrom: ['history'],
    wikidata: ['war-of-1812'],
    opentdb: [
      { file: 'history', any: ['war of 1812', 'star-spangled', 'francis scott key', 'old ironsides', 'andrew jackson', 'new orleans 1815', 'burning of washington', '1812'] },
    ],
    fillFrom: ['history'],
  },
  {
    id: 'us-gilded-age', name: 'US Gilded Age', topic: 'us-history', prefix: 'gld',
    wikidata: ['us-gilded-age'],
    opentdb: [
      { file: 'history', any: ['industrial', 'railroad', 'carnegie', 'rockefeller', 'vanderbilt', 'gilded', 'robber baron', 'transcontinental', 'ellis island', 'immigration 1800', 'sweatshop'] },
    ],
    fillFrom: ['history'],
  },

  // ---- US Geography ----
  {
    id: 'us-state-capitals', name: 'US State Capitals', topic: 'us-geography', prefix: 'usc',
    wikidata: ['us-state-capitals', 'us-capitals'],
    opentdb: [
      { file: 'geography', any: ['capital of', 'state capital'] },
    ],
    fillFrom: ['geography'],
  },
  {
    id: 'us-states', name: 'US States', topic: 'us-geography', prefix: 'ust',
    wikidata: ['us-states'],
    opentdb: [
      { file: 'geography', any: ['u.s. state', 'us state', 'american state', 'louisiana', 'alaska', 'hawaii', 'texas', 'california', 'florida', 'montana', 'colorado', 'state of', 'postal abbrev'] },
    ],
    fillFrom: ['geography'],
  },
  {
    id: 'us-national-parks', name: 'US National Parks', topic: 'us-geography', prefix: 'unp',
    wikidata: ['us-national-parks'],
    opentdb: [
      { file: 'geography', any: ['national park', 'yellowstone', 'yosemite', 'grand canyon', 'zion', 'glacier', 'everglades', 'olympic national', 'denali', 'joshua tree', 'acadia'] },
    ],
    fillFrom: ['geography'],
  },
  {
    id: 'us-rivers-mountains', name: 'US Rivers & Mountains', topic: 'us-geography', prefix: 'urm',
    wikidata: ['us-rivers-mountains'],
    opentdb: [
      { file: 'geography', any: ['mississippi', 'missouri river', 'colorado river', 'rocky mountain', 'appalachian', 'denali', 'mount mckinley', 'sierra nevada', 'great lakes', 'lake superior', 'lake erie', 'grand teton', 'mount rainier'] },
    ],
    fillFrom: ['geography'],
  },
  {
    id: 'us-cities', name: 'US Cities', topic: 'us-geography', prefix: 'uct',
    wikidata: ['us-cities'],
    opentdb: [
      { file: 'geography', any: ['new york', 'chicago', 'los angeles', 'houston', 'phoenix', 'philadelphia', 'san antonio', 'san diego', 'dallas', 'san francisco', 'seattle', 'denver', 'atlanta', 'miami', 'boston', 'austin', 'nashville', 'new orleans', 'las vegas', 'portland'] },
    ],
    fillFrom: ['geography'],
  },
  {
    id: 'us-landmarks', name: 'US Landmarks', topic: 'us-geography', prefix: 'ulm',
    wikidata: ['us-landmarks'],
    opentdb: [
      { file: 'geography', any: ['statue of liberty', 'golden gate', 'mount rushmore', 'white house', 'hoover dam', 'empire state', 'gateway arch', 'independence hall', 'alcatraz', 'liberty bell', 'niagara'] },
    ],
    fillFrom: ['geography'],
  },

  // ---- World ----
  {
    id: 'world-capitals', name: 'World Capitals', topic: 'world', prefix: 'wcp',
    wikidata: ['world-capitals'],
    opentdb: [
      { file: 'geography', any: ['capital of', 'capital city'] },
    ],
    fillFrom: ['geography'],
  },
  {
    id: 'world-countries', name: 'World Countries', topic: 'world', prefix: 'wct',
    wikidata: ['world-countries', 'countries-continent'],
    opentdb: [
      { file: 'geography', any: ['country', 'nation', 'border', 'sovereign'] },
    ],
    fillFrom: ['geography'],
  },
  {
    id: 'countries-flags', name: 'Countries & Flags', topic: 'world', prefix: 'cfl',
    wikidata: ['countries-flags'],
    opentdb: [
      { file: 'geography', any: ['flag', 'emblem', 'coat of arms', 'national animal', 'national bird'] },
    ],
    fillFrom: ['geography', 'general-knowledge'],
  },
  {
    id: 'countries-currency', name: 'Countries & Currency', topic: 'world', prefix: 'ccy',
    wikidata: ['countries-currency'],
    opentdb: [
      { file: 'geography', any: ['currency', 'euro', 'yen', 'pound sterling', 'rupee', 'peso', 'won ', 'yuan', 'dollar'] },
    ],
    fillFrom: ['geography', 'general-knowledge'],
  },
  {
    id: 'countries-geography', name: 'Countries & Geography', topic: 'world', prefix: 'cge',
    wikidata: ['countries-geography'],
    opentdb: [
      { file: 'geography', any: ['highest', 'mountain', 'river', 'desert', 'island', 'continent', 'ocean', 'sea of', 'gulf of'] },
    ],
    fillFrom: ['geography'],
  },
  {
    id: 'world-geography', name: 'World Geography', topic: 'world', prefix: 'wge',
    wikidata: ['world-geography'],
    opentdb: [
      { file: 'geography', any: ['world', 'europe', 'asia', 'africa', 'south america', 'australia', 'antarctica', 'ocean', 'pacific', 'atlantic', 'amazon', 'sahara', 'himalaya'] },
    ],
    fillFrom: ['geography'],
  },
  {
    id: 'european-history', name: 'European History', topic: 'world', prefix: 'euh',
    wikidata: ['european-history'],
    opentdb: [
      { file: 'history', any: ['europe', 'european', 'britain', 'english', 'french', 'german', 'spanish', 'italian', 'roman', 'empire', 'monarch', 'king of', 'queen of', 'napoleon', 'victorian', 'renaissance', 'medieval', 'middle ages'] },
    ],
    fillFrom: ['history'],
  },
  {
    id: 'ancient-civilizations', name: 'Ancient Civilizations', topic: 'world', prefix: 'acv',
    wikidata: ['ancient-civilizations'],
    opentdb: [
      { file: 'history', any: ['ancient', 'egypt', 'greek', 'greece', 'rome', 'roman', 'mesopotamia', 'babylon', 'persia', 'maya', 'aztec', 'inca', 'pharaoh', 'pyramid', 'colosseum', 'parthenon', 'viking', 'norse'] },
      { file: 'mythology', any: ['egypt', 'norse', 'greek', 'roman', 'ancient', 'pharaoh', 'odin', 'zeus', 'jupiter', 'ra ', 'anubis'] },
    ],
    fillFrom: ['history', 'mythology'],
  },
  {
    id: 'world-leaders', name: 'World Leaders', topic: 'world', prefix: 'wld',
    wikidata: ['world-leaders'],
    opentdb: [
      { file: 'history', any: ['leader', 'chancellor', 'prime minister', 'president of', 'dictator', 'emperor', 'tsar', 'czar', 'napoleon', 'churchill', 'gandhi', 'mandela', 'castro'] },
      { file: 'politics', any: ['prime minister', 'chancellor', 'world leader', 'united nations', 'nato'] },
    ],
    fillFrom: ['history', 'politics'],
  },
  {
    id: 'modern-history', name: 'Modern History', topic: 'world', prefix: 'mdh',
    wikidata: ['modern-history'],
    opentdb: [
      { file: 'history', any: ['20th century', '21st century', '1990', '2000', '2010', 'cold war', 'global', 'independence', 'decoloniz', 'revolution of', 'fall of'] },
    ],
    fillFrom: ['history'],
  },

  // ---- Science & Nature ----
  {
    id: 'space', name: 'Space', topic: 'science-nature', prefix: 'spa',
    wikidata: ['space'],
    opentdb: [
      { file: 'science-nature', any: ['space', 'planet', 'star', 'moon', 'mars', 'jupiter', 'saturn', 'neptune', 'uranus', 'venus', 'mercury', 'asteroid', 'comet', 'galaxy', 'nasa', 'astronaut', 'orbit', 'telescope', 'solar system', 'milky way', 'black hole', 'rocket', 'apollo', 'iss', 'international space'] },
    ],
    fillFrom: ['science-nature'],
  },
  {
    id: 'human-body', name: 'Human Body', topic: 'science-nature', prefix: 'hum',
    wikidata: ['human-body'],
    opentdb: [
      { file: 'science-nature', any: ['body', 'organ', 'heart', 'brain', 'lung', 'liver', 'kidney', 'blood', 'bone', 'muscle', 'skin', 'cell', 'dna', 'chromosome', 'nervous system', 'digest', 'respirat', 'circulat', 'insulin', 'hormone', 'anatomy', 'skull', 'spine', 'vertebr'] },
    ],
    fillFrom: ['science-nature'],
  },
  {
    id: 'animals', name: 'Animals', topic: 'science-nature', prefix: 'ani',
    existing: true,
    existingFrom: ['animals'],
    wikidata: ['animals'],
    opentdb: [
      { file: 'animals', any: [] },
      { file: 'science-nature', any: ['animal', 'species', 'mammal', 'reptile', 'amphibian', 'insect', 'bird', 'fish', 'wolf', 'bear', 'shark', 'whale', 'dolphin', 'snake', 'eagle', 'penguin', 'primate', 'cat', 'dog breed'] },
    ],
    fillFrom: ['animals', 'science-nature'],
  },
  {
    id: 'biology', name: 'Biology', topic: 'science-nature', prefix: 'bio',
    wikidata: ['biology'],
    opentdb: [
      { file: 'science-nature', any: ['biology', 'cell', 'organism', 'evolution', 'species', 'photosynth', 'genetic', 'gene', 'enzyme', 'bacteria', 'virus', 'fungi', 'mitosis', 'meiosis', 'ecosystem', 'habitat', 'taxonomy', 'eukaryot', 'prokaryot', 'protein', 'rna', 'dna'] },
    ],
    fillFrom: ['science-nature', 'animals'],
  },
  {
    id: 'chemistry', name: 'Chemistry', topic: 'science-nature', prefix: 'chm',
    wikidata: ['chemistry'],
    opentdb: [
      { file: 'science-nature', any: ['chemic', 'element', 'periodic', 'molecule', 'atom', 'acid', 'base', 'reaction', 'oxygen', 'hydrogen', 'carbon', 'nitrogen', 'sodium', 'chlorine', 'iron', 'gold', 'silver', 'copper', 'ph ', 'solution', 'compound', 'isotope', 'electron', 'proton', 'neutron'] },
    ],
    fillFrom: ['science-nature'],
  },
  {
    id: 'physics', name: 'Physics', topic: 'science-nature', prefix: 'phy',
    wikidata: ['physics'],
    opentdb: [
      { file: 'science-nature', any: ['physics', 'force', 'energy', 'gravity', 'velocity', 'acceleration', 'quantum', 'relativity', 'einstein', 'newton', 'thermodynam', 'velocity', 'momentum', 'voltage', 'current', 'resistor', 'circuit', 'laser', 'magnet', 'radiation', 'nuclear', 'fission', 'fusion', 'si unit'] },
    ],
    fillFrom: ['science-nature', 'computers'],
  },
  {
    id: 'inventions', name: 'Inventions', topic: 'science-nature', prefix: 'inv',
    wikidata: ['inventions'],
    opentdb: [
      { file: 'science-nature', any: ['invent', 'patent', 'discovered by', 'telephone', 'light bulb', 'printing press', 'steam engine', 'telescope', 'microscope'] },
      { file: 'history', any: ['invent', 'patent', 'telephone', 'light bulb', 'wright brother'] },
    ],
    fillFrom: ['science-nature', 'computers', 'history'],
  },
  {
    id: 'technology', name: 'Technology', topic: 'science-nature', prefix: 'tec',
    wikidata: ['technology'],
    opentdb: [
      { file: 'computers', any: ['internet', 'software', 'hardware', 'protocol', 'browser', 'operating system', 'algorithm', 'database', 'network'] },
      { file: 'science-nature', any: ['technology', 'engineer', 'robot', 'artificial intelligence', 'satellite'] },
    ],
    fillFrom: ['computers', 'science-nature'],
  },
  {
    id: 'environment', name: 'Environment', topic: 'science-nature', prefix: 'env',
    wikidata: ['environment'],
    opentdb: [
      { file: 'science-nature', any: ['environment', 'climate', 'pollution', 'recycle', 'extinct', 'endangered', 'conservation', 'ozone', 'greenhouse', 'carbon', 'renewable', 'habitat', 'deforest', 'ecology'] },
    ],
    fillFrom: ['science-nature', 'animals'],
  },
  {
    id: 'weather', name: 'Weather', topic: 'science-nature', prefix: 'wea',
    wikidata: ['weather'],
    opentdb: [
      { file: 'science-nature', any: ['weather', 'storm', 'hurricane', 'tornado', 'cloud', 'rain', 'snow', 'temperature', 'celsius', 'fahrenheit', 'humidity', 'wind', 'barometer', 'thunder', 'lightning', 'hail', 'drought', 'monsoon', 'el nino', 'fog', 'atmosphere'] },
    ],
    fillFrom: ['science-nature', 'geography'],
  },
  {
    id: 'dinosaurs', name: 'Dinosaurs', topic: 'science-nature', prefix: 'din',
    wikidata: ['dinosaurs'],
    opentdb: [
      { file: 'science-nature', any: ['dinosaur', 'fossil', 'jurassic', 'cretaceous', 'triassic', 't-rex', 'tyrannosaurus', 'velociraptor', 'stegosaurus', 'triceratops', 'pterosaur', 'paleontol', 'mesozoic'] },
    ],
    fillFrom: ['science-nature', 'animals'],
  },
  {
    id: 'medicine', name: 'Medicine', topic: 'science-nature', prefix: 'med',
    wikidata: ['medicine'],
    opentdb: [
      { file: 'science-nature', any: ['medic', 'vaccine', 'disease', 'virus', 'bacteria', 'symptom', 'doctor', 'surgery', 'pharm', 'antibiotic', 'insulin', 'penicillin', 'x-ray', 'mri', 'clinic', 'health', 'immune'] },
    ],
    fillFrom: ['science-nature', 'human-body'],
  },

  // ---- Entertainment ----
  {
    id: 'movies', name: 'Movies', topic: 'entertainment', prefix: 'mov',
    existingFrom: ['entertainment', 'pop-culture'],
    wikidata: ['movies'],
    opentdb: [{ file: 'movies', any: [] }],
    tta: [{ file: 'movies', any: [] }],
    fillFrom: ['movies', 'celebrities'],
  },
  {
    id: 'tv', name: 'TV', topic: 'entertainment', prefix: 'tvs',
    existingFrom: ['entertainment', 'pop-culture'],
    wikidata: ['tv'],
    opentdb: [{ file: 'tv', any: [] }],
    fillFrom: ['tv', 'celebrities'],
  },
  {
    id: 'music', name: 'Music', topic: 'entertainment', prefix: 'mus',
    existing: true,
    existingFrom: ['music', 'entertainment'],
    wikidata: ['music'],
    opentdb: [{ file: 'music', any: [] }],
    tta: [{ file: 'music', any: [] }],
    fillFrom: ['music'],
  },
  {
    id: 'video-games', name: 'Video Games', topic: 'entertainment', prefix: 'vid',
    wikidata: ['video-games'],
    opentdb: [{ file: 'video-games', any: [] }],
    fillFrom: ['video-games', 'computers'],
  },
  {
    id: 'books-literature', name: 'Books & Literature', topic: 'entertainment', prefix: 'bkl',
    existingFrom: ['entertainment', 'pop-culture'],
    wikidata: ['books-literature'],
    opentdb: [{ file: 'books-literature', any: [] }],
    tta: [{ file: 'books-literature', any: [] }],
    fillFrom: ['books-literature'],
  },
  {
    id: 'comics', name: 'Comics', topic: 'entertainment', prefix: 'cmc',
    opentdb: [{ file: 'comics', any: [] }],
    fillFrom: ['comics', 'cartoons', 'movies'],
  },
  {
    id: 'cartoons', name: 'Cartoons', topic: 'entertainment', prefix: 'car',
    opentdb: [{ file: 'cartoons', any: [] }],
    fillFrom: ['cartoons', 'anime', 'tv'],
  },
  {
    id: 'anime', name: 'Anime', topic: 'entertainment', prefix: 'anm',
    opentdb: [{ file: 'anime', any: [] }],
    fillFrom: ['anime', 'cartoons'],
  },
  {
    id: 'celebrities', name: 'Celebrities', topic: 'entertainment', prefix: 'cel',
    wikidata: ['celebrities'],
    opentdb: [
      { file: 'celebrities', any: [] },
      { file: 'general-knowledge', any: ['actor', 'actress', 'celebrity', 'famous', 'star', 'singer', 'rapper', 'influencer'] },
      { file: 'movies', any: ['actor', 'actress', 'star', 'oscar', 'academy award'] },
    ],
    fillFrom: ['movies', 'music', 'tv', 'general-knowledge'],
  },
  {
    id: 'theater-musicals', name: 'Theater & Musicals', topic: 'entertainment', prefix: 'thm',
    wikidata: ['theater-musicals'],
    opentdb: [
      { file: 'books-literature', any: ['play', 'musical', 'shakespeare', 'hamlet', 'macbeth', 'romeo', 'broadway', 'west end', 'opera', 'sondheim', 'hamilton', 'phantom', 'les mis'] },
      { file: 'general-knowledge', any: ['musical', 'broadway', 'theatre', 'theater', 'shakespeare'] },
    ],
    fillFrom: ['books-literature', 'music', 'general-knowledge'],
  },
  {
    id: 'board-games', name: 'Board Games', topic: 'entertainment', prefix: 'brd',
    wikidata: ['board-games'],
    opentdb: [
      { file: 'general-knowledge', any: ['chess', 'checkers', 'monopoly', 'scrabble', 'board game', 'dice', 'poker', 'card game', 'go game', 'backgammon', 'clue', 'risk', 'catan'] },
      { file: 'video-games', any: ['board game', 'chess'] },
    ],
    fillFrom: ['general-knowledge', 'video-games'],
  },
  {
    id: 'pop-culture', name: 'Pop Culture', topic: 'entertainment', prefix: 'pop',
    existing: true,
    existingFrom: ['pop-culture', 'entertainment'],
    opentdb: [
      { file: 'general-knowledge', any: [] },
      { file: 'celebrities', any: [] },
    ],
    fillFrom: ['general-knowledge', 'movies', 'tv', 'music'],
  },
  {
    id: 'sci-fi-fantasy', name: 'Sci-Fi & Fantasy', topic: 'entertainment', prefix: 'sff',
    opentdb: [
      { file: 'movies', any: ['star wars', 'star trek', 'harry potter', 'lord of the rings', 'marvel', 'dc ', 'fantasy', 'sci-fi', 'science fiction', 'superman', 'batman', 'spider-man', 'avengers', 'x-men', 'matrix', 'alien', 'predator', 'terminator', 'hobbit', 'narnia', 'doctor who', 'zombie', 'vampire', 'dragon', 'wizard', 'witch', 'magic'] },
      { file: 'books-literature', any: ['fantasy', 'sci-fi', 'science fiction', 'harry potter', 'tolkien', 'lord of the rings', 'hobbit', 'narnia', 'dragon', 'wizard', 'witch', 'magic', 'dystopia', 'spacecraft'] },
      { file: 'tv', any: ['star trek', 'doctor who', 'sci-fi', 'fantasy', 'supernatural', 'zombie', 'vampire'] },
      { file: 'video-games', any: ['fantasy', 'sci-fi', 'zelda', 'final fantasy', 'elder scrolls', 'fallout', 'mass effect', 'halo'] },
      { file: 'comics', any: ['marvel', 'dc', 'superman', 'batman', 'spider-man', 'x-men', 'avengers'] },
    ],
    fillFrom: ['movies', 'books-literature', 'tv', 'video-games', 'comics'],
  },

  // ---- Sports ----
  {
    id: 'sports-general', name: 'Sports General', topic: 'sports', prefix: 'spo',
    existing: true,
    existingFrom: ['sports'],
    opentdb: [{ file: 'sports', any: [] }],
    tta: [{ file: 'sports', any: [] }],
    fillFrom: ['sports'],
  },
  {
    id: 'olympics', name: 'Olympics', topic: 'sports', prefix: 'oly',
    wikidata: ['olympics'],
    opentdb: [
      { file: 'sports', any: ['olympic', 'olympics', 'gold medal', 'ioc', 'summer games', 'winter games', 'torch'] },
    ],
    fillFrom: ['sports'],
  },
  {
    id: 'football', name: 'Football (NFL)', topic: 'sports', prefix: 'fbl',
    opentdb: [
      { file: 'sports', any: ['nfl', 'football', 'super bowl', 'touchdown', 'quarterback', 'ncaa football', 'yard line', 'gridiron', 'steelers', 'cowboys', 'packers', 'patriots', 'chiefs', '49ers', 'eagles', 'bears', 'giants', 'jets', 'ravens', 'bills'] },
    ],
    fillFrom: ['sports'],
  },
  {
    id: 'basketball', name: 'Basketball', topic: 'sports', prefix: 'bkb',
    opentdb: [
      { file: 'sports', any: ['basketball', 'nba', 'ncaa basketball', 'slam dunk', 'three-point', 'lebron', 'jordan', 'kobe', 'lakers', 'celtics', 'bulls', 'warriors', 'heat', 'nets', 'knicks'] },
    ],
    fillFrom: ['sports'],
  },
  {
    id: 'baseball', name: 'Baseball', topic: 'sports', prefix: 'bsb',
    opentdb: [
      { file: 'sports', any: ['baseball', 'mlb', 'world series', 'home run', 'pitcher', 'yankees', 'red sox', 'dodgers', 'cubs', 'cardinals', 'home plate', 'inning', 'grand slam', 'batting'] },
    ],
    fillFrom: ['sports'],
  },
  {
    id: 'soccer', name: 'Soccer', topic: 'sports', prefix: 'soc',
    opentdb: [
      { file: 'sports', any: ['soccer', 'fifa', 'world cup', 'premier league', 'la liga', 'serie a', 'bundesliga', 'uefa', 'offside', 'goalkeeper', 'pele', 'messi', 'ronaldo', 'maradona', 'manchester', 'barcelona', 'real madrid', 'chelsea', 'arsenal'] },
    ],
    fillFrom: ['sports'],
  },
  {
    id: 'other-sports', name: 'Other Sports', topic: 'sports', prefix: 'osp',
    opentdb: [
      { file: 'sports', any: ['boxing', 'mma', 'ufc', 'wrestling', 'wwe', 'wrestle', 'snooker', 'darts', 'cricket', 'rugby', 'swimming', 'athletics', 'track and field', 'gymnastic', 'figure skating', 'ski', 'snowboard', 'surf', 'climbing', 'rugby', 'nascar', 'formula 1', 'f1 ', 'indycar', 'le mans', 'marathon', 'bowling', 'billiard', 'pool '] },
    ],
    fillFrom: ['sports'],
  },
  {
    id: 'golf', name: 'Golf', topic: 'sports', prefix: 'glf',
    wikidata: ['golf'],
    opentdb: [
      { file: 'sports', any: ['golf', 'pga', 'birdie', 'eagle', 'bogey', 'fairway', 'putting', 'masters', 'open championship', 'ryder cup', 'tiger woods', 'nicklaus', 'par '] },
    ],
    fillFrom: ['sports'],
  },
  {
    id: 'tennis', name: 'Tennis', topic: 'sports', prefix: 'ten',
    opentdb: [
      { file: 'sports', any: ['tennis', 'wimbledon', 'grand slam', 'us open tennis', 'french open', 'australian open', 'atp', 'wta', 'federer', 'nadal', 'djokovic', 'serena', 'serve and volley', 'deuce'] },
    ],
    fillFrom: ['sports'],
  },
  {
    id: 'hockey', name: 'Hockey', topic: 'sports', prefix: 'hck',
    opentdb: [
      { file: 'sports', any: ['hockey', 'nhl', 'stanley cup', 'ice hockey', 'puck', 'slapshot', 'hat trick', 'overtime goal', 'canadiens', 'maple leafs', 'red wings', 'bruins', 'blackhawks', 'rangers'] },
    ],
    fillFrom: ['sports'],
  },

  // ---- Food & Drink ----
  {
    id: 'food-drink', name: 'Food & Drink', topic: 'food-drink', prefix: 'fod',
    existing: true,
    existingFrom: ['food-drink'],
    opentdb: [
      { file: 'general-knowledge', any: ['food', 'drink', 'cuisine', 'recipe', 'ingredient', 'coffee', 'tea', 'wine', 'beer', 'cheese', 'bread', 'chocolate', 'pizza', 'sushi', 'pasta', 'curry', 'spice', 'fruit', 'vegetable', 'meat', 'seafood', 'dessert', 'cake', 'cookie', 'soup', 'salad', 'sandwich', 'burger'] },
    ],
    tta: [{ file: 'food-drink', any: [] }],
    fillFrom: ['general-knowledge'],
  },
  {
    id: 'world-cuisines', name: 'World Cuisines', topic: 'food-drink', prefix: 'wcu',
    wikidata: ['world-cuisines'],
    opentdb: [
      { file: 'general-knowledge', any: ['italian', 'french', 'chinese', 'japanese', 'mexican', 'indian', 'thai', 'korean', 'greek', 'spanish', 'turkish', 'vietnamese', 'ethiopian', 'moroccan', 'peruvian', 'brazilian', 'lebanese', 'soul food', 'cajun', 'tex-mex', 'dim sum', 'tapas', 'sushi', 'ramen', 'taco', 'burrito', 'paella', 'falafel', 'hummus', 'kimchi'] },
    ],
    fillFrom: ['general-knowledge'],
  },
  {
    id: 'cooking', name: 'Cooking', topic: 'food-drink', prefix: 'cok',
    wikidata: ['cooking'],
    opentdb: [
      { file: 'general-knowledge', any: ['cook', 'bake', 'roast', 'sauté', 'saute', 'braise', 'grill', 'fry', 'boil', 'simmer', 'marinate', 'recipe', 'chef', 'kitchen', 'oven', 'skillet', 'whisk', 'knife skill', 'mise en place', 'al dente', 'carameliz', 'ferment'] },
    ],
    fillFrom: ['general-knowledge', 'food-drink'],
  },
  {
    id: 'drinks-coffee', name: 'Drinks & Coffee', topic: 'food-drink', prefix: 'drk',
    wikidata: ['drinks-coffee'],
    opentdb: [
      { file: 'general-knowledge', any: ['coffee', 'espresso', 'latte', 'cappuccino', 'tea', 'matcha', 'kombucha', 'soda', 'cola', 'lemonade', 'juice', 'cocktail', 'whiskey', 'whisky', 'vodka', 'rum', 'gin', 'tequila', 'beer', 'ale', 'lager', 'stout', 'brew'] },
    ],
    fillFrom: ['general-knowledge', 'food-drink'],
  },
  {
    id: 'desserts', name: 'Desserts', topic: 'food-drink', prefix: 'des',
    wikidata: ['desserts'],
    opentdb: [
      { file: 'general-knowledge', any: ['dessert', 'cake', 'cookie', 'pie', 'ice cream', 'chocolate', 'pudding', 'tart', 'brownie', 'cheesecake', 'donut', 'doughnut', 'macaron', 'eclair', 'tiramisu', 'baklava', 'gelato', 'sorbet', 'custard', 'fudge', 'candy', 'sweet'] },
    ],
    fillFrom: ['general-knowledge', 'food-drink'],
  },
  {
    id: 'wine-beer', name: 'Wine & Beer', topic: 'food-drink', prefix: 'wbr',
    wikidata: ['wine-beer'],
    opentdb: [
      { file: 'general-knowledge', any: ['wine', 'champagne', 'bordeaux', 'merlot', 'cabernet', 'chardonnay', 'pinot', 'sauvignon', 'beer', 'ipa', 'stout', 'lager', 'pilsner', 'porter', 'brewery', 'hop ', 'hops', 'malt', 'vineyard', 'sommelier'] },
    ],
    fillFrom: ['general-knowledge', 'food-drink'],
  },

  // ---- Arts & Letters ----
  {
    id: 'art', name: 'Art', topic: 'arts-letters', prefix: 'art',
    wikidata: ['art'],
    opentdb: [{ file: 'art', any: [] }],
    fillFrom: ['art'],
  },
  {
    id: 'authors', name: 'Authors', topic: 'arts-letters', prefix: 'aut',
    wikidata: ['authors'],
    opentdb: [
      { file: 'books-literature', any: ['author', 'written by', 'wrote', 'novelist', 'poet', 'playwright'] },
    ],
    fillFrom: ['books-literature'],
  },
  {
    id: 'mythology', name: 'Mythology', topic: 'arts-letters', prefix: 'myt',
    wikidata: ['mythology'],
    opentdb: [{ file: 'mythology', any: [] }],
    fillFrom: ['mythology', 'history'],
  },
  {
    id: 'philosophy', name: 'Philosophy', topic: 'arts-letters', prefix: 'phi',
    wikidata: ['philosophy'],
    opentdb: [
      { file: 'history', any: ['philosoph', 'socrates', 'plato', 'aristotle', 'nietzsche', 'kant', 'descartes', 'existential', 'ethics', 'logic', 'metaphys'] },
      { file: 'general-knowledge', any: ['philosoph', 'socrates', 'plato', 'aristotle'] },
    ],
    fillFrom: ['history', 'general-knowledge', 'math'],
  },
  {
    id: 'architecture', name: 'Architecture', topic: 'arts-letters', prefix: 'arc',
    wikidata: ['architecture'],
    opentdb: [
      { file: 'art', any: ['architect', 'architecture', 'building', 'cathedral', 'skyscraper', 'gothic', 'baroque', 'bauhaus', 'frank lloyd'] },
      { file: 'history', any: ['architect', 'architecture', 'cathedral', 'skyscraper', 'fallingwater'] },
    ],
    fillFrom: ['art', 'history'],
  },
  {
    id: 'photography', name: 'Photography', topic: 'arts-letters', prefix: 'pho',
    wikidata: ['photography'],
    opentdb: [
      { file: 'art', any: ['photo', 'camera', 'film stock', 'exposure', 'aperture', 'shutter', 'photograph'] },
      { file: 'general-knowledge', any: ['camera', 'photograph', 'film ', 'kodak', 'polaroid'] },
    ],
    fillFrom: ['art', 'general-knowledge'],
  },
  {
    id: 'poetry', name: 'Poetry', topic: 'arts-letters', prefix: 'pot',
    wikidata: ['poetry'],
    opentdb: [
      { file: 'books-literature', any: ['poem', 'poetry', 'poet', 'sonnet', 'haiku', 'epic', 'ode', 'verse'] },
    ],
    fillFrom: ['books-literature'],
  },
  {
    id: 'classical-music', name: 'Classical Music', topic: 'arts-letters', prefix: 'clm',
    wikidata: ['classical-music'],
    opentdb: [
      { file: 'music', any: ['classical', 'symphony', 'concerto', 'orchestra', 'beethoven', 'mozart', 'bach', 'chopin', 'brahms', 'tchaikovsky', 'vivaldi', 'handel', 'wagner', 'opera', 'sonata', 'fugue', 'libretto'] },
    ],
    fillFrom: ['music', 'art'],
  },

  // ---- Lifestyle & Misc ----
  {
    id: 'general-knowledge', name: 'General Knowledge', topic: 'lifestyle-misc', prefix: 'gkn',
    existing: true,
    existingFrom: ['general-knowledge'],
    opentdb: [{ file: 'general-knowledge', any: [] }],
    tta: [{ file: 'general-knowledge', any: [] }],
    fillFrom: ['general-knowledge'],
  },
  {
    id: 'math', name: 'Math', topic: 'lifestyle-misc', prefix: 'mth',
    opentdb: [{ file: 'math', any: [] }],
    fillFrom: ['math', 'science-nature'],
  },
  {
    id: 'computers', name: 'Computers', topic: 'lifestyle-misc', prefix: 'cmp',
    wikidata: ['computers'],
    opentdb: [{ file: 'computers', any: [] }],
    fillFrom: ['computers'],
  },
  {
    id: 'vehicles', name: 'Vehicles', topic: 'lifestyle-misc', prefix: 'veh',
    wikidata: ['vehicles'],
    opentdb: [{ file: 'vehicles', any: [] }],
    fillFrom: ['vehicles'],
  },
  {
    id: 'fashion', name: 'Fashion', topic: 'lifestyle-misc', prefix: 'fsh',
    wikidata: ['fashion'],
    opentdb: [
      { file: 'general-knowledge', any: ['fashion', 'clothing', 'designer', 'dress', 'suit', 'fabric', 'cotton', 'silk', 'denim', 'haute couture', 'runway', 'vogue', 'perfume', 'jewelry'] },
      { file: 'celebrities', any: ['fashion', 'designer', 'model'] },
    ],
    fillFrom: ['general-knowledge', 'art'],
  },
  {
    id: 'languages', name: 'Languages', topic: 'lifestyle-misc', prefix: 'lan',
    wikidata: ['languages'],
    opentdb: [
      { file: 'general-knowledge', any: ['language', 'spanish', 'french', 'german', 'mandarin', 'arabic', 'hindi', 'portuguese', 'russian', 'japanese', 'alphabet', 'dialect', 'latin', 'translation', 'grammar'] },
    ],
    fillFrom: ['general-knowledge', 'geography'],
  },
  {
    id: 'true-crime', name: 'True Crime (Family-Friendly)', topic: 'lifestyle-misc', prefix: 'tcm',
    wikidata: ['true-crime'],
    opentdb: [
      { file: 'history', any: ['heist', 'robbery', 'forgery', 'fraud', 'trial', 'court case', 'verdict', 'detective', 'sherlock', 'poirot', 'fbi', 'scotland yard', 'mystery'] },
      { file: 'general-knowledge', any: ['detective', 'mystery', 'sherlock', 'clue', 'unsolved'] },
    ],
    fillFrom: ['history', 'general-knowledge'],
  },
  {
    id: 'holidays', name: 'Holidays', topic: 'lifestyle-misc', prefix: 'hol',
    wikidata: ['holidays'],
    opentdb: [
      { file: 'general-knowledge', any: ['holiday', 'christmas', 'halloween', 'easter', 'thanksgiving', 'hanukkah', 'diwali', 'eid', 'new year', 'valentine', 'fourth of july', 'independence day', 'st. patrick', 'passover', 'lunar new year', 'ramadan'] },
    ],
    fillFrom: ['general-knowledge', 'history'],
  },
];

/** All pack ids in registry order. */
export const PACK_IDS = PACKS.map((p) => p.id);

/**
 * Build the public taxonomy.json payload.
 * @returns {{topics: {id: string, name: string, packs: string[]}[]}}
 */
export function buildTaxonomy() {
  return {
    topics: TOPICS.map((t) => ({
      id: t.id,
      name: t.name,
      packs: t.packs.slice(),
    })),
  };
}
