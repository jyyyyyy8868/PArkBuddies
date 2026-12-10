// English translations for data defined in src/data/yangpuParks.ts — Gongqing Forest Park + Huangxing Park.
// Every field missing here falls back to the Chinese original.
import type { PlantEn, ParkEn, BuddyEn } from "./types";

export const plantsEn: Record<string, PlantEn> = {
  "gp-metasequoia": {
    name: "Dawn Redwood",
    clues: {
      "gp-metasequoia-clue-1": "Its leaves are fine and delicate, like rows of tiny feathers pressed against the branches.",
      "gp-metasequoia-clue-2": "The trunk stands straight and tall, with reddish-brown bark that peels off in thin strips.",
      "gp-metasequoia-clue-3": "It loves growing by the water, and in autumn its leaves turn a lovely rust red.",
    },
    knowledge:
      "The dawn redwood is a deciduous conifer of the cypress family and a living relic found only in China, celebrated as a \u201Cliving fossil\u201D. Its opposite, flat, strap-shaped leaves turn reddish brown in autumn. It loves moisture and often grows beside water. Its rediscovery in China in 1941 caused a sensation in the botanical world.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "The dawn redwood was once known only from fossils — until a living tree was found in China, to the delight of the whole world.",
    nextObserve: "Take a look at the leaves — do they grow in opposite pairs, as neat as a little comb?",
    unlockReward: "Unlocked the Dawn Redwood's Feathery Leaf badge!",
    detailedIntro:
      "The dawn redwood is a deciduous conifer of the cypress family and a relic species found only in China, hailed as a \u201Cliving fossil\u201D. For a time it was known only from fossil records, until living trees were rediscovered in Wanxian, Sichuan, in 1941 — news that swept through the botanical world. Its opposite, flat, strap-shaped leaves turn a brilliant rust red in autumn. Fond of wet soils beside water, it is often planted in groves that form magnificent redwood landscapes; the dawn redwood woods of Gongqing Forest Park are among the best-known places in Shanghai to admire it.",
    habitat:
      "It loves warm, humid conditions and tolerates wet soil, often growing by rivers and streams. It thrives in deep, fertile, slightly acidic soil.",
    uses:
      "An excellent tree for waterside planting and scenic groves, with splendid reddish-brown autumn foliage. It is also a precious relic species with great scientific value.",
    culturalNote:
      "Hailed as the \u201Cliving fossil\u201D of the plant kingdom, the dawn redwood is one of China's great botanical discoveries. It has been given to other countries as a state gift, symbolizing friendship and rarity.",
  },
  "gp-ginkgo": {
    name: "Ginkgo",
    clues: {
      "gp-ginkgo-clue-1": "Its leaf looks like a little fan, turning golden yellow in autumn.",
      "gp-ginkgo-clue-2": "The grayish-brown bark is split by vertical fissures, like an elder's wrinkles.",
      "gp-ginkgo-clue-3": "It is a living fossil that has been on Earth for hundreds of millions of years.",
    },
    knowledge:
      "The ginkgo is the only living species of the genus Ginkgo, celebrated as a \u201Cliving fossil\u201D. Its fan-shaped leaves with parallel veins turn golden in autumn. Male and female flowers grow on separate trees, and its seeds are popularly known as ginkgo nuts.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "A ginkgo leaf isn't actually one single piece — its fan shape is formed from many joined lobes, just like a little fan.",
    nextObserve: "Come back in autumn and see the ground covered with golden, fan-shaped leaves.",
    unlockReward: "Unlocked the Ginkgo's Golden Leaf badge!",
    detailedIntro:
      "The ginkgo is among the oldest seed plants alive today, with a lineage reaching back 270 million years. Its fan-shaped leaves turn golden yellow each autumn, making it the most representative autumn tree in Shanghai. Male and female flowers grow on separate trees — male trees tall and stately, female trees bearing ginkgo nuts in fall. In late autumn the ginkgo groves of Gongqing Forest Park blaze gold, drawing crowds who come to savor the season.",
    habitat:
      "It loves sunlight, tolerates cold and drought, and adapts to many soils. It grows slowly but lives an extraordinarily long time.",
    uses:
      "A fine street and garden tree with glorious golden autumn foliage; its seeds (ginkgo nuts) can be eaten and used in medicine.",
    culturalNote:
      "Known as a \u201Cliving fossil\u201D, the ginkgo is often planted at ancient temples in China, symbolizing longevity and resilience.",
  },
  "gp-osmanthus": {
    name: "Sweet Osmanthus",
    clues: {
      "gp-osmanthus-clue-1": "In autumn you smell its sweet fragrance before you ever spot the tree.",
      "gp-osmanthus-clue-2": "Its leaves are firm and leathery, edged with tiny, prickly teeth.",
      "gp-osmanthus-clue-3": "The tiny blossoms — golden or pale yellow — hide among the leaves.",
    },
    knowledge:
      "Sweet osmanthus is an evergreen tree of the olive family, native to China. Its leathery, oval leaves are usually edged with fine teeth. It blooms from September to October, with clusters of intensely fragrant flowers tucked in the leaf axils. Varieties fall into the golden, silver, orange-red, and year-round blooming groups.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "Each osmanthus blossom is as small as a grain of rice, yet its scent drifts dozens of meters — an invisible perfume.",
    nextObserve: "Lean in and smell it — is the scent really that sweet? Then see if you can find where the little golden flowers hide.",
    unlockReward: "Unlocked the Sweet Osmanthus's Honeyed Sachet badge!",
    detailedIntro:
      "One of China's ten great traditional flowers, sweet osmanthus has been cultivated for more than 2,500 years. Its blossoms are tiny as grains of rice yet wonderfully fragrant; when they open in autumn, perfume fills the whole park. It falls into four main groups — golden, silver, orange-red, and year-round blooming — with flower colors from pale yellow to orange-red. Beyond admiring it, people use the flowers in osmanthus cake, wine, and tea, and love it dearly.",
    habitat:
      "It prefers warm, humid, sunny spots and tolerates partial shade, doing best in well-drained, slightly acidic soil.",
    uses:
      "A prized fragrant-flower tree: the blossoms scent tea, flavor osmanthus wine, and go into pastries. It is also an excellent tree for gardens and streets.",
    culturalNote:
      "Long cultivated in China, osmanthus has symbolized honor and good fortune for centuries — \u201Cplucking osmanthus in the Moon Palace\u201D became a metaphor for success in the imperial examinations.",
  },
  "gp-camphor": {
    name: "Camphor Tree",
    clues: {
      "gp-camphor-clue-1": "Crush a leaf between your fingers and a cool, camphor-like scent rises up.",
      "gp-camphor-clue-2": "The bark is cracked in irregular grooves, like pieces of a puzzle.",
      "gp-camphor-clue-3": "It grows tall and grand, with a round crown like a great green umbrella.",
    },
    knowledge:
      "The camphor tree is a large evergreen of the laurel family and the city tree of Shanghai. Its whole body carries a camphor scent. The alternate, oval leaves have three main veins rising from the base. Its insect-repelling wood has long been used for furniture and chests.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The camphor tree is Shanghai's city tree — rub a leaf and your fingers keep a cool, clean scent.",
    nextObserve: "Pick a leaf, crush it gently, and see if you catch that cool, fresh scent.",
    unlockReward: "Unlocked the Camphor Tree's Cool Fragrance badge!",
    detailedIntro:
      "The camphor tree is a great evergreen of the laurel family and the city tree of Shanghai. Its whole body breathes a distinctive camphor freshness; the alternate, oval leaves carry three main veins rising from the base. With a round, umbrella-like crown that stays green through the seasons, it is a first-rate shade tree. Its wood holds natural camphor — insect-repelling and rot-resistant — long prized for chests and furniture. In Gongqing Forest Park, camphors spread a deep, sun-shading canopy into a cool refuge on summer days.",
    habitat:
      "It favors warm, humid, sunny climates, with a deep, strong root system and few soil demands. It grows fairly fast and lives long.",
    uses:
      "An excellent street and shade tree. Its insect-repellent, rot-resistant wood yields camphor and camphor oil for medicine and industry.",
    culturalNote:
      "As Shanghai's city tree, the camphor is revered in the Jiangnan countryside, where old camphors stand as fengshui trees blessing shelter and long life.",
  },
  "gp-cherry": {
    name: "Cherry Blossom",
    clues: {
      "gp-cherry-clue-1": "In spring it bursts into clusters of pink-white blossoms, like little clouds.",
      "gp-cherry-clue-2": "Its small oval leaves have finely toothed edges.",
      "gp-cherry-clue-3": "When the wind blows, petals drift down like pink snow.",
    },
    knowledge:
      "The cherry is a deciduous tree of the rose family with a brief bloom, usually opening between March and April. Flowers may be single or double, from white to deep pink. The petals have a distinctive notch at the tip — one of the keys to recognizing cherry blossoms.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "Each cherry petal has a tiny notch at its tip, as if someone took a little bite — that's its secret.",
    nextObserve: "Count the petals on one cherry blossom — most have five, you know.",
    unlockReward: "Unlocked the Cherry Blossom's Pink Petal badge!",
    detailedIntro:
      "The cherry is a deciduous tree of the rose family, its bloom brief but radiant, usually opening between March and April. Flowers may be single or double, from pure white to deep pink, and the notched petal tips are a sure sign of cherry blossoms. At full bloom the whole tree clouds over with blossom; a passing breeze sets petals swirling in a romantic flower rain. In spring the cherry grove of Gongqing Forest Park flowers like a sea — a wonderful place to view blossoms.",
    habitat: "It loves sun and warm, humid air, and does best in well-drained, slightly acidic soil.",
    uses:
      "A premier spring-flowering tree, often planted in drifts to create seas of blossom; a favorite for city parks and waterside greenery.",
    culturalNote:
      "Cherry blossoms symbolize spring and beauty; their brief bloom evokes cherishing the season, and flower-viewing is a beloved spring custom.",
  },
  "gp-magnolia": {
    name: "Southern Magnolia",
    clues: {
      "gp-magnolia-clue-1": "Its leaves are large and thick, glossy green on top and covered with rusty fuzz beneath.",
      "gp-magnolia-clue-2": "In early summer it opens great white flowers, like cups of white porcelain.",
      "gp-magnolia-clue-3": "After the petals fall, it forms an odd little aggregate fruit, like a tiny pinecone.",
    },
    knowledge:
      "The southern magnolia is an evergreen tree of the magnolia family, native to North America. Its leathery leaves bear rusty fuzz underneath. It blooms in May and June with large, fragrant white flowers, followed by aggregate follicle fruits.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "Under each southern magnolia leaf lies a layer of brown fuzz — soft and velvety, like a little blanket.",
    nextObserve: "Turn a leaf over and feel the fuzzy underside for yourself.",
    unlockReward: "Unlocked the Southern Magnolia's Pure White Blossom badge!",
    detailedIntro:
      "The southern magnolia is an evergreen tree of the magnolia family, native to southeastern North America. Its leaves are thick and leathery — glossy green above, densely covered with rusty fuzz beneath — a texture all its own. In early summer it opens huge white flowers shaped like porcelain cups, deeply fragrant. When the petals fall, the tree forms clusters of follicle fruits that look just like little pinecones, charming and odd. In Gongqing Forest Park the southern magnolias stay green year-round and fill with white blooms in early summer — quite a spectacle.",
    habitat:
      "It enjoys warm, humid climates and tolerates some shade, thriving in rich, well-drained, slightly acidic soil.",
    uses:
      "A superb shade and street tree — evergreen all year, with fragrant white blooms in early summer; a mainstay of park and roadside planting.",
    culturalNote:
      "Introduced from North America and widely grown in China, the southern magnolia symbolizes steadfastness and purity for its thick leaves and lasting evergreen presence.",
  },
  "gp-tulip-tree": {
    name: "Chinese Tulip Tree",
    clues: {
      "gp-tulip-tree-clue-1": "Each leaf looks like a little Mandarin jacket, flat across the top with a small lobe on either side.",
      "gp-tulip-tree-clue-2": "The bark is smooth and grayish white, developing fine fissures with age.",
      "gp-tulip-tree-clue-3": "In early summer, green tulip-shaped flowers peek out among the leaves.",
    },
    knowledge:
      "The Chinese tulip tree is a deciduous member of the magnolia family and a relic species endemic to China. Its saddle-shaped leaves earned it the nickname \u201CMandarin jacket tree\u201D. It blooms in May with cup-shaped, yellow-green flowers — an ancient survivor from the Tertiary period.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "The leaves look like old-fashioned Chinese jackets, which is why the tree is also playfully called the \u201CMandarin jacket tree\u201D.",
    nextObserve: "Find a fallen leaf — doesn't it look like a little jacket with two sleeves?",
    unlockReward: "Unlocked the Chinese Tulip Tree's Jacket Leaf badge!",
    detailedIntro:
      "The Chinese tulip tree is a deciduous tree of the magnolia family and a relic species endemic to China. Its saddle-shaped leaves — flat across the top with a lobe on either side — look like little jackets, earning it the name \u201CMandarin jacket tree\u201D and making it unmistakable. It blooms in May with cup-shaped, yellow-green flowers shaped like tulips. An ancient survivor from the Tertiary period, it holds great scientific value. In Gongqing Forest Park its curious leaves delight visitors.",
    habitat:
      "It prefers warm, humid climates and tolerates cold, thriving in rich, well-drained acidic soil, mostly in mountain valleys.",
    uses:
      "A precious relic and ornamental tree with uniquely shaped leaves, lovely in gardens and parks; its fine-grained wood is used for furniture.",
    culturalNote:
      "A relic species found only in China, its jacket-shaped leaves make it one of the plant kingdom's most charming \u201Cliving fossils\u201D.",
  },
  "gp-crape-myrtle": {
    name: "Crape Myrtle",
    clues: {
      "gp-crape-myrtle-clue-1": "In summer it blooms in crinkled clusters of pink-purple flowers.",
      "gp-crape-myrtle-clue-2": "The bark is astonishingly smooth, as if it had been peeled — cool to the touch.",
      "gp-crape-myrtle-clue-3": "It blooms all summer long — a hundred days or more — earning it the name \u201CHundred-Day Red\u201D.",
    },
    knowledge:
      "Crape myrtle is a deciduous shrub or small tree of the loosestrife family. Its bark is smooth and its rose-red or pink flowers have crinkled petals. Blooming from June to September — a hundred days or more — it is also called \u201CHundred-Day Red\u201D. Its trunk is so smooth that a light scratch makes the whole tree tremble, earning it the folk name \u201Cticklish tree\u201D.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "The crape myrtle's trunk is so smooth that a gentle tickle makes the whole tree seem to shiver — hence \u201Cthe ticklish tree\u201D.",
    nextObserve: "Give the trunk a gentle scratch and see whether the tree really is ticklish.",
    unlockReward: "Unlocked the Crape Myrtle's Hundred-Day Red badge!",
    detailedIntro:
      "Crape myrtle is a deciduous shrub or small tree of the loosestrife family, native to China. Its bark is smooth and grayish white, and its flowers range from rose-red to pink-purple with petals crinkled like ruffles. Blooming from June through September — more than a hundred days — it is also called \u201CHundred-Day Red\u201D. Its trunk is so smooth that a light scratch sets the whole tree trembling, which is why children adore the \u201Cticklish tree\u201D. In Gongqing Forest Park, crape myrtles light up midsummer with lavish bloom.",
    habitat:
      "It likes warm, humid, sunny conditions, tolerates drought and cold, and is undemanding about soil; it can even grow in partial shade.",
    uses:
      "A first-rate summer bloomer with long-lasting, vivid flowers, widely used in gardens, streets, and parks, and a fine subject for bonsai.",
    culturalNote:
      "A celebrated garden flower since ancient times, sung in Tang and Song poetry — the name \u201CHundred-Day Red\u201D speaks to its long, generous bloom.",
  },
  "gp-hackberry": {
    name: "Chinese Hackberry",
    clues: {
      "gp-hackberry-clue-1": "The grayish-brown bark is rough and uneven, like an elder's palm.",
      "gp-hackberry-clue-2": "Its oval leaves have finely toothed edges and feel slightly rough.",
      "gp-hackberry-clue-3": "In autumn the branches fill with little orange fruits — a feast birds love.",
    },
    knowledge:
      "The Chinese hackberry is a large deciduous tree of the hemp family, native to China. Its bark is rough but uncracked; the alternate oval leaves are toothed on the upper half. It flowers in April, and its nearly round, orange-red fruits ripen in September and October. Tall and wide-spreading, it makes a superb shade tree.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "Though small, the hackberry's fruits are sweet — an autumn diner for birds. Wherever a hackberry stands, there's always a happy bustle.",
    nextObserve: "Come by in autumn — you might catch a flock of birds squabbling over the fruit.",
    unlockReward: "Unlocked the Chinese Hackberry's Rough Bark badge!",
    detailedIntro:
      "The Chinese hackberry is a large deciduous tree of the hemp family, native to China. Its grayish-brown bark is rough yet uncracked, with a distinctly coarse feel. The alternate, oval leaves are finely toothed along the upper edge and rough to the touch. It flowers in April, small and unshowy. Its nearly round fruits turn orange-red as they ripen in September and October — an important food for birds. Tall, wide-spreading, and long-lived, it makes an excellent shade and street tree. In Gongqing Forest Park, old hackberries stand sturdy beneath deep shade, their autumn fruit drawing flocks of birds in lively abundance.",
    habitat:
      "It loves sun and light shade, tolerates drought and poor soil, and asks little of the ground. Its strong roots resist wind, and the tree lives long.",
    uses:
      "An excellent shade and street tree; its hard wood is made into implements, its fruits yield oil, and it is a fine bonsai subject.",
    culturalNote:
      "In southern Chinese villages the hackberry often stands as a fengshui tree, treasured for its plain, sturdy, weathered character.",
  },
  "gp-yucca": {
    name: "Adam's Needle",
    clues: {
      "gp-yucca-clue-1": "Its leaves rise straight from the ground like stiff, pointed green swords.",
      "gp-yucca-clue-2": "In summer a tall stalk shoots up from the rosette, hung with white bell-shaped flowers.",
      "gp-yucca-clue-3": "Fine white threads curl from the leaf edges, as if the leaves had been carefully torn.",
    },
    knowledge:
      "Yucca is an evergreen shrub of the asparagus family, native to North America. Its stiff, sword-shaped leaves form a rosette edged with loose white threads. From July to September it sends up tall stalks of drooping, bell-like white flowers, powerfully fragrant at night and pollinated by the yucca moth.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "Pull the white threads along the leaf edge and they stretch into long strands — nature's own sewing thread, once used just that way.",
    nextObserve: "Gently pull a white thread from a leaf's edge and see how long it goes.",
    unlockReward: "Unlocked the Adam's Needle's Sword Leaf badge!",
    detailedIntro:
      "Yucca is an evergreen shrub of the asparagus family, native to eastern North America. Its stiff, sword-shaped leaves gather in a rosette, edged with loose white threads that pull without breaking — a most curious sight. From July to September a towering stalk rises from the rosette, hung with white bell-shaped flowers whose scent deepens at night. Pollinated only by the yucca moth, it is a classic case of plants and insects evolving together. In Gongqing Forest Park, yuccas dot a corner of the lawn, evergreen through the seasons, blooming like snow in summer and autumn with an exotic charm.",
    habitat:
      "It loves sun and tolerates drought and cold, asking little of the soil and doing best in well-drained sand.",
    uses:
      "Highly ornamental, it suits flower borders, roadsides, and rock gardens; its leaf fibers make rope, and its flowers are edible.",
    culturalNote:
      "Native to North America and widely grown in China, the yucca pairs sword-like leaves with bell-like blooms — strength and softness at once.",
  },
  "gp-silk-tree": {
    name: "Silk Tree",
    clues: {
      "gp-silk-tree-clue-1": "Like a mimosa, its feather-like rows of leaflets fold together at night.",
      "gp-silk-tree-clue-2": "In summer the treetop fills with pink powder-puff blossoms, like little fireworks.",
      "gp-silk-tree-clue-3": "The grayish-brown bark is not quite smooth, with faint vertical fissures.",
    },
    knowledge:
      "The silk tree is a deciduous member of the legume family, native to China. Its twice-pinnate leaflets close at night and open by day — hence the name \u201Chehuan\u201D, meaning joined joy. It blooms in June and July with silky, pink powder-puff flowers; the fruit is a flat pod.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "The silk tree's leaves open by day and fold closed at night, as if falling asleep — hence its other name, \u201Cnight-closing tree\u201D.",
    nextObserve: "Visit once in daylight and again at dusk — do the leaves really fold shut?",
    unlockReward: "Unlocked the Silk Tree's Powder-Puff badge!",
    detailedIntro:
      "The silk tree is a deciduous tree of the legume family, native to China. Its twice-pinnate leaflets open by day and fold gently at dusk, as if drifting to sleep — hence the name \u201Chehuan\u201D, or joined joy, and its other name, \u201Cnight-closing tree\u201D. It blooms in June and July: fine silky stamens, pink as thread, gather into fluffy powder-puffs that from afar look like pink fireworks — a splendid sight. The fruit is a flat pod ripening in late autumn. In Gongqing Forest Park the silk trees fill summer with drifting pink clouds — a lovely place to rest in shade and bloom.",
    habitat:
      "It loves sun, tolerates drought and cold, and adapts to many soils. It grows quickly but roots shallowly, so it does best sheltered from strong wind.",
    uses:
      "A graceful shade and street tree with wonderfully showy flowers; its bark and flowers are used in medicine to calm the mind and ease sorrow.",
    culturalNote:
      "Since ancient times the silk tree has stood for marital harmony and household joy; its name \u201Cnight-closing\u201D carries people's longing for reunion and happiness.",
  },
  "hp-cherry": {
    name: "Cherry Blossom",
    clues: {
      "hp-cherry-clue-1": "In spring it bursts into clusters of pink-white blossoms, like little clouds.",
      "hp-cherry-clue-2": "Its small oval leaves have finely toothed edges.",
      "hp-cherry-clue-3": "When the wind blows, petals drift down like pink snow.",
    },
    knowledge:
      "The cherry is a deciduous tree of the rose family with a brief bloom, usually opening between March and April. Flowers may be single or double, from white to deep pink. The petals have a distinctive notch at the tip — one of the keys to recognizing cherry blossoms.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "Each cherry petal has a tiny notch at its tip, as if someone took a little bite — that's its secret.",
    nextObserve: "Count the petals on one cherry blossom — most have five, you know.",
    unlockReward: "Unlocked the Cherry Blossom's Pink Petal badge!",
    detailedIntro:
      "The cherry is a deciduous tree of the rose family, its bloom brief but radiant, usually opening between March and April. Flowers may be single or double, from pure white to deep pink, and the notched petal tips are a sure sign of cherry blossoms. At full bloom the whole tree clouds over with blossom; a passing breeze sets petals swirling in a romantic flower rain. The cherry avenue in Huangxing Park is one of Yangpu District's favorite spring blossom-viewing spots.",
    habitat: "It loves sun and warm, humid air, and does best in well-drained, slightly acidic soil.",
    uses:
      "A premier spring-flowering tree, often planted in drifts to create seas of blossom; a favorite for city parks and waterside greenery.",
    culturalNote:
      "Cherry blossoms symbolize spring and beauty; their brief bloom evokes cherishing the season, and flower-viewing is a beloved spring custom.",
  },
  "hp-magnolia": {
    name: "Southern Magnolia",
    clues: {
      "hp-magnolia-clue-1": "Its leaves are large and thick, glossy green on top and covered with rusty fuzz beneath.",
      "hp-magnolia-clue-2": "In early summer it opens great white flowers, like cups of white porcelain.",
      "hp-magnolia-clue-3": "After the petals fall, it forms an odd little aggregate fruit, like a tiny pinecone.",
    },
    knowledge:
      "The southern magnolia is an evergreen tree of the magnolia family, native to North America. Its leathery leaves bear rusty fuzz underneath. It blooms in May and June with large, fragrant white flowers, followed by aggregate follicle fruits.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "Under each southern magnolia leaf lies a layer of brown fuzz — soft and velvety, like a little blanket.",
    nextObserve: "Turn a leaf over and feel the fuzzy underside for yourself.",
    unlockReward: "Unlocked the Southern Magnolia's Pure White Blossom badge!",
    detailedIntro:
      "The southern magnolia is an evergreen tree of the magnolia family, native to southeastern North America. Its leaves are thick and leathery — glossy green above, densely covered with rusty fuzz beneath — a texture all its own. In early summer it opens huge white flowers shaped like porcelain cups, deeply fragrant. When the petals fall, the tree forms clusters of follicle fruits that look just like little pinecones, charming and odd. Evergreen through the seasons, it is a superb shade and street tree.",
    habitat:
      "It enjoys warm, humid climates and tolerates some shade, thriving in rich, well-drained, slightly acidic soil.",
    uses:
      "A superb shade and street tree — evergreen all year, with fragrant white blooms in early summer; a mainstay of park and roadside planting.",
    culturalNote:
      "Introduced from North America and widely grown in China, the southern magnolia symbolizes steadfastness and purity for its thick leaves and lasting evergreen presence.",
  },
  "hp-crape-myrtle": {
    name: "Crape Myrtle",
    clues: {
      "hp-crape-myrtle-clue-1": "In summer it blooms in crinkled clusters of pink-purple flowers.",
      "hp-crape-myrtle-clue-2": "The bark is astonishingly smooth, as if it had been peeled — cool to the touch.",
      "hp-crape-myrtle-clue-3": "It blooms all summer long — a hundred days or more — earning it the name \u201CHundred-Day Red\u201D.",
    },
    knowledge:
      "Crape myrtle is a deciduous shrub or small tree of the loosestrife family. Its bark is smooth and its rose-red or pink flowers have crinkled petals. Blooming from June to September — a hundred days or more — it is also called \u201CHundred-Day Red\u201D. Its trunk is so smooth that a light scratch makes the whole tree tremble, earning it the folk name \u201Cticklish tree\u201D.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "The crape myrtle's trunk is so smooth that a gentle tickle makes the whole tree seem to shiver — hence \u201Cthe ticklish tree\u201D.",
    nextObserve: "Give the trunk a gentle scratch and see whether the tree really is ticklish.",
    unlockReward: "Unlocked the Crape Myrtle's Hundred-Day Red badge!",
    detailedIntro:
      "Crape myrtle is a deciduous shrub or small tree of the loosestrife family, native to China. Its bark is smooth and grayish white, and its flowers range from rose-red to pink-purple with petals crinkled like ruffles — a look all its own. Blooming from June through September, more than a hundred days, it is also called \u201CHundred-Day Red\u201D. Most delightful of all, its trunk is so smooth that a light scratch sets the whole tree trembling — the beloved \u201Cticklish tree\u201D that children adore.",
    habitat:
      "It likes warm, humid, sunny conditions, tolerates drought and cold, and is undemanding about soil; it can even grow in partial shade.",
    uses:
      "A first-rate summer bloomer with long-lasting, vivid flowers, widely used in gardens, streets, and parks, and a fine subject for bonsai.",
    culturalNote:
      "A celebrated garden flower since ancient times, sung in Tang and Song poetry — the name \u201CHundred-Day Red\u201D speaks to its long, generous bloom.",
  },
  "hp-ginkgo": {
    name: "Ginkgo",
    clues: {
      "hp-ginkgo-clue-1": "Its leaf looks like a little fan, turning golden yellow in autumn.",
      "hp-ginkgo-clue-2": "The grayish-brown bark is split by vertical fissures, like an elder's wrinkles.",
      "hp-ginkgo-clue-3": "It is a living fossil that has been on Earth for hundreds of millions of years.",
    },
    knowledge:
      "The ginkgo is the only living species of the genus Ginkgo, celebrated as a \u201Cliving fossil\u201D. Its fan-shaped leaves with parallel veins turn golden in autumn. Male and female flowers grow on separate trees, and its seeds are popularly known as ginkgo nuts.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "A ginkgo leaf isn't actually one single piece — its fan shape is formed from many joined lobes, just like a little fan.",
    nextObserve: "Come back in autumn and see the ground covered with golden, fan-shaped leaves.",
    unlockReward: "Unlocked the Ginkgo's Golden Leaf badge!",
    detailedIntro:
      "The ginkgo is among the oldest seed plants alive today, with a lineage reaching back 270 million years. Its fan-shaped leaves turn golden yellow each autumn, making it the most representative autumn tree in Shanghai. Male and female flowers grow on separate trees — male trees tall and stately, female trees bearing ginkgo nuts in fall. As a street and park tree it lives extraordinarily long, often symbolizing longevity and resilience. In Huangxing Park the ginkgo avenue blazes gold in late autumn, fallen leaves carpeting the ground like a blanket.",
    habitat:
      "It loves sunlight, tolerates cold and drought, and adapts to many soils. It grows slowly but lives an extraordinarily long time.",
    uses:
      "A fine street and garden tree with glorious golden autumn foliage; its seeds (ginkgo nuts) can be eaten and used in medicine.",
    culturalNote:
      "Known as a \u201Cliving fossil\u201D, the ginkgo is often planted at ancient temples in China, symbolizing longevity and resilience.",
  },
  "hp-osmanthus": {
    name: "Sweet Osmanthus",
    clues: {
      "hp-osmanthus-clue-1": "In autumn you smell its sweet fragrance before you ever spot the tree.",
      "hp-osmanthus-clue-2": "Its leaves are firm and leathery, edged with tiny, prickly teeth.",
      "hp-osmanthus-clue-3": "The tiny blossoms — golden or pale yellow — hide among the leaves.",
    },
    knowledge:
      "Sweet osmanthus is an evergreen tree of the olive family, native to China. Its leathery, oval leaves are usually edged with fine teeth. It blooms from September to October, with clusters of intensely fragrant flowers tucked in the leaf axils. Varieties fall into the golden, silver, orange-red, and year-round blooming groups.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "Each osmanthus blossom is as small as a grain of rice, yet its scent drifts dozens of meters — an invisible perfume.",
    nextObserve: "Lean in and smell it — is the scent really that sweet? Then see if you can find where the little golden flowers hide.",
    unlockReward: "Unlocked the Sweet Osmanthus's Honeyed Sachet badge!",
    detailedIntro:
      "One of China's ten great traditional flowers, sweet osmanthus has been cultivated for more than 2,500 years. Its blossoms are tiny as grains of rice yet wonderfully fragrant; when they open in autumn, perfume fills the whole park. It falls into four main groups — golden, silver, orange-red, and year-round blooming — with flower colors from pale yellow to orange-red. Beyond admiring it, people use the flowers in osmanthus cake, wine, and tea, and love it dearly. In Huangxing Park, osmanthus trees are scattered throughout — walk the park in autumn and the fragrance follows you.",
    habitat:
      "It prefers warm, humid, sunny spots and tolerates partial shade, doing best in well-drained, slightly acidic soil.",
    uses:
      "A prized fragrant-flower tree: the blossoms scent tea, flavor osmanthus wine, and go into pastries. It is also an excellent tree for gardens and streets.",
    culturalNote:
      "Long cultivated in China, osmanthus has symbolized honor and good fortune for centuries — \u201Cplucking osmanthus in the Moon Palace\u201D became a metaphor for success in the imperial examinations.",
  },
  "hp-camphor": {
    name: "Camphor Tree",
    clues: {
      "hp-camphor-clue-1": "Crush a leaf between your fingers and a cool, camphor-like scent rises up.",
      "hp-camphor-clue-2": "The bark is cracked in irregular grooves, like pieces of a puzzle.",
      "hp-camphor-clue-3": "It grows tall and grand, with a round crown like a great green umbrella.",
    },
    knowledge:
      "The camphor tree is a large evergreen of the laurel family and the city tree of Shanghai. Its whole body carries a camphor scent. The alternate, oval leaves have three main veins rising from the base. Its insect-repelling wood has long been used for furniture and chests.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The camphor tree is Shanghai's city tree — rub a leaf and your fingers keep a cool, clean scent.",
    nextObserve: "Pick a leaf, crush it gently, and see if you catch that cool, fresh scent.",
    unlockReward: "Unlocked the Camphor Tree's Cool Fragrance badge!",
    detailedIntro:
      "The camphor tree is a great evergreen of the laurel family and the city tree of Shanghai. Its whole body breathes a distinctive camphor freshness; the alternate, oval leaves carry three main veins rising from the base. With a round, umbrella-like crown that stays green through the seasons, it is a first-rate shade tree. Its wood holds natural camphor — insect-repelling and rot-resistant — long prized for chests and furniture. In Huangxing Park the camphors stand in rows, their deep canopy like a roof, offering visitors a cool place to rest.",
    habitat:
      "It favors warm, humid, sunny climates, with a deep, strong root system and few soil demands. It grows fairly fast and lives long.",
    uses:
      "An excellent street and shade tree. Its insect-repellent, rot-resistant wood yields camphor and camphor oil for medicine and industry.",
    culturalNote:
      "As Shanghai's city tree, the camphor is revered in the Jiangnan countryside, where old camphors stand as fengshui trees blessing shelter and long life.",
  },
  "hp-wintersweet": {
    name: "Wintersweet",
    clues: {
      "hp-wintersweet-clue-1": "It blooms in winter, little yellow flowers hanging on bare branches.",
      "hp-wintersweet-clue-2": "Its clean, sweet scent stands out sharply in the cold air.",
      "hp-wintersweet-clue-3": "The grayish-brown twigs are dotted with pale speckles, like little lenticels.",
    },
    knowledge:
      "Wintersweet is a deciduous shrub of the wintersweet family. It blooms from December to February with waxy, fragrant yellow flowers that open before the leaves. Flowering in deep winter earned it the name \u201Cla mei\u201D. Though often mentioned alongside plum blossoms, it belongs to a different family — they merely share the coldest season.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "Wintersweet isn't a plum at all — the two simply happen to bloom in winter; they aren't even relatives.",
    nextObserve: "Smell its fragrance, then look closely — don't the petals seem dipped in wax?",
    unlockReward: "Unlocked the Wintersweet's Winter Fragrance badge!",
    detailedIntro:
      "Wintersweet is a deciduous shrub of the wintersweet family, native to China. Though it blooms in the same deep winter as plum blossoms, it is no relative — they simply share a flowering season, which is how it got the name \u201Cla mei\u201D. From December to February it flowers before leafing out: yellow, waxy petals with a crisp fragrance that stands out in the cold wind. Its outer petals are wax-yellow and the inner ones streaked purple, with a texture like dipped wax — its signature touch. In Huangxing Park the wintersweet bursts into bloom in the deepest cold, its subtle scent drifting — a lovely destination for a winter flower hunt.",
    habitat:
      "It loves sun and tolerates cold and drought but dislikes waterlogging, doing best in rich, well-drained, slightly acidic soil. Highly adaptable.",
    uses:
      "A key fragrant shrub of winter, planted alone or in groups in gardens and parks, and a fine subject for bonsai and cut flowers.",
    culturalNote:
      "Blooming in the deepest cold, wintersweet is a symbol of unyielding spirit, beloved by poets and held alongside plum, bamboo, and chrysanthemum as one of the \u201Cfour friends of winter\u201D.",
  },
  "hx-wisteria": {
    name: "Chinese Wisteria",
    clues: {
      "hx-wisteria-clue-1": "In spring it drapes down cascades of purple flower clusters, like a purple waterfall.",
      "hx-wisteria-clue-2": "Its leaves are feathery, with rows of tidy little leaflets.",
      "hx-wisteria-clue-3": "The thick vines twist around the pergola like sturdy ropes.",
    },
    knowledge:
      "Chinese wisteria is a deciduous vine of the legume family, native to China. Its stems twine counterclockwise, with pinnate leaves. It blooms in April, the purple flowers hanging in drooping clusters up to 30 centimeters long. Flowers may open before the leaves or together with them — at peak bloom the pergola turns into a curtain of purple.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "Wisteria vines climb by twining to the left — see if you can spot the direction of the twist on the pergola.",
    nextObserve: "Find the longest flower cluster and count how many little blossoms line up in a row.",
    unlockReward: "Unlocked the Chinese Wisteria's Purple Cascade badge!",
    detailedIntro:
      "Chinese wisteria is a deciduous vine of the legume family, native to China with a long history of cultivation. Its stems twine counterclockwise and can climb dozens of meters. Its pinnate leaves carry 7–13 leaflets. It blooms in April, the purple to pale-violet flowers hanging in drooping clusters 20–30 centimeters long — at peak bloom they fall like a purple waterfall over the pergola, sweetly fragrant. In spring the wisteria corridor of Huangxing Park turns into a curtain of flowers, the classic place in Yangpu District to admire wisteria, drawing streams of visitors.",
    habitat:
      "It loves sun, tolerates cold and drought, and is undemanding about soil, with a strong root system. Give it a sturdy pergola to climb.",
    uses:
      "A famous pergola vine with magnificent flower clusters, ideal for arbors, corridors, and gardens; the flowers are edible and the stem bark is used in medicine.",
    culturalNote:
      "Wisteria has been grown in China for over a thousand years — Li Bai wrote of \u201Cwisteria hanging from cloud-touched trees, its flowering vines gracing the warm spring\u201D — a symbol of romance and enduring affection.",
  },
  "hx-cattail": {
    name: "Cattail",
    clues: {
      "hx-cattail-clue-1": "It grows at the water's edge, tall flat leaves standing like green swords in the water.",
      "hx-cattail-clue-2": "In summer, a dark brown caterpillar-like spike appears at the top of the stem, soft and fuzzy.",
      "hx-cattail-clue-3": "The leaves rise from the root, long and narrow, smooth to the touch.",
    },
    knowledge:
      "The cattail is a perennial aquatic herb of the cattail family, native to China. Its creeping rhizomes run through the mud and its narrow, linear leaves grow in clumps. Blooming June to August on tall stems, each flower head bears male flowers above and female flowers below, forming the famous brown \u201Ccattail spike\u201D.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "The brown cattail spike feels soft and fuzzy, packed with seeds — when the wind blows, they fly out like brown snow.",
    nextObserve: "Find a cattail spike and squeeze it gently — feel how fuzzy it is.",
    unlockReward: "Unlocked the Cattail's Brown Spike badge!",
    detailedIntro:
      "The cattail is a perennial aquatic herb of the cattail family, found across China. Its creeping rhizomes run through the mud of shallow water, and its narrow, linear leaves grow in clumps up to 1.5 meters tall. From June to August it flowers on upright stems — male flowers above, female flowers below — the female part forming the brown, cylindrical spike known as the \u201Ccattail spike\u201D, unmistakable at a glance. Along the lake in Huangxing Park, cattails grow in clumps, their brown spikes standing tall, adding wild charm and life to the water's edge.",
    habitat:
      "It grows in shallow water, marshes, and along river and lake edges, loving sun; its rhizomes overwinter in the mud and it adapts easily.",
    uses:
      "A waterside plant that helps purify water; the spikes and pollen (puhuang) are used in medicine, and the leaves are woven into mats and baskets.",
    culturalNote:
      "A companion of water, the cattail supplied ancient people with weaving leaves and healing pollen — an icon of the Jiangnan waterside.",
  },
  "hx-purple-leaf-plum": {
    name: "Purple-Leaf Plum",
    clues: {
      "hx-purple-leaf-plum-clue-1": "Its leaves are purple-red, staying purple from spring until autumn.",
      "hx-purple-leaf-plum-clue-2": "In spring it flowers before leafing out, branches covered in small, single, pinkish-white blossoms.",
      "hx-purple-leaf-plum-clue-3": "The bark is purple-brown, and even the young twigs carry a purple tint.",
    },
    knowledge:
      "The purple-leaf plum is a purple-leaved cultivar of cherry plum in the rose family — a small deciduous tree. Its purple-red leaves hold their color all year. It blooms in March with pale pink-white single flowers. The dark red fruits are small and tart. Famed for its foliage, it ranks among the best-known colored-leaf trees.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "From spring through autumn, its leaves stay purple-red — a tree that never takes off its purple coat.",
    nextObserve: "Compare it with a green-leafed tree nearby and see how striking the purple-red really is.",
    unlockReward: "Unlocked the Purple-Leaf Plum's Purple Foliage badge!",
    detailedIntro:
      "The purple-leaf plum is a purple-leaved cultivar of cherry plum in the rose family — a small deciduous tree. Its leaves stay purple-red all year, striking at every glance, making it one of the most widely planted colored-leaf trees in city greenery. It blooms in March with pale pink-white single flowers, opening before or with the new leaves. The dark purple-red fruits are small and tart. In Huangxing Park the purple-leaf plums stand in rows — white blossom and purple leaves in spring, a canopy of purple in summer and autumn — adding a bright stroke of color to the park.",
    habitat:
      "It loves sun with light shade tolerance, tolerates cold, and is undemanding about soil, doing best in well-drained ground.",
    uses:
      "A superb colored-leaf tree for parks, roads, and gardens, offering a vivid contrast with its purple-red foliage.",
    culturalNote:
      "Though not one of China's classic flowers, the purple-leaf plum enriches modern city gardens with its singular leaf color.",
  },
  "hx-rose-of-sharon": {
    name: "Rose of Sharon",
    clues: {
      "hx-rose-of-sharon-clue-1": "In summer it opens pink-purple flowers with crinkled petals and a long central style.",
      "hx-rose-of-sharon-clue-2": "The leaves look like little hands with three shallow lobes and toothed edges.",
      "hx-rose-of-sharon-clue-3": "Each flower opens at dawn and fades by dusk — blooming for just one day, \u201Cmorning's bloom, evening's fall\u201D.",
    },
    knowledge:
      "Rose of Sharon is a deciduous shrub of the mallow family, native to China. Its oval or diamond-shaped leaves usually have three lobes. It blooms July to September with single pink-purple, magenta, or white flowers with crinkled petals. Each flower opens in the morning and falls by evening — \u201Cmorning's bloom, evening's fall\u201D — but new buds keep coming, so the whole shrub blooms for a hundred days.",
    knowledgeSource: "Demo content, for reference only",
    funFact:
      "Each rose-of-Sharon flower lasts only a day, yet fresh ones open every morning — a tireless bloomer that never gives up.",
    nextObserve: "Visit at dawn, then return at dusk — have the flowers already closed for good?",
    unlockReward: "Unlocked the Rose of Sharon's Morning Bloom badge!",
    detailedIntro:
      "Rose of Sharon is a deciduous shrub of the mallow family, native to China and cultivated for over a thousand years. Its oval or diamond-shaped leaves usually have three lobes. From July to September it blooms from the leaf axils — pink-purple, magenta, or white, the petals crinkled like ruffles, with a long slender style reaching out from the center. Most special of all, each flower opens at dawn and falls by dusk, lasting a single day — yet the buds keep coming without pause, so the shrub as a whole blooms for three months. In Huangxing Park, rose of Sharon flowers on and on through summer and autumn — a fine tree for the season's bloom.",
    habitat:
      "It loves sun, tolerates cold and drought, is undemanding about soil, takes pruning well, adapts easily, and grows quickly.",
    uses:
      "An excellent summer-autumn flowering shrub for hedges, gardens, and parks; stem fibers make rope and paper, and the flowers are edible and medicinal.",
    culturalNote:
      "With a long history in Chinese gardens, the \u201Cmorning's bloom, evening's fall\u201D flower is often sung in verse, symbolizing resilience and endless renewal.",
  },
};

