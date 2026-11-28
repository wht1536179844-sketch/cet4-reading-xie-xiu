(() => {
  const DATA = window.CET4_DATA;
  const STORAGE_KEY = "cet4_xiexiu_2025_progress_v1";

  const state = {
    view: "method",
    yearFilter: "all",
    roadmapOpen: true,
    passageId: DATA.passages[0].id,
    specialView: false,
    qIndex: 0,
    mode: "guided", // "guided" | "blind"
    knifeOn: true,
    showTrans: false,
    openStep: 1, // 1 | 2 | 3
    revealAllOptions: false,
    blindSubmitted: {}, // passageId -> boolean
    answers: loadAnswers(), // `${passageId}_${num}` -> { choice, correct }
    warmupPicked: {}, // id -> key
    vocabCat: "all",
    maskZh: false,
    timerSec: 0,
    timerRunning: false,
    timerHandle: null,
  };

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

  // Highlight non-overlapping segments cleanly inside paragraph text
  function renderMarkedText(text, marks, activeLocatePhrase, isBlind) {
    if (isBlind) return escHtml(text);

    const ranges = [];
    const clsMap = {
      target: "hl-target",
      attitude: "hl-attitude",
      contrast: "hl-contrast",
      match: "hl-match",
      noise: "seg-noise",
    };

    // Priority: activeLocatePhrase first if inside same paragraph, or marks
    if (marks && marks.length) {
      for (const m of marks) {
        if (!m.phrase) continue;
        let idx = text.indexOf(m.phrase);
        if (idx === -1) continue;
        // check overlap
        const end = idx + m.phrase.length;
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
        out += wrapLocate(text.slice(cursor, r.start), activeLocatePhrase);
      }
      const slice = text.slice(r.start, r.end);
      out += `<span class="${r.cls}">${wrapLocate(slice, activeLocatePhrase)}</span>`;
      cursor = r.end;
    }
    if (cursor < text.length) {
      out += wrapLocate(text.slice(cursor), activeLocatePhrase);
    }
    return out;
  }

  function wrapLocate(chunk, locatePhrase) {
    if (!locatePhrase) return escHtml(chunk);
    const idx = chunk.indexOf(locatePhrase);
    if (idx === -1) return escHtml(chunk);
    return (
      escHtml(chunk.slice(0, idx)) +
      `<span class="hl-active-loc">${escHtml(locatePhrase)}</span>` +
      escHtml(chunk.slice(idx + locatePhrase.length))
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

  // Render Passage Selector + Workbench
  function renderPassageSelector() {
    const wrap = document.getElementById("passageSelector");
    const filtered = DATA.passages.filter((p) => {
      if (state.yearFilter === "2026") return p.id.startsWith("26");
      if (state.yearFilter === "2025") return p.id.startsWith("25");
      return true;
    });
    const chips = filtered
      .map((p) => {
        const answered = p.questions.filter((q) => state.answers[`${p.id}_${q.num}`]).length;
        const okCount = p.questions.filter((q) => state.answers[`${p.id}_${q.num}`]?.correct).length;
        const active = !state.specialView && state.passageId === p.id;
        return `
          <button type="button" class="p-chip ${active ? "active" : ""}" data-pid="${p.id}">
            <span class="p-chip-top">${escHtml(p.tag)} ${answered ? `<span class="p-chip-badge">${okCount}/${p.questions.length}</span>` : ""}</span>
            <span class="p-chip-title">${escHtml(p.title.split("（")[0])}</span>
          </button>
        `;
      })
      .join("");

    const specialChip =
      state.yearFilter === "2026"
        ? ""
        : `
      <button type="button" class="p-chip ${state.specialView ? "active" : ""}" data-special="1">
        <span class="p-chip-top">25.12 第1&2套（4篇）</span>
        <span class="p-chip-title">核心句套路特训卡</span>
      </button>
    `;

    wrap.innerHTML = chips + specialChip;

    wrap.querySelectorAll(".p-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.special) {
          state.specialView = true;
        } else {
          state.specialView = false;
          state.passageId = btn.dataset.pid;
          state.qIndex = 0;
          state.openStep = 1;
          state.revealAllOptions = false;
        }
        renderPractice();
      });
    });
  }

  function getCurrentPassage() {
    return DATA.passages.find((p) => p.id === state.passageId) || DATA.passages[0];
  }

  function renderRoadmap() {
    const wrap = document.getElementById("roadmapStages");
    const btn = document.getElementById("toggleRoadmapBtn");
    if (!wrap || !DATA.roadmap) return;
    wrap.classList.toggle("collapsed", !state.roadmapOpen);
    if (btn) btn.textContent = state.roadmapOpen ? "收起路线 ▴" : "展开通关路线 ▾";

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
        if (c.dataset.rmSpecial) {
          state.specialView = true;
        } else {
          state.specialView = false;
          state.passageId = c.dataset.rmId;
          state.qIndex = 0;
          state.openStep = 1;
          state.revealAllOptions = false;
        }
        renderPractice();
      });
    });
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
    legendBar.classList.remove("hidden");
    modeControls.classList.remove("hidden");
    specialPane.classList.add("hidden");

    const p = getCurrentPassage();
    const q = p.questions[state.qIndex] || p.questions[0];
    const isBlind = state.mode === "blind";
    const isBlindSubmitted = Boolean(state.blindSubmitted[p.id]);
    const hideHints = isBlind && !isBlindSubmitted;

    // Mode buttons & knife checkbox
    document.querySelectorAll(".mode-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.mode === state.mode);
    });
    const knifeEl = document.getElementById("knifeToggle");
    knifeEl.checked = state.knifeOn;
    document.getElementById("knifeToggleWrap").classList.toggle("hidden", isBlind);

    // Passage Header & Strategy
    document.getElementById("passageTag").textContent = p.tag;
    document.getElementById("passageTitle").textContent = p.title;
    document.getElementById("passageMeta").textContent = p.meta;

    const banner = document.getElementById("passageStrategyBanner");
    banner.textContent = p.strategyBanner;
    banner.classList.toggle("hidden", hideHints);

    // Passage Body
    const bodyEl = document.getElementById("passageBody");
    bodyEl.className = "passage-body" + (hideHints ? " blind-mode" : state.knifeOn ? " knife-on" : "");

    const activeParaId = hideHints ? null : q.locatePara;
    const activeLocPhrase = hideHints ? null : q.locatePhrase;

    bodyEl.innerHTML = p.paragraphs
      .map((para, idx) => {
        const focused = para.id === activeParaId;
        const htmlText = renderMarkedText(
          para.text,
          para.marks,
          focused ? activeLocPhrase : null,
          hideHints
        );
        return `
          <div class="para-block ${focused ? "para-focused" : ""}" id="para-${para.id}">
            <span class="para-num">P${idx + 1}</span><span>${htmlText}</span>
            ${state.showTrans ? `<div class="para-trans">${escHtml(para.zh)}</div>` : ""}
          </div>
        `;
      })
      .join("");

    // Passage Vocab
    const vBox = document.getElementById("passageVocabBox");
    vBox.classList.toggle("hidden", hideHints);
    vBox.innerHTML = `
      <h4>📌 本篇选项必记高频替换 & 信号词</h4>
      <div class="pv-list">
        ${p.vocab
          .map((v) => `<div class="pv-item"><strong>${escHtml(v.en)}</strong><br/>${escHtml(v.zh)}</div>`)
          .join("")}
      </div>
    `;

    // Question Nav Pills
    const qNav = document.getElementById("qNav");
    qNav.innerHTML = p.questions
      .map((item, idx) => {
        const rec = state.answers[`${p.id}_${item.num}`];
        let cls = "q-pill";
        if (idx === state.qIndex) cls += " active";
        if (rec && (!isBlind || isBlindSubmitted)) {
          cls += rec.correct ? " done-ok" : " done-err";
        }
        return `<button type="button" class="${cls}" data-qi="${idx}">第 ${item.num} 题</button>`;
      })
      .join("");

    qNav.querySelectorAll(".q-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.qIndex = Number(btn.dataset.qi);
        state.openStep = 1;
        state.revealAllOptions = false;
        renderPractice();
      });
    });

    // Question Card
    const qCard = document.getElementById("qCard");
    const rec = state.answers[`${p.id}_${q.num}`];
    const showVerdicts = !hideHints && (Boolean(rec) || state.revealAllOptions);

    const scaffoldHtml = hideHints
      ? ""
      : `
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

    const optsHtml = ["A", "B", "C", "D"]
      .map((letter) => {
        const opt = q.options[letter];
        let cls = "opt-card";
        if (hideHints) {
          if (rec?.choice === letter) cls += " selected";
        } else if (showVerdicts) {
          if (letter === q.answer) cls += " correct";
          else if (rec?.choice === letter) cls += " wrong";
        }
        const isRight = letter === q.answer;
        return `
          <div class="${cls}" data-opt="${letter}">
            <div class="opt-top">
              <span class="opt-letter">${letter}</span>
              <span>${escHtml(opt.text)}</span>
            </div>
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
            UP主复盘法：卡壳的题马上切回「老师带练」看手术刀！
            <div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn-primary btn-sm" id="goGuidedReviewBtn">切回老师带练复盘 →</button>
              <button type="button" class="btn-ghost btn-sm" id="resetPassageBtn">清空再刷一遍（空白刻意练习）</button>
            </div>
          </div>
        `;
      }
    }

    qCard.innerHTML = `
      <div class="q-meta-row">
        <span class="q-type-tag">${hideHints ? `第 ${q.num} 题（盲刷中）` : escHtml(q.typeTag)}</span>
        <span style="font-size:12px; color:var(--ink-3);">第 ${state.qIndex + 1} / ${p.questions.length} 题</span>
      </div>
      <h3 class="q-stem">${q.num}. ${escHtml(q.stem)}</h3>
      ${hideHints ? "" : `<p class="stem-cn">${escHtml(q.stemCn)}</p>`}
      ${scaffoldHtml}
      <div class="options-list">${optsHtml}</div>
      <div class="q-footer">
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn-ghost btn-sm" id="prevQBtn" ${state.qIndex === 0 ? "disabled" : ""}>← 上一题</button>
          <button type="button" class="btn-ghost btn-sm" id="nextQBtn" ${state.qIndex === p.questions.length - 1 ? "disabled" : ""}>下一题 →</button>
        </div>
        ${
          !hideHints && !showVerdicts
            ? `<button type="button" class="btn-tiny" id="revealVerdictBtn">直接看4个选项排错</button>`
            : ""
        }
      </div>
      ${blindFooterHtml}
    `;

    // Bind QCard events
    qCard.querySelectorAll(".sc-head").forEach((btn) => {
      btn.addEventListener("click", () => {
        const s = Number(btn.dataset.step);
        state.openStep = state.openStep === s ? 0 : s;
        renderPractice();
      });
    });

    const jumpBtn = document.getElementById("jumpLocateBtn");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => {
        const targetEl = document.getElementById(`para-${q.locatePara}`);
        if (targetEl) targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }

    qCard.querySelectorAll(".opt-card").forEach((card) => {
      card.addEventListener("click", () => {
        const choice = card.dataset.opt;
        state.answers[`${p.id}_${q.num}`] = {
          choice,
          correct: choice === q.answer,
        };
        saveAnswers();
        updateGlobalStats();
        renderPractice();
      });
    });

    document.getElementById("prevQBtn")?.addEventListener("click", () => {
      if (state.qIndex > 0) {
        state.qIndex--;
        state.openStep = 1;
        state.revealAllOptions = false;
        renderPractice();
      }
    });

    document.getElementById("nextQBtn")?.addEventListener("click", () => {
      if (state.qIndex < p.questions.length - 1) {
        state.qIndex++;
        state.openStep = 1;
        state.revealAllOptions = false;
        renderPractice();
      }
    });

    document.getElementById("revealVerdictBtn")?.addEventListener("click", () => {
      state.revealAllOptions = true;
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

  // Render Vocab Bank
  function renderVocab() {
    const grid = document.getElementById("vocabGrid");
    grid.className = "vocab-grid" + (state.maskZh ? " mask-zh" : "");
    const list =
      state.vocabCat === "all"
        ? DATA.vocabBank
        : DATA.vocabBank.filter((v) => v.cat === state.vocabCat);

    const catLabel = {
      signal: "逻辑/态度信号词",
      neg: "隐形否定与词缀",
      paraphrase: "25–26同义替换",
    };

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

  // Bind global controls
  function init() {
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

    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        if (state.mode === "blind" && !state.timerRunning) {
          state.timerSec = 0;
          document.getElementById("timerDisplay").textContent = "00:00";
          toggleTimer();
        }
        renderPractice();
      });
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
        document.querySelectorAll(".filter-chip").forEach((b) => b.classList.toggle("active", b === btn));
        renderVocab();
      });
    });

    document.getElementById("toggleMaskBtn").addEventListener("click", (e) => {
      state.maskZh = !state.maskZh;
      e.target.textContent = state.maskZh ? "👁️ 取消遮罩" : "👁️ 遮罩中文自测";
      renderVocab();
    });

    updateGlobalStats();
    renderWarmup();
  }

  init();
})();
