// Fill thin / empty topic packs with original family-friendly MCQs.
// Appends to data/categories/<id>.json and refreshes questionCount in
// data/categories.json. Does not re-run merge (preserves other packs).
//
// Question row format: [q, correctChoice, wrong1, wrong2, wrong3]
// Correct answer is placed at index (i % 4) so each pack stays balanced.
//
// Run: node tools/gen_fill_thin.mjs
// Then: node scripts/validate-packs.js

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');
const CATEGORY_DIR = path.join(DATA_DIR, 'categories');
const INDEX_FILE = path.join(DATA_DIR, 'categories.json');

const TARGET_MIN = 25;

/**
 * 3-letter question-id prefixes (must match tools/pack_defs.mjs).
 * @type {Record<string, string>}
 */
const PREFIX = {
  cooking: 'cok',
  'drinks-coffee': 'drk',
  desserts: 'des',
  'wine-beer': 'wbr',
  art: 'art',
  authors: 'aut',
  mythology: 'myt',
  philosophy: 'phi',
  architecture: 'arc',
  photography: 'pho',
  poetry: 'pot',
  'classical-music': 'clm',
  'general-knowledge': 'gkn',
  math: 'mth',
  computers: 'cmp',
  vehicles: 'veh',
  fashion: 'fsh',
  languages: 'lan',
  'true-crime': 'tcm',
  holidays: 'hol',
};

/**
 * Original fill questions per pack. Keep family-friendly and well-known.
 * @type {Record<string, [string, string, string, string, string][]>}
 */
const BANKS = {};

// ---------------------------------------------------------------------------
// Food & drink
// ---------------------------------------------------------------------------

BANKS.cooking = [
  ['What is the main ingredient in a classic French omelette?', 'Eggs', 'Flour', 'Cream cheese', 'Potato'],
  ['Which cooking method uses hot fat to cook food quickly over high heat?', 'Sautéing', 'Poaching', 'Steaming', 'Braising'],
  ['What does "al dente" describe?', 'Pasta cooked firm to the bite', 'Bread baked twice', 'Meat cooked rare', 'Vegetables pureed smooth'],
  ['Which knife shape is best for rocking through herbs?', "Chef's knife", 'Boning knife', 'Cleaver', 'Paring knife'],
  ['What is mirepoix?', 'A mix of onion, carrot, and celery', 'A type of French pastry', 'A sugar syrup stage', 'A fish stock'],
  ['Which fat is used in a traditional roux?', 'Butter or oil', 'Water', 'Vinegar', 'Milk only'],
  ['What does it mean to blanch a vegetable?', 'Briefly boil then cool in ice water', 'Cook in a slow oven', 'Fry until crisp', 'Marinate overnight'],
  ['Which leavening agent makes bread rise by producing gas?', 'Yeast', 'Salt', 'Baking soda only in ice water', 'Cornstarch'],
  ['What is the term for cooking food in a sealed pouch in a water bath?', 'Sous vide', 'Sauté', 'Flambé', 'Gratin'],
  ['Which moist-heat method cooks food by submerging it in liquid just below a boil?', 'Poaching', 'Grilling', 'Roasting', 'Deep-frying'],
  ['What does "mise en place" mean?', 'Everything in its place before cooking', 'Cook at high heat', 'Serve cold', 'Mix two batters'],
  ['Which sugar stage is used for most hard candies?', 'Hard crack', 'Soft ball', 'Thread', 'Blonde caramel'],
  ['What is the primary thickener in a classic béchamel sauce?', 'Flour (roux)', 'Gelatin', 'Egg yolk', 'Corn tortillas'],
  ['Which cut of beef comes from the lower chest area?', 'Brisket', 'Tenderloin', 'Ribeye', 'Filet mignon'],
  ['What does it mean to caramelize onions?', 'Cook them slowly until sugars brown and sweeten', 'Boil them for one minute', 'Fry them frozen', 'Pickle them in vinegar'],
  ['Which herb is the main flavor in pesto alla genovese?', 'Basil', 'Rosemary', 'Dill', 'Cilantro'],
  ['What is the smoke point?', 'The temperature at which fat starts to smoke', 'The oven preheat beep', 'The boil point of water', 'A type of grill'],
  ['Which technique cooks food with dry heat in an oven using fat?', 'Roasting', 'Steaming', 'Poaching', 'Blanching'],
  ['What is stock made from bones and water typically called?', 'Bone broth or stock', 'Vinaigrette', 'Emulsion', 'Reduction of cream'],
  ['Which Japanese stock is made from kombu and bonito flakes?', 'Dashi', 'Ponzu', 'Miso paste', 'Mirin'],
  ['What does "fold" mean in baking?', 'Gently combine to keep air in the batter', 'Knead for ten minutes', 'Boil rapidly', 'Sift dry sugar only'],
  ['Which dairy product is churned from cream?', 'Butter', 'Yogurt', 'Ricotta', 'Paneer'],
  ['What is the Maillard reaction?', 'Browning of proteins and sugars when heated', 'Freezing of water crystals', 'Melting of chocolate', 'Fermentation of dough'],
  ['Which cooking oil is pressed from olives?', 'Olive oil', 'Sesame oil', 'Coconut oil', 'Palm oil'],
  ['What does "julienne" describe?', 'Thin matchstick-cut vegetables', 'Large cube cuts', 'Rough chops', 'Paper-thin slices of fish'],
];

BANKS['drinks-coffee'] = [
  ['Which espresso-based drink is roughly one-third espresso, one-third steamed milk, and one-third foam?', 'Cappuccino', 'Americano', 'Cold brew', 'Espresso romano'],
  ['What is an Americano?', 'Espresso diluted with hot water', 'Espresso with whipped cream', 'Cold coffee with milk', 'Tea with lemon'],
  ['Which coffee brew method steeps grounds in cold water for many hours?', 'Cold brew', 'Turkish coffee', 'Espresso', 'Moka pot'],
  ['What plant does traditional tea come from?', 'Camellia sinensis', 'Coffea arabica', 'Camellia japonica', 'Theobroma cacao'],
  ['Which drink is made from finely ground green tea leaves whisked with hot water?', 'Matcha', 'Chai', 'Kombucha', 'Yerba mate'],
  ['What is a latte?', 'Espresso with a larger amount of steamed milk', 'Straight espresso shot', 'Coffee with whiskey', 'Iced tea with milk'],
  ['Which soft drink was originally marketed as a patent medicine?', 'Coca-Cola', 'Lemon-lime soda', 'Root beer only', 'Sparkling water'],
  ['What is the main alcohol in most vodkas?', 'Ethanol distilled from grain or potato', 'Methanol', 'Glycerin', 'Acetic acid'],
  ['Which spirit is made from fermented sugarcane juice or molasses?', 'Rum', 'Gin', 'Tequila', 'Brandy'],
  ['What is the base spirit in a classic gin and tonic?', 'Gin', 'Vodka', 'Whiskey', 'Rum'],
  ['Which coffee drink consists of espresso "stained" with a small amount of milk?', 'Macchiato', 'Flat white', 'Affogato', 'Lungo'],
  ['What does "single origin" mean for coffee?', 'Beans from one farm, region, or country', 'A blend of ten countries', 'Decaffeinated beans', 'Instant coffee crystals'],
  ['Which tea is fully oxidized and often used in English breakfast blends?', 'Black tea', 'Green tea', 'White tea', 'Herbal rooibos'],
  ['What is kombucha?', 'A fermented tea beverage', 'A coffee concentrate', 'A dairy smoothie', 'A type of espresso'],
  ['Which Mexican beer style is often served with a lime wedge?', 'Lager / pale lager', 'Stout', 'Barleywine', 'Lambic'],
  ['What is the primary flavoring in traditional masala chai?', 'Black tea with spices like cardamom and ginger', 'Green tea only', 'Coffee beans', 'Cocoa nibs'],
  ['Which coffee roast is typically the lightest in color?', 'Light roast', 'French roast', 'Italian roast', 'Vienna roast'],
  ['What is a frappe?', 'An iced blended drink, often coffee-based', 'A hot espresso shot', 'A type of wine', 'A milk steam'],
  ['Which spirit is made from blue agave in Mexico?', 'Tequila', 'Rum', 'Vodka', 'Bourbon'],
  ['What is the standard ratio of espresso shots in a traditional cappuccino?', 'One shot with equal milk and foam', 'Four shots black', 'No espresso', 'Two shots of whiskey'],
  ['Which sparkling water style is carbonated under pressure?', 'Soda water / seltzer', 'Still water', 'Tap water only', 'Broth'],
  ['What is cold brew coffee usually served as?', 'A concentrate diluted with water or milk', 'A boiling shot', 'A tea bag', 'A milk foam'],
  ['Which coffee species is most widely grown commercially?', 'Coffea arabica', 'Coffea canephora only', 'Coffea liberica only', 'Camellia sinensis'],
  ['What is a cortado?', 'Espresso cut with a small amount of warm milk', 'A large iced coffee', 'A tea latte', 'A wine spritzer'],
  ['Which drink is made by pouring hot water over ground coffee in a filter?', 'Drip / filter coffee', 'Espresso', 'Turkish coffee', 'Cold brew'],
];

