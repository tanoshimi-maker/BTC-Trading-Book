(function () {
  "use strict";

  const CHAPTER_CATALOG = [
    { key: "HOME", label: "首页导览", order: 0 },
    { key: "chapters/ch01", label: "第 1 章 风险管理", order: 1 },
    { key: "chapters/ch02", label: "第 2 章 概率论与数理统计", order: 2 },
    { key: "chapters/ch03", label: "第 3 章 金融市场微观结构", order: 3 },
    { key: "chapters/ch04", label: "第 4 章 金融衍生品", order: 4 },
    { key: "chapters/ch05", label: "第 5 章 博弈论", order: 5 },
    { key: "chapters/ch06", label: "第 6 章 行为金融学", order: 6 },
    { key: "chapters/ch07", label: "第 7 章 技术分析", order: 7 },
    { key: "chapters/ch08", label: "第 8 章 量化金融", order: 8 },
    { key: "chapters/ch09", label: "第 9 章 复杂系统理论", order: 9 },
    { key: "chapters/ch10", label: "第 10 章 资产定价理论", order: 10 },
    { key: "chapters/ch11", label: "第 11 章 宏观经济学", order: 11 },
    { key: "chapters/ch12", label: "第 12 章 货币与金融学", order: 12 },
    { key: "chapters/ch13", label: "第 13 章 微观经济学", order: 13 },
    { key: "chapters/ch14", label: "第 14 章 区块链与加密经济学", order: 14 },
    { key: "chapters/appendix", label: "附录与速查工具", order: 15 }
  ];

  const HIGHLIGHT_COLORS = [
    { id: "lime", label: "酸绿", hex: "#CCFF00" },
    { id: "cyan", label: "激光青", hex: "#00F0FF" },
    { id: "magenta", label: "霓虹粉", hex: "#FF4DA6" },
    { id: "amber", label: "琥珀金", hex: "#FFC83D" }
  ];

  const CHAPTER_MAP = {};
  CHAPTER_CATALOG.forEach(function (c) { CHAPTER_MAP[c.key] = c; });

  const cfg = window.BTC_BOOK_NOTES_CONFIG || {};
  const SUPABASE_URL = (cfg.SUPABASE_URL || "").trim();
  const SUPABASE_ANON_KEY = (cfg.SUPABASE_ANON_KEY || "").trim();
  const USERNAME_DOMAIN = (cfg.USERNAME_DOMAIN || "btcbook.local").trim();
  const HAS_CONFIG = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

  let sb = null;
  let sdkStatus = HAS_CONFIG ? "loading" : "unconfigured"; // "unconfigured" | "loading" | "ready" | "sdk_failed"

  const state = {
    open: false,
    user: null,
    authMode: "login",
    activeTab: "chapter", // "chapter" | "all"
    typeFilter: "all", // "all" | "notebook" | "highlight"
    editorPreview: false,
    notes: [],
    loading: false,
    saving: false,
    editingId: null,
    searchQuery: "",
    statusMsg: "",
    statusType: "info",
    selectedColor: "lime",
    pendingHighlight: null, // { quote_text, quote_prefix, quote_suffix, chapter_key, chapter_title, color, rect }
    activePopoverNoteId: null
  };

  function getCurrentChapterInfo() {
    const rawHash = (window.location.hash || "#/").replace(/^#/, "");
    const pathOnly = rawHash.split("?")[0].replace(/^\/+/, "").replace(/\/+$/, "").replace(/\.md$/i, "");
    const key = !pathOnly || pathOnly === "HOME" || pathOnly === "README" ? "HOME" : pathOnly;
    const h1 = document.querySelector(".markdown-section > h1");
    const domTitle = h1 && key !== "HOME" ? h1.textContent.trim() : "";
    const catalogItem = CHAPTER_MAP[key];
    return {
      key: key,
      title: (catalogItem && catalogItem.label) || domTitle || key
    };
  }

  function formatDisplayUser(user) {
    if (!user) return "";
    const metaName = user.user_metadata && user.user_metadata.username;
    if (metaName) return metaName;
    const email = user.email || "";
    const suffix = "@" + USERNAME_DOMAIN;
    if (email.toLowerCase().endsWith(suffix.toLowerCase())) {
      return email.slice(0, -suffix.length);
    }
    return email;
  }

  function normalizeAccountInput(raw) {
    const val = (raw || "").trim();
    if (!val) return { error: "请输入账号（用户名或邮箱）" };
    if (val.includes("@")) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return { error: "邮箱格式不正确" };
      return { email: val.toLowerCase(), username: val.split("@")[0] };
    }
    if (!/^[a-zA-Z0-9._-]{3,32}$/.test(val)) {
      return { error: "用户名需为 3~32 位字母、数字、下划线或点号（或直接填邮箱）" };
    }
    return { email: val.toLowerCase() + "@" + USERNAME_DOMAIN, username: val };
  }

  function translateAuthError(err) {
    const msg = (err && err.message) ? String(err.message) : "操作失败，请稍后重试";
    const lower = msg.toLowerCase();
    if (lower.includes("invalid login credentials")) return "账号或密码错误，请重新检查";
    if (lower.includes("user already registered") || lower.includes("already been registered")) return "该账号已被注册，请直接切换到「账号登录」";
    if (lower.includes("email logins are disabled")) return "后台未开启账号密码登录：请在 Supabase → Authentication → Providers → Email 打开 Enable Email provider 并保存";
    if (lower.includes("email not confirmed")) return "账号尚未验证：请先在 Supabase 后台 Authentication → Providers → Email 中关闭 Confirm email";
    if (lower.includes("password should be at least")) return "密码长度至少需要 6 位";
    if (lower.includes("rate limit") || lower.includes("too many requests")) return "操作过于频繁，请稍等 1 分钟再试";
    if (lower.includes("failed to fetch") || lower.includes("network")) return "无法连接云端笔记服务，请检查网络或代理设置";
    return msg;
  }

  function formatTime(iso) {
    if (!iso) return "";
    try {
      const d = new Date(iso);
      const pad = function (n) { return String(n).padStart(2, "0"); };
      return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
    } catch (e) {
      return iso;
    }
  }

  function chapterOrder(key) {
    return CHAPTER_MAP[key] ? CHAPTER_MAP[key].order : 999;
  }

  function chapterLabel(key, fallbackTitle) {
    return (CHAPTER_MAP[key] && CHAPTER_MAP[key].label) || fallbackTitle || key;
  }

  // ==================== Safe Markdown + KaTeX Renderer ====================
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderMathSnippet(tex, displayMode) {
    const cleaned = (tex || "").trim();
    if (!window.katex || !cleaned) {
      return displayMode ? "$$" + escapeHtml(tex) + "$$" : "$" + escapeHtml(tex) + "$";
    }
    try {
      const html = window.katex.renderToString(cleaned, {
        displayMode: displayMode,
        throwOnError: false,
        strict: "ignore",
        trust: false
      });
      return displayMode ? '<div class="notes-md-math-block">' + html + "</div>" : html;
    } catch (e) {
      return displayMode ? "$$" + escapeHtml(tex) + "$$" : "$" + escapeHtml(tex) + "$";
    }
  }

  function renderMarkdownSafe(raw) {
    const text = String(raw || "").replace(/\r\n/g, "\n");
    if (!text.trim()) return "";

    const codeBlocks = [];
    const inlineCodes = [];
    const mathBlocks = [];

    // 1. Protect fenced code blocks
    let s = text.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, function (_, lang, code) {
      const id = codeBlocks.length;
      codeBlocks.push('<pre class="notes-md-pre"><code>' + escapeHtml(code.replace(/\n$/, "")) + "</code></pre>");
      return "@@NOTE_CODEBLOCK_" + id + "@@";
    });

    // 2. Protect inline code
    s = s.replace(/`([^`\n]+)`/g, function (_, code) {
      const id = inlineCodes.length;
      inlineCodes.push('<code class="notes-md-code">' + escapeHtml(code) + "</code>");
      return "@@NOTE_INLINECODE_" + id + "@@";
    });

    // 3. Protect display math $$...$$
    s = s.replace(/\$\$([\s\S]*?)\$\$/g, function (_, tex) {
      const id = mathBlocks.length;
      mathBlocks.push(renderMathSnippet(tex, true));
      return "@@NOTE_MATH_" + id + "@@";
    });

    // 4. Protect inline math $...$
    s = s.replace(/\$([^\$\n]+?)\$/g, function (match, tex) {
      if (/^\s|\s$/.test(tex)) return match;
      const id = mathBlocks.length;
      mathBlocks.push(renderMathSnippet(tex, false));
      return "@@NOTE_MATH_" + id + "@@";
    });

    // 5. Escape all remaining raw HTML (prevents XSS completely)
    s = escapeHtml(s);

    // 6. Block-level formatting line by line
    const lines = s.split("\n");
    const out = [];
    let inUl = false;
    let inOl = false;

    function closeLists() {
      if (inUl) { out.push("</ul>"); inUl = false; }
      if (inOl) { out.push("</ol>"); inOl = false; }
    }

    function formatInline(line) {
      let r = line;
      r = r.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a class="notes-md-link" href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
      r = r.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      r = r.replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
      r = r.replace(/~~([^~]+)~~/g, "<del>$1</del>");
      return r;
    }

    lines.forEach(function (line) {
      const trimmed = line.trim();
      if (/^@@NOTE_CODEBLOCK_\d+@@$/.test(trimmed)) {
        closeLists();
        out.push(trimmed);
        return;
      }
      if (/^@@NOTE_MATH_\d+@@$/.test(trimmed)) {
        closeLists();
        out.push(trimmed);
        return;
      }
      if (!trimmed) {
        closeLists();
        return;
      }
      const hMatch = trimmed.match(/^(#{1,4})\s+(.*)$/);
      if (hMatch) {
        closeLists();
        const lvl = Math.min(4, hMatch[1].length);
        out.push('<div class="notes-md-h notes-md-h' + lvl + '">' + formatInline(hMatch[2]) + "</div>");
        return;
      }
      if (/^&gt;\s?/.test(trimmed)) {
        closeLists();
        out.push('<blockquote class="notes-md-quote">' + formatInline(trimmed.replace(/^&gt;\s?/, "")) + "</blockquote>");
        return;
      }
      const ulMatch = trimmed.match(/^[-*+]\s+(.*)$/);
      if (ulMatch) {
        if (inOl) { out.push("</ol>"); inOl = false; }
        if (!inUl) { out.push('<ul class="notes-md-list">'); inUl = true; }
        out.push("<li>" + formatInline(ulMatch[1]) + "</li>");
        return;
      }
      const olMatch = trimmed.match(/^\d+\.\s+(.*)$/);
      if (olMatch) {
        if (inUl) { out.push("</ul>"); inUl = false; }
        if (!inOl) { out.push('<ol class="notes-md-list">'); inOl = true; }
        out.push("<li>" + formatInline(olMatch[1]) + "</li>");
        return;
      }
      closeLists();
      out.push('<p class="notes-md-p">' + formatInline(line) + "</p>");
    });
    closeLists();

    let html = out.join("\n");
    html = html.replace(/@@NOTE_MATH_(\d+)@@/g, function (_, id) { return mathBlocks[Number(id)] || ""; });
    html = html.replace(/@@NOTE_INLINECODE_(\d+)@@/g, function (_, id) { return inlineCodes[Number(id)] || ""; });
    html = html.replace(/@@NOTE_CODEBLOCK_(\d+)@@/g, function (_, id) { return codeBlocks[Number(id)] || ""; });
    return html;
  }

  // ==================== Supabase Multi-CDN Loader ====================
  function loadScript(url) {
    return new Promise(function (resolve, reject) {
      const s = document.createElement("script");
      s.src = url;
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function ensureSupabaseClient() {
    if (!HAS_CONFIG) {
      sdkStatus = "unconfigured";
      return null;
    }
    if (sb) {
      sdkStatus = "ready";
      return sb;
    }
    const cdnFallbacks = [
      "https://unpkg.com/@supabase/supabase-js@2/dist/umd/supabase.js",
      "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js"
    ];
    if (!window.supabase || typeof window.supabase.createClient !== "function") {
      for (let i = 0; i < cdnFallbacks.length; i++) {
        try {
          await loadScript(cdnFallbacks[i]);
          if (window.supabase && typeof window.supabase.createClient === "function") break;
        } catch (e) {}
      }
    }
    if (window.supabase && typeof window.supabase.createClient === "function") {
      sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          storageKey: "btc-quant-book-notes-auth"
        }
      });
      sdkStatus = "ready";
      return sb;
    }
    sdkStatus = "sdk_failed";
    return null;
  }

  // ==================== DOM Containers ====================
  const fab = document.createElement("button");
  fab.id = "acid-notes-fab";
  fab.type = "button";
  fab.title = "打开我的云端读书笔记与划线标注";
  fab.setAttribute("aria-label", "打开云端笔记面板");
  fab.innerHTML = '<span class="notes-fab-icon" aria-hidden="true">✎</span><span class="notes-fab-text">笔记</span><span class="notes-fab-badge" id="acid-notes-badge" hidden>0</span>';

  const backdrop = document.createElement("div");
  backdrop.id = "acid-notes-backdrop";
  backdrop.setAttribute("aria-hidden", "true");

  const drawer = document.createElement("aside");
  drawer.id = "acid-notes-drawer";
  drawer.setAttribute("role", "dialog");
  drawer.setAttribute("aria-label", "云端个人读书笔记");
  drawer.setAttribute("aria-hidden", "true");

  const selToolbar = document.createElement("div");
  selToolbar.id = "acid-sel-toolbar";
  selToolbar.setAttribute("role", "toolbar");
  selToolbar.setAttribute("aria-label", "划词标注工具条");
  selToolbar.hidden = true;

  const hlPopover = document.createElement("div");
  hlPopover.id = "acid-hl-popover";
  hlPopover.setAttribute("role", "dialog");
  hlPopover.setAttribute("aria-label", "原文划线批注");
  hlPopover.hidden = true;

  document.body.appendChild(fab);
  document.body.appendChild(backdrop);
  document.body.appendChild(drawer);
  document.body.appendChild(selToolbar);
  document.body.appendChild(hlPopover);

  function setStatus(msg, type) {
    state.statusMsg = msg || "";
    state.statusType = type || "info";
    renderStatus();
  }

  function updateFabBadge() {
    const badge = document.getElementById("acid-notes-badge");
    if (!badge) return;
    if (!state.user) {
      badge.hidden = true;
      return;
    }
    const ch = getCurrentChapterInfo();
    const count = state.notes.filter(function (n) { return n.chapter_key === ch.key; }).length;
    if (count > 0) {
      badge.textContent = count > 99 ? "99+" : String(count);
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }
  }

  function openDrawer() {
    if (window.innerWidth <= 900 && document.body.classList.contains("close")) {
      document.body.classList.remove("close");
    }
    hideSelectionToolbar();
    closeHlPopover();
    state.open = true;
    drawer.classList.add("open");
    backdrop.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("acid-notes-open");
    renderDrawer();
    if (state.user && state.notes.length === 0 && !state.loading) {
      fetchNotes();
    }
  }

  function closeDrawer() {
    state.open = false;
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("acid-notes-open");
  }

  fab.addEventListener("click", function () {
    if (state.open) closeDrawer();
    else openDrawer();
  });

  backdrop.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (!hlPopover.hidden) closeHlPopover();
      else if (!selToolbar.hidden) hideSelectionToolbar();
      else if (state.open) closeDrawer();
    }
  });

  // ==================== Inline Highlight & Anchor Engine ====================
  const SKIP_TAGS = { SCRIPT: 1, STYLE: 1, PRE: 1, TEXTAREA: 1, INPUT: 1, BUTTON: 1 };

  function isExcludedElement(node) {
    let cur = node && node.nodeType === 3 ? node.parentElement : node;
    while (cur && cur !== document.body) {
      if (SKIP_TAGS[cur.tagName]) return true;
      if (cur.classList) {
        if (
          cur.classList.contains("katex-mathml") ||
          cur.classList.contains("chapter-meta-bar") ||
          cur.classList.contains("docsify-pagination-container") ||
          cur.classList.contains("acid-hero") ||
          cur.classList.contains("acid-hl-comment-badge")
        ) {
          return true;
        }
      }
      cur = cur.parentElement;
    }
    return false;
  }

  function buildTextIndex(root) {
    const entries = [];
    let fullText = "";
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue || !node.nodeValue.length) return NodeFilter.FILTER_REJECT;
        if (isExcludedElement(node)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let n;
    while ((n = walker.nextNode())) {
      const start = fullText.length;
      const val = n.nodeValue;
      fullText += val;
      entries.push({ node: n, start: start, end: start + val.length });
    }
    return { fullText: fullText, entries: entries };
  }

  function clearDomHighlights() {
    const root = document.querySelector(".markdown-section");
    if (!root) return;
    root.querySelectorAll(".acid-hl-comment-badge").forEach(function (b) { b.remove(); });
    const marks = root.querySelectorAll("mark.acid-hl");
    marks.forEach(function (mark) {
      const parent = mark.parentNode;
      if (!parent) return;
      while (mark.firstChild) {
        parent.insertBefore(mark.firstChild, mark);
      }
      parent.removeChild(mark);
      parent.normalize();
    });
  }

  function findBestOccurrence(fullText, quote, prefix, suffix) {
    if (!quote) return -1;
    const candidates = [];
    let pos = fullText.indexOf(quote);
    while (pos !== -1) {
      candidates.push(pos);
      pos = fullText.indexOf(quote, pos + 1);
    }
    if (candidates.length === 0) return -1;
    if (candidates.length === 1) return candidates[0];

    let bestPos = candidates[0];
    let bestScore = -1;
    candidates.forEach(function (idx) {
      let score = 0;
      if (prefix) {
        const before = fullText.slice(Math.max(0, idx - prefix.length), idx);
        for (let i = 1; i <= Math.min(before.length, prefix.length); i++) {
          if (before[before.length - i] === prefix[prefix.length - i]) score += 2;
          else break;
        }
      }
      if (suffix) {
        const after = fullText.slice(idx + quote.length, idx + quote.length + suffix.length);
        for (let j = 0; j < Math.min(after.length, suffix.length); j++) {
          if (after[j] === suffix[j]) score += 2;
          else break;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestPos = idx;
      }
    });
    return bestPos;
  }

  function wrapMatchInDom(entries, startIdx, endIdx, note) {
    const color = note.highlight_color || "lime";
    const hasComment = Boolean(note.content && note.content.trim());
    const overlapping = entries.filter(function (e) {
      return e.end > startIdx && e.start < endIdx;
    });
    if (!overlapping.length) return;

    // Wrap from last segment to first to avoid invalidating earlier node offsets
    let lastMark = null;
    for (let i = overlapping.length - 1; i >= 0; i--) {
      const entry = overlapping[i];
      const textNode = entry.node;
      if (!textNode.parentNode) continue;
      // Avoid double-wrapping inside an existing mark
      if (textNode.parentElement && textNode.parentElement.closest("mark.acid-hl")) continue;

      const localStart = Math.max(0, startIdx - entry.start);
      const localEnd = Math.min(textNode.nodeValue.length, endIdx - entry.start);
      if (localEnd <= localStart) continue;

      const range = document.createRange();
      range.setStart(textNode, localStart);
      range.setEnd(textNode, localEnd);

      const mark = document.createElement("mark");
      mark.className = "acid-hl acid-hl-" + color + (hasComment ? " acid-hl-has-note" : "");
      mark.dataset.noteId = note.id;
      mark.title = hasComment ? "点击查看或编辑你的批注" : "点击添加感悟或修改高亮颜色";

      try {
        range.surroundContents(mark);
        if (!lastMark) lastMark = mark;
      } catch (e) {}
    }

    if (lastMark && hasComment) {
      const badge = document.createElement("span");
      badge.className = "acid-hl-comment-badge";
      badge.dataset.noteId = note.id;
      badge.textContent = "💬";
      badge.title = "点击查看批注";
      lastMark.appendChild(badge);
    }
  }

  let applyHighlightsTimer = null;
  function scheduleApplyHighlights(delay) {
    if (applyHighlightsTimer) clearTimeout(applyHighlightsTimer);
    applyHighlightsTimer = setTimeout(applyChapterHighlights, delay || 120);
  }

  function applyChapterHighlights() {
    const root = document.querySelector(".markdown-section");
    if (!root) return;
    const savedScrollY = window.scrollY;
    clearDomHighlights();
    if (!state.user) return;

    const ch = getCurrentChapterInfo();
    const highlights = state.notes.filter(function (n) {
      return n.note_type === "highlight" && n.chapter_key === ch.key && n.quote_text;
    });
    if (!highlights.length) return;

    highlights.forEach(function (note) {
      const idxData = buildTextIndex(root);
      const startIdx = findBestOccurrence(idxData.fullText, note.quote_text, note.quote_prefix, note.quote_suffix);
      if (startIdx !== -1) {
        wrapMatchInDom(idxData.entries, startIdx, startIdx + note.quote_text.length, note);
      }
    });
    if (Math.abs(window.scrollY - savedScrollY) > 2) {
      window.scrollTo(0, savedScrollY);
    }
  }

  function scrollToHighlight(noteId) {
    const mark = document.querySelector('mark.acid-hl[data-note-id="' + noteId + '"]');
    if (!mark) return false;
    mark.scrollIntoView({ behavior: "smooth", block: "center" });
    mark.classList.add("acid-hl-pulse");
    setTimeout(function () { mark.classList.remove("acid-hl-pulse"); }, 1800);
    return true;
  }

  // ==================== Selection Toolbar & Inline Popover ====================
  function hideSelectionToolbar() {
    selToolbar.hidden = true;
    selToolbar.innerHTML = "";
  }

  function closeHlPopover() {
    hlPopover.hidden = true;
    hlPopover.innerHTML = "";
    state.activePopoverNoteId = null;
  }

  function captureCurrentSelection() {
    const sel = window.getSelection ? window.getSelection() : null;
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) return null;
    const root = document.querySelector(".markdown-section");
    if (!root) return null;

    const range = sel.getRangeAt(0);
    if (!root.contains(range.commonAncestorContainer)) return null;
    if (isExcludedElement(range.startContainer) || isExcludedElement(range.endContainer)) return null;

    // Extract clean text from index matching selection range
    const idxData = buildTextIndex(root);
    let selStart = -1;
    let selEnd = -1;

    for (let i = 0; i < idxData.entries.length; i++) {
      const entry = idxData.entries[i];
      if (range.intersectsNode(entry.node)) {
        const sOff = entry.node === range.startContainer ? range.startOffset : 0;
        const eOff = entry.node === range.endContainer ? range.endOffset : entry.node.nodeValue.length;
        if (selStart === -1) selStart = entry.start + sOff;
        selEnd = entry.start + eOff;
      }
    }

    if (selStart === -1 || selEnd <= selStart) return null;
    const rawQuote = idxData.fullText.slice(selStart, selEnd);
    const quote = rawQuote.trim();
    if (quote.length < 2 || quote.length > 3500) return null;

    // Trim leading/trailing whitespace offsets for accurate prefix/suffix
    const leadTrim = rawQuote.indexOf(quote);
    const exactStart = selStart + leadTrim;
    const exactEnd = exactStart + quote.length;
    const prefix = idxData.fullText.slice(Math.max(0, exactStart - 36), exactStart);
    const suffix = idxData.fullText.slice(exactEnd, Math.min(idxData.fullText.length, exactEnd + 36));
    const rect = range.getBoundingClientRect();
    const ch = getCurrentChapterInfo();

    return {
      quote_text: quote,
      quote_prefix: prefix,
      quote_suffix: suffix,
      chapter_key: ch.key,
      chapter_title: ch.title,
      color: state.selectedColor,
      rect: { top: rect.top, bottom: rect.bottom, left: rect.left, right: rect.right, width: rect.width }
    };
  }

  function positionFloatingBox(box, anchorRect, preferAbove) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    box.hidden = false;
    const bw = box.offsetWidth || 280;
    const bh = box.offsetHeight || 48;

    let left = anchorRect.left + anchorRect.width / 2 - bw / 2;
    left = Math.max(12, Math.min(vw - bw - 12, left));

    let top;
    if (preferAbove && anchorRect.top - bh - 12 > 58) {
      top = anchorRect.top - bh - 10;
    } else if (anchorRect.bottom + bh + 12 < vh) {
      top = anchorRect.bottom + 10;
    } else {
      top = Math.max(60, Math.min(vh - bh - 12, anchorRect.top - bh - 10));
    }

    box.style.left = Math.round(left) + "px";
    box.style.top = Math.round(top) + "px";
  }

  function showSelectionToolbar(selInfo) {
    state.pendingHighlight = selInfo;
    selToolbar.innerHTML = "";

    const dotsWrap = el("div", "sel-color-dots");
    HIGHLIGHT_COLORS.forEach(function (c) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "sel-color-dot sel-dot-" + c.id + (state.selectedColor === c.id ? " active" : "");
      dot.title = c.label + "荧光笔";
      dot.setAttribute("aria-label", c.label);
      dot.addEventListener("mousedown", function (e) { e.preventDefault(); });
      dot.addEventListener("click", function (e) {
        e.stopPropagation();
        state.selectedColor = c.id;
        if (state.pendingHighlight) state.pendingHighlight.color = c.id;
        showSelectionToolbar(state.pendingHighlight);
      });
      dotsWrap.appendChild(dot);
    });
    selToolbar.appendChild(dotsWrap);

    const annotateBtn = el("button", "sel-action-btn sel-action-primary", "🖍 划线批注");
    annotateBtn.type = "button";
    annotateBtn.addEventListener("mousedown", function (e) { e.preventDefault(); });
    annotateBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      const info = state.pendingHighlight;
      hideSelectionToolbar();
      if (!info) return;
      if (!state.user) {
        openDrawer();
        setStatus("请先登录你的账号，登录后即可在书上保存专属划线批注", "info");
        return;
      }
      openCreateHighlightPopover(info);
    });
    selToolbar.appendChild(annotateBtn);

    const quickHlBtn = el("button", "sel-action-btn", "仅高亮");
    quickHlBtn.type = "button";
    quickHlBtn.addEventListener("mousedown", function (e) { e.preventDefault(); });
    quickHlBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      const info = state.pendingHighlight;
      hideSelectionToolbar();
      if (!info) return;
      if (!state.user) {
        openDrawer();
        setStatus("请先登录你的账号后再做正文高亮", "info");
        return;
      }
      saveHighlightRecord(info, "", info.color || state.selectedColor);
    });
    selToolbar.appendChild(quickHlBtn);

    positionFloatingBox(selToolbar, selInfo.rect, true);
  }

  function openCreateHighlightPopover(selInfo) {
    closeHlPopover();
    hlPopover.innerHTML = "";
    let chosenColor = selInfo.color || state.selectedColor;
    let previewOn = false;

    const head = el("div", "hl-pop-header");
    head.appendChild(el("span", "hl-pop-title", "🖍 书内划线批注（支持 Markdown & $公式$）"));
    const closeBtn = el("button", "notes-close-btn", "✕");
    closeBtn.type = "button";
    closeBtn.addEventListener("click", closeHlPopover);
    head.appendChild(closeBtn);
    hlPopover.appendChild(head);

    const quoteBox = el("div", "hl-pop-quote hl-quote-" + chosenColor, "“" + (selInfo.quote_text.length > 140 ? selInfo.quote_text.slice(0, 140) + "…" : selInfo.quote_text) + "”");
    hlPopover.appendChild(quoteBox);

    const colorBar = el("div", "hl-pop-colors");
    colorBar.appendChild(el("span", "hl-pop-color-label", "荧光色："));
    HIGHLIGHT_COLORS.forEach(function (c) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "sel-color-dot sel-dot-" + c.id + (chosenColor === c.id ? " active" : "");
      dot.title = c.label;
      dot.addEventListener("click", function () {
        chosenColor = c.id;
        state.selectedColor = c.id;
        quoteBox.className = "hl-pop-quote hl-quote-" + chosenColor;
        colorBar.querySelectorAll(".sel-color-dot").forEach(function (d) { d.classList.remove("active"); });
        dot.classList.add("active");
      });
      colorBar.appendChild(dot);
    });
    const prevToggle = el("button", "notes-mini-btn hl-preview-toggle", "预览 MD");
    prevToggle.type = "button";
    colorBar.appendChild(prevToggle);
    hlPopover.appendChild(colorBar);

    const textarea = document.createElement("textarea");
    textarea.className = "notes-textarea hl-pop-textarea";
    textarea.rows = 4;
    textarea.placeholder = "写下你对这句话的理解、推导心得或实盘感悟（支持 **粗体**、列表、$公式$；留空则为纯高亮）...";
    hlPopover.appendChild(textarea);

    const previewBox = el("div", "hl-pop-preview notes-md-body");
    previewBox.hidden = true;
    hlPopover.appendChild(previewBox);

    prevToggle.addEventListener("click", function () {
      previewOn = !previewOn;
      prevToggle.textContent = previewOn ? "返回编辑" : "预览 MD";
      textarea.hidden = previewOn;
      previewBox.hidden = !previewOn;
      if (previewOn) {
        previewBox.innerHTML = textarea.value.trim()
          ? renderMarkdownSafe(textarea.value)
          : '<span class="notes-md-empty">（尚未输入批注文字）</span>';
      }
    });

    const foot = el("div", "hl-pop-actions");
    const cancelBtn = el("button", "notes-secondary-btn", "取消");
    cancelBtn.type = "button";
    cancelBtn.addEventListener("click", closeHlPopover);
    const saveBtn = el("button", "notes-primary-btn", "保存标注");
    saveBtn.type = "button";
    saveBtn.addEventListener("click", async function () {
      saveBtn.disabled = true;
      saveBtn.textContent = "保存中...";
      await saveHighlightRecord(selInfo, textarea.value, chosenColor);
      closeHlPopover();
    });
    textarea.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        saveBtn.click();
      }
    });
    foot.appendChild(cancelBtn);
    foot.appendChild(saveBtn);
    hlPopover.appendChild(foot);

    if (window.innerWidth <= 900) {
      hlPopover.classList.add("hl-mobile-sheet");
      hlPopover.style.left = "";
      hlPopover.style.top = "";
      hlPopover.hidden = false;
    } else {
      hlPopover.classList.remove("hl-mobile-sheet");
      positionFloatingBox(hlPopover, selInfo.rect, false);
    }
    setTimeout(function () {
      try { textarea.focus({ preventScroll: true }); } catch (e) { textarea.focus(); }
    }, 30);
  }

  function openViewHighlightPopover(note, anchorEl) {
    closeHlPopover();
    state.activePopoverNoteId = note.id;
    let isEdit = false;
    let chosenColor = note.highlight_color || "lime";

    function renderPop() {
      hlPopover.innerHTML = "";
      const head = el("div", "hl-pop-header");
      head.appendChild(el("span", "hl-pop-title", isEdit ? "✎ 编辑原文批注" : "💬 我的书内批注"));
      const closeBtn = el("button", "notes-close-btn", "✕");
      closeBtn.type = "button";
      closeBtn.addEventListener("click", closeHlPopover);
      head.appendChild(closeBtn);
      hlPopover.appendChild(head);

      const quoteBox = el("div", "hl-pop-quote hl-quote-" + chosenColor, "“" + (note.quote_text.length > 140 ? note.quote_text.slice(0, 140) + "…" : note.quote_text) + "”");
      hlPopover.appendChild(quoteBox);

      const colorBar = el("div", "hl-pop-colors");
      colorBar.appendChild(el("span", "hl-pop-color-label", "颜色："));
      HIGHLIGHT_COLORS.forEach(function (c) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "sel-color-dot sel-dot-" + c.id + (chosenColor === c.id ? " active" : "");
        dot.title = c.label;
        dot.addEventListener("click", async function () {
          chosenColor = c.id;
          if (!isEdit) {
            await updateHighlightRecord(note.id, note.content, chosenColor);
            note.highlight_color = chosenColor;
            renderPop();
          } else {
            quoteBox.className = "hl-pop-quote hl-quote-" + chosenColor;
            colorBar.querySelectorAll(".sel-color-dot").forEach(function (d) { d.classList.remove("active"); });
            dot.classList.add("active");
          }
        });
        colorBar.appendChild(dot);
      });
      colorBar.appendChild(el("span", "hl-pop-time", formatTime(note.updated_at || note.created_at)));
      hlPopover.appendChild(colorBar);

      if (!isEdit) {
        const contentWrap = el("div", "hl-pop-body notes-md-body");
        if (note.content && note.content.trim()) {
          contentWrap.innerHTML = renderMarkdownSafe(note.content);
        } else {
          contentWrap.appendChild(el("span", "notes-md-empty", "当前为纯高亮标记，点击下方「写下感悟」补充你的理解。"));
        }
        hlPopover.appendChild(contentWrap);

        const foot = el("div", "hl-pop-actions");
        const delBtn = el("button", "notes-mini-btn notes-mini-del", "删除标注");
        delBtn.type = "button";
        delBtn.style.marginRight = "auto";
        delBtn.addEventListener("click", async function () {
          await handleDeleteNote(note.id);
          closeHlPopover();
        });
        const editBtn = el("button", "notes-primary-btn", note.content && note.content.trim() ? "编辑批注" : "写下感悟");
        editBtn.type = "button";
        editBtn.addEventListener("click", function () {
          isEdit = true;
          renderPop();
        });
        foot.appendChild(delBtn);
        foot.appendChild(editBtn);
        hlPopover.appendChild(foot);
      } else {
        const textarea = document.createElement("textarea");
        textarea.className = "notes-textarea hl-pop-textarea";
        textarea.rows = 4;
        textarea.value = note.content || "";
        textarea.placeholder = "支持 Markdown 语法与 $LaTeX$ 公式...";
        hlPopover.appendChild(textarea);

        const foot = el("div", "hl-pop-actions");
        const cancelBtn = el("button", "notes-secondary-btn", "取消");
        cancelBtn.type = "button";
        cancelBtn.addEventListener("click", function () {
          isEdit = false;
          renderPop();
        });
        const saveBtn = el("button", "notes-primary-btn", "保存修改");
        saveBtn.type = "button";
        saveBtn.addEventListener("click", async function () {
          saveBtn.disabled = true;
          await updateHighlightRecord(note.id, textarea.value, chosenColor);
          note.content = textarea.value.trim();
          note.highlight_color = chosenColor;
          isEdit = false;
          renderPop();
        });
        textarea.addEventListener("keydown", function (e) {
          if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
            e.preventDefault();
            saveBtn.click();
          }
        });
        foot.appendChild(cancelBtn);
        foot.appendChild(saveBtn);
        hlPopover.appendChild(foot);
        setTimeout(function () {
          try { textarea.focus({ preventScroll: true }); } catch (e) { textarea.focus(); }
        }, 20);
      }

      if (window.innerWidth <= 900) {
        hlPopover.classList.add("hl-mobile-sheet");
        hlPopover.style.left = "";
        hlPopover.style.top = "";
        hlPopover.hidden = false;
      } else {
        hlPopover.classList.remove("hl-mobile-sheet");
        const rect = anchorEl.getBoundingClientRect();
        positionFloatingBox(hlPopover, rect, false);
      }
    }

    renderPop();
  }

  // Selection & mark-click listeners
  let selTimer = null;
  function handleSelectionCheck(e) {
    if (state.open || !hlPopover.hidden) return;
    if (e && e.target && (selToolbar.contains(e.target) || hlPopover.contains(e.target) || drawer.contains(e.target))) return;
    if (selTimer) clearTimeout(selTimer);
    selTimer = setTimeout(function () {
      const info = captureCurrentSelection();
      if (info) showSelectionToolbar(info);
      else hideSelectionToolbar();
    }, 60);
  }

  document.addEventListener("mouseup", handleSelectionCheck);
  document.addEventListener("touchend", handleSelectionCheck);

  document.addEventListener("mousedown", function (e) {
    if (!selToolbar.hidden && !selToolbar.contains(e.target)) {
      hideSelectionToolbar();
    }
    if (!hlPopover.hidden && !hlPopover.contains(e.target) && !(e.target.closest && e.target.closest("mark.acid-hl"))) {
      closeHlPopover();
    }
  });

  document.addEventListener("click", function (e) {
    const target = e.target && e.target.closest ? e.target.closest("mark.acid-hl, .acid-hl-comment-badge") : null;
    if (!target) return;
    const sel = window.getSelection ? window.getSelection() : null;
    if (sel && !sel.isCollapsed) return; // user is selecting text, not clicking highlight
    const noteId = target.dataset.noteId;
    if (!noteId) return;
    const note = state.notes.find(function (n) { return n.id === noteId; });
    if (note) {
      e.stopPropagation();
      hideSelectionToolbar();
      openViewHighlightPopover(note, target);
    }
  });

  // ==================== Supabase Data Operations ====================
  const NOTE_SELECT = "id, chapter_key, chapter_title, title, content, note_type, quote_text, quote_prefix, quote_suffix, highlight_color, created_at, updated_at";

  async function fetchNotes() {
    if (!sb || !state.user) return;
    state.loading = true;
    if (state.open) renderDrawer();
    try {
      const res = await sb
        .from("book_notes")
        .select(NOTE_SELECT)
        .order("updated_at", { ascending: false });
      if (res.error) throw res.error;
      state.notes = res.data || [];
      setStatus("", "info");
    } catch (err) {
      setStatus("加载笔记失败：" + translateAuthError(err), "error");
    } finally {
      state.loading = false;
      updateFabBadge();
      scheduleApplyHighlights(40);
      if (state.open) renderDrawer();
    }
  }

  async function saveHighlightRecord(selInfo, contentRaw, color) {
    if (!sb || !state.user || !selInfo) return;
    const content = (contentRaw || "").trim();
    try {
      const res = await sb
        .from("book_notes")
        .insert({
          user_id: state.user.id,
          chapter_key: selInfo.chapter_key,
          chapter_title: selInfo.chapter_title,
          note_type: "highlight",
          quote_text: selInfo.quote_text,
          quote_prefix: selInfo.quote_prefix || "",
          quote_suffix: selInfo.quote_suffix || "",
          highlight_color: color || "lime",
          title: "",
          content: content
        })
        .select(NOTE_SELECT)
        .single();
      if (res.error) throw res.error;
      state.notes.unshift(res.data);
      state.pendingHighlight = null;
      if (window.getSelection) {
        try { window.getSelection().removeAllRanges(); } catch (e) {}
      }
      updateFabBadge();
      applyChapterHighlights();
      if (state.open) renderDrawer();
    } catch (err) {
      window.alert("保存划线标注失败：" + translateAuthError(err));
    }
  }

  async function updateHighlightRecord(noteId, contentRaw, color) {
    if (!sb || !state.user) return;
    const content = (contentRaw || "").trim();
    try {
      const res = await sb
        .from("book_notes")
        .update({ content: content, highlight_color: color || "lime" })
        .eq("id", noteId)
        .select(NOTE_SELECT)
        .single();
      if (res.error) throw res.error;
      state.notes = state.notes.map(function (n) { return n.id === noteId ? res.data : n; });
      applyChapterHighlights();
      if (state.open) renderDrawer();
    } catch (err) {
      window.alert("更新标注失败：" + translateAuthError(err));
    }
  }

  async function handleAuthSubmit(accountRaw, password, confirmPwd) {
    if (!sb) return;
    const norm = normalizeAccountInput(accountRaw);
    if (norm.error) { setStatus(norm.error, "error"); return; }
    if (!password || password.length < 6) { setStatus("密码长度至少需要 6 位", "error"); return; }
    if (state.authMode === "register" && password !== confirmPwd) { setStatus("两次输入的密码不一致", "error"); return; }

    state.saving = true;
    setStatus(state.authMode === "login" ? "正在登录..." : "正在创建专属账号...", "info");
    renderDrawer();

    try {
      let res;
      if (state.authMode === "login") {
        res = await sb.auth.signInWithPassword({ email: norm.email, password: password });
      } else {
        res = await sb.auth.signUp({
          email: norm.email,
          password: password,
          options: { data: { username: norm.username } }
        });
      }
      if (res.error) throw res.error;

      if (state.authMode === "register" && !res.data.session) {
        setStatus("账号已创建！请先在 Supabase 后台关闭 Confirm email（或查收验证邮件）后再登录", "ok");
        state.authMode = "login";
      } else {
        state.user = res.data.user || (res.data.session && res.data.session.user) || null;
        setStatus("登录成功，已同步你的专属笔记与书内划线", "ok");
        await fetchNotes();
      }
    } catch (err) {
      setStatus(translateAuthError(err), "error");
    } finally {
      state.saving = false;
      updateFabBadge();
      renderDrawer();
    }
  }

  async function handleLogout() {
    if (!sb) return;
    try { await sb.auth.signOut(); } catch (e) {}
    state.user = null;
    state.notes = [];
    state.editingId = null;
    state.searchQuery = "";
    closeHlPopover();
    clearDomHighlights();
    setStatus("已退出登录，当前页面已清空个人高亮与会话", "info");
    updateFabBadge();
    renderDrawer();
  }

  async function handleSaveNotebookNote(titleInput, contentInput) {
    if (!sb || !state.user) return;
    const title = (titleInput || "").trim();
    const content = (contentInput || "").trim();
    const editingNote = state.editingId ? state.notes.find(function (n) { return n.id === state.editingId; }) : null;
    if (!editingNote && !content) {
      setStatus("笔记正文不能为空", "error");
      return;
    }
    if (editingNote && editingNote.note_type !== "highlight" && !content) {
      setStatus("笔记正文不能为空", "error");
      return;
    }

    const ch = getCurrentChapterInfo();
    state.saving = true;
    setStatus("正在保存到云端...", "info");
    renderStatus();

    try {
      if (state.editingId) {
        const res = await sb
          .from("book_notes")
          .update({ title: title, content: content })
          .eq("id", state.editingId)
          .select(NOTE_SELECT)
          .single();
        if (res.error) throw res.error;
        state.notes = state.notes.map(function (n) { return n.id === state.editingId ? res.data : n; });
        state.editingId = null;
        state.editorPreview = false;
        setStatus("笔记已更新并同步至云端", "ok");
        applyChapterHighlights();
      } else {
        const res = await sb
          .from("book_notes")
          .insert({
            user_id: state.user.id,
            chapter_key: ch.key,
            chapter_title: ch.title,
            note_type: "notebook",
            title: title,
            content: content
          })
          .select(NOTE_SELECT)
          .single();
        if (res.error) throw res.error;
        state.notes.unshift(res.data);
        state.editorPreview = false;
        setStatus("新笔记已保存至云端", "ok");
      }
      updateFabBadge();
      renderDrawer();
    } catch (err) {
      setStatus("保存失败：" + translateAuthError(err), "error");
    } finally {
      state.saving = false;
      renderStatus();
    }
  }

  async function handleDeleteNote(noteId) {
    if (!sb || !state.user) return;
    if (!window.confirm("确认删除这条记录？删除后无法恢复。")) return;
    try {
      const res = await sb.from("book_notes").delete().eq("id", noteId);
      if (res.error) throw res.error;
      state.notes = state.notes.filter(function (n) { return n.id !== noteId; });
      if (state.editingId === noteId) state.editingId = null;
      setStatus("已删除", "info");
      updateFabBadge();
      applyChapterHighlights();
      if (state.open) renderDrawer();
    } catch (err) {
      setStatus("删除失败：" + translateAuthError(err), "error");
    }
  }

  function handleExportMarkdown() {
    if (!state.user) return;
    if (!state.notes.length) {
      setStatus("你还没有任何笔记或划线标注可导出", "info");
      return;
    }
    const username = formatDisplayUser(state.user);
    const now = new Date();
    const pad = function (n) { return String(n).padStart(2, "0"); };
    const dateStr = now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());

    const grouped = {};
    state.notes.forEach(function (n) {
      if (!grouped[n.chapter_key]) grouped[n.chapter_key] = [];
      grouped[n.chapter_key].push(n);
    });

    const sortedKeys = Object.keys(grouped).sort(function (a, b) {
      return chapterOrder(a) - chapterOrder(b);
    });

    const hlCount = state.notes.filter(function (n) { return n.note_type === "highlight"; }).length;
    const nbCount = state.notes.length - hlCount;

    const lines = [
      "# 《BTC 短线与波段合约量化交易认知教材》个人学习笔记与划词标注",
      "",
      "> 账号：`" + username + "`  ",
      "> 导出日期：" + dateStr + "  ",
      "> 统计：笔记本笔记 " + nbCount + " 条 · 书内划词标注 " + hlCount + " 条（共 " + state.notes.length + " 条）",
      "",
      "---",
      ""
    ];

    sortedKeys.forEach(function (key) {
      const list = grouped[key].slice().sort(function (a, b) {
        return new Date(a.created_at) - new Date(b.created_at);
      });
      const label = chapterLabel(key, list[0].chapter_title);
      lines.push("## " + label);
      lines.push("");

      list.forEach(function (note, idx) {
        if (note.note_type === "highlight") {
          lines.push("### 🖍 划词标注 #" + (idx + 1) + "（" + formatTime(note.updated_at || note.created_at) + "）");
          lines.push("");
          lines.push("> **原文摘录**：" + note.quote_text.replace(/\n+/g, " "));
          lines.push("");
          if (note.content && note.content.trim()) {
            lines.push(note.content);
            lines.push("");
          }
        } else {
          const heading = note.title ? "📓 " + (idx + 1) + ". " + note.title : "📓 章节笔记 #" + (idx + 1);
          lines.push("### " + heading);
          lines.push("");
          lines.push("> 记录时间：" + formatTime(note.updated_at || note.created_at));
          lines.push("");
          lines.push(note.content);
          lines.push("");
        }
      });
      lines.push("---");
      lines.push("");
    });

    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "BTC量化教材笔记_" + username.replace(/[^a-zA-Z0-9_\u4e00-\u9fff-]/g, "_") + "_" + dateStr + ".md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    setStatus("已导出 " + state.notes.length + " 条笔记与标注为 Markdown 文件", "ok");
  }

  // ==================== Drawer Rendering ====================
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function renderStatus() {
    const box = drawer.querySelector(".notes-status-bar");
    if (!box) return;
    if (!state.statusMsg) {
      box.hidden = true;
      box.textContent = "";
      box.className = "notes-status-bar";
      return;
    }
    box.hidden = false;
    box.textContent = state.statusMsg;
    box.className = "notes-status-bar notes-status-" + state.statusType;
  }

  function buildHeader() {
    const header = el("div", "notes-drawer-header");
    const left = el("div", "notes-header-left");
    left.appendChild(el("span", "notes-header-title", "✎ 云端笔记 & 标注"));
    if (state.user) {
      left.appendChild(el("span", "notes-user-pill", "@" + formatDisplayUser(state.user)));
    }
    header.appendChild(left);

    const actions = el("div", "notes-header-actions");
    if (state.user) {
      const exportBtn = el("button", "notes-icon-btn", "导出 .md");
      exportBtn.type = "button";
      exportBtn.addEventListener("click", handleExportMarkdown);
      actions.appendChild(exportBtn);

      const logoutBtn = el("button", "notes-icon-btn notes-btn-danger-ghost", "退出");
      logoutBtn.type = "button";
      logoutBtn.addEventListener("click", handleLogout);
      actions.appendChild(logoutBtn);
    }

    const closeBtn = el("button", "notes-close-btn", "✕");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "关闭笔记面板");
    closeBtn.addEventListener("click", closeDrawer);
    actions.appendChild(closeBtn);

    header.appendChild(actions);
    return header;
  }

  function buildDiagnosticView() {
    const wrap = el("div", "notes-setup-card");
    if (sdkStatus === "loading") {
      wrap.appendChild(el("h3", "notes-card-title", "正在连接云端笔记服务..."));
      wrap.appendChild(el("p", "notes-card-desc", "正在加载 Supabase 客户端 SDK，请稍候 1~2 秒。"));
      return wrap;
    }
    if (sdkStatus === "sdk_failed") {
      wrap.appendChild(el("h3", "notes-card-title", "云端 SDK 加载失败"));
      wrap.appendChild(el("p", "notes-card-desc", "已检测到你的 Supabase 配置，但当前网络未能从 CDN（jsdelivr / unpkg）拉取 Supabase JS SDK。请检查网络连接后点击下方重试。"));
      const retryBtn = el("button", "notes-primary-btn", "重新连接云端服务");
      retryBtn.type = "button";
      retryBtn.addEventListener("click", async function () {
        sdkStatus = "loading";
        renderDrawer();
        await initAuth();
      });
      wrap.appendChild(retryBtn);
      return wrap;
    }
    wrap.appendChild(el("h3", "notes-card-title", "尚未检测到 Supabase 配置"));
    wrap.appendChild(el("p", "notes-card-desc", "请确认已将最新的 assets/notes-config.js 上传到 GitHub 仓库并按 Ctrl+Shift+R 强制刷新页面缓存。"));
    return wrap;
  }

  function buildAuthView() {
    const wrap = el("div", "notes-auth-wrap");
    const modeTabs = el("div", "notes-tabs");
    const loginTab = el("button", "notes-tab" + (state.authMode === "login" ? " active" : ""), "账号登录");
    loginTab.type = "button";
    loginTab.addEventListener("click", function () { state.authMode = "login"; setStatus("", "info"); renderDrawer(); });
    const regTab = el("button", "notes-tab" + (state.authMode === "register" ? " active" : ""), "注册新账号");
    regTab.type = "button";
    regTab.addEventListener("click", function () { state.authMode = "register"; setStatus("", "info"); renderDrawer(); });
    modeTabs.appendChild(loginTab);
    modeTabs.appendChild(regTab);
    wrap.appendChild(modeTabs);

    wrap.appendChild(
      el(
        "p",
        "notes-auth-hint",
        state.authMode === "login"
          ? "登录你的专属账号后，既可在右侧记 Markdown 笔记本，也可直接在书页上划选文字做高亮与气泡批注。"
          : "注册专属账号（支持纯用户名如 tiger 或邮箱），每个账号的笔记本与书内划线完全隔离、互不可见。"
      )
    );

    const form = document.createElement("form");
    form.className = "notes-auth-form";

    const accLabel = el("label", "notes-label", "账号（用户名或邮箱）");
    const accInput = document.createElement("input");
    accInput.className = "notes-input";
    accInput.type = "text";
    accInput.autocomplete = "username";
    accInput.placeholder = "例如：tiger 或 you@example.com";
    accInput.required = true;
    accLabel.appendChild(accInput);
    form.appendChild(accLabel);

    const pwdLabel = el("label", "notes-label", "密码（至少 6 位）");
    const pwdInput = document.createElement("input");
    pwdInput.className = "notes-input";
    pwdInput.type = "password";
    pwdInput.autocomplete = state.authMode === "login" ? "current-password" : "new-password";
    pwdInput.placeholder = "请输入密码";
    pwdInput.minLength = 6;
    pwdInput.required = true;
    pwdLabel.appendChild(pwdInput);
    form.appendChild(pwdLabel);

    let confirmInput = null;
    if (state.authMode === "register") {
      const cLabel = el("label", "notes-label", "确认密码");
      confirmInput = document.createElement("input");
      confirmInput.className = "notes-input";
      confirmInput.type = "password";
      confirmInput.autocomplete = "new-password";
      confirmInput.placeholder = "请再次输入密码";
      confirmInput.minLength = 6;
      confirmInput.required = true;
      cLabel.appendChild(confirmInput);
      form.appendChild(cLabel);
    }

    const submitBtn = el(
      "button",
      "notes-primary-btn",
      state.saving ? "处理中..." : (state.authMode === "login" ? "登录并同步笔记" : "注册并开始记笔记")
    );
    submitBtn.type = "submit";
    submitBtn.disabled = state.saving;
    form.appendChild(submitBtn);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      handleAuthSubmit(accInput.value, pwdInput.value, confirmInput ? confirmInput.value : "");
    });

    wrap.appendChild(form);
    return wrap;
  }

  function buildFilterBar(list) {
    const hlCnt = list.filter(function (n) { return n.note_type === "highlight"; }).length;
    const nbCnt = list.length - hlCnt;
    const bar = el("div", "notes-filter-bar");
    [
      { id: "all", text: "全部 (" + list.length + ")" },
      { id: "notebook", text: "📓 笔记本 (" + nbCnt + ")" },
      { id: "highlight", text: "🖍 书内标注 (" + hlCnt + ")" }
    ].forEach(function (f) {
      const btn = el("button", "notes-filter-pill" + (state.typeFilter === f.id ? " active" : ""), f.text);
      btn.type = "button";
      btn.addEventListener("click", function () {
        state.typeFilter = f.id;
        renderDrawer();
      });
      bar.appendChild(btn);
    });
    return bar;
  }

  function buildNoteCard(note, showChapterJump) {
    const isHl = note.note_type === "highlight";
    const card = el("div", "notes-item-card" + (isHl ? " notes-item-hl" : "") + (state.editingId === note.id ? " editing" : ""));
    const top = el("div", "notes-item-top");
    const badgeText = isHl ? "🖍 书内标注" : "📓 笔记本";
    const titleWrap = el("div", "notes-item-title-wrap");
    titleWrap.appendChild(el("span", "notes-type-tag" + (isHl ? " tag-hl" : " tag-nb"), badgeText));
    if (note.title) {
      titleWrap.appendChild(el("span", "notes-item-title", note.title));
    }
    top.appendChild(titleWrap);
    top.appendChild(el("span", "notes-item-time", formatTime(note.updated_at || note.created_at)));
    card.appendChild(top);

    if (isHl && note.quote_text) {
      const q = el(
        "div",
        "hl-card-quote hl-quote-" + (note.highlight_color || "lime"),
        "“" + (note.quote_text.length > 160 ? note.quote_text.slice(0, 160) + "…" : note.quote_text) + "”"
      );
      card.appendChild(q);
    }

    if (note.content && note.content.trim()) {
      const body = el("div", "notes-item-content notes-md-body");
      body.innerHTML = renderMarkdownSafe(note.content);
      card.appendChild(body);
    } else if (isHl) {
      card.appendChild(el("div", "notes-md-empty", "（纯高亮标记，点「编辑」可补充感悟）"));
    }

    const foot = el("div", "notes-item-actions");
    if (isHl) {
      const locBtn = el("button", "notes-mini-btn notes-mini-jump", "定位原文 ↗");
      locBtn.type = "button";
      locBtn.addEventListener("click", function () {
        const ch = getCurrentChapterInfo();
        closeDrawer();
        if (ch.key !== note.chapter_key) {
          window.location.hash = note.chapter_key === "HOME" ? "#/" : "#/" + note.chapter_key;
          setTimeout(function () {
            applyChapterHighlights();
            setTimeout(function () { scrollToHighlight(note.id); }, 250);
          }, 420);
        } else {
          if (!scrollToHighlight(note.id)) {
            applyChapterHighlights();
            setTimeout(function () { scrollToHighlight(note.id); }, 100);
          }
        }
      });
      foot.appendChild(locBtn);
    } else if (showChapterJump) {
      const jumpBtn = el("button", "notes-mini-btn notes-mini-jump", "跳转该章 →");
      jumpBtn.type = "button";
      jumpBtn.addEventListener("click", function () {
        window.location.hash = note.chapter_key === "HOME" ? "#/" : "#/" + note.chapter_key;
        state.activeTab = "chapter";
        if (window.innerWidth <= 900) closeDrawer();
        else renderDrawer();
      });
      foot.appendChild(jumpBtn);
    }

    const editBtn = el("button", "notes-mini-btn", "编辑");
    editBtn.type = "button";
    editBtn.addEventListener("click", function () {
      state.editingId = note.id;
      state.editorPreview = false;
      if (state.activeTab !== "chapter") {
        window.location.hash = note.chapter_key === "HOME" ? "#/" : "#/" + note.chapter_key;
        state.activeTab = "chapter";
      }
      renderDrawer();
    });
    foot.appendChild(editBtn);

    const delBtn = el("button", "notes-mini-btn notes-mini-del", "删除");
    delBtn.type = "button";
    delBtn.addEventListener("click", function () { handleDeleteNote(note.id); });
    foot.appendChild(delBtn);

    card.appendChild(foot);
    return card;
  }

  function applyTypeFilter(list) {
    if (state.typeFilter === "all") return list;
    return list.filter(function (n) {
      const t = n.note_type || "notebook";
      return t === state.typeFilter;
    });
  }

  function buildWorkspaceView() {
    const wrap = el("div", "notes-workspace");
    const ch = getCurrentChapterInfo();
    const chapterNotes = state.notes.filter(function (n) { return n.chapter_key === ch.key; });

    const tabs = el("div", "notes-tabs");
    const chTab = el("button", "notes-tab" + (state.activeTab === "chapter" ? " active" : ""), "本章记录 (" + chapterNotes.length + ")");
    chTab.type = "button";
    chTab.addEventListener("click", function () { state.activeTab = "chapter"; renderDrawer(); });
    const allTab = el("button", "notes-tab" + (state.activeTab === "all" ? " active" : ""), "全书总览 (" + state.notes.length + ")");
    allTab.type = "button";
    allTab.addEventListener("click", function () { state.activeTab = "all"; renderDrawer(); });
    tabs.appendChild(chTab);
    tabs.appendChild(allTab);
    wrap.appendChild(tabs);

    if (state.activeTab === "chapter") {
      const tipBar = el("div", "notes-chapter-pill");
      tipBar.appendChild(el("span", "notes-chapter-dot", "●"));
      tipBar.appendChild(el("span", "", ch.title + " · 支持 Markdown & $公式$，正文划词可直接标注"));
      wrap.appendChild(tipBar);

      const editingNote = state.editingId ? state.notes.find(function (n) { return n.id === state.editingId; }) : null;

      const editor = el("div", "notes-editor");
      if (editingNote && editingNote.note_type === "highlight" && editingNote.quote_text) {
        editor.appendChild(
          el("div", "hl-card-quote hl-quote-" + (editingNote.highlight_color || "lime"), "“" + editingNote.quote_text + "”")
        );
      }

      const titleInput = document.createElement("input");
      titleInput.className = "notes-input notes-title-input";
      titleInput.type = "text";
      titleInput.placeholder = "标题/小节标签（选填，例如：2.1 凯利公式体会）";
      titleInput.value = editingNote ? (editingNote.title || "") : "";
      editor.appendChild(titleInput);

      const contentArea = document.createElement("textarea");
      contentArea.className = "notes-textarea";
      contentArea.rows = 4;
      contentArea.placeholder = "支持 Markdown（**粗体**、- 列表、`代码`、> 引用）与 $LaTeX$ 公式，Ctrl+Enter 快捷保存...";
      contentArea.value = editingNote ? (editingNote.content || "") : "";
      contentArea.hidden = state.editorPreview;
      editor.appendChild(contentArea);

      const previewArea = el("div", "notes-editor-preview notes-md-body");
      previewArea.hidden = !state.editorPreview;
      if (state.editorPreview) {
        previewArea.innerHTML = contentArea.value.trim()
          ? renderMarkdownSafe(contentArea.value)
          : '<span class="notes-md-empty">（尚未输入正文）</span>';
      }
      editor.appendChild(previewArea);

      const btnRow = el("div", "notes-editor-actions");
      const previewBtn = el("button", "notes-mini-btn", state.editorPreview ? "返回编辑" : "预览 MD");
      previewBtn.type = "button";
      previewBtn.style.marginRight = "auto";
      previewBtn.addEventListener("click", function () {
        state.editorPreview = !state.editorPreview;
        contentArea.hidden = state.editorPreview;
        previewArea.hidden = !state.editorPreview;
        previewBtn.textContent = state.editorPreview ? "返回编辑" : "预览 MD";
        if (state.editorPreview) {
          previewArea.innerHTML = contentArea.value.trim()
            ? renderMarkdownSafe(contentArea.value)
            : '<span class="notes-md-empty">（尚未输入正文）</span>';
        }
      });
      btnRow.appendChild(previewBtn);

      if (editingNote) {
        const cancelBtn = el("button", "notes-secondary-btn", "取消");
        cancelBtn.type = "button";
        cancelBtn.addEventListener("click", function () { state.editingId = null; state.editorPreview = false; renderDrawer(); });
        btnRow.appendChild(cancelBtn);
      }

      const saveBtn = el("button", "notes-primary-btn", editingNote ? "保存修改" : "保存笔记本笔记");
      saveBtn.type = "button";
      saveBtn.disabled = state.saving;
      saveBtn.addEventListener("click", function () {
        handleSaveNotebookNote(titleInput.value, contentArea.value);
      });
      contentArea.addEventListener("keydown", function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
          e.preventDefault();
          saveBtn.click();
        }
      });
      btnRow.appendChild(saveBtn);
      editor.appendChild(btnRow);
      wrap.appendChild(editor);

      wrap.appendChild(buildFilterBar(chapterNotes));

      const filteredCh = applyTypeFilter(chapterNotes);
      const listWrap = el("div", "notes-list");
      if (state.loading) {
        listWrap.appendChild(el("div", "notes-empty", "正在从云端同步笔记与划线标注..."));
      } else if (filteredCh.length === 0) {
        listWrap.appendChild(
          el("div", "notes-empty", "本章暂无记录。你可以在上方写笔记本笔记，或直接用鼠标/手指划选教材正文做高亮批注。")
        );
      } else {
        filteredCh.forEach(function (note) { listWrap.appendChild(buildNoteCard(note, false)); });
      }
      wrap.appendChild(listWrap);
    } else {
      const searchBox = document.createElement("input");
      searchBox.className = "notes-input notes-search-input";
      searchBox.type = "search";
      searchBox.placeholder = "🔍 筛选全书笔记与原文划词摘录...";
      searchBox.value = state.searchQuery;
      searchBox.addEventListener("input", function () {
        state.searchQuery = searchBox.value;
        renderAllNotesList(allListWrap);
      });
      wrap.appendChild(searchBox);
      wrap.appendChild(buildFilterBar(state.notes));

      const allListWrap = el("div", "notes-list");
      renderAllNotesList(allListWrap);
      wrap.appendChild(allListWrap);
    }

    return wrap;
  }

  function renderAllNotesList(container) {
    container.innerHTML = "";
    if (state.loading) {
      container.appendChild(el("div", "notes-empty", "正在从云端同步..."));
      return;
    }
    const q = (state.searchQuery || "").trim().toLowerCase();
    const filtered = applyTypeFilter(state.notes).filter(function (n) {
      if (!q) return true;
      const hay = (chapterLabel(n.chapter_key, n.chapter_title) + " " + (n.title || "") + " " + (n.quote_text || "") + " " + (n.content || "")).toLowerCase();
      return hay.includes(q);
    });

    if (filtered.length === 0) {
      container.appendChild(el("div", "notes-empty", q ? "未找到匹配的笔记或划词标注。" : "暂无记录。"));
      return;
    }

    const grouped = {};
    filtered.forEach(function (n) {
      if (!grouped[n.chapter_key]) grouped[n.chapter_key] = [];
      grouped[n.chapter_key].push(n);
    });

    Object.keys(grouped)
      .sort(function (a, b) { return chapterOrder(a) - chapterOrder(b); })
      .forEach(function (key) {
        const groupEl = el("div", "notes-chapter-group");
        const groupHead = el("div", "notes-group-header");
        const titleBtn = el("button", "notes-group-title-btn", chapterLabel(key, grouped[key][0].chapter_title) + " (" + grouped[key].length + ")");
        titleBtn.type = "button";
        titleBtn.addEventListener("click", function () {
          window.location.hash = key === "HOME" ? "#/" : "#/" + key;
          state.activeTab = "chapter";
          if (window.innerWidth <= 900) closeDrawer();
          else renderDrawer();
        });
        groupHead.appendChild(titleBtn);
        groupEl.appendChild(groupHead);

        grouped[key].forEach(function (note) { groupEl.appendChild(buildNoteCard(note, true)); });
        container.appendChild(groupEl);
      });
  }

  function renderDrawer() {
    drawer.innerHTML = "";
    drawer.appendChild(buildHeader());

    const statusBar = el("div", "notes-status-bar");
    statusBar.hidden = true;
    drawer.appendChild(statusBar);

    const body = el("div", "notes-drawer-body");
    if (sdkStatus !== "ready") {
      body.appendChild(buildDiagnosticView());
    } else if (!state.user) {
      body.appendChild(buildAuthView());
    } else {
      body.appendChild(buildWorkspaceView());
    }
    drawer.appendChild(body);
    renderStatus();
  }

  // ==================== Observe Docsify Page Renders to Restore Highlights ====================
  function attachDocsifyObserver() {
    const mainEl = document.getElementById("main") || document.querySelector(".content") || document.body;
    let lastSig = "";
    const obs = new MutationObserver(function () {
      const sec = document.querySelector(".markdown-section");
      if (!sec) return;
      // Only re-apply when Docsify swaps article content (not when we ourselves wrap <mark>)
      const h1 = sec.querySelector("h1");
      const sig = getCurrentChapterInfo().key + "::" + (h1 ? h1.textContent.trim() : "") + "::" + sec.children.length;
      if (sig !== lastSig) {
        lastSig = sig;
        if (state.user) scheduleApplyHighlights(160);
      }
    });
    obs.observe(mainEl, { childList: true, subtree: true });
  }

  window.addEventListener("hashchange", function () {
    hideSelectionToolbar();
    closeHlPopover();
    setTimeout(function () {
      state.editingId = null;
      state.editorPreview = false;
      updateFabBadge();
      if (state.open) renderDrawer();
      if (state.user) scheduleApplyHighlights(220);
    }, 100);
  });

  async function initAuth() {
    renderDrawer();
    const client = await ensureSupabaseClient();
    if (!client) {
      renderDrawer();
      return;
    }
    try {
      const sessionRes = await client.auth.getSession();
      state.user = (sessionRes.data && sessionRes.data.session && sessionRes.data.session.user) || null;
      if (state.user) {
        await fetchNotes();
      } else {
        updateFabBadge();
        renderDrawer();
      }
    } catch (e) {
      renderDrawer();
    }

    client.auth.onAuthStateChange(function (event, session) {
      const nextUser = (session && session.user) || null;
      const changed = (nextUser && nextUser.id) !== (state.user && state.user.id);
      state.user = nextUser;
      if (!nextUser) {
        state.notes = [];
        state.editingId = null;
        clearDomHighlights();
        updateFabBadge();
        if (state.open) renderDrawer();
      } else if (changed && event === "SIGNED_IN") {
        fetchNotes();
      }
    });
  }

  attachDocsifyObserver();
  initAuth();
})();
