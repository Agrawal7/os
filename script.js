"use strict";

(function () {
  const DATA = window.OS_DATA || {};
  const REVISION_DATA = window.OS_REVISION || { moduleTopics: [], revision: {} };
  const THEORY = Array.isArray(window.OS_THEORY) ? window.OS_THEORY : [];
  const NUMERICALS = Array.isArray(window.OS_NUMERICALS) ? window.OS_NUMERICALS : [];
  const ALL_ITEMS = THEORY.concat(NUMERICALS);
  const ITEM_BY_ID = new Map(ALL_ITEMS.map(function (item) { return [item.id, item]; }));
  const PAPERS = Array.isArray(DATA.papers) ? DATA.papers : [];
  const PAPER_BY_ID = new Map(PAPERS.map(function (paper) { return [paper.id, paper]; }));
  const GUIDES = Array.isArray(DATA.guides) ? DATA.guides : [];
  const GUIDE_BY_ID = new Map(GUIDES.map(function (guide) { return [guide.id, guide]; }));
  const STORAGE_KEY = "bcac0022-os-progress-v1";
  const PROGRESS_APP = "BCAC0022-OS-Exam-Lab";
  const VIEWS = ["dashboard", "pyq", "important", "predicted", "numerical", "revision", "modules"];
  const SECTION_LABELS = {
    pyq: "Actual PYQ",
    important: "Important",
    predicted: "Prediction"
  };
  const SECTION_BADGES = {
    pyq: "badge-pyq",
    important: "badge-important",
    predicted: "badge-prediction"
  };
  const VIEW_TITLES = {
    dashboard: "Dashboard",
    pyq: "Repeated PYQs",
    important: "Important Questions",
    predicted: "Predicted Questions",
    numerical: "Numerical Practice",
    revision: "Quick Revision",
    modules: "Module-wise Study"
  };

  let completed = loadProgress();
  let activeModule = "I";
  let toastTimer = 0;
  let searchIndex = [];
  let activeView = "dashboard";

  function byId(id) {
    return document.getElementById(id);
  }

  function all(selector, root) {
    return Array.from((root || document).querySelectorAll(selector));
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(value) {
    return escapeHtml(value).replace(/`/g, "&#96;");
  }

  function normalize(value) {
    return String(value == null ? "" : value)
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function plainText(html) {
    const holder = document.createElement("div");
    holder.innerHTML = html || "";
    return holder.textContent || holder.innerText || "";
  }

  function paperName(id) {
    const paper = PAPER_BY_ID.get(id);
    return paper ? paper.short : id;
  }

  function guideName(id) {
    const guide = GUIDE_BY_ID.get(id);
    return guide ? guide.title : "Numerical";
  }

  function sectionLabel(item) {
    return SECTION_LABELS[item.section] || "Study";
  }

  function typeLabel(item) {
    return item.type === "numerical" ? "Numerical" : "Theory";
  }

  function priorityLabel(priority) {
    return "Priority " + priority;
  }

  function marksLabel(item) {
    if (item.marks == null || item.marks === "") {
      return "Marks not given";
    }
    return "Marks: " + item.marks;
  }

  function sourcePills(sources) {
    const list = Array.isArray(sources) ? sources : [];
    if (!list.length) {
      return '<span class="source-pill">Prediction only</span>';
    }
    return list.map(function (source) {
      return '<span class="source-pill" title="' + escapeAttr(paperName(source)) + '">' + escapeHtml(source) + "</span>";
    }).join("");
  }

  function badgeHtml(item) {
    const badges = [];
    if (item.section === "pyq") {
      badges.push('<span class="badge badge-pyq">Actual PYQ</span>');
      const actualPaperCount = (item.sources || []).filter(function (source) {
        return ["A", "B", "C", "D", "E"].indexOf(source) !== -1;
      }).length;
      if (actualPaperCount > 1) {
        badges.push('<span class="badge badge-priority">Repeated in ' + actualPaperCount + " papers</span>");
      }
    } else if (item.section === "predicted") {
      badges.push('<span class="badge badge-prediction">Prediction</span>');
    } else {
      badges.push('<span class="badge badge-important">Important</span>');
    }
    if (Array.isArray(item.sources) && item.sources.indexOf("AS2") !== -1) {
      badges.push('<span class="badge badge-assignment">Assignment 2</span>');
    }
    if (item.type === "numerical") {
      badges.push('<span class="badge badge-num">Numerical</span>');
    }
    badges.push(
      '<span class="badge badge-priority badge-p' + escapeAttr(item.priority) + '">' +
      escapeHtml(priorityLabel(item.priority)) +
      "</span>"
    );
    return badges.join("");
  }

  function keywordList(keywords) {
    const list = Array.isArray(keywords) ? keywords : [];
    if (!list.length) {
      return "";
    }
    return list.map(function (word) {
      return '<span class="keyword">' + escapeHtml(word) + "</span>";
    }).join("");
  }

  function itemSearchText(item) {
    const guide = item.guideId ? guideName(item.guideId) : "";
    const sources = (item.sources || []).map(paperName).join(" ");
    return normalize([
      item.id,
      item.topic,
      item.algorithm,
      item.question,
      plainText(item.answer),
      (item.keywords || []).join(" "),
      item.sourceDetail,
      sectionLabel(item),
      typeLabel(item),
      guide,
      sources
    ].join(" "));
  }

  function cardDataAttrs(item) {
    return [
      'data-qid="' + escapeAttr(item.id) + '"',
      'data-section="' + escapeAttr(item.section) + '"',
      'data-module="' + escapeAttr(item.module) + '"',
      'data-priority="' + escapeAttr(item.priority) + '"',
      'data-type="' + escapeAttr(item.type) + '"',
      'data-sources="' + escapeAttr((item.sources || []).join(" ")) + '"',
      'data-guide="' + escapeAttr(item.guideId || "") + '"'
    ].join(" ");
  }

  function questionMeta(item) {
    const pieces = [
      "Module " + item.module,
      typeLabel(item),
      marksLabel(item)
    ];
    if (item.type === "numerical" && item.algorithm) {
      pieces.push(item.algorithm);
    }
    if (item.type === "numerical" && item.guideId) {
      pieces.push(guideName(item.guideId));
    }
    return pieces.map(function (piece) {
      return "<span>" + escapeHtml(piece) + "</span>";
    }).join("");
  }

  function sourceLine(item) {
    return '<div class="source-line"><span>Sources:</span>' +
      sourcePills(item.sources) +
      "<span>" + escapeHtml(item.sourceDetail || "Source detail not supplied.") + "</span></div>";
  }

  function questionBody(item, uniqueId) {
    const question = escapeHtml(item.question || "").replace(/\n/g, "<br>");
    return '<div class="q-main">' +
      "<h3>" + escapeHtml(item.topic) + "</h3>" +
      '<div class="q-meta">' + questionMeta(item) + "</div>" +
      "<p>" + question + "</p>" +
      sourceLine(item) +
      '<div class="q-toggle-row">' + toggleButton(item, uniqueId) + "</div>" +
      "</div>";
  }

  function answerBlock(item, uniqueId) {
    const marksNote = item.marks == null
      ? '<p class="mark-note"><strong>Marks:</strong> not given in the supplied paper extract. This site does not invent mark values.</p>'
      : "";
    return '<div class="answer" id="' + escapeAttr(uniqueId) + '-answer" hidden>' +
      '<div class="answer-inner">' +
      marksNote +
      (item.answer || "<p>Answer not available.</p>") +
      "</div></div>";
  }

  function footBlock(item) {
    const revision = item.revision
      ? '<div class="revision-strip"><strong>One-line revision:</strong> ' + escapeHtml(item.revision) + "</div>"
      : "";
    const variation = item.variation
      ? '<p class="variation-note"><strong>Variation:</strong> ' + escapeHtml(item.variation) + "</p>"
      : "";
    return '<div class="q-foot">' +
      '<div><strong>Exam keywords:</strong><div class="keyword-list">' + keywordList(item.keywords) + "</div></div>" +
      revision + variation +
      "</div>";
  }

  function toggleButton(item, uniqueId) {
    return '<button type="button" class="q-toggle" data-toggle="' + escapeAttr(uniqueId) + '" ' +
      'aria-controls="' + escapeAttr(uniqueId) + '-answer" aria-expanded="false">' +
      (item.type === "numerical" ? "Show full solution" : "Show answer") +
      "</button>";
  }

  function completeButton(item) {
    const isComplete = completed.has(item.id);
    return '<button type="button" class="complete-btn' + (isComplete ? " is-complete" : "") + '" ' +
      'data-complete="' + escapeAttr(item.id) + '" aria-pressed="' + (isComplete ? "true" : "false") + '">' +
      (isComplete ? "&#10003; Completed" : "Mark complete") +
      "</button>";
  }

  function renderQuestionCard(item) {
    const uniqueId = "q-" + item.id;
    return '<article class="q-card' + (completed.has(item.id) ? " is-complete" : "") + '" ' +
      'id="' + escapeAttr(uniqueId) + '" ' + cardDataAttrs(item) + ">" +
      '<div class="q-card-top">' +
      '<div class="badge-row">' + badgeHtml(item) + "</div>" +
      '<div class="q-actions">' + completeButton(item) + "</div>" +
      "</div>" +
      questionBody(item, uniqueId) +
      answerBlock(item, uniqueId) +
      footBlock(item) +
      "</article>";
  }

  function renderNumericalCard(item) {
    const uniqueId = "num-" + item.id;
    return '<article class="num-card' + (completed.has(item.id) ? " is-complete" : "") + '" ' +
      'id="' + escapeAttr(uniqueId) + '" ' + cardDataAttrs(item) + ">" +
      '<div class="num-card-top">' +
      '<div class="badge-row">' + badgeHtml(item) + "</div>" +
      '<div class="q-actions">' + completeButton(item) + "</div>" +
      "</div>" +
      questionBody(item, uniqueId) +
      answerBlock(item, uniqueId) +
      '<div class="num-foot">' +
      '<div><strong>Exam keywords:</strong><div class="keyword-list">' + keywordList(item.keywords) + "</div></div>" +
      (item.revision ? '<div class="revision-strip"><strong>One-line revision:</strong> ' + escapeHtml(item.revision) + "</div>" : "") +
      (item.variation ? '<p class="variation-note"><strong>Variation:</strong> ' + escapeHtml(item.variation) + "</p>" : "") +
      "</div></article>";
  }

  function loadProgress() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return new Set();
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return new Set();
      }
      return new Set(parsed.filter(function (id) {
        return typeof id === "string" && ITEM_BY_ID.has(id);
      }));
    } catch (error) {
      return new Set();
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(completed)));
      return true;
    } catch (error) {
      showToast("Progress could not be saved in this browser.");
      return false;
    }
  }

  function refreshAllCompleteControls() {
    ALL_ITEMS.forEach(function (item) {
      updateCompleteControls(item.id);
    });
  }

  function exportProgress() {
    const snapshot = {
      application: PROGRESS_APP,
      version: 1,
      exportedAt: new Date().toISOString(),
      totalQuestions: ALL_ITEMS.length,
      completed: Array.from(completed)
    };
    const fileName = "BCAC0022-OS-progress-" + new Date().toISOString().slice(0, 10) + ".json";

    if (typeof Blob === "undefined" || !window.URL || typeof window.URL.createObjectURL !== "function") {
      showToast("This browser cannot create a progress backup file.");
      return;
    }

    let url = "";
    try {
      const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" });
      url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      link.rel = "noopener";
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      if (link.parentNode) {
        link.parentNode.removeChild(link);
      }
      showToast("Progress backup downloaded (" + snapshot.completed.length + " completed).");
    } catch (error) {
      showToast("The progress backup could not be downloaded.");
    } finally {
      if (url) {
        window.setTimeout(function () {
          try {
            window.URL.revokeObjectURL(url);
          } catch (error) {
            // Revoking the temporary URL is optional.
          }
        }, 1500);
      }
    }
  }

  function importProgressFile(file) {
    if (!file) {
      return;
    }
    if (file.size > 512000) {
      showToast("This file is too large to be a progress backup.");
      return;
    }
    const reader = new window.FileReader();
    reader.onerror = function () {
      showToast("The selected progress file could not be read.");
    };
    reader.onload = function () {
      let parsed;
      try {
        parsed = JSON.parse(String(reader.result || ""));
      } catch (error) {
        showToast("This is not a valid progress backup file.");
        return;
      }

      const rawList = Array.isArray(parsed)
        ? parsed
        : (parsed && Array.isArray(parsed.completed) ? parsed.completed : null);
      if (!rawList) {
        showToast("This file does not contain BCAC 0022 progress data.");
        return;
      }

      const imported = Array.from(new Set(rawList.filter(function (id) {
        return typeof id === "string" && ITEM_BY_ID.has(id);
      })));

      if (!imported.length) {
        showToast("No completed questions from this study guide were found in the backup.");
        return;
      }

      if (!window.confirm("Import " + imported.length + " completed question(s)? This will replace the progress currently saved in this browser.")) {
        return;
      }

      completed = new Set(imported);
      saveProgress();
      refreshAllCompleteControls();
      updateProgressUI();
      showToast("Progress imported: " + imported.length + " completed question" + (imported.length === 1 ? "" : "s") + ".");
    };
    reader.readAsText(file);
  }

  function showToast(message) {
    let toast = byId("site-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "site-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      if (toast && toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 2600);
  }

  function countBySection(section) {
    return ALL_ITEMS.filter(function (item) { return item.section === section; }).length;
  }

  function renderStaticCounts() {
    const counts = {
      pyq: countBySection("pyq"),
      important: countBySection("important"),
      predicted: countBySection("predicted"),
      numerical: NUMERICALS.length
    };
    const pyqCount = byId("nav-count-pyq");
    const importantCount = byId("nav-count-important");
    const predictedCount = byId("nav-count-predicted");
    const numericalCount = byId("nav-count-numerical");
    if (pyqCount) { pyqCount.textContent = String(counts.pyq); }
    if (importantCount) { importantCount.textContent = String(counts.important); }
    if (predictedCount) { predictedCount.textContent = String(counts.predicted); }
    if (numericalCount) { numericalCount.textContent = String(counts.numerical); }
  }

  function renderQuestionLists() {
    ["pyq", "important", "predicted"].forEach(function (section) {
      const target = byId(section + "-list");
      if (!target) {
        return;
      }
      const items = ALL_ITEMS.filter(function (item) { return item.section === section; });
      target.innerHTML = items.length
        ? items.map(renderQuestionCard).join("")
        : '<div class="empty-state">No questions in this section.</div>';
    });
  }

  function renderNumericalGuides() {
    const container = byId("numerical-guides");
    const jump = byId("guide-jump");
    if (!container) {
      return;
    }
    if (jump) {
      jump.innerHTML = GUIDES.map(function (guide, index) {
        return '<a href="#guide-' + escapeAttr(guide.id) + '" data-guide-jump="' + escapeAttr(guide.id) + '">' +
          String(index + 1).padStart(2, "0") + " · " + escapeHtml(guide.title) +
          "</a>";
      }).join("");
    }
    container.innerHTML = GUIDES.map(function (guide, index) {
      const items = NUMERICALS.filter(function (item) { return item.guideId === guide.id; });
      const formulas = (guide.formulas || []).map(function (formula) {
        return escapeHtml(formula);
      }).join("<br>");
      const algorithms = (guide.algorithms || []).map(function (algorithm) {
        const steps = (algorithm.steps || []).map(function (step) {
          return "<li>" + escapeHtml(step) + "</li>";
        }).join("");
        return '<div class="algo-card">' +
          "<h3>" + escapeHtml(algorithm.name) + "</h3>" +
          (algorithm.type ? '<p><em>' + escapeHtml(algorithm.type) + "</em></p>" : "") +
          (algorithm.formula ? '<div class="formula-box">' + escapeHtml(algorithm.formula) + "</div>" : "") +
          "<ol>" + steps + "</ol>" +
          (algorithm.practice ? '<div class="algo-practice">' + algorithm.practice + "</div>" : "") +
          "</div>";
      }).join("");
      const cards = items.length
        ? items.map(renderNumericalCard).join("")
        : '<div class="empty-state">No solved numericals in this guide yet.</div>';
      return '<section class="guide-section" id="guide-' + escapeAttr(guide.id) + '" data-guide="' + escapeAttr(guide.id) + '">' +
        '<div class="guide-head">' +
        '<p class="eyebrow">Numerical guide ' + String(index + 1).padStart(2, "0") + " · Module " + escapeHtml(guide.module) + "</p>" +
        "<h2>" + escapeHtml(guide.title) + "</h2>" +
        "<p>" + escapeHtml(guide.intro) + "</p>" +
        "</div>" +
        '<div class="guide-body">' +
        '<div class="formula-box"><strong>Formula toolkit</strong><br>' + formulas + "</div>" +
        (algorithms ? '<div class="algo-grid">' + algorithms + "</div>" : "") +
        '<div class="guide-cards-head"><h3>Solved numericals</h3><span class="small-muted">' +
        items.length + " worked example" + (items.length === 1 ? "" : "s") + "</span></div>" +
        '<div class="guide-cards">' + cards + "</div>" +
        "</div></section>";
    }).join("");
  }

  function renderRevision() {
    const revision = REVISION_DATA.revision || {};
    const definitionsTarget = byId("revision-definitions");
    const differencesTarget = byId("revision-differences");
    const formulasTarget = byId("revision-formulas");
    const algorithmsTarget = byId("revision-algorithms");
    const keywordsTarget = byId("revision-keywords");

    if (definitionsTarget) {
      definitionsTarget.innerHTML = (revision.definitions || []).map(function (definition) {
        return '<div class="glossary-card"><strong>' + escapeHtml(definition.term) + "</strong><p>" +
          escapeHtml(definition.text) + "</p></div>";
      }).join("");
    }

    if (differencesTarget) {
      differencesTarget.innerHTML = (revision.differences || []).map(function (difference) {
        const head = (difference.head || []).map(function (cell) {
          return "<th>" + escapeHtml(cell) + "</th>";
        }).join("");
        const rows = (difference.rows || []).map(function (row) {
          return "<tr>" + row.map(function (cell) {
            return "<td>" + escapeHtml(cell) + "</td>";
          }).join("") + "</tr>";
        }).join("");
        return '<section class="diff-block"><h3>' + escapeHtml(difference.title) + "</h3>" +
          '<div class="table-wrap"><table><thead><tr>' + head + "</tr></thead><tbody>" + rows +
          "</tbody></table></div></section>";
      }).join("");
    }

    if (formulasTarget) {
      formulasTarget.innerHTML = (revision.formulas || []).map(function (formula) {
        return '<div class="formula-card"><strong>' + escapeHtml(formula.name) + "</strong><code>" +
          escapeHtml(formula.code) + "</code>" +
          (formula.note ? "<p>" + escapeHtml(formula.note) + "</p>" : "") + "</div>";
      }).join("");
    }

    if (algorithmsTarget) {
      algorithmsTarget.innerHTML = (revision.algorithms || []).map(function (algorithm) {
        const steps = (algorithm.steps || []).map(function (step) {
          return "<li>" + escapeHtml(step) + "</li>";
        }).join("");
        return '<div class="algo-step-card"><strong>' + escapeHtml(algorithm.name) + "</strong><ol>" +
          steps + "</ol></div>";
      }).join("");
    }

    if (keywordsTarget) {
      keywordsTarget.innerHTML = '<div class="keyword-groups">' +
        (revision.keywords || []).map(function (group) {
          return '<div class="keyword-group"><strong>' + escapeHtml(group.group) + "</strong>" +
            '<div class="keyword-list">' + (group.words || []).map(function (word) {
              return '<span class="keyword">' + escapeHtml(word) + "</span>";
            }).join("") + "</div></div>";
        }).join("") + "</div>";
    }
  }

  function renderDashboard() {
    const pyqCount = countBySection("pyq");
    const importantCount = countBySection("important");
    const predictedCount = countBySection("predicted");
    const priorityOneItems = ALL_ITEMS.filter(function (item) { return item.priority === 1; });
    const priorityOne = priorityOneItems.length;
    const priorityOnePyq = priorityOneItems.filter(function (item) { return item.section === "pyq"; }).length;
    const priorityOneImportant = priorityOneItems.filter(function (item) { return item.section === "important"; }).length;
    const priorityOneNote = priorityOnePyq + " PYQ" +
      (priorityOneImportant ? " + " + priorityOneImportant + " important" : "");
    const statsTarget = byId("dash-stats");
    const priorityTarget = byId("dash-priority");
    const papersTarget = byId("dash-papers");
    const repeatedTarget = byId("dash-repeated");
    const auditTarget = byId("dash-audit");
    const miniTarget = byId("dash-mini-stats");

    if (statsTarget) {
      const stats = [
        { label: "Study records", value: ALL_ITEMS.length, note: THEORY.length + " theory · " + NUMERICALS.length + " numerical" },
        { label: "Actual PYQs", value: pyqCount, note: "Labelled from the supplied papers" },
        { label: "Priority 1", value: priorityOne, note: priorityOneNote + " · across all sections" },
        { label: "Solved numericals", value: NUMERICALS.length, note: "Arithmetic checked step by step" }
      ];
      statsTarget.innerHTML = stats.map(function (stat) {
        return '<div class="stat-card"><span class="stat-label">' + escapeHtml(stat.label) + "</span><strong>" +
          stat.value + "</strong><small>" + escapeHtml(stat.note) + "</small></div>";
      }).join("");
    }

    if (miniTarget) {
      miniTarget.innerHTML = [
        pyqCount + " PYQ records",
        importantCount + " important",
        predictedCount + " predicted",
        NUMERICALS.length + " numericals"
      ].map(function (text) {
        return "<span>" + escapeHtml(text) + "</span>";
      }).join("");
    }

    if (priorityTarget) {
      const sectionOrder = [
        { id: "pyq", label: "Repeated PYQs", short: "PYQ" },
        { id: "important", label: "Important Questions", short: "important" },
        { id: "predicted", label: "Predicted Questions", short: "predicted" }
      ];
      priorityTarget.innerHTML = [1, 2, 3].map(function (priority) {
        const items = ALL_ITEMS.filter(function (item) { return item.priority === priority; });
        const topics = Array.from(new Set(items.map(function (item) { return item.topic; }))).slice(0, 3);
        const sectionCounts = sectionOrder.map(function (section) {
          return {
            id: section.id,
            label: section.label,
            short: section.short,
            count: items.filter(function (item) { return item.section === section.id; }).length
          };
        }).filter(function (section) { return section.count > 0; }).sort(function (left, right) {
          return right.count - left.count;
        });
        const target = sectionCounts[0] || { id: "important", label: "Important Questions" };
        const breakdown = sectionCounts.map(function (section) {
          return section.count + " " + section.short;
        }).join(" + ") || "No records";
        return '<a class="priority-item" href="#' + escapeAttr(target.id) + '" data-goto-priority="' + priority +
          '" data-goto-section="' + escapeAttr(target.id) + '">' +
          '<span class="priority-num">P' + priority + "</span>" +
          "<div><strong>" + (target.count || 0) + " in " + escapeHtml(target.label) + " · Priority " + priority + "</strong>" +
          "<span>" + escapeHtml(topics.join(" · ") || "No records") + "</span>" +
          "<span>" + escapeHtml(breakdown) + " (" + items.length + " total) · opens " + escapeHtml(target.label) + "</span></div></a>";
      }).join("");
    }

    if (papersTarget) {
      papersTarget.innerHTML = PAPERS.map(function (paper) {
        const linked = ALL_ITEMS.filter(function (item) {
          return Array.isArray(item.sources) && item.sources.indexOf(paper.id) !== -1;
        }).length;
        return '<div class="paper-row"><span class="paper-code">' + escapeHtml(paper.code) + "</span>" +
          "<div><strong>" + escapeHtml(paper.title) + "</strong><span>" + escapeHtml(paper.session) +
          " · " + escapeHtml(paper.term) + "</span></div>" +
          '<span class="paper-type" title="Questions listed in the source / study records linked to it">' +
          paper.listed + " listed<br>" + linked + " linked</span></div>";
      }).join("");
    }

    if (repeatedTarget) {
      repeatedTarget.innerHTML = (DATA.repeatedConcepts || []).map(function (concept) {
        const item = ITEM_BY_ID.get(concept.qid);
        const targetView = item && item.type === "numerical" ? "numerical" : (item ? item.section : "important");
        return '<article class="repeat-card">' +
          '<div class="repeat-card-top"><strong>' + escapeHtml(concept.concept) + "</strong>" +
          '<span class="repeat-count">' + concept.papers.length + " papers</span></div>" +
          "<p>" + escapeHtml(concept.detail) + "</p>" +
          '<p><strong>Variation:</strong> ' + escapeHtml(concept.variation) + "</p>" +
          '<div class="repeat-sources">' + concept.papers.map(function (paper) {
            return '<span class="source-pill">' + escapeHtml(paper) + "</span>";
          }).join("") + "</div>" +
          (item
            ? '<p class="repeat-open"><a class="quiet-link" href="#' + targetView +
              '" data-open-qid="' + escapeAttr(concept.qid) + '">Open linked answer →</a></p>'
            : "") +
          "</article>";
      }).join("");
    }

    if (auditTarget) {
      auditTarget.innerHTML = (DATA.ambiguities || []).map(function (ambiguity) {
        return '<div class="audit-item"><strong>' + escapeHtml(ambiguity.title) + "</strong><p>" +
          escapeHtml(ambiguity.text) + "</p></div>";
      }).join("");
    }
  }

  function renderModules() {
    const target = byId("module-study");
    if (!target) {
      return;
    }
    const topics = (REVISION_DATA.moduleTopics || []).filter(function (topic) {
      return topic.module === activeModule;
    });
    target.innerHTML = '<div class="module-grid">' + topics.map(function (topic, index) {
      const points = (topic.points || []).map(function (point) {
        return "<li>" + escapeHtml(point) + "</li>";
      }).join("");
      const links = (topic.qids || []).map(function (qid) {
        const item = ITEM_BY_ID.get(qid);
        if (!item) {
          return "";
        }
        const view = item.type === "numerical" ? "numerical" : item.section;
        const label = sectionLabel(item) + " · " + item.topic;
        return '<a href="#' + view + '" data-open-qid="' + escapeAttr(qid) + '">' +
          escapeHtml(label) + "</a>";
      }).join("");
      return '<details class="module-topic"' + (index === 0 ? " open" : "") + ">" +
        "<summary><span>" + escapeHtml(topic.title) +
        ' <span class="module-syllabus-tag">' + (topic.qids || []).length + " linked</span></span></summary>" +
        '<div class="module-topic-body"><ul>' + points + "</ul>" +
        (links ? '<div class="module-links">' + links + "</div>" : "") +
        "</div></details>";
    }).join("") + "</div>";
  }

  let searchTextById = new Map();

  function buildSearchIndex() {
    searchTextById = new Map();
    searchIndex = ALL_ITEMS.map(function (item) {
      const haystack = itemSearchText(item);
      searchTextById.set(item.id, haystack);
      return {
        item: item,
        haystack: haystack,
        title: normalize(item.topic + " " + (item.algorithm || "")),
        keywords: normalize((item.keywords || []).join(" "))
      };
    });
  }

  function targetViewFor(item) {
    return item.type === "numerical" ? "numerical" : item.section;
  }

  function truncate(text, length) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (clean.length <= length) {
      return clean;
    }
    return clean.slice(0, length - 1).replace(/\s+\S*$/, "") + "…";
  }

  function hideSearchResults() {
    const results = byId("search-results");
    if (results) {
      results.hidden = true;
      results.innerHTML = "";
    }
  }

  function performSearch(rawQuery) {
    const resultsTarget = byId("search-results");
    if (!resultsTarget) {
      return;
    }
    const query = normalize(rawQuery);
    if (!query) {
      hideSearchResults();
      return;
    }
    const tokens = query.split(" ").filter(Boolean);
    const matches = searchIndex.map(function (entry) {
      let score = 0;
      for (let index = 0; index < tokens.length; index += 1) {
        const token = tokens[index];
        if (entry.haystack.indexOf(token) === -1) {
          return null;
        }
        if (entry.title.indexOf(token) !== -1) {
          score += 8;
        }
        if (entry.keywords.indexOf(token) !== -1) {
          score += 3;
        }
      }
      if (entry.item.section === "pyq") {
        score += 2;
      }
      return { entry: entry, score: score };
    }).filter(Boolean).sort(function (left, right) {
      return right.score - left.score || left.entry.item.priority - right.entry.item.priority;
    });

    const limit = 14;
    const visible = matches.slice(0, limit);
    if (!visible.length) {
      resultsTarget.innerHTML = '<div class="search-empty">No matching question. Try a shorter term such as “deadlock”, “paging” or “SCAN”.</div>';
      resultsTarget.hidden = false;
      return;
    }
    resultsTarget.innerHTML = visible.map(function (match) {
      const item = match.entry.item;
      const sectionBadge = item.section === "pyq"
        ? '<span class="badge badge-pyq">Actual PYQ</span>'
        : item.section === "predicted"
          ? '<span class="badge badge-prediction">Prediction</span>'
          : '<span class="badge badge-important">Important</span>';
      return '<button type="button" class="search-result" data-search-target="' + escapeAttr(item.id) + '" ' +
        'data-target-view="' + escapeAttr(targetViewFor(item)) + '">' +
        '<div class="sr-top">' + sectionBadge +
        (item.type === "numerical" ? '<span class="badge badge-num">Numerical</span>' : "") +
        "<span>Module " + escapeHtml(item.module) + " · " + escapeHtml(priorityLabel(item.priority)) + "</span></div>" +
        "<strong>" + escapeHtml(item.topic) + "</strong>" +
        "<span>" + escapeHtml(truncate(item.question, 135)) + "</span>" +
        "</button>";
    }).join("") + (matches.length > limit
      ? '<div class="search-more">Showing ' + limit + " of " + matches.length + " matches. Add another keyword to narrow the search.</div>"
      : '<div class="search-more">' + matches.length + " matching record" + (matches.length === 1 ? "" : "s") + ".</div>");
    resultsTarget.hidden = false;
  }

  function setupSearch() {
    const input = byId("global-search");
    const results = byId("search-results");
    if (!input || !results) {
      return;
    }
    input.addEventListener("input", function () {
      performSearch(input.value);
    });
    input.addEventListener("focus", function () {
      if (normalize(input.value)) {
        performSearch(input.value);
      }
    });
    input.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        hideSearchResults();
        input.blur();
      } else if (event.key === "Enter") {
        const first = results.querySelector("[data-search-target]");
        if (first) {
          event.preventDefault();
          openItem(first.getAttribute("data-search-target"));
          hideSearchResults();
          input.value = "";
        }
      }
    });
    results.addEventListener("click", function (event) {
      const result = event.target.closest("[data-search-target]");
      if (!result) {
        return;
      }
      openItem(result.getAttribute("data-search-target"));
      hideSearchResults();
      input.value = "";
    });
    document.addEventListener("click", function (event) {
      if (!event.target.closest(".global-search-wrap")) {
        hideSearchResults();
      }
    });
  }

  function toolbarCards(toolbar) {
    const section = toolbar.getAttribute("data-filter-section");
    if (section === "numerical") {
      return all("#numerical-guides .num-card");
    }
    return all("#" + section + "-list .q-card");
  }

  function filterEmptyState(section, show) {
    const id = section + "-filter-empty";
    let element = byId(id);
    if (!show) {
      if (element) {
        element.remove();
      }
      return;
    }
    if (!element) {
      element = document.createElement("div");
      element.id = id;
      element.className = "empty-state";
      element.textContent = "No records match these filters. Clear one or more filters to see the full section.";
      const target = section === "numerical" ? byId("numerical-guides") : byId(section + "-list");
      if (target) {
        target.appendChild(element);
      }
    }
  }

  function syncExpandButton(toolbar) {
    const button = toolbar.querySelector(".expand-all");
    if (!button) {
      return;
    }
    const expandLabel = button.getAttribute("data-expand-label") || "Expand all";
    const collapseLabel = button.getAttribute("data-collapse-label") || "Collapse all";
    const cards = toolbarCards(toolbar).filter(function (card) {
      return !card.classList.contains("is-hidden");
    });
    const hasClosed = cards.some(function (card) {
      const answer = byId(card.id + "-answer");
      return answer && answer.hidden;
    });
    button.textContent = cards.length && !hasClosed ? collapseLabel : expandLabel;
  }

  function applyFilters(toolbar) {
    const section = toolbar.getAttribute("data-filter-section");
    const cards = toolbarCards(toolbar);
    const query = normalize((toolbar.querySelector(".local-search") || {}).value || "");
    const moduleSelect = toolbar.querySelector(".filter-module");
    const prioritySelect = toolbar.querySelector(".filter-priority");
    const typeSelect = toolbar.querySelector(".filter-type");
    const sourceSelect = toolbar.querySelector(".filter-source");
    const algorithmSelect = toolbar.querySelector(".filter-algorithm");
    const moduleValue = moduleSelect ? moduleSelect.value : "all";
    const priorityValue = prioritySelect ? prioritySelect.value : "all";
    const typeValue = typeSelect ? typeSelect.value : "all";
    const sourceValue = sourceSelect ? sourceSelect.value : "all";
    const algorithmValue = algorithmSelect ? algorithmSelect.value : "all";
    let visible = 0;

    cards.forEach(function (card) {
      const item = ITEM_BY_ID.get(card.getAttribute("data-qid"));
      let show = Boolean(item);
      if (item) {
        if (moduleValue !== "all" && item.module !== moduleValue) {
          show = false;
        }
        if (priorityValue !== "all" && String(item.priority) !== priorityValue) {
          show = false;
        }
        if (typeValue !== "all" && item.type !== typeValue) {
          show = false;
        }
        if (sourceValue !== "all" && (item.sources || []).indexOf(sourceValue) === -1) {
          show = false;
        }
        if (algorithmValue !== "all" && item.algorithm !== algorithmValue) {
          show = false;
        }
        if (query && (searchTextById.get(item.id) || "").indexOf(query) === -1) {
          show = false;
        }
      }
      card.classList.toggle("is-hidden", !show);
      if (show) {
        visible += 1;
      }
    });

    if (section === "numerical") {
      all("#numerical-guides .guide-section").forEach(function (guideSection) {
        const guideId = guideSection.getAttribute("data-guide");
        const anyVisible = all(".num-card", guideSection).some(function (card) {
          return !card.classList.contains("is-hidden");
        });
        guideSection.hidden = !anyVisible;
        const jumpLink = document.querySelector('[data-guide-jump="' + guideId + '"]');
        if (jumpLink) {
          jumpLink.hidden = !anyVisible;
        }
      });
    }

    filterEmptyState(section, visible === 0);
    const count = toolbar.querySelector(".result-count");
    if (count) {
      count.textContent = visible + " of " + cards.length + " shown";
    }
    syncExpandButton(toolbar);
  }

  function resetToolbar(section) {
    const toolbar = document.querySelector('.toolbar[data-filter-section="' + section + '"]');
    if (!toolbar) {
      return;
    }
    all("input, select", toolbar).forEach(function (control) {
      if (control.tagName === "SELECT") {
        control.value = "all";
      } else {
        control.value = "";
      }
    });
    applyFilters(toolbar);
  }

  function populateAlgorithmFilter(toolbar) {
    const select = toolbar.querySelector(".filter-algorithm");
    if (!select) {
      return;
    }
    const algorithms = Array.from(new Set(NUMERICALS.map(function (item) {
      return item.algorithm;
    }).filter(Boolean))).sort(function (left, right) {
      return left.localeCompare(right);
    });
    select.innerHTML = '<option value="all">All algorithms</option>' + algorithms.map(function (algorithm) {
      return '<option value="' + escapeAttr(algorithm) + '">' + escapeHtml(algorithm) + "</option>";
    }).join("");
  }

  function setupToolbars() {
    all(".toolbar[data-filter-section]").forEach(function (toolbar) {
      const section = toolbar.getAttribute("data-filter-section");
      const isNumerical = section === "numerical";
      const expandButton = toolbar.querySelector(".expand-all");
      const clearButton = toolbar.querySelector(".clear-filters");
      populateAlgorithmFilter(toolbar);
      const controls = all(".local-search, .filter-module, .filter-priority, .filter-type, .filter-source, .filter-algorithm", toolbar);
      if (expandButton) {
        expandButton.setAttribute("data-expand-label", isNumerical ? "Expand all solutions" : "Expand all");
        expandButton.setAttribute("data-collapse-label", isNumerical ? "Collapse all solutions" : "Collapse all");
        expandButton.addEventListener("click", function () {
          const cards = toolbarCards(toolbar).filter(function (card) {
            return !card.classList.contains("is-hidden");
          });
          const anyClosed = cards.some(function (card) {
            const answer = byId(card.id + "-answer");
            return answer && answer.hidden;
          });
          cards.forEach(function (card) {
            setCardOpen(card.id, anyClosed);
          });
          syncExpandButton(toolbar);
        });
      }
      controls.forEach(function (control) {
        control.addEventListener("input", function () { applyFilters(toolbar); });
        control.addEventListener("change", function () { applyFilters(toolbar); });
      });
      if (clearButton) {
        clearButton.addEventListener("click", function () {
          all("input, select", toolbar).forEach(function (control) {
            control.value = control.tagName === "SELECT" ? "all" : "";
          });
          applyFilters(toolbar);
        });
      }
      applyFilters(toolbar);
    });
  }

  function updateCompleteControls(id) {
    const isComplete = completed.has(id);
    all("[data-complete]").forEach(function (button) {
      if (button.getAttribute("data-complete") !== id) {
        return;
      }
      button.classList.toggle("is-complete", isComplete);
      button.setAttribute("aria-pressed", isComplete ? "true" : "false");
      button.innerHTML = isComplete ? "&#10003; Completed" : "Mark complete";
    });
    all("[data-qid]").forEach(function (card) {
      if (card.getAttribute("data-qid") === id) {
        card.classList.toggle("is-complete", isComplete);
      }
    });
  }

  function toggleComplete(id) {
    if (!ITEM_BY_ID.has(id)) {
      return;
    }
    if (completed.has(id)) {
      completed.delete(id);
    } else {
      completed.add(id);
    }
    saveProgress();
    updateCompleteControls(id);
    updateProgressUI();
  }

  function updateProgressUI() {
    const total = ALL_ITEMS.length;
    const done = completed.size;
    const percent = total ? Math.round((done / total) * 100) : 0;
    const sidePercent = byId("side-progress-percent");
    const sideBar = byId("side-progress-bar");
    const sideText = byId("side-progress-text");
    const dashPercent = byId("dash-progress-percent");
    const dashText = byId("dash-progress-text");
    const ring = byId("dash-progress-ring");
    if (sidePercent) { sidePercent.textContent = percent + "%"; }
    if (sideBar) { sideBar.style.width = percent + "%"; }
    if (sideText) { sideText.textContent = done + " of " + total + " questions completed"; }
    if (dashPercent) { dashPercent.textContent = percent + "%"; }
    if (dashText) { dashText.textContent = done + " of " + total + " questions completed"; }
    if (ring) { ring.style.setProperty("--progress", String(percent)); }
  }

  function setCardOpen(uniqueId, open) {
    const card = byId(uniqueId);
    if (!card) {
      return;
    }
    const answer = byId(uniqueId + "-answer");
    const button = card.querySelector('[data-toggle="' + uniqueId + '"]');
    const item = ITEM_BY_ID.get(card.getAttribute("data-qid"));
    if (answer) {
      answer.hidden = !open;
    }
    if (button) {
      button.setAttribute("aria-expanded", open ? "true" : "false");
      const isNumerical = item && item.type === "numerical";
      button.textContent = open
        ? (isNumerical ? "Hide full solution" : "Hide answer")
        : (isNumerical ? "Show full solution" : "Show answer");
    }
  }

  function openItem(qid) {
    const item = ITEM_BY_ID.get(qid);
    if (!item) {
      return;
    }
    const view = targetViewFor(item);
    activateView(view, { scroll: false });
    try {
      window.history.replaceState(null, "", "#" + view);
    } catch (error) {
      // History updates are optional; opening the card must still work.
    }
    resetToolbar(view === "numerical" ? "numerical" : item.section);
    const cardId = (item.type === "numerical" ? "num-" : "q-") + item.id;
    setCardOpen(cardId, true);
    const toolbar = document.querySelector('.toolbar[data-filter-section="' + (view === "numerical" ? "numerical" : item.section) + '"]');
    if (toolbar) {
      syncExpandButton(toolbar);
    }
    const card = byId(cardId);
    if (card) {
      card.setAttribute("tabindex", "-1");
      window.requestAnimationFrame(function () {
        card.scrollIntoView({ behavior: "smooth", block: "start" });
        card.focus({ preventScroll: true });
      });
    }
  }

  function closeNav() {
    document.body.classList.remove("nav-open");
    const scrim = byId("sidebar-scrim");
    const menu = byId("menu-toggle");
    if (scrim) {
      scrim.hidden = true;
    }
    if (menu) {
      menu.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-label", "Open navigation");
    }
  }

  function openNav() {
    document.body.classList.add("nav-open");
    const scrim = byId("sidebar-scrim");
    const menu = byId("menu-toggle");
    if (scrim) {
      scrim.hidden = false;
    }
    if (menu) {
      menu.setAttribute("aria-expanded", "true");
      menu.setAttribute("aria-label", "Close navigation");
    }
    const firstLink = document.querySelector("#sidebar .nav-link");
    if (firstLink) {
      firstLink.focus();
    }
  }

  function jumpToTop() {
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo({ top: 0, behavior: "auto" });
    root.style.scrollBehavior = previousBehavior;
  }

  function activateView(name, options) {
    const view = VIEWS.indexOf(name) === -1 ? "dashboard" : name;
    activeView = view;
    all(".view").forEach(function (section) {
      section.hidden = section.getAttribute("data-view") !== view;
    });
    all(".nav-link").forEach(function (link) {
      const isActive = link.getAttribute("data-nav") === view;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    document.title = (VIEW_TITLES[view] || "Dashboard") + " · BCAC 0022 OS Exam Lab";
    closeNav();
    if (!options || options.scroll !== false) {
      jumpToTop();
    }
  }

  function handleRoute() {
    let raw = "";
    try {
      raw = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    } catch (error) {
      raw = "";
    }
    let view = "dashboard";
    let anchor = "";
    if (VIEWS.indexOf(raw) !== -1) {
      view = raw;
    } else if (raw.indexOf("rev-") === 0) {
      view = "revision";
      anchor = raw;
    } else if (raw.indexOf("guide-") === 0) {
      view = "numerical";
      anchor = raw;
    } else if (raw) {
      anchor = raw;
    }
    activateView(view, { scroll: false });
    if (anchor) {
      const target = byId(anchor);
      if (target) {
        window.requestAnimationFrame(function () {
          const root = document.documentElement;
          const previousBehavior = root.style.scrollBehavior;
          root.style.scrollBehavior = "auto";
          target.scrollIntoView({ block: "start" });
          root.style.scrollBehavior = previousBehavior;
        });
        return;
      }
    }
    jumpToTop();
  }

  function setupNavigation() {
    const menu = byId("menu-toggle");
    const scrim = byId("sidebar-scrim");
    if (menu) {
      menu.addEventListener("click", function () {
        if (document.body.classList.contains("nav-open")) {
          closeNav();
        } else {
          openNav();
        }
      });
    }
    if (scrim) {
      scrim.addEventListener("click", closeNav);
    }
    all(".nav-link").forEach(function (link) {
      link.addEventListener("click", function (event) {
        const targetView = link.getAttribute("data-nav");
        if (targetView && window.location.hash === "#" + targetView) {
          event.preventDefault();
          activateView(targetView);
        }
        closeNav();
      });
    });
    window.addEventListener("hashchange", handleRoute);
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1000) {
        closeNav();
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeNav();
        hideSearchResults();
      }
    });
    handleRoute();
  }

  function setupModuleTabs() {
    all(".module-tab").forEach(function (button) {
      button.addEventListener("click", function () {
        activeModule = button.getAttribute("data-module-tab") || "I";
        all(".module-tab").forEach(function (tab) {
          const isActive = tab === button;
          tab.classList.toggle("active", isActive);
          tab.setAttribute("aria-selected", isActive ? "true" : "false");
        });
        renderModules();
        const study = byId("module-study");
        if (study) {
          study.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  function resetAllProgress() {
    if (!completed.size) {
      showToast("Progress is already empty.");
      return;
    }
    if (!window.confirm("Reset all completed-question progress? This cannot be undone.")) {
      return;
    }
    completed = new Set();
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      // Storage may be disabled; the in-memory reset still applies.
    }
    refreshAllCompleteControls();
    updateProgressUI();
    showToast("Progress reset.");
  }

  function setupGlobalActions() {
    const resetButton = byId("reset-progress");
    if (resetButton) {
      resetButton.addEventListener("click", resetAllProgress);
    }
    const exportButton = byId("export-progress");
    if (exportButton) {
      exportButton.addEventListener("click", exportProgress);
    }
    const importButton = byId("import-progress");
    const progressFile = byId("progress-file");
    if (importButton && progressFile) {
      importButton.addEventListener("click", function () {
        progressFile.click();
      });
      progressFile.addEventListener("change", function () {
        const file = progressFile.files && progressFile.files[0];
        importProgressFile(file);
        progressFile.value = "";
      });
    }
    const printButton = byId("print-btn");
    if (printButton) {
      printButton.addEventListener("click", function () {
        window.print();
      });
    }
    let printDetailsState = null;
    window.addEventListener("beforeprint", function () {
      const details = all(".module-topic");
      printDetailsState = details.map(function (topic) { return topic.open; });
      details.forEach(function (topic) { topic.open = true; });
    });
    window.addEventListener("afterprint", function () {
      if (!printDetailsState) {
        return;
      }
      all(".module-topic").forEach(function (topic, index) {
        topic.open = Boolean(printDetailsState[index]);
      });
      printDetailsState = null;
    });

    document.addEventListener("click", function (event) {
      const completeButtonElement = event.target.closest("[data-complete]");
      if (completeButtonElement) {
        event.preventDefault();
        toggleComplete(completeButtonElement.getAttribute("data-complete"));
        return;
      }

      const toggle = event.target.closest("[data-toggle]");
      if (toggle) {
        event.preventDefault();
        const uniqueId = toggle.getAttribute("data-toggle");
        const answer = byId(uniqueId + "-answer");
        if (!answer) {
          return;
        }
        setCardOpen(uniqueId, answer.hidden);
        const card = byId(uniqueId);
        if (card) {
          const section = card.classList.contains("num-card")
            ? "numerical"
            : card.getAttribute("data-section");
          const toolbar = document.querySelector('.toolbar[data-filter-section="' + section + '"]');
          if (toolbar) {
            syncExpandButton(toolbar);
          }
        }
        return;
      }

      const priorityLink = event.target.closest("[data-goto-priority]");
      if (priorityLink) {
        event.preventDefault();
        const priority = priorityLink.getAttribute("data-goto-priority");
        const targetSection = priorityLink.getAttribute("data-goto-section") || "important";
        activateView(targetSection, { scroll: false });
        try {
          window.history.replaceState(null, "", "#" + targetSection);
        } catch (error) {
          // Hash updates are optional; filtering must still work.
        }
        const toolbar = document.querySelector('.toolbar[data-filter-section="' + targetSection + '"]');
        if (toolbar) {
          resetToolbar(targetSection);
          const prioritySelect = toolbar.querySelector(".filter-priority");
          if (prioritySelect) {
            prioritySelect.value = priority;
          }
          applyFilters(toolbar);
          toolbar.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }

      const openLink = event.target.closest("[data-open-qid]");
      if (openLink) {
        event.preventDefault();
        openItem(openLink.getAttribute("data-open-qid"));
      }
    });
  }

  function init() {
    renderStaticCounts();
    renderQuestionLists();
    renderNumericalGuides();
    renderRevision();
    renderModules();
    renderDashboard();
    buildSearchIndex();
    setupToolbars();
    setupSearch();
    setupModuleTabs();
    setupGlobalActions();
    updateProgressUI();
    setupNavigation();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
