// English translations for data defined in src/data/parks.ts
// (peoples-park, zhongshan-park, century-park — their plants and buddies).
// Every field missing here falls back to the Chinese original.
import type { PlantEn, ParkEn, BuddyEn } from "./types";

export const plantsEn: Record<string, PlantEn> = {
  // =========================================================================
  // People's Park
  // =========================================================================
  "pp-ginkgo": {
    name: "Ginkgo",
    clues: {
      "pp-ginkgo-clue-1": "Its leaves look like tiny fans, turning golden yellow in autumn.",
      "pp-ginkgo-clue-2": "Its bark is grayish-brown with vertical cracks, like the wrinkles of a kind old elder.",
      "pp-ginkgo-clue-3": "It is a living fossil that has lived on Earth for hundreds of millions of years.",
    },
    knowledge:
      "Ginkgo is the only living species of the ginkgo family, a gymnosperm hailed as a 'living fossil.' Its fan-shaped leaves have parallel veins and turn golden in autumn. Each tree is either male or female, and its seeds are commonly known as ginkgo nuts.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "A ginkgo leaf isn't really one piece — it's made of many lobes joined into a fan shape, like a tiny hand fan.",
    nextObserve: "Come back in autumn and see the ground covered with golden, fan-shaped leaves.",
    unlockReward: "Unlocked the Golden Leaf badge of the ginkgo!",
    detailedIntro:
      "Ginkgo is one of the oldest seed plants still alive today, with a history reaching back 270 million years. Its fan-shaped leaves turn golden yellow in autumn, making it one of Shanghai's most iconic autumn trees. Ginkgo trees are either male or female: males grow tall and stately, while females bear ginkgo nuts in fall. Often planted along streets and in parks, ginkgos live extraordinarily long and are seen as symbols of longevity and resilience.",
    habitat: "Loves sunlight and stands up well to cold and drought; it adapts to many soils and grows slowly, but lives an extraordinarily long time.",
    uses: "An excellent street and garden tree, wonderful for its golden autumn foliage; its seeds (ginkgo nuts) can be eaten and used in medicine.",
    culturalNote: "Celebrated as a 'living fossil,' the ginkgo is often planted at ancient temples in China, symbolizing longevity and resilience.",
  },
  "pp-cherry": {
    name: "Cherry Blossom",
    clues: {
      "pp-cherry-clue-1": "In spring it opens little pink-white flowers, clustered together like clouds.",
      "pp-cherry-clue-2": "Its leaves have tiny serrated edges and a small oval shape.",
      "pp-cherry-clue-3": "When the wind blows, petals drift down all around, like pink snow.",
    },
    knowledge:
      "The cherry blossom is a deciduous tree of the rose family, blooming briefly, usually in March and April. Its flowers are single or double, in colors from white to deep pink. The small notch at the tip of each petal is one of its identifying features.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Each cherry petal has a tiny notch at its tip, as if someone took a little bite — that's the blossom's small secret.",
    nextObserve: "Count the petals on one cherry blossom — most have five!",
    unlockReward: "Unlocked the Pink Petal badge of the cherry blossom!",
    detailedIntro:
      "The cherry blossom is a deciduous tree of the rose family, blooming briefly and brilliantly, usually between March and April. Its flowers may be single or double, ranging from pure white to deep pink, and the notch at each petal's tip is a key identifier. In full bloom the whole tree looks like clouds of pink, and a gentle breeze sends petals fluttering down in a romantic flower rain. Though its flowering season is short, that very brevity makes it all the more treasured.",
    habitat: "Enjoys sunny, warm and humid surroundings, and prefers well-drained, slightly acidic soil.",
    uses: "A prized spring flowering tree, often planted in groves to create seas of blossoms; also a favorite for city parks and waterside greenery.",
    culturalNote: "Cherry blossoms symbolize spring and beauty; their brief bloom carries a gentle reminder to cherish the season, and blossom-viewing is a beloved spring tradition.",
  },
  "pp-magnolia": {
    name: "Southern Magnolia",
    clues: {
      "pp-magnolia-clue-1": "Its leaves are big and thick, glossy green on top, with rusty fuzz underneath.",
      "pp-magnolia-clue-2": "In early summer it opens large white flowers, like little porcelain cups.",
      "pp-magnolia-clue-3": "After the flowers fade, it forms curious seed pods that look like tiny pinecones.",
    },
    knowledge:
      "The southern magnolia is an evergreen tree of the magnolia family, native to North America. Its leathery leaves carry rusty fuzz beneath. It blooms in May and June with large, fragrant white flowers, and bears clustered follicle fruits.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The underside of a magnolia leaf is covered with soft brown fuzz — it feels like a little blanket.",
    nextObserve: "Turn a leaf over and gently touch the back to feel its soft, fuzzy surface.",
    unlockReward: "Unlocked the Pure White Blossom badge of the magnolia!",
    detailedIntro:
      "The southern magnolia is an evergreen tree of the magnolia family, native to southeastern North America. Its leaves are thick and leathery — glossy green above and densely covered with rusty fuzz beneath — giving them a unique feel. In early summer it opens enormous white flowers shaped like porcelain cups, richly fragrant. After blooming, it forms clustered seed pods that look just like little pinecones.",
    habitat: "Prefers a warm, humid climate and tolerates some shade; it thrives in rich, well-drained, slightly acidic soil.",
    uses: "A fine shade and street tree that stays green all year and offers fragrant white flowers in early summer — a common choice for parks and roadside planting.",
    culturalNote: "Brought from North America and widely cultivated in China, the magnolia's thick leaves, grand flowers and evergreen crown symbolize steadfastness and purity.",
  },

  // =========================================================================
  // Zhongshan Park
  // =========================================================================
  "zp-osmanthus": {
    name: "Sweet Osmanthus",
    clues: {
      "zp-osmanthus-clue-1": "Before you even see it in autumn, you smell its sweet fragrance first.",
      "zp-osmanthus-clue-2": "Its leaves are firm, with tiny spiky teeth along the edges.",
      "zp-osmanthus-clue-3": "Its tiny flowers — golden and pale yellow — hide among the leaves.",
    },
    knowledge:
      "Sweet osmanthus is an evergreen tree of the olive family, native to China. Its leathery, oval leaves usually have serrated edges. It blooms in September and October with strongly fragrant flowers clustered in the leaf axils. Its varieties include golden, silver, orange and four-season osmanthus.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Osmanthus flowers are as tiny as grains of rice, yet their scent carries for dozens of meters — a fragrance you smell before you see.",
    nextObserve: "Lean in for a sniff to see how sweet it truly is, then look for where the tiny golden flowers are hiding.",
    unlockReward: "Unlocked the Sweet Sachet badge of the osmanthus!",
    detailedIntro:
      "One of China's ten most celebrated traditional flowers, sweet osmanthus has been cultivated for more than 2,500 years. Its flowers are small as grains of rice but richly fragrant, filling the whole garden with scent in autumn. Its four main groups — golden, silver, orange and four-season osmanthus — range in color from pale yellow to orange-red. Beyond its beauty, the flowers are used to make osmanthus cakes, wine and tea.",
    habitat: "Enjoys warm, humid, sunny surroundings and tolerates partial shade; it prefers well-drained, slightly acidic soil.",
    uses: "An important fragrant-flowering tree: its blossoms scent teas, wines and pastries; it is also an excellent garden and street tree.",
    culturalNote: "Long cultivated in China, osmanthus is tied to the old phrase 'plucking osmanthus in the moon palace,' a metaphor for academic success, symbolizing honor and good fortune.",
  },
  "zp-camphor": {
    name: "Camphor Tree",
    clues: {
      "zp-camphor-clue-1": "Crush a leaf gently and a cool camphor scent rises up.",
      "zp-camphor-clue-2": "Its bark has irregular cracks, like pieces of a puzzle.",
      "zp-camphor-clue-3": "It grows tall and grand, its round crown like a great green umbrella.",
    },
    knowledge:
      "The camphor tree is a large evergreen of the laurel family and the city tree of Shanghai. Its whole body carries a camphor scent; its leaves are alternate and oval, with three main veins rising from the base. Its insect-repelling wood is often used for furniture and chests.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The camphor tree is Shanghai's city tree — crush a leaf and a cool fragrance lingers on your hand.",
    nextObserve: "Pick a leaf, crush it gently, and smell whether it has a cool, fresh scent.",
    unlockReward: "Unlocked the Cool Fragrance badge of the camphor tree!",
    detailedIntro:
      "The camphor tree is a grand evergreen of the laurel family and the city tree of Shanghai. Its entire body gives off a distinctive camphor freshness; its alternate, oval leaves have three main veins branching from the base. With a neat, umbrella-like crown that stays green all year, it is a superb shade tree. Its wood contains natural camphor — insect-repelling and durable — and has long been prized for making chests and furniture.",
    habitat: "Prefers warm, humid, sunny climates and has a strong root system; undemanding about soil, it lives long and grows fairly fast.",
    uses: "An excellent street and shade tree; its insect-repelling, rot-resistant wood yields camphor and camphor oil for medicine and industry.",
    culturalNote: "As Shanghai's city tree, old camphors in the Jiangnan region are often kept as village fengshui trees, embodying shelter and long life.",
  },
  "zp-wisteria": {
    name: "Chinese Wisteria",
    clues: {
      "zp-wisteria-clue-1": "In spring it drapes down clusters of purple flowers, like a waterfall.",
      "zp-wisteria-clue-2": "Its old vines twist and coil, like thick ropes winding around the trellis.",
      "zp-wisteria-clue-3": "Its feathery leaves look like rows of little fans lined up together.",
    },
    knowledge:
      "Chinese wisteria is a deciduous climbing vine of the legume family, its stems twining counterclockwise. It blooms in April and May with drooping racemes of purple or lavender flowers. Its odd-pinnate leaves carry 7 to 13 leaflets, making it a splendid plant for pergolas.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "A wisteria flower cluster can grow up to 30 centimeters long, with dozens of little blossoms on a single strand.",
    nextObserve: "Count how many little flowers bloom on one strand of wisteria.",
    unlockReward: "Unlocked the Purple Flower Waterfall badge of the wisteria!",
    detailedIntro:
      "Chinese wisteria is a deciduous vine of the legume family whose old stems twist as they climb, covering pergolas with flowering corridors. Each April and May, its long racemes hang down from the trellis — over 30 centimeters — dense with violet-blue flowers like a purple waterfall. Its odd-pinnate leaves, neatly arranged with 7 to 13 leaflets each, look like rows of feathers. Wisteria is among the most poetic pergola plants of Jiangnan gardens.",
    habitat: "Sun-loving and drought-tolerant, this adaptable vine is undemanding about soil and happiest climbing a trellis or an old tree.",
    uses: "A superb vine for pergolas and flowering corridors — its hanging blooms are highly ornamental; the flowers can also be eaten or made into wine.",
    culturalNote: "Celebrated in Tang and Song poetry, wisteria symbolizes tender affection and refined grace — the signature vine of classical Jiangnan gardens.",
  },

  // =========================================================================
  // Century Park
  // =========================================================================
  "cp-metasequoia": {
    name: "Dawn Redwood",
    clues: {
      "cp-metasequoia-clue-1": "Its slender leaves sit along the branches like rows of little feathers.",
      "cp-metasequoia-clue-2": "Its trunk is straight, with reddish-brown bark that peels away in strips.",
      "cp-metasequoia-clue-3": "It loves growing by the water, turning a beautiful rusty red in autumn.",
    },
    knowledge:
      "The dawn redwood is a deciduous conifer of the cypress family, a relict species found only in China, hailed as a 'living fossil.' Its opposite, flat, strap-shaped leaves turn reddish-brown in autumn. It loves moisture and often grows by water. Its rediscovery in China in 1941 caused a sensation in the botanical world.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "The dawn redwood was once known only from fossils — then living trees were found in China, delighting the whole world.",
    nextObserve: "See whether the dawn redwood's leaves grow in opposite pairs, as neat as a little comb.",
    unlockReward: "Unlocked the Feather Leaf badge of the dawn redwood!",
    detailedIntro:
      "The dawn redwood is a deciduous conifer of the cypress family and a relict species unique to China, hailed as a 'living fossil.' Once known only from fossil records, living trees were rediscovered in Wanxian, Sichuan in 1941, thrilling botanists worldwide. Its opposite, flat, strap-shaped leaves turn a glorious rusty red in autumn. Fond of moist ground by the water, dawn redwoods are often planted in groves that form magnificent stands.",
    habitat: "Likes warmth and moisture and tolerates wet soil; it often grows by rivers and watersides, in deep, rich, slightly acidic earth.",
    uses: "A fine tree for waterside planting and scenic groves, with splendid red-brown autumn foliage; as a precious relict species it also holds great scientific value.",
    culturalNote: "Hailed as the 'living fossil' of the plant world, the dawn redwood is one of China's great botanical discoveries and has been gifted abroad as a state treasure, symbolizing friendship and rarity.",
  },
  "cp-lotus": {
    name: "Lotus",
    clues: {
      "cp-lotus-clue-1": "In summer, big pink flowers open above the water, like little lamps.",
      "cp-lotus-clue-2": "Its leaves are round and large, like green plates floating on the water.",
      "cp-lotus-clue-3": "After the flower fades, a seed pod like a little showerhead appears.",
    },
    knowledge:
      "The lotus is a perennial aquatic herb of the lotus family. Its rhizome (lotus root) spreads through the mud at the bottom of still water. Its round, shield-shaped leaves rise above the surface. Flowering from June to September, its blossoms grow singly in pink or white. The honeycomb-like receptacle — the seed pod — holds the lotus seeds.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Tiny bumps cover the lotus leaf's surface, so water beads roll around without ever soaking in — that's the 'lotus effect.'",
    nextObserve: "Watch the water drops on a lotus leaf — are they plump and round, never wetting the leaf?",
    unlockReward: "Unlocked the 'Rising from the Water' badge of the lotus!",
    detailedIntro:
      "The lotus is a perennial aquatic herb of the lotus family, its rhizomes (lotus roots) spreading through the mud beneath still water. Its round, shield-shaped leaves stand tall above the surface, reaching over 60 centimeters across. From June to September, blossoms open singly atop their stalks in pink or pure white, their fragrance drifting far. When the flowers fade, the receptacle swells into a honeycomb-like seed pod filled with lotus seeds. Microscopic bumps on the leaf surface make water bead up and roll without wetting it — the famous 'lotus effect.'",
    habitat: "An aquatic plant that loves warmth, sunshine and still water; its roots grow in the mud while its leaves and flowers rise above the surface.",
    uses: "A treasured waterscape plant, lovely in flower and leaf; lotus root and seeds are edible, while the leaves and seed core are used in medicine.",
    culturalNote: "Since ancient times the lotus has been called the 'gentleman among flowers'; rising unstained from the mud, it stands for purity and grace, a classic image in Chinese literature and art.",
  },
  "cp-reed": {
    name: "Common Reed",
    clues: {
      "cp-reed-clue-1": "Its leaves are long and narrow, like ribbons of green.",
      "cp-reed-clue-2": "In autumn, fluffy flower plumes appear at the tips, swaying when the wind blows.",
      "cp-reed-clue-3": "Its hollow stems are jointed, one segment after another, like little bamboo.",
    },
    knowledge:
      "The common reed is a tall perennial grass that grows by wetlands. Its upright, hollow stems have clear joints; its leaf sheaths wrap the stem with strap-like blades. Its feathery flower clusters mature into grayish-white fluff in autumn. Its strong rhizomes help hold the soil and protect the banks.",
    knowledgeSource: "Demo content, for reference only",
    funFact: "Reed stems are hollow, so the wind makes them whisper and rustle like nature's little wind chimes.",
    nextObserve: "Listen to the wind passing through the reeds — does it sound soft and rustling?",
    unlockReward: "Unlocked the Fluffy Wind Chime badge of the reed!",
    detailedIntro:
      "The common reed is a tall perennial grass of the grass family, often growing in dense stands along lakes, riverbanks and wetland edges. Its upright, hollow stems with clear joints can reach 2 to 3 meters. Its strap-like leaves have sharp edges; in autumn, large feathery plumes emerge at the tips, ripening into grayish-white fluff that sways like waves in the wind. With far-reaching roots, reeds hold the soil, protect banks and clean the water, and their stands provide vital habitat for waterbirds.",
    habitat: "A classic wetland plant that loves moisture, growing by lakeshores, riverbanks and marshes; its vigorous rhizomes spread quickly.",
    uses: "A plant for wetland restoration and bank protection; its stems can be woven into mats and made into paper, its plumes into brooms, and its stands give shelter to waterbirds.",
    culturalNote: "'The reeds are lush and gray, the white dew turns to frost' — reeds have entered poetry since ancient times, a classic image of longing and wistfulness in the Book of Songs.",
  },
};