export const parksEn: Record<string, ParkEn> = {
  "gongqing-park": {
    name: "Gongqing Forest Park",
    district: "Yangpu District",
    intro:
      "Gongqing Forest Park, on Nenjiang Road in Yangpu District, is the largest forest-style park in Shanghai. Beneath dense groves of dawn redwood, autumn brings golden ginkgo trees and drifting osmanthus scent — a green oasis where city dwellers come close to nature.",
    dataSource: "Demo data, plant locations are illustrative and not verified by field investigation",
  },
  "huangxing-park": {
    name: "Huangxing Park",
    district: "Yangpu District",
    intro:
      "Huangxing Park, on Kongjiang Road in Yangpu District, is named in honor of Mr. Huang Xing. Spring brings brilliant cherry blossoms, summer lifts cup-like white magnolia flowers, and the crape myrtle blooms on and on — a favorite place for nearby residents to stroll and take morning exercise.",
    dataSource: "Demo data, plant locations are illustrative and not verified by field investigation",
  },
};

export const buddiesEn: Record<string, BuddyEn> = {
  "gp-buddy-sensen": {
    name: "Sensen",
    intro:
      "A tree spirit who lives deep in the dawn redwood grove, quietly watching over the forest's little creatures — now and then shaking loose a few leaves to say hello.",
  },
  "hp-buddy-huahua": {
    name: "Huahua",
    intro:
      "A flower sprite who loves the buzz of company, hopping along cherry branches all spring and scattering petals over visitors' heads.",
  },
};
