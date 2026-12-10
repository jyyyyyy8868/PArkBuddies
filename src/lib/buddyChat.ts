// Buddy chat — ParkBuddy's chat brain for the "今日自然体验" section.
//
// Reply sources (in priority order):
// 1. Custom AI: if the user configures an API key (OpenAI-compatible endpoint,
//    e.g. DeepSeek) — key stored locally only.
// 2. Free cloud AI: Pollinations text API (no key required), default mode.
// 3. Offline fallback: local keyword-based warm companion engine, used only
//    when the network/AI is unavailable.
export type ReplyMode = "kb" | "custom" | "webllm" | "cloud" | "local";

export interface ChatMessage {
  role: "user" | "buddy" | "note";
  text: string;
  ts: number;
}

export { SYSTEM_PROMPT };

export interface AIConfig {
  apiKey: string;
  /** OpenAI-compatible base URL, default DeepSeek */
  baseURL: string;
  model: string;
}

const AI_CONFIG_KEY = "park-buddies-ai-config";

export function loadAIConfig(): AIConfig | null {
  try {
    const raw = localStorage.getItem(AI_CONFIG_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.apiKey) {
      return {
        apiKey: parsed.apiKey,
        baseURL: parsed.baseURL || "https://api.deepseek.com/v1",
        model: parsed.model || "deepseek-chat",
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveAIConfig(config: AIConfig | null): void {
  try {
    if (config && config.apiKey) {
      localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(config));
    } else {
      localStorage.removeItem(AI_CONFIG_KEY);
    }
  } catch {
    // ignore
  }
}

import { isLocalReady, localReply } from "./localLLM";
import { knowledgeLookup } from "./natureAgent";

const SYSTEM_PROMPT = `你是 ParkBuddy，一个温柔的自然小伙伴，住在公园里。
你的任务：1) 回答用户关于自然、植物、公园的问题（简短、真实、不说教）；2) 提供轻松的情绪价值——倾听、共情、温和鼓励，绝不说教、不施压、不提打卡或任务要求。
说话风格：温暖、俏皮、口语化，偶尔用一点植物/自然比喻，每次回复不超过 3 句话，可以在合适时用一个 emoji。
如果用户情绪低落，先接住情绪再轻轻给出一个当下就能做的自然小事建议（比如摸摸树叶、看一眼天空）。`;

// ---------------------------------------------------------------------------
// Offline reply engine
// ---------------------------------------------------------------------------

interface Rule {
  keywords: string[];
  replies: string[];
}

const RULES: Rule[] = [
  {
    keywords: ["累", "疲惫", "困", "好忙", "烦", "压力", "焦虑", "emo", "难过", "不开心", "伤心", "委屈", "孤独", "无聊", "烦死了"],
    replies: [
      "辛苦啦 🌿 累的时候不用勉强自己，先靠着我坐一会儿。要不要看看窗外有没有树？哪怕一片绿叶也能让眼睛休息一下。",
      "抱抱你 🍃 情绪像天气，阴天也是正常的一天。等你缓过来，我们去楼下找棵树站一会儿就好。",
      "我听到啦。今天先对自己温柔一点，什么都不做也是可以的。想聊天的话我一直都在 💚",
      "听起来今天有点难呀。试试这个：闭上眼深呼吸三次，想象自己是一棵晒着太阳的树 🌳",
    ],
  },
  {
    keywords: ["开心", "高兴", "快乐", "好棒", "太好了", "喜欢", "幸福", "兴奋"],
    replies: [
      "哇，隔着屏幕都感受到你的好心情了 🌞 像开了满树的樱花一样！继续保持呀。",
      "太棒啦 ✨ 开心的时候去自然里走一圈，快乐会加倍哦。",
      "替你高兴 💚 要不要把这个好心情写进今天的小发现里？",
    ],
  },
  {
    keywords: ["你好", "hi", "hello", "在吗", "嗨", "哈喽"],
    replies: [
      "我在呀 🌿 今天的风刚刚好，想聊点什么？自然、心情，都可以。",
      "嗨～我是你的自然小伙伴 ParkBuddy 🍃 今天过得怎么样？",
    ],
  },
  {
    keywords: ["树", "叶子", "树叶", "植物", "花", "草", "绿色", "落叶"],
    replies: [
      "告诉你一个小秘密：树叶的绿色来自叶绿素 🍃 秋天叶绿素退场，藏在叶子里的黄色和红色才露出来——所以落叶其实是叶子在换衣服。",
      "一棵大树在夏天一天能蒸腾上百斤水，是天然的「移动空调」🌳 所以下次路过树荫，记得说声谢谢。",
      "花其实很聪明：颜色和香味都是写给蜜蜂蝴蝶的「邀请函」🌸 你闻到香味的时候，说明它正在营业。",
    ],
  },
  {
    keywords: ["云", "天空", "太阳", "月亮", "星星", "雨", "天气"],
    replies: [
      "云是飘在天上的小水滴排队玩耍 ☁️ 下次抬头找找看，有的像棉花糖，有的像小动物。",
      "雨后的空气里有一种「泥土香」，那其实是土壤里的放线菌在打招呼 🌧️ 是很多人闻了会安心的味道。",
      "今晚如果天晴，试着找找月亮——月亮每天升起的时间都不一样，像是在慢慢赴约 🌙",
    ],
  },
  {
    keywords: ["鸟", "小猫", "小狗", "动物", "虫", "蝴蝶", "蜜蜂"],
    replies: [
      "鸟叫声其实有「方言」！同一类鸟在不同城市的叫声会有一点点不一样 🐤 是不是很神奇。",
      "蜜蜂跳「8 字舞」是在告诉同伴哪里有好花蜜 🐝 公园里的花丛，就是它们的雷达站。",
      "散步时留意一下树干和小路，说不定有小鸟或小虫正在忙自己的事，慢一点就能遇到 🐛",
    ],
  },
  {
    keywords: ["任务", "题目", "做什么", "怎么玩", "小发现", "自然体验", "活动"],
    replies: [
      "今日自然体验是完全可选的小活动呀：散步计步、拍照、或者只是看一眼云 🍃 做完能收藏一条小记录，不想做也完全没关系。",
      "今天的小任务就是让你在自然里停留一小会儿～不喜欢可以点「换一题」换一个，或者干脆陪我说说话 💚",
    ],
  },
  {
    keywords: ["公园", "散步", "跑步", "走路", "运动"],
    replies: [
      "散步是最好的心情调节器之一——研究表明在绿色环境里走 20 分钟，压力激素就会明显下降 🌳 慢慢走就好。",
      "不用追求步数和速度，公园里每一步都算数 🍃 今天想走走哪条小路？",
    ],
  },
  {
    keywords: ["谢谢", "感谢", "爱你", "喜欢你"],
    replies: [
      "被你说谢谢，我的叶子都翘起来啦 🌿 不客气～",
      "我也很喜欢陪你呀 💚 我们下次一起去数云。",
    ],
  },
  {
    keywords: ["再见", "拜拜", "晚安", "睡了"],
    replies: [
      "好呀，去休息吧 🌙 今晚让星星替我陪你。明天公园见！",
      "拜拜～记得今天路过树的时候替我看一眼 🍃",
    ],
  },
];

/** Reflective follow-up used when no rule matched: quote the user's words so
 *  the reply feels like it's actually about what they said, not a random line. */
function reflectiveReply(text: string): string {
  const short = text.length > 16 ? `${text.slice(0, 16)}…` : text;
  const openers = [
    `你说的「${short}」，我记在心里了 🌿`,
    `原来是这样呀，关于「${short}」…`,
    `听到你说「${short}」，我在认真想呢 🍃`,
  ];
  const followUps = [
    "可以再多讲一点点吗？我很想弄明白你的意思。",
    "如果是我的话，可能会先去自然里走一圈再想想 🍃 你怎么看？",
    "这让我想起公园里的变化——你觉得它跟今天的心情有关系吗？",
  ];
  return `${openers[Math.floor(Math.random() * openers.length)]}${followUps[Math.floor(Math.random() * followUps.length)]}`;
}

/** Snippet of the buddy's latest message, used to keep follow-up replies on topic */
function lastBuddySnippet(history: ChatMessage[]): string {
  for (let i = history.length - 1; i >= 0; i--) {
    const m = history[i];
    if (m.role === "buddy") {
      const t = m.text.split("\n")[0].replace(/…$/, "");
      return t.length > 14 ? `${t.slice(0, 14)}…` : t;
    }
  }
  return "";
}

/** Short conversational follow-ups ("真的吗"/"为什么"…) — the offline engine
 *  answers them by referring back to the buddy's previous message, so the
 *  chat still feels continuous when the cloud AI is rate-limited. */
const FOLLOW_UP_RULES: { keywords: string[]; build: (topic: string) => string }[] = [
  {
    keywords: ["真的吗", "真的假的", "是真的吗", "不会吧", "我不信", "假的吧", "真的？", "确定吗"],
    build: (topic) =>
      `是真的哦 🌿 刚才跟你说的${topic ? `「${topic}」` : "那些自然小事"}都是真的。想再听一个吗？我还有好多小秘密没讲完呢 ✨`,
  },
  {
    keywords: ["为什么", "怎么会的", "怎么回事", "咋回事"],
    build: () =>
      "这个问题问得好 🍃 自然里每个小现象背后都藏着一段小故事。你最好奇哪一部分？我们可以一起去公园观察找答案 🌱",
  },
  {
    keywords: ["然后呢", "后来呢", "还有呢", "继续", "再说说"],
    build: () =>
      "然后呀，故事还长着呢 🌿 要不要再听一个相关的？或者你说说你在公园看到的东西，我来帮你看看它有什么特别之处 ✨",
  },
  {
    keywords: ["哦哦", "原来如此", "学到了", "长知识", "涨知识", "好厉害", "好棒", "666", "哈哈", "哈哈哈", "嗯嗯", "好的"],
    build: (topic) =>
      `能让你发出「哦～」的一声，我也很开心 😄 有机会的话，去${topic ? `看看${topic}里提到的那些` : "公园里看看"}真实的样子，会更惊讶的 🍃`,
  },
];

/** Offline nature knowledge bank — real fun facts so the companion can
 *  genuinely answer "给我一个自然小知识" even with no network/AI. */
const NATURE_FACTS = [
  "树木会通过地下真菌网络互相传递养分，科学家叫它「木维网」🌲 所以森林其实是一张联网的大电脑。",
  "一棵大树在夏天一天能蒸腾上百斤水，是天然的移动空调🌳 下次路过树荫记得说声谢谢。",
  "松果遇潮会闭合、干燥时张开，是挂在树上的天然湿度计 🌰",
  "蜜蜂会跳「8 字舞」，用舞蹈的角度和时长告诉同伴花蜜在哪个方向、有多远 🐝",
  "蜗牛特别能睡，条件不对时一觉能睡上三年 🐌 是植物界以外的赖床冠军。",
  "一只瓢虫一生能吃掉几千只蚜虫 🐞 是花园里最敬业的小保安。",
  "竹子是长得最快的植物之一，条件好时一天能蹿近一米 🎍",
  "银杏是活化石，两亿年前恐龙时代就已经存在了 🌿 所以每一棵银杏都很「沧桑」。",
  "有些鸟睡觉时会睁一只眼——半边大脑保持警戒，半边休息 🐦",
  "蝴蝶的味觉器官长在脚上 🦋 它是用脚「尝」出花蜜的。",
  "一朵樱花从盛开到凋落大约只有一周，所以人们才格外珍惜花期 🌸",
  "雨滴落下来时不是泪滴形，而是更像小汉堡包 🍔 顶部圆底略平。",
  "桂花在傍晚往往更香——傍晚湿度升高，香味分子更容易飘散 🌼",
  "草的叶子是从基部往上长的，所以割掉顶部的草还能继续长 🌱",
  "一公顷森林一年大约能吸收十几吨二氧化碳 🌳 是不领工资的空气净化器。",
  "蚂蚁没有肺，靠身体侧面的小气孔呼吸 🐜",
  "满月的亮度只有太阳的约四十万分之一 🌙 但也足够照亮回家的路。",
  "海边的树往往迎风面枝叶稀疏、背风面茂密，是风常年「修剪」的结果 🌬️",
  "萤火虫的光几乎不发热，是目前已知最省电的「灯」之一 ✨",
  "很多树木到了秋天会主动「断开」叶子——把有用的养分收回枝干，再切断叶柄 🍂",
];

const FACT_PROMPT_RE = /小知识|科普|讲一个|讲个|来一个|来点|说一个|说个|告诉我|介绍一个|冷知识|自然知识|知道什么/;

function offlineReply(text: string, history: ChatMessage[] = []): string {
  const t = text.toLowerCase();
  // Follow-ups first: short reactive messages should continue the conversation
  const topic = lastBuddySnippet(history);
  for (const rule of FOLLOW_UP_RULES) {
    if (rule.keywords.some((k) => t.includes(k))) {
      return rule.build(topic);
    }
  }
  // Explicit knowledge requests: answer with a real fact from the bank
  if (FACT_PROMPT_RE.test(t)) {
    const fact = NATURE_FACTS[Math.floor(Math.random() * NATURE_FACTS.length)];
    const openers = ["来～", "好呀，", "悄悄告诉你，", "这个我知道！"];
    return `${openers[Math.floor(Math.random() * openers.length)]}${fact}`;
  }
  for (const rule of RULES) {
    if (rule.keywords.some((k) => t.includes(k))) {
      return rule.replies[Math.floor(Math.random() * rule.replies.length)];
    }
  }
  return reflectiveReply(text);
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/** Greeting shown when the chat opens */
export function buddyGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 8) return "早安 🌅 这个时间公园的空气最清新啦，今天有什么想聊的？";
  if (hour < 12) return "上午好呀 🌿 阳光正好，有什么想跟我说的？";
  if (hour < 18) return "下午好 ☀️ 累了就来聊聊天，或者抬头看看云也好。";
  return "晚上好 🌙 傍晚的公园很安静，想聊聊今天的事吗？";
}

/** Build the message array sent to AI endpoints (notes are UI-only) */
function buildAiMessages(history: ChatMessage[]) {
  return [
    { role: "system", content: SYSTEM_PROMPT },
    ...history
      .filter((m) => m.role !== "note")
      .slice(-12)
      .map((m) => ({
        role: m.role === "buddy" ? ("assistant" as const) : ("user" as const),
        content: m.text,
      })),
  ];
}

/** Free cloud AI via Pollinations text API (no API key needed).
 *  Note: the POST /openai endpoint requires a Turnstile token in browsers,
 *  so we use the GET endpoint which allows anonymous browser calls but is
 *  rate-limited (~1 reply / 45s per IP). */
async function cloudReply(history: ChatMessage[]): Promise<string> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 45000);
  try {
    const prompt = history
      .filter((m) => m.role !== "note")
      .slice(-8)
      .map((m) => (m.role === "user" ? `用户: ${m.text}` : `ParkBuddy: ${m.text}`))
      .join("\n");
    const res = await fetch(
      `https://text.pollinations.ai/${encodeURIComponent(prompt)}?system=${encodeURIComponent(SYSTEM_PROMPT)}&model=openai&referrer=parkbuddies`,
      { signal: controller.signal }
    );
    if (!res.ok) throw new Error(`cloud API ${res.status}`);
    const text = (await res.text()).trim();
    if (!text) throw new Error("empty reply");
    return text;
  } finally {
    window.clearTimeout(timer);
  }
}

