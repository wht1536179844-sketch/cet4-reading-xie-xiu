(() => {
  const DATA = window.CET4_DATA;
  const Q_ENH = window.CET4_Q_ENHANCEMENTS || {};
  const CORE_DICT = window.CET4_CORE_DICT || {};
  const FULL_DICT = window.CET4_FULL_DICT || {};
  const EXTRA_BASIC = window.CET4_EXTRA_BASIC || [];
  const STORAGE_KEY = "cet4_xiexiu_2025_progress_v1";
  const MASTERED_KEY = "cet4_xiexiu_mastered_words_v1";
  const THEME_KEY = "cet4_xiexiu_theme_v1";
  const FONT_KEY = "cet4_xiexiu_font_v1";

  function detectDefaultDarkMode() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "dark") return true;
      if (saved === "light") return false;
    } catch {
      // ignore
    }
    const hour = new Date().getHours();
    const isNight = hour >= 19 || hour < 7;
    const sysDark = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    return isNight || sysDark;
  }

  function loadLargeFont() {
    try {
      return localStorage.getItem(FONT_KEY) === "1";
    } catch {
      return false;
    }
  }

  const state = {
    view: "practice",
    darkMode: detectDefaultDarkMode(),
    largeFont: loadLargeFont(),
    speakingParaId: null,
    yearFilter: "all",
    roadmapOpen: false,
    passageId: DATA.passages[0].id,
    specialView: false,
    qIndex: 0,
    mode: "sim", // "sim" | "blind" | "guided"
    simStep: 1, // 0: 原始卷面 | 1: 圈定位词 | 2: 原文定位 | 3: 拆解关键句 | 4: 比对选答案
    simDemoTimers: [],
    showQTrans: true,
    circleVocab: false,
    maskUnknown: false,
    locateChallenge: false,
    focusOnlyPara: false,
    showLegend: false,
    foundParaForQ: {}, // `${passageId}_${num}` -> boolean
    locateFeedback: null, // { type: "ok" | "hint", text: string }
    knifeOn: false,
    showTrans: false,
    openStep: 1, // 1 | 2 | 3
    simRevealLocate: false,
    simRevealHow: false,
    simPlaying: false,
    revealAllOptions: false,
    blindSubmitted: {}, // passageId -> boolean
    vocabUnlocked: {}, // passageId -> boolean
    peekedWords: {}, // lowercase word -> boolean
    masteredWords: loadMasteredWords(), // lowercase word/phrase -> boolean
    answers: loadAnswers(), // `${passageId}_${num}` -> { choice, correct }
    warmupPicked: {}, // id -> key
    vocabMode: "quiz", // "quiz" | "cards"
    vocabCat: "all",
    vocabQuizIdx: 0,
    vocabQuizSeed: 0,
    vocabQuizPicked: null,
    vocabStreak: 0,
    vocabTotalDone: 0,
    vocabTotalOk: 0,
    maskZh: true,
    timerSec: 0,
    timerRunning: false,
    timerHandle: null,
  };

  // 初中核心基础词 + 常见逻辑信号词白名单（用于“低词汇量真人视角”生词打码）
  const BASIC_WORDS = new Set((
    "a an the is am are was were be been being do does did have has had will would can could may might must should shall need ought " +
    "i you he she it we they me him her us them my your his its our their mine yours hers ours theirs myself yourself himself herself itself ourselves themselves " +
    "this that these those who whom whose which what where when why how there here " +
    "in on at to for of with from by about above across after against along among around as before behind below beside between beyond by down during except for from in inside into like near of off on onto out outside over past since through throughout till to toward under until up upon with within without " +
    "and or but if because while though although unless until since than so yet nor not no never only also too very more most less least few little many much some any all both each every other another such same different own " +
    "able absent active afraid age ago agree air alive all alone along already always angry animal another answer any anyone anything appear apple area arm around arrive art article ask asleep attention aunt autumn available avoid away " +
    "baby back bad bag ball banana band bank base basic basket bath beach bear beat beautiful because become bed bedroom bee beef beer before begin behind believe bell below beside best better between beyond bicycle big bike bill bird birth birthday bit bite black blame blank blind block blood blow blue board boat body boil bone book boring born borrow both bottle bottom bowl box boy brain branch brave bread break breakfast breath bridge bright bring brother brown brush build building burn bus business busy but butter buy by " +
    "cake call calm camera camp can cancel candle candy cap capital captain car card care careful careless carry case cat catch cause ceiling celebrate center century certain certainly chain chair chalk chance change cheap check cheer cheese chemistry chess chest chicken chief child children choice choose christmas church cinema circle city class classmate classroom clean clear clearly clever climb clock close closed clothes cloud cloudy club coach coal coast coat coffee coin cold collect college color come comfortable common communicate community company compare compete complete computer condition connect consider continue control conversation cook cool copy corner correct cost cotton cough could count country couple course court cousin cover cow crazy create cross crowd cry culture cup cut cute " +
    "dad daily dance danger dangerous dark date daughter day dead deaf deal dear death decide decision deep degree delicious depend describe desert design desk develop dialogue diary dictionary die difference different difficult dig dinner direct direction dirty discover discuss discussion dish divide do doctor dog dollar door double doubt down downstairs draw dream dress drink drive driver drop dry duck dump during dust duty " +
    "each ear early earth east easy eat edge education effect effort egg eight eighteen eighth eighty either elder electric elephant eleven else email empty encourage end enemy energy engineer england english enjoy enough enter environment equal equally error escape especially europe european even evening event ever every everybody everyday everyone everything everywhere exact exactly exam example excellent except excite excited exciting excuse exercise expect expensive experience experiment explain express eye " +
    "face fact factory fail fair fall false family famous fan fantastic far farm farmer fashion fast fat father favorite fear feed feel feeling festival fever few field fifteen fifth fifty fight fill film final finally find fine finger finish fire first fish fit five fix flag flat flight floor flower flu fly follow food foot football for force foreign forest forget fork form formal former forty forward four fourteen fourth fox free freedom freeze fresh friday friend friendly friendship from front fruit full fun funny furniture further future " +
    "game garden gate general generally gentleman geography german get gift giraffe girl give glad glass glove go goal goat god gold golden good goodbye goose government grade grammar grand grandfather grandmother grandparent grape grass great green greet ground group grow guard guess guest guide guitar gun " +
    "habit hair half hall ham hamburger hand handsome hang happen happily happy hard hardly hat hate have he head headache health healthy hear heart heat heavy height hello help helpful hen her here hero hers herself hi hide high hill him himself his history hit hobby hold hole holiday home hometown homework honest honey hope horse hospital hot hotel hour house housework how however huge human humorous hundred hungry hunt hurry hurt husband " +
    "i ice idea if ill illness imagine important impossible improve in inch include increase indeed independent india indian industry influence information inside insist instead instruction instrument interest interested interesting international internet interview into introduce introduction invent invention invite iron island it its itself " +
    "jacket jam january japan japanese jeans job join joke journey joy judge juice july jump june just " +
    "keep key keyboard kick kid kill kilo kilogram kilometer kind king kiss kitchen kite knee knife knock know knowledge " +
    "lab labor lack lady lake lamb lamp land language large last late later latest laugh law lawyer lay lazy lead leader leaf learn least leave left leg lemon lend length less lesson let letter level library license lie life lift light like likely line lion lip list listen little live lively living local lock lonely long look lose loss lot loud love lovely low luck lucky lunch " +
    "machine mad madam magazine magic mail main mainly make man manage manager many map march mark market marry master match material math matter may maybe me meal mean meaning means meanwhile measure meat medical medicine medium meet meeting member memory mend mention menu mess message metal meter method middle might mile milk million mind mine mineral minute mirror miss missing mistake mix mobile model modern mom moment monday money monitor monkey month moon more morning most mother mountain mouse mouth move movement movie much mud mum murder museum music musical musician must my myself " +
    "name narrow nation national natural nature near nearly necessary neck need neighbor neighborhood neither nervous net never new news newspaper next nice night nine nineteen ninety ninth no nobody nod noise noisy none noodle noon nor normal north nose not note nothing notice novel november now number nurse nut " +
    "object ocean october of off offer office officer official often oil ok old on once one only open operate operation opinion opposite or orange order ordinary organic organization organize other otherwise our ours ourselves out outdoor outside oven over overcome own owner " +
    "pack package page pain painful paint pair palace pale pan panda paper pardon parent park part particular partly partner party pass passage passenger passport past path patient pattern pause pay peace peaceful pear pen pencil people pepper per percent perfect perform perhaps period person personal pet phone photo photograph physics piano pick picnic picture pie piece pig pile pilot pin pink pioneer pity place plain plan plane planet plant plastic plate play player playground pleasant please pleased pleasure plenty pocket poem poet point police policeman policy polite pollute pollution pool poor pop popular population pork position positive possible post postcard pot potato pound pour powder power powerful practice praise prefer prepare present president press pressure pretty prevent price pride primary print prison private prize probably problem produce product production profession professor program progress project promise pronounce proper protect proud prove provide public pull punish pupil purple purpose push put puzzle " +
    "quarter queen question quick quickly quiet quietly quite " +
    "rabbit race radio railway rain rainy raise rapid rapidly rare rarely rat rather reach react read ready real realize really reason reasonable receive recent recently recognize recommend record recover red reduce refer refuse regard regret regular relation relationship relative relax release remain remember remind remove repair repeat replace reply report require research respect rest restaurant result return review rice rich ride right ring rise risk river road roast robot rock role roll roof room root rope rose round row rubber rubbish rude rule ruler run rush russia russian " +
    "sad safe safety sail salad sale salt same sand sandwich satisfy saturday save say saying scarf school science scientific scientist scissors score screen sea search season seat second secret secretary section see seed seem seldom select self sell send senior sense sentence separate september serious seriously serve service set seven seventeen seventh seventy several shake shall shame shape share shark sharp she sheep sheet shelf shell shine ship shirt shock shoe shoot shop shopping short shorts should shoulder shout show shower shut shy sick side sight sign silence silent silk silly silver similar simple simply since sing single sink sir sister sit situation six sixteen sixth sixty size skate skill skin skirt sky sleep sleepy slice slide slight slightly slow slowly small smart smell smile smoke smooth snake snow snowy so soap social society sock soft soil soldier solid solve some somebody somehow someone something sometimes somewhere son song soon sorry sort sound soup sour south space spare speak speaker special speech speed spell spend spirit spoon sport spread spring square stage stairs stamp stand standard star start state station stay steal steam steel step stick still stomach stone stop store storm story strange stranger strawberry stream street strength stress strict strike strong structure student study stupid style subject succeed success successful such sudden suddenly suffer sugar suggest suggestion suit summer sun sunday sunny supermarket supper supply support suppose sure surely surface surprise surprised surprising survive sweet swim swimming symbol system " +
    "table tail tailor take tale talk tall tank tap tape target task taste tax taxi tea teach teacher team tear technology telephone television tell temperature ten tennis tent term terrible test text than thank thanks that the theater their theirs them themselves then theory there therefore these they thick thin thing think third thirsty thirteen thirty this those though thought thousand thread three throat through throw thursday thus ticket tidy tie tiger till time tiny tip tired title to today toe together toilet tomato tomorrow ton tongue tonight too tool tooth top topic total totally touch tour tourist toward towel tower town toy trace track trade tradition traditional traffic train training translate travel treasure treat treatment tree trend trial trick trip trouble trousers truck true truly trust truth try tuesday turn tv twelve twentieth twenty twice twin two type typical " +
    "ugly umbrella unable uncle under underground understand unit universe university unless until up upon upper upset upstairs us use used useful usual usually " +
    "vacation valley valuable value variety various vegetable vehicle very victory video view village violin visit visitor voice volleyball volume vote " +
    "wait waiter wake walk wall wallet want war warm warn wash waste watch water watermelon wave way we weak wealth wear weather wedding wednesday week weekend weigh weight welcome well west western wet whale what whatever wheat wheel when whenever where wherever whether which while whisper white who whoever whole whom whose why wide widely wife wild will willing win wind window windy wine wing winner winter wipe wire wise wish with within without wolf woman women wonder wonderful wood wooden wool word work worker world worry worse worst worth would wound write writer wrong " +
    "yard year yellow yes yesterday yet you young your yours yourself yourselves zero zoo"
  ).split(/\s+/).concat(EXTRA_BASIC));

  const IRREG_WORD_MAP = {
    understood: "understand", wrote: "write", written: "write", taken: "take",
    dying: "die", found: "find", grown: "grow", known: "know", seen: "see",
    given: "give", shown: "show", made: "make", said: "say", told: "tell",
    felt: "feel", left: "leave", kept: "keep", held: "hold", led: "lead",
    built: "build", spent: "spend", lost: "lose", paid: "pay", brought: "bring",
    thought: "think", taught: "teach", caught: "catch", bought: "buy",
    went: "go", came: "come", became: "become", began: "begin",
    gave: "give", took: "take", knew: "know", saw: "see", met: "meet", sent: "send"
  };

  const MINIMAL_FUNC_WORDS = new Set([
    "a", "an", "the", "of", "to", "in", "on", "at", "for", "by",
    "is", "am", "are", "was", "were", "be", "it", "its", "and", "or"
  ]);

  function getQuestionEnhancement(passageId, num) {
    return Q_ENH[`${passageId}_${num}`] || { locateKeywords: [], optionsZh: {} };
  }

  function clearSimDemoTimers() {
    if (Array.isArray(state.simDemoTimers) && state.simDemoTimers.length) {
      for (const id of state.simDemoTimers) clearTimeout(id);
      state.simDemoTimers = [];
    }
  }

  function lookupAnyWord(raw) {
    const w = String(raw || "").toLowerCase().replace(/^'+|'+$/g, "");
    if (!w) return null;
    if (CORE_DICT[w]) return { key: w, kind: "core", ...CORE_DICT[w] };
    if (FULL_DICT[w]) return { key: w, kind: "basic", zh: FULL_DICT[w], tip: "" };

    const stripped = w.endsWith("'s") ? w.slice(0, -2) : w.endsWith("s'") ? w.slice(0, -1) : w;
    if (stripped !== w) {
      if (CORE_DICT[stripped]) return { key: stripped, kind: "core", ...CORE_DICT[stripped] };
      if (FULL_DICT[stripped]) return { key: stripped, kind: "basic", zh: FULL_DICT[stripped], tip: "" };
    }

    const base = stripped;
    if (IRREG_WORD_MAP[base]) {
      const t = IRREG_WORD_MAP[base];
      if (CORE_DICT[t]) return { key: t, kind: "core", ...CORE_DICT[t] };
      if (FULL_DICT[t]) return { key: t, kind: "basic", zh: FULL_DICT[t], tip: "" };
    }

    const candidates = [
      base.replace(/ies$/, "y"),
      base.replace(/ied$/, "y"),
      base.replace(/ier$/, "y"),
      base.replace(/iest$/, "y"),
      base.replace(/es$/, ""),
      base.replace(/s$/, ""),
      base.replace(/ed$/, ""),
      base.replace(/ed$/, "e"),
      base.replace(/ing$/, ""),
      base.replace(/ing$/, "e"),
      base.replace(/ly$/, ""),
      base.replace(/er$/, ""),
      base.replace(/er$/, "e"),
      base.replace(/est$/, ""),
      base.replace(/est$/, "e"),
      base.replace(/([a-z])\1ed$/, "$1"),
      base.replace(/([a-z])\1ing$/, "$1")
    ];
    for (const c of candidates) {
      if (c.length >= 1) {
        if (CORE_DICT[c]) return { key: c, kind: "core", ...CORE_DICT[c] };
        if (FULL_DICT[c]) return { key: c, kind: "basic", zh: FULL_DICT[c], tip: "" };
      }
    }
    return null;
  }

  function lookupCoreWord(raw) {
    const w = raw.toLowerCase().replace(/^'+|'+$/g, "");
    if (!w || w.length <= 2) return null;
    if (CORE_DICT[w]) return { key: w, ...CORE_DICT[w] };
    const candidates = [
      w.replace(/ies$/, "y"),
      w.replace(/ied$/, "y"),
      w.replace(/es$/, ""),
      w.replace(/s$/, ""),
      w.replace(/ed$/, ""),
      w.replace(/ed$/, "e"),
      w.replace(/ing$/, ""),
      w.replace(/ing$/, "e"),
      w.replace(/ly$/, ""),
      w.replace(/er$/, ""),
      w.replace(/est$/, ""),
    ];
    for (const c of candidates) {
      if (c.length >= 3 && CORE_DICT[c]) return { key: c, ...CORE_DICT[c] };
    }
    return null;
  }

  // 把本篇 p.vocab 拆解成可在原文/选项中精确匹配画圈的考点词或短语
  function getPassageKeyEntries(passage) {
    if (!passage || !passage.vocab) return [];
    const entries = [];
    for (const v of passage.vocab) {
      const parts = v.en
        .split(/\s*[=→↔\/]\s*|\s*\([^)]*\)/)
        .map((s) => s.replace(/\.\.\./g, " ").replace(/\s+/g, " ").trim())
        .filter((s) => /^[A-Za-z][A-Za-z\s\-']{2,}$/.test(s));
      for (const phrase of parts) {
        entries.push({
          phrase,
          lower: phrase.toLowerCase(),
          isMulti: /\s/.test(phrase) || phrase.includes("-"),
          zh: v.zh,
          tip: `本篇考点替换：${v.en}`,
        });
      }
    }
    // 长的短语优先匹配
    entries.sort((a, b) => b.lower.length - a.lower.length);
    return entries;
  }

  function loadMasteredWords() {
    try {
      return JSON.parse(localStorage.getItem(MASTERED_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveMasteredWords() {
    try {
      localStorage.setItem(MASTERED_KEY, JSON.stringify(state.masteredWords));
    } catch {
      // ignore
    }
  }

  function isBasicWord(raw, stemWordSet) {
    const w = raw.toLowerCase().replace(/^'+|'+$/g, "");
    if (!w || w.length <= 3) return true;
    if (stemWordSet && stemWordSet.has(w)) return true;
    if (BASIC_WORDS.has(w)) return true;
    if (/^\d+$/.test(w)) return true;
    // 常见规则词尾还原
    const stems = [
      w.replace(/ies$/, "y"),
      w.replace(/ied$/, "y"),
      w.replace(/es$/, ""),
      w.replace(/s$/, ""),
      w.replace(/ed$/, ""),
      w.replace(/ed$/, "e"),
      w.replace(/ing$/, ""),
      w.replace(/ing$/, "e"),
      w.replace(/er$/, ""),
      w.replace(/est$/, ""),
      w.replace(/ly$/, ""),
    ];
    return stems.some((s) => s.length >= 2 && (BASIC_WORDS.has(s) || (stemWordSet && stemWordSet.has(s))));
  }

  function getStemWordSet(stem) {
    const set = new Set();
    if (!stem) return set;
    const words = String(stem).toLowerCase().match(/[a-z]+/g) || [];
    for (const w of words) {
      if (w.length > 3) set.add(w);
    }
    return set;
  }

  function loadAnswers() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveAnswers() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.answers));
    } catch {
      // ignore storage errors
    }
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escWordsOnly(text, maskUnknown, stemWordSet, opts) {
    const circleVocab = Boolean(opts && opts.circleVocab);
    const singleKeyMap = (opts && opts.singleKeyMap) || null;
    const tapWords = (opts && opts.tapWords) || false; // "all" | "content" | "quiet" | false

    if (!maskUnknown && !circleVocab && !tapWords) return escHtml(text);
    return String(text).replace(/[A-Za-z]+(?:'[A-Za-z]+)?/g, (word) => {
      const low = word.toLowerCase();
      if (circleVocab) {
        if (singleKeyMap && singleKeyMap.has(low)) {
          const item = singleKeyMap.get(low);
          const mastered = state.masteredWords[low] ? " mastered" : "";
          return `<span class="vocab-circle is-key${mastered}" data-vword="${escHtml(low)}" data-vdisplay="${escHtml(word)}" data-vzh="${escHtml(item.zh)}" data-vtip="${escHtml(item.tip)}" data-vkind="key" title="点击查看释义与考点">${escHtml(word)}</span>`;
        }
        const dictHit = lookupCoreWord(word);
        if (dictHit) {
          const mastered = state.masteredWords[dictHit.key] ? " mastered" : "";
          return `<span class="vocab-circle${mastered}" data-vword="${escHtml(dictHit.key)}" data-vdisplay="${escHtml(word)}" data-vzh="${escHtml(dictHit.zh)}" data-vtip="${escHtml(dictHit.tip)}" data-vkind="core" title="点击查看中文与用法">${escHtml(word)}</span>`;
        }
      }

      if (maskUnknown && !isBasicWord(word, stemWordSet)) {
        const peeked = state.peekedWords[low] ? " peeked" : "";
        return `<span class="unk-word${peeked}" data-word="${escHtml(low)}" title="偏门生词（点击偷看原词，再点查中文）">${escHtml(word)}</span>`;
      }

      if (tapWords) {
        const hit = lookupAnyWord(word);
        if (hit) {
          if (tapWords === "all") {
            return `<span class="word-tap" data-vword="${escHtml(hit.key)}" data-vdisplay="${escHtml(word)}" data-vzh="${escHtml(hit.zh)}" data-vtip="${escHtml(hit.tip || "")}" data-vkind="${hit.kind}" title="点击看中文与读音">${escHtml(word)}</span>`;
          }
          if (tapWords === "content" && !MINIMAL_FUNC_WORDS.has(low)) {
            return `<span class="word-tap" data-vword="${escHtml(hit.key)}" data-vdisplay="${escHtml(word)}" data-vzh="${escHtml(hit.zh)}" data-vtip="${escHtml(hit.tip || "")}" data-vkind="${hit.kind}" title="点击看中文与读音">${escHtml(word)}</span>`;
          }
          if (tapWords === "quiet") {
            return `<span class="word-quiet" data-vword="${escHtml(hit.key)}" data-vdisplay="${escHtml(word)}" data-vzh="${escHtml(hit.zh)}" data-vtip="${escHtml(hit.tip || "")}" data-vkind="${hit.kind}" title="点击查中文">${escHtml(word)}</span>`;
          }
        }
      }

      return escHtml(word);
    });
  }

  function findPhraseMatches(lowerText, entries, kind, occupied) {
    const matches = [];
    for (const entry of entries) {
      if (!entry.lower) continue;
      let from = 0;
      while (true) {
        const idx = lowerText.indexOf(entry.lower, from);
        if (idx === -1) break;
        const end = idx + entry.lower.length;
        const beforeOk = idx === 0 || !/[a-z]/i.test(lowerText[idx - 1]);
        const afterOk = end >= lowerText.length || !/[a-z]/i.test(lowerText[end]);
        const overlapsOwn = matches.some((m) => !(end <= m.start || idx >= m.end));
        const overlapsOcc = occupied && occupied.some((m) => !(end <= m.start || idx >= m.end));
        if (beforeOk && afterOk && !overlapsOwn && !overlapsOcc) {
          matches.push({ start: idx, end, entry, kind });
        }
        from = idx + entry.lower.length;
      }
    }
    return matches;
  }

  function escWithMask(text, maskUnknown, stemWordSet, opts) {
    const circleVocab = Boolean(opts && opts.circleVocab);
    const locateEntries = (opts && opts.locateEntries) || [];
    const showLocateInlineZh = Boolean(opts && opts.showLocateInlineZh);
    const multiEntries = circleVocab ? ((opts && opts.multiEntries) || []) : [];

    if (!locateEntries.length && !multiEntries.length) {
      return escWordsOnly(text, maskUnknown, stemWordSet, opts);
    }

    const lowerText = String(text).toLowerCase();
    const locMatches = locateEntries.length ? findPhraseMatches(lowerText, locateEntries, "locate", null) : [];
    const multiMatches = multiEntries.length ? findPhraseMatches(lowerText, multiEntries, "key", locMatches) : [];
    const matches = locMatches.concat(multiMatches);

    if (!matches.length) {
      return escWordsOnly(text, maskUnknown, stemWordSet, opts);
    }

    matches.sort((a, b) => a.start - b.start);
    let out = "";
    let cursor = 0;
    for (const m of matches) {
      if (m.start > cursor) {
        out += escWordsOnly(text.slice(cursor, m.start), maskUnknown, stemWordSet, opts);
      }
      const rawSlice = text.slice(m.start, m.end);
      if (m.kind === "locate") {
        const inlineBadge = showLocateInlineZh
          ? `<span class="loc-zh-badge">${escHtml(m.entry.shortZh || m.entry.zh)}</span>`
          : "";
        out += `<span class="locate-circle" data-vword="${escHtml(m.entry.lower)}" data-vdisplay="${escHtml(rawSlice)}" data-vzh="${escHtml(m.entry.zh)}" data-vtip="${escHtml(m.entry.tip || "")}" data-vkind="locate" title="🎯 本题定位词：${escHtml(m.entry.zh)}（点击看详情）">${escHtml(rawSlice)}${inlineBadge}</span>`;
      } else {
        const mastered = state.masteredWords[m.entry.lower] ? " mastered" : "";
        out += `<span class="vocab-circle is-key${mastered}" data-vword="${escHtml(m.entry.lower)}" data-vdisplay="${escHtml(rawSlice)}" data-vzh="${escHtml(m.entry.zh)}" data-vtip="${escHtml(m.entry.tip)}" data-vkind="key" title="本篇考点词（点击查看释义）">${escHtml(rawSlice)}</span>`;
      }
      cursor = m.end;
    }
    if (cursor < text.length) {
      out += escWordsOnly(text.slice(cursor), maskUnknown, stemWordSet, opts);
    }
    return out;
  }

  // Highlight non-overlapping segments cleanly inside paragraph text
  function renderMarkedText(text, marks, activeLocatePhrase, showMarks, maskUnknown, stemWordSet, opts) {
    if (!showMarks) return wrapLocate(text, activeLocatePhrase, maskUnknown, stemWordSet, opts);

    const ranges = [];
    const clsMap = {
      target: "hl-target",
      attitude: "hl-attitude",
      contrast: "hl-contrast",
      match: "hl-match",
      noise: "seg-noise",
    };

    const locateEntries = (opts && opts.locateEntries) || [];
    const locRanges = locateEntries.length ? findPhraseMatches(String(text).toLowerCase(), locateEntries, "locate", null) : [];

    // Priority: activeLocatePhrase first if inside same paragraph, or marks
    if (marks && marks.length) {
      for (const m of marks) {
        if (!m.phrase) continue;
        let idx = text.indexOf(m.phrase);
        if (idx === -1) continue;
        const end = idx + m.phrase.length;
        // 避免 mark 与定位词短语部分交叉截断（完全包含或完全不重叠才允许）
        const splitsLocate = locRanges.some((lr) => {
          const overlaps = !(end <= lr.start || idx >= lr.end);
          const contains = idx <= lr.start && end >= lr.end;
          return overlaps && !contains;
        });
        if (splitsLocate) continue;
        const overlaps = ranges.some((r) => !(end <= r.start || idx >= r.end));
        if (!overlaps) {
          ranges.push({ start: idx, end, cls: clsMap[m.type] || "" });
        }
      }
    }

    ranges.sort((a, b) => a.start - b.start);

    let out = "";
    let cursor = 0;
    for (const r of ranges) {
      if (r.start > cursor) {
        out += wrapLocate(text.slice(cursor, r.start), activeLocatePhrase, maskUnknown, stemWordSet, opts);
      }
      const slice = text.slice(r.start, r.end);
      out += `<span class="${r.cls}">${wrapLocate(slice, activeLocatePhrase, maskUnknown, stemWordSet, opts)}</span>`;
      cursor = r.end;
    }
    if (cursor < text.length) {
      out += wrapLocate(text.slice(cursor), activeLocatePhrase, maskUnknown, stemWordSet, opts);
    }
    return out;
  }

  function wrapLocate(chunk, locatePhrase, maskUnknown, stemWordSet, circleOpts) {
    if (!locatePhrase) return escWithMask(chunk, maskUnknown, stemWordSet, circleOpts);
    const idx = chunk.indexOf(locatePhrase);
    if (idx === -1) return escWithMask(chunk, maskUnknown, stemWordSet, circleOpts);
    return (
      escWithMask(chunk.slice(0, idx), maskUnknown, stemWordSet, circleOpts) +
      `<span class="hl-active-loc">${escWithMask(locatePhrase, maskUnknown, stemWordSet, circleOpts)}</span>` +
      escWithMask(chunk.slice(idx + locatePhrase.length), maskUnknown, stemWordSet, circleOpts)
    );
  }

  function updateGlobalStats() {
    const totalQ = DATA.passages.reduce((s, p) => s + p.questions.length, 0);
    const totalEl = document.getElementById("totalQCount");
    if (totalEl) totalEl.textContent = String(totalQ);
    const pillEl = document.getElementById("passageCountPill");
    if (pillEl) pillEl.textContent = `${DATA.passages.length + DATA.specialDec12.length}篇`;

    const entries = Object.values(state.answers);
    const done = entries.length;
    const ok = entries.filter((e) => e.correct).length;
    document.getElementById("doneCount").textContent = String(done);
    document.getElementById("accRate").textContent = done ? `${Math.round((ok / done) * 100)}%` : "--";
  }

  // Navigation
  function switchView(view) {
    state.view = view;
    document.querySelectorAll(".nav-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === view);
    });
    document.querySelectorAll(".view").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${view}`);
    });
    if (view === "practice") {
      renderPractice();
    } else if (view === "vocab") {
      renderVocab();
    }
  }

  // Render Warmup Drills
  function renderWarmup() {
    const grid = document.getElementById("warmupGrid");
    grid.innerHTML = DATA.warmup
      .map((item) => {
        const picked = state.warmupPicked[item.id];
        return `
          <div class="warmup-card">
            <span class="warmup-tag">${escHtml(item.tag)}</span>
            <div class="warmup-quote">${escHtml(item.quote)}</div>
            <p class="warmup-q">${escHtml(item.question)}</p>
            <div class="warmup-opts">
              ${item.options
                .map((op) => {
                  let cls = "warmup-opt";
                  if (picked) {
                    if (op.ok) cls += " correct";
                    else if (picked === op.k) cls += " wrong";
                  }
                  return `<button type="button" class="${cls}" data-wid="${item.id}" data-wk="${op.k}"><strong>${op.k})</strong> ${escHtml(op.text)}</button>`;
                })
                .join("")}
            </div>
            ${
              picked
                ? `<div class="warmup-explain"><strong>邪修点拨：</strong>${escHtml(item.explain)}</div>`
                : ""
            }
          </div>
        `;
      })
      .join("");

    grid.querySelectorAll(".warmup-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.warmupPicked[btn.dataset.wid] = btn.dataset.wk;
        renderWarmup();
      });
    });
  }

  function getFilteredPassages() {
    return DATA.passages.filter((p) => {
      if (state.yearFilter === "2026") return p.id.startsWith("26");
      if (state.yearFilter === "2025") return p.id.startsWith("25");
      return true;
    });
  }

  // Render Passage Selector (<select> + prev/next)
  function renderPassageSelector() {
    const sel = document.getElementById("passageSelect");
    const prevBtn = document.getElementById("prevPassageBtn");
    const nextBtn = document.getElementById("nextPassageBtn");
    if (!sel) return;

    const filtered = getFilteredPassages();
    const opts = filtered.map((p, idx) => {
      const answered = p.questions.filter((q) => state.answers[`${p.id}_${q.num}`]).length;
      const okCount = p.questions.filter((q) => state.answers[`${p.id}_${q.num}`]?.correct).length;
      const score = answered ? ` [${okCount}/${p.questions.length}]` : "";
      const title = p.title.split("（")[0];
      return `<option value="${p.id}">${idx + 1}. ${escHtml(p.tag)} · ${escHtml(title)}${score}</option>`;
    });

    if (state.yearFilter !== "2026") {
      opts.push(`<option value="__special__">★ 25.12 第1&2套核心特训卡（4篇）</option>`);
    }

    sel.innerHTML = opts.join("");
    sel.value = state.specialView ? "__special__" : state.passageId;

    const curIdx = filtered.findIndex((p) => p.id === state.passageId);
    if (prevBtn) prevBtn.disabled = state.specialView || curIdx <= 0;
    if (nextBtn) nextBtn.disabled = state.specialView || curIdx < 0 || curIdx >= filtered.length - 1;
  }

  function getCurrentPassage() {
    return DATA.passages.find((p) => p.id === state.passageId) || DATA.passages[0];
  }

  function renderRoadmap() {
    const panel = document.getElementById("roadmapPanel");
    const wrap = document.getElementById("roadmapStages");
    const btn = document.getElementById("toggleRoadmapBtn");
    if (!wrap || !DATA.roadmap) return;
    panel?.classList.toggle("hidden", !state.roadmapOpen);
    wrap.classList.toggle("collapsed", !state.roadmapOpen);
    if (btn) btn.textContent = state.roadmapOpen ? "🗺️ 收起路线 ▴" : "🗺️ 通关路线 ▾";

    wrap.innerHTML = DATA.roadmap
      .map(
        (st) => `
        <div class="rm-stage">
          <div class="rm-stage-head">
            <strong>${escHtml(st.stage)}</strong>
            <span>${escHtml(st.desc)}</span>
          </div>
          <div class="rm-items">
            ${st.items
              .map((it) => {
                const isActive = it.special ? state.specialView : !state.specialView && state.passageId === it.id;
                let badge = "";
                if (!it.special) {
                  const p = DATA.passages.find((x) => x.id === it.id);
                  if (p) {
                    const ans = p.questions.filter((q) => state.answers[`${p.id}_${q.num}`]).length;
                    const ok = p.questions.filter((q) => state.answers[`${p.id}_${q.num}`]?.correct).length;
                    if (ans) {
                      badge = `<span class="rm-badge ${ans === p.questions.length ? "done" : ""}">${ok}/${p.questions.length}</span>`;
                    }
                  }
                }
                return `
                  <button type="button" class="rm-card ${isActive ? "active" : ""}" data-rm-id="${it.id || ""}" data-rm-special="${it.special ? "1" : ""}">
                    <div class="rm-card-top"><span>${escHtml(it.label)}</span>${badge}</div>
                    <div class="rm-card-note">${escHtml(it.note)}</div>
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>
      `
      )
      .join("");

    wrap.querySelectorAll(".rm-card").forEach((c) => {
      c.addEventListener("click", () => {
        clearSimDemoTimers();
        if (c.dataset.rmSpecial) {
          state.specialView = true;
        } else {
          state.specialView = false;
          state.passageId = c.dataset.rmId;
          state.qIndex = 0;
          state.openStep = 1;
          state.simStep = 1;
          state.simRevealLocate = false;
          state.simRevealHow = false;
          state.locateFeedback = null;
          state.revealAllOptions = false;
        }
        state.roadmapOpen = false;
        renderPractice();
      });
    });
  }

  function pulseLocateCircles() {
    requestAnimationFrame(() => {
      const els = document.querySelectorAll("#passageBody .locate-circle");
      els.forEach((el) => {
        el.classList.remove("locate-pulse");
        void el.offsetWidth;
        el.classList.add("locate-pulse");
      });
    });
  }

  function scrollToQuestionPara(q) {
    if (!q || !q.locatePara) return;
    requestAnimationFrame(() => {
      const pane = document.getElementById("passagePane");
      const el = document.getElementById(`para-${q.locatePara}`);
      if (!el) return;
      if (pane && pane.scrollHeight > pane.clientHeight + 10) {
        const targetTop = el.offsetTop - pane.clientHeight / 2 + el.clientHeight / 2;
        pane.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
      } else {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  function resetQuestionPaneScroll() {
    const qPane = document.getElementById("questionPane");
    if (qPane) qPane.scrollTop = 0;
  }

  function renderPractice() {
    renderRoadmap();
    renderPassageSelector();

    const workbench = document.getElementById("workbench");
    const specialPane = document.getElementById("specialSetPane");
    const legendBar = document.getElementById("legendBar");
    const modeControls = document.querySelector(".mode-controls");

    if (state.specialView) {
      workbench.classList.add("hidden");
      legendBar.classList.add("hidden");
      modeControls.classList.add("hidden");
      specialPane.classList.remove("hidden");
      renderSpecialDec12();
      return;
    }

    workbench.classList.remove("hidden");
    modeControls.classList.remove("hidden");
    specialPane.classList.add("hidden");

    const p = getCurrentPassage();
    const q = p.questions[state.qIndex] || p.questions[0];
    const rec = state.answers[`${p.id}_${q.num}`];
    const isSim = state.mode === "sim";
    const isBlind = state.mode === "blind";
    const isGuided = state.mode === "guided";
    const isBlindSubmitted = Boolean(state.blindSubmitted[p.id]);
    const hideHints = isBlind && !isBlindSubmitted;
    const allAnswered = p.questions.every((item) => Boolean(state.answers[`${p.id}_${item.num}`]));

    legendBar.classList.toggle("hidden", hideHints || !state.showLegend);

    const focusBtn = document.getElementById("focusOnlyBtn");
    if (focusBtn) {
      focusBtn.classList.toggle("hidden", hideHints);
      focusBtn.classList.toggle("active-pill", state.focusOnlyPara);
      focusBtn.textContent = state.focusOnlyPara ? "📄 展开全文" : "🎯 只看本段";
    }

    const mobPrev = document.getElementById("mobPrevQBtn");
    const mobNext = document.getElementById("mobNextQBtn");
    const mobFocus = document.getElementById("mobFocusBtn");
    if (mobPrev) mobPrev.disabled = state.qIndex === 0;
    if (mobNext) mobNext.disabled = state.qIndex >= p.questions.length - 1;
    if (mobFocus) {
      mobFocus.classList.toggle("hidden", hideHints);
      mobFocus.textContent = state.focusOnlyPara ? "📄 全文" : "🎯 只看本段";
    }

    // Mode buttons & toggles
    document.querySelectorAll(".mode-btn[data-mode]").forEach((b) => {
      b.classList.toggle("active", b.dataset.mode === state.mode);
    });
    const qTransEl = document.getElementById("qTransToggle");
    if (qTransEl) qTransEl.checked = state.showQTrans;
    document.getElementById("qTransToggleWrap")?.classList.toggle("hidden", isBlind);

    const unkEl = document.getElementById("unkMaskToggle");
    if (unkEl) unkEl.checked = state.maskUnknown;
    document.getElementById("unkMaskToggleWrap")?.classList.toggle("hidden", isBlind);

    const cirEl = document.getElementById("circleVocabToggle");
    if (cirEl) cirEl.checked = state.circleVocab;
    document.getElementById("circleVocabWrap")?.classList.toggle("hidden", isBlind);

    const locChEl = document.getElementById("locateChallengeToggle");
    if (locChEl) locChEl.checked = state.locateChallenge;
    document.getElementById("locateChallengeWrap")?.classList.toggle("hidden", !isSim);

    const knifeEl = document.getElementById("knifeToggle");
    knifeEl.checked = state.knifeOn;
    document.getElementById("knifeToggleWrap").classList.toggle("hidden", isBlind);

    // Passage Header & Strategy
    document.getElementById("passageTag").textContent = p.tag;
    document.getElementById("passageTitle").textContent = p.title;
    document.getElementById("passageMeta").textContent = p.meta;

    const banner = document.getElementById("passageStrategyBanner");
    banner.textContent = p.strategyBanner;
    // 真人模拟模式不做完不提前剧透整篇套路，免得影响独立做题
    banner.classList.toggle("hidden", hideHints || (isSim && !allAnswered));

    // Passage Body（完整干净原文 + 仅在当前定位步骤局部圈画）
    const bodyEl = document.getElementById("passageBody");
    const qKey = `${p.id}_${q.num}`;
    const enh = getQuestionEnhancement(p.id, q.num);
    const paraLocated = !isSim || !state.locateChallenge || Boolean(rec) || Boolean(state.foundParaForQ[qKey]);
    const simShowParaLoc = !isSim || state.simStep >= 2 || Boolean(rec);
    const simShowParaDecomp = !isSim || state.simStep >= 3 || Boolean(rec);
    const showGlobalMarks = isGuided || (isBlind && isBlindSubmitted);

    const useUnknownMask = !hideHints && state.maskUnknown;
    const useCircleVocab = !hideHints && state.circleVocab;
    const stemWordSet = getStemWordSet(q.stem);

    const keyEntries = getPassageKeyEntries(p);
    const multiEntries = keyEntries.filter((e) => e.isMulti);
    const singleKeyMap = new Map();
    for (const e of keyEntries) {
      if (!e.isMulti && !singleKeyMap.has(e.lower)) singleKeyMap.set(e.lower, e);
    }

    const paraLocateEntries = (enh.locateKeywords || []).map((kw) => {
      const phrase = kw.textEn || kw.en;
      return {
        phrase,
        lower: phrase.toLowerCase(),
        zh: kw.zh,
        shortZh: kw.zh.split(/[（(]/)[0].trim(),
        tip: kw.tip || "",
      };
    });
    const stemLocateEntries = (enh.locateKeywords || []).map((kw) => ({
      phrase: kw.en,
      lower: kw.en.toLowerCase(),
      zh: kw.zh,
      shortZh: kw.zh.split(/[（(]/)[0].trim(),
      tip: kw.tip || "",
    }));

    const basePassageOpts = {
      circleVocab: useCircleVocab,
      multiEntries,
      singleKeyMap,
      tapWords: hideHints ? false : "quiet",
    };

    bodyEl.className = "passage-body" + (hideHints ? " blind-mode" : state.knifeOn ? " knife-on" : "");

    const activeParaId = hideHints || !paraLocated || !simShowParaLoc ? null : q.locatePara;
    const activeLocPhrase = activeParaId ? q.locatePhrase : null;

    const locateFeedbackHtml =
      isSim && state.locateChallenge && state.locateFeedback
        ? `<div class="para-locate-feedback ${state.locateFeedback.type}">${escHtml(state.locateFeedback.text)}</div>`
        : "";

    bodyEl.innerHTML =
      locateFeedbackHtml +
      p.paragraphs
        .map((para, idx) => {
          if (state.focusOnlyPara && !hideHints && para.id !== q.locatePara) return "";
          const focused = para.id === activeParaId;
          const clickable = isSim && state.locateChallenge && !paraLocated;
          const showMarksForPara = !hideHints && (showGlobalMarks || (focused && simShowParaDecomp) || (state.knifeOn && (!isSim || simShowParaDecomp)));
          const paraKnifeOn = !hideHints && (state.knifeOn || (isSim && focused && simShowParaDecomp));
          const paraOpts = focused
            ? { ...basePassageOpts, locateEntries: paraLocateEntries, showLocateInlineZh: true }
            : basePassageOpts;
          const htmlText = renderMarkedText(
            para.text,
            para.marks,
            focused ? activeLocPhrase : null,
            showMarksForPara,
            useUnknownMask,
            stemWordSet,
            paraOpts
          );
          const focusBadge =
            focused && !hideHints
              ? `<span class="para-focus-badge">📍 第 ${q.num} 题定位处</span>`
              : "";
          return `
            <div class="para-block ${focused ? "para-focused" : ""} ${paraKnifeOn ? "para-knife-on" : ""} ${clickable ? "para-clickable" : ""}" id="para-${para.id}" data-paraid="${para.id}" data-paraidx="${idx}">
              <span class="para-num">P${idx + 1}</span>${focusBadge}<span>${htmlText}</span>
              ${state.showTrans ? `<div class="para-trans">${escHtml(para.zh)}</div>` : ""}
            </div>
          `;
        })
        .join("");

    // 提示栏：默认保持简洁，仅开启画圈重点词时统计数量
    const circleHintBar = document.getElementById("circleHintBar");
    if (circleHintBar) {
      if (hideHints) {
        circleHintBar.classList.add("hidden");
      } else if (useCircleVocab) {
        const circledEls = [...bodyEl.querySelectorAll(".vocab-circle")];
        const uniqueKeys = new Set(circledEls.map((el) => el.dataset.vword));
        const masteredCnt = [...uniqueKeys].filter((k) => state.masteredWords[k]).length;
        circleHintBar.classList.remove("hidden");
        circleHintBar.innerHTML = `
          <span>⭕ 已圈出 <strong>${uniqueKeys.size}</strong> 个重点词（红圈=本题定位词，橙圈=本篇考点，蓝圈=四级核心，<b>点击即可看中文</b>）</span>
          <span>已记住 <strong>${masteredCnt}/${uniqueKeys.size}</strong></span>
        `;
      } else {
        circleHintBar.classList.remove("hidden");
        circleHintBar.innerHTML = `
          <span>💡 <b>完整原文模式</b>：不会一上来拆段/打码，按右侧步骤模拟真人逐步定位 · <b>点击文章、题干或选项中任意英文词即可查中文与读音</b></span>
        `;
      }
    }

    // 自己找段落模式：点击段落判定是否为当前题对应段落
    if (isSim && state.locateChallenge && !paraLocated) {
      const targetIdx = p.paragraphs.findIndex((x) => x.id === q.locatePara);
      bodyEl.querySelectorAll(".para-block").forEach((block) => {
        block.addEventListener("click", (e) => {
          if (e.target.closest(".unk-word, .vocab-circle, .locate-circle")) return;
          const clickedId = block.dataset.paraid;
          const clickedIdx = Number(block.dataset.paraidx);
          if (clickedId === q.locatePara) {
            state.foundParaForQ[qKey] = true;
            if (state.simStep < 2) state.simStep = 2;
            state.locateFeedback = {
              type: "ok",
              text: `🎯 定位成功！第 ${q.num} 题就在 P${clickedIdx + 1} 段，已为你红圈标出定位词！`,
            };
          } else if (clickedIdx < targetIdx) {
            state.locateFeedback = {
              type: "hint",
              text: `还没到哦：P${clickedIdx + 1} 里没有同时对上题干关键词，按题文同序再往后找找！`,
            };
          } else {
            state.locateFeedback = {
              type: "hint",
              text: `找过头啦：P${clickedIdx + 1} 太靠后了，往前几段扫一下题干关键词！`,
            };
          }
          renderPractice();
        });
      });
    }

    // 点击生词偷看原词；若已偷看再点则弹出中文释义
    bodyEl.querySelectorAll(".unk-word").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const w = el.dataset.word;
        if (state.peekedWords[w]) {
          const hit = lookupAnyWord(w);
          if (hit) {
            el.dataset.vword = hit.key;
            el.dataset.vdisplay = el.textContent;
            el.dataset.vzh = hit.zh;
            el.dataset.vtip = hit.tip || "";
            el.dataset.vkind = hit.kind;
            openWordPopover(el);
            return;
          }
        }
        state.peekedWords[w] = !state.peekedWords[w];
        el.classList.toggle("peeked", state.peekedWords[w]);
      });
    });

    // 点击任意可查词 / 定位词弹出中文释义
    bindCircleWordClicks(bodyEl);

    // Passage Vocab：仅在全部解析模式、本篇全部做完、或手动解锁后显示，避免一上来把词汇直接发出来
    const vBox = document.getElementById("passageVocabBox");
    const canShowVocab = isGuided || allAnswered || (isBlind && isBlindSubmitted) || Boolean(state.vocabUnlocked[p.id]);
    if (hideHints) {
      vBox.classList.add("hidden");
    } else if (!canShowVocab) {
      vBox.classList.remove("hidden");
      const doneCnt = p.questions.filter((item) => state.answers[`${p.id}_${item.num}`]).length;
      vBox.innerHTML = `
        <div class="vocab-locked-hint">
          <span>🔒 本篇核心词汇与替换词表已隐藏（当前进度 ${doneCnt}/${p.questions.length} 题，做完本篇自动解锁复盘，避免剧透）</span>
          <button type="button" class="btn-ghost btn-sm" id="unlockVocabBtn">提前查看词汇</button>
        </div>
      `;
      document.getElementById("unlockVocabBtn")?.addEventListener("click", () => {
        state.vocabUnlocked[p.id] = true;
        renderPractice();
      });
    } else {
      vBox.classList.remove("hidden");
      vBox.innerHTML = `
        <h4>📌 本篇复盘：选项必记高频替换 & 信号词</h4>
        <div class="pv-list">
          ${p.vocab
            .map((v) => `<div class="pv-item"><strong>${escHtml(v.en)}</strong><br/>${escHtml(v.zh)}</div>`)
            .join("")}
        </div>
      `;
    }

    // Question Nav Pills
    const qNav = document.getElementById("qNav");
    qNav.innerHTML = p.questions
      .map((item, idx) => {
        const qRec = state.answers[`${p.id}_${item.num}`];
        let cls = "q-pill";
        if (idx === state.qIndex) cls += " active";
        if (qRec && (!isBlind || isBlindSubmitted)) {
          cls += qRec.correct ? " done-ok" : " done-err";
        }
        return `<button type="button" class="${cls}" data-qi="${idx}">第 ${item.num} 题</button>`;
      })
      .join("");

    qNav.querySelectorAll(".q-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        clearSimDemoTimers();
        state.qIndex = Number(btn.dataset.qi);
        state.openStep = 1;
        state.simStep = 1;
        state.simRevealLocate = false;
        state.simRevealHow = false;
        state.locateFeedback = null;
        state.revealAllOptions = false;
        closeWordPopover();
        renderPractice();
        resetQuestionPaneScroll();
      });
    });

    // Question Card
    const qCard = document.getElementById("qCard");
    const effectiveSimStep = rec ? Math.max(state.simStep, 4) : state.simStep;
    const showVerdicts = !hideHints && (Boolean(rec) || state.revealAllOptions || (isSim && effectiveSimStep >= 4));
    const showStemLocate = !hideHints && (!isSim || effectiveSimStep >= 1);

    const stemOpts = {
      circleVocab: useCircleVocab,
      multiEntries,
      singleKeyMap,
      locateEntries: showStemLocate ? stemLocateEntries : [],
      tapWords: hideHints ? false : "all",
    };

    const optOpts = {
      circleVocab: useCircleVocab,
      multiEntries,
      singleKeyMap,
      locateEntries: showStemLocate ? stemLocateEntries : [],
      tapWords: hideHints ? false : "content",
    };

    // 定位词中英对照芯片条
    let locateKwBarHtml = "";
    if (showStemLocate && enh.locateKeywords && enh.locateKeywords.length) {
      const chipsHtml = enh.locateKeywords
        .map((kw, ki) => {
          const hasDiffOrigin = kw.textEn && kw.textEn.toLowerCase() !== kw.en.toLowerCase();
          const showOriginHint = hasDiffOrigin && (!isSim || effectiveSimStep >= 2);
          return `
            <div class="lkw-chip" data-lkw-idx="${ki}" title="${escHtml(kw.tip || "点击回原文定位此词")}">
              <span class="lkw-en">${escHtml(kw.en)}</span>
              <span class="lkw-eq">＝</span>
              <span class="lkw-zh">${escHtml(kw.zh)}</span>
              ${showOriginHint ? `<span class="lkw-origin">→ 原文: ${escHtml(kw.textEn)}</span>` : ""}
              <button type="button" class="lkw-speak-btn" data-speak="${escHtml(kw.en)}" title="朗读定位词">🔊</button>
            </div>
          `;
        })
        .join("");
      locateKwBarHtml = `
        <div class="locate-kw-bar">
          <div class="lkw-head">
            <span class="lkw-label">🎯 本题定位词（点击芯片直达原文位置）</span>
          </div>
          <div class="lkw-chips">${chipsHtml}</div>
        </div>
      `;
    }

    let scaffoldHtml = "";
    if (isGuided) {
      scaffoldHtml = `
        <div class="scaffold-steps">
          <div class="sc-step">
            <button type="button" class="sc-head" data-step="1">
              <span>第1步 · 看题干圈线索</span>
              <span>${state.openStep === 1 ? "▾" : "▸"}</span>
            </button>
            ${state.openStep === 1 ? `<div class="sc-body">${q.steps.step1}</div>` : ""}
          </div>
          <div class="sc-step">
            <button type="button" class="sc-head" data-step="2">
              <span>第2步 · 原文精准定位</span>
              <span>${state.openStep === 2 ? "▾" : "▸"}</span>
            </button>
            ${
              state.openStep === 2
                ? `<div class="sc-body">${q.steps.step2}<div><button type="button" class="locate-btn" id="jumpLocateBtn">🎯 滚动并高亮定位句</button></div></div>`
                : ""
            }
          </div>
          <div class="sc-step">
            <button type="button" class="sc-head" data-step="3">
              <span>第3步 · 初中词汇手术刀（看对象·态度·逻辑）</span>
              <span>${state.openStep === 3 ? "▾" : "▸"}</span>
            </button>
            ${state.openStep === 3 ? `<div class="sc-body">${q.steps.step3}</div>` : ""}
          </div>
        </div>
      `;
    } else if (isSim) {
      const stepLabels = [
        { s: 0, label: "0 原始卷面" },
        { s: 1, label: "1 圈定位词" },
        { s: 2, label: "2 原文定位" },
        { s: 3, label: "3 拆关键句" },
        { s: 4, label: "4 比对答案" },
      ];
      const stepperHtml = stepLabels
        .map(
          (item) =>
            `<button type="button" class="sim-step-dot ${effectiveSimStep === item.s ? "active" : effectiveSimStep > item.s ? "done" : ""}" data-simstep="${item.s}">${item.label}</button>`
        )
        .join("");

      const nextBtnTextMap = {
        0: "👉 第1步：先在题干圈出定位词",
        1: "👉 第2步：带着定位词，回原文扫出位置",
        2: "👉 第3步：只拆这1句（砍废话·看对象逻辑）",
        3: "👉 第4步：比对选项排错，核对答案",
      };
      const nextBtnHtml =
        effectiveSimStep < 4
          ? `<button type="button" class="sim-next-btn" id="simNextStepBtn">${nextBtnTextMap[effectiveSimStep]}</button>`
          : state.qIndex < p.questions.length - 1
          ? `<button type="button" class="sim-next-btn is-done" id="simGoNextQBtn">✅ 下一题（恢复干净原文） →</button>`
          : "";

      let stepNoteHtml = "";
      if (effectiveSimStep === 0) {
        stepNoteHtml = `<div class="sim-hint-box">📄 <strong>原始卷面：</strong>左侧是完整真题原文，先自己通读题干与选项（点击任意单词可查中文）。</div>`;
      } else if (effectiveSimStep === 1) {
        stepNoteHtml = `<div class="sim-hint-box"><strong>① 先看题干圈线索：</strong>${q.steps.step1}<div class="sim-sub-tip">此时左侧原文保持干净不剧透，带着上面红圈定位词去原文扫读吧！</div></div>`;
      } else if (effectiveSimStep === 2) {
        stepNoteHtml = `<div class="sim-hint-box"><strong>② 回完整原文精准定位：</strong>${q.steps.step2}</div>`;
      } else if (effectiveSimStep >= 3) {
        stepNoteHtml = `<div class="sim-hint-box"><strong>③ 只拆这1句（不动其他段）：</strong>${q.steps.step3}</div>`;
      }

      scaffoldHtml = `
        <div class="sim-stepper" role="group" aria-label="真人做题步骤">${stepperHtml}</div>
        <div class="sim-action-row">
          ${nextBtnHtml}
          <button type="button" class="sim-play-btn" id="simPlayBtn">▶ 自动演示</button>
        </div>
        ${stepNoteHtml}
      `;
    }

    const optsHtml = ["A", "B", "C", "D"]
      .map((letter) => {
        const opt = q.options[letter];
        const isSelected = rec?.choice === letter;
        let cls = "opt-card";
        if (hideHints) {
          if (isSelected) cls += " selected";
        } else if (showVerdicts) {
          if (letter === q.answer) cls += " correct";
          else if (isSelected) cls += " wrong";
        } else if (isSelected) {
          cls += " selected";
        }
        const isRight = letter === q.answer;
        const optZhText = enh.optionsZh && enh.optionsZh[letter] ? enh.optionsZh[letter] : "";
        return `
          <div class="${cls}" data-opt="${letter}">
            <div class="opt-top">
              <span class="opt-letter">${letter}</span>
              <span class="opt-en">${escWithMask(opt.text, false, null, optOpts)}</span>
              <button type="button" class="opt-pick-btn ${isSelected ? "is-picked" : ""}" data-opt="${letter}">${isSelected ? "✓ 已选" : "选 " + letter}</button>
            </div>
            ${!hideHints && state.showQTrans && optZhText ? `<div class="opt-zh">${escHtml(optZhText)}</div>` : ""}
            ${
              showVerdicts
                ? `<div class="opt-verdict">
                    <span class="verdict-badge ${isRight ? "vb-ok" : "vb-err"}">${isRight ? "✅ " : "❌ "}${escHtml(opt.tag)}</span>
                    <span>${escHtml(opt.reason)}</span>
                   </div>`
                : ""
            }
          </div>
        `;
      })
      .join("");

    // Blind mode submit summary
    let blindFooterHtml = "";
    if (isBlind) {
      const answeredCount = p.questions.filter((item) => state.answers[`${p.id}_${item.num}`]).length;
      if (!isBlindSubmitted) {
        blindFooterHtml = `
          <div class="blind-summary">
            盲刷模式已屏蔽所有划线和废话提示。当前本篇已答 <strong>${answeredCount}/5</strong> 题。
            <div style="margin-top:8px; display:flex; gap:8px;">
              <button type="button" class="btn-primary btn-sm" id="submitBlindBtn">交卷看得分</button>
              <button type="button" class="btn-ghost btn-sm" id="resetPassageBtn">清空本篇重刷</button>
            </div>
          </div>
        `;
      } else {
        const okCount = p.questions.filter((item) => state.answers[`${p.id}_${item.num}`]?.correct).length;
        blindFooterHtml = `
          <div class="blind-summary">
            本篇盲刷得分：<strong>${okCount} / 5</strong>（约 ${(okCount * 14.2).toFixed(1)} 分）。
            <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn-primary btn-sm" id="goGuidedReviewBtn">切回全部解析复盘 →</button>
              <button type="button" class="btn-ghost btn-sm" id="resetPassageBtn">清空再刷一遍</button>
            </div>
          </div>
        `;
      }
    }

    const qTagLabel = hideHints
      ? `第 ${q.num} 题（盲刷中）`
      : isSim && !rec && effectiveSimStep < 2
      ? `第 ${q.num} 题 · 先看题干圈定位词`
      : isSim && !rec
      ? `第 ${q.num} 题 · 原文 ${q.locatePara.toUpperCase()} 段`
      : escHtml(q.typeTag);

    qCard.innerHTML = `
      <div class="q-meta-row">
        <span class="q-type-tag">${qTagLabel}</span>
        <div class="q-meta-right">
          ${!hideHints ? `<button type="button" class="btn-tiny q-trans-pill ${state.showQTrans ? "active" : ""}" id="qCardTransBtn">🈺 译文：${state.showQTrans ? "开" : "关"}</button>` : ""}
          <span style="font-size:12px; color:var(--ink-3);">第 ${state.qIndex + 1} / ${p.questions.length} 题</span>
        </div>
      </div>
      <h3 class="q-stem">${q.num}. ${escWithMask(q.stem, false, null, stemOpts)}</h3>
      ${!hideHints && state.showQTrans ? `<p class="stem-cn">译：${escHtml(q.stemCn)}</p>` : ""}
      ${locateKwBarHtml}
      ${scaffoldHtml}
      ${!hideHints ? `<div class="opt-hint-line">💡 点击任意英文单词可查中文释义与发音 · 点击字母 / 中文译文 / 右侧按钮选答案</div>` : ""}
      <div class="options-list">${optsHtml}</div>
      <div class="q-footer">
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn-ghost btn-sm" id="prevQBtn" ${state.qIndex === 0 ? "disabled" : ""}>← 上一题</button>
          <button type="button" class="btn-ghost btn-sm" id="nextQBtn" ${state.qIndex === p.questions.length - 1 ? "disabled" : ""}>下一题 →</button>
        </div>
        ${
          !hideHints && !showVerdicts
            ? `<button type="button" class="btn-tiny" id="revealVerdictBtn">直接看答案与排错</button>`
            : ""
        }
      </div>
      ${blindFooterHtml}
    `;

    // Bind QCard events
    bindCircleWordClicks(qCard);

    document.getElementById("qCardTransBtn")?.addEventListener("click", () => {
      state.showQTrans = !state.showQTrans;
      renderPractice();
    });

    qCard.querySelectorAll(".lkw-speak-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        speakWord(btn.dataset.speak);
      });
    });

    qCard.querySelectorAll(".lkw-chip").forEach((chip) => {
      chip.addEventListener("click", (e) => {
        if (e.target.closest(".lkw-speak-btn")) return;
        if (isSim && state.simStep < 2) {
          state.simStep = 2;
          state.foundParaForQ[qKey] = true;
          state.locateFeedback = null;
          renderPractice();
        }
        scrollToQuestionPara(q);
        pulseLocateCircles();
      });
    });

    qCard.querySelectorAll(".sim-step-dot").forEach((btn) => {
      btn.addEventListener("click", () => {
        clearSimDemoTimers();
        const s = Number(btn.dataset.simstep);
        state.simStep = s;
        if (s >= 2) {
          state.foundParaForQ[qKey] = true;
          state.locateFeedback = null;
        }
        renderPractice();
        if (s === 2) {
          scrollToQuestionPara(q);
          pulseLocateCircles();
        }
      });
    });

    document.getElementById("simNextStepBtn")?.addEventListener("click", () => {
      clearSimDemoTimers();
      const nextS = Math.min(4, effectiveSimStep + 1);
      state.simStep = nextS;
      if (nextS >= 2) {
        state.foundParaForQ[qKey] = true;
        state.locateFeedback = null;
      }
      renderPractice();
      if (nextS === 2) {
        scrollToQuestionPara(q);
        pulseLocateCircles();
      }
    });

    document.getElementById("simGoNextQBtn")?.addEventListener("click", () => {
      stepQuestion(1);
    });

    qCard.querySelectorAll(".unk-word").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const w = el.dataset.word;
        state.peekedWords[w] = !state.peekedWords[w];
        el.classList.toggle("peeked", state.peekedWords[w]);
      });
    });

    qCard.querySelectorAll(".sc-head").forEach((btn) => {
      btn.addEventListener("click", () => {
        const s = Number(btn.dataset.step);
        state.openStep = state.openStep === s ? 0 : s;
        renderPractice();
      });
    });

    document.getElementById("simPlayBtn")?.addEventListener("click", () => {
      clearSimDemoTimers();
      state.simStep = 1;
      renderPractice();
      const t1 = setTimeout(() => {
        if (state.mode !== "sim") return;
        state.simStep = 2;
        state.foundParaForQ[qKey] = true;
        state.locateFeedback = null;
        renderPractice();
        scrollToQuestionPara(q);
        pulseLocateCircles();
      }, 950);
      const t2 = setTimeout(() => {
        if (state.mode !== "sim") return;
        state.simStep = 3;
        renderPractice();
      }, 2150);
      state.simDemoTimers.push(t1, t2);
    });

    const jumpBtn = document.getElementById("jumpLocateBtn");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => {
        scrollToQuestionPara(q);
        pulseLocateCircles();
      });
    }

    qCard.querySelectorAll(".opt-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (!e.target.closest(".opt-pick-btn") && e.target.closest(".vocab-circle, .locate-circle, .word-tap, .word-quiet")) return;
        const choice = card.dataset.opt;
        state.answers[`${p.id}_${q.num}`] = {
          choice,
          correct: choice === q.answer,
        };
        if (isSim && state.simStep < 4) state.simStep = 4;
        saveAnswers();
        updateGlobalStats();
        renderPractice();
      });
    });

    document.getElementById("prevQBtn")?.addEventListener("click", () => stepQuestion(-1));
    document.getElementById("nextQBtn")?.addEventListener("click", () => stepQuestion(1));

    document.getElementById("revealVerdictBtn")?.addEventListener("click", () => {
      state.revealAllOptions = true;
      if (isSim && state.simStep < 4) state.simStep = 4;
      renderPractice();
    });

    document.getElementById("submitBlindBtn")?.addEventListener("click", () => {
      state.blindSubmitted[p.id] = true;
      if (state.timerRunning) toggleTimer();
      renderPractice();
    });

    document.getElementById("goGuidedReviewBtn")?.addEventListener("click", () => {
      state.mode = "guided";
      renderPractice();
    });

    document.getElementById("resetPassageBtn")?.addEventListener("click", () => {
      for (const item of p.questions) {
        delete state.answers[`${p.id}_${item.num}`];
      }
      state.blindSubmitted[p.id] = false;
      state.vocabUnlocked[p.id] = false;
      state.simRevealLocate = false;
      state.simRevealHow = false;
      state.qIndex = 0;
      saveAnswers();
      updateGlobalStats();
      renderPractice();
    });
  }

  // Render 25.12 Set 1 & 2 Special Drills
  function renderSpecialDec12() {
    const container = document.getElementById("specialSetPane");
    container.innerHTML = `
      <div class="special-banner">
        <h2 style="margin:0 0 6px;">2025年12月 第1套 & 第2套（4篇20题）核心套路特训卡</h2>
        <p style="margin:0; font-size:14px; color:var(--ink-2);">
          这4篇汇总了2025年12月第1、2套的真实考题、核心原句片段与UP主逐题“对象·态度·逻辑”破题法（尤其是<strong>定语从句防偷换主语</strong>、<strong>rarely = give little thought</strong>、<strong>排除法秒杀</strong>）。
        </p>
      </div>
      <div class="special-grid">
        ${DATA.specialDec12
          .map(
            (card) => `
          <article class="special-card">
            <span class="passage-tag">${escHtml(card.tag)}</span>
            <h3>${escHtml(card.title)}</h3>
            <div class="special-excerpt">${escHtml(card.excerpt)}</div>
            ${card.items
              .map(
                (it) => `
              <div class="special-q-item">
                <strong>${escHtml(it.q)}</strong>
                <div>${it.tip}</div>
              </div>
            `
              )
              .join("")}
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  // Render Vocab Bank (Quiz Mode + Masked Flashcards)
  function renderVocab() {
    const grid = document.getElementById("vocabGrid");
    const quizBox = document.getElementById("vocabQuizBox");
    const maskBtn = document.getElementById("toggleMaskBtn");
    const quizModeBtn = document.getElementById("vocabModeQuizBtn");
    const cardsModeBtn = document.getElementById("vocabModeCardsBtn");

    quizModeBtn?.classList.toggle("active", state.vocabMode === "quiz");
    cardsModeBtn?.classList.toggle("active", state.vocabMode === "cards");

    const list =
      state.vocabCat === "all"
        ? DATA.vocabBank
        : DATA.vocabBank.filter((v) => v.cat === state.vocabCat);

    const catLabel = {
      signal: "逻辑/态度信号词",
      neg: "隐形否定与词缀",
      paraphrase: "25–26同义替换",
    };

    if (state.vocabMode === "quiz") {
      grid.classList.add("hidden");
      maskBtn?.classList.add("hidden");
      quizBox.classList.remove("hidden");

      if (!list.length) {
        quizBox.innerHTML = `<div class="vocab-quiz-card">当前分类暂无词条。</div>`;
        return;
      }

      const idx = ((state.vocabQuizIdx % list.length) + list.length) % list.length;
      const target = list[idx];
      // 稳定抽3个干扰项
      const pool = DATA.vocabBank.filter((item) => item.en !== target.en);
      const distractors = [];
      for (let i = 0; i < pool.length && distractors.length < 3; i++) {
        const pick = pool[(idx * 7 + i * 5 + state.vocabQuizSeed) % pool.length];
        if (!distractors.some((d) => d.en === pick.en)) distractors.push(pick);
      }
      const choices = [
        { zh: target.zh, ok: true },
        ...distractors.map((d) => ({ zh: d.zh, ok: false })),
      ];
      // 确定性打乱位置，选完重渲染不跳动
      const rot = (idx + state.vocabQuizSeed) % choices.length;
      const ordered = choices.slice(rot).concat(choices.slice(0, rot));
      const pickedIdx = state.vocabQuizPicked;

      quizBox.innerHTML = `
        <div class="vocab-quiz-card">
          <div class="vq-top">
            <span>⚡ 第 ${idx + 1} / ${list.length} 题 · ${catLabel[target.cat] || ""}</span>
            <span>连对 <strong>${state.vocabStreak}</strong> ｜ 累计 ${state.vocabTotalOk}/${state.vocabTotalDone}</span>
          </div>
          <div style="font-size:13px; color:var(--ink-3);">遇到这个词/信号结构，在考场里立刻反应成什么意思？</div>
          <div class="vq-word">${escHtml(target.en)}</div>
          <div class="vq-opts">
            ${ordered
              .map((ch, i) => {
                let cls = "vq-opt";
                if (pickedIdx !== null) {
                  if (ch.ok) cls += " correct";
                  else if (pickedIdx === i) cls += " wrong";
                }
                return `<button type="button" class="${cls}" data-vqi="${i}">${String.fromCharCode(65 + i)}. ${escHtml(ch.zh)}</button>`;
              })
              .join("")}
          </div>
          ${
            pickedIdx !== null
              ? `<div class="vq-tip"><strong>真题秒杀用法：</strong>${escHtml(target.tip)}</div>`
              : ""
          }
          <div style="margin-top:16px; display:flex; justify-content:space-between; align-items:center;">
            <button type="button" class="btn-ghost btn-sm" id="vqPrevBtn">← 上一词</button>
            <button type="button" class="btn-primary btn-sm" id="vqNextBtn">下一词 →</button>
          </div>
        </div>
      `;

      quizBox.querySelectorAll(".vq-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (state.vocabQuizPicked !== null) return;
          const i = Number(btn.dataset.vqi);
          state.vocabQuizPicked = i;
          state.vocabTotalDone++;
          if (ordered[i].ok) {
            state.vocabTotalOk++;
            state.vocabStreak++;
          } else {
            state.vocabStreak = 0;
          }
          renderVocab();
        });
      });

      document.getElementById("vqPrevBtn")?.addEventListener("click", () => {
        state.vocabQuizIdx = (idx - 1 + list.length) % list.length;
        state.vocabQuizPicked = null;
        renderVocab();
      });

      document.getElementById("vqNextBtn")?.addEventListener("click", () => {
        state.vocabQuizIdx = (idx + 1) % list.length;
        state.vocabQuizPicked = null;
        state.vocabQuizSeed++;
        renderVocab();
      });
      return;
    }

    quizBox.classList.add("hidden");
    grid.classList.remove("hidden");
    maskBtn?.classList.remove("hidden");
    grid.className = "vocab-grid" + (state.maskZh ? " mask-zh" : "");

    grid.innerHTML = list
      .map(
        (v) => `
        <div class="vocab-card" title="点击显示/遮罩中文">
          <div class="vocab-card-top">
            <span class="vocab-en">${escHtml(v.en)}</span>
            <span class="vocab-cat">${catLabel[v.cat] || ""}</span>
          </div>
          <p class="vocab-zh">${escHtml(v.zh)}</p>
          <p class="vocab-tip">${escHtml(v.tip)}</p>
        </div>
      `
      )
      .join("");

    grid.querySelectorAll(".vocab-card").forEach((card) => {
      card.addEventListener("click", () => {
        card.classList.toggle("revealed");
      });
    });
  }

  // 画圈重点词：点击弹出中文释义气泡（不剧透整张表）
  function closeWordPopover() {
    const pop = document.getElementById("wordPopover");
    if (pop) pop.classList.add("hidden");
  }

  function speakWord(text) {
    try {
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    } catch {
      // ignore speech errors
    }
  }

  function openWordPopover(targetEl) {
    const pop = document.getElementById("wordPopover");
    if (!pop || !targetEl) return;

    const vword = targetEl.dataset.vword || "";
    const vdisplay = targetEl.dataset.vdisplay || vword;
    const vzh = targetEl.dataset.vzh || "";
    const vtip = targetEl.dataset.vtip || "";
    const vkind = targetEl.dataset.vkind || "core";
    const mastered = Boolean(state.masteredWords[vword]);

    const badgeMap = {
      locate: { cls: "locate", text: "🎯 本题定位词" },
      key: { cls: "key", text: "📌 本篇考点" },
      core: { cls: "core", text: "⭕ 四级必背" },
      basic: { cls: "basic", text: "📖 单词释义" },
    };
    const badgeInfo = badgeMap[vkind] || badgeMap.core;

    pop.innerHTML = `
      <div class="wp-head">
        <span class="wp-word">${escHtml(vdisplay)}</span>
        <span class="wp-badge ${badgeInfo.cls}">${badgeInfo.text}</span>
      </div>
      <p class="wp-zh">${escHtml(vzh)}</p>
      ${vtip ? `<p class="wp-tip">${escHtml(vtip)}</p>` : ""}
      <div class="wp-actions">
        <div style="display:flex; gap:6px;">
          <button type="button" class="btn-tiny" id="wpSpeakBtn">🔊 读音</button>
          ${vkind === "key" || vkind === "core" ? `<button type="button" class="btn-tiny" id="wpMasterBtn">${mastered ? "↩️ 取消已记" : "✅ 我记住了"}</button>` : ""}
        </div>
        <button type="button" class="btn-tiny" id="wpCloseBtn">关闭</button>
      </div>
    `;

    pop.classList.remove("hidden");

    const rect = targetEl.getBoundingClientRect();
    const popW = Math.min(300, window.innerWidth - 24);
    const popH = pop.offsetHeight || 160;
    let left = rect.left + rect.width / 2 - popW / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - popW - 12));
    let top = rect.bottom + 8;
    if (top + popH > window.innerHeight - 12) {
      top = Math.max(12, rect.top - popH - 8);
    }
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;

    document.getElementById("wpSpeakBtn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      speakWord(vdisplay);
    });

    document.getElementById("wpMasterBtn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      state.masteredWords[vword] = !state.masteredWords[vword];
      saveMasteredWords();
      closeWordPopover();
      renderPractice();
    });

    document.getElementById("wpCloseBtn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      closeWordPopover();
    });
  }

  function bindCircleWordClicks(container) {
    if (!container) return;
    container.querySelectorAll(".locate-circle, .vocab-circle, .word-tap, .word-quiet").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        openWordPopover(el);
      });
    });
  }

  // Timer
  function toggleTimer() {
    const btn = document.getElementById("timerToggleBtn");
    if (state.timerRunning) {
      clearInterval(state.timerHandle);
      state.timerRunning = false;
      btn.textContent = "继续计时";
    } else {
      state.timerRunning = true;
      btn.textContent = "暂停";
      state.timerHandle = setInterval(() => {
        state.timerSec++;
        const m = String(Math.floor(state.timerSec / 60)).padStart(2, "0");
        const s = String(state.timerSec % 60).padStart(2, "0");
        document.getElementById("timerDisplay").textContent = `${m}:${s}`;
      }, 1000);
    }
  }

  function applyDisplayPrefs() {
    if (typeof document === "undefined" || !document.body) return;
    document.body.classList.toggle("dark-mode", state.darkMode);
    document.body.classList.toggle("large-font", state.largeFont);
    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) themeBtn.textContent = state.darkMode ? "☀️ 日间" : "🌙 夜间";
    const fontBtn = document.getElementById("fontSizeToggleBtn");
    if (fontBtn) {
      fontBtn.textContent = state.largeFont ? "A-" : "A+";
      fontBtn.classList.toggle("active-pill", state.largeFont);
    }
  }

  function stepQuestion(delta) {
    clearSimDemoTimers();
    const p = getCurrentPassage();
    const next = state.qIndex + delta;
    if (next < 0 || next >= p.questions.length) return;
    state.qIndex = next;
    state.openStep = 1;
    state.simStep = 1;
    state.simRevealLocate = false;
    state.simRevealHow = false;
    state.locateFeedback = null;
    state.revealAllOptions = false;
    closeWordPopover();
    renderPractice();
    resetQuestionPaneScroll();
  }

  // Bind global controls
  function init() {
    applyDisplayPrefs();

    document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
      state.darkMode = !state.darkMode;
      try {
        localStorage.setItem(THEME_KEY, state.darkMode ? "dark" : "light");
      } catch {
        // ignore
      }
      applyDisplayPrefs();
    });

    document.getElementById("fontSizeToggleBtn")?.addEventListener("click", () => {
      state.largeFont = !state.largeFont;
      try {
        localStorage.setItem(FONT_KEY, state.largeFont ? "1" : "0");
      } catch {
        // ignore
      }
      applyDisplayPrefs();
    });

    document.getElementById("mobileToolsToggleBtn")?.addEventListener("click", () => {
      document.getElementById("extraTogglesWrap")?.classList.toggle("open");
    });

    document.getElementById("mobPrevQBtn")?.addEventListener("click", () => stepQuestion(-1));
    document.getElementById("mobNextQBtn")?.addEventListener("click", () => stepQuestion(1));
    document.getElementById("mobFocusBtn")?.addEventListener("click", () => {
      state.focusOnlyPara = !state.focusOnlyPara;
      renderPractice();
    });
    document.getElementById("mobSpeakBtn")?.addEventListener("click", () => {
      const p = getCurrentPassage();
      const q = p.questions[state.qIndex] || p.questions[0];
      const para = p.paragraphs.find((x) => x.id === q.locatePara) || p.paragraphs[0];
      const btn = document.getElementById("mobSpeakBtn");
      if (state.speakingParaId === para.id) {
        try { window.speechSynthesis?.cancel(); } catch {}
        state.speakingParaId = null;
        if (btn) btn.textContent = "🔊 听本段";
        return;
      }
      state.speakingParaId = para.id;
      if (btn) btn.textContent = "⏹ 停止";
      try {
        if (window.speechSynthesis) {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(para.text);
          u.lang = "en-US";
          u.rate = 0.92;
          u.onend = () => {
            state.speakingParaId = null;
            const b = document.getElementById("mobSpeakBtn");
            if (b) b.textContent = "🔊 听本段";
          };
          window.speechSynthesis.speak(u);
        }
      } catch {
        // ignore
      }
    });

    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    document.getElementById("startFirstPassageBtn").addEventListener("click", () => {
      state.specialView = false;
      state.passageId = DATA.passages[0].id;
      switchView("practice");
    });

    document.getElementById("scrollToDrillBtn").addEventListener("click", () => {
      document.getElementById("warmupSection").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("resetWarmupBtn").addEventListener("click", () => {
      state.warmupPicked = {};
      renderWarmup();
    });

    document.getElementById("passageSelect")?.addEventListener("change", (e) => {
      clearSimDemoTimers();
      if (e.target.value === "__special__") {
        state.specialView = true;
      } else {
        state.specialView = false;
        state.passageId = e.target.value;
        state.qIndex = 0;
        state.openStep = 1;
        state.simStep = 1;
        state.simRevealLocate = false;
        state.simRevealHow = false;
        state.locateFeedback = null;
        state.revealAllOptions = false;
      }
      renderPractice();
    });

    document.getElementById("prevPassageBtn")?.addEventListener("click", () => {
      clearSimDemoTimers();
      const list = getFilteredPassages();
      const idx = list.findIndex((p) => p.id === state.passageId);
      if (idx > 0) {
        state.specialView = false;
        state.passageId = list[idx - 1].id;
        state.qIndex = 0;
        state.simStep = 1;
        state.simRevealLocate = false;
        state.simRevealHow = false;
        state.locateFeedback = null;
        renderPractice();
      }
    });

    document.getElementById("nextPassageBtn")?.addEventListener("click", () => {
      clearSimDemoTimers();
      const list = getFilteredPassages();
      const idx = list.findIndex((p) => p.id === state.passageId);
      if (idx >= 0 && idx < list.length - 1) {
        state.specialView = false;
        state.passageId = list[idx + 1].id;
        state.qIndex = 0;
        state.simStep = 1;
        state.simRevealLocate = false;
        state.simRevealHow = false;
        state.locateFeedback = null;
        renderPractice();
      }
    });

    document.getElementById("focusOnlyBtn")?.addEventListener("click", () => {
      state.focusOnlyPara = !state.focusOnlyPara;
      renderPractice();
    });

    document.getElementById("toggleLegendBtn")?.addEventListener("click", () => {
      state.showLegend = !state.showLegend;
      renderPractice();
    });

    document.getElementById("closeRoadmapBtn")?.addEventListener("click", () => {
      state.roadmapOpen = false;
      renderRoadmap();
    });

    document.querySelectorAll(".mode-btn[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        clearSimDemoTimers();
        state.mode = btn.dataset.mode;
        if (state.mode === "sim") state.simStep = 1;
        if (state.mode === "blind" && !state.timerRunning) {
          state.timerSec = 0;
          document.getElementById("timerDisplay").textContent = "00:00";
          toggleTimer();
        }
        renderPractice();
      });
    });

    document.getElementById("qTransToggle")?.addEventListener("change", (e) => {
      state.showQTrans = e.target.checked;
      renderPractice();
    });

    document.getElementById("circleVocabToggle")?.addEventListener("change", (e) => {
      state.circleVocab = e.target.checked;
      closeWordPopover();
      renderPractice();
    });

    document.getElementById("unkMaskToggle")?.addEventListener("change", (e) => {
      state.maskUnknown = e.target.checked;
      renderPractice();
    });

    document.getElementById("locateChallengeToggle")?.addEventListener("change", (e) => {
      state.locateChallenge = e.target.checked;
      state.locateFeedback = null;
      renderPractice();
    });

    document.getElementById("vocabModeQuizBtn")?.addEventListener("click", () => {
      state.vocabMode = "quiz";
      renderVocab();
    });

    document.getElementById("vocabModeCardsBtn")?.addEventListener("click", () => {
      state.vocabMode = "cards";
      renderVocab();
    });

    document.getElementById("knifeToggle").addEventListener("change", (e) => {
      state.knifeOn = e.target.checked;
      renderPractice();
    });

    document.getElementById("toggleAllTransBtn").addEventListener("click", () => {
      state.showTrans = !state.showTrans;
      renderPractice();
    });

    document.getElementById("timerToggleBtn").addEventListener("click", toggleTimer);

    document.getElementById("toggleRoadmapBtn")?.addEventListener("click", () => {
      state.roadmapOpen = !state.roadmapOpen;
      renderRoadmap();
    });

    document.querySelectorAll(".yf-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.yearFilter = btn.dataset.year;
        document.querySelectorAll(".yf-chip").forEach((b) => b.classList.toggle("active", b === btn));
        const list = DATA.passages.filter((p) => {
          if (state.yearFilter === "2026") return p.id.startsWith("26");
          if (state.yearFilter === "2025") return p.id.startsWith("25");
          return true;
        });
        if (list.length && !list.some((p) => p.id === state.passageId)) {
          state.specialView = false;
          state.passageId = list[0].id;
          state.qIndex = 0;
          state.openStep = 1;
          state.revealAllOptions = false;
        }
        renderPractice();
      });
    });

    document.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.vocabCat = btn.dataset.vcat;
        state.vocabQuizIdx = 0;
        state.vocabQuizPicked = null;
        document.querySelectorAll(".filter-chip").forEach((b) => b.classList.toggle("active", b === btn));
        renderVocab();
      });
    });

    document.getElementById("toggleMaskBtn").addEventListener("click", (e) => {
      state.maskZh = !state.maskZh;
      e.target.textContent = state.maskZh ? "👁️ 取消遮罩" : "👁️ 遮罩中文自测";
      renderVocab();
    });

    if (typeof document.addEventListener === "function") {
      document.addEventListener("click", (e) => {
        const pop = document.getElementById("wordPopover");
        if (!pop || pop.classList.contains("hidden")) return;
        if (pop.contains(e.target) || e.target.closest?.(".vocab-circle, .locate-circle, .word-tap, .word-quiet, .unk-word")) return;
        closeWordPopover();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeWordPopover();
      });
    }

    updateGlobalStats();
    renderWarmup();
    renderPractice();
  }

  init();
})();
