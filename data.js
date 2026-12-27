// Data for Ray Dalio Complex Sentence Lab
// Source: Ray Dalio, "The World Has Gone Mad and the System Is Broken" (LinkedIn Pulse, Nov 2019)
// https://www.linkedin.com/pulse/world-has-gone-mad-system-broken-ray-dalio/

const ARTICLE_META = {
  title: "The World Has Gone Mad and the System Is Broken",
  author: "Ray Dalio",
  published: "November 2019 · LinkedIn Pulse",
  url: "https://www.linkedin.com/pulse/world-has-gone-mad-system-broken-ray-dalio/",
  note: "以下仅节选该公开文章中的 5 个典型长难句作为语言学习与句法分析语料，均保留原始出处链接。"
};

// Cohesive reading passage framing the 5 verbatim Dalio sentences in natural context.
// Non-quoted connective lines are brief Chinese/English editorial transitions clearly marked.
const READING_PASSAGE = [
  {
    section: "01 · Free Money & Divergence",
    editorialIntro: "Early in the essay, Dalio describes the paradox after central banks flooded markets with cash:",
    blocks: [
      { type: "sentence", cardId: "DALIO-03" },
      { type: "sentence", cardId: "DALIO-01" }
    ]
  },
  {
    section: "02 · Excess Capital in Venture Markets",
    editorialIntro: "Surplus capital did not just inflate public assets — in venture capital, investors began forcing cash onto startups:",
    blocks: [
      { type: "sentence", cardId: "DALIO-02" }
    ]
  },
  {
    section: "03 · Why Printing Money Is the Easiest Path",
    editorialIntro: "Facing rising deficits and coming liabilities, policymakers have few good choices — and money printing becomes the default:",
    blocks: [
      { type: "sentence", cardId: "DALIO-04" },
      { type: "sentence", cardId: "DALIO-05" }
    ]
  }
];

// Role color definitions used consistently across cards & quiz feedback
const ROLE_STYLES = {
  subj: { label: "主语", en: "Subject", bg: "bg-blue-100", text: "text-blue-900", border: "border-blue-300", dot: "bg-blue-500", badge: "bg-blue-50 text-blue-800 border-blue-200" },
  pred: { label: "谓语", en: "Predicate", bg: "bg-rose-100", text: "text-rose-900", border: "border-rose-300", dot: "bg-rose-500", badge: "bg-rose-50 text-rose-800 border-rose-200" },
  obj:  { label: "宾语 / 表语", en: "Object / Comp.", bg: "bg-emerald-100", text: "text-emerald-900", border: "border-emerald-300", dot: "bg-emerald-500", badge: "bg-emerald-50 text-emerald-800 border-emerald-200" },
  cl:   { label: "从句", en: "Clause", bg: "bg-indigo-100", text: "text-indigo-900", border: "border-indigo-300", dot: "bg-indigo-500", badge: "bg-indigo-50 text-indigo-800 border-indigo-200" },
  mod:  { label: "修饰成分 / 状语", en: "Modifier", bg: "bg-amber-100", text: "text-amber-900", border: "border-amber-300", dot: "bg-amber-500", badge: "bg-amber-50 text-amber-800 border-amber-200" },
  conn: { label: "连接词 / 标点", en: "Connector", bg: "", text: "text-slate-600", border: "border-slate-200", dot: "bg-slate-400", badge: "bg-slate-50 text-slate-700 border-slate-200" }
};

