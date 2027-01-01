// Un aliment par ligne : noms|photo|dessin|kcal|lipides|glucides|protéines (pour 100 g)|poids d'une pièce (g)|poids d'une cuillère à soupe (g)
// Valeurs moyennes arrondies : des estimations, pas un avis nutritionnel.
const ALIMENTS=`œuf|oeuf|🥚|143|9.5|0.7|12.6|55|
oignon|oignon|🧅|38|0.1|7|1.1|110|
ail|ail|🧄|130|0.5|22|6|5|
miel|miel|🍯|320|0|80|0.4||20
citron|citron|🍋|30|0.3|3|1|60|
lait|lait|🥛|46|1.6|4.8|3.3||
lait entier|lait|🥛|65|3.6|4.8|3.2||
riz|riz|🍚|350|0.8|78|7||
riz à risotto/riz à sushi|riz|🍚|350|0.6|78|7||
flocon d’avoine/flocons d’avoine|avoine|🥣|370|7|59|13||10
flocons de millet|avoine|🥣|360|4|70|11||10
skyr|skyr|🥣|60|0.2|4|10||20
eau|eau|💧|0|0|0|0||
crème|creme|🥛|190|18|4|2.7||15
farine|farine|🌾|350|1|74|10||10
farine d’épeautre|farine|🌾|345|2.5|66|13||10
farine de sarrasin|farine|🌾|345|2.5|70|11||10
farine de pois chiches|farine|🌾|360|6|54|21||10
farine de riz|farine|🌾|355|1.3|79|6||10
farine de châtaigne|farine|🌾|365|3.7|72|6||10
filet de poulet/blanc de dinde/filet de dinde|poulet|🍗|108|1.5|0|23.5||
cannelle|cannelle|🟤|250|1|55|4||7
bœuf haché/steak de bœuf|boeuf-hache|🥩|190|12|0|20||
steak haché|boeuf-hache|🥩|190|12|0|20|125|
rumsteck|boeuf|🥩|130|4.5|0|22||
paleron de bœuf|boeuf|🥩|160|8|0|21||
paprika|paprika|🌶️|300|13|30|14||7
fromage râpé|fromage-rape|🧀|380|30|1|27||
épinard/pousses d’épinard|epinards|🥬|23|0.4|1.4|2.9||
épinard surgelé|epinards|🥬|25|0.4|1.5|3||
parmesan|parmesan|🧀|400|29|0|34||5
pomme de terre/pomme de terre grenaille|pomme-de-terre|🥔|78|0.1|17|2|130|
beurre|beurre|🧈|745|82|0.7|0.7||12
levure chimique|levure|🥄|100|0|25|0|11|10
levure boulangère|levure|🥄|320|7|40|40|7|10
feta|feta|🧀|270|22|1|15||
sirop d’érable|erable|🍁|265|0|66|0||20
sirop d’agave|erable|🍯|310|0|76|0||20
sirop de datte|erable|🍯|290|0|70|1||20
persil|persil|🌿|40|0.8|5|3|25|
sucre|sucre|🍚|400|0|100|0||12
whey vanille/whey chocolat|whey|🥤|385|6|8|76||10
ail en poudre|ail-poudre|🧄|330|0.7|65|16||9
chocolat noir|chocolat-noir|🍫|560|40|36|9||
chocolat blanc|chocolat-blanc|🍫|545|32|59|6||
pépites de chocolat|chocolat-pepites|🍫|510|28|56|6||12
extrait de vanille|vanille|🌼|280|0|13|0||12
fromage blanc|fromage-blanc|🥣|75|3|4|7.5||20
herbes de Provence|thym|🌿|280|7|40|9||4
zaatar|thym|🌿|300|15|30|10||7
thym|thym|🌿|280|7|40|9||4
romarin|romarin|🌿|130|6|15|3|3|
sauge|sauge|🌿|120|4|20|4|15|
origan|thym|🌿|280|4|40|9||4
basilic|basilic|🌿|25|0.6|1.5|3|25|
banane|banane|🍌|90|0.3|20|1.1|120|
pois chiches en boîte|pois-chiches|🫘|120|2.5|16|7||
carotte|carotte|🥕|38|0.2|7.5|0.8|110|
lait de soja|lait-vegetal|🥛|40|2|2.5|3.4||
lait de noisette|lait-vegetal|🥛|35|1.7|4|0.5||
oignon rouge|oignon-rouge|🧅|38|0.1|7|1.1|110|
ciboulette|ciboulette|🌿|30|0.7|2|3|20|
beurre de cacahuète|cacahuete-beurre|🥜|610|50|14|26||16
pomme|pomme|🍎|54|0.2|12|0.3|150|
coriandre|coriandre|🌿|25|0.5|1|2|25|
cube bouillon de légumes/cube bouillon de volaille/cube bouillon de bœuf|bouillon|🧊|230|15|15|10|10|
amande|amande|🌰|620|53|9|21||10
amandes effilées|amande-effilee|🌰|620|53|9|21||8
poudre d’amande|amande-poudre|🌰|620|53|9|21||8
purée d’amande|amande-puree|🌰|630|56|8|21||16
lait de coco|coco-lait|🥥|190|19|3|1.8||
concentré de tomate|tomate-concentre|🍅|90|0.5|15|4.5||18
graines de chia|chia|🌱|440|31|5|20||12
fécule de maïs|fecule|🌽|355|0.1|88|0.3||9
pain complet|pain-complet|🍞|240|2.5|42|9|40|
pain de campagne|pain-campagne|🍞|255|1.3|50|8|50|
pain de mie complet|pain-mie|🍞|255|4|43|9|35|
pain au sarrasin|pain-campagne|🍞|240|3|42|8||
pain suédois|pain-mie|🍞|270|5|47|8|40|
pain à burger|burger|🍔|270|5|46|9|70|
bagel|bagel|🥯|265|2|50|10|85|
muffin anglais|muffin-anglais|🍞|230|2|43|9|65|
curcuma|curcuma|🟡|330|5|55|9||8
courgette|courgette|🥒|17|0.3|2|1.3|220|
cacao|cacao|🍫|370|20|14|22||8
avocat|avocat|🥑|170|16|1.5|1.8|150|
yaourt grec|yaourt|🥣|115|9|4|5||20
yaourt nature|yaourt|🥣|55|2.5|5|4|125|20
champignon|champignon|🍄|25|0.3|2.5|2.8||
tomates cerises|tomate-cerise|🍅|22|0.3|3.8|0.9||
jambon blanc|jambon-blanc|🥓|110|3.5|0.8|19|40|
jambon cru|jambon-cru|🥓|220|13|0.5|26|15|
tomates pelées/pulpe de tomate|tomate-pulpe|🥫|24|0.2|3.8|1.2||
coulis de tomate|tomate-coulis|🥫|35|0.3|6|1.5||15
concombre|concombre|🥒|13|0.1|2|0.7|350|
salade|salade|🥬|15|0.2|1.5|1.3|40|
salade verte|salade|🥬|15|0.2|1.5|1.3|200|
compote de pomme|compote|🍎|52|0.1|12|0.2||
patate douce|patate-douce|🍠|80|0.1|18|1.6||
brocoli|brocoli|🥦|30|0.4|2.5|2.8|350|
saumon|saumon|🐟|200|13|0|20||
pavé de saumon|saumon|🐟|200|13|0|20|130|
saumon fumé|saumon-fume|🐟|180|10|0.5|22||
tomate|tomate|🍅|19|0.2|3|0.9|120|
ricotta|ricotta|🧀|150|11|3|9||
menthe|menthe|🌿|45|0.8|5|3.5|20|
feuille de menthe|menthe|🌿|45|0.8|5|3.5|0.5|
poireau|poireau|🥬|28|0.2|4|1.5|180|
huile de coco|coco-huile|🥥|890|99|0|0||13
huile d’olive|huile-olive|🫒|900|100|0|0||13
huile de sésame|huile-olive|🫙|900|100|0|0||13
noix|noix|🌰|700|67|7|15||
cumin|cumin|🟤|375|22|34|18||7
fromage frais|fromage-frais|🧀|230|22|3|6||
noix de coco râpée|coco-rape|🥥|660|64|8|7||7
sauce soja|soja-sauce|🍶|60|0|6|8||16
sauce teriyaki|soja-sauce|🍶|100|0|18|5||18
nuoc-mâm|soja-sauce|🐟|40|0|4|7||16
chapelure|chapelure|🍞|370|4|70|12||8
semoule/semoule fine|semoule|🌾|350|1.3|70|12.5||
orange|orange|🍊|46|0.2|9|0.9|170|
clémentine|clementine|🍊|47|0.2|10|0.8|60|
datte|datte|🌴|290|0.3|67|2.2|8|
grosse datte|datte|🌴|285|0.2|66|2|20|
framboise|framboise|🍓|45|0.5|5|1.3||
fraise/fraise surgelée|fraise|🍓|33|0.3|6|0.7||
fruits rouges|fruits-rouges|🍓|42|0.4|7|1||
poivron|poivron|🫑|28|0.3|4.8|1|160|
gingembre|gingembre|🫚|70|0.8|14|1.8||8
gingembre moulu|gingembre|🫚|330|5|60|9||6
graines de courge|courge-graines|🎃|570|47|10|30||10
olives noires/olives noires de Nyons|olive-noire|🫒|290|30|2|2||
olives vertes|olive-verte|🫒|150|15|1|1.3||
cottage cheese|cottage|🧀|95|4.3|3|11.5||
échalote|echalote|🧅|65|0.2|13|2|25|
moutarde/moutarde à l’ancienne|moutarde|🟡|150|11|4|7||15
orzo/pâtes/coquillettes/orecchiette/conchiglioni/cannelloni/feuilles de lasagne|pates|🍝|355|1.5|71|12.5||
pâtes semi-complètes|pates|🍝|350|2|66|13||
spaghettis/tagliatelles|spaghetti|🍝|355|1.6|71|12.5||
nouilles/vermicelles|nouilles|🍜|355|1.8|71|12||
nouilles de riz|nouilles|🍜|360|0.6|82|6||
pistache|pistache|🌰|600|48|18|21||
pâte de pistache|pistache|🌰|600|50|17|21||
lardons/allumettes de bacon/bacon|lardons|🥓|260|22|0.7|16||
lardons végétaux|lardons|🥓|190|10|6|17||
roquette|roquette|🥬|25|0.6|2|2.6|20|
mozzarella/mozzarella râpée/bille de mozzarella|mozzarella|🧀|270|20|1.5|20||
burrata|mozzarella|🧀|280|25|2|13|125|
haricots blancs en boîte|haricot-blanc|🫘|100|0.6|14|7||
haricots rouges en boîte|haricot-rouge|🫘|105|0.6|15|8||
noisette|noisette|🌰|640|60|7|15||
poudre de noisette|noisette|🌰|640|60|7|15||
bûche de chèvre|chevre|🧀|290|23|1|19||
chèvre frais|chevre|🧀|200|16|2|12||
quinoa|quinoa|🌾|360|6|58|14||
myrtille|myrtille|🫐|55|0.4|11|0.8||
cébette|cebette|🧅|32|0.2|5|1.8|15|
dos de cabillaud/do de cabillaud|cabillaud|🐟|80|0.7|0|18|130|
citron vert|citron-vert|🍋‍🟩|30|0.2|3|0.7|45|
tomates séchées|tomate-sechee|🍅|200|12|15|6||
pincée de muscade/pincée muscade|muscade|🟤|500|36|30|6|0.3|
pincée de cannelle|cannelle|🟤|250|1|55|4|0.3|
gnocchis|gnocchi|🥔|160|0.5|33|4||
graines de lin moulue|lin|🌱|520|42|4|20||8
poire|poire|🍐|55|0.2|12|0.4|170|
curry/curry doux/garam masala/ras el hanout/épices tikka/épices tex-mex|curry|🟠|330|13|40|13||7
haricots verts|haricot-vert|🫛|30|0.2|4|2||
noix de pécan|pecan|🌰|710|73|5|9||
graines de sésame/graines de sésame noir|sesame|🌱|590|50|10|19||9
thon en boîte|thon|🐟|115|1|0|26||
sardines en boîte|sardine|🐟|210|13|0|23||
maquereau en boîte|sardine|🐟|220|16|0|19||
anchois|anchois|🐟|190|10|0|25|4|
pesto/pesto rouge|pesto|🌿|450|44|6|5||16
asperge|asperge|🌱|20|0.2|2|2.2||
pâte brisée|pate-tarte|🥧|430|25|44|6|230|
pâte feuilletée/pâtes feuilletée|pate-tarte|🥐|400|25|37|6|230|
lentilles corail|lentille-corail|🫘|345|1.5|52|24||
lentilles vertes|lentille-verte|🫘|335|1.5|49|25||
lentilles vertes en boîte|lentille-verte|🫘|90|0.5|12|7||
courge butternut/courge musquée|butternut|🎃|38|0.1|8|1||
potimarron|potimarron|🎃|33|0.2|6|1.2||
feuille de laurier|laurier|🍃|0|0|0|0|0.3|
aubergine|aubergine|🍆|22|0.2|3|1.1|280|
pêche|peche|🍑|42|0.2|9|0.9|140|
abricot|abricot|🍑|46|0.2|9|0.9|45|
mangue|mangue|🥭|65|0.3|14|0.7|280|
abricots secs|abricot-sec|🍑|240|0.5|53|3||
cheddar|cheddar|🧀|405|33|1|25||
comté|comte|🧀|415|34|0|27||
reblochon|reblochon|🧀|325|27|0|20||
camembert|camembert|🧀|280|22|0.5|20||
halloumi|halloumi|🧀|320|25|2|22||
ravioles|ravioles|🥟|290|11|37|11||
pastèque|pasteque|🍉|32|0.1|7|0.6||
melon|melon|🍈|34|0.2|7.5|0.8|600|
tahini|tahini|🌱|640|56|10|22||16
houmous|houmous|🫘|300|24|12|7||
légumes de saison|legumes|🥕|30|0.3|5|1.5||
sauté d’agneau/gigot d’agneau|agneau|🥩|180|11|0|20||
cerise|cerise|🍒|60|0.3|13|1.1||
noix de cajou|cajou|🌰|590|47|28|18||
navet|navet|🥬|25|0.1|4.5|0.9|120|
radis|radis|🌱|14|0.1|2|0.8|200|
vinaigre de riz/vinaigre balsamique|vinaigre|🍶|60|0|13|0.3||15
ananas|ananas|🍍|52|0.2|11.5|0.5||
chou-fleur|chou-fleur|🥦|25|0.3|3|2||
chou vert|chou|🥬|28|0.2|4|1.8||
chou rouge|chou-rouge|🥬|28|0.2|4.5|1.3||
chou kale|kale|🥬|38|1|4|3.5||
blette|blette|🥬|19|0.2|2|1.8||
fenouil|fenouil|🌿|22|0.2|3|1.2|250|
pilon de poulet|cuisse-poulet|🍗|160|9|0|19|70|
cuisse de poulet|cuisse-poulet|🍗|175|11|0|18|160|
kiwi|kiwi|🥝|58|0.6|11|1.1|80|
cacahuète|cacahuete|🥜|600|49|14|26||
confiture/confiture de framboise|confiture|🍓|250|0.1|61|0.4||20
fleur d’oranger|fleur-oranger|🌼|5|0|1|0||15
eau de coco|coco-lait|🥥|19|0.1|4|0.2||
filet mignon de porc|porc|🥩|120|3.5|0|22||
sauté de porc/porc haché|porc|🥩|165|9|0|20||
sauté de veau|veau|🥩|125|5|0|20||
polenta|polenta|🌽|350|1.5|75|8||
maïs en boîte|mais|🌽|90|1.5|15|3||
ketchup|ketchup|🍅|110|0.2|25|1.3||17
aneth|aneth|🌿|40|1|5|3|20|
feuille de riz|feuille-riz|⚪|340|0.5|80|4|10|
feuille de brick|brick|📄|310|3|60|10|17|
feuille filo|brick|📄|300|3|58|8|25|
crevettes décortiquées|crevette|🦐|85|0.8|0.5|19||
branche de céleri|celeri|🥬|16|0.2|2|0.8|50|
fruit de saison|fruits|🍎|52|0.3|12|0.6|130|
petits pois/petits pois surgelé|petit-pois|🫛|75|0.5|10|5.5||
fève|feve|🫛|75|0.6|9|7||
saucisse|saucisse|🌭|290|25|1|15|120|
chipolata|saucisse|🌭|270|23|1|15|60|
merguez|saucisse|🌭|290|25|1.5|15|60|
betterave cuite|betterave|🟣|45|0.1|8.5|1.6|130|
petit épeautre|epeautre|🌾|340|2.5|64|13||
sarrasin|sarrasin|🌾|345|3|65|12||
artichaut violet|artichaut|🌱|40|0.2|5|3|60|
figue|figue|🟣|68|0.4|14|0.9|45|
figues sèche|figue-seche|🟣|255|1|55|3||
biscuit au cacao|biscuit|🍪|470|20|65|6|12|
grenade|grenade|🔴|75|1|15|1.4|180|
jus de citron|citron|🍋|25|0.2|3|0.4||15
galette de maïs|tortilla|🌮|225|3|44|5.5|30|
tortilla/galette de blé|tortilla|🌮|300|7|50|8|62|
cranberries séchée|cranberry|🔴|325|1|80|0.2||
rhubarbe|rhubarbe|🌱|15|0.2|1.5|0.9||
endive|endive|🥬|16|0.1|2|1|150|
châtaignes cuite|chataigne|🌰|165|1.5|34|2.5||
corn flakes/pétales de sarrasin|cereales|🥣|375|1.5|82|8||
granola|granola|🥣|450|18|60|10||
piquillos en bocal|piquillo|🌶️|35|0.3|6|1.2||
clou de girofle|girofle|🟤|270|13|30|6|0.1|
raisins sec|raisin-sec|🍇|305|0.5|72|3||
pruneau|pruneau|🟣|240|0.4|57|2.2||
dose de safran|safran|🟠|0|0|0|0|0.1|
tofu soyeux|tofu|⚪|55|3|2|5||
mayonnaise|mayonnaise|🥚|700|77|1.5|1.2||15
citron confit|citron-confit|🍋|30|0.3|4|1|60|
filet de truite|truite|🐟|140|6.5|0|20|130|
pak choï|pak-choi|🥬|15|0.2|1.5|1.5|150|
sel|sel|🧂|0|0|0|0||
poivre|poivre|⚫|0|0|0|0||cacao sucré Nesquik|cacao|🍫|380|3|78|5||10
cassonade|sucre|🍚|395|0|98|0||12
sucre glace|sucre|🍚|400|0|100|0||10
stévia|sucre|🍚|0|0|0|0||
pâte d’amande|amande-puree|🌰|460|25|48|9||15
arôme vanille|vanille|🌼|280|0|13|0||12
farine de petit épeautre|farine|🌾|345|2.5|66|13||10
courge|potimarron|🎃|33|0.2|6|1.2|1000|
gruyère râpé|fromage-rape|🧀|380|30|1|27||
St Môret|fromage-frais|🧀|200|17|3|8||
oignons frits|oignon|🧅|590|44|40|6||6
sauce tomate|tomate-coulis|🥫|50|1.5|7|1.5||15
jus de tomate|tomate-coulis|🥫|18|0.1|3.5|0.8||15
épices chili|curry|🟠|330|13|40|13||7
crème de coco|coco-lait|🥥|220|22|4|2||
pâte de curry|curry|🟠|130|7|12|3||15
crème légère|creme|🥛|75|4|5|3.5||15
poulet en morceaux|cuisse-poulet|🍗|150|9|0|17||
huile neutre|huile-olive|🫒|900|100|0|0||13
pain pita|tortilla|🫓|265|1.5|53|9|80|
sauce barbecue coréenne|soja-sauce|🍶|170|1|38|3||18
`;
// Photos libres de droits, dans ingredients/ : [auteur, licence, page]
const PHOTOS_ING={
"courgette": [
"Evan-Amos",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Zucchini-Whole.jpg"
],
"aubergine": [
"Horst Frank",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Aubergine.jpg"
],
"poivron": [
"AntanO",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Red_bell_pepper.jpg"
],
"tomate": [
"Softeis",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Tomato_je_(cropped).jpg"
],
"oignon": [
"Colin",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Onion_on_White.JPG"
],
"semoule": [
"HaJunkiyada",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Couscous_(Prepared).jpg"
],
"pois-chiches": [
"Fumikas Sagisavas",
"CC0",
"https://commons.wikimedia.org/wiki/File:Chickpeas%F0%9F%AB%98.jpg"
],
"huile-olive": [
"margenauer from Pixabay",
"CC0",
"https://commons.wikimedia.org/wiki/File:Bottle_of_olive_oil.jpg"
],
"thym": [
"Evan-Amos",
"CC0",
"https://commons.wikimedia.org/wiki/File:Thyme-Bundle.jpg"
],
"abricot": [
"Fir0002",
"GFDL 1.2",
"https://commons.wikimedia.org/wiki/File:Apricot_and_cross_section.jpg"
],
"banane": [
"Evan-Amos",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Banana-Single.jpg"
],
"cerise": [
"Benjamint444, edited by Fir0002",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Cherry_Stella444.jpg"
],
"citron": [
"Evan-Amos",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Lemon-Whole-Split.jpg"
],
"citron-vert": [
"Evan-Amos",
"CC0",
"https://commons.wikimedia.org/wiki/File:Lime-Whole-Split.jpg"
],
"fraise": [
"Rlaferla at English Wikipedia",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:PerfectStrawberry.jpg"
],
"framboise": [
"User:Fir0002",
"GFDL 1.2",
"https://commons.wikimedia.org/wiki/File:Raspberries05.jpg"
],
"kiwi": [
"Luc Viatour",
"CC BY-SA 2.5",
"https://commons.wikimedia.org/wiki/File:Kiwi_(Actinidia_chinensis)_1_Luc_Viatour_edit.jpg"
],
"mangue": [
"Fir0002",
"GFDL 1.2",
"https://commons.wikimedia.org/wiki/File:Mango_and_cross_section_edit.jpg"
],
"myrtille": [
"Tiia Monto",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Blueberries_in_Austria.jpg"
],
"orange": [
"Evan-Amos",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Orange-Whole-%26-Split.jpg"
],
"pasteque": [
"Prathyush Thomas",
"GFDL 1.2",
"https://commons.wikimedia.org/wiki/File:Watermelon_cross_BNC.jpg"
],
"pomme": [
"Abhijit Tembhekar from Mumbai, India",
"CC BY 2.0",
"https://commons.wikimedia.org/wiki/File:Red_Apple.jpg"
],
"peche": [
"Jack Dykinga, USDA",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Autumn_Red_peaches.jpg"
],
"ail": [
"Dubravko Sorić SoraZG on Flickr",
"CC BY 2.0",
"https://commons.wikimedia.org/wiki/File:Opened_garlic_bulb_with_garlic_clove.jpg"
],
"amande": [
"Koyaanis Qatsi at English Wikipedia\n\nLater versions were upl",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Almonds.jpg"
],
"ananas": [
"fir0002  flagstaffotos [at] gmail.com\n\t\tCanon 20D + Sigma 15",
"GFDL 1.2",
"https://commons.wikimedia.org/wiki/File:Pineapple_and_cross_section.jpg"
],
"asperge": [
"Evan-Amos",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Asparagus-Bundle.jpg"
],
"avocat": [
"Muhammad Mahdi Karim",
"GFDL 1.2",
"https://commons.wikimedia.org/wiki/File:Avocado_with_cross_section_edit.jpg"
],
"brocoli": [
"Fir0002",
"GFDL 1.2",
"https://commons.wikimedia.org/wiki/File:Broccoli_and_cross_section_edit.jpg"
],
"cacahuete": [
"Evan-Amos",
"CC0",
"https://commons.wikimedia.org/wiki/File:Planters-Peanuts-Pile.jpg"
],
"carotte": [
"Evan-Amos",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Vegetable-Carrot-Bundle-wStalks.jpg"
],
"cebette": [
"Evan-Amos",
"Public domain",
"https://commons.wikimedia.org/wiki/File:CSA-Red-Spring-Onions.jpg"
],
"celeri": [
"26 May 2006 (original upload date)",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Celery.jpg"
],
"chou-fleur": [
"Tiia Monto",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Cauliflower_2.jpg"
],
"coco-rape": [
"Filo gèn'",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Coconut_on_white_background.jpg"
],
"concombre": [
"fir0002  flagstaffotos [at] gmail.com\n\t\tCanon 20D + Sigma 15",
"GFDL 1.2",
"https://commons.wikimedia.org/wiki/File:Cucumber_and_cross_section.jpg"
],
"datte": [
"Ferdous",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Dates.jpg"
],
"echalote": [
"Evan-Amos",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Shallots-Whole.jpg"
],
"fenouil": [
"No machine-readable author provided. Fabelfroh assumed (base",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Foeniculum_vulgare_knolle.jpeg"
],
"gingembre": [
"Tiia Monto",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Ginger_2.jpg"
],
"grenade": [
"auteur inconnu",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Punica_granatum_2.jpg"
],
"navet": [
"Tiia Monto",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Turnips_pile.jpg"
],
"noisette": [
"Horst Frank",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Haselnuss_Gr_99.jpg"
],
"noix": [
"Kotoviski photograph by Henryk Kotowski",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Walnuts1.jpg"
],
"patate-douce": [
"Llez",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Ipomoea_batatas_006.JPG"
],
"pecan": [
"Scott Bauer",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Pecans.jpg"
],
"poireau": [
"Amada44",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Leek_on_white_background_-_0947.jpg"
],
"pomme-de-terre": [
"Dvetter",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Ackersegen_(potato)_1.jpg"
],
"rhubarbe": [
"Evan-Amos",
"Public domain",
"https://commons.wikimedia.org/wiki/File:CSA-Rhubarb.jpg"
],
"beurre": [
"Renee Comet (National Cancer Institute)",
"Public domain",
"https://commons.wikimedia.org/wiki/File:NCI_butter.jpg"
],
"cannelle": [
"Canelle_Cinnamomum_verum_Luc_Viatour.jpg: Luc Viatour\nderiva",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Canelle_Cinnamomum_burmanni_Luc_Viatour_crop1.jpg"
],
"champignon": [
"Evan-Amos",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Baby-Port-Mushrooms.jpg"
],
"cumin": [
"Sanjay Acharya",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Seeds_of_Cumin.jpg"
],
"curcuma": [
"Nataraja at French Wikipedia",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Curcuma.jpg"
],
"farine": [
"Veganbaking.net from USA",
"CC BY-SA 2.0",
"https://commons.wikimedia.org/wiki/File:All-Purpose_Flour_(4107895947).jpg"
],
"girofle": [
"Jorge Barrios",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Cloves.JPG"
],
"haricot-rouge": [
"Sanjay Acharya",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Kidney_beans.jpg"
],
"kale": [
"Evan-Amos",
"CC0",
"https://commons.wikimedia.org/wiki/File:Kale-Bundle.jpg"
],
"lentille-corail": [
"Tiia Monto",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Red_lentils_Gogreen.jpg"
],
"mais": [
"Ocdp",
"CC0",
"https://commons.wikimedia.org/wiki/File:Corn_001.jpg"
],
"muscade": [
"auteur inconnu",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Muscade.jpg"
],
"oeuf": [
"Justus Blümer from Deutschland",
"CC BY 2.0",
"https://commons.wikimedia.org/wiki/File:Brown_chicken_eggs_(1).jpg"
],
"oignon-rouge": [
"Colin",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Red_Onion_on_White.JPG"
],
"radis": [
"This image or file is a work of a United States Department o",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Rabanete.jpg"
],
"vanille": [
"B.navez",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Vanilla_6beans.JPG"
],
"yaourt": [
"Tiia Monto",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Natural_Yoghurt.jpg"
],
"bagel": [
"Evan-Amos",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Bagel-Plain-Alt.jpg"
],
"boeuf": [
"Ɱ",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:StripSteak.jpg"
],
"cabillaud": [
"Tiia Monto",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Cod_fillet.jpg"
],
"crevette": [
"Pujanak",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Nordseegarnelen_(Crangon_crangon).jpg"
],
"jambon-blanc": [
"Renee Comet (Photographer)",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Ham_(4).jpg"
],
"ketchup": [
"Chris Woodrich",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Heinz_Tomato_Ketchup,_Canada_(front),_2026-02-19.jpg"
],
"menthe": [
"Evan-Amos",
"Public domain",
"https://commons.wikimedia.org/wiki/File:CSA-Chocolate-Mint.jpg"
],
"olive-verte": [
"Renee Comet (Photographer)",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Green_olives.jpg"
],
"pain-campagne": [
"Zantastik",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Boule_de_campagne_01.jpg"
],
"raisin-sec": [
"Evan-Amos",
"CC0",
"https://commons.wikimedia.org/wiki/File:Sunmaid-Raisin-Pile.jpg"
],
"salade": [
"Muna.R",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Lettuce.jpg"
],
"saumon": [
"Tiia Monto",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Baked_salmon_2.jpg"
],
"sel": [
"Dubravko Sorić SoraZG on Flickr",
"CC BY 2.0",
"https://commons.wikimedia.org/wiki/File:Salt_shaker_on_white_background.jpg"
],
"soja-sauce": [
"Creative Tools",
"CC BY 2.0",
"https://commons.wikimedia.org/wiki/File:Kikkoman_soysauce.jpg"
],
"tortilla": [
"Ocdp",
"CC0",
"https://commons.wikimedia.org/wiki/File:Flour_Tortillas_001.jpg"
],
"persil": [
"No machine-readable author provided. Ranveig assumed (based ",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Parsley.jpg"
],
"avoine": [
"en:user:Hankwang",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Rolled_oats.jpg"
],
"butternut": [
"Tiia Monto",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Butternut_squash.jpg"
],
"camembert": [
"Guy Waterval",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Camembert_suisse1.JPG"
],
"chevre": [
"Guy Waterval",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Ch%C3%A8vre_de_Grandvillard.JPG"
],
"comte": [
"Guy Waterval",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Armailli_de_Gruy%C3%A8re1.JPG"
],
"chocolat-noir": [
"Lionel Allorge",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Copeau_de_chocolat.jpg"
],
"chou-rouge": [
"Rick Heath from Bolton, England",
"CC BY 2.0",
"https://commons.wikimedia.org/wiki/File:Red_cabbage.jpg"
],
"houmous": [
"Donovan Govan.",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Hummus.jpg"
],
"lait": [
"Pingpongwill at English Wikipedia",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Milk_-_olly_claxton.jpg"
],
"moutarde": [
"Nataraja",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Moutarde.jpg"
],
"pates": [
"User ChiemseeMan on de.wikipedia",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Pastasorten_SedaniniRigati.JPG"
],
"pesto": [
"Ɱ",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:BasilPesto.JPG"
],
"quinoa": [
"auteur inconnu",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Quinoa.jpg"
],
"ravioles": [
"Gyfis",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Torteliny.jpg"
],
"sauge": [
"Jonathunder",
"GFDL 1.2",
"https://commons.wikimedia.org/wiki/File:Growing_leaves_of_garden_sage_(Salvia_officinalis).jpg"
],
"spaghetti": [
"Popo le Chien",
"CC0",
"https://commons.wikimedia.org/wiki/File:Bigoli2.jpg"
],
"tomate-cerise": [
"Pluma",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Cherry_tomatoes.jpg"
],
"courge-graines": [
"IvanNedialkov Paparaka",
"CC BY 2.5",
"https://commons.wikimedia.org/wiki/File:Pumpkin_seeds.jpg"
],
"abricot-sec": [
"David Adam Kess",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:A_bunch_of_dried_apricots.JPG"
],
"amande-effilee": [
"Fumikas Sagisavas",
"CC0",
"https://commons.wikimedia.org/wiki/File:Almond_slices.jpg"
],
"anchois": [
"AlMare",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Filetti_di_Alici.jpg"
],
"boeuf-hache": [
"No machine-readable author provided. Rainer Zenz assumed (ba",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Hackfleisch-1.jpg"
],
"burger": [
"Gaurav Dhwaj Khadka",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Bun_Bread.jpg"
],
"cacahuete-beurre": [
"Denise Krebs from Manama, Bahrain",
"CC BY 2.0",
"https://commons.wikimedia.org/wiki/File:Peanut_Butter_(7104016311).jpg"
],
"cacao": [
"blair",
"CC BY-SA 2.0",
"https://commons.wikimedia.org/wiki/File:Cocoa_powder.jpg"
],
"cereales": [
"JIP",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Corn_flakes_in_a_bowl.jpg"
],
"chia": [
"Oliwier Brzezinski",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Chia_seeds.jpg"
],
"chocolat-blanc": [
"Mixy Lorenzo",
"CC BY 2.0",
"https://commons.wikimedia.org/wiki/File:Chopped_white_chocolate_chunks.jpg"
],
"chocolat-pepites": [
"Editor at Large",
"CC BY-SA 2.5",
"https://commons.wikimedia.org/wiki/File:Semi-sweet_chocolate_chips.jpg"
],
"clementine": [
"carol",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Clementines_whole,_peeled,_half_and_sectioned.jpg"
],
"coco-lait": [
"S Sepp",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Cononut_milk.JPG"
],
"compote": [
"Taken",
"CC0",
"https://commons.wikimedia.org/wiki/File:Apple-sauce-544676.jpg"
],
"cottage": [
"Stu Spivack - flickr.com",
"CC BY-SA 2.0",
"https://commons.wikimedia.org/wiki/File:Cottage_Cheese.jpg"
],
"cranberry": [
"Tomtheman5",
"CC BY-SA 2.5",
"https://commons.wikimedia.org/wiki/File:Dried_cranberries.jpg"
],
"epeautre": [
"Cookooree",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Grains_of_spelt.jpg"
],
"erable": [
"User:Miguel Andrade",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Maple_syrup.jpg"
],
"feta": [
"JJ Harrison (https://www.jjharrison.com.au/)",
"CC BY-SA 2.5",
"https://commons.wikimedia.org/wiki/File:Feta_Cheese.jpg"
],
"feve": [
"Tuinboon_zaden_in_peul.jpg: User:Rasbak\nderivative work: Hoh",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Fava_beans_1.jpg"
],
"figue-seche": [
"Wyatt Tyrone Smith",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Dried_figs.jpg"
],
"fromage-rape": [
"Annie Mole",
"CC BY 2.0",
"https://commons.wikimedia.org/wiki/File:Grated_cheese_Annie_Mole.jpg"
],
"halloumi": [
"Rainer Zenz",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Halloumi-1.jpg"
],
"laurier": [
"Sivaanbrook",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Bay_leaves.jpg"
],
"lin": [
"Bdevel (talk · contribs)",
"CC BY-SA 2.5",
"https://commons.wikimedia.org/wiki/File:Flax_seeds.jpg"
],
"cheddar": [
"J.P.Lon",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Somerset-Cheddar.jpg"
],
"agneau": [
"Revital Salomon",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Lamb_Chops.JPG"
],
"betterave": [
"Evan-Amos",
"CC0",
"https://commons.wikimedia.org/wiki/File:Beets-Bundle.jpg"
],
"coco-huile": [
"Selinarif",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Coconut_oil.jpg"
],
"epinards": [
"Nillerdk",
"CC BY 3.0",
"https://commons.wikimedia.org/wiki/File:Spinach_leaves.jpg"
],
"feuille-riz": [
"Mini923 from the English Wikipedia.",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Rice_paper.jpg"
],
"figue": [
"Veganbaking.net",
"CC BY-SA 2.0",
"https://commons.wikimedia.org/wiki/File:Black_Figs_-_16073120307.jpg"
],
"granola": [
"LironOmri12",
"CC0",
"https://commons.wikimedia.org/wiki/File:Granola.jpg"
],
"haricot-blanc": [
"Heather Kennedy from Atlanta, US",
"CC BY 2.0",
"https://commons.wikimedia.org/wiki/File:White_beans.jpg"
],
"lait-vegetal": [
"Tiffany Washko",
"CC BY 2.0",
"https://commons.wikimedia.org/wiki/File:Raw_almond_milk.jpg"
],
"lentille-verte": [
"Tiia Monto",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Green_lentils.jpg"
],
"levure": [
"Miansari66",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Baking_Powder.JPG"
],
"mayonnaise": [
"jules",
"CC BY 2.0",
"https://commons.wikimedia.org/wiki/File:Mayonnaise_(1).jpg"
],
"melon": [
"auteur inconnu",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Melon_cantaloupe.jpg"
],
"miel": [
"Scott Bauer, USDA ARS",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Runny_hunny.jpg"
],
"mozzarella": [
"Jon Sullivan",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Mozzarella_cheese.jpg"
],
"muffin-anglais": [
"User:Tanzania",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:English_muffin.jpeg"
],
"pain-mie": [
"Saral Shots",
"CC0",
"https://commons.wikimedia.org/wiki/File:Bread_slices.jpg"
],
"parmesan": [
"Dominik Hundhammer, 2004 \n\n\n\n\n\nPermission is granted to copy",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Kaasmerk_Parmigiano_reggiano_piece.jpg"
],
"petit-pois": [
"Amada44",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Green_pea_pod_8866.jpg"
],
"pistache": [
"Muhammad Mahdi Karim edited by Noodle snacks",
"GFDL 1.2",
"https://commons.wikimedia.org/wiki/File:Pistachio_macro_whitebackground_NS.jpg"
],
"poire": [
"Mleprince",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Pyrus_communis_%27Conference%27_from_Savoie.jpg"
],
"polenta": [
"Popo le Chien",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Polenta_uncooked.jpg"
],
"porc": [
"Garitzko",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Schweinekotelett.jpg"
],
"poulet": [
"YoAmes",
"CC BY-SA 2.0",
"https://commons.wikimedia.org/wiki/File:Chicken_breasts-01.jpg"
],
"reblochon": [
"Zubro",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Reblochon.jpg"
],
"ricotta": [
"it:Lasagnolo9",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Ricotta_fresca.jpg"
],
"riz": [
"Lucy Gull",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:White_rice.jpg"
],
"safran": [
"Fumikas Sagisavas",
"CC0",
"https://commons.wikimedia.org/wiki/File:Dried_saffron.jpg"
],
"sardine": [
"jules",
"CC BY 2.0",
"https://commons.wikimedia.org/wiki/File:Sardines_in_a_can.jpg"
],
"sarrasin": [
"Maria Emmea",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Semi_di_grano_saraceno..jpg"
],
"saucisse": [
"Mariuszjbie",
"CC BY 3.0",
"https://commons.wikimedia.org/wiki/File:Kielbasa3.jpg"
],
"saumon-fume": [
"Touzrimounir",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Smoked_salmon_1.jpg"
],
"skyr": [
"IcelandicProvisions",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Icelandic_Skyr.jpg"
],
"sucre": [
"EstherDje",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Brown_sugar.jpg"
],
"tahini": [
"Chubbychef",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Tahini.jpg"
],
"thon": [
"I would appreciate being notified if you use my work outside",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Tuna_can.jpg"
],
"tomate-coulis": [
"Tabby",
"CC0",
"https://commons.wikimedia.org/wiki/File:Tomato_passata.jpg"
],
"tomate-sechee": [
"Andrew Deacon",
"CC BY 2.0",
"https://commons.wikimedia.org/wiki/File:Sun-dried_tomatoes.jpg"
],
"vinaigre": [
"Susan Slater",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Red_wine_vinegar.jpg"
],
"whey": [
"Tony Webster from Minneapolis, Minnesota, United States",
"CC BY 2.0",
"https://commons.wikimedia.org/wiki/File:Protein_Powder_Mix_(44547187900).jpg"
],
"fruits": [
"Abhijit Tembhekar from Mumbai, India ; Evan-Amos",
"CC BY 2.0 ; CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Red_Apple.jpg"
],
"fruits-rouges": [
"Rlaferla at English Wikipedia ; Benjamint444, edited by Fir0002 ; Tiia Monto",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:PerfectStrawberry.jpg"
],
"amande-poudre": [
"Yun Huang Yong",
"CC BY-SA 2.0",
"https://commons.wikimedia.org/wiki/File:Almond_meal_by_hand.jpg"
],
"aneth": [
"Jeffery Martin",
"CC0",
"https://commons.wikimedia.org/wiki/File:Dill_for_sale.jpg"
],
"artichaut": [
"The original Uploader was Quadell at English Wikipedia",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Artichokes.jpg"
],
"chataigne": [
"Fir0002",
"GFDL 1.2",
"https://commons.wikimedia.org/wiki/File:Chestnuts.jpg"
],
"chou": [
"Selimee",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:White_cabbage.jpg"
],
"citron-confit": [
"Michal Klajban",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Preserved_lemon_in_a_clip_top_jar,_4_years_old.jpg"
],
"jambon-cru": [
"No machine-readable author provided. J.P.Lon~commonswiki ass",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Jam%C3%B3n-serrano.jpg"
],
"legumes": [
"Umar2z",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Assorted_Fresh_Vegetables.jpg"
],
"paprika": [
"auteur inconnu",
"CC BY-SA 1.0",
"https://commons.wikimedia.org/wiki/File:Paprika-spice.jpg"
],
"piquillo": [
"sindändùne -",
"CC BY-SA 2.0",
"https://commons.wikimedia.org/wiki/File:Piquillo_Peppers.jpg"
],
"tomate-pulpe": [
"Unknown authorUnknown author",
"CC0",
"https://commons.wikimedia.org/wiki/File:Tinned_tomatoes.jpg"
],
"truite": [
"Bjørn S. Dissing, Michael E. Nielsen, Bjarne K. Ersbøll, Sti",
"CC BY 2.5",
"https://commons.wikimedia.org/wiki/File:Journal.pone.0019032.g001_trout_filet.png"
],
"fecule": [
"Achiri Bitamsimli",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Corn_flour.jpg"
],
"chapelure": [
"Yvwv",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Breadcrumb.jpg"
],
"amande-puree": [
"Venomarv",
"CC BY 1.0",
"https://commons.wikimedia.org/wiki/File:Barney_butter_Jars.jpg"
],
"bouillon": [
"Rainer Z ...",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Br%C3%BChw%C3%BCrfel-1.jpg"
],
"cajou": [
"Fumikas Sagisavas",
"CC0",
"https://commons.wikimedia.org/wiki/File:Raw_cashew.jpg"
],
"ciboulette": [
"Lydia Jacobs",
"CC0",
"https://commons.wikimedia.org/wiki/File:Chives1.jpg"
],
"coriandre": [
"Kpsudeep",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Bunches_of_coriander_leaves.jpg"
],
"creme": [
"Patafisik",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Cr%C3%A8me_d%27Isigny_2.JPG"
],
"curry": [
"auteur inconnu",
"CC BY-SA 1.0",
"https://commons.wikimedia.org/wiki/File:Curry-spice.jpg"
],
"eau": [
"Jorge Barrios",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Glass_of_Water.JPG"
],
"endive": [
"No machine-readable author provided. Rasbak assumed (based o",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Witlof_en_wortel.jpg"
],
"haricot-vert": [
"Spedona",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Haricots_verts01.jpg"
],
"lardons": [
"Patrice78500",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Lardons.jpg"
],
"pak-choi": [
"Benjwong",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Bokchoy.jpg"
],
"potimarron": [
"さつまやまいもすけ",
"CC0",
"https://commons.wikimedia.org/wiki/File:Red_kuri_squash(Uchiki_kuri_squash).jpg"
],
"sesame": [
"No machine-readable author provided. Ies assumed (based on c",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Sesame-Seeds.jpg"
],
"tofu": [
"fireworks",
"CC0",
"https://commons.wikimedia.org/wiki/File:Tofu_3.jpg"
],
"tomate-concentre": [
"SKopp",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Tomato_paste_on_spoon.jpg"
],
"blette": [
"Camelotrose",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Mangold.jpg"
],
"basilic": [
"Paul Goyette",
"CC BY-SA 2.0",
"https://commons.wikimedia.org/wiki/File:Basil_leaves.jpg"
],
"biscuit": [
"User:Caesura",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Digestive_biscuits.jpg"
],
"confiture": [
"Rita",
"CC0",
"https://commons.wikimedia.org/wiki/File:Apricot_jam.jpg"
],
"fromage-frais": [
"Renee Comet (photographer)",
"Public domain",
"https://commons.wikimedia.org/wiki/File:Philly_cream_cheese.jpg"
],
"nouilles": [
"Tiia Monto",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Rice_noodles.jpg"
],
"pain-complet": [
"stu_spivack",
"CC BY-SA 2.0",
"https://commons.wikimedia.org/wiki/File:Whole_grain_bread.jpg"
],
"pate-tarte": [
"Photographer: Kellen",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:14-crust_rolled.jpg"
],
"romarin": [
"No machine-readable author provided. Nataraja~commonswiki as",
"CC BY-SA 2.5",
"https://commons.wikimedia.org/wiki/File:Romarin.jpg"
],
"roquette": [
"Whut",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Eruca_sativa.jpg"
],
"gnocchi": [
"Marcus90",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Gnocchi.jpg"
],
"cuisse-poulet": [
"gran",
"CC BY 3.0",
"https://commons.wikimedia.org/wiki/File:Raw_chicken_thighs.jpg"
],
"fromage-blanc": [
"Elskeletto",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Magerquark.jpg"
],
"olive-noire": [
"Gphoto",
"CC BY-SA 3.0",
"https://commons.wikimedia.org/wiki/File:Olives_in_bowl.jpg"
],
"poivre": [
"André Karwath aka Aka",
"CC BY-SA 2.5",
"https://commons.wikimedia.org/wiki/File:Black_pepper.jpg"
],
"ail-poudre": [
"Ibu",
"CC0",
"https://commons.wikimedia.org/wiki/File:Knoflookpoeder.jpg"
],
"brick": [
"E4024",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Yufka_(3_yaprak).jpg"
],
"fleur-oranger": [
"Youssefbensaad",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Fechka_d_eau_de_fleurs_d_oranger.jpg"
],
"pruneau": [
"Emőke Dénes",
"CC BY-SA 4.0",
"https://commons.wikimedia.org/wiki/File:Rosales_-_Dried_Prunus_domestica_d.jpg"
]
};