BANKS.desserts = [
  ['What is the main flavor in a classic crème brûlée?', 'Vanilla custard with caramelized sugar', 'Lemon curd', 'Chocolate mousse', 'Pumpkin spice'],
  ['Which Italian dessert layers coffee-soaked ladyfingers and mascarpone?', 'Tiramisu', 'Panna cotta', 'Gelato', 'Cannoli'],
  ['What is meringue made from?', 'Whipped egg whites and sugar', 'Butter and flour', 'Cream and gelatin', 'Yeast and milk'],
  ['Which frozen dessert is churned with more cream than ice milk?', 'Ice cream', 'Sorbet', 'Granita', 'Sherbet (often fruitier)'],
  ['What is a soufflé?', 'A light baked dish that rises with beaten eggs', 'A deep-fried dough', 'A layered cake', 'A fruit jelly'],
  ['Which chocolate dessert is known for a gooey center?', 'Molten chocolate lava cake', 'Shortbread', 'Biscotti', 'Macaron shell only'],
  ['What is panna cotta?', 'An Italian set cream dessert', 'A fried doughnut', 'A spice cookie', 'A caramel apple'],
  ['Which pastry is a light choux dough filled with cream?', 'Éclair or cream puff', 'Croissant', 'Danish', 'Brioche loaf'],
  ['What nut is traditional in baklava?', 'Pistachio or walnut', 'Peanut only', 'Cashew only', 'Macadamia only'],
  ['Which dessert is made from sweetened condensed milk and egg yolks?', 'Dulce de leche flan / key lime pie family', 'Angel food cake', 'Rice pudding only', 'Bread pudding'],
  ['What is the main ingredient in traditional gelato besides milk?', 'Less air and more flavoring; often egg yolks in custard', 'Only water', 'Only flour', 'Only baking powder'],
  ['Which cookie is a sandwich with ganache in the middle?', 'Macaron (French)', 'Snickerdoodle', 'Gingerbread man', 'Shortbread finger'],
  ['What is crème caramel?', 'Baked custard with a caramel top', 'A chocolate bar', 'A fruit tart', 'A yeast doughnut'],
  ['Which pie is traditional for Thanksgiving in the United States?', 'Pumpkin pie', 'Key lime pie', 'Banoffee pie', 'Treacle tart'],
  ['What is a ganache?', 'Chocolate and cream emulsion', 'Buttercream frosting', 'Fondant', 'Marzipan'],
  ['Which dessert is a baked meringue with cream and fruit?', 'Pavlova', 'Brownie', 'Tiramisu', 'Pecan pie'],
  ['What is the classic flavor of a New York cheesecake?', 'Vanilla / plain cream cheese', 'Matcha', 'Ube', 'Mint chip'],
  ['Which confection is a smooth chocolate fudge-like square often with nuts?', 'Brownie', 'Biscotti', 'Meringue', 'Soufflé'],
  ['What is a coulis?', 'A smooth fruit or vegetable puree sauce', 'A type of cookie', 'A chocolate bar', 'A cream puff shell'],
  ['Which French pastry is a flaky, buttery, laminated dough?', 'Croissant', 'Bagel', 'Pretzel', 'Scone (usually denser)'],
  ['What makes angel food cake so light?', 'Whipped egg whites, no fat', 'Lots of butter', 'Yeast', 'Heavy cream'],
  ['Which dessert is traditionally set with gelatin and layered?', 'Panna cotta or jelly dessert', 'Apple pie', 'Cookies', 'Bread'],
  ['What is marzipan made from?', 'Almond paste and sugar', 'Peanut butter', 'Coconut cream', 'Honey and flour only'],
  ['Which citrus dessert uses graham cracker crust?', 'Key lime pie', 'Tarte tatin', 'Baklava', 'Churros'],
  ['What is a choux pastry puffed hollow center filled with cream called?', 'Cream puff / profiterole', 'Croissant', 'Baguette', 'Muffin'],
];

BANKS['wine-beer'] = [
  ['What is the main grape in most red Bordeaux blends from the left bank?', 'Cabernet Sauvignon', 'Riesling', 'Pinot Grigio', 'Chardonnay'],
  ['Which country is the Champagne region in?', 'France', 'Italy', 'Spain', 'Argentina'],
  ['What gas makes beer and sparkling wine bubbly?', 'Carbon dioxide', 'Oxygen', 'Nitrogen only', 'Helium'],
  ['Which beer style is top-fermented and often amber or copper?', 'Ale', 'Lager', 'Pilsner', 'Light lager'],
  ['What is the primary grape in red Burgundy wines?', 'Pinot Noir', 'Merlot', 'Syrah', 'Zinfandel'],
  ['Which white wine grape is known for high acidity and green apple notes?', 'Sauvignon Blanc', 'Malbec', 'Cabernet Franc', 'Nebbiolo'],
  ['What does "IPA" stand for in beer?', 'India Pale Ale', 'Irish Pale Ale', 'Italian Pilsner Ale', 'International Pale Ale'],
  ['Which country is famous for Rioja wine?', 'Spain', 'Portugal', 'Greece', 'Chile'],
  ['What is wort in brewing?', 'Unfermented malt sugar liquid', 'Finished beer foam', 'Hop flowers', 'Yeast cake'],
  ['Which sparkling wine is made in Italy using the tank method often?', 'Prosecco', 'Champagne', 'Port', 'Sherry'],
  ['What is the role of hops in beer?', 'Bitterness, aroma, and preservation', 'Color only', 'Alcohol only', 'Carbonation only'],
  ['Which fortified wine is aged in solera systems in Spain?', 'Sherry', 'Champagne', 'Riesling', 'Beaujolais'],
  ['What does "dry" mean for wine?', 'Low residual sugar', 'Very sweet', 'Highly carbonated', 'Always red'],
  ['Which beer style is bottom-fermented and cold-conditioned?', 'Lager', 'Ale', 'Stout', 'Saison'],
  ['What is the classic grape for red Chianti?', 'Sangiovese', 'Tempranillo', 'Syrah', 'Gamay'],
  ['Which dessert wine is made from grapes affected by noble rot?', 'Sauternes / Tokaji-style', 'Moscato d’Asti only', 'Prosecco', 'Light lager'],
  ['What is tannin in wine?', 'A compound that creates drying sensations, often from skins and oak', 'A sugar', 'A color dye', 'A type of yeast'],
  ['Which beer style is dark, roasted, and often creamy on nitro?', 'Stout / porter family', 'Pilsner', 'Wheat beer', 'Pale lager'],
  ['What is a "vintage" on a wine label?', 'The year the grapes were harvested', 'The bottling plant', 'The cork type', 'The alcohol percentage'],
  ['Which spirit is beer before distillation related to, in production?', 'Whiskey / grain spirit', 'Vodka only', 'Tequila', 'Rum'],
  ['What is malolactic fermentation often used to do in wine?', 'Soften acidity into creamier notes', 'Add carbonation', 'Increase sweetness always', 'Remove all color'],
  ['Which hop-forward beer style is pale and often citrusy?', 'Pale ale / IPA family', 'Bock', 'Doppelbock', 'Barleywine'],
  ['What is the standard serving temperature idea for most red wines?', 'Cool room temperature, not ice cold', 'Freezing', 'Boiling', 'Body temperature only'],
  ['Which wine region is in Argentina, famous for Malbec?', 'Mendoza', 'Bordeaux', 'Burgundy', 'Mosel'],
  ['What is a sommelier?', 'A trained wine professional', 'A brewer of stout', 'A distiller of rum', 'A coffee roaster'],
];

// ---------------------------------------------------------------------------
// Arts & letters
// ---------------------------------------------------------------------------

BANKS.art = [
  ['Who painted the Mona Lisa?', 'Leonardo da Vinci', 'Vincent van Gogh', 'Pablo Picasso', 'Claude Monet'],
  ['Which art movement is Claude Monet associated with?', 'Impressionism', 'Cubism', 'Surrealism', 'Baroque'],
  ['What is the primary medium of fresco painting?', 'Pigment on wet plaster', 'Oil on canvas only', 'Charcoal on paper', 'Watercolor on silk'],
  ['Which artist is known for cutting off part of his ear?', 'Vincent van Gogh', 'Salvador Dalí', 'Henri Matisse', 'Auguste Rodin'],
  ['What is chiaroscuro?', 'Strong contrast between light and dark', 'A type of sculpture', 'A paint brand', 'A sculpture tool'],
  ['Which famous sculpture by Michelangelo depicts David?', 'David', 'The Thinker', 'Venus de Milo', 'Winged Victory'],
  ['What material is traditional oil paint bound with?', 'Drying oil such as linseed', 'Water only', 'Wax only', 'Vinegar'],
  ['Which Spanish artist co-founded Cubism with Braque?', 'Pablo Picasso', 'Francisco Goya', 'Joan Miró', 'Diego Rivera'],
  ['What is the name of the museum in Paris that houses the Mona Lisa?', 'The Louvre', 'The Prado', 'The Met', 'Tate Modern'],
  ['Which art style uses dream imagery and unexpected juxtapositions?', 'Surrealism', 'Realism', 'Minimalism', 'Renaissance'],
  ['Who sculpted The Thinker?', 'Auguste Rodin', 'Donatello', 'Constantin Brâncuși', 'Jeff Koons'],
  ['What is a lithograph?', 'A print made from a flat stone or plate', 'An oil painting', 'A bronze cast', 'A glass mosaic'],
  ['Which Japanese woodblock print series includes The Great Wave?', 'Thirty-Six Views of Mount Fuji', 'The Garden of Earthly Delights', 'Guernica', 'American Gothic'],
  ['What is negative space in art?', 'The empty space around and between subjects', 'The darkest paint', 'The frame', 'The signature'],
  ['Which artist painted The Starry Night?', 'Vincent van Gogh', 'Edvard Munch', 'Paul Cézanne', 'Gustav Klimt'],
  ['What is gouache?', 'Opaque watercolor paint', 'Oil stick', 'Spray enamel', 'Clay glaze'],
  ['Which movement is Piet Mondrian known for, with grids and primary colors?', 'De Stijl', 'Rococo', 'Gothic', 'Abstract Expressionism'],
  ['Who painted Guernica?', 'Pablo Picasso', 'Salvador Dalí', 'Frida Kahlo', 'Rembrandt'],
  ['What is a triptych?', 'A three-paneled artwork', 'A single sketch', 'A sculpture in the round', 'A photographic series of ten'],
  ['Which artist is famous for Campbell’s Soup Cans?', 'Andy Warhol', 'Roy Lichtenstein', 'Jackson Pollock', 'Mark Rothko'],
  ['What is tempera paint traditionally mixed with?', 'Egg yolk binder', 'Milk only', 'Honey only', 'Water glass'],
  ['Which prehistoric cave paintings are famous in France?', 'Lascaux', 'Pompeii', 'Versailles', 'Notre-Dame'],
  ['What is plein air painting?', 'Painting outdoors on location', 'Painting only at night', 'Painting in a darkroom', 'Digital painting'],
  ['Which color is complementary to blue in traditional color theory?', 'Orange', 'Green', 'Purple', 'Brown'],
  ['Who created the ceiling of the Sistine Chapel?', 'Michelangelo', 'Raphael', 'Donatello', 'Caravaggio'],
];

