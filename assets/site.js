"use strict";
(() => {
  const paper = window.DEMO_PAPER || {}, samples = window.DEMO_SAMPLES || {}, config = window.SITE_CONTENT || {};
  const $ = id => document.getElementById(id);
  const array = value => Array.isArray(value) ? value : [];
  const text = value => value == null ? "" : String(value).trim();
  const create = (tag, className, content) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content !== undefined) element.textContent = text(content);
    return element;
  };
  const localAsset = value => {
    const path = text(value);
    return path && !path.startsWith("/") && !path.includes("..") && !path.includes("\\") && !/^[a-z][a-z\d+.-]*:/i.test(path) ? path : null;
  };
  const pauseAudio = except => document.querySelectorAll("audio").forEach(audio => { if (audio !== except) audio.pause(); });
  document.addEventListener("play", event => { if (event.target instanceof HTMLAudioElement) pauseAudio(event.target); }, true);
  let mathReady, mathQueue = Promise.resolve();
  function typesetMath(elements) {
    if (!elements.some(element => /\\[([]/.test(element.textContent))) return;
    if (!mathReady) {
      mathReady = new Promise((resolve, reject) => {
        window.MathJax = { tex: { inlineMath: [["\\(", "\\)"]], displayMath: [["\\[", "\\]"]], processEscapes: true }, svg: { fontCache: "local" }, startup: { typeset: false } };
        const script = document.createElement("script");
        script.src = localAsset(config.mathJaxUrl) || "assets/vendor/mathjax/tex-svg.js";
        script.async = true;
        script.onload = () => window.MathJax.startup.promise.then(resolve, reject);
        script.onerror = () => reject(new Error("The local mathematical notation renderer could not be loaded."));
        document.head.append(script);
      });
    }
    mathQueue = mathQueue.then(() => mathReady).then(() => window.MathJax.typesetPromise(elements)).catch(error => console.error(error));
  }
  function paragraphs(parent, value) {
    const blocks = Array.isArray(value) ? value : text(value).split(/\n\s*\n/);
    blocks.map(text).filter(Boolean).forEach(block => parent.append(create("p", "", block)));
  }
  function fill(id, value) { if (text(value)) { $(id).textContent = text(value); $(id).hidden = false; } }
  function configureResource(id, value) {
    if (!text(value)) return;
    let url;
    try { url = new URL(text(value)); } catch { return; }
    if (url.protocol !== "https:" || url.username || url.password) return;
    const link = $(id);
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.removeAttribute("role");
    link.removeAttribute("aria-disabled");
    link.querySelector(".release-status").remove();
    const arrow = create("span", "link-arrow", "↗");
    arrow.setAttribute("aria-hidden", "true");
    link.append(arrow);
  }
  configureResource("github-link", config.githubUrl);
  configureResource("paper-link", config.paperUrl);
  if (text(paper.title)) {
    const title = text(paper.title);
    $("paper-title").replaceChildren();
    if (/^TAR-CSS:/i.test(title)) $("paper-title").append(create("span", "title-name", "TAR-CSS:"), document.createTextNode(title.slice(8)));
    else $("paper-title").textContent = title;
    document.title = `${title} · Audio Demo`;
  }
  fill("paper-authors", array(paper.authors).map(text).filter(Boolean).join(" · "));
  fill("paper-affiliations", array(paper.affiliations).map(text).filter(Boolean).join(" · "));
  fill("overview-copy", typeof paper.overview === "string" ? paper.overview : "");
  if (text(paper.abstract)) { paragraphs($("abstract-copy"), paper.abstract); $("abstract").hidden = false; }
  fill("selection-note", samples.selectionNote);
  const allSampleGroups = [...array(samples.naturalness), ...array(samples.dialogue)];
  const datasets = [...new Set(allSampleGroups.map(group => text(group.dataset)).filter(Boolean))];
  const models = new Set(allSampleGroups.flatMap(group => array(group.items)).flatMap(item => array(item.audio)).map(clip => text(clip.model)).filter(model => model && !/^(original|natural|ground[ -]?truth)(\b|$)/i.test(model)));
  if (datasets.length || models.size) {
    const facts = [];
    if (datasets.length) facts.push(datasets.join(" & "));
    if (models.size) facts.push(`${models.size} synthesis systems`);
    facts.push("Naturalness & dialogue appropriateness");
    $("hero-meta").replaceChildren(...facts.map(fact => create("span", "", fact))); $("hero-meta").hidden = false;
  }
  const dialog = $("figure-dialog");
  const closeFigure = () => dialog.close();
  $("figure-dialog-close").addEventListener("click", closeFigure);
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeFigure();
  });
  dialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));
  function openFigure(figure) {
    const source = localAsset(figure.src); if (!source) return;
    $("figure-dialog-title").textContent = [text(figure.label), text(figure.title)].filter(Boolean).join(" · ");
    $("figure-dialog-image").src = source;
    $("figure-dialog-image").alt = text(figure.contentDescription || figure.caption || figure.title);
    $("figure-dialog-caption").textContent = text(figure.contentDescription || figure.caption);
    $("figure-dialog-source").href = source;
    const pdf = localAsset(figure.pdf);
    $("figure-dialog-pdf").hidden = !pdf;
    if (pdf) $("figure-dialog-pdf").href = pdf;
    dialog.showModal(); document.body.classList.add("dialog-open"); typesetMath([$("figure-dialog-caption")]);
  }
  function renderFigure(figure, featured) {
    const source = localAsset(figure.src); if (!source) return null;
    const label = text(figure.label) || `Figure ${text(figure.id)}`, title = text(figure.title), captionText = text(figure.contentDescription || figure.caption);
    const node = create("figure", `paper-figure ${featured ? "overview-figure" : "gallery-figure"}`);
    if (text(figure.id)) node.id = `figure-${text(figure.id).replace(/[^a-z0-9_-]/gi, "-")}`;
    const button = create("button", "figure-image-button"); button.type = "button";
    button.setAttribute("aria-label", `Enlarge ${label}${title ? `: ${title}` : ""}`);
    const img = create("img"); img.src = source; img.alt = captionText || title || label; img.loading = featured ? "eager" : "lazy"; img.decoding = "async";
    if (featured) img.fetchPriority = "high";
    if (figure.width && figure.height) { img.width = figure.width; img.height = figure.height; }
    if (!featured && figure.width / figure.height > 2.6) node.classList.add("figure-wide");
    img.addEventListener("load", () => { if (!featured && img.naturalWidth / img.naturalHeight > 2.6) node.classList.add("figure-wide"); });
    button.append(img, create("span", "zoom-hint", "↗")); button.lastElementChild.setAttribute("aria-hidden", "true");
    button.addEventListener("click", () => openFigure(figure));
    const caption = create("figcaption", "figure-caption");
    if (featured) caption.append(create("strong", "", `${label}.`), document.createTextNode(captionText));
    else { const heading = create("p", "figure-caption-title"); heading.append(create("strong", "", `${label} /`), document.createTextNode(title)); caption.append(heading, create("p", "", captionText)); }
    node.append(button, caption); return node;
  }
  array(paper.figures).forEach((figure, index) => { const element = renderFigure(figure, index === 0); if (element) $(index === 0 ? "overview-figure" : "figure-gallery").append(element); });
  function metricNumber(value) {
    if (typeof value === "number") return Number.isFinite(value) ? value : null;
    const cleaned = text(value).replace(/\\[()]/g, "").replace(/\$/g, "").replace(/\\text\{([^}]+)\}/g, "$1").replace(/[−–]/g, "-").replace(/,/g, "");
    const match = cleaned.match(/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)(?=\s|$|%|±|\\pm)/i);
    return match && Number.isFinite(Number(match[1])) ? Number(match[1]) : null;
  }
  function metricDirection(table, columnIndex) {
    if (table.rankingMode === "none") return null;
    if (Array.isArray(table.directions)) { const direction = table.directions[columnIndex]; return direction === "max" || direction === "min" ? direction : null; }
    const header = text(array(table.headers)[columnIndex]); return header.includes("↑") ? "max" : header.includes("↓") ? "min" : null;
  }
  function resultGroup(table, row, rowIndex) {
    if (Array.isArray(table.rowGroups)) return text(table.rowGroups[rowIndex]);
    const columns = array(table.groupColumns); return columns.length ? columns.map(index => text(row[index])).join("|") : "all";
  }
  function isReference(table, row, index) { return array(table.referenceRows).includes(index) || array(table.excludedRows).includes(index) || /^(original|natural(?: speech)?|ground[ -]?truth)(\b|$)/i.test(text(row[0])); }
  function bestCells(table) {
    const rows = array(table.rows), numeric = array(table.numericRows), winners = new Set();
    array(table.headers).forEach((_, column) => {
      const direction = metricDirection(table, column); if (!direction) return;
      const groups = new Map();
      rows.forEach((row, rowIndex) => {
        if (isReference(table, row, rowIndex)) return;
        const value = Array.isArray(numeric[rowIndex]) ? metricNumber(numeric[rowIndex][column]) : metricNumber(row[column]);
        if (value === null) return;
        const key = resultGroup(table, row, rowIndex), group = groups.get(key) || [];
        group.push({ rowIndex, value }); groups.set(key, group);
      });
      groups.forEach(group => {
        const best = (direction === "min" ? Math.min : Math.max)(...group.map(entry => entry.value));
        group.filter(entry => Math.abs(entry.value - best) <= 1e-12).forEach(entry => winners.add(`${entry.rowIndex}:${column}`));
      });
    }); return winners;
  }
  const tableButtons = [], tablePanels = [];
  const tableTopics = ["DailyTalk", "Waveforms", "NCSSD", "Modalities", "History selection", "Thresholds"];
  function selectTable(index, focus) {
    tableButtons.forEach((button, i) => { button.setAttribute("aria-selected", String(i === index)); button.tabIndex = i === index ? 0 : -1; tablePanels[i].hidden = i !== index; });
    if (focus) tableButtons[index].focus();
  }
  array(paper.tables).forEach((table, tableIndex) => {
    const id = `paper-table-${tableIndex + 1}`, label = text(table.label) || `Table ${tableIndex + 1}`, title = text(table.title) || label;
    const tab = create("button", "table-tab"); tab.type = "button"; tab.id = `${id}-tab`; tab.setAttribute("role", "tab"); tab.setAttribute("aria-controls", id); tab.setAttribute("aria-label", `${label}: ${title}`);
    tab.append(create("span", "table-number", label), create("span", "table-topic", tableTopics[tableIndex] || title));
    tab.addEventListener("click", () => selectTable(tableIndex, false)); tableButtons.push(tab); $("table-tabs").append(tab);
    const panel = create("section", "result-block"); panel.id = id; panel.setAttribute("role", "tabpanel"); panel.setAttribute("aria-labelledby", tab.id); panel.tabIndex = 0;
    const heading = create("div", "result-block-heading"); heading.append(create("h3", "", title));
    if (table.sourcePage) heading.append(create("span", "table-source", `Paper · p. ${table.sourcePage}`));
    const wrap = create("div", "results-scroll"); wrap.tabIndex = 0; wrap.setAttribute("role", "region"); wrap.setAttribute("aria-label", `${label}: ${title}. Scroll horizontally to see all columns.`);
    const node = create("table"); node.append(create("caption", "sr-only", `${label}. ${title}`));
    const thead = create("thead"), tr = create("tr"), tbody = create("tbody"), headers = array(table.headers), winners = bestCells(table);
    headers.forEach((header, index) => { const cell = create("th", index === 0 ? "sticky-column" : "", header); cell.scope = "col"; tr.append(cell); }); thead.append(tr);
    array(table.rows).forEach((row, rowIndex) => {
      const line = create("tr");
      if (rowIndex && resultGroup(table, row, rowIndex) !== resultGroup(table, table.rows[rowIndex - 1], rowIndex - 1)) line.classList.add("group-start");
      headers.forEach((_, columnIndex) => {
        const cell = create(columnIndex === 0 ? "th" : "td", columnIndex === 0 ? "sticky-column" : "", row[columnIndex]); if (columnIndex === 0) cell.scope = "row";
        if (winners.has(`${rowIndex}:${columnIndex}`)) { cell.classList.add("metric-best"); cell.dataset.best = "true"; cell.title = "Best system value for this metric (ties included)"; }
        line.append(cell);
      }); tbody.append(line);
    });
    panel.append(heading);
    if (text(table.note)) {
      const note = create("div", "table-note");
      note.id = id + "-note";
      paragraphs(note, table.note);
      panel.append(note);
      node.setAttribute("aria-describedby", note.id);
    }
    node.append(thead, tbody);
    wrap.append(node);
    const hint = create("p", "table-scroll-hint", "Scroll horizontally to view all metrics ↔");
    panel.append(wrap, hint);
    if ("ResizeObserver" in window) {
      const updateOverflow = () => { hint.hidden = wrap.scrollWidth <= wrap.clientWidth + 1; };
      const observer = new ResizeObserver(updateOverflow);
      observer.observe(wrap);
      observer.observe(node);
    } else hint.hidden = true;
    tablePanels.push(panel); $("result-tables").append(panel);
  });
  if (tableButtons.length) selectTable(0, false);
  function keyboardTabs(event, buttons, onSelect) {
    const index = buttons.indexOf(event.target); if (index < 0) return; let next;
    if (event.key === "ArrowRight") next = (index + 1) % buttons.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + buttons.length) % buttons.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = buttons.length - 1;
    else return;
    event.preventDefault(); onSelect(next, true);
  }
  $("table-tabs").addEventListener("keydown", event => keyboardTabs(event, tableButtons, selectTable));
  // Fetch clip durations only when a native player is in view.
  const nearPlayer = "IntersectionObserver" in window ? new IntersectionObserver(changes => {
    for (const { isIntersecting, target } of changes) {
      if (!isIntersecting) continue;
      nearPlayer.unobserve(target);
      target.preload = "metadata";
    }
  }, {rootMargin: "180px 0px"}) : null;
  function appendPlayer(parent, source, id, label) {
    const src = localAsset(source); if (!src) return;
    const audio = create("audio"); audio.id = id; audio.controls = true; audio.preload = "none"; audio.src = src; audio.setAttribute("aria-label", label);
    audio.append(document.createTextNode("Your browser does not support audio playback."));
    audio.addEventListener("error", () => { audio.hidden = true; parent.append(create("p", "sample-unavailable", "This audio could not be loaded.")); }, { once: true }); parent.append(audio);
    nearPlayer?.observe(audio);
    return audio;
  }
  const previews = window.DEMO_LISTENING || {};
  function playbackButton(audio, description) {
    const button = create("button", "play-toggle");
    button.type = "button";
    const sync = () => {
      button.classList.toggle("is-playing", !audio.paused);
      button.setAttribute("aria-label", (audio.paused ? "Play " : "Pause ") + description);
    };
    button.addEventListener("click", () => {
      if (!audio.paused) return audio.pause();
      audio.play().catch(error => {
        if (error.name === "AbortError") return;
        if (!audio.error) { audio.controls = true; audio.hidden = false; }
        sync();
      });
    });
    audio.addEventListener("play", sync);
    audio.addEventListener("pause", sync);
    audio.addEventListener("error", () => { button.disabled = true; });
    sync();
    return button;
  }
  // Use measured RMS envelopes for the two featured recordings. The range
  // input supports keyboard seeking and the audio element owns playback.
  function featuredPlayer(cell, clip, id, label) {
    const audio = appendPlayer(cell, clip.src, id, label);
    const wave = previews.waveforms?.[clip.src];
    if (!audio || !wave?.peaks?.length) return;
    const controls = create("div", "wave-controls"), track = create("div", "wave-track");
    const bars = create("div", "wave-bars"), seek = create("input", "wave-seek");
    bars.setAttribute("aria-hidden", "true");
    wave.peaks.forEach(peak => {
      const bar = create("span");
      bar.style.height = peak + "%";
      bars.append(bar);
    });
    seek.type = "range"; seek.min = 0; seek.max = wave.seconds; seek.step = 0.01; seek.value = 0;
    seek.setAttribute("aria-label", "Seek in " + label);
    const clock = create("span", "wave-time");
    const time = seconds => Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
    let played = 0;
    const draw = () => {
      const current = audio.currentTime;
      const length = Number.isFinite(audio.duration) ? audio.duration : wave.seconds;
      seek.value = current;
      seek.setAttribute("aria-valuetext", time(current) + " of " + time(length));
      const end = Math.min(wave.peaks.length, Math.round(wave.peaks.length * current / length));
      while (played < end) bars.children[played++].classList.add("played");
      while (played > end) bars.children[--played].classList.remove("played");
      const display = current && !audio.ended ? time(current) : time(length);
      if (clock.textContent !== display) clock.textContent = display;
    };
    seek.addEventListener("input", () => { audio.currentTime = Number(seek.value); draw(); });
    seek.addEventListener("keydown", event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      seek.valueAsNumber += event.key === "ArrowLeft" ? -0.25 : 0.25;
      audio.currentTime = Number(seek.value);
      draw();
    });
    let frame;
    const animate = () => { draw(); if (!audio.paused) frame = requestAnimationFrame(animate); };
    audio.addEventListener("playing", () => { cancelAnimationFrame(frame); animate(); });
    for (const event of ["pause", "seeked", "ended", "loadedmetadata"]) audio.addEventListener(event, draw);
    audio.addEventListener("error", () => { controls.hidden = true; });
    track.append(bars, seek);
    controls.append(playbackButton(audio, label), track, clock);
    cell.append(controls);
    nearPlayer?.unobserve(audio); audio.preload = "metadata"; audio.hidden = true; audio.controls = false;
    draw();
  }

  function appendHistory(parent, sample, scope) {
    const history = array(sample.history);
    if (!history.length) return;
    const section = create("section", "history-panel"), full = create("div", "history-complete");
    const title = create("div", "history-title");
    title.append(create("h4", "", "Dialogue history"), create("span", "", history.length + " turns"));
    full.append(title);
    const player = appendPlayer(full, sample.historyAudio, scope + "-history-complete", "Complete dialogue history");
    const list = create("ol", "dialogue-history");
    list.setAttribute("aria-label", "Dialogue transcript"); list.tabIndex = 0;
    let active = null;
    function highlight(line) {
      if (line === active) return;
      active?.removeAttribute("aria-current");
      active = line || null;
      if (!active) return;
      active.setAttribute("aria-current", "true");
      const row = active.getBoundingClientRect(), area = list.getBoundingClientRect();
      if (row.top < area.top || row.bottom > area.bottom)
        list.scrollTop += row.top - area.top - Math.max(0, (area.height - row.height) / 2);
    }
    history.forEach((turn, index) => {
      const line = create("li", "history-turn"), copy = create("div", "history-turn-copy");
      const meta = create("div", "history-turn-meta");
      meta.append(create("strong", "", turn.speaker || "Speaker " + (index + 1)));
      if (text(turn.emotion)) meta.append(create("span", "", turn.emotion));
      copy.append(meta, create("p", "", turn.text));
      const name = "turn " + (index + 1) + ", " + text(turn.speaker);
      const audio = appendPlayer(line, turn.src, scope + "-history-" + index, name);
      if (audio) {
        nearPlayer?.unobserve(audio); audio.hidden = true; audio.controls = false;
        line.append(playbackButton(audio, name));
        audio.addEventListener("play", () => highlight(line));
        audio.addEventListener("pause", () => { if (active === line) highlight(null); });
      }
      line.append(copy); list.append(line);
    });
    const ends = previews.timings?.[sample.id];
    if (player && ends?.length === history.length) {
      const sync = () => {
        if (player.paused) return;
        const index = ends.findIndex(end => player.currentTime < end);
        highlight(list.children[index]);
      };
      for (const name of ["play", "timeupdate", "seeked"]) player.addEventListener(name, sync);
      player.addEventListener("pause", () => { if (!list.querySelector(".is-playing")) highlight(null); });
    }
    section.append(full, list); parent.append(section);
  }
  const modelOrder = ["tar-css", "original", "dailytalk", "fc-talker", "dialoguegcn", "msrgcn", "ecss", "i3-css", "radka-css"];
  const modelRank = value => { const key = text(value).toLowerCase().replace(/\s+/g, "").replace(/³/g, "3"); const index = modelOrder.indexOf(key); return index < 0 ? modelOrder.length : index; };
  const rememberHash = hash => {
    if (location.hash !== hash) history.replaceState(history.state, "", hash);
  };
  function sampleBrowser(mode, contextual) {
    const entries = array(samples[mode]).flatMap(group => array(group.items).map(sample => ({ ...sample, dataset: text(group.dataset || sample.dataset) }))); if (!entries.length) return;
    const root = $(`${mode}-browser`); let selected = 0, visible = entries.map((_, index) => index); const controls = {};
    const labelFor = index => text(entries[index].label) || `${contextual ? "D-MOS" : "MOS"} ${index + 1}`;
    const hashFor = index => `#${contextual ? "dmos" : "mos"}-${index + 1}`;
    function remember() {
      rememberHash(visible.length ? hashFor(selected) : contextual ? "#dmos" : "#mos");
    }
    const toolbar = $(mode + "-filters"), count = create("p", "sample-count"), filters = create("div", "sample-filters"); toolbar.append(count, filters);
    const rail = create("div", "sample-rail"); rail.setAttribute("aria-label", "Choose an audio example");
    const cardContainer = create("div");
    root.append(rail, cardContainer);
    const fields = [{ key: "dataset", label: "Dataset", all: "All datasets" }, { key: "emotion", label: "Emotion", all: "All emotions" }];
    if (contextual) fields.push({ key: "historyBin", label: "History", all: "All lengths" });
    fields.forEach(field => {
      const values = [...new Set(entries.map(entry => text(entry[field.key])).filter(Boolean))]; if (values.length < 2) return;
      if (field.key === "historyBin") values.sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
      const label = create("label", "sample-filter"); label.append(create("span", "", field.label));
      const select = create("select"); select.setAttribute("aria-label", `${contextual ? "Dialogue" : "Naturalness"} examples: ${field.label.toLowerCase()}`);
      const all = create("option", "", field.all); all.value = ""; select.append(all);
      values.forEach(value => { const option = create("option", "", value); option.value = value; select.append(option); }); label.append(select); controls[field.key] = select; filters.append(label); select.addEventListener("change", updateFilters);
    });
    function choose(index, announce) {
      selected = index; pauseAudio(); renderRail(); renderCard();
      if (announce) {
        remember();
        $("sample-announcement").textContent = `${labelFor(index)}, ${entries[index].dataset}, ${entries[index].emotion}`;
      }
    }
    function updateFilters() {
      visible = entries.map((entry, index) => ({ entry, index })).filter(({ entry }) => Object.entries(controls).every(([key, control]) => !control.value || text(entry[key]) === control.value)).map(({ index }) => index);
      if (!visible.includes(selected)) selected = visible[0];
      pauseAudio(); renderRail(); renderCard(); remember();
    }
    function renderRail() {
      count.textContent = visible.length === entries.length ? `${entries.length} samples` : `${visible.length} of ${entries.length} samples`; rail.replaceChildren();
      visible.forEach(index => {
        const entry = entries[index], button = create("button", "sample-choice"); button.type = "button"; button.setAttribute("aria-pressed", String(index === selected));
        button.setAttribute("aria-label", `${labelFor(index)}, ${entry.dataset}${entry.emotion ? `, ${entry.emotion}` : ""}${contextual && entry.historyLength != null ? `, ${entry.historyLength} history utterances` : ""}`);
        const copy = create("span", "sample-choice-text"); copy.append(create("strong", "", labelFor(index)));
        const sub = [text(entry.emotion), contextual && entry.historyLength != null ? `${entry.historyLength} turns` : ""].filter(Boolean).join(" · "); if (sub) copy.append(create("small", "", sub));
        button.append(copy);
        button.addEventListener("click", () => {
          choose(index, true);
          rail.querySelector('[aria-pressed="true"]').focus({preventScroll: true});
        });
        rail.append(button);
      }); rail.hidden = !visible.length;
      revealChoice();
    }
    function revealChoice() {
      const active = rail.querySelector('[aria-pressed="true"]');
      if (active) {
        const item = active.getBoundingClientRect(), strip = rail.getBoundingClientRect();
        if (item.left < strip.left || item.right > strip.right)
          rail.scrollLeft += item.left - strip.left - (strip.width - item.width) / 2;
      }
    }
    function renderCard() {
      cardContainer.querySelectorAll("audio").forEach(audio => nearPlayer?.unobserve(audio));
      if (window.MathJax?.typesetClear) window.MathJax.typesetClear([cardContainer]); cardContainer.replaceChildren();
      if (!visible.length) {
        const empty = create("div", "empty-samples", "No excerpts match these filters."), reset = create("button", "", "Clear filters"); reset.type = "button";
        reset.addEventListener("click", () => { Object.values(controls).forEach(control => { control.value = ""; }); updateFilters(); }); empty.append(reset); cardContainer.append(empty); return;
      }
      const sample = entries[selected], scope = `${mode}-sample-${selected + 1}`, card = create("article", "sample-card"); card.setAttribute("aria-label", `${contextual ? "Dialogue" : "Naturalness"} sample ${selected + 1}`);
      const top = create("div", "sample-card-top"), heading = create("div", "sample-card-heading");
      heading.append(create("h3", "", labelFor(selected)), create("span", "sample-dataset", sample.dataset));
      const pager = create("div", "sample-pager"), position = visible.indexOf(selected); pager.append(create("span", "", `${position + 1} / ${visible.length}`));
      [{ offset: -1, name: "Previous sample", glyph: "‹" }, { offset: 1, name: "Next sample", glyph: "›" }].forEach(action => {
        const button = create("button", "", action.glyph); button.type = "button"; button.setAttribute("aria-label", action.name); button.disabled = position + action.offset < 0 || position + action.offset >= visible.length;
        button.addEventListener("click", () => choose(visible[position + action.offset], true)); pager.append(button);
      }); top.append(heading, pager); card.append(top);
      const layout = create("div", contextual ? "listening-layout with-history" : "listening-layout");
      if (contextual) appendHistory(layout, sample, scope);
      const target = create("section", "target-region"), utterance = create("div", "target-utterance");
      const meta = create("div", "utterance-meta");
      meta.append(create("span", "target-label", contextual ? "Response" : "Target sentence"));
      if (text(sample.speaker)) meta.append(create("span", "", sample.speaker));
      if (text(sample.emotion)) meta.append(create("span", "metadata-tag", sample.emotion));
      const quote = create("blockquote"); quote.append(create("p", "", sample.text));
      utterance.append(meta, quote); target.append(utterance);
      const featured = create("div", "featured-pair"), grid = create("div", "audio-grid");
      const clips = [...array(sample.audio)].sort((a, b) => modelRank(a.model) - modelRank(b.model));
      clips.forEach((clip, index) => {
        const model = text(clip.model), id = scope + "-audio-" + index;
        const proposed = /^tar-css$/i.test(model), reference = model === "Original";
        const cell = create("div", "audio-cell"), name = create("div", "audio-model-heading");
        const label = create("strong", proposed ? "proposed" : "", model);
        name.append(label); cell.append(name);
        const description = [sample.dataset, labelFor(selected), model].join(", ");
        if (proposed || reference) {
          cell.classList.add(proposed ? "featured-ours" : "featured-reference");
          name.append(create("span", "audio-model-note", proposed ? "Ours" : "Reference"));
          featuredPlayer(cell, clip, id, description); featured.append(cell);
        } else {
          appendPlayer(cell, clip.src, id, description); grid.append(cell);
        }
      });
      const baselines = create("div", "comparison-audio");
      baselines.append(create("h4", "", "Comparison systems"), grid);
      target.append(featured, baselines); layout.append(target);
      card.append(layout); cardContainer.append(card); typesetMath([card]);
    }
    renderRail(); renderCard();
    if ("ResizeObserver" in window) new ResizeObserver(revealChoice).observe(rail);
    return {
      show(index) {
        if (!entries[index]) return;
        if (!visible.includes(index)) {
          Object.values(controls).forEach(control => { control.value = ""; });
          visible = entries.map((_, i) => i);
        }
        if (selected !== index) choose(index, false);
      }
    };
  }
  const browsers = [sampleBrowser("naturalness", false), sampleBrowser("dialogue", true)];
  function applyHash() {
    const hash = window.location.hash;
    if (/^#(mos|dmos|listening|dialogue-samples|naturalness-samples)$/.test(hash)) pauseAudio();
    const sample = hash.match(/^#(d?mos)-(\d+)$/);
    if (sample) {
      const mode = sample[1] === "dmos" ? 1 : 0;
      browsers[mode]?.show(Number(sample[2]) - 1);
      $(sample[1]).scrollIntoView({behavior: "instant", block: "start"});
    }
    const match = hash.match(/^#paper-table-(\d+)$/);
    if (match && tableButtons[Number(match[1]) - 1]) {
      selectTable(Number(match[1]) - 1, false);
      $("table-tabs").scrollIntoView({behavior: "instant", block: "start"});
    }
  }
  window.addEventListener("hashchange", applyHash); applyHash();
  const navLinks = [...document.querySelectorAll(".site-header nav a")];
  const header = document.querySelector(".site-header");
  let activeLink;
  function highlightSection() {
    const probe = header.offsetHeight + Math.min(150, window.innerHeight * .2);
    const current = navLinks.find(link => {
      const rect = $(link.hash.slice(1)).getBoundingClientRect();
      return rect.top <= probe && rect.bottom > probe;
    });
    if (current === activeLink) return;
    activeLink?.removeAttribute("aria-current");
    current?.setAttribute("aria-current", "location");
    activeLink = current;
  }
  window.addEventListener("scroll", highlightSection, {passive: true});
  window.addEventListener("resize", highlightSection);
  highlightSection();
  typesetMath([document.querySelector("main")]);
})();
