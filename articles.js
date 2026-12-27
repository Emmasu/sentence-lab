const ARTICLE_CATALOG = [
  {"id":"bonds","topic":"宏观经济 · 债务周期","title":"Why in the World Would You Own Bonds When…","publisher":"Bridgewater","summary":"The essay examines what low yields mean for investors who want to preserve purchasing power.","url":"https://www.bridgewater.com/research-and-insights/why-in-the-world-would-you-own-bonds-when"},
  {"id":"imf","topic":"宏观经济 · 全球经济展望","title":"Global Economic Resilience Is Under Strain, Demanding Decisive Policy Action","publisher":"IMF","summary":"The outlook highlights the combined pressure of elevated public debt and higher borrowing costs.","url":"https://www.imf.org/en/blogs/articles/2026/10/12/global-economic-resilience-is-under-strain-demanding-decisive-policy-action"},
  {"id":"waller","topic":"宏观经济 · 货币政策","title":"Let's Get On with It","publisher":"Federal Reserve","summary":"Waller explains how the timing of survey responses affects preliminary employment estimates.","url":"https://www.federalreserve.gov/newsevents/speech/waller20250828a.htm"},
  {"id":"stripe","topic":"金融科技 · 产品设计","title":"Introducing Stablecoin Payments for Subscriptions","publisher":"Stripe","summary":"Stripe describes how recurring payments can work with a customer's crypto wallet.","url":"https://stripe.com/en-be/blog/introducing-stablecoin-payments-for-subscriptions"},
  {"id":"barr","topic":"金融科技 · 合规监管","title":"Exploring the Possibilities and Risks of New Payment Technologies","publisher":"BIS","summary":"Michael Barr discusses the potential benefits of better payment systems, including for underserved households.","url":"https://www.bis.org/speeches/20251106-exploring-possibilities-and-risks-new-payment-technologies"},
  {"id":"miran","topic":"金融科技 · 稳定币","title":"A Global Stablecoin Glut – Implications for Monetary Policy","publisher":"BIS","summary":"Stephen Miran considers why users seek dollar exposure through stablecoins and what that demand could mean.","url":"https://www.bis.org/speeches/20251114-global-stablecoin-glut-implications-monetary-policy"},
  {"id":"anthropic","topic":"AI · Agent 架构","title":"Building Effective Agents","publisher":"Anthropic","summary":"The guide distinguishes predefined workflows from agent systems and recommends starting with the simplest suitable design.","url":"https://www.anthropic.com/research/building-effective-agents"},
  {"id":"guide","topic":"AI · Agent 产品设计","title":"A Practical Guide to Building Agents","publisher":"OpenAI","summary":"The guide identifies workflows where agents can help because fixed rules have difficulty handling variation.","url":"https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/"},
  {"id":"runtime","topic":"AI · Agent Runtime","title":"From Model to Agent: Equipping the Responses API with a Computer Environment","publisher":"OpenAI","summary":"The article explains how a computer environment lets a model work with files, services, and other tools.","url":"https://openai.com/index/equip-responses-api-computer-environment/"},
  {"id":"workers","topic":"职场 · 组织管理","title":"Workers Shouldn't Have to Figure Out AI on Their Own","publisher":"CNA","summary":"The commentary argues that employers and managers should redesign work and make learning part of the job.","url":"https://www.channelnewsasia.com/commentary/singapore-ai-jobs-improve-redesign-work-6330546"},
  {"id":"productivity","topic":"职场 · 生产力与学习","title":"Leaders Must Beware of the AI Productivity Trap","publisher":"CNA","summary":"The commentary distinguishes better short-term task performance from understanding that transfers to new situations.","url":"https://www.channelnewsasia.com/commentary/singapore-ai-council-workplace-adopt-productivity-6209631"},
  {"id":"school","topic":"个人成长 · 职业发展","title":"Anxious About AI, I Went Back to School and This Is What I Learned","publisher":"CNA","summary":"Liang Kaixin describes mid-career retraining alongside work and family commitments.","url":"https://www.channelnewsasia.com/commentary/budget-2026-ai-upskilling-mid-career-workers-5929936"},
  {"id": "work-ai", "topic": "职场 · B1+", "title": "Unsure How to Use AI at Work? Try These Simple Steps", "publisher": "CNA", "summary": "The commentary explains how to get started with AI at work using practical examples and reference material.", "url": "https://www.channelnewsasia.com/commentary/ai-use-work-chatgpt-claude-google-notebooklm-5958196"},
  {"id": "inflation", "topic": "宏观经济 · B1+/B2", "title": "Inflation: Prices on the Rise", "publisher": "IMF", "summary": "The explainer uses prices, wages, and household budgets to introduce inflation and purchasing power.", "url": "https://www.imf.org/en/publications/fandd/issues/series/back-to-basics/inflation"},
  {"id": "stablecoin-faq", "topic": "金融科技 · B2", "title": "Demystifying Stablecoins for Businesses", "publisher": "Stripe", "summary": "The guide answers common business questions about stablecoin payments and settlement.", "url": "https://stripe.com/guides/demystifying-stablecoins-for-businesses"},
  {"id": "context", "topic": "AI · B2+", "title": "Effective Context Engineering for AI Agents", "publisher": "Anthropic", "summary": "The essay explains why long-running agents need to select and manage the information they keep in context.", "url": "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents"},
];