BANKS.authors = [
  ['Who wrote the novel Pride and Prejudice?', 'Jane Austen', 'Charlotte Brontë', 'Mary Shelley', 'George Eliot'],
  ['Which author created Sherlock Holmes?', 'Arthur Conan Doyle', 'Agatha Christie', 'H. G. Wells', 'Jules Verne'],
  ['Who wrote One Hundred Years of Solitude?', 'Gabriel García Márquez', 'Jorge Luis Borges', 'Isabel Allende', 'Octavio Paz'],
  ['Which novelist wrote 1984?', 'George Orwell', 'Aldous Huxley', 'Ray Bradbury', 'H. G. Wells'],
  ['Who wrote the Harry Potter series?', 'J. K. Rowling', 'J. R. R. Tolkien', 'C. S. Lewis', 'Suzanne Collins'],
  ['Which author wrote The Great Gatsby?', 'F. Scott Fitzgerald', 'Ernest Hemingway', 'John Steinbeck', 'William Faulkner'],
  ['Who wrote To Kill a Mockingbird?', 'Harper Lee', 'Toni Morrison', 'Maya Angelou', 'Zora Neale Hurston'],
  ['Which writer created the fantasy world of Middle-earth?', 'J. R. R. Tolkien', 'George R. R. Martin', 'Ursula K. Le Guin', 'Terry Pratchett'],
  ['Who wrote The Odyssey (ancient Greek epic)?', 'Homer', 'Sophocles', 'Plato', 'Herodotus'],
  ['Which author wrote Murder on the Orient Express?', 'Agatha Christie', 'Dorothy L. Sayers', 'Gillian Flynn', 'Patricia Highsmith'],
  ['Who wrote Frankenstein?', 'Mary Shelley', 'Bram Stoker', 'H. G. Wells', 'Edgar Allan Poe'],
  ['Which American poet wrote "The Road Not Taken"?', 'Robert Frost', 'Emily Dickinson', 'Walt Whitman', 'Langston Hughes'],
  ['Who wrote The Catcher in the Rye?', 'J. D. Salinger', 'Philip Roth', 'Saul Bellow', 'Kurt Vonnegut'],
  ['Which author wrote Beloved?', 'Toni Morrison', 'Alice Walker', 'Gloria Naylor', 'Jesmyn Ward'],
  ['Who wrote Don Quixote?', 'Miguel de Cervantes', 'Lope de Vega', 'Calderón de la Barca', 'Pablo Neruda'],
  ['Which writer created Hercule Poirot?', 'Agatha Christie', 'Arthur Conan Doyle', 'Dorothy L. Sayers', 'Raymond Chandler'],
  ['Who wrote The Handmaid’s Tale?', 'Margaret Atwood', 'Ursula K. Le Guin', 'Margaret Laurence', 'Alice Munro'],
  ['Which author wrote Moby-Dick?', 'Herman Melville', 'Nathaniel Hawthorne', 'Mark Twain', 'James Fenimore Cooper'],
  ['Who wrote the play Hamlet?', 'William Shakespeare', 'Christopher Marlowe', 'Ben Jonson', 'Oscar Wilde'],
  ['Which novelist wrote Jane Eyre?', 'Charlotte Brontë', 'Emily Brontë', 'Anne Brontë', 'Elizabeth Gaskell'],
  ['Who wrote The Little Prince?', 'Antoine de Saint-Exupéry', 'Jules Verne', 'Victor Hugo', 'Albert Camus'],
  ['Which author is known for the novel Wuthering Heights?', 'Emily Brontë', 'Charlotte Brontë', 'Jane Austen', 'Thomas Hardy'],
  ['Who wrote Brave New World?', 'Aldous Huxley', 'George Orwell', 'Ray Bradbury', 'H. G. Wells'],
  ['Which poet wrote "I Know Why the Caged Bird Sings" as an autobiographical work?', 'Maya Angelou', 'Rita Dove', 'Gwendolyn Brooks', 'Lucille Clifton'],
  ['Who wrote The Lord of the Rings trilogy?', 'J. R. R. Tolkien', 'C. S. Lewis', 'George R. R. Martin', 'Tad Williams'],
];

BANKS.mythology = [
  ['In Greek mythology, who is the king of the gods?', 'Zeus', 'Hades', 'Poseidon', 'Apollo'],
  ['Which Greek god is associated with the sea?', 'Poseidon', 'Ares', 'Hermes', 'Hephaestus'],
  ['In Norse mythology, who wields the hammer Mjölnir?', 'Thor', 'Odin', 'Loki', 'Tyr'],
  ['Which creature has the head of a human and the body of a lion?', 'Sphinx', 'Minotaur', 'Pegasus', 'Hydra'],
  ['In Greek myth, who flew too close to the sun with wax wings?', 'Icarus', 'Daedalus', 'Perseus', 'Theseus'],
  ['Which Roman god is the equivalent of the Greek Ares?', 'Mars', 'Mercury', 'Jupiter', 'Saturn'],
  ['In Greek mythology, what is Hades?', 'The underworld and its ruler', 'A type of ship', 'A mountain', 'A hero’s horse'],
  ['Which Egyptian god has a jackal head?', 'Anubis', 'Ra', 'Horus', 'Thoth'],
  ['In Norse myth, what is Ragnarök?', 'A prophesied end of the gods / world age', 'A feast hall', 'A sword', 'A river'],
  ['Which Greek hero completed twelve labors?', 'Heracles (Hercules)', 'Achilles', 'Odysseus', 'Jason'],
  ['Who is the Greek goddess of wisdom?', 'Athena', 'Hera', 'Artemis', 'Aphrodite'],
  ['In Greek myth, who is the messenger of the gods?', 'Hermes', 'Hephaestus', 'Dionysus', 'Pan'],
  ['Which Japanese folklore creature is a shape-shifting fox?', 'Kitsune', 'Tengu', 'Kappa', 'Oni'],
  ['In Greek mythology, what monster had snakes for hair?', 'Medusa', 'Chimera', 'Scylla', 'Siren'],
  ['Who is the Roman god of the sea, matching Poseidon?', 'Neptune', 'Pluto', 'Mars', 'Vulcan'],
  ['In Hindu mythology, who is the destroyer god in the trimurti?', 'Shiva', 'Vishnu', 'Brahma', 'Ganesha'],
  ['Which Greek myth figure is known for solving the Minotaur’s labyrinth?', 'Theseus', 'Perseus', 'Hercules', 'Orpheus'],
  ['In Norse mythology, who is the trickster god?', 'Loki', 'Odin', 'Baldr', 'Heimdallr'],
  ['Which bird is associated with rebirth in Egyptian mythology?', 'Phoenix (Greek) / Bennu (Egyptian)', 'Raven only', 'Eagle only', 'Owl'],
  ['In Greek myth, who is the god of wine?', 'Dionysus', 'Demeter', 'Hestia', 'Hera'],
  ['Which Celtic myth cycle features Cú Chulainn?', 'Ulster Cycle', 'Matter of Britain', 'Kalevala', 'Eddas'],
  ['In Greek mythology, what is ambrosia?', 'Food of the gods', 'A weapon', 'A ship', 'A mountain pass'],
  ['Who is the Greek goddess of love?', 'Aphrodite', 'Athena', 'Artemis', 'Hecate'],
  ['In Japanese mythology, who created the world with Izanagi?', 'Izanami', 'Amaterasu', 'Tsukuyomi', 'Susanoo'],
  ['Which Greek hero led the Argonauts?', 'Jason', 'Achilles', 'Ajax', 'Hector'],
];