const SENTENCE_CARDS = [
  {
    id: "DALIO-01",
    category: "Contrast & Non-restrictive Clause",
    categoryTone: "amber",
    difficulty: "L3 · Nested",
    rawSentence: "At the same time as money is essentially free for those who have money and creditworthiness, it is essentially unavailable to those who don't have money and creditworthiness, which contributes to the rising wealth, opportunity, and political gaps.",
    sourceUrl: ARTICLE_META.url,
    sourceLabel: "LinkedIn Pulse · Nov 2019",
    // Inline color-coded spans for the original sentence
    segments: [
      { text: "At the same time as ", role: "mod", note: "时间/对比状语引导词" },
      { text: "money is essentially free for those who have money and creditworthiness", role: "cl", note: "对比状语从句（内嵌 who 定语从句）" },
      { text: ", ", role: "conn" },
      { text: "it", role: "subj", note: "主句主语（指代 money）" },
      { text: " ", role: "conn" },
      { text: "is", role: "pred", note: "主句系动词" },
      { text: " ", role: "conn" },
      { text: "essentially unavailable", role: "obj", note: "主句表语（核心判断）" },
      { text: " ", role: "conn" },
      { text: "to those who don't have money and creditworthiness", role: "mod", note: "对象状语（内嵌 who 定语从句）" },
      { text: ", ", role: "conn" },
      { text: "which contributes to the rising wealth, opportunity, and political gaps.", role: "cl", note: "非限制性定语从句（指代前面整件事的结果）" }
    ],
    skeleton: [
      "At the same time as [A is free for X]",
      "it (money) is unavailable to Y",
      "which contributes to [rising gaps]"
    ],
    nestedTree: [
      {
        level: 0, role: "mod", tag: "Contrast Clause",
        text: "At the same time as money is essentially free for those [who ...]",
        explain: "交代前半幅画面：资金对有钱有信用的人来说几乎免费。",
        children: [
          { level: 1, role: "cl", tag: "Nested Relative Clause", text: "who have money and creditworthiness", explain: "修饰 those，明确“免费资金”的获得者是谁。" }
        ]
      },
      {
        level: 0, role: "subj", tag: "Main Clause",
        text: "it is essentially unavailable to those [who ...]",
        explain: "核心对照：同一笔钱，对没钱没信用的人来说却几乎拿不到。",
        children: [
          { level: 1, role: "mod", tag: "Target Phrase", text: "to those who don't have money and creditworthiness", explain: "通过重复结构强化“有 vs 没有”的镜像反差。" }
        ]
      },
      {
        level: 0, role: "cl", tag: "Result Clause",
        text: "which contributes to the rising wealth, opportunity, and political gaps.",
        explain: "which 回指前面“冰火两重天”的整个现象，说明它最终推高了三重鸿沟。"
      }
    ],
    vocab: [
      { word: "essentially", pos: "adv.", meaning: "本质上、几乎（缓和绝对语气，表示“事实上差不多如此”）" },
      { word: "creditworthiness", pos: "n.", meaning: "信用资质、偿债信用度（金融高频词，由 credit + worthiness 构成）" },
      { word: "unavailable to", pos: "phrase", meaning: "对……而言无法获得 / 不可用" },
      { word: "contribute to", pos: "v. phrase", meaning: "促成、导致、加剧（在负面语境下常译为“加剧”）" },
      { word: "political gaps", pos: "n. phrase", meaning: "政治鸿沟 / 政治撕裂（与财富、机会并列，构成三重分化）" }
    ],
    b1Plain: "Money is almost free for rich, trusted borrowers, but people without money or good credit cannot get it at all. This makes inequality in wealth, chances, and politics grow wider.",
    meaningZh: "在资金对原本就拥有财富和良好信用的人来说几乎“免费”的同时，那些缺乏资金和信用的人却根本无法获得资金，而这种两极分化进一步加剧了日益扩大的财富、机会与政治鸿沟。",
    pattern: "At the same time as [A] is [X] for those who [C], it is [Y] to those who don't [C], which contributes to [Z].",
    patternNote: "用镜像重复结构（those who [C] vs. those who don't [C]）制造强烈反差，最后接 , which contributes to ... 一口气引出宏观后果。"
  },

  {
    id: "DALIO-02",
    category: "Reason + Contrast + Condition",
    categoryTone: "indigo",
    difficulty: "L4 · Multi-layer",
    rawSentence: "In some cases venture capital investors are pushing money onto startups that don't want more money because they already have more than enough; but the investors are threatening to harm these companies by providing enormous support to their startup competitors if they don't take the money.",
    sourceUrl: ARTICLE_META.url,
    sourceLabel: "LinkedIn Pulse · Nov 2019",
    segments: [
      { text: "In some cases ", role: "mod", note: "范围状语" },
      { text: "venture capital investors", role: "subj", note: "前半句主语" },
      { text: " ", role: "conn" },
      { text: "are pushing", role: "pred", note: "前半句谓语（进行时强调普遍正在发生）" },
      { text: " ", role: "conn" },
      { text: "money", role: "obj", note: "宾语" },
      { text: " ", role: "conn" },
      { text: "onto startups", role: "mod", note: "方向/对象介词短语" },
      { text: " ", role: "conn" },
      { text: "that don't want more money because they already have more than enough", role: "cl", note: "定语从句（内嵌 because 原因状语从句）" },
      { text: "; but ", role: "conn" },
      { text: "the investors", role: "subj", note: "后半句主语" },
      { text: " ", role: "conn" },
      { text: "are threatening to harm", role: "pred", note: "后半句谓语" },
      { text: " ", role: "conn" },
      { text: "these companies", role: "obj", note: "宾语（回指 startups）" },
      { text: " ", role: "conn" },
      { text: "by providing enormous support to their startup competitors", role: "mod", note: "方式状语（说明威胁手段）" },
      { text: " ", role: "conn" },
      { text: "if they don't take the money.", role: "cl", note: "条件状语从句（说明触发条件）" }
    ],
    skeleton: [
      "VC investors are pushing money onto startups",
      "but they threaten to harm them",
      "by supporting competitors if refused"
    ],
    nestedTree: [
      {
        level: 0, role: "subj", tag: "Clause 1 · Paradox",
        text: "In some cases venture capital investors are pushing money onto startups [that ...]",
        explain: "描述资本过剩时的荒诞画面：投资方硬把钱塞给初创公司。",
        children: [
          {
            level: 1, role: "cl", tag: "Relative Clause",
            text: "that don't want more money",
            explain: "修饰 startups：这些初创公司根本不想再拿钱。",
            children: [
              { level: 2, role: "mod", tag: "Nested Reason", text: "because they already have more than enough", explain: "解释不想拿钱的原因：账上的钱已经绰绰有余。" }
            ]
          }
        ]
      },
      {
        level: 0, role: "pred", tag: "Clause 2 · Threat (but)",
        text: "the investors are threatening to harm these companies [by ...] [if ...]",
        explain: "揭示反常行为背后的强迫机制：不收钱就会被惩罚。",
        children: [
          { level: 1, role: "mod", tag: "Means (by ...)", text: "by providing enormous support to their startup competitors", explain: "惩罚手段：转身把巨额资源砸给它们的竞争对手。" },
          { level: 1, role: "cl", tag: "Condition (if ...)", text: "if they don't take the money", explain: "触发条件：只要这些初创公司拒绝接受投资。" }
        ]
      }
    ],
    vocab: [
      { word: "venture capital investors", pos: "n. phrase", meaning: "风险投资人（VC），专门投资高成长初创企业的资本方" },
      { word: "push A onto B", pos: "v. phrase", meaning: "把 A 强行塞给/推销给 B（带有“对方并不情愿”的色彩）" },
      { word: "more than enough", pos: "phrase", meaning: "绰绰有余、远超所需" },
      { word: "threaten to do", pos: "v. phrase", meaning: "威胁要做某事（在此指施压逼迫对方就范）" },
      { word: "enormous support", pos: "n. phrase", meaning: "巨额扶持/强力支持（不仅指资金，也指背书与资源）" }
    ],
    b1Plain: "Sometimes VC investors force cash onto startups that do not need any more. If a startup refuses, the investors warn that they will give huge backing to its rivals instead.",
    meaningZh: "在某些情况下，风投机构正把资金强行塞给那些根本不想再融资的初创公司——因为它们手头的钱已经绰绰有余；但如果这些公司拒绝收钱，投资者就会威胁转而大力扶持它们的竞争对手，从而伤害它们。",
    pattern: "[Agent] is pushing [X] onto [Target] that doesn't want [X] because [Reason]; but [Agent] is threatening to [Action A] by [Means] if [Target] doesn't [Comply].",
    patternNote: "专门用来剖析“被迫接受交易 / 囚徒困境”式博弈：分号前半段交代“对方不想要”，后半段用 but + threaten + by + if 交代“不接受的代价”。"
  },

  {
    id: "DALIO-03",
    category: "Participle + Negation",
    categoryTone: "emerald",
    difficulty: "L2 · Classic",
    rawSentence: "Central banks have injected an enormous amount of money into the world, pushing up asset prices across the board without having any meaningful effect on economic growth or inflation.",
    sourceUrl: ARTICLE_META.url,
    sourceLabel: "LinkedIn Pulse · Nov 2019",
    segments: [
      { text: "Central banks", role: "subj", note: "主语" },
      { text: " ", role: "conn" },
      { text: "have injected", role: "pred", note: "谓语（现在完成时：强调动作已持续产生影响）" },
      { text: " ", role: "conn" },
      { text: "an enormous amount of money", role: "obj", note: "宾语" },
      { text: " ", role: "conn" },
      { text: "into the world", role: "mod", note: "方向状语" },
      { text: ", ", role: "conn" },
      { text: "pushing up asset prices across the board", role: "mod", note: "现在分词短语作结果状语（产生了什么副作用）" },
      { text: " ", role: "conn" },
      { text: "without having any meaningful effect on economic growth or inflation.", role: "mod", note: "否定介词短语（未达成原本想实现的目标）" }
    ],
    skeleton: [
      "Central banks have injected money",
      "pushing up asset prices across the board",
      "without affecting growth or inflation"
    ],
    nestedTree: [
      {
        level: 0, role: "subj", tag: "Main Action",
        text: "Central banks have injected an enormous amount of money into the world",
        explain: "描述政策举措：央行向全球市场注入了天量流动性。"
      },
      {
        level: 0, role: "mod", tag: "Result (-ing)",
        text: "pushing up asset prices across the board",
        explain: "紧跟逗号的 -ing 短语，说明上述注水动作直接推高了各类资产价格。",
        children: [
          { level: 1, role: "mod", tag: "Unmet Goal (without)", text: "without having any meaningful effect on economic growth or inflation", explain: "用 without 反转落差：对真正的经济增长或通胀却几乎毫无实质效果。" }
        ]
      }
    ],
    vocab: [
      { word: "inject ... into", pos: "v. phrase", meaning: "向……注入（常用于流动性、资金、活力）" },
      { word: "push up", pos: "v. phrase", meaning: "推高、抬升（如价格、成本、估值）" },
      { word: "across the board", pos: "idiom", meaning: "全面地、无一例外地（所有板块/资产普涨）" },
      { word: "meaningful effect", pos: "n. phrase", meaning: "实质性影响、有意义的效果" },
      { word: "inflation", pos: "n.", meaning: "通货膨胀（物价总水平持续上涨）" }
    ],
    b1Plain: "Central banks put a huge amount of money into the economy. This made asset prices rise everywhere, but it did not really boost economic growth or inflation.",
    meaningZh: "各国央行向全球注入了巨额资金，全面推高了资产价格，却没有对经济增长或通货膨胀产生任何实质性影响。",
    pattern: "[Subject] has [Action A], pushing up [Outcome B] across the board without having any meaningful effect on [Goal C].",
    patternNote: "评价“花大力气却没治本”的万能句式：主句写投入，-ing 写副产品/表面指标飙升，without 写核心目标完全没动。"
  },

  {
    id: "DALIO-04",
    category: "Concession + Dual Reasons",
    categoryTone: "amber",
    difficulty: "L2 · Argument",
    rawSentence: "While none of these three paths are good, printing money is the easiest path because it is the most hidden way of creating a wealth transfer and it tends to make asset prices rise.",
    sourceUrl: ARTICLE_META.url,
    sourceLabel: "LinkedIn Pulse · Nov 2019",
    segments: [
      { text: "While none of these three paths are good", role: "cl", note: "让步状语从句（While = 尽管/虽然）" },
      { text: ", ", role: "conn" },
      { text: "printing money", role: "subj", note: "主句主语（动名词短语）" },
      { text: " ", role: "conn" },
      { text: "is", role: "pred", note: "主句系动词" },
      { text: " ", role: "conn" },
      { text: "the easiest path", role: "obj", note: "主句表语（核心判断）" },
      { text: " ", role: "conn" },
      { text: "because it is the most hidden way of creating a wealth transfer and it tends to make asset prices rise.", role: "cl", note: "原因状语从句（内含 and 并列两个原因）" }
    ],
    skeleton: [
      "While none of the three paths are good",
      "printing money is the easiest path",
      "because [most hidden] AND [assets rise]"
    ],
    nestedTree: [
      {
        level: 0, role: "cl", tag: "Concession (While)",
        text: "While none of these three paths are good",
        explain: "开场表明立场：三个选项全都有弊端，没有哪个是完美的。"
      },
      {
        level: 0, role: "subj", tag: "Main Claim",
        text: "printing money is the easiest path",
        explain: "在都不好的选项里，“印钞”是执行阻力最小的那一条。"
      },
      {
        level: 0, role: "cl", tag: "Reason (because)",
        text: "because [理由 1] and [理由 2]",
        explain: "解释为什么印钞政治/操作阻力最小：",
        children: [
          { level: 1, role: "obj", tag: "Reason 1 (Hidden)", text: "it is the most hidden way of creating a wealth transfer", explain: "它是实现财富转移最不易察觉、最隐蔽的方式。" },
          { level: 1, role: "pred", tag: "Reason 2 (Feels Good)", text: "it tends to make asset prices rise", explain: "而且它往往会让资产价格上涨（短期大家感觉变富了）。" }
        ]
      }
    ],
    vocab: [
      { word: "while", pos: "conj.", meaning: "尽管、虽然（置于句首引导让步，不表示“同时”）" },
      { word: "the easiest path", pos: "n. phrase", meaning: "阻力最小的路、最省事的选择" },
      { word: "hidden way", pos: "n. phrase", meaning: "隐蔽的方式（大众不易直接感知到自己在买单）" },
      { word: "wealth transfer", pos: "n. phrase", meaning: "财富转移（价值从一个群体流向另一个群体）" },
      { word: "tend to", pos: "v. phrase", meaning: "往往会、倾向于（表达大概率趋势，语气审慎）" }
    ],
    b1Plain: "Although all three choices are bad, printing money is the easiest one to pick. It moves wealth in a way people barely notice, and it usually pushes asset prices up.",
    meaningZh: "尽管这三条路径都不理想，但印钞是最容易走的一条路，因为它是制造财富转移最隐蔽的方式，而且往往会让资产价格上涨。",
    pattern: "While none of [Options] are good, [Option X] is the easiest path because it is the most [Adj] way of [Effect A] and it tends to [Effect B].",
    patternNote: "非常适合商业/政策复盘：先承认“没有完美方案”，再点出决策者为何偏好某条路（隐蔽性 + 短期甜头）。"
  },

  {
    id: "DALIO-05",
    category: "in which Clause + Appositive",
    categoryTone: "indigo",
    difficulty: "L3 · Formal",
    rawSentence: "This whole dynamic in which sound finance is being thrown out the window will continue and probably accelerate, especially in the reserve currency countries and their currencies—i.e., in the US, Europe, and Japan, and in the dollar, euro, and yen.",
    sourceUrl: ARTICLE_META.url,
    sourceLabel: "LinkedIn Pulse · Nov 2019",
    segments: [
      { text: "This whole dynamic", role: "subj", note: "主语" },
      { text: " ", role: "conn" },
      { text: "in which sound finance is being thrown out the window", role: "cl", note: "定语从句（in which 修饰 dynamic，解释这股动态具体指什么）" },
      { text: " ", role: "conn" },
      { text: "will continue and probably accelerate", role: "pred", note: "并列谓语（趋势判断）" },
      { text: ", ", role: "conn" },
      { text: "especially in the reserve currency countries and their currencies", role: "mod", note: "范围限定状语（点出重点发生区域）" },
      { text: "—i.e., ", role: "conn" },
      { text: "in the US, Europe, and Japan, and in the dollar, euro, and yen.", role: "mod", note: "破折号同位举例（一一对应前面的国家与货币）" }
    ],
    skeleton: [
      "This whole dynamic [in which ...]",
      "will continue and probably accelerate",
      "especially in [group] — i.e., [A, B, and C]"
    ],
    nestedTree: [
      {
        level: 0, role: "subj", tag: "Subject",
        text: "This whole dynamic [in which ...]",
        explain: "核心名词 dynamic 后面立刻紧跟定语从句，阅读时要跳过从句找到后面的 will continue。",
        children: [
          { level: 1, role: "cl", tag: "in which Clause", text: "in which sound finance is being thrown out the window", explain: "交代这股动态的内涵：稳健财政原则正被彻底抛弃。" }
        ]
      },
      {
        level: 0, role: "pred", tag: "Predicate (Forecast)",
        text: "will continue and probably accelerate",
        explain: "判断趋势不仅不会停，甚至大概率还会加速。"
      },
      {
        level: 0, role: "mod", tag: "Scope + Examples",
        text: "especially in the reserve currency countries and their currencies",
        explain: "缩小重点观察范围：储备货币国家及其货币。",
        children: [
          { level: 1, role: "mod", tag: "—i.e. Examples", text: "in the US, Europe, and Japan, and in the dollar, euro, and yen", explain: "用 i.e.（即）给出两组严格平行的具体例子。" }
        ]
      }
    ],
    vocab: [
      { word: "dynamic", pos: "n.", meaning: "（复杂的）动态机制、互动局面、演变态势" },
      { word: "sound finance", pos: "n. phrase", meaning: "稳健财政（量入为出、严守纪律的传统财政原则）" },
      { word: "throw ... out the window", pos: "idiom", meaning: "把……彻底抛诸脑后 / 完全弃之不顾" },
      { word: "reserve currency", pos: "n. phrase", meaning: "储备货币（各国央行广泛持有的国际货币）" },
      { word: "i.e. (id est)", pos: "abbr.", meaning: "即、也就是说（用于精确解释或完整列举，不同于 e.g. 举例）" }
    ],
    b1Plain: "This trend of ignoring careful financial rules will keep going and likely get faster. This is especially true for major reserve-currency regions and their money—the US, Europe, and Japan, and the dollar, euro, and yen.",
    meaningZh: "这股“稳健财政原则被彻底抛诸脑后”的整体趋势将会持续，而且很可能会加速——尤其是在主要储备货币国家及其货币中，也就是美国、欧洲和日本，以及美元、欧元和日元。",
    pattern: "This whole dynamic in which [Phenomenon] will continue and probably accelerate, especially in [Group]—i.e., [Examples].",
    patternNote: "主语和谓语被 `in which` 从句拉开距离时，先抓 `dynamic ... will continue` 主干，再用破折号后的 `i.e.` 锁定具体对象。"
  }
];

