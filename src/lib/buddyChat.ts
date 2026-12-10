// Buddy chat — ParkBuddy's chat brain for the "今日自然体验" section.
//
// Two modes:
// 1. Offline (default): a local keyword-based warm companion engine. Works
//    anywhere with no key; clearly the demo mode.
// 2. Real AI (optional): if the user configures an API key (OpenAI-compatible
//    chat completions endpoint, e.g. DeepSeek), replies come from the model
//    with the ParkBuddy persona. Key is stored locally only.

export interface ChatMessage {
  role: "user" | "buddy";
  text: string;
  ts: number;
}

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

const DEFAULT_REPLIES = [
  "嗯嗯，我在听 🌿 多说一点？",
  "这个话题我喜欢 ✨ 那你觉得呢？",
  "谢谢你愿意跟我说这些 💚 要不要聊聊今天在户外看到的小东西？",
  "有意思呀 🍃 说到自然，你最近有没有注意到什么小小的变化？比如新开的花，或者变黄的叶子？",
  "我在认真听呢。慢慢说，不着急 🌱",
];

function offlineReply(text: string): string {
  const t = text.toLowerCase();
  for (const rule of RULES) {
    if (rule.keywords.some((k) => t.includes(k))) {
      return rule.replies[Math.floor(Math.random() * rule.replies.length)];
    }
  }
  return DEFAULT_REPLIES[Math.floor(Math.random() * DEFAULT_REPLIES.length)];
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

export async function getBuddyReply(
  history: ChatMessage[]
): Promise<{ text: string; mode: "ai" | "local" }> {
  const config = loadAIConfig();
  if (!config) {
    // Small delay so it feels like the buddy is thinking
    await new Promise((r) => setTimeout(r, 500 + Math.random() * 400));
    const last = history[history.length - 1];
    return { text: offlineReply(last?.text ?? ""), mode: "local" };
  }

  try {
    const res = await fetch(`${config.baseURL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        model: config.model,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...history.slice(-12).map((m) => ({
            role: m.role === "buddy" ? "assistant" : "user",
            content: m.text,
          })),
        ],
        temperature: 0.8,
        max_tokens: 200,
      }),
    });
    if (!res.ok) throw new Error(`AI API ${res.status}`);
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content?.trim();
    if (!text) throw new Error("empty reply");
    return { text, mode: "ai" };
  } catch {
    // API failed — fall back to the offline companion so the chat never breaks
    const last = history[history.length - 1];
    return {
      text: offlineReply(last?.text ?? ""),
      mode: "local",
    };
  }
}