BANKS.philosophy = [
  ['Who wrote The Republic?', 'Plato', 'Aristotle', 'Socrates', 'Kant'],
  ['Which philosopher is known for the categorical imperative?', 'Immanuel Kant', 'John Locke', 'David Hume', 'Jeremy Bentham'],
  ['Who said "I think, therefore I am"?', 'René Descartes', 'Friedrich Nietzsche', 'Søren Kierkegaard', 'John Stuart Mill'],
  ['Which school of philosophy is associated with Stoicism?', 'Virtue ethics through reason and endurance', 'Pure hedonism', 'Logical positivism only', 'Solipsism'],
  ['Who was the teacher of Plato?', 'Socrates', 'Aristotle', 'Diogenes', 'Epicurus'],
  ['Which philosopher wrote Beyond Good and Evil?', 'Friedrich Nietzsche', 'Sartre', 'Camus', 'Wittgenstein'],
  ['What is epistemology?', 'The study of knowledge', 'The study of being', 'The study of ethics only', 'The study of language only'],
  ['Who wrote Utilitarianism / developed utilitarian ethics with Bentham?', 'John Stuart Mill', 'Thomas Hobbes', 'Jean-Jacques Rousseau', 'Ayn Rand'],
  ['Which philosopher is famous for the social contract theory with the general will?', 'Jean-Jacques Rousseau', 'Adam Smith', 'Karl Marx', 'Plato'],
  ['What does "tabula rasa" mean in philosophy?', 'Blank slate of the mind', 'Eternal return', 'Categorical good', 'Absolute spirit'],
  ['Who wrote Being and Nothingness?', 'Jean-Paul Sartre', 'Martin Heidegger', 'Simone de Beauvoir', 'Albert Camus'],
  ['Which ancient philosopher was known for living in a tub / cynic lifestyle?', 'Diogenes', 'Epicurus', 'Zeno', 'Plotinus'],
  ['What is the trolley problem used to explore?', 'Ethical trade-offs in moral dilemmas', 'Proof of the soul', 'Geometry of space', 'Economic inflation'],
  ['Who wrote Critique of Pure Reason?', 'Immanuel Kant', 'G. W. F. Hegel', 'Arthur Schopenhauer', 'John Locke'],
  ['Which philosopher wrote Thus Spoke Zarathustra?', 'Friedrich Nietzsche', 'Søren Kierkegaard', 'Karl Jaspers', 'Hannah Arendt'],
  ['What is ontology?', 'The study of being / what exists', 'A method of cooking', 'A type of logic puzzle', 'A political party'],
  ['Who is associated with the phrase "the unexamined life is not worth living"?', 'Socrates', 'Aristotle', 'Heraclitus', 'Parmenides'],
  ['Which philosopher wrote The Second Sex?', 'Simone de Beauvoir', 'Hannah Arendt', 'Mary Wollstonecraft', 'Judith Butler'],
  ['What is a syllogism?', 'A form of deductive reasoning with two premises', 'A musical scale', 'A type of fallacy only', 'A geometry proof'],
  ['Who wrote Leviathan?', 'Thomas Hobbes', 'John Locke', 'Niccolò Machiavelli', 'Thomas More'],
  ['Which philosophical method uses questioning to expose contradictions?', 'Socratic method', 'Phenomenology only', 'Deconstruction only', 'Pragmatism'],
  ['What is determinism?', 'The view that events are determined by prior causes', 'The denial of all knowledge', 'Art for art’s sake', 'A political system'],
  ['Who wrote Meditations (Stoic reflections)?', 'Marcus Aurelius', 'Seneca (also Stoic, but Meditations is Aurelius)', 'Epictetus', 'Cicero'],
  ['Which concept did John Rawls develop in A Theory of Justice?', 'Veil of ignorance', 'Will to power', 'Categorical imperative', 'Ubermensch'],
  ['What is existentialism primarily concerned with?', 'Individual existence, freedom, and meaning', 'Only mathematics', 'Only language games', 'Only economic class'],
];

BANKS.architecture = [
  ['Who designed Fallingwater?', 'Frank Lloyd Wright', 'Le Corbusier', 'Zaha Hadid', 'Frank Gehry'],
  ['Which architectural style features pointed arches and flying buttresses?', 'Gothic', 'Baroque', 'Brutalist', 'Neoclassical'],
  ['What is a cantilever?', 'A beam supported at only one end', 'A type of roof tile', 'A stained glass panel', 'A column base'],
  ['Which building is famous for its glass pyramid entrance?', 'The Louvre', 'The Colosseum', 'Hagia Sophia', 'The Pantheon'],
  ['Who designed the Guggenheim Museum Bilbao?', 'Frank Gehry', 'I. M. Pei', 'Norman Foster', 'Santiago Calatrava'],
  ['What is a blueprint in architecture?', 'A technical drawing of a building design', 'A paint sample', 'A brick type', 'A foundation drill'],
  ['Which ancient structure is a large amphitheater in Rome?', 'The Colosseum', 'The Parthenon', 'Stonehenge', 'The Pyramids'],
  ['What characterizes Brutalist architecture?', 'Raw concrete and bold geometric forms', 'Only glass curtains', 'Thatched roofs', 'Log cabin walls'],
  ['Who designed the Sydney Opera House?', 'Jørn Utzon', 'Frank Lloyd Wright', 'Oscar Niemeyer', 'Tadao Ando'],
  ['What is a flying buttress?', 'An exterior support arch that carries roof thrust', 'A type of window seat', 'A spiral stair', 'A garden path'],
  ['Which city’s skyline is known for the Burj Khalifa?', 'Dubai', 'Tokyo', 'Paris', 'Rome'],
  ['What is a keystone?', 'The central stone at the top of an arch', 'A garden stone', 'A type of marble', 'A roof drain'],
  ['Which style is the Parthenon an example of?', 'Classical Greek', 'Gothic', 'Art Deco', 'Modernist'],
  ['Who is known as a pioneer of modern architecture and the phrase "form follows function"?', 'Louis Sullivan', 'Andrea Palladio', 'Antoni Gaudí', 'Filippo Brunelleschi'],
  ['What is a vault in architecture?', 'An arched structure that forms a ceiling or roof', 'A basement safe', 'A window bay', 'A column capital'],
  ['Which famous church in Barcelona was designed by Antoni Gaudí?', 'Sagrada Família', 'Notre-Dame', 'St. Peter’s Basilica', 'Westminster Abbey'],
  ['What is a facade?', 'The front or exterior face of a building', 'The foundation concrete', 'A type of nail', 'A roof truss'],
  ['Which ancient wonder includes the Great Pyramid of Giza?', 'Great Pyramid of Giza', 'Hanging Gardens of Babylon', 'Colossus of Rhodes', 'Lighthouse of Alexandria'],
  ['What is modular construction?', 'Building from prefabricated repeated units', 'Hand-carved stone only', 'Thatch weaving', 'Glass blowing'],
  ['Who designed the Seagram Building (with Philip Johnson)?', 'Ludwig Mies van der Rohe', 'Le Corbusier', 'Walter Gropius', 'Alvar Aalto'],
  ['What does "load-bearing wall" mean?', 'A wall that supports structural weight above', 'A painted accent wall', 'A garden fence', 'A glass partition only'],
  ['Which city is known for Art Deco architecture on Ocean Drive?', 'Miami Beach', 'Cairo', 'Osaka', 'Stockholm'],
  ['What is a portico?', 'A porch leading to the entrance of a building', 'A basement', 'A roof gutter', 'A stained-glass dome'],
  ['Which architect designed the Lotus Temple in New Delhi?', 'Fariborz Sahba', 'Bjarke Ingels', 'Renzo Piano', 'Herzog & de Meuron'],
  ['What is adaptive reuse in architecture?', 'Repurposing an existing building for a new use', 'Demolishing and replacing', 'Painting only', 'Landscaping only'],
];

BANKS.photography = [
  ['What does ISO control in a camera?', 'Sensitivity to light', 'Color temperature only', 'Focus distance', 'Battery life'],
  ['Which camera part controls how much light hits the sensor?', 'Aperture (and shutter / ISO system)', 'The strap', 'The tripod head', 'The lens hood'],
  ['What is a wide aperture number like f/1.8 associated with?', 'More light and shallower depth of field', 'Less light always', 'Only black and white', 'Longer exposure only'],
  ['Which process develops film images in a darkroom?', 'Chemical development of light-sensitive emulsion', 'Laser printing', 'Inkjet spray', 'Thermal fax'],
  ['What is the rule of thirds in photography?', 'Composing with a 3x3 grid for balanced framing', 'Using three cameras', 'Shooting only at f/3', 'Three-minute exposures'],
  ['What does shutter speed control?', 'How long the sensor is exposed to light', 'The brand of camera', 'The megapixel count', 'The zoom brand'],
  ['Which photographer is famous for black-and-white landscape work of the American West?', 'Ansel Adams', 'Annie Leibovitz', 'Dorothea Lange', 'Richard Avedon'],
  ['What is bokeh?', 'The aesthetic quality of out-of-focus blur', 'A camera strap', 'A filter type', 'A studio light'],
  ['Which type of lens is typically used for portraits to flatter features?', 'Medium telephoto (e.g. 85mm)', 'Ultra fisheye only', 'Tilt-shift only', 'Pinhole'],
  ['What is white balance?', 'Adjusting color so whites look white under the light', 'Exposure compensation only', 'A type of flash', 'A lens cap'],
  ['What is a RAW photo file?', 'Unprocessed sensor data with more edit latitude', 'A printed photo', 'A compressed JPEG only', 'A scanned negative only'],
  ['Which composition technique uses lines to lead the eye?', 'Leading lines', 'Double exposure only', 'Clipping', 'Bracketing'],
  ['What does a polarizing filter help reduce?', 'Glare and reflections', 'Megapixels', 'ISO noise only', 'Battery drain'],
  ['What is a golden hour in photography?', 'Soft warm light near sunrise or sunset', 'Noon harsh light', 'Midnight blue hour only', 'Studio strobe only'],
  ['Which photographer is known for powerful Great Depression documentary images?', 'Dorothea Lange', 'Annie Leibovitz', 'Helmut Newton', 'Sebastião Salgado'],
  ['What is depth of field?', 'The range of distance that appears acceptably sharp', 'The color gamut', 'The battery depth', 'A camera case'],
  ['What is a tripod used for?', 'Stabilizing the camera for sharp long exposures', 'Printing photos', 'Developing film', 'Changing lenses only'],
  ['Which exposure mode lets you set aperture while the camera sets shutter?', 'Aperture priority', 'Manual focus only', 'Scene auto only', 'Movie mode'],
  ['What is a stop in exposure terms?', 'A doubling or halving of light', 'A camera brand', 'A trip hazard', 'A type of flash'],
  ['What is chromatic aberration?', 'Color fringing from imperfect light refraction', 'A darkroom chemical', 'A type of memory card', 'A lens flare only'],
  ['Which format is common for motion pictures in cinema cameras?', 'Digital cinema / film formats like 35mm historically', 'Only instant film', 'Only polaroid', 'Only 8mm consumer'],
  ['What is long-exposure photography used for?', 'Light trails, smooth water, low-light scenes', 'Only sports freezes', 'Only macro bugs', 'Only studio portraits'],
  ['What does megapixel describe?', 'Approximately one million pixels in the image', 'Battery mAh', 'Lens focal length', 'ISO rating'],
  ['Which style uses bold lighting and contrast in black and white?', 'Low-key / high-contrast portraiture', 'Only fisheye', 'Only panorama', 'Only drone'],
  ['What is a memory card used for?', 'Storing captured digital photos', 'Printing film', 'Changing aperture', 'Focusing the lens'],
];

