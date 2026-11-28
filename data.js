// 2025 CET-4 仔细阅读「对象·态度·逻辑」带练数据
window.CET4_DATA = {
  roadmap: [
    {
      stage: "第1关 · ★☆☆☆☆ 入门直白篇（先建立信心）",
      desc: "建议开启「🎓 老师带练 + ✂️ 砍掉废话」，练习定位后五步之内直接选。",
      items: [
        { id: "2606_s1_p1", label: "① 26.06 套1 P1 · 有机食品", note: "视频前半段原篇 · 初中词秒杀" },
        { id: "2506_s1_p1", label: "② 25.06 套1 P1 · 大熊猫", note: "新旧对比 · 时态未然vs已然" },
        { id: "2606_s2_p2", label: "③ 26.06 套2 P2 · 音乐共通语言", note: "正向基调 · 题文同序极顺" },
        { id: "2606_s1_p2", label: "④ 26.06 套1 P2 · 利他与自私", note: "however转折 · 末段推断" }
      ]
    },
    {
      stage: "第2关 · ★★★☆☆ 中等进阶篇（专攻转折与否定）",
      desc: "建议先「⏱️ 盲刷」再切回带练复盘，重点练句首 While、But 看前/后、隐形否定。",
      items: [
        { id: "2506_s1_p2", label: "⑤ 25.06 套1 P2 · 天赋vs坚毅", note: "同位语陷阱 · But 看前/后" },
        { id: "2506_s2_p1", label: "⑥ 25.06 套2 P1 · 着装心理学", note: "科学新发现 · 句首While反推" },
        { id: "2506_s2_p2", label: "⑦ 25.06 套2 P2 · 古典音乐", note: "时间对比 · few 隐形否定" },
        { id: "2506_s3_p1", label: "⑧ 25.06 套3 P1 · 外在vs内在美", note: "数字跳过 · 跨段例证坑" },
        { id: "2606_s3_p1", label: "⑨ 26.06 套3 P1 · 生理vs道德厌恶", note: "if at all 否定 · 实验目的" },
        { id: "2606_s3_p2", label: "⑩ 26.06 套3 P2 · 了解陌生人", note: "首段主旨 · 实地实验对比" }
      ]
    },
    {
      stage: "第3关 · ★★★★★ 高难防坑篇（专治二卷硬骨头）",
      desc: "全程「⏱️ 盲刷 + 计时 10–12 分钟/篇」，练习盯紧主语、词缀拆词与二选一果断取舍。",
      items: [
        { id: "2606_s2_p1", label: "⑪ 26.06 套2 P1 · 冒充者综合征", note: "视频二卷原篇 · 主语/代入坑" },
        { id: "2506_s3_p2", label: "⑫ 25.06 套3 P2 · 植物肉风潮", note: "例证反推长难句 · 比较级坑" },
        { id: "2512_s3_p1", label: "⑬ 25.12 套3 P1 · 米其林纯素", note: "词性偷换 · 下一题夹逼定界" },
        { id: "2512_s3_p2", label: "⑭ 25.12 套3 P2 · DNA基因检测", note: "non-/fore- 词缀综合验收" },
        { special: true, label: "⑮ 25.12 套1&2 · 4篇特训卡", note: "考前速刷20题高频陷阱收尾" }
      ]
    }
  ],
  warmup: [
    {
      id: "w1",
      tag: "逻辑铁律 · 句首 While",
      quote: "While our initial attraction may be based, in part, on physical chemistry, it is the meeting of our inner worlds that creates the lasting intimacy and spiritual connection for which we long.",
      question: "（25.6 套3 改）问：What brings about spiritual connection？用初中词汇怎么看这句？",
      options: [
        { k: "A", text: "看前半句：initial attraction / physical chemistry（最初的身体化学反应）", ok: false },
        { k: "B", text: "砍掉前半句，逗号后补“但是”：the meeting of our inner worlds（内心世界相遇）", ok: true }
      ],
      explain: "句首看到 While，90% 翻译成“尽管”！中文“尽管……但是……”，英文不写 but，你要在逗号后自己补一个“但是”。所以 While 后面全是铺垫废话，两个干扰项（attraction / physical chemistry）都藏在前半句等你跳！"
    },
    {
      id: "w2",
      tag: "逻辑铁律 · But 看前还是看后？",
      quote: "With those born with natural talents, it feels as if they excel without really trying. But what about those of us who don't have a natural talent?",
      question: "（25.6 套1 改）问：What does the passage say about people born with natural talents？But 后面看吗？",
      options: [
        { k: "A", text: "看 But 后面，因为老师说过“转折后面都是重点”", ok: false },
        { k: "B", text: "坚决只看 But 前面，因为题干问的是“天生有天赋的人”", ok: true }
      ],
      explain: "千万别教条主义！题干问转折前的主语（有天赋的人）怎么样，转折后已经换成了“没有天赋的人”，看转折后必错！但如果你前句没看懂，可以瞄一眼后句“没天赋的人努力也能成功”，反推前句一定是“有天赋的人不用努力”。"
    },
    {
      id: "w3",
      tag: "态度信号 · 隐形否定 few / little / rarely",
      quote: "Fans of classical music can also tell you that there are few types of music that are more expressive.",
      question: "（25.6 套2 改）这句话里出现了一个 few，加上后面的 more expressive，在选项里对应什么？",
      options: [
        { k: "A", text: "只有少数几种音乐更有表现力（选 less expressive）", ok: false },
        { k: "B", text: "几乎没有哪种音乐更有表现力 ＝ 它是最具表现力的（选 most expressive）", ok: true }
      ],
      explain: "few 和 little（不带 a）不叫“一点点”，叫“几乎没有＝否定”！“几乎没有比它更强的”＝它就是最强的（最高级）。25.12 套1 同样考了 doctors rarely consider ＝ give little thought（几乎不考虑）。"
    },
    {
      id: "w4",
      tag: "对象防坑 · 定语从句偷换主语",
      quote: "The specific proteins [that a drug is designed to modify] can react differently to the medicine over the course of a 24-hour cycle.",
      question: "（25.12 套1 改）问：What does the author say about specific proteins？哪个动作是 proteins 发出的？",
      options: [
        { k: "A", text: "modify / be designed（修饰或被设计）", ok: false },
        { k: "B", text: "can react differently（做出不同反应）", ok: true }
      ],
      explain: "这就是 UP 主强调“语法至少学20分钟定语从句”的原因！名词 proteins 后面紧跟了一个修饰语 [that a drug is designed to modify]，里面的 design 和 modify 都是“药（drug）”的动作，不是 proteins 的！抽掉括号看主干：proteins can react differently。"
    },
    {
      id: "w5",
      tag: "2026视频心法 · 五步之内必有解药",
      quote: "Organic products don't necessarily have fewer pesticides—in fact, they may have more. There is also no big difference between organic and non-organic products from a food-safety perspective.",
      question: "（26.06 套1 P1 48题）问：What does the passage say about organic and non-organic products as far as food safety is concerned？看到定位句后还要往后看杀虫剂细节吗？",
      options: [
        { k: "A", text: "要继续往后读两段，比较天然杀虫剂和化学杀虫剂的数量", ok: false },
        { k: "B", text: "立刻收手！定位句已直白说出 no big difference，直接选“无实质差异”", ok: true }
      ],
      explain: "视频原话核心铁律：“五步之内必有解药，千万别往后多看！”一旦定位到 food-safety perspective，前面那句刚好写着 no big difference（没有大差别），直接对应选项 no substantial difference，多看必掉坑！"
    },
    {
      id: "w6",
      tag: "2026视频心法 · 生活代入 + 主语防坑",
      quote: "They think that any success is due to external circumstances or just luck and chance.",
      question: "（26.06 二卷 · 冒充者心理）问：这类人有什么特征？怎么用生活常识秒排干扰项？",
      options: [
        { k: "A", text: "他们真的只能依靠运气和机会才能取得成功（rely on luck）", ok: false },
        { k: "B", text: "他们自己主观上把成就归咎于好运（attribute achievements to good fortune）", ok: true }
      ],
      explain: "视频代入法：就像别人夸你考 140 分好厉害，你嘴上说“哪有啦都是运气好”。人家本身就有实力，只是“自己认为”靠运气，不是“真的只能靠运气”！"
    }
  ],

  passages: [
    // =========================================================
    // 0-1. 2026.06 Set 1 Passage 1: 有机食品值得更高价格吗（2026视频精讲原篇）
    // =========================================================
    {
      id: "2606_s1_p1",
      tag: "26.06 第1套 · P1",
      title: "有机食品值得高价吗？（2026视频实战原篇）",
      meta: "题号 46–50 · 核心考点：双方面基调 / 不确定态度 / 五步解药不往后多看",
      strategyBanner: "2026视频精讲原篇：初天曦在视频里用“小学/初中基础词”秒杀这篇！记住：看到 best + wallet 就锁定双方面，看到 no big difference 立刻收手，千万别往后多看！",
      paragraphs: [
        {
          id: "p1",
          text: "Is organic food worth the higher price? It's the classic grocery store dilemma. On the one hand, your family dinner table deserves only the best. On the other hand, your wallet can only stretch so far.",
          zh: "有机食品值得更高的价格吗？这是超市购物时的经典两难。一方面，你家的餐桌理应配得上最好的；另一方面，你的钱包预算却有限。",
          marks: [
            { phrase: "classic grocery store dilemma", type: "target" },
            { phrase: "On the one hand", type: "contrast" },
            { phrase: "best", type: "match" },
            { phrase: "On the other hand", type: "contrast" },
            { phrase: "wallet can only stretch so far", type: "match" }
          ]
        },
        {
          id: "p2",
          text: "Whether or not to buy organic is a personal decision, said Mike von Massow, professor of Food Agriculture. Science won't give a clear-cut answer to the question of whether organic food is \"better.\" There are often trade-offs and answers become less definitive depending on the product under consideration.",
          zh: "食品农业教授迈克·冯·马索表示，买不买有机食品是个人决定。对于有机食品是否“更好”，科学界给不出明确答案，往往需要权衡，视具体产品而定。",
          marks: [
            { phrase: "Whether or not to buy organic is a personal decision, said Mike von Massow, professor of Food Agriculture.", type: "noise" },
            { phrase: "Science", type: "target" },
            { phrase: "won't give a clear-cut answer", type: "attitude" },
            { phrase: "whether organic food is \"better.\"", type: "match" },
            { phrase: "less definitive", type: "attitude" }
          ]
        },
        {
          id: "p3",
          text: "One thing is definitive: Organic and conventionally grown food are equally nutritious. From a nutrition point of view, there is no difference between organic and traditionally grown products.",
          zh: "有一点是确定的：有机食品和常规种植食品营养同等丰富。从营养学角度来看，两者并无差别。",
          marks: [
            { phrase: "One thing is definitive: Organic and conventionally grown food are equally nutritious. From a nutrition point of view, there is no difference between organic and traditionally grown products.", type: "noise" }
          ]
        },
        {
          id: "p4",
          text: "Organic products don't necessarily have fewer pesticides—in fact, they may have more. There is also no big difference between organic and non-organic products from a food-safety perspective. Even organic growers use pesticides. Testing shows little if any pesticide remains on conventionally grown products.",
          zh: "有机产品未必杀虫剂更少——事实上可能更多。从食品安全角度看，有机和非有机产品之间也没有太大区别。就连有机种植者也会使用杀虫剂。",
          marks: [
            { phrase: "don't necessarily", type: "attitude" },
            { phrase: "no big difference", type: "match" },
            { phrase: "food-safety perspective", type: "target" },
            { phrase: "Even organic growers use pesticides. Testing shows little if any pesticide remains on conventionally grown products.", type: "noise" }
          ]
        },
        {
          id: "p5",
          text: "In fact, organic farmers often use larger quantities of pesticide because they can only use the natural variety of insect-killers. Chemical pesticides generally kill a much wider range of pests than any single natural pesticide.",
          zh: "实际上，有机农民往往使用更大剂量的杀虫剂，因为他们只能用天然杀虫剂；而化学杀虫剂通常比单一天然杀虫剂能消灭更广泛的害虫。",
          marks: [
            { phrase: "In fact, organic farmers often use larger quantities of pesticide because they can only use the natural variety of insect-killers. Chemical pesticides generally kill a much wider range of pests than any single natural pesticide.", type: "noise" }
          ]
        },
        {
          id: "p6",
          text: "The use of animal waste in organic agriculture can also be a factor in the spread of bacteria like E. coli and salmonella. Over the past 10 years, Canada has seen more food-safety recalls for organic products, proportionally, than for conventional products.",
          zh: "有机农业中使用动物粪便也可能导致细菌传播。过去10年，加拿大有机产品按比例出现的食品安全召回比常规产品更多。",
          marks: [
            { phrase: "The use of animal waste in organic agriculture can also be a factor in the spread of bacteria like E. coli and salmonella. Over the past 10 years, Canada has seen more food-safety recalls for organic products, proportionally, than for conventional products.", type: "noise" }
          ]
        },
        {
          id: "p7",
          text: "On the whole, organic agriculture may have a smaller environmental footprint. That's mostly because the risk of groundwater contamination from organic farming is lower. Organic farmers never used neonics, the controversial pesticides that have been linked to shrinking bee populations worldwide.",
          zh: "总体而言，有机农业对环境的足迹（影响）可能更小，主要是因为其地下水污染风险更低，且从不使用引发争议的新烟碱类杀虫剂。",
          marks: [
            { phrase: "On the whole", type: "contrast" },
            { phrase: "organic agriculture", type: "target" },
            { phrase: "may", type: "attitude" },
            { phrase: "smaller environmental footprint", type: "match" },
            { phrase: "Organic farmers never used neonics, the controversial pesticides that have been linked to shrinking bee populations worldwide.", type: "noise" }
          ]
        },
        {
          id: "p8",
          text: "Traditional agriculture has been making \"dramatic improvements\" to reduce its impact on the environment. It isn't a black-and-white picture, though. Organic farming is much less efficient when it comes to land use, although yields vary considerably depending on the crop.",
          zh: "传统农业也在做出“显著改进”以减少环境影响。不过事情并非非黑即白。有机农业在土地利用上效率低得多，尽管产量因作物而异。",
          marks: [
            { phrase: "Traditional agriculture has been making \"dramatic improvements\" to reduce its impact on the environment. It isn't a black-and-white picture, though. Organic farming is much less efficient when it comes to land use, although yields vary considerably depending on the crop.", type: "noise" }
          ]
        },
        {
          id: "p9",
          text: "On the other hand, advocates of organic farming argue yields and efficiency could be significantly improved if the food industry devoted as much research and money to organic farming as it does conventional agriculture.",
          zh: "另一方面，有机农业的支持者认为，如果食品行业向有机农业投入与常规农业同样多的研发和资金，产量和效率就能大幅提高。",
          marks: [
            { phrase: "advocates of organic farming", type: "target" },
            { phrase: "could be", type: "attitude" },
            { phrase: "significantly improved", type: "match" },
            { phrase: "devoted as much research and money", type: "match" }
          ]
        }
      ],
      questions: [
        {
          num: 46,
          typeTag: "双方面基调（On one hand ... On the other hand）",
          stem: "What is the classic grocery store dilemma?",
          stemCn: "什么是超市购物时的经典两难困境？",
          answer: "D",
          locatePara: "p1",
          locatePhrase: "On the one hand, your family dinner table deserves only the best. On the other hand, your wallet can only stretch so far.",
          steps: {
            step1: "圈定位词：<code>classic grocery store dilemma</code>，直接锁定第 1 段。",
            step2: "看结构：一上来就是 <code>On the one hand...</code>（一方面）和 <code>On the other hand...</code>（另一方面）。",
            step3: "初中词汇秒杀：前面认识 <code>best</code>（最好的食物），后面认识 <code>wallet</code>（钱包有限/没钱）。既然是<strong>双方面</strong>，只提单方面的 A、B、C 全淘汰，直接选兼顾“想要最好 + 预算有限”的 D！"
          },
          options: {
            A: { text: "Whether or not one should eat organic food.", tag: "单方面+未中核心", reason: "第1段没只问吃不吃，而是“想买最好的”与“钱包不够”的矛盾。" },
            B: { text: "Whether or not one can stretch their wallet far.", tag: "只看后半句（漏掉一方面）", reason: "只抓了 On the other hand 后的钱包，丢了前半句的 best food。" },
            C: { text: "Organic food costs more but it certainly tastes better.", tag: "无中生有（没提味道）", reason: "原文完全没提到口味更好（tastes better）。" },
            D: { text: "One wants the best food but their budget is limited.", tag: "双方面完美对应", reason: "best food = best；budget is limited = wallet can only stretch so far！" }
          }
        },
        {
          num: 47,
          typeTag: "态度判断（won't give clear-cut answer）",
          stem: "What do we learn about organic food from science?",
          stemCn: "关于有机食品，我们能从科学中了解到什么？",
          answer: "A",
          locatePara: "p2",
          locatePhrase: "Science won't give a clear-cut answer to the question of whether organic food is \"better.\"",
          steps: {
            step1: "圈定位词：<code>science</code> + <code>organic food</code>，定位第 2 段第 2 句。",
            step2: "五步之内出答案：只看这一句 <code>Science won't give a clear-cut answer... whether organic food is \"better.\"</code>，不用往后看！",
            step3: "抓基础词：<code>won't give ... answer</code>（给不出答案＝不确定 <code>uncertain</code>）+ <code>better</code>。直接找含 <code>better</code> + <code>uncertain</code> 的选项 A！"
          },
          options: {
            A: { text: "Whether it is any better remains uncertain.", tag: "原词 better + 态度精确", reason: "better 原词复现；won't give a clear-cut answer = remains uncertain（仍然不确定）！" },
            B: { text: "Whether it is healthier is under consideration.", tag: "对象偷换（healthier）", reason: "原文问的是 better，不是 healthier；under consideration（正在考虑）也不是“给不出明确答案”。" },
            C: { text: "Whether it is more nutritious than conventional food is arguable.", tag: "与第3段矛盾", reason: "第3段明确说了 equally nutritious（营养完全相同），不是“有争议”。" },
            D: { text: "Whether it is going to replace conventional food is still unclear.", tag: "无中生有（取代）", reason: "原文根本没提到有机食品要取代（replace）常规食品。" }
          }
        },
        {
          num: 48,
          typeTag: "五步解药 · 定位后不往后多看",
          stem: "What does the passage say about organic and non-organic products as far as food safety is concerned?",
          stemCn: "就食品安全而言，文章对有机和非有机产品说了什么？",
          answer: "D",
          locatePara: "p4",
          locatePhrase: "There is also no big difference between organic and non-organic products from a food-safety perspective.",
          steps: {
            step1: "圈定位词：<code>food safety</code> + <code>organic and non-organic products</code>，直奔第 4 段第 2 句。",
            step2: "<strong>视频核心提醒</strong>：找到 <code>food-safety perspective</code> 这句话后立刻停下！千万别继续往下读第 5 段杀虫剂数量对比！",
            step3: "读出初中词：<code>no big difference</code>（没有很大差别）＝ <code>no substantial difference</code>，直接秒选 D！"
          },
          options: {
            A: { text: "Their difference is the conventions used to test them.", tag: "原词杂糅", reason: "原文只说 Testing shows...，没说检测标准不同。" },
            B: { text: "They differ in how much pesticide remains on them.", tag: "多看后文掉坑", reason: "视频强调别去纠结杀虫剂残留细节，定位句本身明确说食品安全上“没啥区别”。" },
            C: { text: "One relies on pesticides whereas the other does not.", tag: "绝对化错误", reason: "第4段明确说 Even organic growers use pesticides（有机种植者也用杀虫剂）。" },
            D: { text: "There is no substantial difference between the two.", tag: "同义替换秒杀", reason: "no substantial difference（无实质差异）＝ no big difference！" }
          }
        },
        {
          num: 49,
          typeTag: "总体态度（On the whole + may）",
          stem: "What does the author say about organic farming?",
          stemCn: "作者对有机农业说了什么？",
          answer: "C",
          locatePara: "p7",
          locatePhrase: "On the whole, organic agriculture may have a smaller environmental footprint.",
          steps: {
            step1: "题文同序：48 题在第 4 段，50 题在末段，49 题夹在中间第 7 段（<code>On the whole, organic agriculture...</code>）。",
            step2: "抓正向基调 + 情态动词 <code>may</code>：<code>may have a smaller environmental footprint</code>（对环境影响可能更小）。",
            step3: "排除反面项：A 说“该怪有机农业导致蜜蜂减少”（原文说他们从不用 neonics），D 说“污染一样多”（原文说 lower），直接选正向的 C！"
          },
          options: {
            A: { text: "It may be blamed for the shrinking bee populations in the world.", tag: "对象与正负全反", reason: "原文明确说 Organic farmers never used neonics（从不用这种伤害蜜蜂的农药）。" },
            B: { text: "It minimizes the use of controversial pesticides in its operations.", tag: "程度偷换", reason: "原文是 never used neonics（特定农药），且前面说过有机农业总体杀虫剂用量反而可能更大。" },
            C: { text: "It may impact the environment less than conventional farming.", tag: "基调+同义替换", reason: "may impact ... less = may have a smaller environmental footprint！" },
            D: { text: "It contaminates groundwater as much as conventional farming.", tag: "比较级方向相反", reason: "原文说地下水污染风险更低（is lower），不是一样多（as much as）。" }
          }
        },
        {
          num: 50,
          typeTag: "末段条件句（could be improved if...）",
          stem: "What do advocates of organic farming argue about its yields and efficiency?",
          stemCn: "有机农业的支持者对其产量和效率提出了什么观点？",
          answer: "B",
          locatePara: "p9",
          locatePhrase: "yields and efficiency could be significantly improved if the food industry devoted as much research and money to organic farming",
          steps: {
            step1: "圈定位词：<code>advocates</code> + <code>yields and efficiency</code>，锁定最后一段第 9 段。",
            step2: "只看这 1 句话：出现 <code>improved</code>（改善）+ 条件 <code>research and money</code>（研究与资金）。",
            step3: "排除未提及概念：原文没提“新技术（new technologies）”、没提“健康益处（health benefits）”、没提“降低环境成本”，直接选 B！"
          },
          options: {
            A: { text: "They would increase quickly with the emergence of new technologies.", tag: "原文未提", reason: "定位句说的是 research and money，没提“新技术出现”。" },
            B: { text: "They would improve remarkably with more research and investment.", tag: "原词+基础替换", reason: "improve remarkably = significantly improved；research and investment = research and money！" },
            C: { text: "They would be achieved along with enormous health benefits.", tag: "原文未提", reason: "末段根本没提到健康益处。" },
            D: { text: "They would considerably lower the cost to the environment.", tag: "原文未提", reason: "末段讨论的是产量和效率，没提环境成本。" }
          }
        }
      ],
      vocab: [
        { en: "budget is limited = wallet can only stretch so far", zh: "预算有限（钱包只能撑到这）", tip: "26.06 套1 P1 46题" },
        { en: "uncertain = won't give a clear-cut answer", zh: "不确定 / 给不出明确答案", tip: "26.06 套1 P1 47题" },
        { en: "no substantial difference = no big difference", zh: "没有实质性差别", tip: "26.06 套1 P1 48题" },
        { en: "smaller environmental footprint = impact less", zh: "更小的环境足迹 ＝ 影响更小", tip: "26.06 套1 P1 49题" },
        { en: "investment = money / remarkably = significantly", zh: "资金投入 / 显著地", tip: "26.06 套1 P1 50题" }
      ]
    },

    // =========================================================
    // 0-2. 2026.06 Set 1 Passage 2: 人性利他还是自私（基因与环境）
    // =========================================================
    {
      id: "2606_s1_p2",
      tag: "26.06 第1套 · P2",
      title: "人性天生利他还是自私？（基因与环境）",
      meta: "题号 51–55 · 核心考点：Yet/However转折 / 末段主旨推断 / 排除未提概念",
      strategyBanner: "26.06 套1 第二篇：典型科普“基因 vs 环境”两面论证。盯紧 however、Yet 和末段 Thus 总结句，同样遵守“定位句附近出答案”！",
      paragraphs: [
        {
          id: "p1",
          text: "It is still controversial whether we are fundamentally generous or selfish and whether these tendencies are shaped by our genes or environment.",
          zh: "人类本质上是慷慨还是自私，以及这些倾向是由基因还是环境塑造的，至今仍有争议。",
          marks: [
            { phrase: "controversial", type: "attitude" },
            { phrase: "genes or environment", type: "target" }
          ]
        },
        {
          id: "p2",
          text: "Some evidence points to humans being born cooperative. At later stages in life we routinely work together to reach goals and help out in times of need.",
          zh: "一些证据表明人类天生具有合作性。在人生的后期阶段，我们经常共同努力实现目标，并在需要时伸出援手。",
          marks: [
            { phrase: "Some evidence points to humans being born cooperative. At later stages in life we routinely work together to reach goals and help out in times of need.", type: "noise" }
          ]
        },
        {
          id: "p3",
          text: "Yet instances of selfish behavior are also plenty. One recent study tested people's willingness to set aside selfish interests to reach a greater good. It found that being selfish was more advantageous than cooperating. The benefit may be short-lived, however. Another study showed that players who cooperated did better in the long run.",
          zh: "然而自私行为的例子也比比皆是。最近一项研究测试了人们放下私利的意愿，发现自私比合作更有优势。不过，这种好处可能是短暂的。另一项研究表明，合作的玩家从长远来看表现更好。",
          marks: [
            { phrase: "One recent study", type: "target" },
            { phrase: "being selfish was more advantageous", type: "match" },
            { phrase: "The benefit may be short-lived, however.", type: "contrast" },
            { phrase: "may", type: "attitude" },
            { phrase: "Another study showed that players who cooperated did better in the long run.", type: "noise" }
          ]
        },
        {
          id: "p4",
          text: "It seems that human nature supports both pro-social and selfish traits. Genetic studies have made some progress toward identifying their biological roots. By comparing identical twins, who share nearly 100 percent of their genes, and non-identical twins, who share about half, researchers have found overwhelming evidence for genetic effects on behaviors. In these twin studies, identical and non-identical twins are asked, for example, to split a sum of money with a peer. Such studies often also rely on careful psychological assessments and DNA analysis.",
          zh: "人性似乎同时支持亲社会和自私特质。通过对比同卵双胞胎和异卵双胞胎，研究人员发现了基因影响行为的压倒性证据。",
          marks: [
            { phrase: "identical twins", type: "target" },
            { phrase: "non-identical twins", type: "target" },
            { phrase: "overwhelming evidence for genetic effects on behaviors", type: "match" },
            { phrase: "In these twin studies, identical and non-identical twins are asked, for example, to split a sum of money with a peer. Such studies often also rely on careful psychological assessments and DNA analysis.", type: "noise" }
          ]
        },
        {
          id: "p5",
          text: "Other work highlights specific genes as key players. My colleagues and I recently identified a gene linked to altruistic behavior and found that a particular variant of it was associated with more selfish behavior in preschoolers.",
          zh: "其他研究强调特定基因是关键因素。我和同事最近发现了一个与利他行为相关的基因，并发现它的某一种变体与学龄前儿童更自私的行为有关。",
          marks: [
            { phrase: "My colleagues and I", type: "target" },
            { phrase: "identified a gene linked to altruistic behavior", type: "match" },
            { phrase: "and found that a particular variant of it was associated with more selfish behavior in preschoolers.", type: "noise" }
          ]
        },
        {
          id: "p6",
          text: "According to evolutionary scientists, cooperative behavior may have evolved first among relatives to promote the continuation of their genetic line. As communities diversified, mutual support could have broadened to include individuals not linked by blood. Another possibility is that humans cooperate to gain some advantage, such as boosting reputation. Finally, evolutionary processes take place at the group level. Groups of highly cooperative individuals have higher chances of survival because they can work together to reach goals that are unattainable to less cooperative groups.",
          zh: "进化科学家认为，合作行为最初可能在亲属之间进化，以促进基因延续；随着群体多样化，互助扩大到无血缘关系的个体。",
          marks: [
            { phrase: "evolutionary scientists", type: "target" },
            { phrase: "may have evolved first among relatives", type: "match" },
            { phrase: "As communities diversified, mutual support could have broadened to include individuals not linked by blood. Another possibility is that humans cooperate to gain some advantage, such as boosting reputation. Finally, evolutionary processes take place at the group level. Groups of highly cooperative individuals have higher chances of survival because they can work together to reach goals that are unattainable to less cooperative groups.", type: "noise" }
          ]
        },
        {
          id: "p7",
          text: "Yet almost no behavior is entirely genetic, even among identical twins. Culture, schooling and parenting are important determinants of cooperation. Thus, the degree to which we act cooperatively or selfishly is unique to each individual and depends on a variety of genetic and environmental influences.",
          zh: "然而，几乎没有哪种行为完全由基因决定，即使是同卵双胞胎也是如此。文化、学校教育和家庭教养是合作的重要决定因素。因此，我们的合作或自私程度取决于基因与环境的共同影响。",
          marks: [
            { phrase: "Yet", type: "contrast" },
            { phrase: "almost no behavior is entirely genetic", type: "attitude" },
            { phrase: "Culture, schooling and parenting are important determinants of cooperation.", type: "match" },
            { phrase: "Thus", type: "contrast" }
          ]
        }
      ],
      questions: [
        {
          num: 51,
          typeTag: "细节 + however转折补充",
          stem: "What is the finding of one recent study about being selfish?",
          stemCn: "最近一项关于自私的研究有什么发现？",
          answer: "A",
          locatePara: "p3",
          locatePhrase: "It found that being selfish was more advantageous than cooperating. The benefit may be short-lived, however.",
          steps: {
            step1: "圈定位词：<code>one recent study</code> + <code>being selfish</code>，直接定位第 3 段。",
            step2: "紧挨着两句连着看：第1句说自私 <code>more advantageous</code>（有好处），紧接一句 <code>The benefit may be short-lived, however.</code>（但好处是短暂的）。",
            step3: "基础词替换：<code>benefit</code>（好处）+ <code>short-lived</code>（短命的）＝ <code>in the short term</code>（短期内），直接选 A！"
          },
          options: {
            A: { text: "It may bring certain benefits in the short term.", tag: "原词+同义替换", reason: "may = may；benefits = benefit；in the short term = short-lived！" },
            B: { text: "It usually yields more disadvantages than advantages.", tag: "逻辑相反", reason: "原文明确说 being selfish was more advantageous（更有优势）。" },
            C: { text: "It serves individual interest rather than a collective's.", tag: "偏离研究发现", reason: "这不是研究发现的核心结论，原文测试的是是否愿意放下私利，发现自私有短期优势。" },
            D: { text: "It may give way to cooperating in the long run.", tag: "对象张冠李戴", reason: "末句说的是“合作的玩家长远表现更好”，没说自私会让位于合作。" }
          }
        },
        {
          num: 52,
          typeTag: "对象定位（双胞胎研究结论）",
          stem: "What have researchers found by studying identical and non-identical twins?",
          stemCn: "研究人员通过研究同卵和异卵双胞胎发现了什么？",
          answer: "B",
          locatePara: "p4",
          locatePhrase: "researchers have found overwhelming evidence for genetic effects on behaviors.",
          steps: {
            step1: "圈定位词：<code>identical and non-identical twins</code>，锁定第 4 段。",
            step2: "跳过中间比例数字（100% / half）和分钱例子（for example），直接看 <code>researchers have found...</code> 后半句！",
            step3: "核心主干：<code>genetic effects on behaviors</code>（基因对行为有压倒性影响）→ 对应 B 项（行为很大程度上受基因特质影响）。"
          },
          options: {
            A: { text: "They are overwhelmingly different in the amounts of genes.", tag: "细节曲解", reason: "双胞胎基因相似度不同只是实验设计条件，不是研究“发现的结论”。" },
            B: { text: "One's behavior is largely determined by their genetic traits.", tag: "主干精准对应", reason: "overwhelming evidence for genetic effects on behaviors = largely determined by genetic traits！" },
            C: { text: "One's biological roots can be identified by their genes.", tag: "偷换概念", reason: "原文说的是寻找行为的生物根源（biological roots of traits），不是用基因识别人的根源。" },
            D: { text: "They differ from each other in their behavior patterns.", tag: "原文未提", reason: "这段没重点比较两类双胞胎行为模式有多不同。" }
          }
        },
        {
          num: 53,
          typeTag: "主语 + 原句精准匹配",
          stem: "What did the author and colleagues identify in their recent research?",
          stemCn: "作者和同事在最近的研究中识别/发现了什么？",
          answer: "C",
          locatePara: "p5",
          locatePhrase: "My colleagues and I recently identified a gene linked to altruistic behavior",
          steps: {
            step1: "圈定位词：<code>author and colleagues</code> + <code>identify</code>，定位第 5 段 <code>My colleagues and I recently identified...</code>。",
            step2: "<strong>五步之内必有解药</strong>：看紧跟在 <code>identified</code> 后面的宾语——<code>a gene linked to altruistic behavior</code>！",
            step3: "<code>linked to</code> ＝ <code>associated with</code>，直接选 C！注意 A 项说“识别了自私行为”，原文 identified 的是“基因（gene）”！"
          },
          options: {
            A: { text: "A gene-related selfish behavior in preschool children.", tag: "偷换宾语", reason: "原文 identified 的对象是 a gene，而 variant 与自私行为有关是 found 的补充。" },
            B: { text: "Key factors that determine one's altruistic behavior.", tag: "扩大范围", reason: "原文只说发现了一个基因（a gene），不是“决定利他行为的关键因素们”。" },
            C: { text: "A specific gene associated with altruistic behavior.", tag: "同义替换秒杀", reason: "identified a gene linked to altruistic behavior = A specific gene associated with altruistic behavior！" },
            D: { text: "Roles played by genes in shaping one's character.", tag: "太宽泛未中", reason: "不是这一句 identified 的具体内容。" }
          }
        },
        {
          num: 54,
          typeTag: "进化起源（first = initially originated）",
          stem: "What do we learn from evolutionary scientists about cooperative behavior?",
          stemCn: "关于合作行为，我们从进化科学家那里了解到什么？",
          answer: "A",
          locatePara: "p6",
          locatePhrase: "cooperative behavior may have evolved first among relatives to promote the continuation of their genetic line.",
          steps: {
            step1: "圈定位词：<code>evolutionary scientists</code> + <code>cooperative behavior</code>，直奔第 6 段第 1 句。",
            step2: "只看第 1 句：<code>evolved first among relatives</code>（最初在亲属间进化）。后半段说“后来扩大到无血缘关系的人”，别被混在一起。",
            step3: "基础词替换：<code>first</code> ＝ <code>initially originated</code>；<code>relatives</code>（亲戚）＝ 下句刚解释过的 <code>individuals linked by blood</code>（有血缘关系的人），选 A！"
          },
          options: {
            A: { text: "It may have initially originated in individuals linked by blood.", tag: "精准同义替换", reason: "may have = may have；initially originated = evolved first；individuals linked by blood = relatives！" },
            B: { text: "It may have caused the diversification of communities.", tag: "因果倒置", reason: "原文是 As communities diversified（随着社区多样化），不是合作导致多样化。" },
            C: { text: "It helps to build relationships among blood-related people.", tag: "偷换目的", reason: "原文目的是 promote the continuation of their genetic line（延续基因），不是建立关系。" },
            D: { text: "It guarantees the achievement of goals otherwise unattainable.", tag: "绝对化错误", reason: "原文说的是 higher chances of survival（更高生存机会），选项用 guarantees（保证）太绝对！" }
          }
        },
        {
          num: 55,
          typeTag: "末段 Yet 转折 + 推断题",
          stem: "What can we infer from the last paragraph?",
          stemCn: "从最后一段我们可以推断出什么？",
          answer: "D",
          locatePara: "p7",
          locatePhrase: "Culture, schooling and parenting are important determinants of cooperation.",
          steps: {
            step1: "定位最后一段，一上来看到强转折 <code>Yet almost no behavior is entirely genetic</code>（几乎没有行为完全由基因决定）。",
            step2: "紧接着列出决定因素：<code>Culture, schooling and parenting</code>（文化、学校教育、家庭教养）。",
            step3: "既然受后天教育和养育决定，就说明合作行为是可以后天培养的（<code>be cultivated</code>），B 和 C 都说是天生的/基因决定的，直接排除，选 D！"
          },
          options: {
            A: { text: "Cooperative behavior is evident among identical twins.", tag: "无中生有", reason: "末段提同卵双胞胎是为了说“连他们都不完全受基因决定”。" },
            B: { text: "One is born either cooperative or non-cooperative.", tag: "与末段主旨相反", reason: "末段强调后天环境（文化、教育、养育）同样决定合作程度。" },
            C: { text: "Genes determine one's tendency to cooperate.", tag: "绝对化且漏掉环境", reason: "原文明确说取决于 genetic and environmental influences（基因和环境共同影响）。" },
            D: { text: "Cooperative behavior may be cultivated.", tag: "后天培养精准推断", reason: "Culture, schooling and parenting（文化、学校教育和家庭教养）＝ 后天可培养（cultivated）！" }
          }
        }
      ],
      vocab: [
        { en: "short-lived = in the short term", zh: "短暂的 / 在短期内", tip: "26.06 套1 P2 51题" },
        { en: "linked to = associated with", zh: "与……有关联", tip: "26.06 套1 P2 53题" },
        { en: "relatives = individuals linked by blood", zh: "亲属 ＝ 有血缘关系的人", tip: "26.06 套1 P2 54题" },
        { en: "schooling and parenting → be cultivated", zh: "学校教育与家庭教养 → 可被后天培养", tip: "26.06 套1 P2 55题" },
        { en: "controversial", zh: "有争议的（正反两面常有转折）", tip: "26.06 套1 P2 首段信号词" }
      ]
    },

    // =========================================================
    // 0-3. 2026.06 Set 2 Passage 1: 冒充者综合征（2026视频二卷原篇）
    // =========================================================
    {
      id: "2606_s2_p1",
      tag: "26.06 第2套 · P1",
      title: "冒充者综合征：自卑的学霸（2026视频二卷原篇）",
      meta: "题号 46–50 · 核心考点：生活代入法 / 五步解药 / 主语防坑",
      strategyBanner: "2026视频二卷原篇：二卷段落少、长难句多、爱设主语坑！记住视频心法：把自己代入“考140还说自己运气好”的场景，分清“自认为靠运气”≠“真的靠运气”。",
      paragraphs: [
        {
          id: "p1",
          text: "People who systematically underestimate themselves and their own performance suffer from the so-called Impostor Phenomenon. They think that any success is due to external circumstances or just luck and chance. Those people live in constant fear that their \"deception\" will be exposed.",
          zh: "系统性低估自己和自身表现的人患有“冒充者现象”。他们认为任何成功都归因于外部环境或仅仅是运气和巧合，并长期生活在“欺骗”会被揭穿的恐惧中。",
          marks: [
            { phrase: "underestimate themselves", type: "target" },
            { phrase: "think that any success is due to external circumstances or just luck and chance", type: "match" },
            { phrase: "constant fear", type: "attitude" }
          ]
        },
        {
          id: "p2",
          text: "It is common for people to question their abilities now and again. A healthy amount of reflection and self-doubt can protect a person from acting impulsively. However, there are people who are permanently plagued by a massive amount of self-doubt despite delivering a good performance. They think that all of their successes are not a product of their skill or hard work; instead they attribute their own successes to external circumstances, for example, to luck and chance, or believe that their performance is massively overestimated by others. Failures, on the other hand, are always internalised as the result of their own shortcomings.",
          zh: "人们偶尔质疑自己很正常。适度的反思和自我怀疑能防止人冲动行事。然而，有些人尽管表现优异，却长期被极度自我怀疑困扰，把成功归因于运气，把失败全算作自己的缺点。",
          marks: [
            { phrase: "healthy amount of reflection and self-doubt", type: "target" },
            { phrase: "protect a person from acting impulsively", type: "match" },
            { phrase: "However", type: "contrast" },
            { phrase: "attribute their own successes to external circumstances, for example, to luck and chance", type: "match" },
            { phrase: "Failures, on the other hand, are always internalised as the result of their own shortcomings.", type: "noise" }
          ]
        },
        {
          id: "p3",
          text: "Psychologists from Martin Luther University Halle-Wittenberg examined the topic for the first time under real-life conditions. Seventy-six participants completed a range of intelligence tests and received positive feedback on them, regardless of their actual performance. They were then asked why they think they did so well. The study showed two things: First, the self-reported degree of Impostor Phenomenon is not related to actual measured intelligence or performance. Secondly, the test supported the assumption that people attribute positive results to external causes such as luck and chance, but not to their own abilities. These results are also completely unrelated to age and gender.",
          zh: "马丁·路德大学的心理学家首次在真实条件下研究该课题。76名受试者完成智力测试并收到积极反馈后，研究发现：冒充者倾向与真实智力或表现无关，且他们倾向于把好结果归因于运气而非自身能力。",
          marks: [
            { phrase: "Martin Luther University Halle-Wittenberg", type: "target" },
            { phrase: "Seventy-six participants completed a range of intelligence tests and received positive feedback on them, regardless of their actual performance.", type: "noise" },
            { phrase: "not related to actual measured intelligence or performance", type: "attitude" },
            { phrase: "attribute positive results to external causes such as luck and chance, but not to their own abilities", type: "match" }
          ]
        },
        {
          id: "p4",
          text: "A permanent underestimation of one's abilities is often accompanied by the fear that this supposed intellectual deception will be exposed sooner or later. US psychologists Pauline Clance and Suzanne Imes first described this phenomenon in 1978. They observed that there is a particularly high number of successful women who do not think they are very intelligent. The Impostor Phenomenon is not defined as a mental illness. However, people who suffer from it show a higher vulnerability to depression.",
          zh: "长期低估自己常伴随着“智力欺骗迟早被揭穿”的恐惧。美国心理学家在1978年首次描述了这一现象。它不被定义为精神疾病，但患者更容易患上抑郁症。",
          marks: [
            { phrase: "permanent underestimation of one's abilities", type: "target" },
            { phrase: "accompanied by the fear", type: "match" },
            { phrase: "Pauline Clance and Suzanne Imes", type: "target" },
            { phrase: "not defined as a mental illness", type: "attitude" },
            { phrase: "However", type: "contrast" },
            { phrase: "higher vulnerability to depression", type: "match" }
          ]
        }
      ],
      questions: [
        {
          num: 46,
          typeTag: "生活代入法（自认为靠运气 ≠ 真的靠运气）",
          stem: "What do we learn from the passage about people who suffer from the so-called Impostor Phenomenon?",
          stemCn: "关于患有“冒充者现象”的人，我们能从文章中学到什么？",
          answer: "B",
          locatePara: "p1",
          locatePhrase: "They think that any success is due to external circumstances or just luck and chance.",
          steps: {
            step1: "圈定位词：<code>Impostor Phenomenon</code>，锁定第 1 段。",
            step2: "读基础词：<code>They think that any success is due to ... luck and chance</code>（他们认为成功源于运气）。",
            step3: "视频代入法排除 D：人家能拿高分/成功是真有实力，只是<strong>自己主观归因</strong>于运气（<code>attribute... to good fortune</code>），不是 D 说的“真的只能靠运气成功（rely on luck）”！"
          },
          options: {
            A: { text: "They systematically underestimate their chance of success.", tag: "偷换宾语", reason: "原文低估的是 themselves and their own performance，不是成功机会。" },
            B: { text: "They tend to attribute their achievements to good fortune.", tag: "精准同义替换", reason: "attribute ... to = think ... is due to；good fortune = luck and chance！" },
            C: { text: "They seem to live in constant fear of being deceived.", tag: "主被动/对象反转", reason: "原文是怕自己的“欺骗（deception）”被揭穿，不是怕“被别人欺骗”。" },
            D: { text: "They generally rely on luck and chance for success.", tag: "二卷最大迷惑坑", reason: "他们本身表现很好（delivering a good performance），只是自以为靠运气，不是真的靠运气。" }
          }
        },
        {
          num: 47,
          typeTag: "五步之内必有解药（protect from）",
          stem: "What do people with a healthy amount of reflection and self-doubt tend to do?",
          stemCn: "拥有适度反思和自我怀疑的人倾向于怎么做？",
          answer: "B",
          locatePara: "p2",
          locatePhrase: "A healthy amount of reflection and self-doubt can protect a person from acting impulsively.",
          steps: {
            step1: "圈定位词：<code>healthy amount of reflection and self-doubt</code>，定位第 2 段第 2 句。",
            step2: "<strong>五步之内必有解药</strong>：就在同一句话里看到 <code>protect a person from acting impulsively</code>！",
            step3: "<code>protect from</code>（阻止/克制）＝ <code>refrain from</code>，<code>impulsively</code> ＝ <code>on impulse</code>，直接选 B！"
          },
          options: {
            A: { text: "Credit all their successes to hard work.", tag: "原文未提", reason: "后文说的是冒充者不认为成功源于努力，没说适度怀疑者把所有成功归功于努力。" },
            B: { text: "Refrain from acting on impulse.", tag: "原句秒杀", reason: "refrain from acting on impulse = protect a person from acting impulsively！" },
            C: { text: "Strive hard to perfect their skills.", tag: "原文未提", reason: "定位句附近没提磨炼技能。" },
            D: { text: "Deliver a better performance.", tag: "跨句错位", reason: "delivering a good performance 是 However 后面冒充者的情况。" }
          }
        },
        {
          num: 48,
          typeTag: "主语防坑（研究者给反馈 vs 受试者自评）",
          stem: "What do Impostor Phenomenon sufferers often do according to psychologists from Martin Luther University Halle-Wittenberg?",
          stemCn: "根据马丁·路德大学心理学家的研究，冒充者现象患者经常做什么？",
          answer: "D",
          locatePara: "p3",
          locatePhrase: "attribute positive results to external causes such as luck and chance, but not to their own abilities.",
          steps: {
            step1: "圈定位词：<code>Martin Luther University</code>，定位第 3 段。",
            step2: "区分主语：实验者给积极反馈（positive feedback）是实验者的动作；问的是患者怎么做——他们把好结果归因于运气，而<strong>不归功于自身能力</strong>（低估客观表现）。",
            step3: "排除法：A 说归功于“他人”（原文是运气）；B 说否认“测出来的智力”（原文只是说两者不相关）；C 说有自信（相反），选 D（压低自己客观获评的表现）！"
          },
          options: {
            A: { text: "Attribute their accomplishments to others.", tag: "偷换对象", reason: "原文归因于 external causes such as luck and chance（运气机会），不是“其他人”。" },
            B: { text: "Deny their actual measured intelligence.", tag: "偷换概念", reason: "原文只说程度与测得的智力无关（not related to），没说他们否认智力测试。" },
            C: { text: "Claim to have confidence in their own abilities.", tag: "态度完全相反", reason: "他们恰恰极度不自信、怀疑自己。" },
            D: { text: "Mark down their objectively rated performance.", tag: "排除法+语义匹配", reason: "不承认好结果源于自身能力、低估自身表现 ＝ mark down（压低/低估）客观表现！" }
          }
        },
        {
          num: 49,
          typeTag: "五步解药（accompanied by the fear）",
          stem: "What happens when a person permanently underestimates their own abilities?",
          stemCn: "当一个人长期低估自己的能力时会发生什么？",
          answer: "B",
          locatePara: "p4",
          locatePhrase: "A permanent underestimation of one's abilities is often accompanied by the fear that this supposed intellectual deception will be exposed",
          steps: {
            step1: "圈定位词：<code>permanently underestimates</code>，直奔第 4 段第 1 句。",
            step2: "<strong>视频原话</strong>：看到 <code>accompanied by the fear</code>（伴随着害怕），后面长难句看不懂就别往下看了！",
            step3: "选项里只有 B 有 <code>fearful</code>（害怕的），直接秒选 B！"
          },
          options: {
            A: { text: "They will focus their attention on external factors.", tag: "偏离定位句", reason: "第4段第1句没提关注外部因素。" },
            B: { text: "They will be fearful of potential consequences.", tag: "关键词 fear 秒杀", reason: "be fearful of = accompanied by the fear（怕被揭穿的后果）！" },
            C: { text: "They will count on good fortune for success.", tag: "常见误区", reason: "与46题 D 项一样，不是“指望靠运气成功”。" },
            D: { text: "They will keep improving their own skills.", tag: "原文未提", reason: "原文完全没提不断提升技能。" }
          }
        },
        {
          num: 50,
          typeTag: "末段 However 转折 + 精神疾病排除",
          stem: "What do US psychologists Pauline Clance and Suzanne Imes say about Impostor Phenomenon sufferers?",
          stemCn: "美国心理学家保琳·克兰斯和苏珊·艾姆斯对冒充者现象患者说了什么？",
          answer: "A",
          locatePara: "p4",
          locatePhrase: "The Impostor Phenomenon is not defined as a mental illness. However, people who suffer from it show a higher vulnerability to depression.",
          steps: {
            step1: "圈定位词：<code>Pauline Clance and Suzanne Imes</code>，看第 4 段最后两句。",
            step2: "先排坑：<code>not defined as a mental illness</code>（不是精神疾病），直接淘汰 B！",
            step3: "抓转折 <code>However</code> 后：<code>show a higher vulnerability to depression</code>（更容易得抑郁症），<code>liable to</code> ＝ <code>vulnerability to</code>，选 A！"
          },
          options: {
            A: { text: "They are more liable to have depression.", tag: "转折后精准对应", reason: "more liable to have depression = show a higher vulnerability to depression！" },
            B: { text: "They will develop mental illnesses.", tag: "与原文直接相反", reason: "原文明确说 is not defined as a mental illness。" },
            C: { text: "They seldom realise their potential fully.", tag: "原文未提", reason: "末段完全没提“无法发挥潜力”。" },
            D: { text: "They will pay higher prices one day.", tag: "原文未提", reason: "末段没提“付出更高代价”。" }
          }
        }
      ],
      vocab: [
        { en: "attribute ... to = think ... is due to", zh: "把……归因于……", tip: "26.06 套2 P1 46题" },
        { en: "refrain from = protect from", zh: "克制 / 避免做某事", tip: "26.06 套2 P1 47题" },
        { en: "fearful of = accompanied by the fear", zh: "害怕……", tip: "26.06 套2 P1 49题" },
        { en: "liable to = vulnerability to", zh: "易于患上…… / 脆弱性", tip: "26.06 套2 P1 50题" }
      ]
    },

    // =========================================================
    // 0-4. 2026.06 Set 2 Passage 2: 音乐跨文化共通语言
    // =========================================================
    {
      id: "2606_s2_p2",
      tag: "26.06 第2套 · P2",
      title: "音乐：跨越文化的全球共通语言",
      meta: "题号 51–55 · 核心考点：基础词直选 / 例证细节 / 末段同义总结",
      strategyBanner: "26.06 套2 第二篇：全篇基调非常正向（peace, harmony, unite, love），生词极少！顺着题文同序定位，五步之内直接拿满分。",
      paragraphs: [
        {
          id: "p1",
          text: "Music is a universal language. In every culture and country you will find music. It is vitally important across the globe and has the potential to bring people together in peace and harmony. One of my favorite experiences in music is seeing musicians from different cultures come together and perform as a group. When each culture brings its own unique qualities to the group, an entirely new sound is achieved. This can create extraordinary results. People can communicate with each other using music as the common language.",
          zh: "音乐是通用语言，在全球都至关重要，有潜力让人们在和平与和谐中团结在一起。不同文化的音乐人合奏能产生全新的声音和非凡的效果。",
          marks: [
            { phrase: "vitally important across the globe", type: "target" },
            { phrase: "bring people together in peace and harmony", type: "match" },
            { phrase: "seeing musicians from different cultures come together", type: "target" },
            { phrase: "create extraordinary results", type: "match" }
          ]
        },
        {
          id: "p2",
          text: "One common musical thread between cultures is known as the pentatonic scale. It is astonishing how many cultures share this tool in approaching music. \"Penta-\" meaning 5, and \"tonic\" meaning tone or note. This scale can be found in music everywhere including that of Native Americans, Africans, and Asians. It is also found in popular music, blues, jazz, and rock. Using this five-note scale, musicians from around the globe have a medium through which they can relate, communicate, perform, and ultimately understand each other.",
          zh: "不同文化间一个共同的音乐线索是五声音阶。这种音阶在世界各地的音乐中都能找到，包括美洲原住民、非洲人和亚洲人的音乐，以及流行、蓝调、爵士和摇滚。",
          marks: [
            { phrase: "pentatonic scale", type: "target" },
            { phrase: "can be found in music everywhere", type: "match" },
            { phrase: "including that of Native Americans, Africans, and Asians. It is also found in popular music, blues, jazz, and rock.", type: "noise" }
          ]
        },
        {
          id: "p3",
          text: "Music is tied to specific perceptual, mental and emotional faculties, including language (all societies put words to their songs), motor control (people in all societies dance), sound analysis (all musical systems have a distinct pitch and quality), and aesthetics (their tunes and rhythms are balanced between repetitiveness and chaos). There is no known society that existed without music.",
          zh: "音乐与特定的感知、心智和情感能力紧密相连，包括语言、运动控制、声音分析和美感。已知人类社会中没有哪个是没有音乐的。",
          marks: [
            { phrase: "including language (all societies put words to their songs), motor control (people in all societies dance), sound analysis (all musical systems have a distinct pitch and quality), and aesthetics (their tunes and rhythms are balanced between repetitiveness and chaos).", type: "noise" }
          ]
        },
        {
          id: "p4",
          text: "Although each culture has their own specific style and approach to music, you will find that the purposes behind music are very similar across the board. Music essentially serves to express or change emotions. It can cheer you up, sadden you, anger you, or excite you. Music is often ceremonial: used in religion, ceremony, and celebration. Music can simply be recreational: entertaining, joyful and fun. Any way you have used music, it is almost certain that every other culture has used music in the very same way. And that is something that bonds all of us. We all share a deep love for music and it has the power to unite us.",
          zh: "尽管各文化音乐风格不同，但背后的目的非常相似：音乐本质上用来表达或改变情绪，也可用于仪式或娱乐。每种文化使用音乐的方式几乎相同，这把我们联系在一起。",
          marks: [
            { phrase: "Although each culture has their own specific style and approach to music", type: "noise" },
            { phrase: "Music essentially serves to express or change emotions.", type: "match" },
            { phrase: "every other culture has used music in the very same way", type: "match" },
            { phrase: "power to unite us", type: "target" }
          ]
        }
      ],
      questions: [
        {
          num: 51,
          typeTag: "初中词汇直选（bring together = unite）",
          stem: "In what way is music important?",
          stemCn: "音乐在哪些方面很重要？",
          answer: "B",
          locatePara: "p1",
          locatePhrase: "It is vitally important across the globe and has the potential to bring people together in peace and harmony.",
          steps: {
            step1: "圈定位词：<code>important</code>，定位第 1 段第 3 句。",
            step2: "读基础词：<code>across the globe</code>（全世界）+ <code>bring people together</code>（把人聚在一起＝团结 <code>unite</code>）。",
            step3: "排除绝对词 D（only language），直接选 B！"
          },
          options: {
            A: { text: "It is able to create novel and extraordinary emotions.", tag: "原文未提", reason: "原文说的是 create extraordinary results（声音效果），不是新奇情绪。" },
            B: { text: "It has the power to unite people throughout the world.", tag: "原句秒杀", reason: "unite people throughout the world = bring people together across the globe！" },
            C: { text: "It allows different cultural groups to sing in harmony.", tag: "偷换概念", reason: "in peace and harmony 指和平共处，不是字面“合唱和声”。" },
            D: { text: "It is the only language favored by all peoples of the world.", tag: "绝对词坑（only）", reason: "原文说 common language / universal language，没说是唯一（only）语言。" }
          }
        },
        {
          num: 52,
          typeTag: "原因定位（extraordinary = fantastic）",
          stem: "Why does the author like to see musicians from different cultures perform together?",
          stemCn: "为什么作者喜欢看到不同文化的音乐人一起表演？",
          answer: "D",
          locatePara: "p1",
          locatePhrase: "This can create extraordinary results.",
          steps: {
            step1: "圈定位词：<code>musicians from different cultures</code>，定位第 1 段倒数第 2–3 句。",
            step2: "往后看一句：<code>This can create extraordinary results.</code>（这能创造非凡的结果）。",
            step3: "基础替换：<code>extraordinary</code>（非凡的）＝ <code>fantastic</code>，<code>results</code> 原词复现，选 D！"
          },
          options: {
            A: { text: "Their musical experience can be compared.", tag: "原文未提", reason: "原文没有比较各自音乐经历。" },
            B: { text: "Their unique skills can be displayed.", tag: "偷换名词", reason: "原文说的是 unique qualities（独特特质）带来新声音，不是展示技能。" },
            C: { text: "A novel language can be created.", tag: "偷换对象", reason: "原文说产生 an entirely new sound（新声音），不是新语言。" },
            D: { text: "Fantastic results can be achieved.", tag: "同义替换秒杀", reason: "Fantastic results can be achieved = create extraordinary results！" }
          }
        },
        {
          num: 53,
          typeTag: "细节定位（everywhere = all around the world）",
          stem: "What does the passage say about the pentatonic scale?",
          stemCn: "关于五声音阶，文章说了什么？",
          answer: "A",
          locatePara: "p2",
          locatePhrase: "This scale can be found in music everywhere",
          steps: {
            step1: "圈定位词：<code>pentatonic scale</code>，锁定第 2 段。",
            step2: "跳过 <code>including...</code> 一长串例子，直接抓主干：<code>can be found in music everywhere</code>。",
            step3: "<code>everywhere</code> ＝ <code>all around the world</code>，直接选 A！"
          },
          options: {
            A: { text: "It is present in music all around the world.", tag: "同义替换", reason: "present in music all around the world = can be found in music everywhere！" },
            B: { text: "It is the basis for musicians' creation.", tag: "原文未提", reason: "原文只说是共同工具（tool）和媒介（medium），没说是创作基础。" },
            C: { text: "It is helpful to understanding music.", tag: "对象偷换", reason: "末句说的是音乐人之间互相理解（understand each other），不是理解音乐。" },
            D: { text: "It is a medium for ordinary people to relate.", tag: "对象偷换", reason: "原文主语是 musicians（音乐人），不是普通人（ordinary people）。" }
          }
        },
        {
          num: 54,
          typeTag: "核心词直选（essentially = fundamental）",
          stem: "What is the fundamental role of music in people's life?",
          stemCn: "音乐在人们生活中的基本作用是什么？",
          answer: "B",
          locatePara: "p4",
          locatePhrase: "Music essentially serves to express or change emotions.",
          steps: {
            step1: "圈定位词：<code>fundamental role</code>，到第 4 段找同义词 <code>essentially serves to</code>！",
            step2: "<strong>五步之内必有解药</strong>：后面紧跟着 <code>express or change emotions</code>！",
            step3: "直接选 B（To express their emotions）！"
          },
          options: {
            A: { text: "To bring them together.", tag: "非根本作用定位句", reason: "这是总体影响，题干问 fundamental role 对应第4段 essentially serves to。" },
            B: { text: "To express their emotions.", tag: "原句精准对应", reason: "fundamental role = essentially serves to；express emotions 原词复现！" },
            C: { text: "To show their identity.", tag: "原文未提", reason: "原文未提及展示身份。" },
            D: { text: "To keep them entertained.", tag: "次要细节", reason: "娱乐（recreational）只是后面并列列举的用途之一，不是 essentially 的基本作用。" }
          }
        },
        {
          num: 55,
          typeTag: "同义替换（used in the very same way）",
          stem: "In what aspect is music similar throughout the world?",
          stemCn: "世界各地的音乐在哪个方面是相似的？",
          answer: "D",
          locatePara: "p4",
          locatePhrase: "every other culture has used music in the very same way.",
          steps: {
            step1: "圈定位词：<code>similar throughout the world</code>，看第 4 段首句和倒数第 3 句。",
            step2: "抓住：<code>every other culture has used music in the very same way</code>（使用音乐的方式一模一样）。",
            step3: "<code>the way it is made use of</code> ＝ <code>used ... in the very same way</code>，直接选 D！"
          },
          options: {
            A: { text: "The way people respond to it.", tag: "偷换动作", reason: "原文讲的是使用音乐的目的和方式相同，不是人们的反应方式。" },
            B: { text: "The joy it brings to people.", tag: "以偏概全", reason: "joy 只是娱乐用途之一，音乐还能让人悲伤或愤怒。" },
            C: { text: "The role it plays in society.", tag: "不如D精确", reason: "原文直白写了 purposes behind music / used music in the very same way。" },
            D: { text: "The way it is made use of.", tag: "完美同义替换", reason: "be made use of = used；the way = in the very same way！" }
          }
        }
      ],
      vocab: [
        { en: "bring together = unite", zh: "聚集 / 团结", tip: "26.06 套2 P2 51题" },
        { en: "extraordinary = fantastic", zh: "非凡的 / 极好的", tip: "26.06 套2 P2 52题" },
        { en: "essentially = fundamental", zh: "本质上 / 基本的", tip: "26.06 套2 P2 54题" },
        { en: "be made use of = be used", zh: "被使用", tip: "26.06 套2 P2 55题" }
      ]
    },

    // =========================================================
    // 0-5. 2026.06 Set 3 Passage 1: 生理厌恶 vs 道德厌恶
    // =========================================================
    {
      id: "2606_s3_p1",
      tag: "26.06 第3套 · P1",
      title: "生理厌恶 vs 道德厌恶（儿童心理实验）",
      meta: "题号 46–50 · 核心考点：However转折 / 因果定位 / 末段态度推断",
      strategyBanner: "26.06 套3 第一篇：心理学对比文，逻辑链条清晰（生理厌恶 → 道德厌恶争议 → 亲子对话实验 → 结论）。紧盯 However 和实验目的 set up to examine。",
      paragraphs: [
        {
          id: "p1",
          text: "Disgust is a universal human emotion. One type of disgust is called physical disgust, which protects us from eating or touching things that could be dangerous for us, such as raw meat or insects. Children experience physical disgust from a very early age, but do not achieve an understanding of the concept until they are around four years old.",
          zh: "厌恶是人类普遍的情绪。一种叫生理厌恶，保护我们免于食用或触碰生肉、昆虫等危险物品。儿童很早就体验到生理厌恶，但大约四岁才理解这个概念。",
          marks: [
            { phrase: "physical disgust", type: "target" },
            { phrase: "protects us from eating or touching things that could be dangerous for us", type: "match" },
            { phrase: "such as raw meat or insects.", type: "noise" }
          ]
        },
        {
          id: "p2",
          text: "Some researchers maintain that there is another type of disgust, called moral disgust, that protects us from engaging in activities that could be perceived as morally wrong. Examples of moral disgust include stealing, lying or cheating. However, not all academics think that moral disgust really exists. Some say that when we refer to disgust in relation to moral issues, it is only metaphorical and what we are feeling is in reality anger.",
          zh: "一些研究者认为还有“道德厌恶”，但并非所有学者都认同。有人认为人们谈论道德厌恶时只是比喻，实际感受到的是愤怒。",
          marks: [
            { phrase: "moral disgust", type: "target" },
            { phrase: "Examples of moral disgust include stealing, lying or cheating.", type: "noise" },
            { phrase: "However", type: "contrast" },
            { phrase: "only metaphorical and what we are feeling is in reality anger", type: "match" }
          ]
        },
        {
          id: "p3",
          text: "If moral disgust appears quite late in development, it makes sense to think that there is actually a social component to it. Children learn about emotions in many different ways. Of special relevance are parents-children conversations about emotions. Indeed, children whose parents talk about emotions often have a better emotional understanding than children whose parents do not discuss emotions often. However, there are no studies that have examined how parents and children talk about disgust. This is what we set up to examine in our study.",
          zh: "如果道德厌恶在发育较晚时出现，说明其中有社会成分（亲子对话等）。然而此前没有研究考察过父母和孩子如何谈论厌恶，这正是我们研究的目的。",
          marks: [
            { phrase: "appears quite late in development", type: "target" },
            { phrase: "social component to it", type: "match" },
            { phrase: "However", type: "contrast" },
            { phrase: "how parents and children talk about disgust", type: "match" },
            { phrase: "set up to examine", type: "target" }
          ]
        },
        {
          id: "p4",
          text: "We asked 68 English-speaking mothers and their four- or eight-year-old children to discuss some stories about moral and physical disgust. Our preliminary findings show mothers and children do talk about disgust, but mainly about physical disgust and not so much about moral disgust. When we asked mothers and children to discuss moral issues, such as whether it is OK to play with a child who has stolen someone else's snack, they linked this type of moral wrongdoing with the emotion of anger and not disgust.",
          zh: "我们让68位母亲和4岁或8岁孩子讨论故事，初步发现她们主要谈论生理厌恶；讨论偷零食等道德问题时，她们将其与愤怒而非厌恶联系起来。",
          marks: [
            { phrase: "68 English-speaking mothers and their four- or eight-year-old children", type: "noise" },
            { phrase: "mainly about physical disgust and not so much about moral disgust", type: "attitude" },
            { phrase: "anger and not disgust", type: "match" }
          ]
        },
        {
          id: "p5",
          text: "Does this mean that moral disgust does not exist? Some researchers suggest moral disgust exists in adults. Our findings suggest that moral disgust is either understood at a later age or only used metaphorically, if at all, in children as old as eight years.",
          zh: "这是否意味着道德厌恶不存在？一些研究者认为成年人中存在。我们的发现表明，在8岁及以下的儿童中，道德厌恶要么到更大年龄才被理解，要么只是比喻性的。",
          marks: [
            { phrase: "Our findings suggest", type: "target" },
            { phrase: "understood at a later age or only used metaphorically, if at all, in children as old as eight years", type: "match" }
          ]
        }
      ],
      questions: [
        {
          num: 46,
          typeTag: "功能定义（protects us from dangerous = keep from harmed）",
          stem: "What does the passage tell us about physical disgust?",
          stemCn: "关于生理厌恶，文章告诉了我们什么？",
          answer: "C",
          locatePara: "p1",
          locatePhrase: "protects us from eating or touching things that could be dangerous for us",
          steps: {
            step1: "圈定位词：<code>physical disgust</code>，定位第 1 段第 2 句。",
            step2: "抓基础词：<code>protects us from ... dangerous</code>（保护我们远离危险）。",
            step3: "<code>keep us from being harmed</code>（防止受伤害）＝ <code>protects us from ... dangerous</code>，选 C！"
          },
          options: {
            A: { text: "It is an emotion as contrasted with thoughts.", tag: "原文未提", reason: "原文没把情绪和思想做对比。" },
            B: { text: "It is a concept beyond children's understanding.", tag: "程度相反", reason: "原文说4岁左右就能理解，并非无法理解。" },
            C: { text: "It is a mechanism to keep us from being harmed.", tag: "精准替换", reason: "keep us from being harmed = protects us from ... dangerous！" },
            D: { text: "It is an experience gained from any form of danger.", tag: "绝对词（any）", reason: "原文说的是吃或触碰危险物，不是“任何形式的危险”获得的经验。" }
          }
        },
        {
          num: 47,
          typeTag: "However 转折后观点",
          stem: "How do some researchers perceive moral disgust?",
          stemCn: "一些研究者如何看待道德厌恶？",
          answer: "C",
          locatePara: "p2",
          locatePhrase: "Some say that when we refer to disgust in relation to moral issues, it is only metaphorical and what we are feeling is in reality anger.",
          steps: {
            step1: "圈定位词：<code>some researchers / academics</code> + <code>moral disgust</code>，定位第 2 段后半部分。",
            step2: "抓 <code>However</code> 后核心：说道德厌恶其实是比喻，<code>what we are feeling is in reality anger</code>（实际感受到的是愤怒）。",
            step3: "直接找带 <code>anger</code> 的选项 C（用来描述愤怒的词）！"
          },
          options: {
            A: { text: "It tends to appear in various forms of wrongdoing.", tag: "偷换概念", reason: "stealing/lying 是触发道德厌恶的例子，不是研究人员对它本质的看法。" },
            B: { text: "It is just as annoying to people as physical disgust.", tag: "无中生有比较级", reason: "原文没有比较两者的烦人程度。" },
            C: { text: "It is a term used by common folk to describe anger.", tag: "核心词 anger 秒杀", reason: "对应 only metaphorical and what we are feeling is in reality anger！" },
            D: { text: "It stops people from doing anything morally wrong.", tag: "绝对词（anything）", reason: "第1句只说保护我们不参与（protects），没说能阻止人做“任何”错事。" }
          }
        },
        {
          num: 48,
          typeTag: "因果 + 词义替换（social component = social interactions）",
          stem: "Why does moral disgust appear quite late in children's development?",
          stemCn: "为什么道德厌恶在儿童成长中出现得很晚？",
          answer: "A",
          locatePara: "p3",
          locatePhrase: "If moral disgust appears quite late in development, it makes sense to think that there is actually a social component to it.",
          steps: {
            step1: "圈定位词：<code>appears quite late in development</code>，直奔第 3 段第 1 句。",
            step2: "紧接着看到 <code>social component</code>，下句继续说儿童通过与父母对话学习情绪。",
            step3: "<code>social interactions</code>（社交互动）＝ <code>social component</code> + 亲子对话，直接选 A！"
          },
          options: {
            A: { text: "It needs to be learnt through social interactions.", tag: "原句+下句印证", reason: "social component + parents-children conversations = social interactions！" },
            B: { text: "They have little control over its learning process.", tag: "原文未提", reason: "原文没提控制学习过程。" },
            C: { text: "It is too complex for them to acquire.", tag: "原文未提", reason: "原文没说因为太复杂学不会。" },
            D: { text: "Their parents seldom talk about emotions.", tag: "绝对化", reason: "原文对比了常谈论和不常谈论情绪的父母，没说父母“很少”谈论。" }
          }
        },
        {
          num: 49,
          typeTag: "研究目的定位（set up to examine）",
          stem: "What did the author and his colleagues want to examine in their experiment?",
          stemCn: "作者和同事在实验中想考察什么？",
          answer: "D",
          locatePara: "p3",
          locatePhrase: "However, there are no studies that have examined how parents and children talk about disgust. This is what we set up to examine in our study.",
          steps: {
            step1: "圈定位词：<code>want to examine</code>，定位第 3 段最后两句 <code>set up to examine</code>。",
            step2: "往前指代一句：<code>how parents and children talk about disgust</code>！",
            step3: "<code>discussed between parents and children</code> ＝ <code>parents and children talk about</code>，直接选 D！"
          },
          options: {
            A: { text: "What parents tell children against moral wrongdoing.", tag: "偏离研究目的", reason: "具体故事是实验材料，核心目的是看怎么“谈论厌恶”。" },
            B: { text: "What parents and children link moral wrongdoing to.", tag: "把结果当目的", reason: "link... to anger 是第4段发现的结果，不是第3段原本设定的研究目的。" },
            C: { text: "How moral disgust is seen by children aged 4, 6 and 8.", tag: "数字错位", reason: "原文只测了 4 岁和 8 岁，没有 6 岁。" },
            D: { text: "How disgust is discussed between parents and children.", tag: "原句指代秒杀", reason: "How disgust is discussed = how parents and children talk about disgust！" }
          }
        },
        {
          num: 50,
          typeTag: "末段否定推断（if at all = rarely）",
          stem: "What can we infer about moral disgust from the author and his colleagues' findings?",
          stemCn: "从作者和同事的发现中，关于道德厌恶我们可以推断出什么？",
          answer: "B",
          locatePara: "p5",
          locatePhrase: "moral disgust is either understood at a later age or only used metaphorically, if at all, in children as old as eight years.",
          steps: {
            step1: "圈定位词：<code>author and his colleagues' findings</code>，直接看末段最后一句。",
            step2: "读关键信号：<code>understood at a later age</code>（更大年龄才懂）+ <code>if at all</code>（就算有也只是比喻）+ <code>eight years</code>。",
            step3: "合起来就是“8岁及以下儿童中几乎不存在真正的道德厌恶”，对应 B（<code>rarely exists in children younger than eight</code>）！"
          },
          options: {
            A: { text: "It is a notion hardly comprehensible to children.", tag: "扩大范围（缺年龄限定）", reason: "原文明确限定在8岁及以下儿童（at a later age 才懂），不是所有儿童都永远懂不了。" },
            B: { text: "It rarely exists in children younger than eight.", tag: "精准对应末句", reason: "understood at a later age or only metaphorically, if at all, in children as old as 8 = rarely exists under 8！" },
            C: { text: "It is a term most parents use when talking to children.", tag: "与第4段相反", reason: "第4段明确说母子主要谈生理厌恶，不大谈道德厌恶。" },
            D: { text: "It exists in adults with a strong sense of justice.", tag: "无中生有", reason: "末段没提“有强烈正义感”的成年人。" }
          }
        }
      ],
      vocab: [
        { en: "keep from being harmed = protect from dangerous", zh: "保护免受伤害", tip: "26.06 套3 P1 46题" },
        { en: "social interactions = social component", zh: "社交互动", tip: "26.06 套3 P1 48题" },
        { en: "discussed = talk about", zh: "讨论 / 谈论", tip: "26.06 套3 P1 49题" },
        { en: "if at all / at a later age → rarely exists", zh: "即便有也极少 / 很晚才出现", tip: "26.06 套3 P1 50题" }
      ]
    },

    // =========================================================
    // 0-6. 2026.06 Set 3 Passage 2: 了解陌生人后为何更诚实
    // =========================================================
    {
      id: "2606_s3_p2",
      tag: "26.06 第3套 · P2",
      title: "了解陌生人后为何反而更诚实？",
      meta: "题号 51–55 · 核心考点：首段主旨 / But转折 / 实地实验对比",
      strategyBanner: "26.06 套3 第二篇：社会心理学《Nature》研究，结构非常标准：首段直接甩出核心发现（51题），接着讲互惠假设（52题）→ 研究问题（53题）→ 实地发传单实验（54、55题）。",
      paragraphs: [
        {
          id: "p1",
          text: "After finding out details about a stranger, we mistakenly think that they also know about us. As a result, we act more honestly around them, according to a recent study in Nature.",
          zh: "《自然》杂志的一项新研究表明，在得知陌生人的细节后，我们会错误地以为对方也了解我们，结果在他们周围表现得更诚实。",
          marks: [
            { phrase: "After finding out details about a stranger, we mistakenly think that they also know about us.", type: "match" },
            { phrase: "recent study in Nature", type: "target" }
          ]
        },
        {
          id: "p2",
          text: "Past research has found that we tend to assume social relationships are reciprocal. Most of the time this assumption is accurate: someone you think of as a friend will usually consider you a friend too. But sometimes our social ties are more one-sided: for example, you might learn something about a stranger who doesn't know you at all. Researchers Anuj Shah and Michael LaForest wondered whether our tendency to believe that social ties are reciprocal could lead us to mistakenly feel that a stranger does actually know us. In a series of lab-based studies, this is exactly what the researchers found.",
          zh: "过去研究发现我们常假设社交关系是相互的。大多数时候没错，但有时关系是单向的。研究者想知道这种互惠倾向是否会让我们误以为陌生人也认识我们，实验室研究证实了这一点。",
          marks: [
            { phrase: "assume social relationships are reciprocal", type: "target" },
            { phrase: "But sometimes our social ties are more one-sided", type: "contrast" },
            { phrase: "wondered whether", type: "target" },
            { phrase: "mistakenly feel that a stranger does actually know us", type: "match" }
          ]
        },
        {
          id: "p3",
          text: "When we know about strangers, researchers stepped out of the lab to conduct a field experiment. The team developed leaflets containing fairly ordinary information about local community police officers, such as their favourite food, hobbies, or reasons for joining the police force. They then sent out these leaflets to every apartment in a number of housing developments in disadvantaged areas. The officers themselves also dropped off cards to local residents containing similar information.",
          zh: "研究者走出实验室开展了一项实地实验：他们制作了包含当地社区警察日常信息（如最爱的食物、爱好等）的传单，并分发给多个住宅区的居民。",
          marks: [
            { phrase: "stepped out of the lab to conduct a field experiment", type: "match" },
            { phrase: "such as their favourite food, hobbies, or reasons for joining the police force. They then sent out these leaflets to every apartment in a number of housing developments in disadvantaged areas.", type: "noise" }
          ]
        },
        {
          id: "p4",
          text: "Two months later, the researchers surveyed residents at these housing developments as well as control areas that did not receive leaflets or outreach cards. Residents were asked to imagine that they had committed a crime and how likely it would be that local officers would find out about it. They also rated how well the officers in the area knew them. The team found that residents of the developments that had received the leaflets believed it more likely that local officers would find out about illegal activity than residents of the control areas. Even more strikingly, the team found that immediately after the leaflet distribution, there were fewer criminal complaints and arrests in the areas around the developments that had received the leaflets than around the control developments.",
          zh: "两个月后调查发现，收到传单的居民更认为警察会发现违法行为。更惊人的是，传单分发后，收到传单的住宅区周边犯罪投诉和逮捕人数比对照组更少。",
          marks: [
            { phrase: "Even more strikingly", type: "contrast" },
            { phrase: "fewer criminal complaints and arrests", type: "match" },
            { phrase: "than around the control developments", type: "target" }
          ]
        }
      ],
      questions: [
        {
          num: 51,
          typeTag: "首段即答案（mistakenly = wrongly assume）",
          stem: "What is the finding of a recent study in Nature?",
          stemCn: "《自然》杂志最近一项研究的发现是什么？",
          answer: "C",
          locatePara: "p1",
          locatePhrase: "After finding out details about a stranger, we mistakenly think that they also know about us.",
          steps: {
            step1: "圈定位词：<code>recent study in Nature</code>，直接看第 1 段第 1 句。",
            step2: "<strong>五步之内必有解药</strong>：<code>finding out details about a stranger</code> ＝ <code>get to know about a person</code>；<code>mistakenly think</code> ＝ <code>wrongly assume</code>。",
            step3: "一模一样的句意复现，直接秒选 C！"
          },
          options: {
            A: { text: "People are more honest with those who know them than with total strangers.", tag: "无中生有比较级", reason: "原文没比较“认识的人”和“陌生人”谁更诚实。" },
            B: { text: "People we want to have detailed information about are keen to know about us.", tag: "语义扭曲", reason: "陌生人并不渴望了解我们，只是我们“误以为”他们了解。" },
            C: { text: "People who get to know about a person wrongly assume the person knows them too.", tag: "原句完美替换", reason: "wrongly assume = mistakenly think；knows them too = also know about us！" },
            D: { text: "People who are familiar with each other tend to behave honestly in their everyday dealings.", tag: "偷换对象", reason: "原文说的是单方面了解陌生人后更诚实，不是互相熟悉的人。" }
          }
        },
        {
          num: 52,
          typeTag: "But 转折否定绝对性",
          stem: "What does the passage say about the assumption that social relationships are reciprocal?",
          stemCn: "关于“社交关系是相互的”这一假设，文章说了什么？",
          answer: "C",
          locatePara: "p2",
          locatePhrase: "Most of the time this assumption is accurate... But sometimes our social ties are more one-sided",
          steps: {
            step1: "圈定位词：<code>assumption that social relationships are reciprocal</code>，定位第 2 段。",
            step2: "看 <code>Most of the time</code> + <code>But sometimes... one-sided</code>（大多数时候对，但有时是单向的）。",
            step3: "也就是说“并非在所有情况下都成立”，对应 C（<code>does not hold true in every situation</code>）！"
          },
          options: {
            A: { text: "It is more the exception than the rule.", tag: "频率相反", reason: "原文说 Most of the time accurate（大多数时候是对的），不是“例外多于规则”。" },
            B: { text: "It does not apply to complex relationships.", tag: "原文未提", reason: "原文说的是单向关系（one-sided），不是复杂关系。" },
            C: { text: "It does not hold true in every situation.", tag: "转折精准概括", reason: "Most of the time accurate + But sometimes one-sided = 并非每种情况都成立！" },
            D: { text: "It is more accurate in one-sided social ties.", tag: "逻辑完全相反", reason: "在单向关系里这个假设恰恰是错的！" }
          }
        },
        {
          num: 53,
          typeTag: "研究问题定位（wondered whether）",
          stem: "What did Anuj Shah and Michael LaForest want to find out about the belief that social relationships are reciprocal?",
          stemCn: "两位研究者想弄清楚关于“社交关系互惠信念”的什么问题？",
          answer: "D",
          locatePara: "p2",
          locatePhrase: "wondered whether our tendency to believe that social ties are reciprocal could lead us to mistakenly feel that a stranger does actually know us.",
          steps: {
            step1: "圈定位词：<code>Anuj Shah and Michael LaForest</code>，定位第 2 段倒数第 2 句 <code>wondered whether...</code>。",
            step2: "抓核心词：<code>mistakenly feel that a stranger does actually know us</code>。",
            step3: "<code>false assumptions about a stranger</code>（对陌生人的错误假设）完美对应，选 D！"
          },
          options: {
            A: { text: "Whether it may resolve misunderstandings about social ties.", tag: "态度相反", reason: "它恰恰导致误解，不是解决误解。" },
            B: { text: "Whether it could help develop one's relationships with strangers.", tag: "原文未提", reason: "没讨论发展与陌生人的关系。" },
            C: { text: "Whether it could help strengthen interpersonal relationships.", tag: "原文未提", reason: "没提增强人际关系。" },
            D: { text: "Whether it may lead to false assumptions about a stranger.", tag: "原句替换秒杀", reason: "lead to false assumptions = lead us to mistakenly feel！" }
          }
        },
        {
          num: 54,
          typeTag: "细节转折（Even more strikingly + field experiment）",
          stem: "When did Anuj Shah and Michael LaForest find something really interesting in their research?",
          stemCn: "两位研究者什么时候在研究中发现了真正有意思/惊人的事情？",
          answer: "C",
          locatePara: "p3",
          locatePhrase: "stepped out of the lab to conduct a field experiment.",
          steps: {
            step1: "圈定位词：<code>really interesting</code> 对应第 4 段 <code>Even more strikingly</code>（更惊人的是）。",
            step2: "往前找场景：第 3 段开头明确说了 <code>stepped out of the lab to conduct a field experiment</code>（走出实验室做实地实验）。",
            step3: "直接选 C（<code>During a field experiment</code>）！"
          },
          options: {
            A: { text: "During lab-based studies.", tag: "非令人惊叹的阶段", reason: "实验室研究只是验证了前面的假设，真正令人惊叹（strikingly）的犯罪下降是在实地实验中。" },
            B: { text: "While investigating local residents' crime.", tag: "偷换动作", reason: "研究者没有去“侦查居民犯罪”，只是发了警察信息传单后做问卷和统计。" },
            C: { text: "During a field experiment.", tag: "原词精准对应", reason: "第3–4段整个传单实验就是 field experiment！" },
            D: { text: "While talking to police officers nearby.", tag: "原文未提", reason: "没说是在跟附近警察聊天时发现的。" }
          }
        },
        {
          num: 55,
          typeTag: "末句对比（fewer crimes than control）",
          stem: "What happened in the areas around the housing developments subjected to the studies?",
          stemCn: "接受研究的住宅区周边区域发生了什么？",
          answer: "A",
          locatePara: "p4",
          locatePhrase: "there were fewer criminal complaints and arrests in the areas around the developments that had received the leaflets than around the control developments.",
          steps: {
            step1: "定位最后一段最后一句（<code>around the developments...</code>）。",
            step2: "抓核心对比词：<code>fewer criminal complaints and arrests ... than around the control developments</code>。",
            step3: "<code>saw fewer crimes than the control developments</code>（犯罪比对照组更少），直接选 A！"
          },
          options: {
            A: { text: "They saw fewer crimes than the control developments.", tag: "原句完美对应", reason: "fewer crimes = fewer criminal complaints and arrests！" },
            B: { text: "They witnessed a swifter elimination of illegal activities.", tag: "程度偷换（消除）", reason: "只是数量更少（fewer），不是“更迅速地消除（elimination）”。" },
            C: { text: "Local police responded more quickly to criminal complaints than before.", tag: "偷换主语", reason: "原文没说警察出警变快了。" },
            D: { text: "Local police related better to residents there than to those in other areas.", tag: "原文未提", reason: "没比较警民关系是否更好。" }
          }
        }
      ],
      vocab: [
        { en: "wrongly assume = mistakenly think", zh: "错误地以为", tip: "26.06 套3 P2 51题" },
        { en: "hold true in every situation", zh: "在所有情况下都成立", tip: "26.06 套3 P2 52题" },
        { en: "field experiment", zh: "实地实验（走出实验室）", tip: "26.06 套3 P2 54题" },
        { en: "fewer crimes = fewer criminal complaints and arrests", zh: "更少的犯罪", tip: "26.06 套3 P2 55题" }
      ]
    },

    // =========================================================
    // 1. 2025.06 Set 1 Passage 1: 大熊猫篇
    // =========================================================
    {
      id: "2506_s1_p1",
      tag: "25.06 第1套 · P1",
      title: "大熊猫太安逸反而濒危（方法论模范篇）",
      meta: "题号 46–50 · 核心考点：新旧对比 / 未然vs已然 / beyond过渡",
      strategyBanner: "UP主点睛：这篇曾让很多同学5道错4道，其实完美诠释“对象·态度·逻辑”。千万别带入生活常识觉得“活得舒服怎么会灭绝”，文章说啥就是啥！",
      paragraphs: [
        {
          id: "p1",
          text: "New research suggests that pandas may be at risk of dying out because they are too comfortable. Experts say too much happiness can stop the bears from searching for new mates.",
          zh: "新研究表明，大熊猫可能因生活得过于舒适而面临灭绝风险。专家表示，过度的安逸会阻止熊猫去寻找新伴侣。",
          marks: [
            { phrase: "New research", type: "contrast" },
            { phrase: "may", type: "attitude" },
            { phrase: "at risk of dying out", type: "match" },
            { phrase: "too comfortable", type: "match" },
            { phrase: "Experts say too much happiness can stop the bears from searching for new mates.", type: "noise" }
          ]
        },
        {
          id: "p2",
          text: "Environmentalists have long believed that building roads or homes near the bears may threaten their survival by \"reducing or fragmenting their natural habitats\", The Times reported. But the new research suggests that a \"modest degree of discomfort and fragmentation\" may actually help preserve panda populations.",
          zh: "环保主义者长期以来认为在熊猫附近修路建房会威胁其生存。但新研究表明，适度的不适与栖息地碎片化反而可能有助于保护熊猫种群。",
          marks: [
            { phrase: "Environmentalists have long believed", type: "target" },
            { phrase: "building roads or homes near the bears may threaten their survival by \"reducing or fragmenting their natural habitats\", The Times reported.", type: "noise" },
            { phrase: "But", type: "contrast" },
            { phrase: "new research", type: "contrast" },
            { phrase: "may", type: "attitude" },
            { phrase: "help preserve panda populations", type: "match" }
          ]
        },
        {
          id: "p3",
          text: "The research was conducted by scientists from Michigan State University. It concluded that pandas fail to wander off in search of new mates if they find their habitat too comfortable, resulting in a lack of vital genetic diversity.",
          zh: "该研究由密歇根州立大学科学家开展，结论是若熊猫觉得栖息地太舒适，就不愿外出寻找新配偶，从而缺乏关键基因多样性。",
          marks: [
            { phrase: "Michigan State University", type: "target" },
            { phrase: "concluded", type: "target" },
            { phrase: "fail to", type: "attitude" },
            { phrase: "in search of new mates", type: "match" }
          ]
        },
        {
          id: "p4",
          text: "For their study—outlined in a paper in the journal Conservation Biology—the team looked at genetic diversity and spread among a Chinese panda population. The ideal level of perfectly livable habitat was found to be only 80% of an area, with the remainder either too harsh or too affected by human activity.",
          zh: "研究发表在《保护生物学》期刊上，发现最理想的完美宜居栖息地比例仅为该区域的80%，其余20%要么恶劣要么受人类活动影响。",
          marks: [
            { phrase: "For their study—outlined in a paper in the journal Conservation Biology—the team looked at genetic diversity and spread among a Chinese panda population. The ideal level of perfectly livable habitat was found to be only 80% of an area, with the remainder either too harsh or too affected by human activity.", type: "noise" }
          ]
        },
        {
          id: "p5",
          text: "The experts concluded that pandas should ideally \"be happy enough to thrive, but not so content that they don't want to move around and find new mates\".",
          zh: "专家总结称，熊猫理想上应该“开心到能茁壮成长，但不能满足到不想四处走动去找新配偶”。",
          marks: [
            { phrase: "experts concluded", type: "target" },
            { phrase: "should", type: "attitude" },
            { phrase: "not so content that they don't want to move around and find new mates", type: "match" }
          ]
        },
        {
          id: "p6",
          text: "Their conclusions about what The Guardian described as this \"sweet spot\" are in line with the so-called Goldilocks principle: that there can be just the right amount of something. The concept has been applied to a wide range of disciplines, from developmental psychology to economics and engineering.",
          zh: "他们关于这一“最佳平衡点”的结论与“金发姑娘原则”（恰到好处）相吻合。该概念已应用于多个学科。",
          marks: [
            { phrase: "in line with", type: "match" },
            { phrase: "Goldilocks principle", type: "target" },
            { phrase: "The concept has been applied to a wide range of disciplines, from developmental psychology to economics and engineering.", type: "noise" }
          ]
        },
        {
          id: "p7",
          text: "Claudio Sillero, a professor of conservation biology at Oxford University, told the newspaper that the new findings could have implications beyond panda conservation.",
          zh: "牛津大学保护生物学教授克劳迪奥·西莱罗表示，这一新发现的影响可能远不止于大熊猫保护。",
          marks: [
            { phrase: "Claudio Sillero", type: "target" },
            { phrase: "new findings", type: "target" },
            { phrase: "could", type: "attitude" },
            { phrase: "beyond panda conservation", type: "contrast" }
          ]
        },
        {
          id: "p8",
          text: "\"Most large animals that eat meat live in increasingly fragmented landscapes,\" said Sillero, who was not involved in the research. \"It may well be that the messy nature of their relationship with human efforts induces more animals to scatter or travel further, and might result in greater genetic connectivity and enhanced population persistence.\"",
          zh: "“大多数大型食肉动物生活在日益碎片化的环境中，”西莱罗说，“它们与人类活动之间杂乱的关系可能会促使更多动物分散或迁徙更远，从而增强种群存续能力。”",
          marks: [
            { phrase: "Most large animals that eat meat", type: "match" },
            { phrase: "who was not involved in the research.", type: "noise" }
          ]
        },
        {
          id: "p9",
          text: "The most recent count of pandas found that there were more than 1,800 left in the wild, putting them on the list of vulnerable, but not endangered, species.",
          zh: "最新统计显示野生大熊猫超过1800只，被列入“易危”而非“濒危”物种名单。",
          marks: [
            { phrase: "The most recent count of pandas found that there were more than 1,800 left in the wild, putting them on the list of vulnerable, but not endangered, species.", type: "noise" }
          ]
        }
      ],
      questions: [
        {
          num: 46,
          typeTag: "细节 + 时态坑（未然 vs 已然）",
          stem: "What do we learn from new research about pandas?",
          stemCn: "关于大熊猫，我们能从新研究中学到什么？",
          answer: "D",
          locatePara: "p1",
          locatePhrase: "pandas may be at risk of dying out because they are too comfortable",
          steps: {
            step1: "圈出定位词：<code>new research</code> + <code>pandas</code>。看到科普文开头提 <code>new research</code>，核心结论就在第一句！",
            step2: "定位第1段第1句。第2句 <code>Experts say...</code> 是专家背书（例子），顺着第1句意思往下说。",
            step3: "抓态度词 <code>may</code>（可能）和坏词 <code>at risk of dying out</code>（有灭绝风险），原因 <code>because they are too comfortable</code>（太舒服）。注意时态是<strong>可能/风险（未然）</strong>，绝对不是已经发生（已然）！"
          },
          options: {
            A: { text: "They are losing habitat due to the building of roads and houses.", tag: "对象张冠李戴", reason: "修路建房破坏栖息地是第2段环保主义者的“旧观点”，不是新研究。" },
            B: { text: "They have stopped seeking new mates for reproduction.", tag: "未然变已然（最大坑）", reason: "原文只说 may / can stop（有风险、可能会阻止），选项用 have stopped（已经停止），时态偷换！" },
            C: { text: "They may not adapt to the fragmentation of their habitat.", tag: "态度相反", reason: "第2段新研究说适度碎片化反而有帮助（help preserve），不是不适应。" },
            D: { text: "They may cease to exist as a result of enjoying too good a life.", tag: "原词+同义替换", reason: "may = may；cease to exist（停止存在/灭绝）= dying out；enjoying too good a life = too comfortable！" }
          }
        },
        {
          num: 47,
          typeTag: "新旧对比 + 转折态度",
          stem: "What can we conclude from the new research by scientists at Michigan State University?",
          stemCn: "从密歇根州立大学科学家的新研究中能得出什么结论？",
          answer: "A",
          locatePara: "p2",
          locatePhrase: "Environmentalists have long believed",
          steps: {
            step1: "圈定位词：<code>new research</code> + <code>Michigan State University</code>（注意前面第2段也叫 new research，第3段点出大学名，说明两段连着看）。",
            step2: "第2段一上来写 <code>Environmentalists have long believed...</code>（长期以来的旧观点），紧接着一个 <code>But the new research suggests...</code>。",
            step3: "只要出现“长期以来人们认为… + But 新研究…”，旧观点必定是错的/有误导性的！都不用纠结专业词，直接找对旧观点打负号的选项。"
          },
          options: {
            A: { text: "Environmentalists' long-time belief regarding panda conservation may be misleading.", tag: "新旧对比否定旧观", reason: "Environmentalists' long-time belief + 负面态度词 misleading（误导性的，mis-前缀=错），完美对应 But 转折！" },
            B: { text: "Housing development near pandas' homes may threaten their survival.", tag: "把旧观点当新结论", reason: "这是环保主义者自己的观点，被新研究 But 推翻了。" },
            C: { text: "Pandas' natural habitats are becoming less suitable for reproduction.", tag: "无中生有+进行时", reason: "原文没说栖息地正在变得越来越不适合繁殖。" },
            D: { text: "The increased panda population is attributed to the fragmentation of their habitat.", tag: "对象无中生有", reason: "原文没讨论“增长的大熊猫数量”归因于碎片化。" }
          }
        },
        {
          num: 48,
          typeTag: "态度（should）+ 中心对象",
          stem: "What is the experts' conclusion regarding pandas?",
          stemCn: "专家们关于大熊猫的结论是什么？",
          answer: "C",
          locatePara: "p5",
          locatePhrase: "The experts concluded that pandas should ideally",
          steps: {
            step1: "圈定位词：<code>experts' conclusion</code>。",
            step2: "第5段直接原词重现 <code>The experts concluded that...</code>，上面第3段也说了找新配偶和栖息地太舒服有关。",
            step3: "抓住情态动词 <code>should</code> 和反复出现的核心对象：<code>find new mates</code>（找新伴侣） + <code>habitat</code>（舒适度/栖息环境）。"
          },
          options: {
            A: { text: "It is urgent to provide an ideal habitat for them to thrive.", tag: "态度过度/相反", reason: "第4段说理想宜居只需80%，不是“越理想越好/紧急提供”。" },
            B: { text: "It is very important to preserve their genetic diversity.", tag: "偏离直接结论", reason: "基因多样性只是第3段顺带提到的后果，专家结论核心是“找配偶与栖息地”。" },
            C: { text: "Their chances of finding new mates have a lot to do with their habitat.", tag: "核心对象完全命中", reason: "finding new mates（全文中心）+ habitat（栖息环境），have a lot to do with = 与……有很大关系。" },
            D: { text: "Their environment for survival has been continuously worsening.", tag: "无中生有", reason: "原文没提生存环境持续恶化。" }
          }
        },
        {
          num: 49,
          typeTag: "逻辑衔接 + 主旨反推",
          stem: "What can we infer from the passage about the Goldilocks principle?",
          stemCn: "关于金发姑娘原则，我们能从文中推断出什么？",
          answer: "B",
          locatePara: "p6",
          locatePhrase: "are in line with the so-called Goldilocks principle",
          steps: {
            step1: "圈定位词：大写 <code>Goldilocks principle</code>（不认识啥意思完全不用管！）。",
            step2: "定位第6段：<code>Their conclusions... are in line with the so-called Goldilocks principle</code>。",
            step3: "初中词拆解：<code>in line with</code>＝在一条线上＝<strong>相符合</strong>。既然和前面“大熊猫保护的结论”相符合，且第7段（50题）马上说 <code>beyond panda conservation</code>（不止于大熊猫保护），反推前面一直在讲的就是<strong>大熊猫保护</strong>！"
          },
          options: {
            A: { text: "It needs to be confirmed by more studies on pandas.", tag: "无中生有比较级", reason: "出现比较级 more studies，原文根本没说“需要更多研究去证实”。" },
            B: { text: "It applies to the preservation of pandas too.", tag: "逻辑+主旨命中", reason: "in line with = applies to（也适用于），preservation = conservation（保护），与后文 beyond panda conservation 严丝合缝。" },
            C: { text: "It has implications for future panda research.", tag: "偷换对象", reason: "第7段说的是 new findings 对“其他动物保护”有影响，不是这个原则对“未来研究”有影响。" },
            D: { text: "It can be used to locate the right spot for pandas.", tag: "词义歧义干扰", reason: "原文 sweet spot 指“适度的平衡点”，不是“选址/找具体地点（locate the right spot）”。" }
          }
        },
        {
          num: 50,
          typeTag: "过渡句（beyond）抓新对象",
          stem: "What can the new findings do according to Professor Sillero?",
          stemCn: "根据西莱罗教授的说法，新发现能做什么？",
          answer: "C",
          locatePara: "p7",
          locatePhrase: "the new findings could have implications beyond panda conservation",
          steps: {
            step1: "圈定位词：<code>new findings</code> + 人名 <code>Professor Sillero</code>。",
            step2: "第7段直接找到 Sillero 和 <code>the new findings could have implications beyond panda conservation</code>。",
            step3: "盯紧介词 <code>beyond</code>（超出/不止于）：影响不止于大熊猫保护！那是什么？紧接着第8段开头出现新对象：<code>Most large animals that eat meat</code>（大型食肉动物）。只要选项里出现这个新对象就稳了！"
          },
          options: {
            A: { text: "Help discover new ways for the conservation of pandas.", tag: "被 beyond 排除", reason: "professor 明确说的是“不止于（beyond）”熊猫保护。" },
            B: { text: "Help remove pandas from the list of endangered species.", tag: "跨段拼凑", reason: "最后一段写的是易危物种计数，与 Sillero 教授的发言无关。" },
            C: { text: "Shed light on the conservation of most large meat-eating animals.", tag: "对象精准命中", reason: "most large meat-eating animals = Most large animals that eat meat；conservation = preservation。" },
            D: { text: "Show the complexity of interactions between humans and animals.", tag: "偷换核心观点", reason: "professor 强调的是碎片化促使动物迁徙、增强种群存续，不是“展示复杂性”。" }
          }
        }
      ],
      vocab: [
        { en: "cease to exist = dying out", zh: "灭绝 / 停止存在" },
        { en: "misleading (mis-前缀)", zh: "误导性的（负向态度）" },
        { en: "in line with", zh: "与……一致 / 相符合" },
        { en: "beyond", zh: "超出 / 远不止于（过渡信号）" },
        { en: "preservation = conservation", zh: "保护（核心替换）" },
        { en: "have a lot to do with", zh: "与……有很大关系" }
      ]
    },

    // =========================================================
    // 2. 2025.06 Set 1 Passage 2: 天赋 vs Grit 毅力篇
    // =========================================================
    {
      id: "2506_s1_p2",
      tag: "25.06 第1套 · P2",
      title: "天赋 vs 坚毅 Grit（同位语陷阱 + 转折看前/后）",
      meta: "题号 51–55 · 核心考点：But只看前 / 同位语从句陷阱 / re-前缀",
      strategyBanner: "先扫5道题干：前2题讲 talent，中间讲成功，后2题作者夸 grit 有帮助！瞬间预判文章立场：必定贬低“唯天赋论”，高举“grit 坚持”！",
      paragraphs: [
        {
          id: "p1",
          text: "With those born with natural talents, it feels as if they excel without really trying. But what about those of us who don't have a natural talent? We've been told all our lives that if you work hard, you too can succeed. But with the release of Angela Duckworth's Grit, we are given a new key to success.",
          zh: "对于天生有天赋的人来说，似乎不用怎么努力就能出类拔萃。但我们这些没天赋的人怎么办？人们一直告诉我们努力也能成功。而随着《坚毅》一书的出版，我们有了一把成功的新钥匙。",
          marks: [
            { phrase: "born with natural talents", type: "target" },
            { phrase: "it feels as if they excel without really trying.", type: "match" },
            { phrase: "But", type: "contrast" },
            { phrase: "what about those of us who don't have a natural talent? We've been told all our lives that if you work hard, you too can succeed.", type: "noise" },
            { phrase: "new key", type: "contrast" }
          ]
        },
        {
          id: "p2",
          text: "\"As much as talent counts, effort counts twice,\" says Duckworth in Grit. She introduces a new concept that talent may be overrated, and if you want real success, what you need is grit, the perfect combination of passion and persistence. Even if you have natural talent, it's nothing without grit.",
          zh: "达克沃斯说：“天赋固然重要，努力的分量翻倍。”她提出一个新概念：天赋或许被高估了，真正成功需要的是坚毅。即使有天赋，没有坚毅也一无是处。",
          marks: [
            { phrase: "Duckworth", type: "target" },
            { phrase: "effort counts twice", type: "attitude" },
            { phrase: "a new concept that", type: "target" },
            { phrase: "talent may be overrated", type: "match" },
            { phrase: "it's nothing without grit", type: "attitude" }
          ]
        },
        {
          id: "p3",
          text: "Duckworth says grit is the difference between success and failure. A person who has grit is more likely to succeed than a person who does not. When we think about attaining success—whether it's landing that job or learning that new skill—our thoughts are immediately burdened by all the things we must first learn. If you want that new job, you have to learn the job skills, then the interview skills, then the dress part—and you must be perfect at all of them. Grit is different because it tells us that perfection isn't the goal.",
          zh: "达克沃斯说坚毅决定成败。当我们想着取得成功时，思绪立刻会被“必须先学会的所有技能、且每项都要完美”的重担压垮。而坚毅告诉我们，完美并不是目标。",
          marks: [
            { phrase: "attaining success", type: "target" },
            { phrase: "whether it's landing that job or learning that new skill—", type: "noise" },
            { phrase: "burdened", type: "attitude" },
            { phrase: "you must be perfect at all of them", type: "match" },
            { phrase: "perfection isn't the goal", type: "contrast" }
          ]
        },
        {
          id: "p4",
          text: "Grit lifts the unreasonable expectations off our shoulders. Grit tells us that the door is open wider than we first thought possible. Grit allows us to redefine our goals. Think about it: what's something you've always wanted to do, but gave up because you \"don't have the skills for it\"? What's something you love but aren't good at?",
          zh: "坚毅卸下我们肩头不切实际的期待，告诉我们成功之门比想象中开得更大，还允许我们重新定义目标。想想你曾因“不会”而放弃的事。",
          marks: [
            { phrase: "Grit", type: "target" },
            { phrase: "allows us to redefine our goals", type: "match" },
            { phrase: "Think about it: what's something you've always wanted to do, but gave up because you \"don't have the skills for it\"? What's something you love but aren't good at?", type: "noise" }
          ]
        },
        {
          id: "p5",
          text: "The real workings of grit are to have sustainable passion and continue to try. Effort means more than your natural ability. Even if you haven't mastered a skill, grit tells you that you can still succeed if you can transform your passion into action. In a way, Duckworth is giving new hope to people who have shut the doors on their dreams. She is saying it is possible that you can accomplish anything. If at first you fail, then try one more time with grit.",
          zh: "坚毅真正的作用是保持持久激情并不断尝试。达克沃斯给对梦想关门的人带来新希望：她说你有可能做成任何事，初次失败就带着坚毅再试一次。",
          marks: [
            { phrase: "Duckworth", type: "target" },
            { phrase: "new hope", type: "contrast" },
            { phrase: "She is saying", type: "target" },
            { phrase: "can", type: "attitude" },
            { phrase: "If at first you fail, then try one more time with grit.", type: "match" }
          ]
        }
      ],
      questions: [
        {
          num: 51,
          typeTag: "But前定位 + 委婉vs绝对",
          stem: "What does the passage say about people born with natural talents?",
          stemCn: "关于天生有天赋的人，文章说了什么？",
          answer: "A",
          locatePara: "p1",
          locatePhrase: "it feels as if they excel without really trying",
          steps: {
            step1: "圈定位词：<code>people born with natural talents</code>。",
            step2: "第一段第1句直接出现。紧接着出现 <code>But what about those of us who don't have...</code>。",
            step3: "<strong>只看 But 前面！</strong>因为题干问的是有天赋的人。就算不认识 <code>excel</code>（出彩），看后面 <code>if you work hard, you too can succeed</code>（努力你<strong>也</strong>能成功），也能反推前句是“不用努力就能成功”。注意语气是 <code>feels as if</code>（似乎），不是必然！"
          },
          options: {
            A: { text: "They seem to outdo others without hard work.", tag: "原词+同义替换", reason: "seem to = feels as if（似乎）；without hard work = without really trying；outdo = excel（胜过/出彩）。" },
            B: { text: "They appear to know all the secrets to success.", tag: "绝对化词 all", reason: "出现极端词 all，原文未提“知道所有秘诀”。" },
            C: { text: "They feel it only too logical to succeed.", tag: "极端词 only", reason: "出现极端词 only，且无中生有。" },
            D: { text: "They are bound to excel effortlessly.", tag: "语气绝对化大坑", reason: "有 excel 和 effortlessly（less表否定=不费力），但 be bound to 意为“必然会”，把原文的“似乎（feels as if）”篡改成了必然！" }
          }
        },
        {
          num: 52,
          typeTag: "同位语从句陷阱 + 态度正负",
          stem: "What does Duckworth say about talent?",
          stemCn: "达克沃斯关于天赋说了什么？",
          answer: "C",
          locatePara: "p2",
          locatePhrase: "talent may be overrated",
          steps: {
            step1: "圈定位词：人名 <code>Duckworth</code> + <code>talent</code>。",
            step2: "定位第2段：先看到 <code>effort counts twice</code>（努力翻倍），再看到 <code>talent may be overrated</code> 和 <code>nothing without grit</code>。",
            step3: "定态度：达克沃斯对天赋明显是<strong>贬低/不那么重要（负面态度）</strong>，高举的是 grit。"
          },
          options: {
            A: { text: "It is a new concept much too overrated.", tag: "同位语从句强干扰坑", reason: "原文是“她提出了一个新概念，【即天赋被高估且成功需要grit】”。“新概念”指的是后面整句话，不是说“天赋”是个新概念！天赋几百年前就有了！" },
            B: { text: "It proves necessary for big achievements.", tag: "态度反了", reason: "necessary（必要的）是正面夸天赋的词，与原文态度相反。" },
            C: { text: "It plays a lesser role in one's success.", tag: "态度+对象全对", reason: "plays a lesser role（起较小作用）＝ 努力翻倍/天赋被高估/没毅力就nothing。" },
            D: { text: "It is a guarantee for real success in life.", tag: "态度反了", reason: "guarantee（保证）更是正面捧天赋，原文说没有毅力它啥也不是。" }
          }
        },
        {
          num: 53,
          typeTag: "精准找人 + 情感词",
          stem: "What does the passage say about people thinking of attaining success?",
          stemCn: "文章关于想着取得成功的人说了什么？",
          answer: "B",
          locatePara: "p3",
          locatePhrase: "our thoughts are immediately burdened by all the things we must first learn",
          steps: {
            step1: "圈定位词：<code>attaining success</code>，找“人”做了什么或处于什么状态。",
            step2: "定位第3段第3句 <code>When we think about attaining success...</code>。中间破折号举例跳过，看人（<code>our thoughts</code>）怎么了。",
            step3: "抓关键词：<code>burdened</code>（被压得喘不过气，负面词）和紧接着下一句 <code>you must be perfect at all of them</code>（要求每项都完美）。"
          },
          options: {
            A: { text: "They are puzzled how to present their best to the employer.", tag: "无中生有", reason: "原文未提 puzzled（困惑）或向雇主展示。" },
            B: { text: "They are burdened by their expectation of perfection.", tag: "原词重现+同义", reason: "burdened 一模一样，perfection 对应 perfect，第4段开头也呼应了 unreasonable expectations。" },
            C: { text: "They will try hard to land a job that fits their skills best.", tag: "举例细节扭曲", reason: "landing that job 只是破折号里举的例子。" },
            D: { text: "They will find themselves lacking in all the skills they need.", tag: "绝对词 all", reason: "原文说必须先学很多技能、要求完美，没说“缺乏所有技能”。" }
          }
        },
        {
          num: 54,
          typeTag: "作者观点 + re-前缀替换",
          stem: "How does the author think grit can be helpful to us?",
          stemCn: "作者认为坚毅是如何对我们有帮助的？",
          answer: "D",
          locatePara: "p4",
          locatePhrase: "Grit allows us to redefine our goals.",
          steps: {
            step1: "题干问“作者认为 grit 如何帮助我们”，说明文章肯定对 grit 表过态。",
            step2: "第4段没写“author thinks”，因为整篇文章就是作者写的，连用3个 <code>Grit...</code> 排比就是作者的直接表态：1.卸期待；2.门开得更大；3.<code>allows us to redefine our goals</code>。后面的 <code>Think about it</code> 是举例子问句，跳过！",
            step3: "初中词缀秒杀：不认识 <code>redefine</code>，看 <code>re-</code>（重新）+ <code>goals</code>（目标）！"
          },
          options: {
            A: { text: "It allows us to know what we are good at.", tag: "对象无中生有", reason: "原文3条好处里没有“知道自己擅长什么”。" },
            B: { text: "It opens our eyes to new opportunities.", tag: "偷换比喻", reason: "原文说“门开得比想象更宽”，没说“开阔眼界（open eyes）”和“新机会”。" },
            C: { text: "It focuses our attention on what we do.", tag: "无中生有", reason: "3条好处里未提专注注意力。" },
            D: { text: "It lets us reconsider the goals to achieve.", tag: "词缀同义替换", reason: "lets us = allows us；reconsider（重新思考）= redefine（重新定义），都有 re- 前缀 + goals！" }
          }
        },
        {
          num: 55,
          typeTag: "末段找人 + 绝对词排错",
          stem: "What message does Duckworth try to convey in her book Grit?",
          stemCn: "达克沃斯在《坚毅》一书中试图传达什么信息？",
          answer: "B",
          locatePara: "p5",
          locatePhrase: "If at first you fail, then try one more time with grit.",
          steps: {
            step1: "圈定位词：<code>Duckworth</code> + <code>Grit</code> + 最后一题（优先看最后一段！）。",
            step2: "在最后一段找到 <code>Duckworth</code> 和 <code>She is saying</code>（她说的话就是她要传达的！）。",
            step3: "抓到两个点：1.<code>it is possible that you can accomplish anything</code>；2.<code>If at first you fail, then try one more time</code>（失败了再试一次）。"
          },
          options: {
            A: { text: "We should perfect ourselves to ensure success.", tag: "与主旨相反", reason: "第3段明确说过 perfection isn't the goal（完美不是目标）。" },
            B: { text: "We should stay persistent even in face of failures.", tag: "态+意全合", reason: "should 表建议；in face of failures = at first you fail；stay persistent = try one more time（第2段也说了 grit = passion + persistence）。" },
            C: { text: "We can never master a skill without constant practice.", tag: "极端词 never", reason: "出现绝对词 never 且与第5段“Even if you haven't mastered a skill, you can still succeed”矛盾。" },
            D: { text: "We can never expect to reach our goals without passion.", tag: "极端词 never", reason: "出现绝对词 never，原文没这么说。" }
          }
        }
      ],
      vocab: [
        { en: "outdo = excel", zh: "胜过 / 出类拔萃" },
        { en: "effortlessly (-less后缀)", zh: "不费力地（否定后缀）" },
        { en: "redefine = reconsider", zh: "重新定义 / 重新思考（re-前缀）" },
        { en: "persistent", zh: "坚持不懈的（= try one more time）" },
        { en: "burdened", zh: "被……压得喘不过气的（负向）" },
        { en: "be bound to", zh: "必然会（警惕绝对化陷阱）" }
      ]
    },

    // =========================================================
    // 3. 2025.06 Set 2 Passage 1: 着装心理学
    // =========================================================
    {
      id: "2506_s2_p1",
      tag: "25.06 第2套 · P1",
      title: "着装心理学（科学新发现 + 句首While反推）",
      meta: "题号 46–50 · 核心考点：只比对象不翻生词 / 委婉语气 / 句首While",
      strategyBanner: "这篇非常友好！46题连中心词 edge 不认识都能靠“四个选项全是好词+只比工作和生活”直接秒；50题靠句首 While+否定态度反推“便装”。",
      paragraphs: [
        {
          id: "p1",
          text: "We all take a little extra effort to look nice for special occasions. But most of us have conflicting feelings about dressing up and feel guilty about taking the time to focus on clothes. Science now suggests the right dress may give ourselves the extra edge in our professional and personal lives.",
          zh: "我们都会在特殊场合刻意打扮，但大多数人对打扮感到愧疚。而现在科学表明，合适的着装或许能让我们在职业和个人生活中获得额外优势。",
          marks: [
            { phrase: "We all take a little extra effort to look nice for special occasions. But most of us have conflicting feelings about dressing up and feel guilty about taking the time to focus on clothes.", type: "noise" },
            { phrase: "Science now suggests", type: "contrast" },
            { phrase: "may", type: "attitude" },
            { phrase: "the extra edge", type: "match" },
            { phrase: "in our professional and personal lives", type: "target" }
          ]
        },
        {
          id: "p2",
          text: "We hear sayings like \"dress for the job you want; not the job you have\". Most people don't really believe in them, but research into the impact of clothes on behavior now suggests that there may actually be a grain of truth in these sayings. Science says that the clothes we wear affect our behavior, our mood and even the way we interact with others because of the symbolic meaning that we assign to different types of clothing.",
          zh: "老话说“穿出你想要的工作的样子”。科学研究表明，我们穿的衣服会影响行为、情绪甚至与他人的互动，因为我们对不同类型的衣服赋予了象征意义。",
          marks: [
            { phrase: "We hear sayings like \"dress for the job you want; not the job you have\". Most people don't really believe in them, but research into the impact of clothes on behavior now suggests that there may actually be a grain of truth in these sayings.", type: "noise" },
            { phrase: "the way we interact with others", type: "target" },
            { phrase: "because of", type: "contrast" },
            { phrase: "the symbolic meaning", type: "match" },
            { phrase: "different types of clothing", type: "match" }
          ]
        },
        {
          id: "p3",
          text: "We consider some clothes to be powerful, some to be fun, and so on. We even evaluate people whom we have just met based on their clothes. We also evaluate ourselves based on what we are wearing because of the way they make us feel. This means that the experience of wearing something affects our attitudes and our choice of behavior.",
          zh: "我们不仅会凭穿着评价刚认识的人，也会根据穿着给自己的感受来评价自己。穿着体验会影响态度和行为选择。",
          marks: [
            { phrase: "We consider some clothes to be powerful, some to be fun, and so on. We even evaluate people whom we have just met based on their clothes.", type: "noise" },
            { phrase: "evaluate ourselves", type: "target" },
            { phrase: "because of", type: "contrast" },
            { phrase: "the way they make us feel", type: "match" }
          ]
        },
        {
          id: "p4",
          text: "There's a reason tailored jackets are associated with being 'dressed for success'. It seems that wearing formal office wear puts us in the right frame of mind to conduct business. Wearing power clothing makes us feel more confident and even increases hormones needed for displaying dominance. This in turn helps us become better negotiators and abstract thinkers. While a good suit works wonders for our performance in the boardroom, wearing formal wear isn't a great idea when we want to socialize. Studies have found that people tend to be less open and less able to relax when they wear formal clothes. On the other hand, a casual dress helps us become more friendly and creative. These findings support the idea of wearing business casuals on a Friday; since colleagues are most likely to take out time to socialize on the last work day of the week. I mean, who wants to hang out with people in their suits?",
          zh: "剪裁得体的西装与“成功着装”相连是有原因的：正式办公装似乎让我们进入开展商务的正确思维状态。虽然好西装在会议室很有用，但想社交时穿正装并不是好主意；相反，休闲装让我们更友好、更有创造力。",
          marks: [
            { phrase: "There's a reason", type: "contrast" },
            { phrase: "tailored jackets", type: "target" },
            { phrase: "It seems that", type: "attitude" },
            { phrase: "puts us in the right frame of mind to conduct business", type: "match" },
            { phrase: "While", type: "contrast" },
            { phrase: "a good suit works wonders for our performance in the boardroom,", type: "noise" },
            { phrase: "isn't a great idea", type: "attitude" },
            { phrase: "when we want to socialize", type: "target" },
            { phrase: "a casual dress helps us become more friendly and creative", type: "match" }
          ]
        }
      ],
      questions: [
        {
          num: 46,
          typeTag: "新旧对比 + 只比对象",
          stem: "What does science suggest the right dress may do?",
          stemCn: "科学表明合适的着装可能起到什么作用？",
          answer: "A",
          locatePara: "p1",
          locatePhrase: "Science now suggests the right dress may give ourselves the extra edge in our professional and personal lives.",
          steps: {
            step1: "圈定位词：<code>science suggest</code> + <code>right dress</code> + <code>do</code>（找动词+对象）。",
            step2: "第1段前两句写“所有人都…/大部分人愧疚”，紧接 <code>Science now suggests</code>（看到 now 就是新旧对比重点！）。",
            step3: "不认识 <code>edge</code> 没关系！看4个选项动词/名词：advantage / attractive / enjoy / extra energy 全是好词！直接比对对象 <code>professional and personal lives</code>。"
          },
          options: {
            A: { text: "Add to our advantage in work and life.", tag: "对象+态度全对", reason: "advantage（优势=edge）；work and life 精准对应 professional and personal lives！" },
            B: { text: "Enable us to look a lot more attractive.", tag: "无中生有", reason: "原文没提变得更有魅力（attractive）。" },
            C: { text: "Help us to enjoy a fuller personal life.", tag: "对象漏一半", reason: "漏掉了 professional（工作）。" },
            D: { text: "Provide extra energy for what we do.", tag: "偷换名词", reason: "原文是 extra edge，不是 extra energy。" }
          }
        },
        {
          num: 47,
          typeTag: "原因定位 + 二选一连连看",
          stem: "Why does science say the clothes one wears may affect their interaction with others?",
          stemCn: "为什么科学说一个人穿的衣服可能影响与他人的互动？",
          answer: "D",
          locatePara: "p2",
          locatePhrase: "because of the symbolic meaning that we assign to different types of clothing",
          steps: {
            step1: "圈定位词：<code>affect interaction with others</code> + <code>Why</code>（找原因）。",
            step2: "第2段找到 <code>the way we interact with others</code>，后面生怕你找不到，直接给了一个 <code>because of</code>！",
            step3: "抓住 <code>because of</code> 后两个核心块：<code>symbolic meaning</code>（有象征意义）+ <code>different types of clothing</code>（不同类型衣服）。C和D前半句一模一样，考场二选一优先盯它们！"
          },
          options: {
            A: { text: "Clothes usually represent one's social and economic status.", tag: "无中生有", reason: "定位句未提社会经济地位。" },
            B: { text: "Clothes largely determine one's likability by people around.", tag: "无中生有", reason: "未提决定周围人的喜爱度。" },
            C: { text: "Different types of clothing markedly reflect different personalities.", tag: "偷换关键信息", reason: "前半句一样，但后半句把 symbolic meaning 换成了 personalities。" },
            D: { text: "Different types of clothing convey different messages symbolically.", tag: "原词重现级别", reason: "Different types of clothing + symbolically（= symbolic meaning），几乎连连看。" }
          }
        },
        {
          num: 48,
          typeTag: "防假定位（对象区分）",
          stem: "How do the clothes we wear sway our evaluation of ourselves?",
          stemCn: "我们穿的衣服如何影响我们对自己的评价？",
          answer: "B",
          locatePara: "p3",
          locatePhrase: "We also evaluate ourselves based on what we are wearing because of the way they make us feel.",
          steps: {
            step1: "圈定位词：<code>evaluation of ourselves</code>（注意是我们自己，不是别人！）。",
            step2: "第3段第2句出现 <code>evaluate people</code>（评价别人）——对象错了！千万别停，继续往后看第3句：<code>We also evaluate ourselves...</code> 才算精准定位！",
            step3: "紧跟 <code>because of the way they make us feel</code>（因为它们让我们感到的方式）。"
          },
          options: {
            A: { text: "By exerting an effect on our power of judgment.", tag: "无中生有", reason: "定位处未提判断力（judgment）。" },
            B: { text: "By impacting how we feel about ourselves.", tag: "精准同义替换", reason: "how we feel about ourselves = the way they make us feel！" },
            C: { text: "By affecting what we take as the basis for assessment.", tag: "无中生有", reason: "未提评价依据。" },
            D: { text: "By influencing our interpretation of symbolic messages.", tag: "跨题拼凑", reason: "把第2段（47题）的 symbolic messages 挪过来凑选项，专门坑不会定位的人！" }
          }
        },
        {
          num: 49,
          typeTag: "引号定位 + 委婉语气筛选",
          stem: "Why does the author say tailored jackets are associated with being 'dressed for success'?",
          stemCn: "为什么作者说剪裁得体的夹克与“成功着装”联系在一起？",
          answer: "D",
          locatePara: "p4",
          locatePhrase: "It seems that wearing formal office wear puts us in the right frame of mind to conduct business.",
          steps: {
            step1: "看到引号 <code>'dressed for success'</code> 和 <code>tailored jackets</code>，回原文一眼找到第4段第1句。",
            step2: "后面直接写 <code>There's a reason... It seems that wearing formal office wear puts us in the right frame of mind to conduct business.</code>",
            step3: "注意开头用了委婉词 <code>It seems</code>（似乎）！先去选项里看语气，有 <code>may</code> 的委婉选项（B、D）优先于绝对陈述（A、C）！"
          },
          options: {
            A: { text: "They are necessary for formal business dealings.", tag: "语气过绝对+无中生有", reason: "necessary 太绝对，且未提“正式商业交易必需”。" },
            B: { text: "They may help people concentrate on their business.", tag: "偷换动作", reason: "有 may，但原文没说 concentrate（聚焦注意力），说的是 right frame of mind。" },
            C: { text: "They are vital to keeping a dominant position in business transactions.", tag: "语气过绝对+偏离", reason: "vital 过于绝对，且 dominance 只是下一句顺带说的激素反应。" },
            D: { text: "They may enable people to have the right mentality for doing business.", tag: "语气+结构完美对应", reason: "may 对应 It seems；right mentality（正确心态）= right frame of mind；for doing business = to conduct business！" }
          }
        },
        {
          num: 50,
          typeTag: "句首While + 态度反推",
          stem: "What are people advised to do when they want to socialize?",
          stemCn: "当人们想要社交时，建议穿什么？",
          answer: "C",
          locatePara: "p4",
          locatePhrase: "wearing formal wear isn't a great idea when we want to socialize",
          steps: {
            step1: "圈定位词：<code>when they want to socialize</code>。",
            step2: "在第4段中后部精准找到 <code>when we want to socialize</code>。",
            step3: "前面句首 <code>While a good suit works wonders...</code> 是废话，逗号后补“但是”：<code>wearing formal wear isn't a great idea</code>（负面表态：穿正装不是好主意）→ 社交不穿正装那穿啥？紧接着下文直接送分：<code>a casual dress helps us...</code>！"
          },
          options: {
            A: { text: "Focus on clothing.", tag: "无中生有", reason: "未建议社交时专注于衣服。" },
            B: { text: "Wear a good suit.", tag: "句首 While 前半句陷阱", reason: "good suit 在句首 While 前面，且后面直接说 formal wear isn't a great idea！" },
            C: { text: "Dress casually.", tag: "反推+原文直接送分", reason: "否定 formal（正式），紧接给出 casual dress（休闲着装）。" },
            D: { text: "Look unusual.", tag: "无中生有", reason: "未提穿着与众不同。" }
          }
        }
      ],
      vocab: [
        { en: "extra edge = advantage", zh: "额外优势" },
        { en: "it seems → may", zh: "委婉语气对应规律" },
        { en: "right frame of mind = right mentality", zh: "正确的心态/思维状态" },
        { en: "formal wear ↔ casual dress", zh: "正装 ↔ 便装/休闲装" },
        { en: "conduct business = do business", zh: "开展业务" }
      ]
    },

    // =========================================================
    // 4. 2025.06 Set 2 Passage 2: 古典音乐与歌剧
    // =========================================================
    {
      id: "2506_s2_p2",
      tag: "25.06 第2套 · P2",
      title: "古典音乐与歌剧（时间对比 + 例证题 + 隐形否定）",
      meta: "题号 51–55 · 核心考点：today排除过去式 / 例证题秒杀 / few = 最",
      strategyBanner: "这篇一口气集齐三大黄金题型：51题“today/now对比过去”，53题典型“why mention 例证题”，54题“few + 比较级＝最高级”！",
      paragraphs: [
        {
          id: "p1",
          text: "With the rise of pop music, jazz, and electronic music, both opera and classical music started to fade away from the public eye. Some people are beginning to wonder whether opera and classical music are still relevant to the modern world of music. Granted, you will not typically see today's teenagers lending their ears to Bach anytime soon, but there are some major indicators that both opera and classical music are now still quite alive.",
          zh: "随着流行乐、爵士和电子乐兴起，歌剧和古典音乐开始淡出公众视野。诚然，现在的青少年不太会听巴赫，但有重要迹象表明它们如今依然鲜活存在。",
          marks: [
            { phrase: "With the rise of pop music, jazz, and electronic music, both opera and classical music started to fade away from the public eye. Some people are beginning to wonder whether opera and classical music are still relevant to the modern world of music. Granted, you will not typically see today's teenagers lending their ears to Bach anytime soon,", type: "noise" },
            { phrase: "but", type: "contrast" },
            { phrase: "now still quite alive", type: "match" }
          ]
        },
        {
          id: "p2",
          text: "The most major indicator of classical music's importance in society today is the fact that much of the popular music that is currently being produced uses similar beats, harmonies, and melodies as those that were used in some of classical music's best works. Even so, it can be difficult for those who do not study music theory to see this as an indicator, since it is subtle and just shows the impact symphonic orchestras have had on society's taste in music.",
          zh: "古典音乐如今仍然重要的最主要标志是：当下创作的许多流行音乐使用了与古典音乐经典名作相似的节拍、和声与旋律。",
          marks: [
            { phrase: "much of the popular music that is currently being produced", type: "target" },
            { phrase: "uses similar beats, harmonies, and melodies as those that were used in some of classical music's best works", type: "match" },
            { phrase: "Even so, it can be difficult for those who do not study music theory to see this as an indicator, since it is subtle and just shows the impact symphonic orchestras have had on society's taste in music.", type: "noise" }
          ]
        },
        {
          id: "p3",
          text: "A better example for the relevance of opera and classical music can be seen in the invention of the rock opera. Opera, in its simplest definition, is telling a story using music as its form. The art of telling a story using music has not faded in the least bit. In fact, sometimes actual orchestras are used for major parts of the opera itself. Some of the world's greatest hits have been parts of rock operas.",
          zh: "摇滚歌剧的发明是歌剧和古典音乐现实意义的一个更好例子。用音乐讲故事的艺术丝毫没有褪色。",
          marks: [
            { phrase: "A better example for the relevance of opera and classical music", type: "match" },
            { phrase: "invention of the rock opera", type: "target" },
            { phrase: "Opera, in its simplest definition, is telling a story using music as its form. The art of telling a story using music has not faded in the least bit. In fact, sometimes actual orchestras are used for major parts of the opera itself. Some of the world's greatest hits have been parts of rock operas.", type: "noise" }
          ]
        },
        {
          id: "p4",
          text: "Fans of classical music can also tell you that there are few types of music that are more expressive. So, it should come as no surprise to anyone that classical music pieces are still used as background music in modern movies. Symphonic orchestra compositions have also been created solely for the purpose of being included in major motion pictures. These are often very well received amongst mainstream music fans.",
          zh: "古典乐迷会告诉你，几乎没有哪种音乐比它更有表现力。因此，古典音乐片段至今仍被用作现代电影配乐也就不足为奇了。",
          marks: [
            { phrase: "few types of music that are more expressive", type: "attitude" },
            { phrase: "So", type: "contrast" },
            { phrase: "classical music pieces are still used as background music in modern movies", type: "target" },
            { phrase: "Symphonic orchestra compositions have also been created solely for the purpose of being included in major motion pictures. These are often very well received amongst mainstream music fans.", type: "noise" }
          ]
        },
        {
          id: "p5",
          text: "Classical music and opera are the very foundation of what our modern music is based upon. Considering the huge impact they have had on our current society, it is without doubt that we can expect them to continue to remain important for centuries to come.",
          zh: "古典音乐和歌剧正是现代音乐赖以建立的基础。考虑到它们对当今社会的巨大影响，毫无疑问未来几个世纪它们仍将继续保持重要地位。",
          marks: [
            { phrase: "Classical music and opera", type: "target" },
            { phrase: "the very foundation of what our modern music is based upon", type: "match" },
            { phrase: "Considering the huge impact they have had on our current society, it is without doubt that we can expect them to continue to remain important for centuries to come.", type: "noise" }
          ]
        }
      ],
      questions: [
        {
          num: 51,
          typeTag: "新老对比（today + now + but）",
          stem: "What does the author think of classical music and opera in today's world?",
          stemCn: "作者如何看待当今世界中的古典音乐和歌剧？",
          answer: "A",
          locatePara: "p1",
          locatePhrase: "but there are some major indicators that both opera and classical music are now still quite alive",
          steps: {
            step1: "圈定位词：<code>author think</code> + <code>today's world</code>。",
            step2: "第1段第1句虽然有 classical music and opera，但是过去式 <code>started to fade away</code>（以前），不符合 <code>today</code>！继续找，看到 <code>but ... are now still quite alive</code>！",
            step3: "抓住 <code>now still quite alive</code>（现在依然活着/充满生机）去选项找同义替换。"
          },
          options: {
            A: { text: "They still make their presence felt.", tag: "原词+同义替换", reason: "still = still；make their presence felt（让人感受到它们的存在）= quite alive！" },
            B: { text: "They have given way to electronic music.", tag: "未提让位", reason: "原文只说随着电子乐兴起曾淡出视野，but 后明确否定已消失。" },
            C: { text: "They will not fade away from the public eye.", tag: "与第1句矛盾", reason: "第1句明确说了已经 started to fade away from the public eye（已经开始淡出视线）。" },
            D: { text: "They are no longer relevant to teenagers' lives.", tag: "偷换句子范围", reason: "原文说的是“如今青少年不太听巴赫”，不等于古典乐和歌剧整体与青少年无关。" }
          }
        },
        {
          num: 52,
          typeTag: "主干精准比对",
          stem: "What do we learn about much of the popular music currently produced?",
          stemCn: "关于目前制作的大部分流行音乐，我们了解到什么？",
          answer: "D",
          locatePara: "p2",
          locatePhrase: "uses similar beats, harmonies, and melodies as those that were used in some of classical music's best works",
          steps: {
            step1: "圈定位词：<code>popular music currently produced</code>。",
            step2: "第2段第1句几乎原封不动出现：<code>much of the popular music that is currently being produced</code>。",
            step3: "找它做了什么（动词）：<code>uses similar beats... as those... in classical music's best works</code>（用了和古典音乐最好作品相似的东西）。下一句 <code>Even so...</code> 是补充解释，不用看。"
          },
          options: {
            A: { text: "It can be difficult for many classical music fans to appreciate.", tag: "篡改主干", reason: "第2句说“没学过乐理的人难看出来这个标志”，不是“古典乐迷难欣赏”。" },
            B: { text: "It can be seen as an indicator of refinement on classical music.", tag: "无中生有", reason: "未提对古典音乐的“改进/精炼（refinement）”。" },
            C: { text: "It caters to society's taste in music in a more subtle way than classical music.", tag: "无中生有比较级", reason: "原文没拿流行音乐和古典音乐比谁更 subtle。" },
            D: { text: "It contains elements similar to those in some masterpieces of classical music.", tag: "精准同义替换", reason: "elements（要素）= beats, harmonies, and melodies；similar to = similar... as；masterpieces = best works（作品，非工作）。" }
          }
        },
        {
          num: 53,
          typeTag: "例证题（why mention）秒杀",
          stem: "Why does the author mention the invention of the rock opera?",
          stemCn: "作者为什么提到摇滚歌剧的发明？",
          answer: "C",
          locatePara: "p3",
          locatePhrase: "A better example for the relevance of opera and classical music can be seen in the invention of the rock opera.",
          steps: {
            step1: "看到 <code>Why does the author mention...</code>，立刻判断为<strong>例证题</strong>！套路：提到的东西就是例子，答案就是它要证明的那个观点！",
            step2: "第3段第1句直接把结构摊开给你看：<code>A better example for [观点] can be seen in [例子：invention of the rock opera]</code>。",
            step3: "观点就是 <code>the relevance of opera and classical music</code>，1秒出答案！"
          },
          options: {
            A: { text: "To illustrate how to tell a story using music.", tag: "例子内部细节", reason: "telling a story using music 只是后面在给 opera 下定义。" },
            B: { text: "To present the simplest definition of opera.", tag: "例子内部细节", reason: "同上，不是为了给歌剧下定义。" },
            C: { text: "To show the relevance of opera and classical music.", tag: "例证观点直出", reason: "与句首 A better example for the relevance of opera and classical music 完全一致！" },
            D: { text: "To justify the necessity of using orchestras in opera.", tag: "例证后半段细节", reason: "后面的 orchestras 只是顺带补充细节，不是整段例子要证明的中心观点。" }
          }
        },
        {
          num: 54,
          typeTag: "因果前推 + few 隐形否定",
          stem: "Why are classical music pieces still used as background music in modern movies?",
          stemCn: "为什么古典音乐作品仍被用作现代电影的背景音乐？",
          answer: "B",
          locatePara: "p4",
          locatePhrase: "there are few types of music that are more expressive",
          steps: {
            step1: "圈定位词：<code>classical music pieces still used as background music in modern movies</code> + <code>Why</code>。",
            step2: "第4段找到定位句，前面赫然有个因果词 <code>So</code>（因此）！既然它是“因此”后面的结果，那<strong>原因一定在 So 的前面</strong>！",
            step3: "读前句：<code>there are few types of music that are more expressive</code>。记住：<code>few</code>＝<strong>几乎没有</strong>！“几乎没有比它更有表现力的”＝<strong>它是最具表现力的</strong>（most expressive）！"
          },
          options: {
            A: { text: "There are few types of music for movie producers to choose from.", tag: "偷换对象", reason: "原文是 few types... are more expressive，不是“供制片人选的很少”。" },
            B: { text: "They are considered to be the most expressive type of music.", tag: "few+比较级＝最高级", reason: "few... more expressive（没有更强的）＝ most expressive（最强的）！" },
            C: { text: "They are well received by movie fans from all over the world.", tag: "篡改范围", reason: "后文说的是 mainstream music fans，不是 movie fans from all over the world。" },
            D: { text: "They are essential for movies to become the world's greatest hits.", tag: "无中生有", reason: "未提是电影成为世界大片所必需的。" }
          }
        },
        {
          num: 55,
          typeTag: "虚拟语气 + 排除比较级",
          stem: "What do we learn about our modern music?",
          stemCn: "关于我们的现代音乐，我们了解到什么？",
          answer: "A",
          locatePara: "p5",
          locatePhrase: "Classical music and opera are the very foundation of what our modern music is based upon.",
          steps: {
            step1: "圈定位词：<code>modern music</code>，且是最后一题，直奔最后一段！",
            step2: "第5段第1句直接出现：<code>Classical music and opera are the very foundation of what our modern music is based upon</code>（<code>very</code> 修饰名词表示“正是/就是”）。",
            step3: "如果 A 选项的虚拟语气 <code>could not have come into being</code> 看不懂，直接用“比较级排错法”：B、C、D全在强行比“谁超过谁/谁更流行/谁比谁重要”，原文压根没比！"
          },
          options: {
            A: { text: "It could not have come into being without classical music and opera as its foundation.", tag: "对象+foundation命中", reason: "虚拟语气“如果没有古典乐和歌剧作为基础，现代音乐本无法形成”＝ 原句“是现代音乐的基础”。" },
            B: { text: "It cannot outcompete classical music and opera in its impact on our current society.", tag: "无中生有比较", reason: "原文没把现代音乐和古典乐比谁影响更大（outcompete）。" },
            C: { text: "It will not enjoy as much popularity as classical music and opera among music fans.", tag: "无中生有比较", reason: "未比较流行度。" },
            D: { text: "It might not be able to rival classical music and opera in importance for centuries to come.", tag: "无中生有比较", reason: "原文最后一句说古典乐将继续重要，没说现代音乐比不过它。" }
          }
        }
      ],
      vocab: [
        { en: "few / little (+ 比较级)", zh: "几乎没有（＝ 最高级）" },
        { en: "best works = masterpieces", zh: "最佳作品 / 杰作" },
        { en: "the very + 名词", zh: "正是 / 就是（表强调）" },
        { en: "outcompete", zh: "在竞争中胜过（out-前缀表超越）" },
        { en: "come into being", zh: "形成 / 诞生" }
      ]
    },

    // =========================================================
    // 5. 2025.06 Set 3 Passage 1: 外在美 vs 内在美
    // =========================================================
    {
      id: "2506_s3_p1",
      tag: "25.06 第3套 · P1",
      title: "外在美 vs 内在美（数字跳过 + 跨段例坑 + 句首While）",
      meta: "题号 46–50 · 核心考点：数据例跳过 / 个人例不代众人 / will>may",
      strategyBanner: "先扫5题干：46美国社会外表，47努力变好看结果，48作者评外在美，49精神连接，50培养内在美——不用想，必定批外在美、捧内在美！",
      paragraphs: [
        {
          id: "p1",
          text: "Our society places a high value on physical beauty. Americans spend an average of over $722 each year on their appearance. One in ten Americans has tried to look like a star.",
          zh: "我们的社会非常看重外在美。美国人平均每年在外表上花费超过722美元，十分之一的美国人曾试图模仿明星。",
          marks: [
            { phrase: "Our society places a high value on physical beauty.", type: "match" },
            { phrase: "Americans", type: "target" },
            { phrase: "spend an average of over $722 each year on their appearance. One in ten Americans has tried to look like a star.", type: "noise" }
          ]
        },
        {
          id: "p2",
          text: "There's nothing wrong with trying to look our best, but excessive focus on physical appearance misses the soulful aspects of what it means to be beautiful. Trying to look like the magazine pictures can take us on a long ride away from what beauty is really about.",
          zh: "力求展现最佳外貌并无不妥，但过度关注外表会错失真正美丽中的灵魂层面。",
          marks: [
            { phrase: "trying to look our best", type: "target" },
            { phrase: "but", type: "contrast" },
            { phrase: "misses the soulful aspects", type: "match" },
            { phrase: "Trying to look like the magazine pictures can take us on a long ride away from what beauty is really about.", type: "noise" }
          ]
        },
        {
          id: "p3",
          text: "Many of us spend far too much time, energy, and money trying to polish an image of what we think will bring attention, love, and connection. In the process, we may fail to attend to ourselves in a way that would move us toward deeper intimacy, fulfillment, and meaning.",
          zh: "许多人花太多时间精力金钱去修饰外表，却可能忽视了带给自己更深亲密感、满足感和意义的内在照料。",
          marks: [
            { phrase: "Many of us spend far too much time, energy, and money trying to polish an image of what we think will bring attention, love, and connection. In the process, we may fail to attend to ourselves in a way that would move us toward deeper intimacy, fulfillment, and meaning.", type: "noise" }
          ]
        },
        {
          id: "p4",
          text: "It may sound trite, but beauty is only skin deep; it's not what brings love toward us. Just read about the latest Hollywood starlets whose seeming love turns into resentment and bitter court battles.",
          zh: "这听起来或许老套，但美貌只是浮于表面，它不会给我们带来真爱。看看好莱坞女明星表面恩爱最终反目成仇、对簿公堂的例子就知道了。",
          marks: [
            { phrase: "Just read about the latest Hollywood starlets whose seeming love turns into resentment and bitter court battles.", type: "noise" }
          ]
        },
        {
          id: "p5",
          text: "Outer beauty can be as much of a curse as a blessing. We may develop a habit of being so focused on maintaining a perfect appearance that we never cultivate the inner qualities necessary to sustain and deepen intimacy and connection. As I describe in my book, The Authentic Heart, it is the courage to be authentic that connects us in a deeper way.",
          zh: "外在美既可能是祝福，也同样可能是诅咒。我们可能养成只顾维持完美外表、从不培养内在品质的习惯。",
          marks: [
            { phrase: "Outer beauty", type: "target" },
            { phrase: "can", type: "attitude" },
            { phrase: "as much of a curse as a blessing", type: "match" },
            { phrase: "We may develop a habit of being so focused on maintaining a perfect appearance that we never cultivate the inner qualities necessary to sustain and deepen intimacy and connection. As I describe in my book, The Authentic Heart, it is the courage to be authentic that connects us in a deeper way.", type: "noise" }
          ]
        },
        {
          id: "p6",
          text: "While our initial attraction may be based, in part, on physical chemistry, it is the meeting of our inner worlds that creates the lasting intimacy and spiritual connection for which we long. If we redirect our attention toward cultivating inner qualities, we might find a magnetic attraction that moves us from something superficial to something that connects us to our depths.",
          zh: "尽管最初的吸引部分源于生理化学反应，但正是我们内心世界的相遇创造了我们渴望的持久亲密与精神联结。",
          marks: [
            { phrase: "While", type: "contrast" },
            { phrase: "our initial attraction may be based, in part, on physical chemistry,", type: "noise" },
            { phrase: "the meeting of our inner worlds", type: "match" },
            { phrase: "spiritual connection", type: "target" },
            { phrase: "If we redirect our attention toward cultivating inner qualities, we might find a magnetic attraction that moves us from something superficial to something that connects us to our depths.", type: "noise" }
          ]
        },
        {
          id: "p7",
          text: "The path toward cultivating inner beauty is really simple. But what is simple is not always easy. Not everyone will see us and appreciate us as we take the courageous risk to allow ourselves to be seen as we really are. But if they don't, it is their loss, not ours. Eventually we'll find those compatible souls who appreciate us as we are.",
          zh: "培养内在美的道路其实很简单，但简单不代表容易。并非所有人都会欣赏真实的我们，但如果他们不欣赏，那是他们的损失。最终我们会找到欣赏我们本来面目的契合灵魂。",
          marks: [
            { phrase: "The path toward cultivating inner beauty", type: "target" },
            { phrase: "is really simple. But what is simple is not always easy. Not everyone will see us and appreciate us as we take the courageous risk to allow ourselves to be seen as we really are.", type: "noise" },
            { phrase: "But", type: "contrast" },
            { phrase: "Eventually", type: "contrast" },
            { phrase: "we'll find those compatible souls who appreciate us as we are", type: "match" }
          ]
        }
      ],
      questions: [
        {
          num: 46,
          typeTag: "数字例子跳过 + 拼凑坑",
          stem: "What do we learn about American society from the first paragraph?",
          stemCn: "从第一段我们能了解到关于美国社会的什么信息？",
          answer: "B",
          locatePara: "p1",
          locatePhrase: "Our society places a high value on physical beauty.",
          steps: {
            step1: "圈定位词：<code>American society</code> + <code>first paragraph</code>。",
            step2: "第1段第1句写 <code>Our society places a high value on physical beauty</code>，紧接后面 <code>Americans</code> 点明就是美国社会。",
            step3: "后面花 $722 和 1/10 想长成明星全都是<strong>具体数字例子</strong>，证明第1句观点，直接略过！"
          },
          options: {
            A: { text: "It sees lots of personal income wasted on beauty products.", tag: "过度脑补", reason: "原文只说花722美元，没说个人收入被“浪费（wasted）”或具体买产品。" },
            B: { text: "It considers one's physical appearance very important.", tag: "同义替换命中", reason: "places a high value on = considers... very important；physical beauty = physical appearance。" },
            C: { text: "It places a high value on the physical fitness of stars.", tag: "原词拼凑坑", reason: "前半句一模一样照抄 places a high value on，后半句把“外表美”偷换成“明星的身体健康（fitness of stars）”！" },
            D: { text: "It expects every individual to look their very best.", tag: "绝对词 every", reason: "原文没有说期望“每一个人（every individual）”都要做到最好。" }
          }
        },
        {
          num: 47,
          typeTag: "跨段例子坑 + 态度正负",
          stem: "What happens when people strive to look better?",
          stemCn: "当人们努力让自己看起来更好看时会发生什么？",
          answer: "C",
          locatePara: "p2",
          locatePhrase: "excessive focus on physical appearance misses the soulful aspects",
          steps: {
            step1: "圈定位词：<code>strive to look better</code> + <code>What happens</code>（找坏结果，预判作者贬过度关注外表）。",
            step2: "第2段找到 <code>trying to look our best</code>（= strive to look better），后面紧跟 <code>but excessive focus... misses the soulful aspects...</code>。",
            step3: "抓住动词 <code>misses</code>（错过/忽视）+ <code>soulful aspects</code>（灵魂层面）。注意别被第4段好莱坞女明星的个人例子骗走！"
          },
          options: {
            A: { text: "They have to get prepared for resentment and bitter court battles.", tag: "跨段+以偏概全", reason: "这是第4段好莱坞女明星（starlets）的个别例子，不是第2段 people 普遍发生的事。" },
            B: { text: "They are better able to gain attention, love, and personal connection.", tag: "态度完全相反", reason: "第3段说我们“以为”能带来这些，但其实会 fail to attend to ourselves；B说成好事，态度相反。" },
            C: { text: "They may neglect to cultivate the inner qualities that matter more.", tag: "同义替换命中", reason: "neglect（忽视）= misses；inner qualities = soulful aspects（灵魂/内在层面）。" },
            D: { text: "They feel much of their precious time, energy and resources is wasted.", tag: "无中生有", reason: "第3段只说 spend far too much time...，没说“他们觉得被浪费了”。" }
          }
        },
        {
          num: 48,
          typeTag: "核心词汇（curse vs blessing）",
          stem: "What does the author say about outer beauty?",
          stemCn: "作者关于外在美说了什么？",
          answer: "D",
          locatePara: "p5",
          locatePhrase: "Outer beauty can be as much of a curse as a blessing.",
          steps: {
            step1: "圈定位词：<code>outer beauty</code>。",
            step2: "第5段第1句直接出现 <code>Outer beauty can be as much of a curse as a blessing.</code>",
            step3: "<strong>诚实提醒</strong>：这道题如果完全不认识 <code>curse</code>（诅咒）和 <code>blessing</code>（祝福），很容易被下一句 <code>develop a habit</code> 诱导选 B！记住这个固定搭配：<code>as much of a curse as a blessing</code> ＝ 祸福相依 / 利弊各半。"
          },
          options: {
            A: { text: "It may be inherited or cultivated.", tag: "无中生有", reason: "未提遗传（inherited）或培养外在美。" },
            B: { text: "It may lead to bad as well as good habits.", tag: "强干扰（偷换habit）", reason: "下一句虽然有 habit，但说的是“养成只顾外表不修内在的坏习惯”，根本没说“好习惯”！" },
            C: { text: "It may create connection or isolation.", tag: "无中生有", reason: "未提 isolation（孤立）。" },
            D: { text: "It may do as much harm as good.", tag: "精准同义替换", reason: "as much harm as good（弊与利一样多）＝ as much of a curse as a blessing。" }
          }
        },
        {
          num: 49,
          typeTag: "句首 While 杀两个干扰项",
          stem: "What brings about spiritual connection?",
          stemCn: "是什么带来了精神联结？",
          answer: "A",
          locatePara: "p6",
          locatePhrase: "it is the meeting of our inner worlds that creates the lasting intimacy and spiritual connection",
          steps: {
            step1: "圈定位词：<code>spiritual connection</code> + 问 <code>What</code>（找名词）。",
            step2: "第6段找到 <code>spiritual connection</code>，往前看谁 <code>creates</code>（带来/创造）了它。",
            step3: "本句句首有个 <code>While</code>（尽管）！所以逗号前 <code>initial attraction / physical chemistry</code> 全部直接排掉（正好干掉 B 和 C！）。逗号后强调句：<code>the meeting of our inner worlds</code>！"
          },
          options: {
            A: { text: "Meeting of minds.", tag: "精准同义替换", reason: "Meeting 一模一样，minds（心灵/思想）= inner worlds（内心世界）！" },
            B: { text: "Attraction at first sight.", tag: "句首 While 废话坑", reason: "initial attraction 在句首 While 后面，是转折前被否定的铺垫。" },
            C: { text: "Physical chemistry.", tag: "句首 While 废话坑", reason: "同上，physical chemistry 也在句首 While 的前半句里。" },
            D: { text: "Frequent interaction.", tag: "无中生有", reason: "本段未提频繁互动。" }
          }
        },
        {
          num: 50,
          typeTag: "转折+结尾词 Eventually + 时态匹配",
          stem: "What happens when we take the path toward cultivating inner beauty?",
          stemCn: "当我们踏上培养内在美的道路时会发生什么？",
          answer: "C",
          locatePara: "p7",
          locatePhrase: "Eventually we'll find those compatible souls who appreciate us as we are.",
          steps: {
            step1: "圈定位词：<code>path toward cultivating inner beauty</code>。",
            step2: "最后一段第1句原词重现。中间又是 <code>But... simple is not always easy</code>（转折）+ <code>Not everyone...</code> + <code>But if they don't...</code>。",
            step3: "看到结尾信号词 <code>Eventually</code>（最终）直接锁定末句：<code>we'll find those compatible souls who appreciate us as we are</code>。注意原文用的是 <strong>will（将会）</strong>，优先看含 <code>will</code> 且态度正面的选项！"
          },
          options: {
            A: { text: "We may find a route toward other people's souls.", tag: "may弱于will+偷换", reason: "不是去往“别人的灵魂”，是遇到欣赏真实的我们的人；且原文是 will 不是 may。" },
            B: { text: "We may be appreciated more by people around us.", tag: "与原文相反", reason: "原文明确说了 Not everyone will see us and appreciate us，不是被周围人更多欣赏。" },
            C: { text: "We will meet people who value us for who we are.", tag: "时态+核心句全对", reason: "will meet = we'll find；value us for who we are = appreciate us as we are！" },
            D: { text: "We will be discouraged from revealing our true selves.", tag: "态度完全相反", reason: "discouraged（泄气）为负向，违背作者鼓励做真实的自己的价值观。" }
          }
        }
      ],
      vocab: [
        { en: "soulful aspects = inner qualities", zh: "灵魂层面 / 内在品质" },
        { en: "as much of a curse as a blessing", zh: "祸福相依 / 利弊相当" },
        { en: "meeting of minds = meeting of inner worlds", zh: "心灵相通 / 内心相遇" },
        { en: "eventually", zh: "最终（末段出答案高发词）" },
        { en: "discouraged (dis-前缀)", zh: "泄气的（负向情感）" }
      ]
    },

    // =========================================================
    // 6. 2025.06 Set 3 Passage 2: 植物肉
    // =========================================================
    {
      id: "2506_s3_p2",
      tag: "25.06 第3套 · P2",
      title: "植物肉/素食肉风潮（例证反推长难句 + 更低≠正常）",
      meta: "题号 51–55 · 核心考点：数据猜增减 / 例子证明前句 / 更低≠维持正常",
      strategyBanner: "53题是“例证思维降维打击长难句”的神级示范：就算看不懂 cracked the code，只要往前瞄一句“素食者不在乎像肉的食物”，就知道例子里的植物肉一定“像肉”！",
      paragraphs: [
        {
          id: "p1",
          text: "Plant-based meats are coming soon to a dinner table near you, but do they deserve a spot on your plate? If you tried a vegetable burger years ago and dismissed it as rubbery and flavorless, it's a good time to give meatless meat another chance. Newer varieties imitate the look, flavor, and texture of meat. Analysts don't expect the meat-free movement to slow anytime soon; a 2021 report predicts the market will skyrocket to $74 billion by 2030—a 957 percent surge.",
          zh: "植物肉即将走上你的餐桌，但它们值得占有一席之地吗？现在是再给它们一次机会的好时机。报告预测到2030年市场将飙升至740亿美元——增长957%。",
          marks: [
            { phrase: "but", type: "contrast" },
            { phrase: "do they deserve a spot on your plate?", type: "attitude" },
            { phrase: "If you tried a vegetable burger years ago and dismissed it as rubbery and flavorless,", type: "noise" },
            { phrase: "good time", type: "attitude" },
            { phrase: "Newer varieties", type: "contrast" },
            { phrase: "Analysts don't expect the meat-free movement to slow anytime soon;", type: "noise" },
            { phrase: "will skyrocket to $74 billion by 2030—a 957 percent surge", type: "match" }
          ]
        },
        {
          id: "p2",
          text: "Plant-based meats are no longer just for vegetarians. Companies such as Impossible Foods and Beyond Meat—the current superstars of the alternative protein sector—are pursuing consumers who enjoy meat but want to reduce their meat consumption for animal rights, health, or environmental reasons. So far, it's a winning strategy: More than nine out of ten consumers who buy Beyond Burger and Impossible Foods products also eat meat.",
          zh: "植物肉不再只针对素食者。购买 Beyond Burger 和 Impossible Foods 产品的消费者中，超过十分之九的人也吃肉。",
          marks: [
            { phrase: "Plant-based meats are no longer just for vegetarians.", type: "attitude" },
            { phrase: "Companies such as Impossible Foods and Beyond Meat—the current superstars of the alternative protein sector—are pursuing consumers who enjoy meat but want to reduce their meat consumption for animal rights, health, or environmental reasons.", type: "noise" },
            { phrase: "More than nine out of ten consumers who buy Beyond Burger and Impossible Foods products", type: "target" },
            { phrase: "also eat meat", type: "match" }
          ]
        },
        {
          id: "p3",
          text: "Many vegetarians don't actually care for food that resembles meat. When reporter Joan Solsman, a longtime vegetarian, tried a dish from Impossible Foods, she felt so sick that she couldn't finish it. \"Maybe the best sign that Impossible Foods has cracked the code to realistic fake meat is that I couldn't stand to take another bite,\" she wrote.",
          zh: "许多素食者其实并不喜欢像肉的食物。长期吃素的记者琼·索尔斯曼试吃后觉得太恶心以至于吃不完，并写道这或许是其破解了逼真假肉密码的最佳标志。",
          marks: [
            { phrase: "Many vegetarians don't actually care for food that resembles meat.", type: "match" },
            { phrase: "Joan Solsman", type: "target" },
            { phrase: "Impossible Foods", type: "target" },
            { phrase: "she felt so sick that she couldn't finish it. \"Maybe the best sign that Impossible Foods has cracked the code to realistic fake meat is that I couldn't stand to take another bite,\" she wrote.", type: "noise" }
          ]
        },
        {
          id: "p4",
          text: "Meatless meats are generally a healthier choice than beef because they are cholesterol-free, plus they're a good source of vitamins, minerals, protein, and fiber.",
          zh: "素肉通常比牛肉更健康，因为不含胆固醇且富含维生素、矿物质、蛋白质和膳食纤维。",
          marks: [
            { phrase: "Meatless meats are generally a healthier choice than beef because they are cholesterol-free, plus they're a good source of vitamins, minerals, protein, and fiber.", type: "noise" }
          ]
        },
        {
          id: "p5",
          text: "If meatless meat can help you stick to a plant-based diet, that in itself can lead to better health. Not only has red meat been linked to cancer, but studies show that people who ditch meat have lower blood pressure, lower average blood sugar, and lower cholesterol levels.",
          zh: "坚持植物性饮食本身就能带来更健康的状态。不仅红肉与癌症有关，而且研究显示不吃肉的人血压、平均血糖和胆固醇水平更低。",
          marks: [
            { phrase: "a plant-based diet", type: "target" },
            { phrase: "lead to better health", type: "target" },
            { phrase: "red meat been linked to cancer", type: "match" },
            { phrase: "ditch meat", type: "attitude" },
            { phrase: "lower blood pressure, lower average blood sugar, and lower cholesterol levels", type: "match" }
          ]
        },
        {
          id: "p6",
          text: "However, just because it's plant-based doesn't mean it's health food. Most imitation meats are highly processed and contain high amounts of sodium compared to traditional beef. These new generations of alternate meat get all the attention, but don't forget about whole grains and vegetables. Beans are an especially excellent protein substitute. They're nutritious, inexpensive, and far more sustainable than any of the processed meatless substitutes on the market today.",
          zh: "然而，植物基不等于健康食品，大多数人造肉高度加工且钠含量高。这些新一代替代肉备受关注，但别忘了全谷物和蔬菜。",
          marks: [
            { phrase: "However", type: "contrast" },
            { phrase: "just because it's plant-based doesn't mean it's health food. Most imitation meats are highly processed and contain high amounts of sodium compared to traditional beef. These new generations of alternate meat get all the attention,", type: "noise" },
            { phrase: "but", type: "contrast" },
            { phrase: "don't forget about", type: "attitude" },
            { phrase: "whole grains and vegetables", type: "match" },
            { phrase: "inexpensive", type: "attitude" }
          ]
        }
      ],
      questions: [
        {
          num: 51,
          typeTag: "正负态度猜词（957%必是暴涨）",
          stem: "What can we expect of plant-based meats?",
          stemCn: "我们对植物肉可以期待什么？",
          answer: "C",
          locatePara: "p1",
          locatePhrase: "a 2021 report predicts the market will skyrocket to $74 billion by 2030—a 957 percent surge",
          steps: {
            step1: "圈定位词：<code>expect</code> + <code>plant-based meats</code>。",
            step2: "第1段先看到 <code>don't expect...</code>（不期待的跳过），接着看 <code>predicts the market will skyrocket to $74 billion... 957 percent surge</code>。",
            step3: "就算不认识 <code>skyrocket</code> 和 <code>surge</code>，前面“自问自答”一直在夸 <code>good time</code>（好态度），后面又给 740亿 和 957%，只可能是<strong>暴涨</strong>，不会是暴跌！市场暴涨＝消费量暴涨。"
          },
          options: {
            A: { text: "An increasing interest in their analyses.", tag: "偷换对象", reason: "原文写的是 Analysts（分析师），不是对“分析（analyses）”的兴趣增加。" },
            B: { text: "An enormous effort in their promotion.", tag: "无中生有", reason: "未提推广方面的巨大努力。" },
            C: { text: "A huge boost in their consumption.", tag: "态度+数字推理命中", reason: "huge boost（大增）= skyrocket / 957% surge；消费对应市场与吃。" },
            D: { text: "A noticeable surge in their varieties.", tag: "偷换对象", reason: "虽然有 surge，但原文大涨的是 market（市场/消费），不是 varieties（种类）。" }
          }
        },
        {
          num: 52,
          typeTag: "双条件精准定位（别提前停）",
          stem: "What do we learn about consumers buying Beyond Burger and Impossible Foods products?",
          stemCn: "关于购买 Beyond Burger 和 Impossible Foods 产品的消费者，我们了解到什么？",
          answer: "A",
          locatePara: "p2",
          locatePhrase: "More than nine out of ten consumers who buy Beyond Burger and Impossible Foods products also eat meat.",
          steps: {
            step1: "圈定位词：必须同时满足 <code>consumers buying</code> + <code>Beyond Burger</code> + <code>Impossible Foods</code>。",
            step2: "第2段第2句虽然出现了 <code>Impossible Foods and Beyond Meat</code>，但还没出现 <code>Beyond Burger</code> 和 <code>consumers buying</code>！忍住别停，继续往后看到最后一句：原词全部凑齐！",
            step3: "初中数学秒杀：<code>More than nine out of ten</code>（10个里超过9个＝90%+）<code>also eat meat</code>（也吃肉）！"
          },
          options: {
            A: { text: "They are mostly non-vegetarians.", tag: "数量+否定前缀命中", reason: "mostly（90%+）；non-vegetarians（非素食者，non-否定前缀）= also eat meat！" },
            B: { text: "They are mostly animal-rights advocates.", tag: "前句干扰（错位）", reason: "animal rights 藏在前一句里，且只是三个并列原因之一，不是“大多数买家”。" },
            C: { text: "Most of them refrain from eating meat for health reasons.", tag: "逻辑反了", reason: "原文明确说超过90%的人“也吃肉（also eat meat）”，不是不吃肉。" },
            D: { text: "Most of them eat meatless meat to protect the environment.", tag: "前句干扰", reason: "同 B，环境只是前句提到的三个可能原因之一，不是 mostly。" }
          }
        },
        {
          num: 53,
          typeTag: "例证思维秒杀长难句",
          stem: "What can we conclude about Impossible Foods' products from Joan Solsman's remark?",
          stemCn: "从琼·索尔斯曼的评价中，关于 Impossible Foods 的产品我们能得出什么结论？",
          answer: "B",
          locatePara: "p3",
          locatePhrase: "Many vegetarians don't actually care for food that resembles meat.",
          steps: {
            step1: "圈定位词：<code>Impossible Foods</code> + 人名 <code>Joan Solsman</code>。",
            step2: "第3段第2句出现记者 Joan Solsman 试吃后觉得恶心吃不下一口，最后一句 <code>cracked the code to realistic fake meat</code> 如果读不懂怎么办？",
            step3: "<strong>用逻辑！</strong>文章突然插进一个具体人物的个人经历，必定是个<strong>例子</strong>！例子是用来证明它<strong>前面那句观点句</strong>的。往前看第1句：<code>Many vegetarians don't actually care for food that resembles meat</code> → 既然用她讨厌吃这事当例子，说明这个产品就是“极像肉的食物”！"
          },
          options: {
            A: { text: "They more often appeal to meat-eaters.", tag: "偏离该例焦点", reason: "虽然第2段说过吸引吃肉的人，但 Joan 的评论重点在它逼真到让素食者反胃。" },
            B: { text: "They very much resemble animal meat.", tag: "观点+例子直接命中", reason: "resemble animal meat 直接对应前句观点 food that resembles meat 和本句 realistic fake meat！" },
            C: { text: "Some have become its signature dishes.", tag: "无中生有", reason: "原文未提招牌菜（signature dishes）。" },
            D: { text: "Most of them are sold as true fake meat.", tag: "无中生有", reason: "未提大部分产品作为“真假肉”出售。" }
          }
        },
        {
          num: 54,
          typeTag: "绝对词排错 + 更低≠正常",
          stem: "Why can the habit of eating a plant-based diet lead to better health?",
          stemCn: "为什么坚持植物性饮食习惯能带来更健康的状态？",
          answer: "D",
          locatePara: "p5",
          locatePhrase: "people who ditch meat have lower blood pressure, lower average blood sugar, and lower cholesterol levels",
          steps: {
            step1: "圈定位词：<code>plant-based diet</code> + <code>better health</code> + <code>Why</code>。",
            step2: "第4段是 meatless meats，不是 plant-based diet；第5段第1句原词重现，第2句解释原因：1.红肉关联癌症；2.舍弃肉（<code>ditch meat</code>）的人血压、血糖、胆固醇更低。",
            step3: "这题最难在 C 和 D 二选一！千万记住：原文写的是 <code>lower</code>（<strong>更低</strong>），不能偷换成 C 里的 <code>normal</code>（<strong>维持正常</strong>）！血压从180降到160叫更低，不叫正常！"
          },
          options: {
            A: { text: "It frees people from any known link to cancer.", tag: "极端词 any", reason: "太绝对！吃素就能“摆脱任何已知癌症风险”违背科学。" },
            B: { text: "It provides all the nutrients for staying healthy.", tag: "极端词 all", reason: "出现绝对词 all，原文未说提供“所有”营养。" },
            C: { text: "It helps maintain normal blood pressure and blood sugar.", tag: "更低≠维持正常（大坑）", reason: "原文只说 lower（更低），没说“维持正常（maintain normal）”。" },
            D: { text: "It reduces various health risks posed by meat consumption.", tag: "稳妥概括命中", reason: "减少红肉癌症风险 + 降低血压/血糖/胆固醇 ＝ 降低吃肉带来的多种健康风险。" }
          }
        },
        {
          num: 55,
          typeTag: "末段转折 + 祈使句",
          stem: "What does the author recommend we eat at the end of the passage?",
          stemCn: "文章最后作者建议我们吃什么？",
          answer: "A",
          locatePara: "p6",
          locatePhrase: "but don't forget about whole grains and vegetables",
          steps: {
            step1: "圈定位词：<code>author recommend</code> + <code>end of the passage</code>。",
            step2: "看最后一段后半截：<code>These new generations of alternate meat get all the attention, but don't forget about whole grains and vegetables.</code>",
            step3: "抓两大信号：转折词 <code>but</code> ＋ 祈使句 <code>don't forget about...</code>（不要忘了全谷物和蔬菜，加上后面的豆类 Beans）！作者明显站天然食物，踩高度加工的替代肉！"
          },
          options: {
            A: { text: "Naturally produced foods.", tag: "态度+祈使句命中", reason: "whole grains, vegetables, beans（全谷物、蔬菜、豆类）全属于天然生长的食物！" },
            B: { text: "Processed protein substitutes.", tag: "被最后一句否定", reason: "末句明确说 Beans 比 processed meatless substitutes 便宜且可持续得多。" },
            C: { text: "Red meats like traditional beef.", tag: "全文否定对象", reason: "前文刚说红肉致癌，作者推荐蔬菜不是推荐牛肉。" },
            D: { text: "New generations of alternate meat.", tag: "but 前面废话", reason: "在 but 前面（get all the attention），是作者要反转踩一脚的对象。" }
          }
        }
      ],
      vocab: [
        { en: "non-vegetarian", zh: "非素食者（non-表否定）" },
        { en: "resemble", zh: "与……相似" },
        { en: "ditch", zh: "抛弃 / 舍弃" },
        { en: "skyrocket / surge = boost", zh: "暴涨 / 激增" },
        { en: "lower ≠ normal", zh: "更低 不等于 维持正常" }
      ]
    },

    // =========================================================
    // 7. 2025.12 Set 3 Passage 1: 米其林三星纯素餐厅
    // =========================================================
    {
      id: "2512_s3_p1",
      tag: "25.12 第3套 · P1",
      title: "米其林三星纯素餐厅（词性偷换坑 + 夹逼定界）",
      meta: "题号 46–50 · 核心考点：establishment≠establish / 夹逼定位 / 问谁找谁",
      strategyBanner: "这篇46题非常“狗”：原文的隐含条件“米其林三星＝最高奖”被藏到了倒数第二段，同时放了个超像原文的 D 选项（动词建立 vs 名词建筑）等你踩！",
      paragraphs: [
        {
          id: "p1",
          text: "New York's Eleven Madison Park has become the first vegan restaurant to be awarded three Michelin stars.",
          zh: "纽约的麦迪逊公园11号餐厅成为首家获得米其林三星的素食餐厅。",
          marks: [
            { phrase: "New York's Eleven Madison Park", type: "target" },
            { phrase: "the first vegan restaurant to be awarded three Michelin stars", type: "match" }
          ]
        },
        {
          id: "p2",
          text: "The fine dining establishment received its first three-star Michelin rating in 2011 when the menu was famed for its fancy animal-based dishes.",
          zh: "这家高级餐厅于2011年首次获得米其林三星评级，当时其菜单以精致的动物源菜品闻名。",
          marks: [
            { phrase: "The fine dining establishment", type: "target" },
            { phrase: "in 2011", type: "noise" },
            { phrase: "animal-based dishes", type: "noise" }
          ]
        },
        {
          id: "p3",
          text: "However, last year, the restaurant's co-owner and famous chef, Daniel Humm, made the bold decision to remove meat from the menu, citing our unsustainable food system. While cow milk is still served for tea and coffee, the menu is almost 100 percent vegan.",
          zh: "然而去年，主厨丹尼尔·胡姆做出大胆决定，将肉类从菜单中移除，理由是我们不可持续的食物体系。",
          marks: [
            { phrase: "However", type: "contrast" },
            { phrase: "Daniel Humm", type: "target" },
            { phrase: "remove meat from the menu", type: "target" },
            { phrase: "citing our unsustainable food system", type: "match" },
            { phrase: "While cow milk is still served for tea and coffee, the menu is almost 100 percent vegan.", type: "noise" }
          ]
        },
        {
          id: "p4",
          text: "At the time, Humm acknowledged the move was risky, admitting that it wasn't clear if guests would come, but called the gamble \"a risk worth taking.\"",
          zh: "当时胡姆承认这一举措有风险，不确定顾客是否会来，但称这场豪赌“值得一试”。",
          marks: [
            { phrase: "Humm", type: "target" },
            { phrase: "the move", type: "target" },
            { phrase: "was risky, admitting that it wasn't clear if guests would come,", type: "attitude" },
            { phrase: "but", type: "contrast" },
            { phrase: "a risk worth taking", type: "match" }
          ]
        },
        {
          id: "p5",
          text: "\"In view of the climate crisis, I didn't want to open the same restaurant,\" Humm told the Financial Times in an interview. \"If we can show the possibilities of eating plant-based food in this setting, it can open a lot of doors\" for others to follow.",
          zh: "“鉴于气候危机，我不想再开一模一样的餐厅，”胡姆表示，“如果能展示植物饮食的可能性，就能为同行打开许多大门。”",
          marks: [
            { phrase: "\"In view of the climate crisis, I didn't want to open the same restaurant,\" Humm told the Financial Times in an interview. \"If we can show the possibilities of eating plant-based food in this setting, it can open a lot of doors\" for others to follow.", type: "noise" }
          ]
        },
        {
          id: "p6",
          text: "Now, this impressive new accomplishment validates Eleven Madison Park's decision to take meat off the menu and embrace plant-based foods, with Michelin's 2022 New York guide branding it a \"bold vision of luxury dining.\"",
          zh: "如今，这一新成就印证了其去肉决策，米其林2022年纽约指南将其称为“奢华餐饮的大胆愿景”。",
          marks: [
            { phrase: "Now, this impressive new accomplishment validates Eleven Madison Park's decision to take meat off the menu and embrace plant-based foods,", type: "noise" },
            { phrase: "Michelin's 2022 New York guide", type: "target" },
            { phrase: "bold vision", type: "match" }
          ]
        },
        {
          id: "p7",
          text: "\"We took the jump to transform Eleven Madison Park into a plant-based fine dining restaurant knowing in our hearts this is what we believed in,\" stated Humm on Instagram. \"Last night, we were honored to be awarded three Michelin stars for the 11th year in a row. I am so grateful to the team members who contributed through its nearly 25-year history. We are also grateful to our guests and partners who believed in our vision and encouraged us to push harder.\"",
          zh: "胡姆在Instagram表示：连续第11年获米其林三星，感谢近25年来付出的团队和顾客。",
          marks: [
            { phrase: "\"We took the jump to transform Eleven Madison Park into a plant-based fine dining restaurant knowing in our hearts this is what we believed in,\" stated Humm on Instagram. \"Last night, we were honored to be awarded three Michelin stars for the 11th year in a row. I am so grateful to the team members who contributed through its nearly 25-year history. We are also grateful to our guests and partners who believed in our vision and encouraged us to push harder.\"", type: "noise" }
          ]
        },
        {
          id: "p8",
          text: "Three Michelin stars is the highest award, given to chefs who are at the peak of their profession. \"Their cooking is elevated to an art form and some of their dishes are destined to become classics,\" reads Michelin's website, in a clear nod to plant-based foods' growing significance in the culinary world.",
          zh: "米其林三星是最高奖项。米其林官网写道“他们的烹饪升华为艺术形式”，这显然是对植物基食品在烹饪界日益重要性的明确认可。",
          marks: [
            { phrase: "Three Michelin stars is the highest award", type: "match" },
            { phrase: "given to chefs who are at the peak of their profession. \"Their cooking is elevated to an art form and some of their dishes are destined to become classics,\" reads Michelin's website,", type: "noise" },
            { phrase: "in a clear nod to plant-based foods' growing significance in the culinary world", type: "match" }
          ]
        },
        {
          id: "p9",
          text: "\"I think luxury companies have a real role to play and a responsibility,\" says Humm. \"The more creative we are, the more beautiful and delicious our future will be.\"",
          zh: "“我认为奢侈品牌确实有责任和作用，”胡姆说，“我们越有创造力，未来就越美味。”",
          marks: [
            { phrase: "\"I think luxury companies have a real role to play and a responsibility,\" says Humm. \"The more creative we are, the more beautiful and delicious our future will be.\"", type: "noise" }
          ]
        }
      ],
      questions: [
        {
          num: 46,
          typeTag: "跨段条件 + 词性偷换坑",
          stem: "What do we learn about New York's Eleven Madison Park?",
          stemCn: "关于纽约的麦迪逊公园11号餐厅，我们了解到什么？",
          answer: "A",
          locatePara: "p1",
          locatePhrase: "the first vegan restaurant to be awarded three Michelin stars",
          steps: {
            step1: "圈定位词：<code>New York's Eleven Madison Park</code>。",
            step2: "第1段直接给：<code>first vegan restaurant to be awarded three Michelin stars</code>。第2段补充 <code>received its first three-star Michelin rating in 2011</code>。",
            step3: "做这题时先对 A 里的 <code>highest</code> 打个问号（三星＝最高吗？），先排掉确定错的 B、C、D，等后面做到第8段看到 <code>Three Michelin stars is the highest award</code> 就100%回验选 A！"
          },
          options: {
            A: { text: "It is the first vegan restaurant to receive the highest Michelin rating.", tag: "第8段回验命中", reason: "first vegan restaurant 一模一样；highest Michelin rating 在第8段证实就是 three Michelin stars！" },
            B: { text: "It is the first restaurant in the city to remove meat from its menu.", tag: "偷换修饰范围", reason: "原文只说第一个获三星的素食餐厅，没说“全纽约第一个去掉肉的餐厅”。" },
            C: { text: "It was famed throughout the U.S. for its fancy regional dishes.", tag: "偷换名词", reason: "第2段原文是 animal-based dishes（动物菜），不是 regional dishes（地方菜）。" },
            D: { text: "It was established as a three-star Michelin restaurant in 2011.", tag: "词性偷换大坑", reason: "原文 dining establishment 是名词“餐厅”（且它有近25年历史），选项偷换成动词 was established as... in 2011（2011年建店就是三星）！" }
          }
        },
        {
          num: 47,
          typeTag: "夹逼定界 + un-去否定",
          stem: "Why did Daniel Humm decide to remove meat from the menu of his restaurant?",
          stemCn: "丹尼尔·胡姆为什么决定把肉类从菜单中移除？",
          answer: "B",
          locatePara: "p3",
          locatePhrase: "citing our unsustainable food system",
          steps: {
            step1: "圈定位词：<code>Daniel Humm</code> + <code>remove meat from the menu</code> + <code>Why</code>。",
            step2: "第3段找到 <code>remove meat from the menu</code>，后面只剩半句 <code>citing our unsustainable food system</code>（citing 不认识怎么办？）。",
            step3: "<strong>用48题夹逼定界！</strong>下一段第1句就是48题的 <code>move</code>，说明47题答案100%就在第3段！这句只有 <code>unsustainable food system</code>，选B时把前缀 <code>un-</code> 去掉（不可持续→促进可持续）！"
          },
          options: {
            A: { text: "To encourage more customers to be vegan.", tag: "脑补目的", reason: "第3段没说为了鼓励顾客当素食者。" },
            B: { text: "To contribute to a sustainable food system.", tag: "夹逼定位+前缀转换", reason: "对应 citing our unsustainable food system：现行肉食体系不可持续，所以去肉是为了促进可持续（sustainable）！" },
            C: { text: "To show the appeal of a plant-based menu.", tag: "无中生有", reason: "第3段未提展示吸引力。" },
            D: { text: "To strive for the three-star Michelin rating.", tag: "违背价值观+错位", reason: "早在2011年就已经是米其林三星了，不是为了拿奖才去掉肉。" }
          }
        },
        {
          num: 48,
          typeTag: "转折态度 + 乱加形容词坑",
          stem: "What did Daniel Humm think of his move to a meat-free menu?",
          stemCn: "丹尼尔·胡姆如何看待自己转向无肉菜单的举措？",
          answer: "A",
          locatePara: "p4",
          locatePhrase: "but called the gamble \"a risk worth taking.\"",
          steps: {
            step1: "圈定位词：<code>Daniel Humm think of</code> + <code>his move</code>（找他本人的观点态度）。",
            step2: "第4段出现 <code>Humm acknowledged the move was risky, admitting that it wasn't clear if guests would come, but called the gamble \"a risk worth taking.\"</code>",
            step3: "看结构：<code>but</code> 前面是负向（risky / wasn't clear），<code>but</code> 后面必然往正向转（<code>worth taking</code> 值得去做）！"
          },
          options: {
            A: { text: "It was a worthwhile effort even though he was unsure of its success.", tag: "正负双态全命中", reason: "worthwhile = worth taking；unsure of its success = wasn't clear if guests would come！" },
            B: { text: "It would set a model for many more restaurants to follow.", tag: "跨段", reason: "这是下一段他接受金融时报采访时说的话，且语气是假设（If we can...）。" },
            C: { text: "It was a mad gamble few chefs in the fine dining world would risk taking.", tag: "乱加负面形容词+相反", reason: "原文有 gamble，但选项乱加了负面形容词 mad（疯狂的），且把“值得冒的险”偷换成“几乎没人敢冒”。" },
            D: { text: "It would prove a right step to take in today's catering business.", tag: "无中生有", reason: "第4段未评价整个餐饮业（catering business）。" }
          }
        },
        {
          num: 49,
          typeTag: "问谁找谁 + 词根拆解",
          stem: "What does Michelin's 2022 New York guide say about Eleven Madison Park's decision?",
          stemCn: "米其林2022年纽约指南如何评价其决定？",
          answer: "C",
          locatePara: "p6",
          locatePhrase: "with Michelin's 2022 New York guide branding it a \"bold vision of luxury dining.\"",
          steps: {
            step1: "圈定位词：<code>Michelin's 2022 New York guide</code>（数字2022一眼定位！必须找这个指南说了啥，不能找别人说的！）。",
            step2: "第6段找到 2022 New York guide，紧跟单引号评价：<code>bold vision of luxury dining</code>。",
            step3: "词根拆词：<code>vision</code>（看 <code>visit</code>，就是“视野/视角”），选项 <code>foresight</code>（<code>fore-</code> 提前 + <code>sight</code> 看 ＝ 远见）！<code>bold</code>（大胆）＝ <code>daring</code>（<code>dare</code> 敢）！"
          },
          options: {
            A: { text: "It elevates the restaurant's cooking to an art form.", tag: "张冠李戴（不同出处）", reason: "elevated to an art form 是第8段米其林官网说的，不是 2022 New York guide 说的。" },
            B: { text: "It proves the validity of ratings awarded by Michelin.", tag: "主宾颠倒", reason: "原文说成就印证了餐厅的决定，不是证明米其林评级的有效性。" },
            C: { text: "It shows a daring foresight regarding future fine dining.", tag: "词根同义替换", reason: "daring（= bold）+ foresight（= vision）+ fine dining（= luxury dining）！" },
            D: { text: "It is an effort to transform the restaurant into a luxury one.", tag: "时间逻辑错", reason: "这家餐厅本来就是顶级奢华餐厅，不是转型成奢华餐厅，是转型成素食。" }
          }
        },
        {
          num: 50,
          typeTag: "对象防坑（奖项≠主厨本人）",
          stem: "What does the awarding of three Michelin stars to Eleven Madison Park indicate?",
          stemCn: "授予麦迪逊公园11号餐厅米其林三星表明了什么？",
          answer: "D",
          locatePara: "p8",
          locatePhrase: "in a clear nod to plant-based foods' growing significance in the culinary world",
          steps: {
            step1: "圈定位词：主体是 <code>awarding of three Michelin stars</code>（这个奖项表明了什么）。",
            step2: "定位第8段讲这个三星奖项：最后出现 <code>in a clear nod to plant-based foods' growing significance in the culinary world</code>。",
            step3: "警惕最后一段 Humm 说的话（<code>luxury companies have a real role to play and a responsibility</code>）——那是他个人说的，不是“奖项表明的”，专用来坑 B 选项！"
          },
          options: {
            A: { text: "An optimistic vision of vegan foods becoming mainstream.", tag: "无中生有", reason: "第8段未提素食成为“主流（mainstream）”。" },
            B: { text: "A greater responsibility for the culinary world to undertake.", tag: "对象错（人≠奖）", reason: "responsibility 是第9段主厨 Humm 自己说的，不是奖项本身表明的意义！" },
            C: { text: "A strong incentive for more restaurants to offer healthier foods to their customers.", tag: "偷换主题词", reason: "这篇文章讨论素食与环保/植物基，第8段没提“更健康（healthier）”。" },
            D: { text: "An explicit recognition of the rising importance of restaurants serving vegan food.", tag: "精准同义替换", reason: "explicit recognition（明确认可）= clear nod；rising importance = growing significance；vegan food = plant-based foods！" }
          }
        }
      ],
      vocab: [
        { en: "establishment (名词) ≠ establish (动词)", zh: "机构/餐厅 ≠ 建立" },
        { en: "bold vision = daring foresight", zh: "大胆的远见（vis-/sight均表看）" },
        { en: "clear nod to = explicit recognition of", zh: "明确认可 / 点头赞许" },
        { en: "growing significance = rising importance", zh: "日益增长的重要性" },
        { en: "unsustainable → sustainable", zh: "不可持续 → 可持续（去un-）" }
      ]
    },

    // =========================================================
    // 8. 2025.12 Set 3 Passage 2: 基因检测
    // =========================================================
    {
      id: "2512_s3_p2",
      tag: "25.12 第3套 · P2",
      title: "基因检测与DNA预测（词根拆词 + 句首While + 否定前缀）",
      meta: "题号 51–55 · 核心考点：并列排比干扰 / claim存疑+句首While / non-前缀",
      strategyBanner: "这篇非常典型：52题用“并列排比”坑你，53题用“claim + 句首While”，54题考“foretell = predict / interact = play together”，55题靠 non- 前缀秒杀！",
      paragraphs: [
        {
          id: "p1",
          text: "With genetic testing becoming increasingly popular, many people are left wondering exactly how accurate it is. Whether you are taking a DNA test to build your extended DNA family tree, or want precise information on inborn health conditions, it is important to understand how accurate genetic tests are, and what information we can rely upon.",
          zh: "随着基因检测普及，很多人想知道它到底有多准。了解基因检测的准确性以及我们可以信赖哪些信息至关重要。",
          marks: [
            { phrase: "With genetic testing becoming increasingly popular, many people are left wondering exactly how accurate it is. Whether you are taking a DNA test to build your extended DNA family tree, or want precise information on inborn health conditions,", type: "noise" },
            { phrase: "it is important", type: "attitude" },
            { phrase: "to understand how accurate genetic tests are", type: "match" }
          ]
        },
        {
          id: "p2",
          text: "How accurate DNA tests are relies greatly upon the kind of test being taken, on the specific question you ask, and on how complex the genetics behind a trait is. For example, tests for traits that depend on a single gene provide much more reliable results, because you can see whether a disease-causing trait is present.",
          zh: "DNA检测的准确性取决于检测类型、具体问题和特征背后的基因复杂度。例如，取决于单个基因的特征检测能提供可靠得多的结果。",
          marks: [
            { phrase: "the kind of test", type: "target" },
            { phrase: "on the specific question you ask, and on how complex the genetics behind a trait is.", type: "noise" },
            { phrase: "tests for traits that depend on a single gene", type: "match" },
            { phrase: "reliable", type: "target" },
            { phrase: "because you can see whether a disease-causing trait is present.", type: "noise" }
          ]
        },
        {
          id: "p3",
          text: "Ancestry tests claim to reveal our genetic identities. But saying you are 30 percent East Asian or American hardly reflects your real ancestry.",
          zh: "血统检测声称能揭示基因身份，但说你是30%东亚人几乎无法反映真实祖先。",
          marks: [
            { phrase: "Ancestry tests claim to reveal our genetic identities. But saying you are 30 percent East Asian or American hardly reflects your real ancestry.", type: "noise" }
          ]
        },
        {
          id: "p4",
          text: "What about using DNA tests to discover distant family members? There are tools to compare one's DNA with others' to find distant relatives based on their genetic identification. These kinds of applications are generally accurate. It's relatively easy to tell whether two DNA samples belong to close relatives. With distant relatives, results become hazier.",
          zh: "用DNA检测寻找远亲通常较准确，但相比近亲，远亲结果会更模糊。",
          marks: [
            { phrase: "What about using DNA tests to discover distant family members? There are tools to compare one's DNA with others' to find distant relatives based on their genetic identification. These kinds of applications are generally accurate. It's relatively easy to tell whether two DNA samples belong to close relatives. With distant relatives, results become hazier.", type: "noise" }
          ]
        },
        {
          id: "p5",
          text: "Genetic health tests claim to be able to detect certain hereditary diseases, or other health conditions. While certain rare diseases can be easily identified, most potential health conditions cannot be identified by genetic testing alone. The large majority of our traits and diseases also depend upon non-genetic factors, such as lifestyle, the environment, and many others.",
          zh: "基因健康检测声称能查出某些遗传病。尽管某些罕见病容易识别，但大多数潜在健康状况无法仅靠基因检测识别。",
          marks: [
            { phrase: "Genetic health tests", type: "target" },
            { phrase: "claim to", type: "attitude" },
            { phrase: "While", type: "contrast" },
            { phrase: "certain rare diseases can be easily identified,", type: "noise" },
            { phrase: "most potential health conditions cannot be identified by genetic testing alone", type: "match" },
            { phrase: "The large majority of our traits and diseases also depend upon non-genetic factors, such as lifestyle, the environment, and many others.", type: "noise" }
          ]
        },
        {
          id: "p6",
          text: "Genetic tests for multi-factorial traits are often very tricky to interpret. Height, for example, depends on hundreds of genes, each contributing a little to the outcome, together with a bunch of environmental factors. A test can look at many genes at once, but it's difficult to predict how they will play together. Then you should also account for non-genetic factors that are not written in the DNA.",
          zh: "多因素特征的基因检测很难解读。以身高为例，测试可以同时查看许多基因，但很难预测它们如何共同发挥作用。",
          marks: [
            { phrase: "Genetic tests for multi-factorial traits", type: "target" },
            { phrase: "Height, for example, depends on hundreds of genes, each contributing a little to the outcome, together with a bunch of environmental factors.", type: "noise" },
            { phrase: "but", type: "contrast" },
            { phrase: "it's difficult", type: "attitude" },
            { phrase: "to predict how they will play together", type: "match" }
          ]
        },
        {
          id: "p7",
          text: "Tests that offer to find your perfect romantic match and those claiming to predict personality or talents based on your DNA are pure nonsense. At the moment, the scientific bases for these applications are non-existent or incredibly weak.",
          zh: "声称能基于DNA预测性格或天赋、寻找完美伴侣的检测纯属无稽之谈。目前，这些应用的科学依据不存在或极其薄弱。",
          marks: [
            { phrase: "predict personality or talents based on your DNA", type: "target" },
            { phrase: "pure nonsense", type: "match" },
            { phrase: "At the moment", type: "contrast" },
            { phrase: "non-existent", type: "attitude" },
            { phrase: "incredibly weak", type: "attitude" }
          ]
        }
      ],
      questions: [
        {
          num: 51,
          typeTag: "态度词（important）精准定位",
          stem: "What does the passage say is of importance regarding genetic tests?",
          stemCn: "关于基因检测，文章说什么是重要的？",
          answer: "A",
          locatePara: "p1",
          locatePhrase: "it is important to understand how accurate genetic tests are",
          steps: {
            step1: "圈定位词：<code>of importance</code> + <code>genetic tests</code>。",
            step2: "第1段第1句出现 genetic testing，还没看到“重要”，继续往下看到第2句出现 <code>it is important</code> 才算精准定位！",
            step3: "紧跟 <code>to understand how accurate genetic tests are</code>。记住短选项往往出错概率最小！"
          },
          options: {
            A: { text: "Knowing their accuracy.", tag: "极简直接命中", reason: "Knowing = understand；accuracy = how accurate！" },
            B: { text: "Evaluating their applicability.", tag: "无中生有", reason: "定位句未提评估适用性（applicability）。" },
            C: { text: "Utilizing the information they provide.", tag: "篡改意思", reason: "原文是了解“哪些信息可以信赖（rely upon）”，不是去“利用（utilizing）”。" },
            D: { text: "Weighing the consequences they have.", tag: "无中生有", reason: "定位句未提权衡后果。" }
          }
        },
        {
          num: 52,
          typeTag: "并列排比干扰 + reliable定位",
          stem: "What kind of genetic tests tend to be comparatively reliable?",
          stemCn: "哪种基因检测往往比较可靠？",
          answer: "D",
          locatePara: "p2",
          locatePhrase: "tests for traits that depend on a single gene provide much more reliable results",
          steps: {
            step1: "圈定位词：<code>kind of genetic tests</code> + <code>reliable</code>（必须两个都出现才算！）。",
            step2: "第2段第1句出现 <code>the kind of test</code>，但后面两个并列短语 <code>on the specific question</code>、<code>on how complex</code> 根本没提 reliable！继续看第2句才出现 <code>provide much more reliable results</code>！",
            step3: "看前面谁提供了可靠结果：<code>tests for traits that depend on a single gene</code>。后面的 <code>because...</code> 不看！"
          },
          options: {
            A: { text: "Those complex enough to reveal the genetics behind a trait.", tag: "第1句并列项干扰", reason: "抓了第1句并列的 how complex，和 reliable 无关。" },
            B: { text: "Those looking for traits responsible for certain diseases.", tag: "because后篡改", reason: "把 because 后面的 disease-causing trait 偷换成答案主干。" },
            C: { text: "Those focusing on the specific questions being asked.", tag: "第1句并列项干扰", reason: "抓了第1句并列的 on the specific question，也是干扰项。" },
            D: { text: "Those looking for traits determined by a single gene.", tag: "原词+同义命中", reason: "determined by a single gene = depend on a single gene！" }
          }
        },
        {
          num: 53,
          typeTag: "claim存疑 + 句首While",
          stem: "What do we learn about genetic health tests from the passage?",
          stemCn: "关于基因健康检测，我们从文中学到什么？",
          answer: "C",
          locatePara: "p5",
          locatePhrase: "most potential health conditions cannot be identified by genetic testing alone",
          steps: {
            step1: "圈定位词：<code>genetic health tests</code>（注意第3段是 ancestry，第4段是 distant relatives，都跳过，直到第5段才出现 <code>Genetic health tests</code>）。",
            step2: "首句出现 <code>claim to</code>（声称，一面之词不可信），紧接第2句出现句首 <code>While</code>（尽管）！",
            step3: "<code>While certain rare diseases can be easily identified</code>（废话略过），逗号后补“但是”：<code>most potential health conditions cannot be identified by genetic testing alone</code>！"
          },
          options: {
            A: { text: "They are unable to identify certain hereditary diseases by themselves.", tag: "篡改范围", reason: "原文说 certain rare diseases 很容易识别，是 most potential health conditions 不能单独识别。" },
            B: { text: "They are generally unable to separate genetic and non-genetic factors.", tag: "无中生有", reason: "下文只说特征还依赖非遗传因素，没说检测“分不开”两者。" },
            C: { text: "They cannot independently identify the majority of potential diseases.", tag: "精准同义替换", reason: "cannot independently identify = cannot be identified... alone；the majority of = most！" },
            D: { text: "They cannot tell apart the impact of lifestyle and that of the environment.", tag: "无中生有", reason: "把下一句例子 lifestyle, environment 拿来瞎拼。" }
          }
        },
        {
          num: 54,
          typeTag: "跳过For example + 词根拆解",
          stem: "What makes genetic tests for multi-factorial traits tricky to interpret?",
          stemCn: "是什么让多因素特征的基因检测难以解读？",
          answer: "B",
          locatePara: "p6",
          locatePhrase: "but it's difficult to predict how they will play together",
          steps: {
            step1: "圈定位词：<code>multi-factorial traits</code>（长怪词一眼定位第6段第1句）。",
            step2: "第2句 <code>Height, for example...</code> 是例子，直接跳过！盯紧第3句的转折词 <code>but</code> ＋ 形容词 <code>it's difficult to predict how they will play together</code>。",
            step3: "用初中词根拆词：<code>foretelling</code> ＝ <code>fore-</code>（提前，如 forehead 额头）+ <code>tell</code>（说）＝ <strong>预测（predict）</strong>；<code>interact</code> ＝ <code>inter-</code>（互相）+ <code>act</code>（动）＝ <strong>相互作用（play together）</strong>！"
          },
          options: {
            A: { text: "The challenge in determining the role of each individual gene.", tag: "例子细节干扰", reason: "原文只说身高受数百个基因各自贡献一点，难点在“它们怎么共同作用（play together）”。" },
            B: { text: "The difficulty of foretelling how the various genes will interact.", tag: "词根同义替换", reason: "difficulty = difficult；foretelling = predict；interact = play together！" },
            C: { text: "The difficulty of telling genetic factors from environmental ones.", tag: "无中生有", reason: "原文没说难区分基因和环境因素。" },
            D: { text: "The enormous work to identify the hundreds of genes involved.", tag: "例子细节干扰", reason: "与原文 A test can look at many genes at once（能一次测很多基因）不符。" }
          }
        },
        {
          num: 55,
          typeTag: "non-否定前缀秒杀态度",
          stem: "What does the passage say about DNA tests to predict personality or talents?",
          stemCn: "关于用DNA检测来预测性格或天赋，文章说了什么？",
          answer: "D",
          locatePara: "p7",
          locatePhrase: "are pure nonsense. At the moment, the scientific bases for these applications are non-existent or incredibly weak.",
          steps: {
            step1: "圈定位词：<code>predict personality or talents</code>，直接定位最后一段。",
            step2: "看表态词：<code>pure nonsense</code>，后面又补两刀：<code>non-existent</code>、<code>incredibly weak</code>（极其虚弱）。",
            step3: "就算不认识 <code>nonsense</code>，看到 <code>non-</code>（否定前缀=no）连出现两次 + <code>weak</code>（虚弱），100% 是<strong>彻底否定的坏态度</strong>！注意 C 选项语气太弱，选最强否定的 D。"
          },
          options: {
            A: { text: "They are solid scientific bases for application.", tag: "态度完全相反", reason: "solid（坚实的）与原文 weak / non-existent 截然相反。" },
            B: { text: "They are helpful in finding a romantic match.", tag: "态度相反", reason: "原文把找完美伴侣也骂成了 pure nonsense。" },
            C: { text: "They do not look promising at the moment.", tag: "语气过弱干扰", reason: "not promising（不太有前景）语气太委婉，原文是“纯属无稽之谈/毫无科学依据”。" },
            D: { text: "They do not make any sense at present.", tag: "词根+态度全对", reason: "at present = At the moment；do not make any sense（毫无意义/瞎扯）= pure nonsense！" }
          }
        }
      ],
      vocab: [
        { en: "non-existent / nonsense", zh: "不存在 / 无稽之谈（non-否定前缀）" },
        { en: "foretell = predict", zh: "提前说 ＝ 预测" },
        { en: "interact = play together", zh: "互相动 ＝ 共同起作用" },
        { en: "claim to", zh: "声称（一面之词，后文常反转）" },
        { en: "alone = independently", zh: "单独地 / 独立地" }
      ]
    }
  ],

  // 25.12 第1套 & 第2套（4篇）精选核心套路特训（严格使用已核验的真题题干、答案、核心句与UP主讲解）
  specialDec12: [
    {
      id: "2512_s1_p1",
      tag: "25.12 第1套 · P1",
      title: "生物钟与服药时间（定时 + 定语从句 + rarely = little）",
      excerpt: "The specific proteins [that a drug is designed to modify] can react differently to the medicine over the course of a 24-hour cycle... When doctors prescribe medicine for people, they rarely consider the best time to take it... Therefore, patients are instructed to take most drugs during the morning or evening, primarily to ensure compliance.",
      items: [
        {
          q: "46. What do we learn from the passage about the timing of our behaviors? → A) It has a considerable impact on our health.",
          tip: "抓情态动词 can：<code>the timing of behaviors... can influence your health</code>，后面的 <code>For example</code> 直接跳过！"
        },
        {
          q: "47. What does the author say about specific proteins in our body? → C) Their reaction to medicines changes during the day-night cycle.",
          tip: "【2025最经典定语从句坑】中间插入 <code>that a drug is designed to modify</code>，A选项选 modify、D选项选 design 全错！那是药的动作，protein 的动作只有 <code>can react differently</code>！"
        },
        {
          q: "48. What do doctors do when prescribing medicine for people? → A) They give little thought to the time of taking it for maximum effect.",
          tip: "【隐形否定替换】原文 <code>rarely consider</code>（罕见/几乎不考虑）＝ 选项 <code>give little thought</code>（little＝几乎没有）。万一不认识 rarely，往后瞄一眼有 oversight（忽视）和两个 not 就能猜出否定！"
        },
        {
          q: "49. Why do doctors advise patients to take most drugs in the morning or in the evening? → B) To ensure they take the drugs as instructed.",
          tip: "问 Why 找目的 <code>to do</code>：<code>to ensure compliance</code>（确保服从）。小心干扰项 C 写了原词 comply with new research（遵从的是医嘱不是新研究！），compliance = take as instructed（遵医嘱）。"
        },
        {
          q: "50. What does the author suggest near the end of the passage? → A) Considering drug-taking timing when prescribing drugs for patients.",
          tip: "末段找 <code>is needed</code>（情态态度）和 <code>I believe... could help</code>，紧扣全文核心词 <code>timing</code> 与开处方/治疗（注意另一题型需区分“让治疗更有效 effective”而非选项瞎编的“不复杂 less complex”）。"
        }
      ]
    },
    {
      id: "2512_s1_p2",
      tag: "25.12 第1套 · P2",
      title: "延迟退休与不同群体（more for A than B + look forward to）",
      excerpt: "The economist said she plans to continue working because she wants to. The hairdresser agreed but for a different reason: She needs the money... College-educated workers are choosing to stay in the labor force more for social benefits than for financial reasons... Workers in more physical jobs, meanwhile, may be more likely to look forward to retiring.",
      items: [
        {
          q: "51. What do we learn about the economics professor and her hairdresser? → A) They differ in their reasons for continuing to work.",
          tip: "第1段两个人：一个想要工作，一个需要钱，but for a different reason ＝ differ（different 去 -ent 变动词）in their reasons。"
        },
        {
          q: "52. What is one of the reasons for people to delay retirement? → C) The rate of wage increase in terms of purchasing power has slowed down for years.",
          tip: "【排除法神技】原文列出8个原因（contribute to = 导致）。不会 purchasing power 没关系，只要证明 A/B/D 分别无中生有或张冠李戴，剩下证明不了它错的 C 就是正确答案（slow rise in real wages = slowed down）。"
        },
        {
          q: "53. What is the general trend in people delaying retirement? → D) The higher their educational level, the more likely they are to delay retirement.",
          tip: "定位那段全是数字比例（20% / 10% / 15%）+ degree / high school / college education。只抓核心对象“学历/教育”，4个选项里只有 D 谈了 educational level，直接秒选！"
        },
        {
          q: "54. What is the chief reason for college-educated workers delaying retirement? → B) Staying connected socially.",
          tip: "抓比较结构 <code>more for [social benefits] than for [financial reasons]</code>！more 后面的才是答案，than 后面的 financial 直接排除；且上句提了 quitting leads to loneliness（孤独），更证明是为了社交联系而不是社会保障金（security payments）。"
        },
        {
          q: "55. What does the passage say about people doing manual work? → D) They tend to anticipate retirement.",
          tip: "【硬替换】<code>look forward to retiring</code>（期待退休）＝ <code>anticipate retirement</code>（anticipate 有“期待”之意）。警惕 B 选项 financial troubles（为经济原因继续干≠经济一定出问题，且没有原文原词替换稳）。"
        }
      ]
    },
    {
      id: "2512_s2_p1",
      tag: "25.12 第2套 · P1",
      title: "零食广告与青少年饮食干预（句首While + 夹逼）",
      excerpt: "Advertising campaigns from the snack food companies, often featuring sports stars, send the message that we can neutralize any negative effects... simply by getting more physical exercise. But recent studies... Unfortunately, while health education has shown some success among young children, teens have been harder to reach... previous interventions... major flaw: they focused on a future, healthier you... In contrast, the new intervention cleverly exploits teenagers' instinct...",
      items: [
        {
          q: "46. What do we learn about advertising campaigns from the snack food companies? → A) They convey the idea that their products are ok if consumers exercise more.",
          tip: "<code>But recent studies</code> 后面是讲肥胖原因，题干问广告，所以不看 But 后！只抓前句 <code>send the message... by getting more physical exercise</code>。就算不认识 neutralize（中和），比对也能排掉夸“benefit”或提“obesity”的选项。"
        },
        {
          q: "47. What does the passage say about health education? → D) It has largely failed to turn teens away from junk food.",
          tip: "又是句首 <code>While health education has shown some success among young children</code>（尽管对小孩有用→略过），逗号后补“但是”：<code>teens have been harder to reach</code>（对象 teens + 负向态度 harder = failed）！"
        },
        {
          q: "48. What is a major flaw in previous interventions? → B) They focused on the benefits young people would reap in the future.",
          tip: "冒号直接揭晓 flaw！<code>focused on a future, healthier you</code>（future + 更健康=benefits），<code>In contrast</code> 后讲新干预，不看！警惕选项里出现极端词 only temporary。"
        },
        {
          q: "49. In what way is the new intervention innovative? → C) It takes advantage of teenagers' natural inclination.",
          tip: "【必须认识的同义替换】<code>exploits</code>（利用）＝ <code>takes advantage of</code>；<code>instinct</code>（本能）＝ <code>natural inclination</code>（天然倾向）。"
        },
        {
          q: "50. What conclusion can be drawn from the new research? → C) Obesity can be hopefully prevented by building links between teenagers' values and healthy eating.",
          tip: "末段结尾出现总结词 <code>Apparently</code>（显而易见）+ <code>seems to be a promising avenue</code>：<code>associating [healthy diet] with [teenagers' own values] to prevent obesity</code>，AB两项用 building links between A and B 完美对应！"
        }
      ]
    },
    {
      id: "2512_s2_p2",
      tag: "25.12 第2套 · P2",
      title: "婴儿REM睡眠与梦境（So前原因 + overactive≠active）",
      excerpt: "Adults dream during REM sleep and infants have loads of REM. So, it might be fair to assume that babies have tons of dreams. But scientists believe REM serves a completely different purpose for newborns and infants than dreaming... Nightmares stem from exposure to trauma, an overactive imagination, and the normal stresses of everyday life... Psychologist David Foulkes studies children... to bring the secrets of their dreams to the light of day... But exactly what kids see while dreaming depends on their age...",
      items: [
        {
          q: "51. What do scientists think of REM? → D) It performs a different function in babies than in adults.",
          tip: "第1段 <code>So, it might be fair to assume...</code> 只是大众猜测，紧接 <code>But scientists believe...</code> 才是科学家观点！转折前后对比婴儿和成人做梦目的不同。"
        },
        {
          q: "52. What can we infer about nightmares from the passage? → B) They occur in people suffering from emotional stress.",
          tip: "【词缀陷阱】原文有 <code>overactive imagination</code>（过度活跃），A选项偷工减料写成 <code>active imagination</code>（就像 look≠overlook），直接错！抓后面认识的词 <code>normal stresses</code> → <code>emotional stress</code>。"
        },
        {
          q: "53. What is the aim of psychologist David Foulkes' study? → A) To reveal the secrets of children's dreams.",
          tip: "问目的 <code>aim</code>，直接回原文找不定式 <code>to do</code>：<code>to bring the secrets of their dreams to the light of day</code>（带到白天的阳光下＝公之于众＝<code>reveal</code>）。"
        },
        {
          q: "54. What are Foulkes' findings about kids' dreams? → C) They grow and evolve with age.",
          tip: "定位句前说 <code>Foulkes' findings are unsurprising</code>（主语是findings不是梦），然后 <code>But</code> 转折出重点：<code>depends on their age. As children develop and grow, their dreams do too.</code>（develop = evolve 演变，with age = depends on age）。"
        },
        {
          q: "55. What can we assume about babies who appear upset upon waking? → D) They have been affected by something other than dreaming.",
          tip: "末段找情态动词 <code>there may be other factors at play</code>。因为前文主旨已说明“婴儿不做梦”，所以“其他因素”＝ <code>something other than dreaming</code>（other than＝而不是，非梦因素）！"
        }
      ]
    }
  ],

  vocabBank: [
    // 转折与逻辑信号词
    { cat: "signal", en: "While..., ... (句首)", zh: "尽管……（逗号后自己补“但是”，答案看后半句）", tip: "2025真题至少考了3次！看到句首While先切掉前半句。" },
    { cat: "signal", en: "in contrast / however / yet", zh: "相反地 / 但是（强转折信号）", tip: "问整体观点或新发现时看它后面；问转折前旧对象时别看后面。" },
    { cat: "signal", en: "instead of / rather than / other than", zh: "而不是（直接否定后面的对象）", tip: "25.12套2 55题：other than dreaming＝不是做梦。" },
    { cat: "signal", en: "today / nowadays / recent / new", zh: "如今 / 新近的（新老对比信号）", tip: "出现新研究（new research），前面的长期旧观点大概率是错的/misleading。" },
    { cat: "signal", en: "beyond", zh: "超出 / 远不止于（范围过渡词）", tip: "25.6套1大熊猫：beyond panda conservation引出新对象大型肉食动物。" },
    { cat: "signal", en: "contribute to / lead to / stem from", zh: "导致（A导致B） / 来源于（B源自A）", tip: "问Why原因题时的高频定位信号词。" },
    { cat: "signal", en: "claim to", zh: "声称（一面之词，后面常有But反转）", tip: "25.12套3：基因健康检测“声称”能查出，While后面立刻打脸说查不出。" },
    { cat: "signal", en: "it seems / appears / may / might", zh: "似乎 / 可能（委婉语气）", tip: "原文用委婉词，选项有 may 优先选，有 bound to / must / never 警惕排除。" },

    // 隐形否定与词缀
    { cat: "neg", en: "few / little (不带a)", zh: "几乎没有（＝否定，不是“有一点”）", tip: "few + 比较级 ＝ 最高级（25.6套2：few are more expressive ＝ 最具表现力）。" },
    { cat: "neg", en: "rarely / hardly", zh: "罕见地 / 几乎不（＝否定）", tip: "25.12套1：rarely consider ＝ give little thought。" },
    { cat: "neg", en: "un- / in- / non- / dis- / mis- / de-", zh: "否定或负向前缀（不/错/向下）", tip: "生词猜正负号救命神器：misleading(误导)、nonsense(瞎扯)、discourage(泄气)、devalue(贬低)。" },
    { cat: "neg", en: "re- (redefine / reconsider)", zh: "重新 / 再次", tip: "25.6套1：redefine our goals ＝ reconsider the goals。" },
    { cat: "neg", en: "fore- (foretell / foresight)", zh: "提前 / 在前（提前说=预测，提前看=远见）", tip: "25.12套3连考两次：foretell=predict，foresight=vision。" },
    { cat: "neg", en: "over- (overrate / overactive)", zh: "过度 / 超过（注意不能少这个前缀）", tip: "overactive≠active（25.12套2 52题坑），overrate=高估。" },

    // 2025真题同义替换对
    { cat: "paraphrase", en: "dying out = cease to exist", zh: "灭绝 / 停止存在", tip: "25.06 套1 P1 46题" },
    { en: "too comfortable = enjoying too good a life", cat: "paraphrase", zh: "生活得过于安逸", tip: "25.06 套1 P1 46题" },
    { en: "preservation = conservation", cat: "paraphrase", zh: "保护（动物/自然）", tip: "25.06 套1 P1 49-50题" },
    { en: "excel = outdo others", cat: "paraphrase", zh: "出类拔萃 / 胜过他人", tip: "25.06 套1 P2 51题" },
    { en: "extra edge = advantage", cat: "paraphrase", zh: "额外优势", tip: "25.06 套2 P1 46题" },
    { en: "right frame of mind = right mentality", cat: "paraphrase", zh: "正确的思维状态/心态", tip: "25.06 套2 P1 49题" },
    { en: "best works = masterpieces", cat: "paraphrase", zh: "杰作 / 最佳作品", tip: "25.06 套2 P2 52题" },
    { en: "soulful aspects = inner qualities", zh: "灵魂层面 / 内在品质", tip: "25.06 套3 P1 47题" },
    { en: "as much of a curse as a blessing = as much harm as good", cat: "paraphrase", zh: "利弊各半 / 祸福相依", tip: "25.06 套3 P1 48题（硬词必记）" },
    { en: "compliance = take as instructed", cat: "paraphrase", zh: "服从 / 遵照指示", tip: "25.12 套1 P1 49题（硬词必记）" },
    { en: "look forward to = anticipate", cat: "paraphrase", zh: "期待", tip: "25.12 套1 P2 55题（硬词必记）" },
    { en: "exploit instinct = take advantage of natural inclination", cat: "paraphrase", zh: "利用天然倾向/本能", tip: "25.12 套2 P1 49题（硬词必记）" },
    { en: "bold vision = daring foresight", zh: "大胆的远见", tip: "25.12 套3 P1 49题" },
    { en: "clear nod to = explicit recognition of", cat: "paraphrase", zh: "明确认可", tip: "25.12 套3 P1 50题" },
    { en: "play together = interact", cat: "paraphrase", zh: "共同起作用 / 相互作用", tip: "25.12 套3 P2 54题" },
    { en: "wallet can only stretch so far = budget is limited", cat: "paraphrase", zh: "预算有限 / 钱包不宽裕", tip: "26.06 套1 P1 46题" },
    { en: "won't give a clear-cut answer = remains uncertain", cat: "paraphrase", zh: "给不出明确答案 / 仍不确定", tip: "26.06 套1 P1 47题" },
    { en: "no big difference = no substantial difference", cat: "paraphrase", zh: "没有实质性差异", tip: "26.06 套1 P1 48题" },
    { en: "smaller environmental footprint = impact less", cat: "paraphrase", zh: "对环境影响更小", tip: "26.06 套1 P1 49题" },
    { en: "short-lived = in the short term", cat: "paraphrase", zh: "短暂的 / 短期内", tip: "26.06 套1 P2 51题" },
    { en: "relatives = individuals linked by blood", cat: "paraphrase", zh: "亲属 ＝ 有血缘关系的人", tip: "26.06 套1 P2 54题" },
    { en: "schooling and parenting → be cultivated", cat: "paraphrase", zh: "学校教育与教养 → 可被培养", tip: "26.06 套1 P2 55题" }
  ]
};