// ---------------------------------------------------------------------------
// 2.2 Isomorphic Question Bank
// Each card has 3 hand-crafted isomorphic questions across different domains.
// ALL questions test TRUE MEANING & LOGIC comprehension, NOT grammar terms!
// ---------------------------------------------------------------------------

const HANDCRAFTED_QUIZZES = {
  "DALIO-01": [
    {
      id: "D1-Q1",
      domain: "教育与职业发展",
      sentence: "At the same time as advanced training is essentially free for those who already hold elite credentials and company sponsorship, it is essentially out of reach for those who don't have such credentials or backing, which widens the skill, income, and mobility gaps.",
      segments: [
        { text: "At the same time as ", role: "mod" },
        { text: "advanced training is essentially free for those who already hold elite credentials and company sponsorship", role: "cl" },
        { text: ", ", role: "conn" },
        { text: "it", role: "subj" }, { text: " ", role: "conn" },
        { text: "is", role: "pred" }, { text: " ", role: "conn" },
        { text: "essentially out of reach", role: "obj" }, { text: " ", role: "conn" },
        { text: "for those who don't have such credentials or backing", role: "mod" },
        { text: ", ", role: "conn" },
        { text: "which widens the skill, income, and mobility gaps.", role: "cl" }
      ],
      vocab: [
        { word: "elite credentials", meaning: "顶尖学历/名校或头部机构的背书资历" },
        { word: "out of reach", meaning: "遥不可及、难以获得" },
        { word: "mobility gaps", meaning: "阶层/职业流动性的差距" }
      ],
      meaningZh: "当高端培训对本身就拥有顶尖资历和公司资助的人来说几乎免费时，它对缺乏这些条件的人却几乎遥不可及，而这种局面进一步拉大了技能、收入与阶层流动性差距。",
      prompt: "根据这句话，以下哪种理解最准确？",
      options: [
        { text: "缺乏资历的人反而更容易获得公司资助的高端培训，从而缩小差距。", correct: false, why: "与原句相反：原句明确指出对没有资历和资助的人来说培训是 out of reach（遥不可及）。" },
        { text: "拥有优势的人几乎免费就能继续深造，而缺少条件的人却难以参与，这进一步拉大了三类差距。", correct: true, why: "准确把握了镜像对比关系，以及 which 回指整件事并导致 gaps 扩大的因果链条。" },
        { text: "因为技能和收入差距不断扩大，顶尖机构才开始取消对高端培训的收费。", correct: false, why: "因果倒置：gaps 扩大是结果（which widens...），而不是原因。" },
        { text: "只要所有人都努力工作，高端培训就会自然变得免费且人人可得。", correct: false, why: "过度臆测：原句并未给出解决方式或乐观预测。" }
      ]
    },
    {
      id: "D1-Q2",
      domain: "医疗与健康资源",
      sentence: "At the same time as preventive screening is essentially effortless for those who have comprehensive insurance and flexible schedules, it is essentially inaccessible to those who don't have insurance or paid leave, which deepens the longevity, productivity, and trust gaps.",
      segments: [
        { text: "At the same time as ", role: "mod" },
        { text: "preventive screening is essentially effortless for those who have comprehensive insurance and flexible schedules", role: "cl" },
        { text: ", ", role: "conn" },
        { text: "it", role: "subj" }, { text: " ", role: "conn" },
        { text: "is", role: "pred" }, { text: " ", role: "conn" },
        { text: "essentially inaccessible", role: "obj" }, { text: " ", role: "conn" },
        { text: "to those who don't have insurance or paid leave", role: "mod" },
        { text: ", ", role: "conn" },
        { text: "which deepens the longevity, productivity, and trust gaps.", role: "cl" }
      ],
      vocab: [
        { word: "preventive screening", meaning: "预防性筛查/体检" },
        { word: "flexible schedules", meaning: "弹性工作时间" },
        { word: "paid leave", meaning: "带薪休假" }
      ],
      meaningZh: "在预防性筛查对拥有全面保险和弹性时间的人来说几乎轻而易举的同时，对没有保险或带薪假期的人却几乎无法触及，这加剧了寿命、生产力与社会信任的差距。",
      prompt: "这句话主要想说明什么现象？",
      options: [
        { text: "预防性筛查本身非常昂贵，所以连有全面保险的人也很难安排。", correct: false, why: "偷换意思：原句说对有全面保险和弹性时间的人是 essentially effortless（几乎毫不费力）。" },
        { text: "缺乏保险和带薪假期让人很难做体检，而有条件的人却非常方便，这种不对称拉大了寿命、生产力和信任差距。", correct: true, why: "完整还原了同一件事在两类人群间的反差及后续连锁影响。" },
        { text: "社会信任差距的缩小让更多人主动购买了全面保险。", correct: false, why: "逻辑完全颠倒：原句说的是 deepens（加深）而非缩小，且是结果而非原因。" },
        { text: "只要医院延长门诊时间，就能彻底消除保险制度带来的差异。", correct: false, why: "无中生有：原句没有提到延长门诊时间。" }
      ]
    },
    {
      id: "D1-Q3",
      domain: "人工智能与科技",
      sentence: "At the same time as frontier AI tools are essentially abundant for those who possess strong hardware and proprietary data, they are essentially restricted to those who don't have computing resources or clean datasets, which accelerates the innovation, margin, and competitiveness gaps.",
      segments: [
        { text: "At the same time as ", role: "mod" },
        { text: "frontier AI tools are essentially abundant for those who possess strong hardware and proprietary data", role: "cl" },
        { text: ", ", role: "conn" },
        { text: "they", role: "subj" }, { text: " ", role: "conn" },
        { text: "are", role: "pred" }, { text: " ", role: "conn" },
        { text: "essentially restricted", role: "obj" }, { text: " ", role: "conn" },
        { text: "to those who don't have computing resources or clean datasets", role: "mod" },
        { text: ", ", role: "conn" },
        { text: "which accelerates the innovation, margin, and competitiveness gaps.", role: "cl" }
      ],
      vocab: [
        { word: "frontier AI tools", meaning: "前沿人工智能工具" },
        { word: "proprietary data", meaning: "专有/私有数据" },
        { word: "margin", meaning: "利润率" }
      ],
      meaningZh: "当前沿 AI 工具对拥有强大硬件和专有数据的团队而言几乎唾手可得时，对缺乏算力和干净数据集的人却严重受限，这加速了创新、利润率与竞争力的分化。",
      prompt: "以下哪项最符合这句话的真实含义？",
      options: [
        { text: "拥有强大硬件和专有数据的人可以充分使用前沿 AI，而缺少算力和干净数据的人则受到限制，从而拉大了三方面差距。", correct: true, why: "准确对应了 abundant vs. restricted 的对比，以及 accelerating gaps 的后果。" },
        { text: "前沿 AI 工具对所有企业都同样稀缺，所以竞争格局保持稳定。", correct: false, why: "与原句核心矛盾：abundant（充裕）说明对头部玩家并不稀缺。" },
        { text: "创新能力的差距主要源于大家都不愿意使用前沿 AI 工具。", correct: false, why: "歪曲原因：是缺乏算力和数据导致使用受限，而不是主观不愿意。" },
        { text: "干净数据集只会影响创新，而不会对利润率或竞争力造成影响。", correct: false, why: "遗漏信息：原句明确并列了 innovation, margin, and competitiveness gaps。" }
      ]
    }
  ],

  "DALIO-02": [
    {
      id: "D2-Q1",
      domain: "企业软件与渠道博弈",
      sentence: "In some cases software giants are pushing extra modules onto mid-sized firms that don't want more features because their current workflow is already more than sufficient; but the giants are threatening to sideline these firms by offering massive discounts to their direct rivals if they don't upgrade the bundle.",
      segments: [
        { text: "In some cases ", role: "mod" },
        { text: "software giants", role: "subj" }, { text: " ", role: "conn" },
        { text: "are pushing", role: "pred" }, { text: " ", role: "conn" },
        { text: "extra modules", role: "obj" }, { text: " ", role: "conn" },
        { text: "onto mid-sized firms", role: "mod" }, { text: " ", role: "conn" },
        { text: "that don't want more features because their current workflow is already more than sufficient", role: "cl" },
        { text: "; but ", role: "conn" },
        { text: "the giants", role: "subj" }, { text: " ", role: "conn" },
        { text: "are threatening to sideline", role: "pred" }, { text: " ", role: "conn" },
        { text: "these firms", role: "obj" }, { text: " ", role: "conn" },
        { text: "by offering massive discounts to their direct rivals", role: "mod" }, { text: " ", role: "conn" },
        { text: "if they don't upgrade the bundle.", role: "cl" }
      ],
      vocab: [
        { word: "push A onto B", meaning: "把 A 硬塞给 B" },
        { word: "sideline", meaning: "边缘化、排挤出局" },
        { word: "upgrade the bundle", meaning: "升级套餐/捆绑包" }
      ],
      meaningZh: "在某些情况下，软件巨头正把额外模块强推给其实并不想要更多功能的中型企业（因为它们现有的工作流已经完全够用）；但如果这些企业不升级套餐，巨头就威胁给它们的直接竞争对手巨额折扣，借此将它们边缘化。",
      prompt: "中型企业为什么面临两难处境？",
      options: [
        { text: "它们急需更多新功能，但软件巨头拒绝提供折扣。", correct: false, why: "与原句相反：它们根本 don't want more features（不需要更多功能）。" },
        { text: "它们现有流程其实已经够用，但如果拒绝购买额外模块，软件巨头可能会通过大力让利对手来排挤它们。", correct: true, why: "精准抓住了“主观不需要”和“拒绝就会被扶持对手施压”的博弈结构。" },
        { text: "只要中型企业升级套餐，竞争对手就会立刻倒闭。", correct: false, why: "过度推断：原句只说“不升级可能会被威胁边缘化”。" },
        { text: "因为软件巨头主动给所有客户降价，中型企业才决定更换软件。", correct: false, why: "错读条件：massive discounts 是用来威胁扶持 direct rivals 的筹码。" }
      ]
    },
    {
      id: "D2-Q2",
      domain: "流媒体与内容发行",
      sentence: "In some cases streaming platforms are pushing exclusive contracts onto creators who don't want stricter terms because their existing audience already pays more than enough; but the platforms are threatening to bury these creators by funneling heavy promotion to their competing channels if they don't sign the deal.",
      segments: [
        { text: "In some cases ", role: "mod" },
        { text: "streaming platforms", role: "subj" }, { text: " ", role: "conn" },
        { text: "are pushing", role: "pred" }, { text: " ", role: "conn" },
        { text: "exclusive contracts", role: "obj" }, { text: " ", role: "conn" },
        { text: "onto creators", role: "mod" }, { text: " ", role: "conn" },
        { text: "who don't want stricter terms because their existing audience already pays more than enough", role: "cl" },
        { text: "; but ", role: "conn" },
        { text: "the platforms", role: "subj" }, { text: " ", role: "conn" },
        { text: "are threatening to bury", role: "pred" }, { text: " ", role: "conn" },
        { text: "these creators", role: "obj" }, { text: " ", role: "conn" },
        { text: "by funneling heavy promotion to their competing channels", role: "mod" }, { text: " ", role: "conn" },
        { text: "if they don't sign the deal.", role: "cl" }
      ],
      vocab: [
        { word: "bury", meaning: "（在算法/流量上）埋没、雪藏" },
        { word: "funnel ... to", meaning: "把（流量/资源）定向导流给" },
        { word: "exclusive contracts", meaning: "独家签约合同" }
      ],
      meaningZh: "在某些情况下，流媒体平台正在向原本不愿接受更严苛条款的创作者强推独家合同——因为他们现有的观众已经足以养活自己；但如果创作者不签约，平台就威胁把重磅推广资源倾斜给竞争频道，从而将他们埋没。",
      prompt: "根据原句，如果创作者拒绝签署独家合同，可能发生什么？",
      options: [
        { text: "平台会威胁将大量推广流量导给竞争频道，让这些创作者被埋没。", correct: true, why: "准确对应了 threatening to bury ... by funneling heavy promotion ... if they don't sign。" },
        { text: "创作者会因为现有观众不再付费而主动要求更严苛的条款。", correct: false, why: "完全相反：现有观众 already pays more than enough。" },
        { text: "平台会永久删除竞争频道，转而保护不签约的创作者。", correct: false, why: "逻辑反向：平台是帮竞争频道推广来施压创作者。" },
        { text: "创作者与平台之间达成了一项对双方都完全无害的自由协议。", correct: false, why: "忽略了 pushing 与 threatening 所表达的强迫色彩。" }
      ]
    },
    {
      id: "D2-Q3",
      domain: "全球供应链谈判",
      sentence: "In some cases dominant retailers are pushing overnight restocking onto suppliers that don't want faster deadlines because their current warehouses already run more than smoothly; but the retailers are threatening to drop these suppliers by shifting bulk orders to their regional rivals if they don't accept the mandate.",
      segments: [
        { text: "In some cases ", role: "mod" },
        { text: "dominant retailers", role: "subj" }, { text: " ", role: "conn" },
        { text: "are pushing", role: "pred" }, { text: " ", role: "conn" },
        { text: "overnight restocking", role: "obj" }, { text: " ", role: "conn" },
        { text: "onto suppliers", role: "mod" }, { text: " ", role: "conn" },
        { text: "that don't want faster deadlines because their current warehouses already run more than smoothly", role: "cl" },
        { text: "; but ", role: "conn" },
        { text: "the retailers", role: "subj" }, { text: " ", role: "conn" },
        { text: "are threatening to drop", role: "pred" }, { text: " ", role: "conn" },
        { text: "these suppliers", role: "obj" }, { text: " ", role: "conn" },
        { text: "by shifting bulk orders to their regional rivals", role: "mod" }, { text: " ", role: "conn" },
        { text: "if they don't accept the mandate.", role: "cl" }
      ],
      vocab: [
        { word: "overnight restocking", meaning: "隔夜补货" },
        { word: "drop", meaning: "踢出合作名单、中止合作" },
        { word: "mandate", meaning: "强制性要求、硬性规定" }
      ],
      meaningZh: "在某些情况下，强势零售商正向那些不想接受更快交期的供应商强推隔夜补货——因为它们的仓库目前运转已经十分顺畅；但如果不接受这一硬性要求，零售商就威胁把大宗订单转移给区域竞争对手，从而踢掉这些供应商。",
      prompt: "这句话对供应链中双方的关系描述最准确的是？",
      options: [
        { text: "供应商为了解决仓库运转混乱的问题，请求零售商推行隔夜补货。", correct: false, why: "与原句相反：现有仓库 already run more than smoothly。" },
        { text: "供应商本来不需要更紧的交期，但面临“不答应就丢掉大宗订单”的威胁。", correct: true, why: "准确概括了需求不匹配与威胁机制。" },
        { text: "区域竞争对手拒绝接受零售商的订单，迫使零售商妥协。", correct: false, why: "原句未提及竞争对手拒绝订单。" },
        { text: "即使供应商接受隔夜补货，零售商也一定会把订单转给对手。", correct: false, why: "错读条件：转单是针对 if they don't accept the mandate 的威胁。" }
      ]
    }
  ],

  "DALIO-03": [
    {
      id: "D3-Q1",
      domain: "城市交通治理",
      sentence: "City planners have poured billions of dollars into widening highways, driving up short-term construction jobs across the board without having any meaningful effect on rush-hour congestion or air quality.",
      segments: [
        { text: "City planners", role: "subj" }, { text: " ", role: "conn" },
        { text: "have poured", role: "pred" }, { text: " ", role: "conn" },
        { text: "billions of dollars", role: "obj" }, { text: " ", role: "conn" },
        { text: "into widening highways", role: "mod" },
        { text: ", ", role: "conn" },
        { text: "driving up short-term construction jobs across the board", role: "mod" },
        { text: " ", role: "conn" },
        { text: "without having any meaningful effect on rush-hour congestion or air quality.", role: "mod" }
      ],
      vocab: [
        { word: "pour ... into", meaning: "把大量资金投入到" },
        { word: "across the board", meaning: "全面地、普遍地" },
        { word: "rush-hour congestion", meaning: "高峰期交通拥堵" }
      ],
      meaningZh: "城市规划者砸下数十亿美元拓宽高速公路，全面拉高了短期建筑业就业，却对高峰期拥堵或空气质量没有任何实质性改善。",
      prompt: "拓宽高速公路的实际效果是什么？",
      options: [
        { text: "既全面增加了短期建筑岗位，又彻底解决了高峰期拥堵。", correct: false, why: "漏看了关键否定词 without（没有带来实质性影响）。" },
        { text: "虽然全面带动了短期建筑就业，但并没有实质性改善拥堵和空气质量。", correct: true, why: "正确区分了实际产生的副产品（jobs up）和落空的核心目标（without meaningful effect）。" },
        { text: "空气质量改善后，城市规划者才决定减少道路建设投入。", correct: false, why: "与句意和时序完全不符。" },
        { text: "短期建筑就业人数大幅下降，导致高速公路无法完工。", correct: false, why: "把 driving up（推高/增加）读反了。" }
      ]
    },
    {
      id: "D3-Q2",
      domain: "企业内部管理",
      sentence: "Leadership has introduced a sweeping set of weekly dashboards, pushing up reporting volume across the board without having any meaningful effect on customer retention or delivery speed.",
      segments: [
        { text: "Leadership", role: "subj" }, { text: " ", role: "conn" },
        { text: "has introduced", role: "pred" }, { text: " ", role: "conn" },
        { text: "a sweeping set of weekly dashboards", role: "obj" },
        { text: ", ", role: "conn" },
        { text: "pushing up reporting volume across the board", role: "mod" },
        { text: " ", role: "conn" },
        { text: "without having any meaningful effect on customer retention or delivery speed.", role: "mod" }
      ],
      vocab: [
        { word: "a sweeping set of", meaning: "一整套大刀阔斧的/全面的" },
        { word: "reporting volume", meaning: "汇报/报表工作量" },
        { word: "customer retention", meaning: "客户留存率" }
      ],
      meaningZh: "管理层推行了一整套每周数据看板，全面推高了各部门的汇报量，却对客户留存或交付速度没有任何实质性帮助。",
      prompt: "这句话最贴近以下哪种评价？",
      options: [
        { text: "新的数据看板显著提高了客户留存率，只是汇报量略微增加。", correct: false, why: "忽略了 without having any meaningful effect，原句说的是几乎没有实质效果。" },
        { text: "管理层推行新看板后大家报表做得更多了，但核心业务指标并没有真正变好。", correct: true, why: "精准捕捉了“表面动作暴增，核心目标原地踏步”的句意。" },
        { text: "由于交付速度过快，管理层才决定取消所有每周看板。", correct: false, why: "逻辑无依据，原句没有说取消看板。" },
        { text: "汇报量减少后，团队才有精力关注客户留存。", correct: false, why: "把 pushing up（推高）看反了。" }
      ]
    },
    {
      id: "D3-Q3",
      domain: "农业与气候补贴",
      sentence: "Regulators have allocated massive subsidies to legacy crops, lifting land valuations across the board without having any meaningful effect on rural wages or soil resilience.",
      segments: [
        { text: "Regulators", role: "subj" }, { text: " ", role: "conn" },
        { text: "have allocated", role: "pred" }, { text: " ", role: "conn" },
        { text: "massive subsidies", role: "obj" }, { text: " ", role: "conn" },
        { text: "to legacy crops", role: "mod" },
        { text: ", ", role: "conn" },
        { text: "lifting land valuations across the board", role: "mod" },
        { text: " ", role: "conn" },
        { text: "without having any meaningful effect on rural wages or soil resilience.", role: "mod" }
      ],
      vocab: [
        { word: "allocate ... to", meaning: "把（资金/资源）拨给" },
        { word: "legacy crops", meaning: "传统老品种农作物" },
        { word: "soil resilience", meaning: "土壤生态韧性/恢复力" }
      ],
      meaningZh: "监管部门向传统农作物拨发了巨额补贴，全面抬高了农地估值，却没有对农村工资或土壤韧性产生任何实质性影响。",
      prompt: "作者借这句话最想传达的判断是？",
      options: [
        { text: "巨额补贴让土地估值普遍上涨，但并没有真正提升农民收入或改善土壤。", correct: true, why: "完整准确地还原了政策效果与局限。" },
        { text: "农民工资大幅上涨，间接推高了传统农作物的土地估值。", correct: false, why: "因果错位且与 without 否定事实相违背。" },
        { text: "传统农作物的土地估值下跌，促使监管部门加大了补贴。", correct: false, why: "把 lifting（抬高）理解反了。" },
        { text: "补贴对土壤韧性产生了立竿见影的积极效果。", correct: false, why: "正好与原句的 without 相反。" }
      ]
    }
  ],

  "DALIO-04": [
    {
      id: "D4-Q1",
      domain: "产品定价与商业策略",
      sentence: "While none of these three pricing models are ideal, adding hidden service fees is the easiest path because it is the most subtle way of preserving margins and it tends to keep headline prices low.",
      segments: [
        { text: "While none of these three pricing models are ideal", role: "cl" },
        { text: ", ", role: "conn" },
        { text: "adding hidden service fees", role: "subj" }, { text: " ", role: "conn" },
        { text: "is", role: "pred" }, { text: " ", role: "conn" },
        { text: "the easiest path", role: "obj" }, { text: " ", role: "conn" },
        { text: "because it is the most subtle way of preserving margins and it tends to keep headline prices low.", role: "cl" }
      ],
      vocab: [
        { word: "subtle way", meaning: "隐蔽/不易察觉的方式" },
        { word: "preserving margins", meaning: "保住利润率" },
        { word: "headline prices", meaning: "表面标价/宣传价" }
      ],
      meaningZh: "尽管这三种定价模式都不够理想，但增加隐性服务费是最容易采取的做法，因为它是保住利润率最不易察觉的方式，而且往往能让表面标价看起来很低。",
      prompt: "为什么商家最容易选择“增加隐性服务费”？",
      options: [
        { text: "因为它是三种方案中唯一完全没有缺点且最受顾客欢迎的方案。", correct: false, why: "忽略了让步前提 While none of these three pricing models are ideal（都不理想）。" },
        { text: "因为它在暗中保住利润率的同时，还能让表面标价维持低位，执行阻力最小。", correct: true, why: "准确概括了 and 连接的两个理由（隐蔽保利润 + 标价好看）。" },
        { text: "因为它会直接压低公司利润率，从而迫使竞争对手退出市场。", correct: false, why: "把 preserving margins（保住利润率）看反了。" },
        { text: "虽然顾客一眼就能看出服务费，但他们还是觉得标价变高了。", correct: false, why: "与 subtle（隐蔽）和 keep headline prices low 相反。" }
      ]
    },
    {
      id: "D4-Q2",
      domain: "技术债务与工程决策",
      sentence: "While none of these three migration options are painless, deferring the rewrite is the easiest path because it is the most invisible way of avoiding short-term downtime and it tends to make quarterly output look strong.",
      segments: [
        { text: "While none of these three migration options are painless", role: "cl" },
        { text: ", ", role: "conn" },
        { text: "deferring the rewrite", role: "subj" }, { text: " ", role: "conn" },
        { text: "is", role: "pred" }, { text: " ", role: "conn" },
        { text: "the easiest path", role: "obj" }, { text: " ", role: "conn" },
        { text: "because it is the most invisible way of avoiding short-term downtime and it tends to make quarterly output look strong.", role: "cl" }
      ],
      vocab: [
        { word: "defer", meaning: "推迟、延后" },
        { word: "short-term downtime", meaning: "短期停机/服务中断" },
        { word: "quarterly output", meaning: "季度产出" }
      ],
      meaningZh: "虽然这三个迁移选项没有一个是轻松无痛的，但推迟重写是最省事的路，因为它是避免短期停机最隐蔽的方式，而且往往能让季度产出看起来很亮眼。",
      prompt: "对“推迟重写”这一选项，作者的态度最接近？",
      options: [
        { text: "推迟重写虽然不是好方案，但因为它能隐蔽地避开短期停机并美化季度产出，所以最容易被选中。", correct: true, why: "精准保留了 While 的让步语气和两个原因。" },
        { text: "推迟重写会立刻导致系统严重停机，所以团队绝对不会选它。", correct: false, why: "与 avoiding short-term downtime 正好相反。" },
        { text: "这三个迁移方案中至少有一个完全没有阵痛。", correct: false, why: "错读了 none of these three ... are painless（一个都没有）。" },
        { text: "一旦推迟重写，季度产出就会立刻变得很难看。", correct: false, why: "与 make quarterly output look strong 相反。" }
      ]
    },
    {
      id: "D4-Q3",
      domain: "公共预算与环保政策",
      sentence: "While none of these three funding plans are fair, borrowing from future budgets is the easiest path because it is the most indirect way of shifting the cost and it tends to keep current voters calm.",
      segments: [
        { text: "While none of these three funding plans are fair", role: "cl" },
        { text: ", ", role: "conn" },
        { text: "borrowing from future budgets", role: "subj" }, { text: " ", role: "conn" },
        { text: "is", role: "pred" }, { text: " ", role: "conn" },
        { text: "the easiest path", role: "obj" }, { text: " ", role: "conn" },
        { text: "because it is the most indirect way of shifting the cost and it tends to keep current voters calm.", role: "cl" }
      ],
      vocab: [
        { word: "indirect way", meaning: "间接/不显眼的方式" },
        { word: "shift the cost", meaning: "转移成本" },
        { word: "keep voters calm", meaning: "安抚选民、避免引发当下不满" }
      ],
      meaningZh: "尽管这三个拨款方案都不算公平，但透支未来预算是阻力最小的路，因为它是转移成本最间接的方式，而且往往能让当下的选民保持平静。",
      prompt: "这句话解释了什么现象？",
      options: [
        { text: "当下选民更愿意立刻多缴税，因此反对透支未来预算。", correct: false, why: "与原句逻辑相反。" },
        { text: "在都不公平的方案里，透支未来预算因为能间接转嫁成本且不易激怒当下选民，所以最容易被采用。", correct: true, why: "完全匹配句子的让步前提与双原因论证。" },
        { text: "透支未来预算能彻底消除政策成本，让所有人受益。", correct: false, why: "偷换概念：是 shifting the cost（转移成本），而不是消除成本。" },
        { text: "因为这三种方案都很公平，决策者可以随便选一个。", correct: false, why: "错读了 While none of ... are fair。" }
      ]
    }
  ],

  "DALIO-05": [
    {
      id: "D5-Q1",
      domain: "数字媒体与内容生态",
      sentence: "This whole trend in which rigorous reporting is being pushed aside for quick clicks will persist and probably intensify, especially in the largest entertainment markets and their platforms—i.e., in North America, China, and India, and in short-video feeds, social apps, and live streams.",
      segments: [
        { text: "This whole trend", role: "subj" }, { text: " ", role: "conn" },
        { text: "in which rigorous reporting is being pushed aside for quick clicks", role: "cl" }, { text: " ", role: "conn" },
        { text: "will persist and probably intensify", role: "pred" },
        { text: ", ", role: "conn" },
        { text: "especially in the largest entertainment markets and their platforms", role: "mod" },
        { text: "—i.e., ", role: "conn" },
        { text: "in North America, China, and India, and in short-video feeds, social apps, and live streams.", role: "mod" }
      ],
      vocab: [
        { word: "rigorous reporting", meaning: "严谨的深度新闻报道" },
        { word: "push aside", meaning: "被挤到一边、被忽视" },
        { word: "persist and intensify", meaning: "持续并加剧" }
      ],
      meaningZh: "这股“为了快速点击量而把严谨报道挤到一边”的整体趋势将会持续，而且很可能加剧——尤其是在最大的娱乐市场及其平台中，也就是北美、中国和印度，以及短视频信息流、社交应用和直播平台。",
      prompt: "这句话对“严谨报道被忽视”这一趋势的判断是？",
      options: [
        { text: "它会在最大的娱乐市场和平台上持续，而且大概率愈演愈烈。", correct: true, why: "精准抓住了主干 trend ... will persist and probably intensify 和后半句范围限定。" },
        { text: "它即将彻底终结，因为短视频平台正在转向严谨报道。", correct: false, why: "与原句趋势判断完全相反。" },
        { text: "它只发生在小众新闻网站，不会影响北美、中国和印度的主流平台。", correct: false, why: "错读了 especially in ... —i.e., ... 的重点举例。" },
        { text: "严谨报道取代快速点击量的趋势正在加速。", correct: false, why: "颠倒了主被动关系：是 rigorous reporting is being pushed aside。" }
      ]
    },
    {
      id: "D5-Q2",
      domain: "全球制造业与供应链",
      sentence: "This whole shift in which single-source production is being replaced by regional hubs will unfold and probably speed up, especially in strategic hardware sectors and their core inputs—i.e., in semiconductors, batteries, and avionics, and in wafers, minerals, and sensors.",
      segments: [
        { text: "This whole shift", role: "subj" }, { text: " ", role: "conn" },
        { text: "in which single-source production is being replaced by regional hubs", role: "cl" }, { text: " ", role: "conn" },
        { text: "will unfold and probably speed up", role: "pred" },
        { text: ", ", role: "conn" },
        { text: "especially in strategic hardware sectors and their core inputs", role: "mod" },
        { text: "—i.e., ", role: "conn" },
        { text: "in semiconductors, batteries, and avionics, and in wafers, minerals, and sensors.", role: "mod" }
      ],
      vocab: [
        { word: "single-source production", meaning: "单一产地/单一来源生产" },
        { word: "regional hubs", meaning: "区域制造枢纽" },
        { word: "core inputs", meaning: "核心上游投入品/原材料" }
      ],
      meaningZh: "这股“单一来源生产被区域枢纽取代”的整体转变将会展开，而且很可能加速——尤其是在战略硬件领域及其核心上游投入品中，也就是半导体、电池和航电，以及晶圆、矿产和传感器。",
      prompt: "根据原句，破折号后的“wafers, minerals, and sensors”属于什么？",
      options: [
        { text: "与战略硬件完全无关的消费品示例。", correct: false, why: "忽略了 —i.e. 一一对应的解释关系。" },
        { text: "前面提到的“核心上游投入品（core inputs）”的具体例子。", correct: true, why: "准确识别了两组平行并列（sectors → semiconductors, batteries, avionics；inputs → wafers, minerals, sensors）。" },
        { text: "将被区域枢纽淘汰的旧式产品。", correct: false, why: "误解了从句：被替代的是 single-source production 这种模式。" },
        { text: "导致半导体行业停止转型的障碍。", correct: false, why: "无中生有：原句预测该转变 will unfold and probably speed up。" }
      ]
    },
    {
      id: "D5-Q3",
      domain: "气候与建筑能源",
      sentence: "This whole movement in which legacy cooling habits are being redesigned for extreme heat will expand and probably accelerate, especially in rapidly warming regions and their power grids—i.e., in South Asia, the Middle East, and southern Europe, and in urban substations, peak storage, and microgrids.",
      segments: [
        { text: "This whole movement", role: "subj" }, { text: " ", role: "conn" },
        { text: "in which legacy cooling habits are being redesigned for extreme heat", role: "cl" }, { text: " ", role: "conn" },
        { text: "will expand and probably accelerate", role: "pred" },
        { text: ", ", role: "conn" },
        { text: "especially in rapidly warming regions and their power grids", role: "mod" },
        { text: "—i.e., ", role: "conn" },
        { text: "in South Asia, the Middle East, and southern Europe, and in urban substations, peak storage, and microgrids.", role: "mod" }
      ],
      vocab: [
        { word: "legacy cooling habits", meaning: "传统的降温/制冷习惯" },
        { word: "power grids", meaning: "电网系统" },
        { word: "peak storage", meaning: "削峰储能设施" }
      ],
      meaningZh: "这股“为了应对极端高温而重塑传统制冷习惯”的整体趋势将会扩大，而且很可能会加速——尤其是在升温迅速的地区及其电网系统中，也就是南亚、中东和南欧，以及城市变电站、削峰储能和微电网。",
      prompt: "以下哪项概括最贴合这句话的中心意思？",
      options: [
        { text: "随着极端高温增多，重新设计传统制冷方式的做法会在升温快的地区及其电网中持续扩大并加速。", correct: true, why: "完整保留了主干（movement will expand and accelerate）与重点范围。" },
        { text: "南亚、中东和南欧已经放弃了对电网系统的升级。", correct: false, why: "与原句趋势正好相反。" },
        { text: "微电网只在寒冷地区使用，与应对极端高温无关。", correct: false, why: "忽略了 —i.e. 列举它们正是用来说明电网重点范围。" },
        { text: "传统制冷习惯不需要任何改变就能轻松应对极端高温。", correct: false, why: "与 are being redesigned for extreme heat 矛盾。" }
      ]
    }
  ]
};