BANKS.poetry = [
  ['What is a haiku?', 'A short form often in 5-7-5 syllables about nature or moments', 'A 14-line love poem', 'A Greek epic', 'A free verse novel'],
  ['How many lines are in a traditional Shakespearean sonnet?', '14', '12', '8', '20'],
  ['What is alliteration?', 'Repetition of initial consonant sounds', 'End rhyme only', 'A type of meter', 'A stanza break'],
  ['Which poet wrote "The Raven"?', 'Edgar Allan Poe', 'Emily Dickinson', 'Walt Whitman', 'Robert Frost'],
  ['What is a stanza?', 'A grouped set of lines in a poem', 'A rhyme dictionary', 'A type of meter only', 'A poet’s pen name'],
  ['Who wrote Leaves of Grass?', 'Walt Whitman', 'Emily Dickinson', 'Langston Hughes', 'Pablo Neruda'],
  ['What is iambic pentameter?', 'A meter with five iambs (unstressed-stressed) per line', 'A free verse style', 'A type of rhyme scheme', 'A Japanese form'],
  ['Which poet wrote "Hope is the thing with feathers"?', 'Emily Dickinson', 'Sylvia Plath', 'Gwendolyn Brooks', 'Maya Angelou'],
  ['What is a metaphor?', 'A direct comparison without like or as', 'A question form', 'A spelling pattern', 'A line break'],
  ['Who wrote The Divine Comedy?', 'Dante Alighieri', 'Geoffrey Chaucer', 'Virgil', 'Homer'],
  ['What is free verse?', 'Poetry without regular meter or rhyme', 'A strict sonnet', 'A limerick only', 'An epic catalog'],
  ['Which form is a Japanese linked-verse tradition?', 'Renga / haikai', 'Sonnet', 'Villanelle', 'Ode only'],
  ['What is an oxymoron in poetry?', 'A phrase combining contradictory terms', 'A long epic catalog', 'A rhyme couplet', 'A line count'],
  ['Who wrote "The Waste Land"?', 'T. S. Eliot', 'W. B. Yeats', 'Ezra Pound', 'Wallace Stevens'],
  ['What is end rhyme?', 'Rhyme at the ends of lines', 'Internal spelling only', 'Alliteration only', 'Meter only'],
  ['Which poet is famous for Harlem Renaissance verse such as "The Weary Blues"?', 'Langston Hughes', 'Claude McKay', 'Countee Cullen', 'Gwendolyn Brooks'],
  ['What is a couplet?', 'Two successive rhyming lines', 'A single line', 'Ten stanzas', 'A free verse block'],
  ['Who wrote the Odyssey as an epic poem?', 'Homer', 'Sophocles', 'Euripides', 'Aristophanes'],
  ['What is personification?', 'Giving human traits to nonhuman things', 'A type of rhyme', 'A line count', 'A poetic foot'],
  ['Which poet wrote "Do not go gentle into that good night"?', 'Dylan Thomas', 'Philip Larkin', 'Seamus Heaney', 'W. H. Auden'],
  ['What is a refrain?', 'A repeated line or phrase in a poem or song', 'A margin note', 'A type of paper', 'A pen nib'],
  ['What is a sestina?', 'A form with six end-words repeated in a set pattern', 'A three-line stanza form', 'A Greek chorus', 'A rhyme dictionary'],
  ['Who wrote "Still I Rise"?', 'Maya Angelou', 'Rita Dove', 'Nikki Giovanni', 'Audre Lorde'],
  ['What is anaphora?', 'Repetition of a word or phrase at the start of successive clauses', 'End rhyme only', 'A meter foot', 'A title pattern'],
  ['Which poetic device compares using "like" or "as"?', 'Simile', 'Metaphor', 'Onomatopoeia', 'Hyperbole only'],
];

BANKS['classical-music'] = [
  ['Who composed the Fifth Symphony with the famous four-note motif?', 'Ludwig van Beethoven', 'Wolfgang Amadeus Mozart', 'Johann Sebastian Bach', 'Franz Schubert'],
  ['Which composer wrote The Magic Flute?', 'Wolfgang Amadeus Mozart', 'Giuseppe Verdi', 'Richard Wagner', 'Antonio Vivaldi'],
  ['What is a symphony?', 'A large-scale orchestral work, often in several movements', 'A solo drum piece', 'A type of folk song', 'A dance only'],
  ['Who wrote The Four Seasons?', 'Antonio Vivaldi', 'Johann Pachelbel', 'George Frideric Handel', 'Claude Debussy'],
  ['Which instrument family includes the violin, viola, and cello?', 'Strings', 'Brass', 'Percussion', 'Woodwinds'],
  ['Who composed The Nutcracker ballet?', 'Pyotr Ilyich Tchaikovsky', 'Igor Stravinsky', 'Sergei Prokofiev', 'Modest Mussorgsky'],
  ['What is a concerto?', 'A work for soloist(s) and orchestra', 'An unaccompanied choir piece', 'A drum cadence', 'A tone poem only'],
  ['Who wrote the Well-Tempered Clavier?', 'Johann Sebastian Bach', 'Ludwig van Beethoven', 'Frederic Chopin', 'Franz Liszt'],
  ['Which composer is known for the Prelude in C major and Clair de lune styles?', 'Claude Debussy', 'Maurice Ravel', 'Erik Satie', 'Gabriel Fauré'],
  ['What is an orchestra conductor’s primary role?', 'Interpreting and unifying the performance', 'Tuning only', 'Writing lyrics', 'Selling tickets'],
  ['Who composed the opera Carmen?', 'Georges Bizet', 'Giacomo Puccini', 'Wolfgang Amadeus Mozart', 'Giuseppe Verdi'],
  ['What is a fugue?', 'A contrapuntal composition built on a subject', 'A dance in 3/4 only', 'A brass fanfare', 'A percussion solo'],
  ['Which composer wrote the piano études including Revolutionary Étude?', 'Frederic Chopin', 'Franz Liszt', 'Robert Schumann', 'Johannes Brahms'],
  ['What is a libretto?', 'The text of an opera or vocal work', 'A violin case', 'A pitch pipe', 'A stage light'],
  ['Who wrote The Planets orchestral suite?', 'Gustav Holst', 'Jean Sibelius', 'Ralph Vaughan Williams', 'Benjamin Britten'],
  ['Which period comes after the Baroque and before the Romantic?', 'Classical', 'Medieval only', 'Impressionist only', 'Minimalist only'],
  ['What is a sonata?', 'A multi-movement work for one or two instruments', 'A choir anthem', 'A drumline', 'An opera chorus'],
  ['Who composed Swan Lake?', 'Pyotr Ilyich Tchaikovsky', 'Igor Stravinsky', 'Aaron Copland', 'Samuel Barber'],
  ['What is a chamber ensemble?', 'A small group of instrumentalists', 'A stadium rock band', 'A marching band only', 'A solo vocalist'],
  ['Which composer wrote the New World Symphony?', 'Antonín Dvořák', 'Bedřich Smetana', 'Béla Bartók', 'Zoltán Kodály'],
  ['What is pitch?', 'How high or low a musical sound is', 'The volume only', 'The tempo only', 'The instrument brand'],
  ['Who wrote the opera The Marriage of Figaro?', 'Wolfgang Amadeus Mozart', 'Ludwig van Beethoven', 'Giuseppe Verdi', 'Richard Strauss'],
  ['What is a motif?', 'A short recurring musical idea', 'A stage prop', 'A type of violin bow', 'A tempo marking'],
  ['Which composer is associated with the Rite of Spring?', 'Igor Stravinsky', 'Sergei Rachmaninoff', 'Camille Saint-Saëns', 'Anton Bruckner'],
  ['What does allegro mean?', 'Fast and lively', 'Very slow', 'Loud only', 'Soft only'],
];

// ---------------------------------------------------------------------------
// Lifestyle & misc
// ---------------------------------------------------------------------------

BANKS['general-knowledge'] = [
  ['How many days are in a leap year?', '366', '365', '360', '364'],
  ['What is the largest planet in our solar system?', 'Jupiter', 'Saturn', 'Earth', 'Neptune'],
  ['Which gas do humans need to breathe to live?', 'Oxygen', 'Helium', 'Neon', 'Argon'],
  ['How many continents are there on Earth?', '7', '5', '6', '8'],
  ['What is the chemical symbol for water?', 'H2O', 'CO2', 'O2', 'NaCl'],
  ['Which metal is liquid at room temperature?', 'Mercury', 'Iron', 'Copper', 'Aluminum'],
  ['How many sides does a triangle have?', '3', '4', '5', '6'],
  ['What is the freezing point of water in Celsius?', '0', '32', '100', '212'],
  ['Which color is made by mixing blue and yellow?', 'Green', 'Orange', 'Purple', 'Brown'],
  ['What is the tallest land animal?', 'Giraffe', 'Elephant', 'Moose', 'Camel'],
  ['How many keys does a standard piano have?', '88', '76', '61', '96'],
  ['What is the largest ocean on Earth?', 'Pacific Ocean', 'Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean'],
  ['Which planet is known as the Red Planet?', 'Mars', 'Venus', 'Mercury', 'Saturn'],
  ['How many degrees are in a circle?', '360', '180', '90', '100'],
  ['What is the hardest natural substance?', 'Diamond', 'Gold', 'Iron', 'Quartz'],
  ['Which organ pumps blood through the body?', 'Heart', 'Liver', 'Lung', 'Kidney'],
  ['How many colors are in a rainbow as commonly taught?', '7', '5', '6', '8'],
  ['What is the square root of 144?', '12', '14', '16', '11'],
  ['Which country is home to the kangaroo?', 'Australia', 'Brazil', 'Kenya', 'India'],
  ['What is the longest river in the world by many traditional lists?', 'Nile or Amazon (commonly taught Nile)', 'Yangtze', 'Mississippi', 'Danube'],
  ['How many players are on a basketball team on the court?', '5', '6', '7', '11'],
  ['What is the primary language spoken in Brazil?', 'Portuguese', 'Spanish', 'English', 'French'],
  ['Which planet is closest to the Sun?', 'Mercury', 'Venus', 'Earth', 'Mars'],
  ['What is the chemical symbol for gold?', 'Au', 'Ag', 'Fe', 'Gd'],
  ['How many minutes are in one day?', '1440', '1000', '1200', '720'],
];