export const parksEn: Record<string, ParkEn> = {
  "peoples-park": {
    name: "People's Park",
    district: "Huangpu District",
    intro: "In the heart of Shanghai, People's Park is a leafy, shady haven perfect for a gentle stroll. Groves of ginkgo and southern magnolia fill the grounds, with dazzling cherry blossoms in spring and golden falling leaves in autumn.",
    mapSource: "demo",
    dataSource: "Demo data, not verified by field investigation",
    attribution: "Demo content, for reference only",
  },
  "zhongshan-park": {
    name: "Zhongshan Park",
    district: "Changning District",
    intro: "With a long history, Zhongshan Park is graced by towering old trees — most famously its century-old camphors and grand osmanthus trees. Wisteria cascades like waterfalls in spring, osmanthus fragrance drifts in autumn, and every season has its own charm.",
    mapSource: "demo",
    dataSource: "Demo data, not verified by field investigation",
    attribution: "Demo content, for reference only",
  },
  "century-park": {
    name: "Century Park",
    district: "Pudong New Area",
    intro: "Century Park is Shanghai's largest city park, with wide lakes and wetland scenery. Dawn redwood groves and lotus ponds complement each other beautifully, and reeds sway by the lakeside — a wonderful place to watch aquatic plants.",
    mapSource: "demo",
    dataSource: "Demo data, not verified by field investigation",
    attribution: "Demo content, for reference only",
  },
};

export const buddiesEn: Record<string, BuddyEn> = {
  "pp-buddy-xiaoye": {
    name: "Little Leaf",
    intro: "A little leaf spirit who drifted down from an old ginkgo tree, and loves playing hide-and-seek with people.",
  },
  "zp-buddy-yaya": {
    name: "Sprouty",
    intro: "A little sprout spirit who has just peeked out of the soil, curious about everything in the world.",
  },
  "cp-buddy-fengling": {
    name: "Chime",
    intro: "A wind spirit living in the reeds; whenever the breeze blows, it laughs with a soft tinkling sound.",
  },
};
