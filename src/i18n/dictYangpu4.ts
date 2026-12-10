// English translations for data defined in src/data/yangpuParks.ts — Songhe Park + Heping Park.
// Every field missing here falls back to the Chinese original.
import type { PlantEn, ParkEn, BuddyEn } from "./types";

export const plantsEn: Record<string, PlantEn> = {
  // =========================================================================
  // Songhe Park
  // =========================================================================
  "sh-pine": {
    name: "Japanese Black Pine",
    clues: {
      "sh-pine-clue-1": "Its leaves are needle-shaped, bundled two by two — and they'll prick your fingers if you touch them.",
      "sh-pine-clue-2": "Its bark is blackish gray, cracked into plates like a tortoise shell.",
      "sh-pine-clue-3": "It stays green through all four seasons, never dropping its leaves in winter, standing like an open green umbrella.",
    },
    knowledge:
      "The Japanese black pine is an evergreen tree of the pine family, native to Japan. Its needles grow in coarse, stiff bundles of two, and its blackish-gray bark splits into scale-like plates. It thrives in coastal settings, standing up to wind and salt — an excellent windbreak and landscape tree.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The black pine's bark cracks into tortoise-shell patterns — rough to the touch and wonderfully sturdy.",
    nextObserve: "Count the needles in one bundle — are there exactly two?",
    unlockReward: "Unlocked the Evergreen Needles badge of the Japanese black pine!",
    detailedIntro:
      "The Japanese black pine is an evergreen tree of the pine family, native to Japan and named for its blackish-gray bark. Its needles grow two to a bundle — coarse, stiff and prickly — and stay green through every season. The bark fissures deeply into scale-like plates shaped like a tortoise shell. Fond of coastal environments, it endures wind and salt, growing slowly into a rugged, vigorous form that makes it a superb choice for bonsai and landscape design. Songhe Park takes its name from 'pine and crane,' and its strong, upright black pines set the name off beautifully.",
    habitat: "Loves sunlight; hardy against cold and drought, resistant to wind and salt, undemanding about soil, and well suited to coasts and thin, poor ground.",
    uses: "An excellent windbreak and ornamental landscape tree with a rugged, handsome form, also prized for bonsai; its timber can be used in construction.",
    culturalNote: "Since ancient times the pine has symbolized steadfastness and long life; the 'pine and crane' motif is a traditional emblem of good fortune, wishing happiness and many long years.",
  },
  "sh-wintersweet": {
    name: "Wintersweet",
    clues: {
      "sh-wintersweet-clue-1": "In winter it comes into bloom, little yellow flowers hanging from bare branches.",
      "sh-wintersweet-clue-2": "Its scent is sweet and clean, standing out all the more in the cold air.",
      "sh-wintersweet-clue-3": "Its twigs are grayish brown, dotted with distinct little pores like tiny freckles.",
    },
    knowledge:
      "Wintersweet is a deciduous shrub of the wintersweet family. It blooms from December to February with waxy, fragrant yellow flowers. It flowers before its leaves appear, opening in the depths of winter — hence the name wintersweet. Though often compared with the plum blossom, it belongs to a different family; the two are simply paired because both brave the cold to bloom.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Wintersweet isn't a plum blossom at all — the two merely happen to flower in winter and aren't even distant relatives.",
    nextObserve: "Give its scent a sniff, then look closely — do the petals seem coated in a layer of wax?",
    unlockReward: "Unlocked the Winter Fragrance badge of the wintersweet!",
    detailedIntro:
      "Wintersweet is a deciduous shrub of the wintersweet family, native to China. Though it blooms in the same deep winter as the plum blossom, it belongs to a different botanical family, taking its name simply from their shared flowering season. From December to February it flowers before its leaves emerge, bearing waxy yellow blooms with a clean, cool fragrance that stands out boldly against the winter wind. Its outer petals are wax-yellow while the inner ones carry purple streaks, and the petals feel distinctly waxy to the touch — its signature trait. In Songhe Park, wintersweet blazes into flower in the coldest months, its subtle scent drifting among the sturdy pines and cypresses.",
    habitat: "Loves light and tolerates cold and drought, but dislikes waterlogging; happiest in fertile, well-drained, slightly acidic soil, and highly adaptable.",
    uses: "A key fragrant winter shrub, planted alone or in groups in courtyards and parks, and also a fine subject for bonsai and cut flowers.",
    culturalNote: "Blooming defiantly through the cold, wintersweet is often taken as an emblem of unyielding spirit; together with plum, bamboo and chrysanthemum it is honored among the 'four friends of winter,' long beloved of poets and scholars.",
  },
  "sh-crape-myrtle": {
    name: "Crape Myrtle",
    clues: {
      "sh-crape-myrtle-clue-1": "In summer it opens crinkled little pink-purple flowers, cluster after cluster.",
      "sh-crape-myrtle-clue-2": "Its bark is wonderfully smooth, as if peeled away, and feels cool under your hand.",
      "sh-crape-myrtle-clue-3": "It blooms for a remarkably long time — a whole summer — and is also called the 'hundred-day red.'",
    },
    knowledge:
      "Crape myrtle is a deciduous shrub or small tree of the loosestrife family. Its bark is smooth, and its rose-pink to pink flowers have crinkled petals. It blooms from June to September — more than a hundred days — hence its other name, 'hundred-day red.' Its trunk is so smooth that a light scratch sets the whole tree trembling, earning it the folk name 'ticklish tree.'",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The crape myrtle's trunk is so smooth that one gentle scratch makes the whole tree shiver as if tickled — that's why it's called the ticklish tree.",
    nextObserve: "Give its trunk a gentle scratch and see whether it really is 'ticklish.'",
    unlockReward: "Unlocked the Hundred-Day Red badge of the crape myrtle!",
    detailedIntro:
      "Crape myrtle is a deciduous shrub or small tree of the loosestrife family, native to China. Its bark is smooth and grayish white, and its flowers range from rose-red to pinkish purple, their edges crinkled like ruffled lace. It blooms for more than a hundred days, from June through September, hence its other name, 'hundred-day red.' Its most charming trait: the trunk is so smooth that a light scratch sets the whole tree gently swaying, which is why children affectionately call it the ticklish tree. In Songhe Park, crape myrtles keep flowering from summer into autumn, adding a bright splash of color to the tranquil pine groves.",
    habitat: "Enjoys warm, humid, sunny surroundings; drought- and cold-tolerant and undemanding about soil, growing even in partial shade.",
    uses: "A superb summer-flowering tree with a long bloom and vivid colors, widely planted in courtyards, along roads and in parks, and also a good subject for bonsai.",
    culturalNote: "A celebrated garden flower since ancient times, sung in Tang and Song poetry, the crape myrtle's name 'hundred-day red' speaks of its rare, enduring bloom.",
  },
  "sh-osmanthus": {
    name: "Sweet Osmanthus",
    clues: {
      "sh-osmanthus-clue-1": "Before you even see it in autumn, you smell its sweet fragrance first.",
      "sh-osmanthus-clue-2": "Its leaves are firm, with tiny spiky teeth along the edges.",
      "sh-osmanthus-clue-3": "Its tiny flowers — golden and pale yellow — hide among the leaves.",
    },
    knowledge:
      "Sweet osmanthus is an evergreen tree of the olive family, native to China. Its leathery, oval leaves usually have serrated edges. It blooms in September and October with strongly fragrant flowers clustered in the leaf axils. Its varieties include golden, silver, orange and four-season osmanthus.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Osmanthus flowers are as tiny as grains of rice, yet their scent carries for dozens of meters — a fragrance you smell before you see.",
    nextObserve: "Lean in for a sniff to see how sweet it truly is, then look for where the tiny golden flowers are hiding.",
    unlockReward: "Unlocked the Sweet Sachet badge of the osmanthus!",
    detailedIntro:
      "One of China's ten most celebrated traditional flowers, sweet osmanthus has been cultivated for more than 2,500 years. Its blossoms may be small as grains of rice, but their fragrance is rich and far-reaching, perfuming the whole garden in autumn. Its four main groups — golden, silver, orange and four-season osmanthus — range in color from pale yellow to orange-red. Beyond ornament, the flowers flavor cakes, wine and tea, and are dearly loved. Osmanthus trees are scattered throughout Songhe Park; on an autumn stroll, osmanthus scent mingles with the scent of pine — a charm all its own.",
    habitat: "Enjoys warm, humid, sunny surroundings and tolerates partial shade; it prefers well-drained, slightly acidic soil.",
    uses: "An important fragrant-flowering tree: its blossoms scent teas, wines and pastries; it is also an excellent garden and street tree.",
    culturalNote: "Long cultivated in China, osmanthus is tied to the old phrase 'plucking osmanthus in the moon palace,' a metaphor for academic success, symbolizing honor and good fortune.",
  },
  "sh-nandina": {
    name: "Nandina",
    clues: {
      "sh-nandina-clue-1": "Its leaves unfold in feathery layers, turning red in winter.",
      "sh-nandina-clue-2": "In autumn it bears strings of small round red berries, like little red beads.",
      "sh-nandina-clue-3": "Its slender stems are ringed joint by joint, like little bamboo canes.",
    },
    knowledge:
      "Nandina is an evergreen shrub of the barberry family. Its twice- or thrice-pinnate leaves bear small oval leaflets. It fruits from October to November with spherical, bright-red berries. The stems grow in clumps, ringed at the joints. A traditional foliage-and-berry ornamental, it is at its most brilliant in winter, when red leaves glow alongside red fruit.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Nandina isn't a bamboo at all — it earned its name only because its jointed stems stand in a bamboo-like pose.",
    nextObserve: "See whether its leaves look feathery, then hunt for the little red berries.",
    unlockReward: "Unlocked the Red Berries badge of the nandina!",
    detailedIntro:
      "Nandina is an evergreen shrub of the barberry family, native to China. Though it carries 'bamboo' in its Chinese name, it is no bamboo — the name comes from its jointed stems and bamboo-like carriage. Its twice- to thrice-pinnate leaves unfold like feathers, the small oval leaflets often flushing red in winter. From October to November it bears spherical, vivid-red berries in heavy strings that cling through the cold months, giving it superb ornamental value. A classic foliage-and-fruit plant, nandina has long been set beside garden rocks and beneath corridors in classical Chinese gardens. In Songhe Park, its winter reds glow against the dark pines, bringing warmth to the coldest days.",
    habitat: "Prefers warm, humid, semi-shaded spots and tolerates cold; it thrives in fertile, well-drained soil and adapts readily.",
    uses: "A valued foliage-and-berry shrub, at its loveliest in winter; widely planted in courtyards and parks and grown in pots.",
    culturalNote: "With its bright berries and handsome leaves, nandina carries wishes of good fortune and is a familiar plant in traditional New Year decorations.",
  },
  "sh-podocarpus": {
    name: "Buddhist Pine",
    clues: {
      "sh-podocarpus-clue-1": "Its leaves are long, narrow and stiff, spiraling up the branches.",
      "sh-podocarpus-clue-2": "Each seed sits on a small purple-red stalk, like a little monk in a kasaya robe.",
      "sh-podocarpus-clue-3": "Its bark is grayish brown with vertical fissures, flaking in plates on older trees.",
    },
    knowledge:
      "The Buddhist pine is an evergreen tree of the podocarp family. Its linear-lanceolate leaves alternate in a spiral. Its oval seeds sit on a fleshy receptacle that ripens purple-red, making each one look like an arhat draped in a kasaya robe — hence the name Buddhist pine. It is a fine tree for gardens and bonsai.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Each Buddhist pine seed rests on a little purple-red pedestal, like a tiny monk in a robe — that's exactly where its name comes from.",
    nextObserve: "Hunt for its seeds — is each one sitting on a small purple-red stalk?",
    unlockReward: "Unlocked the Arhat Seed badge of the Buddhist pine!",
    detailedIntro:
      "The Buddhist pine is an evergreen tree of the podocarp family, native to China. Its linear-lanceolate leaves alternate in a spiral and stay green through every season. Its most delightful feature is the seed: an oval seed perched on a fleshy receptacle that turns purple-red as it ripens, the whole looking like an arhat wrapped in a kasaya robe — hence the name. Sturdy and long-lived, it is a treasured subject for bonsai and landscape work. In Songhe Park the Buddhist pines stand companion to the black pines, evergreen together, echoing the meaning of 'pine and crane.'",
    habitat: "Prefers warm, humid, semi-shaded conditions with modest cold tolerance; it needs fertile, well-drained, slightly acidic soil.",
    uses: "A treasured ornamental and bonsai tree with a rugged form and long life; its fine-grained timber can be made into furniture.",
    culturalNote: "Named for seeds that resemble robed arhats, the Buddhist pine symbolizes longevity and good fortune and is often planted at temples and in courtyards.",
  },
  "sh-cypress": {
    name: "Oriental Arborvitae",
    clues: {
      "sh-cypress-clue-1": "Its leaves are tiny scales pressed flat against the twigs, overlapping like fish scales.",
      "sh-cypress-clue-2": "Its bark is reddish brown, splitting into long thin strips that peel away.",
      "sh-cypress-clue-3": "It stays green all year, its narrow crown rising like a spire pointed at the sky.",
    },
    knowledge:
      "The Oriental arborvitae is an evergreen tree of the cypress family and a species found only in China. Its scale-like leaves grow in opposite pairs, pressed close to the twigs. Its cones are nearly egg-shaped, with woody scales. Upright in form, long-lived and tolerant of pruning, it is a classic tree of gardens and memorial grounds.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The arborvitae's leaves don't spread out one by one — they overlap like fish scales, pressed tightly against the branch.",
    nextObserve: "Run your fingers along a twig — do the scale-like leaves cling flat and feel smooth?",
    unlockReward: "Unlocked the Scale Armor badge of the arborvitae!",
    detailedIntro:
      "The Oriental arborvitae is an evergreen tree of the cypress family, a species found only in China with a long history of cultivation. Its scale-like leaves grow in opposite pairs, pressed close to the branches and smooth to the touch. The tree stands tall and narrow-crowned, green through every season, and lives extraordinarily long — which is why it so often graces ancient temples and memorial grounds. In Songhe Park, the arborvitaes keep company with the pines, evergreen together, echoing the old wish that pines and cypresses stay green for years upon years.",
    habitat: "Loves sunlight and tolerates drought and cold, adapting to many soils — it favors deep, limy ground; slow-growing but extraordinarily long-lived.",
    uses: "A fine tree for landscaping and hedges; its fragrant, rot-resistant timber suits furniture and carving, and its branches and leaves are used in medicine.",
    culturalNote: "Since ancient times the cypress has stood by tombs and temples as an emblem of perseverance and eternity; paired with the pine, it expresses the wish that both stay green through the years.",
  },
  "sh-cedar": {
    name: "Deodar Cedar",
    clues: {
      "sh-cedar-clue-1": "Its leaves are fine needles, some long, some short, a few drooping softly.",
      "sh-cedar-clue-2": "Its crown tapers like a pagoda, branches spreading out level, layer upon layer.",
      "sh-cedar-clue-3": "Its bark is grayish brown with deep furrows, rough and prickly to the touch.",
    },
    knowledge:
      "The deodar cedar is an evergreen tree of the pine family, native to the Himalayas. Its crown is tower-shaped, with level, whorled side branches. Its needle-like leaves vary in length, and its cones stand upright like eggs. It ranks among the world's great avenue trees.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The deodar's branches spread out in neat tiers like a staircase, each level a little narrower as you look upward.",
    nextObserve: "Count the tiers of branches in its crown — do they spread out level by level?",
    unlockReward: "Unlocked the Pagoda Crown badge of the deodar cedar!",
    detailedIntro:
      "The deodar cedar is a grand evergreen of the pine family, native to the high mountains of the western Himalayas. Majestic and upright, its tower-shaped crown spreads in level, whorled tiers that narrow gracefully toward the top, looking from afar like a green pagoda. Its needle-like leaves vary in length and droop softly. One of the world's most famous ornamental trees, it is counted among the five great park trees of the world. In Songhe Park, deodars stand tall and handsome, their pagoda crowns bringing green to the winter garden.",
    habitat: "Loves sunlight and tolerates light shade, favoring mild, cool-moist climates and deep, well-drained, slightly acidic soil.",
    uses: "A world-famous ornamental tree of stately form, usually planted alone on lawns or in rows along roads as a specimen tree.",
    culturalNote: "Native to the Himalayas and stately in bearing, the deodar cedar has been widely planted since its introduction to China, becoming a signature tree of city parks.",
  },
  "sh-plum-blossom": {
    name: "Plum Blossom",
    clues: {
      "sh-plum-blossom-clue-1": "Before its leaves even appear, it opens small pink or white flowers carrying a faint, clean fragrance.",
      "sh-plum-blossom-clue-2": "Its bark is grayish brown with shallow cracks, and its branches often twist and curl.",
      "sh-plum-blossom-clue-3": "Only after the flowers fade do small oval leaves appear, edged with fine teeth.",
    },
    knowledge:
      "The plum blossom is a small deciduous tree of the rose family. It blooms extraordinarily early, opening at winter's end before its leaves. The flowers grow singly or in clusters, with five petals from white to pink and a sweet scent. Rich in varieties and rugged in branch, it is one of China's most cherished traditional flowers.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The plum blossom is among the least cold-shy of flowers, opening right through the snow — hence the old line about blooming alone against the cold.",
    nextObserve: "Lean close to a plum blossom — is there a subtle fragrance? Then count its petals.",
    unlockReward: "Unlocked the Cold-Defying Fragrance badge of the plum blossom!",
    detailedIntro:
      "The plum blossom is a small deciduous tree of the rose family, native to China and cultivated for more than three thousand years. Its most singular habit is flowering at winter's end, before its leaves, releasing a quiet fragrance into the cold. The flowers grow singly or in clusters, five petals to a bloom, in shades from pure white to pink, richly scented. Its branches are gnarled and twisting, the tree's bearing quaint and weathered. In Songhe Park the plum blossoms open in late winter, their subtle scent drifting among the pines and cypresses — together expressing the old wishes of 'pine and crane for long life' and 'plum standing proud against the frost.'",
    habitat: "Prefers warmth but is hardy in cold, needing sunshine and good airflow and tolerating most soils.",
    uses: "A key early-spring flowering tree of quaint, rugged bearing; its fruit is eaten fresh or made into preserved plum and plum wine, and its flowers, fruit, leaves and roots all serve in medicine.",
    culturalNote: "First among China's ten great flowers, the plum blossom — opening alone against the cold, proud-hearted in the ice — stands for unbending spirit, and joins pine and bamboo as one of the 'three friends of winter.'",
  },
  "sh-winter-jasmine": {
    name: "Winter Jasmine",
    clues: {
      "sh-winter-jasmine-clue-1": "In earliest spring its branches fill with small yellow flowers, six petals shaped like little trumpets.",
      "sh-winter-jasmine-clue-2": "Its slender green branches arch and cascade downward like a waterfall.",
      "sh-winter-jasmine-clue-3": "Its leaves are compound, made of three little leaflets, and appear quite late.",
    },
    knowledge:
      "Winter jasmine is a deciduous shrub of the olive family. Its long, slender, four-angled green branches arch downward. Its yellow, salver-shaped flowers open before the leaves, usually in six lobes, from February to March — among the earliest heralds of spring.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Winter jasmine covers its bare branches with blossoms before any leaf appears, as if impatiently calling spring to hurry.",
    nextObserve: "Count the lobes of a little yellow flower — exactly six, like a tiny star?",
    unlockReward: "Unlocked the Herald-of-Spring Gold badge of the winter jasmine!",
    detailedIntro:
      "Winter jasmine is a deciduous shrub of the olive family, named for flowering earlier than any other in the young spring. Its long, slender green branches arch downward like a green waterfall. The bright yellow, salver-shaped flowers open before the leaves, usually with six lobes like little trumpets, from February to March — a true messenger of spring. In Songhe Park, winter jasmine brightens the path edges in earliest spring with sweeps of gold, its warmth playing against the evergreen pines and cypresses.",
    habitat: "Loves sunlight and tolerates cold, drought and most soils, adapting readily — branches that touch the ground will take root.",
    uses: "A key early-spring flowering shrub, planted along roads and slopes or as hedging; its flowers are used in medicine to clear heat and toxins.",
    culturalNote: "Named as spring's earliest herald, winter jasmine stands for hope and renewal, a lucky plant that brings warmth to the year's beginning.",
  },

  // =========================================================================
  // Heping Park
  // =========================================================================
  "he-ginkgo": {
    name: "Ginkgo",
    clues: {
      "he-ginkgo-clue-1": "Its leaves look like tiny fans, turning golden yellow in autumn.",
      "he-ginkgo-clue-2": "Its bark is grayish-brown with vertical cracks, like the wrinkles of a kind old elder.",
      "he-ginkgo-clue-3": "It is a living fossil that has lived on Earth for hundreds of millions of years.",
    },
    knowledge:
      "Ginkgo is the only living species of the ginkgo family, a gymnosperm hailed as a 'living fossil.' Its fan-shaped leaves have parallel veins and turn golden in autumn. Each tree is either male or female, and its seeds are commonly known as ginkgo nuts.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "A ginkgo leaf isn't really one piece — it's made of many lobes joined into a fan shape, like a tiny hand fan.",
    nextObserve: "Come back in autumn and see the ground covered with golden, fan-shaped leaves.",
    unlockReward: "Unlocked the Golden Leaf badge of the ginkgo!",
    detailedIntro:
      "Ginkgo is one of the oldest seed plants still alive today, with a history reaching back 270 million years. Its fan-shaped leaves turn golden yellow in autumn, making it Shanghai's most iconic autumn tree. Ginkgo trees are either male or female: males grow tall and stately, while females bear ginkgo nuts in fall. Often planted along streets and in parks, ginkgos live extraordinarily long and are seen as symbols of longevity and resilience. In Heping Park, the ginkgo avenue blazes gold in late autumn, fallen leaves spreading like a carpet — the highlight of the season's scenery.",
    habitat: "Loves sunlight and stands up well to cold and drought; it adapts to many soils and grows slowly, but lives an extraordinarily long time.",
    uses: "An excellent street and garden tree, wonderful for its golden autumn foliage; its seeds (ginkgo nuts) can be eaten and used in medicine.",
    culturalNote: "Celebrated as a 'living fossil,' the ginkgo is often planted at ancient temples in China, symbolizing longevity and resilience.",
  },
  "he-cherry": {
    name: "Cherry Blossom",
    clues: {
      "he-cherry-clue-1": "In spring it opens little pink-white flowers, clustered together like clouds.",
      "he-cherry-clue-2": "Its leaves are small ovals edged with fine serrations.",
      "he-cherry-clue-3": "When the wind blows, petals drift down all around, like pink snow.",
    },
    knowledge:
      "The cherry blossom is a deciduous tree of the rose family, blooming briefly, usually in March and April. Its flowers are single or double, in colors from white to deep pink. The small notch at the tip of each petal is one of its identifying features.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Each cherry petal has a tiny notch at its tip, as if someone took a little bite — that's the blossom's small secret.",
    nextObserve: "Count the petals on one cherry blossom — most have five!",
    unlockReward: "Unlocked the Pink Petal badge of the cherry blossom!",
    detailedIntro:
      "The cherry blossom is a deciduous tree of the rose family, blooming briefly and brilliantly, usually between March and April. Its flowers may be single or double, ranging from pure white to deep pink, and the notch at each petal's tip is a key identifier. In full bloom the trees stand like clouds of pink, and a gentle breeze sends petals fluttering down in a romantic flower rain. In Heping Park the cherries bloom each spring, pink blossoms mirrored in the lake — a favorite destination for blossom-viewing.",
    habitat: "Enjoys sunny, warm, humid surroundings and prefers well-drained, slightly acidic soil.",
    uses: "A prized spring flowering tree, often planted in groves to create seas of blossoms; also a favorite for city parks and waterside greenery.",
    culturalNote: "Cherry blossoms symbolize spring and beauty; their brief bloom carries a gentle reminder to cherish the season, and blossom-viewing is a beloved spring tradition.",
  },
  "he-camphor": {
    name: "Camphor Tree",
    clues: {
      "he-camphor-clue-1": "Crush a leaf gently and a cool camphor scent rises up.",
      "he-camphor-clue-2": "Its bark has irregular cracks, like pieces of a puzzle.",
      "he-camphor-clue-3": "It grows tall and grand, its round crown like a great green umbrella.",
    },
    knowledge:
      "The camphor tree is a large evergreen of the laurel family and the city tree of Shanghai. Its whole body carries a camphor scent; its leaves are alternate and oval, with three main veins rising from the base. Its insect-repelling wood is often used for furniture and chests.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The camphor tree is Shanghai's city tree — crush a leaf and a cool fragrance lingers on your hand.",
    nextObserve: "Pick a leaf, crush it gently, and smell whether it has a cool, fresh scent.",
    unlockReward: "Unlocked the Cool Fragrance badge of the camphor tree!",
    detailedIntro:
      "The camphor tree is a grand evergreen of the laurel family and the city tree of Shanghai. Its entire body gives off a distinctive camphor freshness; its alternate, oval leaves have three main veins rising just above the base. With a neat, umbrella-like crown that stays green all year, it is a superb shade tree. Its wood contains natural camphor — insect-repelling and durable — and has long been prized for making chests and furniture. In Heping Park the camphors spread their deep shade, offering cool, restful corners for visitors.",
    habitat: "Prefers warm, humid, sunny climates and has a strong root system; undemanding about soil, it lives long and grows fairly fast.",
    uses: "An excellent street and shade tree; its insect-repelling, rot-resistant wood yields camphor and camphor oil for medicine and industry.",
    culturalNote: "As Shanghai's city tree, old camphors in the Jiangnan region are often kept as village fengshui trees, embodying shelter and long life.",
  },
  "he-magnolia": {
    name: "Southern Magnolia",
    clues: {
      "he-magnolia-clue-1": "Its leaves are big and thick, glossy green on top, with rusty fuzz underneath.",
      "he-magnolia-clue-2": "In early summer it opens large white flowers, like little porcelain cups.",
      "he-magnolia-clue-3": "After the flowers fade, it forms curious clustered fruits that look like tiny pinecones.",
    },
    knowledge:
      "The southern magnolia is an evergreen tree of the magnolia family, native to North America. Its leathery leaves carry rusty fuzz beneath. It blooms in May and June with large, fragrant white flowers, and bears clustered follicle fruits.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The underside of a magnolia leaf is covered with soft brown fuzz — it feels like a little blanket.",
    nextObserve: "Turn a leaf over and gently touch the back to feel its soft, fuzzy surface.",
    unlockReward: "Unlocked the Pure White Blossom badge of the southern magnolia!",
    detailedIntro:
      "The southern magnolia is an evergreen tree of the magnolia family, native to southeastern North America. Its leaves are thick and leathery — glossy green above and densely covered with rusty fuzz beneath — giving them a unique feel. In early summer it opens enormous white flowers shaped like porcelain cups, richly fragrant. After blooming, it forms clustered fruits that look just like little pinecones. Evergreen through the year, the southern magnolias of Heping Park crown themselves in white at the start of summer — a highlight of the early-summer garden.",
    habitat: "Prefers a warm, humid climate and tolerates some shade; it thrives in rich, well-drained, slightly acidic soil.",
    uses: "A fine shade and street tree that stays green all year and offers fragrant white flowers in early summer — a common choice for parks and roadside planting.",
    culturalNote: "Brought from North America and widely cultivated in China, the magnolia's thick leaves, grand flowers and evergreen crown symbolize steadfastness and purity.",
  },
  "he-metasequoia": {
    name: "Dawn Redwood",
    clues: {
      "he-metasequoia-clue-1": "Its slender leaves sit along the branches like rows of little feathers.",
      "he-metasequoia-clue-2": "Its trunk is straight, with reddish-brown bark that peels away in strips.",
      "he-metasequoia-clue-3": "It loves growing by the water, turning a beautiful rusty red in autumn.",
    },
    knowledge:
      "The dawn redwood is a deciduous conifer of the cypress family, a relict species found only in China, hailed as a 'living fossil.' Its opposite, flat, strap-shaped leaves turn reddish-brown in autumn. It loves moisture and often grows by water. Its rediscovery in China in 1941 caused a sensation in the botanical world.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The dawn redwood was once known only from fossils — then living trees were found in China, delighting the whole world.",
    nextObserve: "See whether the dawn redwood's leaves grow in opposite pairs, as neat as a little comb.",
    unlockReward: "Unlocked the Feather Leaf badge of the dawn redwood!",
    detailedIntro:
      "The dawn redwood is a deciduous conifer of the cypress family and a relict species unique to China, hailed as a 'living fossil.' Once known only from fossil records, living trees were rediscovered in Wanxian, Sichuan in 1941, thrilling botanists worldwide. Its opposite, flat, strap-shaped leaves turn a glorious rusty red in autumn. Fond of moist ground by the water, dawn redwoods are often planted in groves that form magnificent stands. In Heping Park the dawn redwoods stand along the lake, their autumn reds mirrored in the water — the finest place to savor the season.",
    habitat: "Likes warmth and moisture and tolerates wet soil; it often grows by rivers and watersides, in deep, rich, slightly acidic earth.",
    uses: "A fine tree for waterside planting and scenic groves, with splendid red-brown autumn foliage; as a precious relict species it also holds great scientific value.",
    culturalNote: "Hailed as the 'living fossil' of the plant world, the dawn redwood is one of China's great botanical discoveries and has been gifted abroad as a state treasure, symbolizing friendship and rarity.",
  },
  "he-lotus": {
    name: "Lotus",
    clues: {
      "he-lotus-clue-1": "Its leaves are broad and round, like little green umbrellas held up over the water.",
      "he-lotus-clue-2": "In summer big pink flowers rise above the water, like little lotus thrones.",
      "he-lotus-clue-3": "Beads of water roll and tumble over its leaves and flowers, never soaking in.",
    },
    knowledge:
      "The lotus is a perennial aquatic herb of the lotus family. Its round, shield-shaped leaves rise above the water. It blooms from June to August in pink or white, while its rhizomes (lotus roots) creep through the mud below. A major ornamental and economic water plant, it has been cultivated in China since ancient times.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Tiny bumps cover the lotus leaf's surface, so water beads roll about and carry the dust away with them — the famous 'lotus self-cleaning effect.'",
    nextObserve: "Sprinkle a little water on a lotus leaf and watch the beads roll and tumble without ever wetting it.",
    unlockReward: "Unlocked the 'Rising from the Water' badge of the lotus!",
    detailedIntro:
      "The lotus is a perennial aquatic herb of the lotus family, native to China and cultivated since ancient times. Its round, shield-shaped leaves rise above the water like green canopies. From June to August, blossoms open in pink or white, standing tall and graceful, their clean fragrance drifting far. Its rhizomes — the lotus roots we eat — creep through the mud at the pond bottom. 'Rising from the mud unstained,' the lotus has been honored by poets and scholars through the ages. In summer the lake at Heping Park fills with blossom, green leaves and pink flowers together — a perfect setting for lotus viewing.",
    habitat: "A classic aquatic plant that loves warmth and sunshine, growing in still water and rich pond mud; it cannot stand the cold.",
    uses: "A major ornamental water plant; lotus root is eaten, the seeds are eaten or used in medicine, and nearly every part of the plant holds medicinal value.",
    culturalNote: "'Rising from the mud unstained, bathed in clear ripples yet never flaunting' — the lotus has symbolized purity since antiquity and holds deep meaning in Buddhism and traditional culture.",
  },
  "he-maple": {
    name: "Japanese Maple",
    clues: {
      "he-maple-clue-1": "Its leaves spread like little hands, with five to seven pointed lobes.",
      "he-maple-clue-2": "In autumn its leaves turn lovely red or orange, like a burst of flame.",
      "he-maple-clue-3": "Its bark is grayish brown and smooth, with slender twigs reaching out delicately.",
    },
    knowledge:
      "The Japanese maple is a small deciduous tree of the soapberry family. Its palmate leaves are divided into five to seven lobes and grow in opposite pairs. Autumn turns them brilliant red or orange-gold, and its paired winged seeds flutter down like butterfly wings. It is one of the most celebrated trees for autumn color.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Maple leaves grow in matching pairs, and even the fruits come in twos with wings, spinning down like little butterflies.",
    nextObserve: "Pick up a red maple leaf and count its lobes — do they spread like open fingers?",
    unlockReward: "Unlocked the Red Leaf Palm badge of the Japanese maple!",
    detailedIntro:
      "The Japanese maple is a small deciduous tree of the soapberry family, native to China and Japan. Its palmate leaves divide into five to seven pointed lobes, elegant as fingers spread wide. As autumn cools, the leaves deepen to vivid red and orange, making it the signature color tree of the season. Neat and refined in form, with layered branches, it is also a favorite for bonsai. In Heping Park the maples blaze like fire in autumn, warming the lakeside with a glow of color.",
    habitat: "Prefers a mild, humid climate and tolerates partial shade, thriving in fertile, well-drained, slightly acidic soil; it dislikes scorching midday sun.",
    uses: "A prized autumn-foliage tree, planted alone or in groups by courtyards and watersides, and also shaped into bonsai of quaint elegance.",
    culturalNote: "'I stop my carriage, drawn to the maple woods at dusk — frosted leaves redder than second-month flowers.' In classical poetry the maple leaf is the classic image of autumn feeling, standing for brilliance and ripeness.",
  },
  "he-willow": {
    name: "Weeping Willow",
    clues: {
      "he-willow-clue-1": "Its leaves are long and slender, like tiny green eyebrows.",
      "he-willow-clue-2": "Its fine, soft branches hang down and sway in the wind, like a green curtain.",
      "he-willow-clue-3": "Its bark is dark gray with lengthwise cracks, and by the water it bows gracefully.",
    },
    knowledge:
      "The weeping willow is a deciduous tree of the willow family. Its slender branchlets droop, and its alternate leaves are linear-lanceolate. Male and female flowers grow on separate trees in catkins. Loving damp ground, it grows naturally along rivers and lakes, its pliant branches taking root with ease.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "A willow branch that touches the ground will root and grow into a new tree — quite the little propagation expert.",
    nextObserve: "Give a hanging willow branch a gentle swing — is it soft yet springy, like a green whip?",
    unlockReward: "Unlocked the Green Ribbons badge of the weeping willow!",
    detailedIntro:
      "The weeping willow is a deciduous tree of the willow family, its long, pliant branches trailing gracefully downward. Its alternate leaves are linear-lanceolate, tender green and light as air. Fond of damp ground, it grows along rivers and lakes, its branches brushing the water in the classic scene of willows mirrored below. In Heping Park, rows of weeping willows line the lake, tender green like smoke in spring, their strands sweeping the water — a lovely place for a stroll along the shore.",
    habitat: "Loves moisture and tolerates flooding, growing quickly in wet, fertile soil along riverbanks and lakeshores.",
    uses: "A key waterside tree of graceful form; its pliant branches are woven into baskets, its light, soft timber made into furniture, and its strong roots help hold the banks in place.",
    culturalNote: "'A tree dressed in jade stands tall, ten thousand strands hanging green silk ribbons.' In classical verse the weeping willow is the emblem of spring and tenderness — and of parting and longing.",
  },
  "he-yulan": {
    name: "Yulan Magnolia",
    clues: {
      "he-yulan-clue-1": "Before its leaves come, it opens a whole tree of great white blooms, like white doves settled on the branches.",
      "he-yulan-clue-2": "Its nine thick petals are arranged in three rings, the outer ones flushed with pale pink.",
      "he-yulan-clue-3": "Its bark is grayish brown, its branches stout and upright, and its winter buds are wrapped in fuzz.",
    },
    knowledge:
      "The yulan magnolia is a deciduous tree of the magnolia family. Its large white, fragrant flowers open before the leaves in March, with nine tepals arranged in three rings. Its big winter buds are densely clothed in gray-green fuzz, and its aggregate fruits are cylindrical, with red seeds.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The yulan's flower buds are ready by autumn, wrapped in a fuzzy coat for the winter, so they can bloom the moment spring arrives.",
    nextObserve: "Look for the winter buds — are they fuzzy, like little brush tips?",
    unlockReward: "Unlocked the White Dove badge of the yulan magnolia!",
    detailedIntro:
      "The yulan magnolia is a deciduous tree of the magnolia family, native to central China and cultivated for some two thousand years. Its most enchanting trait is flowering before leafing: in earliest spring the whole tree fills with white blooms, nine petals in three rings, jade-white and delicately scented. Through the winter the large buds wear coats of gray-green fuzz like brush tips, ready to open with the season. The flowers are grand and generous — the tree like snow in full bloom, falling petals like white jade scattering to the ground. In Heping Park the yulans stand in white splendor each spring, tall and graceful — a lovely sight for flower lovers.",
    habitat: "Prefers full sun with some shade tolerance, thriving in fertile, well-drained, slightly acidic soil; it dislikes waterlogging and severe cold.",
    uses: "A famous early-spring flowering tree with large, fragrant blooms; the petals can be eaten or distilled for essential oil, and the bark and flower buds are used in medicine.",
    culturalNote: "Also known as the 'welcoming-spring flower,' the yulan has been treasured since Tang and Song times as a symbol of purity and grace, often planted by homes and temples.",
  },
  "he-crabapple": {
    name: "Chinese Crabapple",
    clues: {
      "he-crabapple-clue-1": "In spring it opens clusters of pink flowers, layered over one another like little roses.",
      "he-crabapple-clue-2": "Its oval leaves have fine blunt teeth and a reddish tint when young.",
      "he-crabapple-clue-3": "Its bark is grayish brown, its branches purple-brown, and the twigs stout.",
    },
    knowledge:
      "The Chinese crabapple is a small deciduous tree of the rose family. Its oval leaves carry blunt teeth. Flowers open in clusters of four or five, semi-double and pink, followed by nearly spherical yellow fruit. Blooming in April, it is a key spring-flowering tree.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Crabapple buds start deep pink and pale as they open, so one tree can wear several shades of pink at once.",
    nextObserve: "Compare a bud with an open bloom — are their shades of pink different?",
    unlockReward: "Unlocked the Rouge Pink badge of the Chinese crabapple!",
    detailedIntro:
      "The Chinese crabapple is a small deciduous tree of the rose family, native to China with a long history of cultivation. In April its flowers open in clusters of four or five, semi-double: the buds deep red, the open blooms soft pink, layered and charming. Its oval leaves flush red when young, and in autumn it bears small round yellow fruit with ornamental charm. Graceful and vivid yet never gaudy, it has been called an immortal among flowers. In Heping Park the crabapples fill their branches each spring, pink like clouds — a highlight of the season's blossom.",
    habitat: "Loves full sun and tolerates cold, thriving in fertile, well-drained soil and adapting readily to its surroundings.",
    uses: "A key spring-flowering tree prized for both blossom and fruit; the fruit can be eaten or candied, and the tree makes an excellent bonsai subject.",
    culturalNote: "Long called an immortal among flowers, the crabapple pairs with yulan, peony and osmanthus in the auspicious 'jade hall of riches' motif — a lucky plant of traditional gardens.",
  },
};