// Procedural variant generator (used automatically when hand-crafted pool is exhausted,
// guaranteeing endless non-repeating isomorphic questions!)
const VARIANT_BLUEPRINTS = {
  "DALIO-01": [
    {
      domain: "创作者经济（动态变式）",
      subject: "brand sponsorships",
      objFree: "essentially effortless",
      hasGroup: "who already own large followings and agency managers",
      pron: "they",
      verb: "are",
      objUnavail: "essentially inaccessible",
      lackGroup: "who don't have reach or representation",
      gaps: "the revenue, visibility, and sustainability gaps",
      zhHas: "大型品牌赞助对本就拥有大量粉丝和经纪团队的创作者而言几乎轻而易举",
      zhLack: "对缺乏流量或经纪支持的创作者却几乎无法触及",
      zhGap: "收入、曝光与可持续性差距",
      vocab: [
        { word: "representation", meaning: "经纪代理支持" },
        { word: "visibility", meaning: "曝光度、可见度" },
        { word: "sustainability", meaning: "长期可持续性" }
      ]
    },
    {
      domain: "科研经费分配（动态变式）",
      subject: "seed grants",
      objFree: "essentially automatic",
      hasGroup: "who already carry famous lab affiliations and citation records",
      pron: "they",
      verb: "are",
      objUnavail: "essentially closed off",
      lackGroup: "who don't have pedigree or publication history",
      gaps: "the discovery, talent, and institutional gaps",
      zhHas: "种子经费对本就背靠著名实验室且引用量高的学者几乎自动获批",
      zhLack: "对没有名门背景或发表履历的学者却几乎关闭大门",
      zhGap: "科研发现、人才与机构差距",
      vocab: [
        { word: "affiliations", meaning: "所属机构背景" },
        { word: "closed off", meaning: "关闭、排斥在外" },
        { word: "pedigree", meaning: "（学术/行业）出身履历" }
      ]
    }
  ],
  "DALIO-02": [
    {
      domain: "体育转播权益（动态变式）",
      agent: "media conglomerates",
      thing: "multi-year licenses",
      target: "independent leagues",
      noWant: "don't want long lock-ins",
      reason: "their direct ticket sales already cover more than enough",
      harmVerb: "starve",
      means: "backing rival tournaments with prime-time slots",
      comply: "accept the contract",
      zhSummary: "传媒巨头强推多年期版权合约给本不需要长期绑定的独立联赛；若对方拒绝，就威胁把黄金时段砸给竞争赛事来断其财路。",
      vocab: [
        { word: "lock-ins", meaning: "长期绑定条款" },
        { word: "starve", meaning: "断绝资源/生计" },
        { word: "prime-time slots", meaning: "黄金播出时段" }
      ]
    },
    {
      domain: "线下商业地产（动态变式）",
      agent: "mall operators",
      thing: "extended flagship leases",
      target: "boutique brands",
      noWant: "don't want larger footprints",
      reason: "their current pop-up stores already earn more than enough",
      harmVerb: "squeeze",
      means: "handing prime corner units to their closest competitors",
      comply: "sign the renewal",
      zhSummary: "商场运营方把更大的旗舰租约硬推给并不想扩张的精品品牌；若不续约，就威胁把黄金转角铺位交给对手来挤压它们。",
      vocab: [
        { word: "footprints", meaning: "门店占地面积/规模" },
        { word: "squeeze", meaning: "挤压生存空间" },
        { word: "corner units", meaning: "黄金转角铺位" }
      ]
    }
  ],
  "DALIO-03": [
    {
      domain: "旅游业促销（动态变式）",
      actor: "Tourism boards",
      action: "have spent heavily on viral billboard campaigns",
      sideEffect: "pushing up peak-weekend hotel rates across the board",
      goal: "off-season visitor demand or local employment",
      zhSummary: "旅游局砸重金投放网红广告牌，全面推高了周末旺季酒店房价，却对淡季客流或本地就业没有任何实质帮助。",
      vocab: [
        { word: "viral billboard campaigns", meaning: "刷屏式广告牌营销活动" },
        { word: "off-season", meaning: "淡季" }
      ]
    },
    {
      domain: "网络安全投入（动态变式）",
      actor: "IT departments",
      action: "have deployed dozens of overlapping alert tools",
      sideEffect: "driving up notification noise across the board",
      goal: "incident response speed or breach prevention",
      zhSummary: "IT 部门部署了几十款功能重叠的告警工具，全面推高了通知噪音，却对事件响应速度或防泄露毫无实质效果。",
      vocab: [
        { word: "overlapping", meaning: "功能重叠的" },
        { word: "breach prevention", meaning: "数据泄露预防" }
      ]
    }
  ],
  "DALIO-04": [
    {
      domain: "医疗运营改革（动态变式）",
      options: "these three scheduling rules",
      badAdj: "ideal",
      chosen: "extending waitlists",
      adj: "quiet",
      effectA: "smoothing clinic workloads",
      effectB: "keep annual budgets balanced",
      zhSummary: "虽然这三条排班规则都不理想，但拉长候诊名单是最容易的做法，因为它是平抑诊所负荷最不易引发正面冲突的方式，而且往往能让年度预算保持平衡。",
      vocab: [
        { word: "waitlists", meaning: "候诊名单" },
        { word: "smooth workloads", meaning: "平抑/均衡工作负荷" }
      ]
    },
    {
      domain: "软件安全审核（动态变式）",
      options: "these three release policies",
      badAdj: "perfect",
      chosen: "skipping manual reviews",
      adj: "painless",
      effectA: "hitting aggressive deadlines",
      effectB: "make velocity metrics climb",
      zhSummary: "尽管这三条发布策略都不完美，但跳过人工审查是最省事的选择，因为它是赶上激进交付节点最无痛的方式，而且往往会让研发速度指标攀升。",
      vocab: [
        { word: "aggressive deadlines", meaning: "激进紧迫的截止日期" },
        { word: "velocity metrics", meaning: "研发速率指标" }
      ]
    }
  ],
  "DALIO-05": [
    {
      domain: "金融科技支付（动态变式）",
      phenomenon: "frictionless instant payments are replacing legacy card rails",
      group: "emerging digital economies and their core corridors",
      exA: "Southeast Asia, Brazil, and Kenya",
      exB: "QR wallets, bank-to-bank APIs, and cross-border switches",
      zhSummary: "这股“无感即时支付正在取代传统银行卡通道”的动态将持续并可能加速——尤其是在新兴数字经济体及其核心支付通道中，即东南亚、巴西、肯尼亚，以及二维码钱包、银行直连接口和跨境清算网络。",
      vocab: [
        { word: "frictionless", meaning: "无摩擦、顺畅无感的" },
        { word: "legacy card rails", meaning: "传统银行卡清算通道" }
      ]
    },
    {
      domain: "高校教学模式（动态变式）",
      phenomenon: "memorized lecture exams are giving way to project-based assessments",
      group: "applied engineering faculties and their flagship tracks",
      exA: "robotics, data science, and bio-design",
      exB: "open-ended labs, team capstones, and peer audits",
      zhSummary: "这股“死记硬背的课堂考试正在让位于项目制评估”的趋势将持续并可能加速——尤其是在应用工程院系及其王牌方向中，即机器人、数据科学与生物设计，以及开放式实验室、团队毕业设计和同行评审。",
      vocab: [
        { word: "give way to", meaning: "让位于、被……取代" },
        { word: "team capstones", meaning: "团队综合结业项目" }
      ]
    }
  ]
};

