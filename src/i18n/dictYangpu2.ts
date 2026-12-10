// English translations for data defined in src/data/yangpuParks.ts — Yangpu Park + Fuxing Park.
// Every field missing here falls back to the Chinese original.
import type { PlantEn, ParkEn, BuddyEn } from "./types";

export const plantsEn: Record<string, PlantEn> = {
  // ---------------------------------------------------------------------------
  // Yangpu Park
  // ---------------------------------------------------------------------------
  "yp-camphor": {
    name: "Camphor Tree",
    clues: {
      "yp-camphor-clue-1": "Crumple a leaf between your fingers and a cool, camphor-like scent rises up.",
      "yp-camphor-clue-2": "The bark is cracked into irregular grooves, like pieces of a jigsaw puzzle.",
      "yp-camphor-clue-3": "It grows tall and grand, with a round crown like a big green umbrella.",
    },
    knowledge:
      "The camphor tree is a large evergreen of the laurel family and the city tree of Shanghai. Its whole body carries a camphor fragrance; the leaves alternate along the branch, are oval in shape, with three main veins radiating from just above the base. Its insect-repelling wood has long been used to make furniture and chests.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The camphor tree is Shanghai's city tree — rub a leaf and a cool fragrance lingers on your hand.",
    nextObserve: "Pick a leaf, give it a gentle rub, and see if it smells cool and refreshing.",
    unlockReward: "Unlocked the Camphor Tree's Cool Fragrance badge!",
    detailedIntro:
      "The camphor tree is a grand evergreen of the laurel family and the official city tree of Shanghai. Every part of it gives off a distinctive camphor scent. Its leaves alternate along the twigs, oval in shape, with three veins radiating from just above the leaf base. The crown is neatly rounded like an umbrella and stays green through all four seasons — one of the finest shade trees. The wood holds natural camphor, resisting insects and rot, and has been prized since ancient times for making chests and furniture. Yangpu Park is home to several century-old camphors, their branches so lush they shade the whole sky.",
    habitat:
      "Prefers warm, humid, sunny climates; its roots run deep and it is unfussy about soil, living long and growing quickly.",
    uses:
      "An excellent street and shade tree; its insect-resistant, rot-resistant wood yields camphor and camphor oil for medicine and industry.",
    culturalNote:
      "The camphor is Shanghai's city tree; around Jiangnan, ancient camphors are often kept as village feng-shui trees, standing for shelter and long life.",
  },
  "yp-wisteria": {
    name: "Chinese Wisteria",
    clues: {
      "yp-wisteria-clue-1": "In spring it hangs down clusters of purple flowers, pouring like a waterfall.",
      "yp-wisteria-clue-2": "The old vines twist and coil around the trellis like thick ropes.",
      "yp-wisteria-clue-3": "The leaves are feather-like, like rows of little fans laid side by side.",
    },
    knowledge:
      "Chinese wisteria is a deciduous vine of the legume family, its stems twining leftward. It blooms in April–May with drooping flower clusters of purple or lilac. The leaves are odd-pinnate, with 7–13 leaflets. It is a superb plant for pergolas.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "A wisteria flower cluster can grow up to 30 centimetres long, with dozens of little blossoms on a single strand.",
    nextObserve: "Count how many little flowers open on one strand of wisteria.",
    unlockReward: "Unlocked the Wisteria's Purple Flower Waterfall badge!",
    detailedIntro:
      "Chinese wisteria is a deciduous vine of the legume family. Old vines twine leftward and climb over pergolas until they become corridors of blossom. Each April and May, the flower clusters drape down from the top of the frame — over 30 centimetres long — densely strung with violet-blue blooms like a purple waterfall. The leaves are odd-pinnate with 7–13 neatly arranged leaflets, like feathers. Wisteria is among the most poetic pergola plants of Jiangnan gardens; in late spring the pergola walk in Yangpu Park hangs heavy with it, a truly spectacular sight.",
    habitat:
      "Loves sun and tolerates drought; an adaptable vine, undemanding about soil, happiest climbing a pergola or an old tree.",
    uses:
      "A superb vine for pergolas and flower corridors — its cascading clusters are highly ornamental; the flowers can be eaten or made into wine.",
    culturalNote:
      "Celebrated in Tang and Song poetry, wisteria stands for tender attachment and pure grace, a signature vine of classical Jiangnan gardens.",
  },
  "yp-wintersweet": {
    name: "Wintersweet",
    clues: {
      "yp-wintersweet-clue-1": "It blooms in winter — little yellow flowers hanging on bare branches.",
      "yp-wintersweet-clue-2": "Its scent is fresh and sweet, especially noticeable in the cold air.",
      "yp-wintersweet-clue-3": "The twigs are grey-brown with distinct lenticels, like rows of tiny dots.",
    },
    knowledge:
      "Wintersweet is a deciduous shrub of the calycanthus family. It blooms from December to February with fragrant, waxy yellow flowers, opening before the leaves appear in the coldest months — hence the name. It is unrelated to the plum blossom; the two are only compared because both brave the deep cold.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Wintersweet isn't a plum blossom — the two merely happen to flower in winter; they aren't even relatives.",
    nextObserve: "Smell the wintersweet's scent, then see whether the petals feel as if they were dipped in wax.",
    unlockReward: "Unlocked the Wintersweet's Winter Fragrance badge!",
    detailedIntro:
      "Wintersweet is a deciduous shrub of the calycanthus family, native to China. Though it blooms in the same deep winter as plum blossoms, it belongs to a different family entirely, taking its name simply from its timing. From December to February it flowers before leafing, with waxy yellow petals and a clean, bracing fragrance that stands out sharply in the cold wind. The outer tepals are wax-yellow while the inner ones carry purple streaks, and the petals feel just like wax — its signature touch. In Yangpu Park the wintersweets burst into bloom in midwinter, their subtle scent drifting on the air, a lovely reward for a winter stroll.",
    habitat:
      "Sun-loving and cold-hardy, drought-tolerant but disliking waterlogged soil; happiest in rich, well-drained, slightly acidic earth.",
    uses:
      "A key fragrant shrub of winter, planted alone or in groups in gardens and parks, and also fine material for bonsai and cut flowers.",
    culturalNote:
      "Blooming against the cold, wintersweet is often taken as an emblem of steadfastness; together with plum, bamboo and chrysanthemum it is counted among the “Four Friends of Winter”, long beloved by scholars.",
  },
  "yp-ginkgo": {
    name: "Ginkgo",
    clues: {
      "yp-ginkgo-clue-1": "Its leaf is shaped like a little fan, turning golden in autumn.",
      "yp-ginkgo-clue-2": "The bark is grey-brown with vertical fissures, like an elder's wrinkles.",
      "yp-ginkgo-clue-3": "It is a living fossil that has lived on Earth for hundreds of millions of years.",
    },
    knowledge:
      "Ginkgo is the sole surviving species of its genus and family, a gymnosperm celebrated as a “living fossil”. Its fan-shaped leaves have parallel veins and turn golden in autumn. Trees are male or female, and the seeds are commonly known as ginkgo nuts.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "A ginkgo “leaf” is really many slender lobes joined into one fan shape, like a tiny folding fan.",
    nextObserve: "Come back in autumn and see the ground carpeted with golden fan-shaped leaves.",
    unlockReward: "Unlocked the Ginkgo's Golden Leaf badge!",
    detailedIntro:
      "Ginkgo is one of the oldest seed plants still living, its story reaching back 270 million years. Its fan-shaped leaves turn gold in autumn, making it the emblem tree of Shanghai's fall. Male and female flowers grow on separate trees: males stand tall and straight, while females bear ginkgo nuts in autumn. Planted as a street and park tree, ginkgo lives extraordinarily long and is often given meanings of longevity and quiet strength. In late autumn the ginkgos of Yangpu Park blaze gold, shedding a carpet of leaves like a blanket.",
    habitat:
      "Sun-loving, cold- and drought-hardy, adaptable to many soils; slow-growing but extraordinarily long-lived.",
    uses:
      "An excellent street and garden tree with glorious golden autumn foliage; the seeds (ginkgo nuts) are eaten and used in medicine.",
    culturalNote:
      "Hailed as a “living fossil”, the ginkgo is often planted at ancient temples in China, symbolizing long life and resilience.",
  },
  "yp-osmanthus": {
    name: "Sweet Osmanthus",
    clues: {
      "yp-osmanthus-clue-1": "In autumn you smell its sweet fragrance before you ever spot the tree.",
      "yp-osmanthus-clue-2": "The leaves are firm and leathery, edged with tiny prickly teeth.",
      "yp-osmanthus-clue-3": "The flowers are tiny — golden or pale yellow — hiding among the leaves.",
    },
    knowledge:
      "Sweet osmanthus is an evergreen tree of the olive family, native to China. Its leathery, oval leaves are usually toothed at the edge. It blooms in September–October, the tiny flowers clustered in the leaf axils and intensely fragrant. Cultivars include golden, silver, orange, and four-seasons osmanthus.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Osmanthus flowers are tiny as grains of rice, yet their scent drifts dozens of metres — a fragrance you can't see.",
    nextObserve: "Lean in and breathe in — is it really that sweet? Then see if you can find where the little golden flowers hide.",
    unlockReward: "Unlocked the Osmanthus's Sweet Sachet badge!",
    detailedIntro:
      "One of China's ten traditional famous flowers, sweet osmanthus has been cultivated for more than 2,500 years. Its flowers are small as grains of rice but richly fragrant, filling the whole garden when autumn comes. It falls into four main groups — golden, silver, orange, and four-seasons osmanthus — with colours ranging from pale yellow to orange-red. Beyond its beauty, the flowers flavour osmanthus cakes, wine, and tea, and are dearly loved. In Yangpu Park the trees are scattered throughout, and an autumn walk means walking in fragrance.",
    habitat:
      "Prefers warm, humid, sunny spots and tolerates light shade; needs well-drained, slightly acidic soil.",
    uses:
      "A prized fragrant tree: its flowers scent teas, wines, and pastries, and it is also a fine garden and street tree.",
    culturalNote:
      "Long cultivated in China, the osmanthus appears in the old image of “plucking osmanthus in the Moon Palace” as a metaphor for success in the imperial exams — a symbol of honour and good fortune.",
  },
  "yp-crape-myrtle": {
    name: "Crape Myrtle",
    clues: {
      "yp-crape-myrtle-clue-1": "In summer it opens crinkled pink-purple little flowers, one cluster after another.",
      "yp-crape-myrtle-clue-2": "The bark is silky smooth, as if peeled away, and feels cool to the touch.",
      "yp-crape-myrtle-clue-3": "It blooms for ages — a whole summer long — which is why it's also called the “hundred-day red”.",
    },
    knowledge:
      "Crape myrtle is a deciduous shrub or small tree of the loosestrife family. Its bark is smooth; its rose-pink or pink flowers have crinkled petals. Blooming from June to September — over a hundred days — it is also called the “hundred-day red”. The trunk is so smooth that a light scratch makes the whole tree quiver, earning it the nickname “ticklish tree”.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The crape myrtle's trunk is so smooth that one light scratch sets the whole tree trembling — hence the nickname “ticklish tree”.",
    nextObserve: "Give its trunk a gentle scratch and see whether the tree turns out to be “ticklish”.",
    unlockReward: "Unlocked the Crape Myrtle's Hundred-Day Red badge!",
    detailedIntro:
      "Crape myrtle is a deciduous shrub or small tree of the loosestrife family, native to China. Its bark is smooth and grey-white, its flowers ranging from rose-red to pink-purple, the crinkled petal edges like little ruffles. Blooming from June through September — more than a hundred days — it is also called the “hundred-day red”. Most delightful of all: scratch its smooth trunk lightly and the whole tree quivers, so children call it the “ticklish tree”. In Yangpu Park crape myrtles flower on and on through summer and autumn, a lovely destination on a summer day.",
    habitat:
      "Likes warmth, humidity and full sun; tolerates drought and cold, is unfussy about soil, and will grow in light shade.",
    uses:
      "A superb summer bloomer with a long season and vivid colour, widely planted in gardens, along roads, and in parks; also good material for bonsai.",
    culturalNote:
      "A famous garden flower since ancient times, praised in Tang and Song verse — the name “hundred-day red” tells of its precious, enduring bloom.",
  },
  "yp-crabapple": {
    name: "Chinese Flowering Crabapple",
    clues: {
      "yp-crabapple-clue-1": "In spring it opens clusters of pink flowers shaped like little wine cups.",
      "yp-crabapple-clue-2": "The leaves are oval with fine serrated edges; young leaves often blush red.",
      "yp-crabapple-clue-3": "After the flowers fade, tiny fruits appear and turn red in autumn.",
    },
    knowledge:
      "The Chinese flowering crabapple is a small deciduous tree of the rose family. It blooms in April–May, pink or white flowers appearing together with the young leaves. The nearly round fruits ripen in autumn. One of the great spring flowering trees, famous in gardens since ancient times.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The flowers and leaves often emerge together, blossoms peeking out between the leaves like shy children.",
    nextObserve: "See whether the crabapple flowers are soft pink, then look for tiny fruits hiding among the leaves.",
    unlockReward: "Unlocked the Crabapple's Pink Blossom Cup badge!",
    detailedIntro:
      "The Chinese flowering crabapple is a small deciduous tree of the rose family, native to China with a long history of cultivation. From April to May its pink or white flowers open side by side with the young leaves, clustered on the branches, tender and lovely. After flowering come small, nearly round fruits that turn red and gold in autumn — good to look at and to taste. Celebrated since ancient times as a “fairy among flowers”, it is traditionally planted with magnolia and peony to wish “wealth in a jade hall”. In spring Yangpu Park's crabapples are laden with blossom, a highlight of the season.",
    habitat:
      "Loves full sun; hardy in cold and drought, happiest in rich, well-drained soil, and very adaptable.",
    uses:
      "A key spring flowering tree with delicate, vivid blossom for gardens and parks; the fruit can be made into preserves.",
    culturalNote:
      "A celebrated garden flower since antiquity — the tale of the “spring slumber of the crabapple” comes from Emperor Xuanzong of Tang — it stands for delicate beauty.",
  },
  "yp-camellia": {
    name: "Camellia",
    clues: {
      "yp-camellia-clue-1": "The leaves are thick and glossy, edged with small teeth, green all year round.",
      "yp-camellia-clue-2": "In winter it opens deep red flowers, petal upon petal, like little bowls.",
      "yp-camellia-clue-3": "The bark is smooth and grey-white, the young twigs green.",
    },
    knowledge:
      "Camellia is an evergreen shrub or small tree of the tea family. Its leathery leaves are deep green and glossy. Blooming from November to April in red, white, and pink, the double-flowered varieties stack petal upon petal. One of China's ten traditional famous flowers.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Camellias bloom merrily right through winter — true “cold-season champions”.",
    nextObserve: "Count how many layers of petals a camellia has — does it look like a stacked little bowl?",
    unlockReward: "Unlocked the Camellia's Winter Red Bowl badge!",
    detailedIntro:
      "Camellia is an evergreen shrub or small tree of the tea family, native to China with a long history of cultivation. The leathery leaves are deep green and glossy with finely toothed edges. Its flowering season is remarkably long, from November into April, in red, white, pink and bicolours; double varieties pile petal upon petal into full, rounded blooms. One of China's ten traditional famous flowers, it is praised as a “treasure among flowers”. In Yangpu Park camellias dot the greenery with red through winter and early spring — an important sight of the cold season.",
    habitat:
      "Prefers warm, humid climates and partial shade; needs rich, well-drained, slightly acidic soil, and dislikes hard frost and scorching sun.",
    uses:
      "A major winter and spring flowering plant for gardens and parks; the flowers are used in medicine and the seeds yield oil.",
    culturalNote:
      "One of China's ten traditional famous flowers, treasured since ancient times as a jewel among blooms, standing for resilience and proud spirit.",
  },
  "yp-plum": {
    name: "Plum Blossom",
    clues: {
      "yp-plum-clue-1": "In winter its bare branches fill with small pink-white blossoms carrying a faint sweet scent.",
      "yp-plum-clue-2": "The bark is blackish-brown with vertical cracks; the young twigs are greenish.",
      "yp-plum-clue-3": "Flowers come first and leaves later; when the blooms fade, round little plums form.",
    },
    knowledge:
      "The plum blossom is a small deciduous tree of the rose family. Flowering from December to March before the leaves, in white, pink, or red with a light fragrance. The nearly round fruits turn yellow when ripe. A famous traditional flower of China, honoured as one of the “Three Friends of Winter”.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Plum blossoms don't fear the cold — the colder it gets, the more they bloom. The ancients wrote that it “blooms alone against the frost”.",
    nextObserve: "Lean close to smell a plum blossom and count how many petals it has.",
    unlockReward: "Unlocked the Plum Blossom's Brave-in-the-Cold badge!",
    detailedIntro:
      "The plum blossom is a small deciduous tree of the rose family, native to China and cultivated for over three thousand years. It flowers from December to March, blooming before leafing, singly or in clusters — white, pink, and red, five petals to a flower, with a delicate fragrance. After the blossoms fade come round stone fruits that ripen yellow: the plum. First among China's traditional flowers, it stands with pine and bamboo as one of the “Three Friends of Winter”, a symbol of unyielding strength and proud grace. In Yangpu Park the plums open in winter and early spring, subtle scent drifting — a treasured winter view.",
    habitat:
      "Prefers warmth yet is strongly cold-hardy; loves full sun and rich, well-drained soil; long-lived.",
    uses:
      "A key winter and spring flowering plant for gardens and parks; the fruit is eaten, made into preserves, and used in medicine.",
    culturalNote:
      "Among the most important flowers of Chinese culture, one of the “Three Friends of Winter”, symbolizing endurance and purity.",
  },
  "yp-southern-magnolia": {
    name: "Southern Magnolia",
    clues: {
      "yp-southern-magnolia-clue-1": "The leaves are big and thick, glossy green on top, with rusty fuzz beneath.",
      "yp-southern-magnolia-clue-2": "In summer it opens huge white flowers like lotus blossoms, richly scented.",
      "yp-southern-magnolia-clue-3": "The tree stands tall and upright, evergreen — one of the park's giants.",
    },
    knowledge:
      "The southern magnolia is a large evergreen tree of the magnolia family. Its leathery leaves are deep green and glossy above, densely covered with rusty hair beneath. Flowering May–July with huge, lotus-like white blooms of strong fragrance. Native to North America and widely grown in China.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Southern magnolia flowers are as big as little lotus blossoms — hence its other name, the “lotus magnolia”.",
    nextObserve: "Feel the underside of a leaf — is it soft and fuzzy?",
    unlockReward: "Unlocked the Southern Magnolia's Lotus-Scent Giant Leaf badge!",
    detailedIntro:
      "The southern magnolia is a large evergreen of the magnolia family, native to the southeast of North America and widely planted in China. Tall and stately, it stays green all year. The leathery leaves are deep green and glossy above, densely felted with rusty hair beneath that you can feel with a fingertip. From May to July it bears enormous lotus-like flowers of thick, creamy-white petals with a rich perfume — hence the name “lotus magnolia”. After flowering come cone-like aggregate fruits, something like little pinecones. In Yangpu Park the southern magnolias stand grand and tall, the whole tree white in early summer, fragrance carrying far.",
    habitat:
      "Prefers warm, humid climates and full sun with light shade tolerance; likes rich, well-drained soil and strongly resists pollution.",
    uses:
      "A fine evergreen street and garden tree with huge fragrant flowers; the leaves are used in medicine, and its majestic form carries both ornamental and ecological value.",
    culturalNote:
      "Native to North America and widely grown since its introduction to China, it earned the name “lotus magnolia” for its lotus-like flowers.",
  },
  "yp-willow": {
    name: "Weeping Willow",
    clues: {
      "yp-willow-clue-1": "The leaves are long and slender like little green eyebrows, fluttering at the slightest breeze.",
      "yp-willow-clue-2": "The bark is grey-brown with vertical fissures, turning rough on old trees.",
      "yp-willow-clue-3": "The branches bend softly downward like a green waterfall, growing by the water.",
    },
    knowledge:
      "The weeping willow is a deciduous tree of the willow family. Its slender branches droop gracefully; the lance-shaped leaves have fine serrated edges. Flowering March–April before leafing. It loves moist ground, usually growing along rivers and lakeshores — the soft, graceful branches are its hallmark.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Weeping willow branches can reach all the way to the ground, swaying like a beaded green curtain in the wind.",
    nextObserve: "See whether the willow branches really do hang down, and feel how long and slender the leaves are.",
    unlockReward: "Unlocked the Weeping Willow's Green Curtain Waterfall badge!",
    detailedIntro:
      "The weeping willow is a deciduous tree of the willow family, native to China and central to waterside gardens since ancient times. Its slender, supple branches bow naturally downward and sway with the wind. The lance-shaped leaves have fine serrated edges in tender new green. Flowering March–April before leafing, it loves moist ground, usually standing on riverbanks and lakeshores where its roots hold the soil and shelter the bank. In Yangpu Park the willows lean over the water, fresh green like mist in spring — the classic scene of a Jiangnan waterside garden.",
    habitat:
      "Loves wet ground and tolerates flooding, usually along riverbanks and lakeshores; fast-growing, adaptable, and sun-loving.",
    uses:
      "An important waterside tree whose graceful branches grace garden water features; the wood is useful and the bark medicinal.",
    culturalNote:
      "A beloved image in poetry since ancient times — “jade-adorned, a tall tree; ten thousand ribbons of green silk hanging down” — it stands for tenderness and the arrival of spring.",
  },

  // ---------------------------------------------------------------------------
  // Fuxing Island Park
  // ---------------------------------------------------------------------------
  "fp-willow": {
    name: "Willow",
    clues: {
      "fp-willow-clue-1": "The leaves are long and slender, like little green eyebrows.",
      "fp-willow-clue-2": "The branches bend down softly, and in the wind it looks as if the tree is combing its braids.",
      "fp-willow-clue-3": "The bark is grey-brown with shallow cracks.",
    },
    knowledge:
      "The willow is a deciduous tree of the willow family. Its slender branches droop; the leaves are strap-like lances. It flowers March–April before leafing, in soft catkins. Loving moist ground, it typically grows by rivers — the classic waterside tree.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Stick a willow branch in water and it will grow roots and sprout — its life force is astonishingly strong.",
    nextObserve: "See whether the branch tips really dip toward the water — almost as if the tree were looking in a mirror.",
    unlockReward: "Unlocked the Willow's Hanging Ribbons badge!",
    detailedIntro:
      "The willow is a deciduous tree of the willow family, its long soft branches bowing naturally downward, its strap-like leaves tapering to slender points — the most representative waterside tree of the Jiangnan water towns. Flowering March to April before leafing, its catkins sway in the early-spring breeze. Loving moist ground, it usually stands by rivers and lakes, branches trailing on the water, reflections doubling the charm — a classic element of garden scenery since ancient times. Fuxing Island Park is nearly surrounded by water, and willows shade the riverbank, the perfect place to watch them mirrored in the current.",
    habitat:
      "Loves wet ground and tolerates flooding, usually on riverbanks and lakeshores; undemanding about soil, fast-growing but shorter-lived.",
    uses:
      "A key waterside and bank-stabilizing tree; branches can be woven into baskets, bark used in medicine, and it remains a classic of garden scenery.",
    culturalNote:
      "“When I set out long ago, the willows swayed softly” — the willow appears in the Book of Songs; since “willow” (liu) sounds like “stay”, it has long been the parting gift of farewell.",
  },
  "fp-oleander": {
    name: "Oleander",
    clues: {
      "fp-oleander-clue-1": "In summer it opens pink little flowers like tiny trumpets.",
      "fp-oleander-clue-2": "The leaves are long and narrow, like willow leaves but tougher.",
      "fp-oleander-clue-3": "It's remarkable — it shrugs off harmful gases — but the whole plant is poisonous, so don't touch it.",
    },
    knowledge:
      "Oleander is an evergreen shrub of the dogbane family. Its leathery leaves are strap-shaped lances. Flowering June–October in red or pinkish-white, single or double. The whole plant contains cardiac glycosides and is highly toxic, yet it resists pollution extraordinarily well, making it a superb greening tree for industrial areas.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Though every part of oleander is toxic, its leaves absorb harmful gases — a natural “air purifier” for the city.",
    nextObserve: "Count the petals on one oleander flower — is it five?",
    unlockReward: "Unlocked the Oleander's Pink Trumpet badge!",
    detailedIntro:
      "Oleander is an evergreen shrub of the dogbane family, native to the Mediterranean. The leathery leaves are strap-shaped lances, willow-like but thicker and firmer. From June to October the branches crown with pink or white flowers, single or double, like little trumpets gathered at the tips. The whole plant contains cardiac glycosides and is severely toxic, yet it withstands pollution and dust exceptionally well, absorbing gases such as sulfur dioxide — a first choice for greening industrial zones and roadsides. Along the river in Fuxing Island Park oleanders grow in sweeps, flowering on through summer and autumn, their blossoms reflected in the water.",
    habitat:
      "Prefers warmth, humidity and full sun; tolerates both drought and wetness, strongly resists pollution, and is undemanding about soil.",
    uses:
      "A superb pollution-fighting greening tree for industrial sites, roads, and watersides; the whole plant is medicinal but toxic and must be used with great care.",
    culturalNote:
      "Named for leaves like bamboo and flowers like peach, oleander is beautiful but poisonous, often read as “beauty with danger”.",
  },
  "fp-reed": {
    name: "Common Reed",
    clues: {
      "fp-reed-clue-1": "The leaves are long and narrow, like ribbons of green silk.",
      "fp-reed-clue-2": "In autumn fluffy flower plumes rise from the tops, swaying at every breeze.",
      "fp-reed-clue-3": "The stems are hollow and jointed, like little bamboo.",
    },
    knowledge:
      "The common reed is a tall perennial grass of the grass family, usually found in wet places by water. Its stems stand upright, hollow and jointed; the leaf sheaths clasp the stem, blades strap-like. A feathery plume-like flower head crowns the stem, turning grey-white when ripe in autumn. Its vigorous rhizomes hold soil and protect banks.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Reed stems are hollow, and the wind makes them rustle like nature's little wind chimes.",
    nextObserve: "Listen to the wind passing through the reeds — can you hear it rustle?",
    unlockReward: "Unlocked the Reed's Fluffy Wind-Chime badge!",
    detailedIntro:
      "The common reed is a tall perennial grass that grows in sweeps along lakes, riverbanks, and wetland edges. Its stems stand straight and hollow, clearly jointed, reaching two to three metres. The strap-like leaves have sharp edges; in autumn a great plume-like flower head opens at the top, turning grey-white and rolling like waves in the wind. With strong rhizomes, reeds hold soil, shelter banks, and clean the water, and they offer vital habitat for waterbirds. Fuxing Island Park is ringed by water, its banks thick with reeds — a superb place to watch waterside life.",
    habitat:
      "A typical wetland plant that loves wet ground, usually by lakeshores, riverbanks, and marshes; its strong rhizomes spread quickly.",
    uses:
      "Used to restore wetlands and protect banks; stems can be woven into mats and made into paper, plumes into brooms, and it is vital habitat for waterbirds.",
    culturalNote:
      "“The reeds are thick and grey, white dew turns to frost” — the reed has entered poetry since ancient times, a classic image of longing and wistfulness in the Book of Songs.",
  },
  "fp-metasequoia": {
    name: "Dawn Redwood",
    clues: {
      "fp-metasequoia-clue-1": "The leaves are fine and delicate, like rows of tiny feathers pressed against the twigs.",
      "fp-metasequoia-clue-2": "The trunk is straight, the bark reddish-brown, peeling off in strips.",
      "fp-metasequoia-clue-3": "It loves to grow by water, its leaves turning a beautiful rust-red in autumn.",
    },
    knowledge:
      "The dawn redwood is a deciduous conifer of the cypress family, a relict species found only in China and hailed as a “living fossil”. Its opposite, flat, strap-like leaves turn reddish-brown in autumn. Loving moist ground, it usually grows by water. Rediscovered in China in 1941, it sent shockwaves through the botanical world.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The dawn redwood was once known only from fossils — then living trees were found in China, delighting the whole world.",
    nextObserve: "See whether its leaves sit opposite one another, tidy as the teeth of a little comb.",
    unlockReward: "Unlocked the Dawn Redwood's Feather-Leaf badge!",
    detailedIntro:
      "The dawn redwood is a deciduous conifer of the cypress family, a relict found only in China and celebrated as a “living fossil”. For a time it was known only from the fossil record, until living trees were rediscovered in 1941 in Wanxian, Sichuan — news that stunned botanists worldwide. Its opposite, flat, strap-like leaves turn a brilliant rust-red in autumn. Loving wet ground, dawn redwoods are often planted in groves for a grand, airy scene. At Fuxing Island Park, ringed by water, they stand at the water's edge, red autumn leaves mirrored in the current.",
    habitat:
      "Prefers warmth and moisture, tolerates wet ground, usually by rivers and streams; happiest in deep, rich, slightly acidic soil.",
    uses:
      "A superb waterside and landscape tree with splendid russet autumn foliage; also a precious relict species of great scientific value.",
    culturalNote:
      "Hailed as the plant kingdom's “living fossil”, the dawn redwood is one of China's great botanical discoveries and has been given abroad as a state gift, a symbol of friendship and rarity.",
  },
  "fp-cherry": {
    name: "Cherry Blossom",
    clues: {
      "fp-cherry-clue-1": "In spring it opens pink-white little flowers in clusters like clouds.",
      "fp-cherry-clue-2": "The leaves have finely serrated edges, shaped like little ovals.",
      "fp-cherry-clue-3": "At a breath of wind the petals drift down like pink snow.",
    },
    knowledge:
      "The cherry blossom is a deciduous tree of the rose family, its flowering season brief, usually in full swing in March–April. Flowers are single or double, from white to deep pink. A small notch at the tip of each petal is one of its identifying marks.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Each cherry petal has a tiny notch at its tip, as if someone had taken a small bite — the blossom's little secret.",
    nextObserve: "Count the petals on one cherry blossom — most have five.",
    unlockReward: "Unlocked the Cherry Blossom's Pink Petal badge!",
    detailedIntro:
      "The cherry blossom is a deciduous tree of the rose family, its season brief and brilliant, usually opening fully in March and April. Flowers come single or double, from pure white to deep pink, each petal notched at the tip — a key to telling cherries apart. In full bloom the whole tree clouds over with blossom, petals swirling down in the breeze like a romantic flower-rain. The cherries of Fuxing Island Park open beside the water in spring, blossoms doubled in the current — one of the loveliest places on the island to admire them.",
    habitat:
      "Loves sunny, warm, humid conditions and needs well-drained, slightly acidic soil.",
    uses:
      "A major spring flowering tree, often planted in sweeps for seas of blossom, and a first choice for city parks and waterside greenery.",
    culturalNote:
      "The cherry blossom stands for spring and beauty; its brief season carries a wistful reminder to cherish it, and blossom-viewing is a beloved spring custom.",
  },
  "fp-jasmine": {
    name: "Winter Jasmine",
    clues: {
      "fp-jasmine-clue-1": "In earliest spring the branches fill with little yellow flowers like strings of tiny golden trumpets.",
      "fp-jasmine-clue-2": "Flowers open first and leaves come later, so the branches are bare when it blooms.",
      "fp-jasmine-clue-3": "The branches are slender and long, green, arching gently downward.",
    },
    knowledge:
      "Winter jasmine is a deciduous shrub of the olive family. Blooming February–March before leafing, with yellow flowers single in the leaf axils. Its slender branches arch downward. Because it opens in earliest spring it is named “welcoming spring” — one of the first plants to flower in the season.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Winter jasmine is one of the first flowers of spring — when it blooms, you know spring has truly arrived.",
    nextObserve: "See whether its branches are green and whether the flowers look like little trumpets.",
    unlockReward: "Unlocked the Winter Jasmine's Golden Little Trumpet badge!",
    detailedIntro:
      "Winter jasmine is a deciduous shrub of the olive family, native to China. Its slender branches arch gracefully downward in fresh green. Flowering February to March before leafing, with yellow blossoms single in the leaf axils shaped like little trumpets, it is among the first plants to bloom in spring — hence its name, “welcoming spring”. When it flowers the branches are still bare, gold blossoms strung thick along them, announcing the season's return. Beside the water in Fuxing Island Park, winter jasmine opens earliest of all, gold reflected in the water — a perfect place to go looking for spring.",
    habitat:
      "Prefers warmth, humidity and sun; hardy in cold and drought, undemanding about soil, and highly adaptable.",
    uses:
      "A key early-spring flowering shrub for slopes, roadsides, and watersides; its drooping branches also make it fine bonsai material.",
    culturalNote:
      "Named for being first to open in early spring, it stands for the earth's return to spring and the awakening of all things, and is dearly loved.",
  },
  "fp-acorus": {
    name: "Sweet Flag",
    clues: {
      "fp-acorus-clue-1": "The leaves are flat and long, like green swords standing upright at the water's edge.",
      "fp-acorus-clue-2": "It grows at the water's edge or in shallow water, its rootstalk creeping sideways through the mud.",
      "fp-acorus-clue-3": "Rub a leaf and a special clean fragrance rises up.",
    },
    knowledge:
      "Sweet flag is a perennial wetland herb of the arum family. Its sword-shaped leaves show a clear midrib and smell fragrant when crushed. The flower spike is cylindrical. Usually found in wet ground by water, its rootstalk creeping sideways. In traditional Chinese culture it is counted among the “Four Elegant Plants”.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "At the Dragon Boat Festival people hang sweet flag and mugwort on their doors — said to ward off evil and insects.",
    nextObserve: "Give a leaf a gentle rub and breathe in — is there a clean fragrance?",
    unlockReward: "Unlocked the Sweet Flag's Green Sword by the Water badge!",
    detailedIntro:
      "Sweet flag is a perennial wetland herb of the arum family, growing in sweeps at the water's edge, in marshes, and in shallow water. Its sword-shaped leaves with their clear midribs stand tall and straight, releasing a clean scent when crushed. The cylindrical, yellow-green flower spike rises above the leaves, and the rootstalk creeps sideways, anchoring soil and sheltering banks. One of the “Four Elegant Plants” of traditional Chinese culture, sweet flag is hung beside mugwort on doorframes at the Dragon Boat Festival to ward off ill fortune. At Fuxing Island Park the water edges are thick with it — a fine place to observe waterside plants.",
    habitat:
      "A typical wetland plant loving wet ground, usually on riverbanks, lakeshores, and in marshes and shallow water; its rootstalk creeps and spreads quickly.",
    uses:
      "Used to restore wetlands and protect banks; the rootstalk is medicinal and the leaves lend scent — an important plant of Dragon Boat Festival customs.",
    culturalNote:
      "One of the traditional “Four Elegant Plants”, sweet flag is hung above doorways at the Dragon Boat Festival to ward off evil and illness — an important plant of folk custom.",
  },
  "fx-crape-myrtle": {
    name: "Crape Myrtle",
    clues: {
      "fx-crape-myrtle-clue-1": "The bark is smooth like a slide to the touch; old skin peels away to reveal fresh bark beneath.",
      "fx-crape-myrtle-clue-2": "In summer it opens great tufts of magenta flowers, the petals crinkled.",
      "fx-crape-myrtle-clue-3": "Scratch the trunk gently and the little leaves up top begin to tremble — hence the nickname “ticklish tree”.",
    },
    knowledge:
      "Crape myrtle is a deciduous shrub or small tree of the loosestrife family. The bark is smooth and the leaves grow opposite one another. Blooming July–September in magenta, pink, and white, the petals crinkled like ruffles. With such smooth bark, a light scratch on the trunk sets the twigs trembling — hence the nickname “ticklish tree”.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The crape myrtle is also called the “ticklish tree” — scratch its trunk and the leaves shiver!",
    nextObserve: "Try scratching the crape myrtle's trunk gently — do the leaves tremble?",
    unlockReward: "Unlocked the Crape Myrtle's Ticklish Crinkle Flower badge!",
    detailedIntro:
      "Crape myrtle is a deciduous shrub or small tree of the loosestrife family, native to China with a long history in cultivation. Its smooth bark peels away naturally each year as new bark takes its place. The leaves grow opposite, oval. From July to September the branch tips carry panicles of magenta, pink, and white flowers, petals crinkled like ruffles around long, slender stamens. Because the bark is so smooth, a light scratch on the trunk makes the whole tree quiver — the beloved “ticklish tree”. Blooming a hundred days or more, it is also called the “hundred-day red”. In Fuxing Island Park the crape myrtles flower on through summer and autumn, a fine tree for summer blossom.",
    habitat:
      "Sun-loving and hardy in cold and drought, unfussy about soil and happy to be pruned; very adaptable, though a slow grower.",
    uses:
      "An excellent summer and autumn bloomer for gardens and parks; the hard wood makes small implements, and root and leaf are medicinal.",
    culturalNote:
      "Long cultivated in China and called the “hundred-day red” for its hundred-day bloom, it is often praised in Tang and Song poetry.",
  },
  "fx-pomegranate": {
    name: "Pomegranate",
    clues: {
      "fx-pomegranate-clue-1": "In summer it opens bright red flowers like little trumpets, petals all crinkled.",
      "fx-pomegranate-clue-2": "After the flowers fade, round fruits form; in autumn the skin cracks open to reveal ruby seeds.",
      "fx-pomegranate-clue-3": "The leaves are small and narrow ovals, growing opposite one another along the branch.",
    },
    knowledge:
      "The pomegranate is a deciduous shrub or small tree of the loosestrife family. Leaves grow opposite, narrow ovals. Flowering May–July with red, bell-shaped flowers of crinkled petals. The nearly round fruit ripens in autumn, the skin splitting to reveal red, juicy seeds. Native to Central Asia with a long cultivation history in China.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Inside a pomegranate hide seeds like little rubies — each gleaming jewel is a single tiny seed.",
    nextObserve: "See whether the pomegranate flowers are trumpet-red, then look for little round fruits.",
    unlockReward: "Unlocked the Pomegranate's Ruby Fruit badge!",
    detailedIntro:
      "The pomegranate is a deciduous shrub or small tree of the loosestrife family, native to Central Asia and grown in China for more than two thousand years. The opposite leaves are narrow ovals, the new ones tender red. From May to July it bears red or orange-red, bell-shaped flowers with crinkled, ruffle-edged petals. After flowering come nearly round fruits that ripen in autumn, the yellow-red skin splitting naturally to show gleaming, juicy red seeds — good to eat. In traditional Chinese culture the pomegranate stands for a plentiful, blessed family. In Fuxing Island Park its summer flowers blaze and autumn fruit hangs heavy, a pleasure in both seasons.",
    habitat:
      "Prefers warmth and full sun and tolerates drought; happiest in rich, well-drained soil; adaptable and long-lived.",
    uses:
      "A fine tree valued for both flower and fruit in gardens and parks; the fruit is eaten, and peel and root bark are medicinal.",
    culturalNote:
      "In China the pomegranate symbolizes many children and good fortune; the image of “a pomegranate bursting with a hundred seeds” is a classic lucky motif in poetry and painting.",
  },
  "fx-water-lily": {
    name: "Water Lily",
    clues: {
      "fx-water-lily-clue-1": "The round leaves float on the water like little green plates.",
      "fx-water-lily-clue-2": "The flowers float on the surface, opening by day and closing at night, as if sleeping.",
      "fx-water-lily-clue-3": "The whole plant lives in the water, roots anchored in the mud at the bottom of the pond.",
    },
    knowledge:
      "The water lily is a perennial aquatic herb of the water-lily family. Its round leaves float on the surface, notched at the base. The flowers float too, opening by day and closing at night, in white, pink, yellow, and red. The rootstalk lives in the mud below. A celebrated ornamental water plant.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Water lilies really do “sleep” — the flowers open by day and fold their petals shut at night.",
    nextObserve: "Visit in the daytime to see them open, then come back at night to see whether they've closed.",
    unlockReward: "Unlocked the Water Lily's Floating Dream badge!",
    detailedIntro:
      "The water lily is a perennial aquatic herb of the water-lily family, found across temperate and tropical regions. Its nearly round leaves float on the surface, deep green with a V-shaped notch at the base. The flowers hover just above the water, opening by day and closing at night, in white, pink, yellow, red, and purple, petals arranged in many layers. The stout rootstalk anchors in the mud below. A famous ornamental water plant, it is graced with the name “goddess of the water”. In the pond of Fuxing Island Park the water lilies open through summer and autumn, green leaves riding the ripples and red flowers mirrored — a lovely place to watch water plants.",
    habitat:
      "A typical aquatic plant of shallow ponds and lakes, rootstalk in the mud; loves full sun and still water.",
    uses:
      "A major ornamental water plant for water gardens and ponds; the rootstalk is edible and the flowers yield perfume.",
    culturalNote:
      "Loved in both Eastern and Western culture — Monet's water lily paintings are world-famous — it is graced as the “goddess of the water”.",
  },
  "fx-hydrangea": {
    name: "Bigleaf Hydrangea",
    clues: {
      "fx-hydrangea-clue-1": "One great ball of flowers, the florets packed side by side, in blues and pinks.",
      "fx-hydrangea-clue-2": "The leaves are big with serrated edges, growing opposite one another on the branch.",
      "fx-hydrangea-clue-3": "The flower colour shifts — some blue, some pink — depending on how acid or sweet the soil is.",
    },
    knowledge:
      "Bigleaf hydrangea is a deciduous shrub of the hydrangea family. Its opposite leaves are large and thick. Flowering June–August in round heads made of many small florets. Colour follows soil acidity: acid soil turns blue, alkaline turns pink. A superb summer flowering plant.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Hydrangea colours work like magic: acid soil turns them blue, alkaline soil turns them pink — a natural acid test.",
    nextObserve: "See whether the hydrangea balls are blue and pink, then count how many florets one ball holds.",
    unlockReward: "Unlocked the Hydrangea's Colour-Changing Flower Ball badge!",
    detailedIntro:
      "Bigleaf hydrangea is a deciduous shrub of the hydrangea family, also called the mophead hydrangea, native to China and Japan. The opposite leaves are large and thick, oval. From June to August the branch tips carry great round heads — dense crowds of little florets in blue, purple, pink, and white. Most remarkable of all, the colour follows the soil: acid soil leans blue, alkaline leans pink, a natural acid-alkali indicator. It is a signature summer flower. In Fuxing Island Park the hydrangeas open in early summer, branches heavy with flower balls weaving blue and pink — a lovely summer sight.",
    habitat:
      "Prefers warm, partly shaded spots and dislikes harsh sun; loves rich, well-drained acid soil, which colours the flowers.",
    uses:
      "A superb summer flowering plant for gardens and parks; fine in pots and as cut flowers too.",
    culturalNote:
      "Long cultivated in China and named for flowers like embroidered balls, the “Eight Immortals” name carries the wish of blossom gathered thick and splendid.",
  },
};