// Each lesson pairs a sourced sentence with two original examples of its construction.
const ARTICLE_LESSONS = {
  bonds: {
    category: "Purpose expressed with an infinitive and a relative clause",
    pattern: "The purpose of [doing X] is to have [asset] that [can be used later].",
    note: "to have money 作表语，解释投资的目的。that 从句限定财富储存形式，at a later date 说明何时转换。",
    parts: ["The purpose of investing|is|to have money|in a storehold of wealth|that you can convert into buying power at a later date.",
      "The purpose of archiving|is|to have copies|in a secure location|that you can access after a system failure.",
      "The purpose of seed banking|is|to have seeds|in a collection|that researchers can draw on after a crop disease outbreak."],
    meanings: ["投资的目的是把钱放在一种日后能转化为购买力的财富储存形式中。", "归档的目的是在一个安全、系统故障后仍可访问的位置保存副本。", "建种子库的目的是把种子保存在一处，供研究人员在作物病害暴发后取用。"],
    plain: "Investing lets you keep money in something you can turn into buying power later.",
    vocab: [["storehold of wealth", "财富储存形式"], ["convert into", "转换为"], ["buying power", "购买力"]]
  },
  imf: {
    adapted: true,
    category: "Time clause with conditional meaning",
    pattern: "When [pressure rises], [subject] [may + verb] [object + relative clause].",
    note: "When 引出触发条件，主句的 may 表示可能性，末尾 that 从句限定哪些困难。",
    parts: ["When borrowing costs rise in economies that already carry heavy public debt,|governments|may face|fiscal pressures|that leave them little room to respond to another shock.",
      "When enrolment rises in districts that lack classrooms,|schools|may face|space constraints|that make scheduling harder.",
      "When orders surge at factories that already run at capacity,|managers|may encounter|delays|that upset customers."],
    meanings: ["当公共债务已经很高的经济体面临借贷成本上升时，政府可能承受财政压力，以致几乎没有余地应对下一次冲击。", "当缺少教室的学区入学人数上升时，学校可能面临空间限制，让排课更难。", "当已满负荷运转的工厂订单激增时，管理者可能遇到令客户不满的延误。"],
    plain: "Higher borrowing costs can make it harder for heavily indebted governments to handle another shock.",
    vocab: [["borrowing costs", "借贷成本"], ["carry heavy public debt", "背负高额公共债务"], ["leave little room to", "几乎不留……的余地"]]
  },
  waller: {
    category: "Subject with a restrictive relative clause",
    pattern: "[People or organisations] that [do X] are the basis for [Y].",
    note: "that 从句限定主语所指的群体，are 的主语是整个名词短语。or preliminary 对 initial 作补充解释。",
    parts: ["Firms|that submit their responses in the first month|are|the basis for the initial, or preliminary, payroll estimate.",
      "Readings|that arrive before noon|are|the basis for the early, or provisional, flood forecast.",
      "Interviews|that take place during the first week|are|the basis for the initial, or interim, report."],
    meanings: ["首月提交答复的企业构成初步就业人数估计的基础。", "中午前收到的读数构成早期洪水预报的基础。", "第一周进行的访谈构成初步报告的基础。"],
    plain: "The first jobs estimate uses responses from firms that reply in month one.",
    vocab: [["submit a response", "提交答复"], ["preliminary", "初步的"], ["payroll estimate", "就业人数估计"]]
  },
  stripe: {
    category: "Let + object + coordinated bare infinitives",
    pattern: "[A tool] lets [people] [do X] and [do Y]—without [doing Z].",
    note: "let 后先放宾语，再用不带 to 的动词原形。save 和 authorize 并列，without 说明省去了哪一步。",
    parts: ["The smart contract|lets|customers|save their wallet as a payment method and authorize it to send recurring payments|—without needing to re-sign each transaction.",
      "The library app|lets|readers|reserve a book and request a pickup time|—without calling the front desk.",
      "The portal|lets|staff|update their address and request a new badge|—without filling out another form."],
    meanings: ["智能合约允许客户保存钱包作为付款方式，并授权钱包发送定期付款，无需重新签署每笔交易。", "图书馆应用让读者预约图书和取书时间，无需致电前台。", "门户网站让员工更新地址并申请新证件，无需另填表格。"],
    plain: "Customers can save a wallet and approve repeated payments with one setup.",
    vocab: [["smart contract", "智能合约"], ["authorize", "授权"], ["recurring payments", "定期付款"]]
  },
  barr: {
    category: "Who clause with coordinated predicates",
    pattern: "[X] is especially important for [people] who [are Y] and [lack Z].",
    note: "who 修饰人，are underserved 和 lack 是从句中并列的谓语。",
    parts: ["Payments innovation|is|especially important|for lower-income individuals|who are often underserved by the financial system and lack financial slack.",
      "Flexible hours|are|especially useful|for caregivers|who work irregular shifts and lack backup childcare.",
      "Public transport|is|especially important|for residents|who live far from shops and lack access to a car."],
    meanings: ["支付创新对低收入人群尤为重要，他们往往难以获得充分的金融服务，也缺少财务缓冲。", "弹性工时对轮班不固定且缺少备用托儿安排的照护者尤其有用。", "公共交通对住得离商店远且无车可用的居民尤为重要。"],
    plain: "Better payments especially matter to people with limited access to financial services and little money to spare.",
    vocab: [["lower-income", "收入较低的"], ["underserved", "未获得充分服务的"], ["financial slack", "可用于应付意外支出的财务余裕"]]
  },
  miran: {
    category: "Dummy it with a that clause",
    pattern: "[Fact A], so it’s no surprise that [fact B].",
    note: "so 引出结果。it 是形式主语，that 从句交代真正让人不意外的事情。",
    parts: ["Demand for dollars|continues to be|strong,|so|it|'s no surprise|that a more efficient means of accessing dollars has become increasingly popular.",
      "Demand for bicycles|continues to be|strong,|so|it|’s no surprise|that secure cycle parking has become increasingly popular.",
      "Interest in remote work|remains|high,|so|it|’s no surprise|that shared offices have attracted more tenants."],
    meanings: ["美元需求保持强劲，因此更高效的美元获取方式越来越受欢迎也不足为奇。", "自行车需求保持强劲，因此安全的自行车停车位越来越受欢迎也不足为奇。", "远程办公的热度仍然很高，因此共享办公室吸引了更多租户也不足为奇。"],
    plain: "People still want dollars, so easier access to dollars has grown more popular.",
    vocab: [["demand for", "对……的需求"], ["a means of", "……的方式"], ["increasingly popular", "越来越受欢迎"]]
  },
  anthropic: {
    category: "Fronted participle and an omitted condition",
    pattern: "When [doing X], we recommend [doing Y], and only [doing Z] when needed.",
    note: "When building 的隐含主语是 we。recommend 支配两个动名词短语，when needed 省略了 it is。",
    parts: ["When building applications with LLMs,|we|recommend|finding the simplest solution possible, and only increasing complexity|when needed.",
      "When designing a survey,|we|recommend|asking the fewest questions possible, and only adding follow-ups|when needed.",
      "When planning a workshop,|we|recommend|starting with a short demonstration, and only adding theory|when needed."],
    meanings: ["用大语言模型开发应用时，我们建议寻找尽可能简单的方案，只在有需要时增加复杂度。", "设计问卷时，我们建议尽量少问问题，只在有需要时加追问。", "策划工作坊时，我们建议先做简短演示，只在有需要时加入理论。"],
    plain: "Start with a simple solution and make it more complex only if necessary.",
    vocab: [["recommend doing", "建议做……"], ["increase complexity", "增加复杂度"], ["when needed", "必要时"]]
  },
  guide: {
    category: "Unlike phrase and a where clause",
    pattern: "Unlike [X], [Y] is suited to [situations] where [Z falls short].",
    note: "Unlike 短语先建立比较，where 从句限定适用的情境。fall short 表示未能达到需要的标准。",
    parts: ["Unlike conventional automation,|agents|are|uniquely suited to workflows|where traditional deterministic and rule-based approaches fall short.",
      "Unlike fixed ramps,|portable lifts|are|well suited to sites|where permanent construction is impractical.",
      "Unlike printed handouts,|live demonstrations|are|well suited to classes|where students need to ask questions as they work."],
    meanings: ["与传统自动化相比，智能体特别适合确定性规则方法难以胜任的工作流程。", "与固定坡道相比，便携升降机适合难以进行永久性施工的场地。", "与印刷讲义相比，现场演示适合学生需要边做边问的课堂。"],
    plain: "Agents can help when fixed rules do not handle a workflow well.",
    vocab: [["be suited to", "适合……"], ["rule-based", "基于规则的"], ["fall short", "达不到要求"]]
  },
  runtime: {
    category: "From … to … with an inserted relative clause",
    pattern: "[Subject] is in a shift from [doing X], which [extra detail], to [doing Y].",
    note: "from … to … 连接变化的起点和终点。两个逗号之间的 which 从句补充说明 models。",
    parts: ["We're|currently|in a shift|from using models,|which excel at particular tasks,|to using agents capable of handling complex workflows.",
      "We're|now|in a shift|from using paper forms,|which work well at a single site,|to using shared forms that support multiple locations.",
      "We're|currently|in a shift|from using fixed schedules,|which suit regular routes,|to using flexible dispatch that can handle last-minute requests."],
    meanings: ["我们正在从使用擅长特定任务的模型，转向使用能够处理复杂工作流程的智能体。", "我们正在从使用适合单一地点的纸质表单，转向使用支持多地点的共享表单。", "我们正在从使用适合常规线路的固定时刻表，转向采用能处理临时请求的灵活调度。"],
    plain: "The article describes a move from models for specific tasks to agents that handle whole workflows.",
    vocab: [["a shift from … to …", "从……向……的转变"], ["excel at", "擅长……"], ["be capable of", "能够……"]]
  },
  workers: {
    category: "Relative clause with a nested where clause",
    pattern: "They will be those that [do X] while [building Y] where [Z happens].",
    note: "that 从句修饰 those，while building 表示同时进行的动作，where 再修饰 cultures。",
    parts: ["They|will be|those|that redesign work|while building cultures|where learning is continuous, informal and embedded in everyday work.",
      "They|will be|those|that revise their courses|while building classrooms|where feedback is frequent and easy to act on.",
      "They|will be|those|that rethink their services|while building teams|where staff learn from complaints."],
    meanings: ["成功的会是那些重新设计工作，同时建立让学习持续、非正式地融入日常工作的组织。", "成功的会是那些修订课程，同时打造反馈频繁、易于落实的课堂的团队。", "成功的会是那些重新思考服务，同时建立能让员工从投诉中学习的团队的组织。"],
    plain: "The author expects organisations to succeed when they redesign jobs and make everyday learning part of work.",
    vocab: [["redesign work", "重新设计工作"], ["embedded in", "融入……"], ["continuous", "持续的"]]
  },
  productivity: {
    category: "Time clause followed by contrast",
    pattern: "When [X changes], [people] [do A] but [do B] that [has a further effect].",
    note: "When 提供情境，but 对比同一主语的两种结果，that 修饰 understanding。",
    parts: ["When tasks become easier thanks to technology,|people|perform better in the moment but acquire|less understanding|that can be transferred to new situations.",
      "When instructions become more detailed,|trainees|make fewer errors but get|less practice|that would help them solve unfamiliar problems.",
      "When routes become easier to follow,|visitors|arrive sooner but learn|fewer landmarks|that could guide them on another trip."],
    meanings: ["当技术让任务更容易时，人们当下表现更好，却较少获得能迁移到新情境的理解。", "当指令更详细时，学员犯错更少，却较少获得能帮助他们解决陌生问题的练习。", "当路线更容易跟随时，访客更快到达，却记住更少能在另一趟行程中指路的地标。"],
    plain: "Technology can help now while leaving people less prepared to solve a new problem.",
    vocab: [["in the moment", "当下"], ["acquire understanding", "获得理解"], ["transfer to", "迁移到……"]]
  },
  school: {
    category: "Relative clause inside the subject and a that complement",
    pattern: "Many of those who [did X] are worried that [Y], [result in -ing].",
    note: "who 修饰 those，that 补充说明担心的内容，末尾现在分词短语表示预想的结果。",
    parts: ["Many of those|who took up the same programme as I did|are|worried|that AI will transform our industries altogether,|taking over our jobs.",
      "Many of those|who moved to the coast|are|worried|that rising seas will reshape their towns,|damaging their homes.",
      "Many of those|who started businesses last year|are|worried|that rising rents will drive away small shops,|leaving the street empty."],
    meanings: ["许多和我读同一个项目的人担心，AI 会彻底改变我们的行业，进而取代我们的工作。", "许多搬到海边的人担心，海平面上升会改变他们的城镇，进而损坏他们的房屋。", "许多去年创业的人担心，租金上涨会挤走小商铺，让街道变得冷清。"],
    plain: "Many of my fellow students worry that AI will change their industries and take their jobs.",
    vocab: [["take up a programme", "开始攻读一个课程项目"], ["altogether", "完全地"], ["take over", "接管；此处指取代"]]
  }
};