function generateDynamicVariant(cardId, variantIndex) {
  const pool = VARIANT_BLUEPRINTS[cardId] || [];
  const bp = pool[variantIndex % pool.length];
  const tag = `GEN-${cardId.split("-")[1]}-${variantIndex + 1}`;

  if (cardId === "DALIO-01") {
    const sentence = `At the same time as ${bp.subject} ${bp.verb} ${bp.objFree} for those ${bp.hasGroup}, ${bp.pron} ${bp.verb} ${bp.objUnavail} to those ${bp.lackGroup}, which widens ${bp.gaps}.`;
    return {
      id: tag, isDynamic: true, domain: bp.domain, sentence,
      segments: [
        { text: "At the same time as ", role: "mod" },
        { text: `${bp.subject} ${bp.verb} ${bp.objFree} for those ${bp.hasGroup}`, role: "cl" },
        { text: ", ", role: "conn" },
        { text: bp.pron, role: "subj" }, { text: " ", role: "conn" },
        { text: bp.verb, role: "pred" }, { text: " ", role: "conn" },
        { text: bp.objUnavail, role: "obj" }, { text: " ", role: "conn" },
        { text: `to those ${bp.lackGroup}`, role: "mod" },
        { text: ", ", role: "conn" },
        { text: `which widens ${bp.gaps}.`, role: "cl" }
      ],
      vocab: bp.vocab,
      meaningZh: `${bp.zhHas}，而${bp.zhLack}，这进一步扩大了${bp.zhGap}。`,
      prompt: "【动态变式题】根据句子的对比与因果逻辑，哪项理解最准确？",
      options: [
        { text: `条件较好的人更容易获得该资源，而缺少条件的人几乎拿不到，从而拉大了${bp.zhGap}。`, correct: true, why: "准确对应了镜像反差与 which 引出的结果。" },
        { text: `缺少条件的人反而获得了更多支持，因此${bp.zhGap}正在快速缩小。`, correct: false, why: "与原句核心判断正好相反。" },
        { text: `由于${bp.zhGap}不断扩大，资源方主动把所有门槛降到了零。`, correct: false, why: "因果倒置：差距扩大是后果而非原因。" },
        { text: `两类人群面临的获取难度基本一致，没有明显分化。`, correct: false, why: "忽略了 At the same time as 引导的两极对照。" }
      ]
    };
  }

  if (cardId === "DALIO-02") {
    const sentence = `In some cases ${bp.agent} are pushing ${bp.thing} onto ${bp.target} that ${bp.noWant} because ${bp.reason}; but ${bp.agent} are threatening to ${bp.harmVerb} these players by ${bp.means} if they don't ${bp.comply}.`;
    return {
      id: tag, isDynamic: true, domain: bp.domain, sentence,
      segments: [
        { text: "In some cases ", role: "mod" },
        { text: bp.agent, role: "subj" }, { text: " ", role: "conn" },
        { text: "are pushing", role: "pred" }, { text: " ", role: "conn" },
        { text: bp.thing, role: "obj" }, { text: " ", role: "conn" },
        { text: `onto ${bp.target}`, role: "mod" }, { text: " ", role: "conn" },
        { text: `that ${bp.noWant} because ${bp.reason}`, role: "cl" },
        { text: "; but ", role: "conn" },
        { text: bp.agent, role: "subj" }, { text: " ", role: "conn" },
        { text: `are threatening to ${bp.harmVerb}`, role: "pred" }, { text: " ", role: "conn" },
        { text: "these players", role: "obj" }, { text: " ", role: "conn" },
        { text: `by ${bp.means}`, role: "mod" }, { text: " ", role: "conn" },
        { text: `if they don't ${bp.comply}.`, role: "cl" }
      ],
      vocab: bp.vocab,
      meaningZh: bp.zhSummary,
      prompt: "【动态变式题】这句话描述了怎样的博弈局面？",
      options: [
        { text: "目标对象原本并不想接受该提议，但面临“若拒绝就被扶持对手来伤害自己”的威胁。", correct: true, why: "精准还原了 push + because + but threaten + by + if 的施压逻辑。" },
        { text: "目标对象因为现有业务入不敷出，主动恳求对方提供长期方案。", correct: false, why: "与 because already ... more than enough 相反。" },
        { text: "双方在毫无压力的情况下达成了完全自愿的平等合作。", correct: false, why: "忽略了 pushing 和 threatening 的强制色彩。" },
        { text: "即使目标对象答应条件，竞争对手也一定会独占全部资源。", correct: false, why: "错读了 if they don't ... 的触发条件。" }
      ]
    };
  }

  if (cardId === "DALIO-03") {
    const sentence = `${bp.actor} ${bp.action}, ${bp.sideEffect} without having any meaningful effect on ${bp.goal}.`;
    return {
      id: tag, isDynamic: true, domain: bp.domain, sentence,
      segments: [
        { text: bp.actor, role: "subj" }, { text: " ", role: "conn" },
        { text: bp.action, role: "pred" },
        { text: ", ", role: "conn" },
        { text: bp.sideEffect, role: "mod" }, { text: " ", role: "conn" },
        { text: `without having any meaningful effect on ${bp.goal}.`, role: "mod" }
      ],
      vocab: bp.vocab,
      meaningZh: bp.zhSummary,
      prompt: "【动态变式题】这项举措的真实结果是什么？",
      options: [
        { text: "虽然全面推高了一个副产品/表面指标，但对核心目标几乎没有实质改善。", correct: true, why: "准确区分了 -ing 的副作用和 without 后的落空目标。" },
        { text: "核心目标得到了立竿见影的突破，而且没有任何额外副作用。", correct: false, why: "漏读了关键否定短语 without。" },
        { text: "由于没有任何投入，表面指标和核心目标都大幅下跌。", correct: false, why: "与句中持续进行的动作及推高结果不符。" },
        { text: "核心目标的改善反过来促成了该项投入。", correct: false, why: "因果完全颠倒。" }
      ]
    };
  }

  if (cardId === "DALIO-04") {
    const sentence = `While none of ${bp.options} are ${bp.badAdj}, ${bp.chosen} is the easiest path because it is the most ${bp.adj} way of ${bp.effectA} and it tends to ${bp.effectB}.`;
    return {
      id: tag, isDynamic: true, domain: bp.domain, sentence,
      segments: [
        { text: `While none of ${bp.options} are ${bp.badAdj}`, role: "cl" },
        { text: ", ", role: "conn" },
        { text: bp.chosen, role: "subj" }, { text: " ", role: "conn" },
        { text: "is", role: "pred" }, { text: " ", role: "conn" },
        { text: "the easiest path", role: "obj" }, { text: " ", role: "conn" },
        { text: `because it is the most ${bp.adj} way of ${bp.effectA} and it tends to ${bp.effectB}.`, role: "cl" }
      ],
      vocab: bp.vocab,
      meaningZh: bp.zhSummary,
      prompt: "【动态变式题】作者认为决策者为何最容易选择该方案？",
      options: [
        { text: "虽然三个选项都不理想，但它兼具“过程最不易引发抵触”和“短期指标更好看”两大优势。", correct: true, why: "完整把握了 While 让步前提及 and 连接的双重理由。" },
        { text: "因为它是唯一零缺点的完美方案。", correct: false, why: "忽略了 none of ... are ideal/perfect。" },
        { text: "因为它会立刻让短期账面数据变得极差。", correct: false, why: "与 tends to 后面的正面表象相反。" },
        { text: "其他两个方案已被证明效果极佳，只是无人知晓。", correct: false, why: "与原句前提矛盾。" }
      ]
    };
  }

  const sentence = `This whole shift in which ${bp.phenomenon} will continue and probably accelerate, especially in ${bp.group}—i.e., in ${bp.exA}, and in ${bp.exB}.`;
  return {
    id: tag, isDynamic: true, domain: bp.domain, sentence,
    segments: [
      { text: "This whole shift", role: "subj" }, { text: " ", role: "conn" },
      { text: `in which ${bp.phenomenon}`, role: "cl" }, { text: " ", role: "conn" },
      { text: "will continue and probably accelerate", role: "pred" },
      { text: ", ", role: "conn" },
      { text: `especially in ${bp.group}`, role: "mod" },
      { text: "—i.e., ", role: "conn" },
      { text: `in ${bp.exA}, and in ${bp.exB}.`, role: "mod" }
    ],
    vocab: bp.vocab,
    meaningZh: bp.zhSummary,
    prompt: "【动态变式题】根据原句，关于该转变的预测是什么？",
    options: [
      { text: "它会持续并大概率加速，且在破折号后列举的重点地区与载体中尤为明显。", correct: true, why: "精准捕捉主干趋势判断与 —i.e. 一一对应的限定范围。" },
      { text: "它会在不久后完全停滞甚至倒退。", correct: false, why: "与 will continue and probably accelerate 正好相反。" },
      { text: "它只会避开破折号后提到的重点领域，在其他无关行业零星发生。", correct: false, why: "错读了 especially in 的强调语气。" },
      { text: "旧模式正在加速吞并新模式。", correct: false, why: "弄反了 in which 从句内的替代方向。" }
    ]
  };
}