BANKS.math = [
  ['What is 7 × 8?', '56', '54', '48', '64'],
  ['What is the square root of 81?', '9', '8', '7', '11'],
  ['How many degrees are in a right angle?', '90', '45', '180', '60'],
  ['What is 15% of 200?', '30', '15', '25', '35'],
  ['What is the value of pi to two decimal places?', '3.14', '3.41', '2.14', '3.12'],
  ['What is 12 + 15?', '27', '25', '28', '26'],
  ['Which number is prime?', '17', '15', '21', '27'],
  ['What is 100 ÷ 4?', '25', '20', '30', '50'],
  ['What is the area of a square with side length 5?', '25', '10', '20', '30'],
  ['What is 2^5 (2 to the fifth power)?', '32', '16', '25', '64'],
  ['What is the sum of angles in a triangle?', '180 degrees', '90 degrees', '360 degrees', '270 degrees'],
  ['What is 9 × 9?', '81', '72', '99', '88'],
  ['What is the next prime after 7?', '11', '9', '10', '13'],
  ['What is 0.5 as a fraction?', '1/2', '1/3', '2/3', '1/4'],
  ['What is the perimeter of a rectangle with length 4 and width 3?', '14', '12', '10', '7'],
  ['What is 20% of 50?', '10', '5', '15', '20'],
  ['What is the cube of 3?', '27', '9', '18', '36'],
  ['How many minutes are in 2.5 hours?', '150', '125', '100', '130'],
  ['What is the greatest common factor of 12 and 18?', '6', '3', '9', '12'],
  ['What is 1/4 + 1/4?', '1/2', '1/8', '2/8 only', '1'],
  ['What is the slope of a horizontal line?', '0', '1', 'Undefined', 'Infinity'],
  ['What is 11^2?', '121', '111', '132', '101'],
  ['What is the median of 3, 5, 7?', '5', '3', '7', '4'],
  ['What is 1000 - 375?', '625', '675', '525', '725'],
  ['What is the name of a polygon with 8 sides?', 'Octagon', 'Hexagon', 'Decagon', 'Pentagon'],
];

BANKS.computers = [
  ['What does CPU stand for?', 'Central Processing Unit', 'Computer Personal Unit', 'Central Program Utility', 'Core Processing Union'],
  ['What does RAM do?', 'Temporarily stores data the CPU is using', 'Prints documents', 'Cools the CPU', 'Connects to Wi-Fi only'],
  ['Which of these is an operating system?', 'Linux', 'HTML', 'JPEG', 'USB'],
  ['What is a bit?', 'A binary digit, 0 or 1', 'A type of monitor', 'A cable standard', 'A browser'],
  ['What does URL stand for?', 'Uniform Resource Locator', 'Universal Random Link', 'User Route Language', 'Unified Remote Login'],
  ['Which device is used to move a cursor on screen?', 'Mouse / trackpad', 'Printer', 'Speaker', 'Scanner'],
  ['What is an algorithm?', 'A step-by-step procedure to solve a problem', 'A type of virus', 'A hardware port', 'A color profile'],
  ['What does HTML stand for?', 'HyperText Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlink Text Machine Language'],
  ['Which storage is typically fastest for the CPU to access?', 'RAM / cache (vs disk)', 'USB flash', 'Hard disk tape', 'Optical DVD'],
  ['What is a firewall used for?', 'Controlling network traffic for security', 'Cooling hardware', 'Printing', 'Defragmenting only'],
  ['What does SSD stand for?', 'Solid-State Drive', 'Super Speed Disk', 'System Storage Device', 'Secure Software Disk'],
  ['Which language is commonly used for web page structure?', 'HTML', 'Python only', 'SQL only', 'Assembly only'],
  ['What is the binary representation of decimal 5?', '101', '110', '100', '111'],
  ['What does Wi-Fi use to connect devices?', 'Radio waves', 'Ethernet copper only', 'Fiber light only', 'USB cables only'],
  ['What is a spreadsheet cell?', 'A rectangular unit in a grid of rows and columns', 'A CPU core', 'A GPU shader', 'A network packet'],
  ['What does PDF stand for?', 'Portable Document Format', 'Personal Data File', 'Printed Document Form', 'Public Data Format'],
  ['Which company developed the Windows operating system?', 'Microsoft', 'Apple', 'IBM only', 'Oracle'],
  ['What is cloud computing?', 'Using remote servers over a network for storage and compute', 'Painting server racks', 'Local floppy disks only', 'A type of monitor'],
  ['What is a computer virus?', 'Malicious software that can replicate', 'A hardware fan failure', 'A screen pixel error', 'A power surge'],
  ['What does CPU clock speed measure?', 'Cycles per second (Hz)', 'Disk space', 'Monitor size', 'Battery mAh'],
  ['Which is an input device?', 'Keyboard', 'Printer', 'Speaker', 'Monitor (output)'],
  ['What is source code?', 'Human-written instructions before compilation/interpretation', 'A virus signature', 'A network address', 'A font file'],
  ['What does LAN stand for?', 'Local Area Network', 'Large Access Node', 'Linked Array Network', 'Long Area Net'],
  ['What is version control software used for?', 'Tracking changes to code over time', 'Defragmenting disks', 'Cooling CPUs', 'Printing photos'],
  ['Which port is commonly used for HTTPS?', '443', '80', '21', '23'],
];

BANKS.vehicles = [
  ['How many wheels does a standard car have?', '4', '3', '6', '2'],
  ['What does SUV stand for?', 'Sport Utility Vehicle', 'Super Urban Van', 'Standard Utility Vehicle', 'Speed Unit Vehicle'],
  ['Which fuel do most diesel engines use?', 'Diesel fuel', 'Gasoline only', 'Electricity only', 'Jet fuel only'],
  ['What is the purpose of a car’s transmission?', 'Transfer engine power to the wheels at different speeds', 'Paint the body', 'Play music', 'Charge the phone'],
  ['Which part charges the car battery while the engine runs?', 'Alternator', 'Starter motor only', 'Muffler', 'Radiator cap'],
  ['What does EV stand for?', 'Electric Vehicle', 'Engine Valve', 'Extra Volume', 'Exhaust Vent'],
  ['Which company is known for the Model T?', 'Ford', 'Toyota', 'BMW', 'Honda'],
  ['What is a hybrid car?', 'A vehicle using both an engine and electric motors', 'A two-wheeler only', 'A boat', 'A train'],
  ['What do brakes do?', 'Slow or stop the vehicle', 'Increase speed only', 'Steer only', 'Cool the engine'],
  ['Which vehicle travels on rails and is pulled by a locomotive?', 'Train', 'Bus', 'Tram only', 'Ferry'],
  ['What is the main job of a tire?', 'Provide traction and support the vehicle', 'Generate electricity', 'Store fuel', 'Cool the cabin'],
  ['What does 4x4 or four-wheel drive mean?', 'Power can go to all four wheels', 'Four seats only', 'Four doors only', 'Four batteries'],
  ['Which aircraft is powered by rotors and can hover?', 'Helicopter', 'Glider', 'Blimp only', 'Seaplane'],
  ['What is the function of a radiator?', 'Help cool the engine', 'Heat the seats', 'Play radio', 'Steer the car'],
  ['What does horsepower measure?', 'Engine power output', 'Fuel tank size', 'Cabin length', 'Tire pressure'],
  ['Which vehicle is typically used to fight fires?', 'Fire truck / fire engine', 'Ice cream van', 'Convertible', 'Scooter'],
  ['What is a convertible car?', 'A car with a retractable roof', 'A car with four trailers', 'A boat car', 'A train car'],
  ['What does ABS stand for in cars?', 'Anti-lock Braking System', 'Automatic Battery System', 'Air Bag Sensor', 'All-Body Shield'],
  ['Which two-wheeler is human-powered with pedals?', 'Bicycle', 'Motorcycle', 'Scooter (motor)', 'Moped'],
  ['What is the name of the large ship used for cargo across oceans?', 'Cargo ship / container ship', 'Canoe', 'Speedboat only', 'Gondola'],
  ['What does GPS use to help with navigation?', 'Satellite signals', 'Paper maps only', 'Barometer only', 'Compass only'],
  ['Which part of a plane provides lift?', 'Wings', 'Landing gear', 'Lavatory', 'Galley'],
  ['What is a bus lane for?', 'Priority route for buses', 'Parking motorcycles', 'Bike storage only', 'Fuel storage'],
  ['What fuel do most commercial jet aircraft use?', 'Jet fuel (kerosene-type)', 'Diesel only', 'Coal', 'Propane only'],
  ['What is the top of a car’s cabin where the roof is called?', 'Roof / hardtop or softtop', 'Hood only', 'Trunk only', 'Grille'],
];