const ARTICLE_ROLES = {
  bonds: ["subj", "pred", "obj", "mod", "cl"],
  imf: ["cl", "subj", "pred", "obj", "cl"],
  waller: ["subj", "cl", "pred", "obj"],
  stripe: ["subj", "pred", "obj", "cl", "mod"],
  barr: ["subj", "pred", "obj", "mod", "cl"],
  miran: ["subj", "pred", "obj", "conn", "subj", "pred", "cl"],
  anthropic: ["cl", "subj", "pred", "obj", "cl"],
  guide: ["mod", "subj", "pred", "obj", "cl"],
  runtime: ["pred", "mod", "obj", "mod", "cl", "mod"],
  workers: ["subj", "pred", "obj", "cl", "cl", "cl"],
  productivity: ["cl", "subj", "pred", "obj", "cl"],
  school: ["subj", "cl", "pred", "obj", "cl", "mod"]
};

// Spaces between annotated spans are separate so highlighting follows the grammar.
function articleSegments(parts, roles, note) {
  return parts.split("|").flatMap((text, index) => {
    const segment = { text, role: roles[index], note: ["cl", "mod"].includes(roles[index]) ? note : "" };
    if (!index || /^[—'’]/.test(text)) return [segment];
    return [{ text: " ", role: "conn" }, segment];
  });
}

// Estimates from publisher article bodies. A candidate has at least 22 words
// and a common marker of subordination, comparison, or purpose.
const ARTICLE_STATS = {
  dalio: { sentences: 34, candidates: 22 },
  bonds: { sentences: 123, candidates: 38 },
  imf: { note: "The source page provides a summary. Full article count unavailable." },
  waller: { sentences: 110, candidates: 19 },
  stripe: { sentences: 13, candidates: 2 },
  barr: { sentences: 119, candidates: 28, note: "Counted from the full Federal Reserve speech.",
    url: "https://www.federalreserve.gov/newsevents/speech/barr20251016a.htm" },
  miran: { sentences: 94, candidates: 10 },
  anthropic: { sentences: 130, candidates: 17 },
  guide: { sentences: 149, candidates: 14 },
  runtime: { sentences: 101, candidates: 10 },
  workers: { sentences: 58, candidates: 8 },
  productivity: { sentences: 45, candidates: 11 },
  school: { sentences: 41, candidates: 11 },
  "work-ai": { sentences: 46, candidates: 2 },
  inflation: { note: "The source page provides a summary. Full article count unavailable." },
  "stablecoin-faq": { sentences: 35, candidates: 4 },
  context: { sentences: 125, candidates: 20 }
};

// Original sentences based on each article's subject, grouped by the grammatical
// construction they teach. The quiz examples change the subject and vocabulary.
const PRACTICE_PATTERNS = {
  condition: {
    category: "If-clause and a conditional result",
    pattern: "If [condition], [subject] [can / may + verb] [rest of the main clause].",
    note: "If 从句提出条件，逗号后的主句说明该条件下可能出现的结果。can 或 may 表示可能性。",
    roles: ["cl", "subj", "pred", "obj"],
    examples: [
      ["If rain continues through the weekend,|the organisers|may move|the outdoor concert to a smaller hall.", "如果整个周末持续下雨，主办方可能把露天音乐会移到较小的室内场馆。"],
      ["If the seedlings receive enough light during winter,|the gardeners|can grow|vegetables for the community kitchen.", "如果幼苗在冬季得到足够的光照，园丁就能为社区厨房种植蔬菜。"]
    ]
  },
  concession: {
    category: "Although-clause and a contrasting main clause",
    pattern: "Although [concession], [subject] [verb] [rest of the main clause].",
    note: "Although 从句先承认一个事实，主句再表达与预期不同的判断。主句前无需再加 but。",
    roles: ["cl", "subj", "pred", "obj"],
    examples: [
      ["Although the museum has doubled its display space,|the curators|still rotate|the most delicate objects throughout the year.", "虽然博物馆的展览空间翻倍了，策展人员仍会全年轮换最脆弱的展品。"],
      ["Although the first recipe used fewer ingredients,|the bakers|preferred|the version that stayed fresh for longer.", "虽然第一份配方用料更少，面包师还是更喜欢保鲜时间更长的那一版。"]
    ]
  },
  relative: {
    category: "Restrictive that-clause in the subject",
    pattern: "[People or things] that [qualifying detail] [main verb] [rest of the main clause].",
    note: "that 从句限定主语所指的人或事物。读到从句结束后，再找整句的主谓关系。",
    roles: ["subj", "cl", "pred", "obj"],
    examples: [
      ["Books|that are returned after the library closes|remain|in the return box until the next morning.", "图书馆闭馆后归还的书会留在还书箱里，直到第二天早上。"],
      ["Cameras|that can operate in low light|give|wildlife researchers a clearer picture of what happens at night.", "能在弱光下工作的相机让野生动物研究人员更清楚地了解夜间发生的事。"]
    ]
  }
};

const EXTRA_LESSONS = {
  bonds: [
    ["condition", "If inflation rises faster than the income from a bond,|an investor|may lose|purchasing power even when every promised payment arrives on time.", "如果物价涨得比债券收入快，即使每笔约定付款都按时到账，投资者仍可能损失购买力。", "A bond can pay as promised while the money it pays buys less.", "purchasing power", "购买力", "on time", "按时"],
    ["concession", "Although government bonds may promise a fixed stream of payments,|their real value|depends on|how much those payments will buy when investors eventually spend them.", "虽然政府债券可能承诺固定的付款流，但实际价值取决于投资者日后花这笔钱时能买到多少东西。", "Fixed payments can buy different amounts in the future.", "a stream of payments", "一连串付款", "real value", "实际价值"]
  ],
  imf: [
    ["condition", "If higher interest costs leave governments with less money to spare,|policymakers|may have to scale back|the support they can provide when the next shock arrives.", "如果利息成本上升使政府可支配资金减少，下一次冲击到来时，决策者可能不得不缩减可提供的支持。", "Higher interest bills can leave governments with less money to help during a crisis.", "scale back", "缩减", "money to spare", "可支配的余钱"]
  ],
  waller: [
    ["condition", "If more employers wait until the second or third month to answer the survey,|the first jobs estimate|may need|a substantial revision once their responses arrive.", "如果更多雇主等到第二或第三个月才答复调查，收到这些答复后，首次就业估计可能需要大幅修订。", "Late survey replies can lead to big changes in the first estimate.", "jobs estimate", "就业人数估计", "substantial revision", "大幅修订"]
  ],
  stripe: [
    ["concession", "Although a subscription involves many separate charges over time,|customers|can authorise|recurring wallet payments without signing again each time their subscription renews.", "虽然订阅期间会产生多笔独立扣款，但客户可以授权钱包定期付款，无需每次续订时重新签署。", "Customers can give permission once for later subscription charges.", "recurring payment", "定期付款", "subscription renews", "订阅续期"]
  ],
  barr: [
    ["relative", "Payment systems|that deliver wages sooner and make payment timing easier to predict|can give|households with little savings more room to manage everyday expenses.", "更快发放工资、让付款时间更明确的支付系统，可以让储蓄不多的家庭更从容地管理日常开支。", "Faster, more predictable payments can help households manage money.", "payment timing", "付款时间", "everyday expenses", "日常开支"]
  ],
  miran: [
    ["condition", "If stablecoin issuers buy more short-term government debt to back their tokens,|growing adoption|may increase|the demand for dollar assets that serve as reserves.", "如果稳定币发行方买入更多短期国债为代币提供支持，使用规模扩大可能推高作为储备的美元资产需求。", "More stablecoin use may lead issuers to buy more dollar assets.", "back a token", "为代币提供资产支持", "serve as reserves", "用作储备"]
  ],
  anthropic: [
    ["concession", "Although a predefined workflow can handle tasks with clear steps,|an agent|may be better suited to|work whose next step depends on what happened during the previous one.", "虽然预设工作流可以处理步骤清晰的任务，但智能体可能更适合下一步取决于上一步结果的工作。", "Agents may help when the next step depends on what happens.", "predefined workflow", "预设工作流", "be suited to", "适合"],
    ["relative", "Teams|that begin with a simple design and measure where it falls short|can identify|which parts of their application actually need more flexible decision-making.", "从简单设计开始并衡量其不足的团队，可以找出应用中真正需要更灵活决策的部分。", "Start simply, then measure which parts need more flexibility.", "fall short", "达不到要求", "decision-making", "决策"]
  ],
  guide: [
    ["relative", "Workflows|that require people to interpret unusual cases or read unstructured documents|may benefit from|an agent capable of choosing between several actions as new information arrives.", "要求人们解读异常案例或阅读非结构化文档的工作流，可能受益于能随着新信息到来在多个操作中作选择的智能体。", "An agent may help when work requires interpreting exceptions or messy documents.", "unstructured documents", "非结构化文档", "benefit from", "受益于"]
  ],
  runtime: [
    ["relative", "Agents|that keep intermediate results in files between individual tool calls|can resume|work on larger tasks without carrying every detail in the next prompt.", "在各次工具调用之间将中间结果保存到文件的智能体，可以继续完成大型任务，无需在下一条提示中携带每个细节。", "An agent can save useful results in files and use them later.", "intermediate results", "中间结果", "resume work", "继续工作"]
  ],
  workers: [
    ["concession", "Although a company can give everyone access to the same AI tools,|managers|still need to decide|how daily targets and support should change when staff start using them.", "虽然公司可以让所有人使用相同的 AI 工具，但员工开始使用时，管理者仍要决定如何调整日常目标和支持。", "Workplace AI adoption also requires managers to rethink expectations and support.", "give access to", "让人可以使用", "daily targets", "日常目标"],
    ["relative", "Teams|that make time to discuss what went wrong with a tool|create|opportunities for employees to learn from one another during ordinary work.", "抽时间讨论工具哪里出了问题的团队，为员工在日常工作中相互学习创造了机会。", "Teams can make learning part of work by discussing problems together.", "make time", "腾出时间", "learn from one another", "相互学习"]
  ],
  productivity: [
    ["condition", "If junior staff let a tool handle every difficult decision for them,|they|may miss|the practice that would help them make those decisions independently later.", "如果初级员工把所有困难决定都交给工具，他们可能错过能帮助他们日后独立作决定的练习。", "Getting help on every hard decision can leave people with less practice.", "handle a decision", "处理一项决定", "independently", "独立地"]
  ],
  school: [
    ["concession", "Although a part-time degree lets adults keep their jobs while they study,|students|still have to balance|evening classes, deadlines, and family commitments over a long period.", "虽然非全日制学位让成年人能边工作边学习，但学生仍必须长期平衡晚课、截止日期和家庭责任。", "Studying while working means making time for classes and family.", "part-time degree", "非全日制学位", "family commitments", "家庭责任"]
  ],
  "work-ai": [
    ["condition", "If you give an AI tool a few reliable documents and explain what you want,|you|can get|an answer that is easier to check against the original material.", "如果你给 AI 工具几份可靠文档，并说清自己的需求，就能得到一个更容易对照原始资料检查的回答。", "Give the tool trusted material so you can check its answer.", "reliable documents", "可靠文档", "check against", "对照检查"],
    ["concession", "Although a new AI tool may look complicated when you first open it,|you|can start with|one familiar task that already takes up time in your working day.", "虽然刚打开新的 AI 工具时，它看上去可能很复杂，但你可以从一个熟悉又耗时的日常工作任务开始。", "Try using the new tool on one everyday task first.", "start with", "从……开始", "take up time", "占用时间"]
  ],
  inflation: [
    ["condition", "If the prices of things a household buys rise faster than its income,|the household|can afford|less than before even though its pay has gone up.", "如果家庭购买的商品涨价快过收入增长，即使工资增加，这个家庭能买的东西也比以前少。", "Your pay can go up while you can buy less.", "rise faster than", "增长快于", "can afford", "负担得起"],
    ["relative", "Prices|that adjust quickly when demand changes|can show|a different pattern from wages set in contracts that last for several years.", "需求变化时会快速调整的价格，可能呈现出与多年期合同约定工资不同的变化趋势。", "Prices can change quickly, while contract wages may stay the same.", "adjust quickly", "快速调整", "set in a contract", "由合同约定"]
  ],
  "stablecoin-faq": [
    ["relative", "Businesses|that let customers pay with stablecoins at checkout|can use|a payment provider to receive the proceeds in a currency they already use.", "允许顾客在结账时使用稳定币的商家，可以通过支付服务商以自己已在使用的货币收取款项。", "A payment provider can help a business receive its usual currency.", "at checkout", "结账时", "receive the proceeds", "收取款项"],
    ["concession", "Although buyers may prefer to pay with digital tokens,|many businesses|still want|the funds to arrive in the currency they use for ordinary expenses.", "虽然买家可能更愿意用数字代币付款，但许多商家仍希望以支付日常开支所用的货币收款。", "The buyer’s payment method and the seller’s settlement currency can differ.", "digital token", "数字代币", "ordinary expenses", "日常支出"]
  ],
  context: [
    ["condition", "If an agent keeps every intermediate result inside its working context,|the relevant details|may become|harder to find as the task continues and more information accumulates.", "如果智能体把每个中间结果都保留在工作上下文中，随着任务推进和信息积累，相关细节可能会越来越难找到。", "Keeping every detail can make the important information harder to find.", "working context", "工作上下文", "accumulate", "积累"],
    ["relative", "Agents|that store detailed notes outside the immediate context|can retrieve|only the information needed for the current step rather than carrying every earlier result forward.", "在当前上下文之外保存详细笔记的智能体，可以只取回当前步骤所需的信息，而不必携带之前的所有结果。", "An agent can save notes and bring back only what it needs now.", "retrieve information", "检索信息", "carry forward", "保留并带入下一阶段"]
  ]
};

function extraLesson([patternId, sentence, translation, plain, phrase, gloss, phrase2, gloss2]) {
  const pattern = PRACTICE_PATTERNS[patternId];
  return {
    ...pattern, adapted: true, plain,
    parts: [sentence, ...pattern.examples.map(([example]) => example)],
    meanings: [translation, ...pattern.examples.map(([, meaning]) => meaning)],
    vocab: [[phrase, gloss], [phrase2, gloss2]]
  };
}

const READING_ARTICLES = [
  { ...ARTICLE_META, id: "dalio", topic: "宏观经济 · 雷·达里奥", publisher: "LinkedIn Pulse",
    cards: SENTENCE_CARDS, passage: READING_PASSAGE },
  ...ARTICLE_CATALOG.map(article => {
    const firstLesson = ARTICLE_LESSONS[article.id];
    const lessons = (EXTRA_LESSONS[article.id] || []).map(extraLesson);
    if (firstLesson) lessons.unshift({ ...firstLesson, roles: ARTICLE_ROLES[article.id] });
    const cards = lessons.map((lesson, index) => makeArticleCard(article, lesson, index));
    const passage = cards.map((card, index) => ({
      section: card.excerptType,
      editorialIntro: index === 0 ? article.summary : "",
      blocks: [{ type: "sentence", cardId: card.id }]
    }));
    return { ...article, cards, passage, hasArticleLessons: true };
  })
];

function makeArticleCard(article, lesson, index) {
  const id = article.id.toUpperCase() + "-" + String(index + 1).padStart(2, "0");
  const segments = articleSegments(lesson.parts[0], lesson.roles, lesson.note);
  const vocab = lesson.vocab.map(([word, meaning]) => ({ word, meaning, pos: "词汇 / 短语" }));
  return {
    id, segments, vocab, lesson,
    excerptType: lesson.adapted ? "Adapted study sentence · 改写例句" : "Source excerpt · 原文节选",
    category: lesson.category, categoryTone: "indigo", difficulty: "L3 · Complex",
    rawSentence: segments.map(segment => segment.text).join(""),
    sourceUrl: article.url, sourceLabel: article.publisher,
    skeleton: [lesson.pattern],
    nestedTree: [{
      role: "pred", tag: "Sentence structure", text: lesson.pattern, explain: lesson.note,
      children: segments.filter(segment => ["cl", "mod"].includes(segment.role)).map(segment => ({
        role: segment.role, tag: ROLE_STYLES[segment.role].en, text: segment.text, explain: ""
      }))
    }],
    b1Plain: lesson.plain, meaningZh: lesson.meanings[0], pattern: lesson.pattern,
    patternNote: lesson.note
  };
}

function articleQuiz(card, variantIndex) {
  const lesson = card.lesson;
  const exampleIndex = 1 + variantIndex % 2;
  const segments = articleSegments(lesson.parts[exampleIndex], lesson.roles, lesson.note);
  const categories = [...Object.values(ARTICLE_LESSONS), ...Object.values(PRACTICE_PATTERNS)]
    .filter(candidate => candidate.category !== lesson.category &&
      !([candidate.category, lesson.category].every(category => /^Subject with|^Restrictive that-clause/.test(category))));
  const offset = Math.floor(variantIndex / 2) % categories.length;
  const distractors = [0, 1, 2].map(index => categories[(offset + index) % categories.length]);
  return {
    id: `${card.id}-Q${variantIndex + 1}`,
    domain: "句型迁移",
    structurePractice: true,
    sentence: segments.map(segment => segment.text).join(""),
    segments,
    vocab: [],
    meaningZh: lesson.meanings[exampleIndex],
    prompt: "这句仿写例句与哪一个句型最吻合？",
    options: [
      { text: lesson.category, correct: true, why: lesson.note },
      ...distractors.map(candidate => ({ text: candidate.category, correct: false, why: "这句话的结构是：" + lesson.note }))
    ]
  };
}