export const parksEn: Record<string, ParkEn> = {
  "yangpu-park": {
    name: "Yangpu Park",
    district: "Yangpu District",
    intro:
      "Yangpu Park sits along Shuangyang Road, one of Yangpu District's long-cherished all-round parks. Century-old camphors cast deep shade, wisteria pours down like a waterfall in late spring, and wintersweet blooms boldly in the depths of winter — every season keeps its own scenery.",
    dataSource: "Demo data; plant locations are illustrative, not verified by field investigation",
  },
  "fuxing-park": {
    name: "Fuxing Island Park",
    district: "Yangpu District",
    intro:
      "Fuxing Island Park lies on Fuxing Island in the Huangpu River — one of Shanghai's rare island parks. Weeping willows mirror in the water, oleanders bloom on through summer and autumn, and reeds grow thick along the banks: a quiet corner for watching waterside life.",
    dataSource: "Demo data; plant locations are illustrative, not verified by field investigation",
  },
};

export const buddiesEn: Record<string, BuddyEn> = {
  "yp-buddy-xiangxiang": {
    name: "Xiangxiang",
    intro:
      "A drifting wisp of fragrance who loves nothing more than scattering scent everywhere when the wintersweet and wisteria are in bloom.",
  },
  "fp-buddy-daodao": {
    name: "Daodao",
    intro:
      "A little water-drop spirit who bubbled up from the Huangpu River, living in the reeds at the edge of Fuxing Island and happily riding the tide back and forth.",
  },
};