BANKS.fashion = [
  ['What is haute couture?', 'Custom high-end fashion made to measure', 'Fast fashion only', 'Sportswear only', 'A fabric dye'],
  ['Which natural fiber comes from silkworms?', 'Silk', 'Nylon', 'Polyester', 'Acrylic'],
  ['What is a little black dress associated with?', 'Timeless versatile fashion (popularized by Chanel/audrey era)', 'A uniform only', 'A type of shoe', 'A hat'],
  ['What does a tailor do?', 'Fits and alters clothing', 'Dyes hair', 'Designs cars', 'Makes shoes only'],
  ['Which fabric is made from cotton plants?', 'Cotton', 'Wool', 'Silk', 'Leather'],
  ['What is a runway show?', 'A fashion show where models display new collections', 'A track meet', 'A shoe polish', 'A sewing machine'],
  ['What is denim?', 'A sturdy cotton twill fabric often used for jeans', 'A silk blend only', 'A leather type', 'A rubber'],
  ['Which accessory is worn around the neck and can be a tie or scarf?', 'Neckwear', 'Belt', 'Socks', 'Gloves'],
  ['What is vintage clothing?', 'Clothing from a previous era', 'Brand-new only', 'Sportswear only', 'A fabric brand'],
  ['Who is famous for the Chanel brand?', 'Coco Chanel', 'Giorgio Armani', 'Calvin Klein', 'Ralph Lauren'],
  ['What is a mannequin used for?', 'Displaying clothing in stores', 'Sewing', 'Dyeing fabric', 'Shipping boxes'],
  ['Which shoe type has a thick sole and ankle support?', 'Boot', 'Ballet flat', 'Flip-flop', 'Loafer only'],
  ['What is pleating?', 'Folding fabric into regular folds', 'Stretching elastic', 'Cutting leather', 'Knitting'],
  ['What does "bespoke" mean in fashion?', 'Custom-made to individual measurements', 'Off-the-rack only', 'Clearance only', 'A color name'],
  ['Which season’s collections are often shown in spring and fall?', 'Spring/Summer and Fall/Winter', 'Only winter', 'Only monsoon', 'Only holiday'],
  ['What is a pattern in sewing?', 'A template for cutting fabric pieces', 'A perfume', 'A runway walk', 'A brand logo'],
  ['What is wool made from?', 'Animal fleece, often sheep', 'Cotton plant', 'Silkworm', 'Polyester oil'],
  ['What is a clutch in fashion?', 'A small handheld bag', 'A type of shoe', 'A hat pin', 'A belt buckle'],
  ['Which type of collar stands up around the neck?', 'Mandarin / band collar', 'Peter Pan only', 'Shawl only', 'No collar'],
  ['What is prêt-à-porter?', 'Ready-to-wear clothing', 'Haute couture only', 'Vintage only', 'A fabric'],
  ['What does a zipper do?', 'Fastens clothing or bags with interlocking teeth', 'Irons fabric', 'Hem pants', 'Dye cloth'],
  ['Which item is a classic piece of menswear worn over a shirt?', 'Suit jacket / blazer', 'Beach towel', 'Apron only', 'Scarf only'],
  ['What is a textile?', 'A woven or knitted material used for clothing', 'A shoe sole', 'A perfume note', 'A runway light'],
  ['Which style era is known for flappers and Art Deco?', '1920s', '1880s', '1970s only', '2000s only'],
  ['What is sustainable fashion aimed at?', 'Reducing environmental and social harm', 'Faster trends only', 'Cheaper plastics only', 'Ignoring labor'],
];

BANKS.languages = [
  ['Which language family does Spanish belong to?', 'Romance (Indo-European)', 'Germanic', 'Sino-Tibetan', 'Afro-Asiatic'],
  ['What is the most spoken language by native speakers worldwide?', 'Mandarin Chinese', 'English', 'Spanish', 'Hindi'],
  ['How many official languages does Switzerland have?', '4', '2', '3', '5'],
  ['What writing system is used for Russian?', 'Cyrillic', 'Latin', 'Arabic', 'Hangul'],
  ['Which language uses the Devanagari script among its primary scripts?', 'Hindi', 'Japanese', 'Korean', 'Thai'],
  ['What is a bilingual person?', 'Someone who speaks two languages', 'Someone who writes code', 'A translator of music', 'A dialect only'],
  ['Which language is an official language of Brazil?', 'Portuguese', 'Spanish', 'French', 'Dutch'],
  ['What is a tonal language?', 'A language where pitch changes word meaning', 'A language without words', 'A sign language only', 'A programming language'],
  ['Which country has the most Spanish speakers?', 'Mexico', 'Spain', 'Argentina', 'Colombia'],
  ['What is Esperanto?', 'A constructed international auxiliary language', 'A dialect of French', 'A programming language', 'An ancient script'],
  ['Which language is closely related to Dutch?', 'German', 'Hungarian', 'Finnish', 'Basque'],
  ['What is a dialect?', 'A regional variety of a language', 'A language family', 'A type of font', 'A grammar rule'],
  ['Which script is used to write Korean?', 'Hangul', 'Kanji only', 'Cyrillic', 'Armenian'],
  ['What language did the Roman Empire primarily speak in the West?', 'Latin', 'Greek only', 'Aramaic only', 'Gothic'],
  ['Which language is spoken in Egypt as an official language?', 'Arabic', 'Hebrew', 'Turkish', 'Persian'],
  ['What is a creole language?', 'A stable language that developed from a mix of languages', 'A sign language', 'A dead language', 'A computer language'],
  ['Which language uses the most characters in common everyday use among CJK?', 'Chinese (thousands of hanzi)', 'English', 'Spanish', 'Arabic'],
  ['What is an official language of the United Nations?', 'English (and five others)', 'Swahili only', 'Latin only', 'Esperanto only'],
  ['Which language is written right-to-left among these?', 'Arabic', 'Spanish', 'French', 'Portuguese'],
  ['What is the primary language spoken in France?', 'French', 'Breton', 'Basque', 'Alsatian only'],
  ['Which language is the ancestor of many Romance languages?', 'Latin', 'Sanskrit', 'Old Norse', 'Ancient Egyptian'],
  ['What is sign language?', 'A language using visual gestures and expressions', 'A written cipher', 'A music notation', 'A type of dialect'],
  ['Which language is spoken in the Netherlands?', 'Dutch', 'Frisian only', 'German only', 'Danish'],
  ['What is a polyglot?', 'A person who knows many languages', 'A translator machine', 'A monolingual speaker', 'A script designer'],
  ['Which language family includes Japanese?', 'Japonic (classification debated)', 'Romance', 'Germanic', 'Slavic'],
];

BANKS['true-crime'] = [
  ['What is a heist?', 'A theft, often of valuables, carefully planned', 'A court appeal', 'A type of witness', 'A prison meal'],
  ['Which fictional detective lives at 221B Baker Street?', 'Sherlock Holmes', 'Hercule Poirot', 'Miss Marple', 'Nancy Drew'],
  ['What is forensic science used for?', 'Applying science to investigate crimes', 'Cooking', 'Architecture', 'Astrology'],
  ['What is a cold case?', 'An unsolved criminal investigation that remains open', 'A cold coffee', 'A closed appeal', 'A type of plea'],
  ['Who is famous for creating the character Hercule Poirot?', 'Agatha Christie', 'Arthur Conan Doyle', 'Raymond Chandler', 'Dorothy L. Sayers'],
  ['What does DNA evidence help establish?', 'Biological identity links at a crime scene', 'Weather reports', 'Stock prices', 'Poetry themes'],
  ['What is a witness?', 'A person who saw or knows something about a case', 'A judge', 'A lawyer', 'A jury foreperson'],
  ['What is the purpose of a trial?', 'To determine facts and legal guilt or liability', 'To sell tickets', 'To cook food', 'To paint art'],
  ['Which famous art theft targeted the Mona Lisa in 1911?', 'The Mona Lisa theft from the Louvre', 'The Great Train Robbery only', 'The Isabella Stewart Gardner theft', 'The Antwerp diamond heist'],
  ['What is a fingerprint used for?', 'Identifying people through unique ridge patterns', 'Measuring height', 'Counting money', 'Timing races'],
  ['What is an alibi?', 'A claim of being elsewhere when a crime occurred', 'A type of verdict', 'A police rank', 'A sentencing guideline'],
  ['Which city is associated with Scotland Yard (Metropolitan Police)?', 'London', 'Paris', 'New York', 'Sydney'],
  ['What is burglary?', 'Unlawfully entering a place to commit a crime', 'A type of fraud only', 'A traffic offense', 'A civil contract'],
  ['What is a courtroom?', 'A place where legal cases are heard', 'A laboratory only', 'A prison cell', 'A detective office'],
  ['What does "not guilty" mean?', 'The prosecution did not prove guilt beyond a reasonable doubt', 'The crime never existed', 'A pardon', 'A commutation'],
  ['Which famous robbery stole from a bank train in England in 1963?', 'The Great Train Robbery', 'The Lufthansa heist', 'The Brinks job', 'The Hatton Garden job'],
  ['What is forgery?', 'Falsely making or altering documents or signatures', 'A type of theft of goods', 'A traffic ticket', 'A patent'],
  ['What is the role of a defense attorney?', 'Represent the accused and protect legal rights', 'Prosecute the case', 'Judge the trial', 'Investigate only'],
  ['What is perjury?', 'Lying under oath', 'A property crime', 'A type of plea', 'A sentencing phase'],
  ['Which detective fiction author created Miss Marple?', 'Agatha Christie', 'Graham Greene', 'Ian Fleming', 'John le Carré'],
  ['What is surveillance in investigations?', 'Observing people or places to gather information', 'Cooking classes', 'Art restoration', 'Weather forecasting'],
  ['What is a statute of limitations?', 'A time limit for bringing certain legal actions', 'A type of statue', 'A police badge', 'A prison rule'],
  ['What is restitution?', 'Making a victim whole, often by paying for losses', 'A new trial', 'A jury selection', 'A parole board'],
  ['Which museum suffered a famous 1990 art theft in Boston?', 'Isabella Stewart Gardner Museum', 'The Louvre', 'The Met', 'MoMA'],
  ['What is a grand jury?', 'A body that may decide whether to bring charges', 'A petit jury only', 'A parole panel', 'A clemency board'],
];