export const parksEn: Record<string, ParkEn> = {
  "songhe-park": {
    name: "Songhe Park",
    district: "Yangpu District",
    intro: "Located on Kongjiang Road in Yangpu District, Songhe Park takes its name from the pine and crane — a wish for longevity and good fortune. With evergreen pines and cypresses and a quiet, peaceful setting, it is a favorite spot for neighbors to exercise and unwind in the morning.",
    mapSource: "openstreetmap",
    dataSource: "Demo data; plant locations are indicative and not verified by field investigation",
  },
  "heping-park": {
    name: "Heping Park",
    district: "Yangpu District",
    intro: "On Dalian Road in Yangpu District, Heping Park is one of the district's largest all-purpose parks. Lake light and leafy shadows shift with the four seasons, making it an urban oasis where city dwellers can get close to nature.",
    mapSource: "openstreetmap",
    dataSource: "Demo data; plant locations are indicative and not verified by field investigation",
  },
};

export const buddiesEn: Record<string, BuddyEn> = {
  "sh-buddy-songsong": {
    name: "Piney",
    intro: "A wisp of pine spirit hiding among the pine needles, who loves practicing tai chi in the morning grove — and now and then shakes loose a few pine cones as little gifts.",
  },
  "he-buddy-hehe": {
    name: "Olive",
    intro: "A little white dove spirit carrying an olive branch, who loves circling above the lake, scattering blessings of peace on everyone who comes to the park.",
  },
};
