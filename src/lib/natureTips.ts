// Serendipitous nature tips — lightweight, optional prompts that invite users
// to notice nature around them during an ordinary park visit.
// All tips are skippable; nothing pushes notifications.

import { currentLang } from "@/store/useLangStore";

export type TipAction = "walk" | "photo" | "notice";

export interface NatureTip {
  id: string;
  icon: string;
  text: string;
  /** English version of the tip text (shown when app language is English) */
  textEn?: string;
  /** Interaction type: walk = step counting, photo = camera submission, notice = simple check-in. Default "notice" */
  action?: TipAction;
  /** Step goal for walk tips */
  targetSteps?: number;
  /** Only shown in these months (1-12); undefined means year-round */
  seasonMonths?: number[];
}

export function tipAction(tip: NatureTip): TipAction {
  return tip.action ?? "notice";
}

/** Display text for a tip, resolved by the given language (defaults to currentLang) */
export function tipText(tip: NatureTip, lang?: "zh" | "en"): string {
  const l = lang ?? currentLang();
  return l === "en" && tip.textEn ? tip.textEn : tip.text;
}

export const NATURE_TIPS: NatureTip[] = [
  { id: "leaf-shapes", icon: "🍃", text: "观察一下附近：你能找到几种不同形状的叶子？挑一片最喜欢的拍下来吧。", textEn: "Take a look around: how many different leaf shapes can you find? Snap a photo of your favorite one.", action: "photo" },
  { id: "bark-texture", icon: "🌳", text: "凑近看看树皮——它是粗糙的、光滑的，还是一块块裂开的？拍下来对比看看。", textEn: "Get up close to the bark — is it rough, smooth, or cracked into little plates? Photograph it and compare.", action: "photo" },
  { id: "color-hunt", icon: "🎨", text: "找一个今天还没注意过的颜色，它藏在哪里？用照片把它留住。", textEn: "Find a color you haven't noticed today. Where is it hiding? Keep it with a photo.", action: "photo" },
  { id: "sounds", icon: "👂", text: "闭上眼睛听 10 秒钟，你能分辨几种自然的声音？", textEn: "Close your eyes and listen for 10 seconds. How many sounds of nature can you pick out?" },
  { id: "flower-find", icon: "🌸", text: "附近有正在开放的花吗？看看它有几片花瓣，拍一张它的样子。", textEn: "Are any flowers blooming nearby? Count its petals and take a photo of how it looks.", action: "photo" },
  { id: "greens", icon: "💚", text: "数一数眼前能找到几种不同的绿色。", textEn: "Count how many different shades of green you can find right in front of you." },
  { id: "canopy", icon: "☁️", text: "抬头看看树冠，叶子和天空拼出了什么图案？", textEn: "Look up at the canopy — what patterns do the leaves and sky make together?" },
  { id: "fallen-leaf", icon: "🍂", text: "捡一片落叶，看看它叶脉的走向，给它拍张肖像照。", textEn: "Pick up a fallen leaf, follow the lines of its veins, and take its portrait.", action: "photo" },
  { id: "tiny-creatures", icon: "🐦", text: "留意一下身边——有没有小鸟或小虫正在忙自己的事？慢慢走一段，边走边找。", textEn: "Look around you — is a little bird or bug busy with its day? Walk slowly and see what you find along the way.", action: "walk", targetSteps: 150 },
  { id: "light-shadow", icon: "🌤️", text: "找一处树叶投下的光影，感受一下风。沿着光影慢慢走一段路。", textEn: "Find a spot where leaves cast light and shadow, and feel the breeze. Walk a little way along the light.", action: "walk", targetSteps: 200 },
  { id: "smell", icon: "🌾", text: "深吸一口气——这里的空气和街上有什么不一样？", textEn: "Take a deep breath — how does the air here differ from the street?" },
  { id: "grass-path", icon: "🛤️", text: "低头看看脚下：小草、石板、还是松针？换条路线散步走走看。", textEn: "Look down at your feet: grass, stone slabs, or pine needles? Try a different path for a stroll.", action: "walk", targetSteps: 250 },
  // Seasonal tips
  { id: "spring-buds", icon: "🌱", text: "春天来了，找一找刚冒出来的新芽，拍下今年第一抹绿。", textEn: "Spring is here — look for the first new buds and photograph this year's first touch of green.", action: "photo", seasonMonths: [3, 4, 5] },
  { id: "summer-cicada", icon: "🦗", text: "夏天听一听蝉鸣，它们在树上唱什么呢？", textEn: "On a summer day, listen to the cicadas. What are they singing up in the trees?", seasonMonths: [6, 7, 8] },
  { id: "autumn-seeds", icon: "🌰", text: "秋天找一找果实和种子，猜猜它们会飘去哪里，拍一张它们的模样。", textEn: "In autumn, look for fruits and seeds. Guess where they'll drift off to, and photograph how they look.", action: "photo", seasonMonths: [9, 10, 11] },
  { id: "winter-evergreen", icon: "🌲", text: "冬天哪些树还是绿的？找一棵常绿树拍下来。", textEn: "Which trees stay green in winter? Find an evergreen and take its photo.", action: "photo", seasonMonths: [12, 1, 2] },
  { id: "winter-tracks", icon: "❄️", text: "看看泥土或草地上，有没有谁留下的足迹？拍下来猜猜是谁的。", textEn: "Look at the soil or grass — has anyone left their footprints? Photograph them and guess whose they are.", action: "photo", seasonMonths: [12, 1, 2] },
  { id: "spring-blossom", icon: "🌺", text: "春天是花的季节，找一种今天刚开的花，拍下它的样子。", textEn: "Spring is the season of flowers. Find a flower that opened today and photograph it.", action: "photo", seasonMonths: [3, 4, 5] },
  // Everyday playful tips
  { id: "cloud-shapes", icon: "☁️", text: "抬头找一朵最特别的云——它像小动物，还是像棉花糖？", textEn: "Look up and find the most special cloud — does it look like a little animal, or like cotton candy?" },
  { id: "tree-mood", icon: "🌳", text: "如果每棵树都有自己的心情，找一棵今天和你最像的。", textEn: "If every tree had its own mood, find the one that feels most like you today." },
  { id: "tiny-world", icon: "🔍", text: "蹲下来看一小块草地，那里可能藏着一个迷你世界。", textEn: "Crouch down and look at a small patch of grass — a tiny world might be hiding there." },
  { id: "wind-watcher", icon: "🍃", text: "不用手碰，观察一片叶子是怎么被风吹得摇摇摆摆的。", textEn: "Without touching it, watch how the wind sways a leaf back and forth." },
  { id: "bench-moment", icon: "🪑", text: "找个地方坐 30 秒，什么都不做，就看看路过的人和小狗。", textEn: "Sit somewhere for 30 seconds, do nothing at all, and just watch the people and puppies passing by." },
  { id: "rain-scent", icon: "🌦️", text: "雨后的空气是什么味道的？深呼吸两次试试。", textEn: "What does the air smell like after rain? Take two deep breaths and see." },
  { id: "bird-song", icon: "🐤", text: "听一分钟鸟叫，猜猜它们在聊什么悄悄话。", textEn: "Listen to the birds for a minute and guess what they're whispering about." },
  { id: "stone-tale", icon: "🪨", text: "捡一颗小石头看看花纹，想象它经历了多少年的风雨。", textEn: "Pick up a small stone and look at its patterns. Imagine how many years of wind and rain it has seen." },
  { id: "shadow-friend", icon: "🌗", text: "看看自己的影子，让它和树影玩一下重叠游戏。", textEn: "Look at your own shadow and let it play an overlapping game with the tree shadows." },
  { id: "grass-whisper", icon: "🌾", text: "靠近草丛听一听（不用趴下！），猜猜里面有没有小动静。", textEn: "Lean close to the grass and listen (no need to lie down!). Guess if anything little is stirring in there." },
  { id: "heart-leaf", icon: "❤️", text: "挑战：找一片像爱心（或者小动物）形状的叶子，拍下来！", textEn: "A little challenge: find a leaf shaped like a heart (or a little animal) and photograph it!", action: "photo" },
  { id: "sky-portrait", icon: "🌤️", text: "把今天的天空拍成一张肖像照，看看它今天是什么表情。", textEn: "Take a portrait of today's sky — see what expression it's wearing today.", action: "photo" },
  { id: "puddle-mirror", icon: "💧", text: "雨后的小水洼是一面镜子，拍下水里的倒影世界。", textEn: "A puddle after rain is a mirror. Photograph the reflected world inside it.", action: "photo" },
  { id: "flower-selfie", icon: "🌼", text: "给一朵花拍个特写，假装它是今天的封面明星。", textEn: "Take a close-up of a flower and pretend it's today's cover star.", action: "photo" },
  { id: "color-pair", icon: "🎨", text: "找到两种颜色放在一起特别好看的植物，拍下来。", textEn: "Find two plant colors that look especially lovely together and photograph them.", action: "photo" },
  { id: "tiny-detail", icon: "🔬", text: "拍一张平时没人注意的小细节——比如草叶上的露珠。", textEn: "Photograph a tiny detail no one usually notices — like a dewdrop on a blade of grass.", action: "photo" },
  { id: "comfy-spot", icon: "🧭", text: "边走边找，走到你觉得「这里最舒服」的地方就停下来。", textEn: "Walk and search until you reach the spot that feels like \"the coziest place right here\", then stop.", action: "walk", targetSteps: 200 },
  { id: "three-sounds", icon: "🎧", text: "边散步边收集声音：风声、鸟叫、脚步声…还能找到几种？", textEn: "Collect sounds on your walk: wind, birdsong, footsteps… how many more can you find?", action: "walk", targetSteps: 150 },
  { id: "slow-walk", icon: "🐢", text: "用比平时慢一半的速度走一小段，看看慢下来会发现什么。", textEn: "Walk a short stretch at half your usual speed and see what slowing down reveals.", action: "walk", targetSteps: 100 },
  { id: "leaf-rain", icon: "🍂", text: "找一条落叶多的小路散散步，听听脚下沙沙的声音。", textEn: "Find a path covered in fallen leaves and take a stroll — listen to the rustling underfoot.", action: "walk", targetSteps: 180 },
];

function currentMonth(): number {
  return new Date().getMonth() + 1;
}

/** Tips available in the given month (year-round + in-season) */
export function availableTips(month = currentMonth()): NatureTip[] {
  return NATURE_TIPS.filter((t) => !t.seasonMonths || t.seasonMonths.includes(month));
}

/** Deterministic daily tip — same tip for everyone on the same day, changes naturally each day */
export function getDailyTip(date = new Date()): NatureTip {
  const pool = availableTips(date.getMonth() + 1);
  const key = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return pool[hash % pool.length];
}

/** Random tip different from the given one (e.g. "换一个") */
export function getRandomTip(excludeId?: string, month = currentMonth()): NatureTip {
  const pool = availableTips(month).filter((t) => t.id !== excludeId);
  const fallback = availableTips(month);
  return pool[Math.floor(Math.random() * pool.length)] ?? fallback[0];
}