BANKS.holidays = [
  ['Which holiday is celebrated on December 25 in many countries?', 'Christmas', 'Eid al-Fitr', 'Diwali', 'Hanukkah'],
  ['What is Halloween associated with?', 'October 31, costumes, and trick-or-treating', 'January 1 only', 'July 4 only', 'Easter only'],
  ['Which US holiday is on July 4?', 'Independence Day', 'Thanksgiving', 'Labor Day', 'Memorial Day'],
  ['What is Hanukkah?', 'A Jewish festival of lights lasting eight nights', 'A Hindu festival', 'A secular new year', 'A harvest festival only'],
  ['Which holiday includes fasting during the day for many Muslims?', 'Ramadan (and Eid al-Fitr after)', 'Christmas', 'Halloween', 'Valentine’s Day'],
  ['What is the traditional Thanksgiving meal centerpiece in the US?', 'Roast turkey', 'Sushi platter', 'Pizza', 'Tacos'],
  ['Which holiday is known for colored eggs and a bunny in many cultures?', 'Easter', 'Diwali', 'Passover', 'Lunar New Year'],
  ['What is Diwali?', 'A festival of lights celebrated in Hindu, Jain, and Sikh traditions', 'A Christian feast', 'A national holiday in Japan only', 'A solstice only'],
  ['Which holiday is associated with hearts and cards in mid-February?', 'Valentine’s Day', 'New Year’s Day', 'Cinco de Mayo', 'St. Patrick’s Day'],
  ['What is the Lunar New Year also known as in many East Asian cultures?', 'Spring Festival / Tết / Seollal (regional names)', 'Easter', 'Thanksgiving', 'Halloween'],
  ['Which holiday is on January 1?', 'New Year’s Day', 'Independence Day', 'Christmas', 'Labor Day'],
  ['What is Passover?', 'A Jewish holiday commemorating the Exodus', 'A Christian holy week only', 'A harvest festival only', 'A secular holiday'],
  ['Which holiday is strongly associated with the color green and shamrocks?', 'St. Patrick’s Day', 'Christmas', 'Easter', 'Diwali'],
  ['What is Eid al-Fitr?', 'The festival marking the end of Ramadan', 'A Jewish fast day', 'A Christian feast', 'A lunar eclipse'],
  ['Which holiday is on the fourth Thursday of November in the US?', 'Thanksgiving', 'Christmas', 'Memorial Day', 'Columbus Day / Indigenous Peoples’ Day'],
  ['What is Carnival / Mardi Gras associated with?', 'Festivities before Lent', 'A type of Christmas tree', 'A summer solstice only', 'A tax deadline'],
  ['Which holiday includes lighting a menorah?', 'Hanukkah', 'Easter', 'Diwali', 'Halloween'],
  ['What is Earth Day about?', 'Environmental awareness, April 22', 'A new phone release', 'A sports final', 'A tax holiday'],
  ['Which holiday is observed with a national moment of remembrance for US soldiers who died in service?', 'Memorial Day', 'Labor Day', 'Veterans Day', 'Presidents’ Day'],
  ['What is Ramadan?', 'A holy month of fasting in Islam', 'A Jewish holiday', 'A Christian feast', 'A secular festival'],
  ['Which holiday is known for trick-or-treating?', 'Halloween', 'Easter', 'New Year’s', 'Thanksgiving'],
  ['What is Cinco de Mayo?', 'A celebration of a Mexican battle victory on May 5', 'Mexican Independence Day (Sept 16)', 'A US federal holiday', 'A harvest moon festival'],
  ['Which holiday features fireworks in many countries on New Year’s Eve?', 'New Year’s Eve / Day', 'Easter Sunday', 'Thanksgiving', 'Rosh Hashanah'],
  ['What is Rosh Hashanah?', 'The Jewish New Year', 'A Christian holy day', 'A Buddhist festival', 'A national holiday in France'],
  ['Which holiday is associated with giving thanks and family meals in Canada in October?', 'Canadian Thanksgiving', 'Canada Day', 'Boxing Day', 'Victoria Day'],
];

// Extra unique items to top up packs after global dedupe against other packs.
BANKS.art.push(
  ['Who sculpted the Pieta in St. Peter’s Basilica?', 'Michelangelo', 'Bernini', 'Donatello', 'Cellini'],
  ['What is a palette in painting?', 'A surface for mixing paints', 'A type of brush', 'A frame', 'A varnish'],
);
BANKS.mythology.push(
  ['In Greek myth, who turned people to stone with her gaze after Athena’s curse?', 'Medusa', 'Circe', 'Calypso', 'Ariadne'],
  ['Which Norse world is the home of the gods?', 'Asgard', 'Midgard', 'Jotunheim', 'Niflheim'],
  ['In Greek mythology, who is the god of the sun and music?', 'Apollo', 'Ares', 'Hermes', 'Hephaestus'],
);
BANKS.philosophy.push(
  ['Who wrote The Prince?', 'Niccolò Machiavelli', 'Thomas More', 'Francis Bacon', 'David Hume'],
  ['What is the golden mean in Aristotle’s ethics?', 'Virtue as a mean between extremes', 'A math constant', 'A political treaty', 'A logic fallacy'],
);
BANKS.poetry.push(
  ['What is onomatopoeia?', 'A word that imitates a sound', 'A rhyme scheme', 'A line length', 'A stanza name'],
  ['Which poet wrote Paradise Lost?', 'John Milton', 'Geoffrey Chaucer', 'Edmund Spenser', 'John Donne'],
);
BANKS.computers.push(
  ['What does GUI stand for?', 'Graphical User Interface', 'General User Input', 'Global Unit Internet', 'Gigabit Unified Interconnect'],
  ['What is a database?', 'An organized collection of structured data', 'A type of monitor', 'A power supply', 'A cooling fan'],
  ['What does open source software mean?', 'Source code is published for use and study', 'Software without a screen', 'Hardware only', 'A paid app store'],
  ['Which component renders images and video for display?', 'GPU (graphics processing unit)', 'PSU only', 'HDD only', 'NIC only'],
);
BANKS['true-crime'].push(
  ['What is a warrant?', 'Legal authorization for a search or arrest', 'A type of fine', 'A parole card', 'A jury duty slip'],
  ['What is chain of custody?', 'Documented handling of evidence from collection to court', 'A bicycle lock', 'A supply chain for stores', 'A type of plea'],
);

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const norm = (s) => s.trim().replace(/\s+/g, ' ').toLowerCase();

/**
 * Place the correct answer at `correct` and fill the rest in order.
 * @param {[string,string,string,string,string]} row
 * @param {number} correct
 */
function buildQuestion(row, correct) {
  const [q, good, w1, w2, w3] = row;
  const wrongs = [w1, w2, w3];
  const choices = new Array(4);
  choices[correct] = good;
  let wi = 0;
  for (let i = 0; i < 4; i++) {
    if (i !== correct) choices[i] = wrongs[wi++];
  }
  return { q, choices, correct };
}

function maxIdNumber(questions, prefix) {
  let max = 0;
  const re = new RegExp(`^${prefix}-(\\d+)$`);
  for (const q of questions) {
    const m = String(q.id || '').match(re);
    if (m) max = Math.max(max, Number(m[1]));
  }
  return max;
}

function loadPack(id) {
  const file = path.join(CATEGORY_DIR, `${id}.json`);
  if (!fs.existsSync(file)) {
    return { id, name: id, questions: [] };
  }
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function savePack(pack) {
  const file = path.join(CATEGORY_DIR, `${pack.id}.json`);
  fs.writeFileSync(file, JSON.stringify(pack, null, 2) + '\n');
}

function main() {
  const index = JSON.parse(fs.readFileSync(INDEX_FILE, 'utf8'));
  const byId = new Map(index.map((e) => [e.id, e]));
  const globalQ = new Set();
  for (const e of index) {
    if (e.id === 'mixed') continue;
    const p = loadPack(e.id);
    for (const q of p.questions || []) globalQ.add(norm(q.q));
  }

  let addedTotal = 0;
  for (const [packId, rows] of Object.entries(BANKS)) {
    const prefix = PREFIX[packId];
    if (!prefix) throw new Error(`missing prefix for ${packId}`);
    const pack = loadPack(packId);
    const seen = new Set((pack.questions || []).map((q) => norm(q.q)));
    let next = maxIdNumber(pack.questions, prefix) + 1;
    const need = Math.max(0, TARGET_MIN - (pack.questions || []).length);
    let added = 0;
    // Balance correct index across the whole pack when possible.
    const dist = [0, 0, 0, 0];
    for (const q of pack.questions || []) {
      if (Number.isInteger(q.correct) && q.correct >= 0 && q.correct <= 3) dist[q.correct]++;
    }

    for (const row of rows) {
      if (added >= need && (pack.questions || []).length >= TARGET_MIN) {
        // Keep filling only if still under min (need already computed).
      }
      const key = norm(row[0]);
      if (seen.has(key) || globalQ.has(key)) continue;
      if (added >= need) break;
      // Pick least-used correct index for balance.
      let correct = 0;
      for (let i = 1; i < 4; i++) if (dist[i] < dist[correct]) correct = i;
      const built = buildQuestion(row, correct);
      const id = `${prefix}-${String(next).padStart(3, '0')}`;
      next += 1;
      pack.questions.push({
        id,
        q: built.q,
        choices: built.choices,
        correct: built.correct,
      });
      dist[built.correct] += 1;
      seen.add(key);
      globalQ.add(key);
      added += 1;
      addedTotal += 1;
    }

    if (added < need) {
      console.error(`WARN ${packId}: only added ${added}/${need} (bank too small)`);
    }
    savePack(pack);
    const entry = byId.get(packId);
    if (entry) entry.questionCount = pack.questions.length;
    console.log(`${packId}: +${added} -> ${pack.questions.length}`);
  }

  fs.writeFileSync(INDEX_FILE, JSON.stringify(index, null, 2) + '\n');
  console.log(`\nAdded ${addedTotal} questions. Updated ${INDEX_FILE}`);
}

main();