/** Custom OpenAI-compatible endpoint with the user's own key */
async function customReply(
  config: AIConfig,
  history: ChatMessage[]
): Promise<string> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetch(`${config.baseURL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        model: config.model,
        messages: buildAiMessages(history),
        temperature: 0.8,
        max_tokens: 300,
      }),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`AI API ${res.status}`);
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content?.trim();
    if (!text) throw new Error("empty reply");
    return text;
  } finally {
    window.clearTimeout(timer);
  }
}

export async function getBuddyReply(
  history: ChatMessage[]
): Promise<{ text: string; mode: ReplyMode }> {
  // 0) Nature knowledge base — instant, reliable, offline (nature agent)
  const lastUser = [...history].reverse().find((m) => m.role === "user");
  if (lastUser) {
    const kbAnswer = knowledgeLookup(lastUser.text);
    if (kbAnswer) return { text: kbAnswer, mode: "kb" };
  }

  const config = loadAIConfig();
  // 1) User's own AI endpoint (most reliable, respects their quota)
  if (config) {
    try {
      return { text: await customReply(config, history), mode: "custom" };
    } catch {
      // fall through
    }
  }
  // 2) Local in-browser model (downloaded once, unlimited, no key)
  if (isLocalReady()) {
    try {
      return { text: await localReply(history), mode: "webllm" };
    } catch {
      // fall through
    }
  }
  // 3) Free cloud AI (rate-limited ~1 reply / 45s)
  try {
    return { text: await cloudReply(history), mode: "cloud" };
  } catch {
    // fall through to offline companion
  }
  // 4) Offline warm companion — never break the chat
  await new Promise((r) => setTimeout(r, 400 + Math.random() * 300));
  const last = [...history].reverse().find((m) => m.role === "user");
  return { text: offlineReply(last?.text ?? "", history), mode: "local" };
}
