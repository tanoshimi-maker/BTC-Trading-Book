(function () {
  "use strict";

  const SITE_LANG = (function () {
    const htmlLang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (htmlLang.startsWith("en")) return "en";
    if (/\/en(\/|$)/i.test(window.location.pathname || "")) return "en";
    return "zh";
  })();
  const IS_EN = SITE_LANG === "en";

  const T = IS_EN ? {
    fabTitle: "Open cloud reading notes & highlights (English edition)",
    fabAria: "Open cloud notes drawer",
    fabText: "Notes",
    drawerAria: "Cloud personal reading notes",
    selToolbarAria: "Text highlight toolbar",
    hlPopoverAria: "Inline highlight annotation",
    headerTitle: "✎ Cloud Notes & Highlights",
    langBadge: "EN",
    exportBtn: "Export .md",
    logoutBtn: "Sign Out",
    closeDrawerAria: "Close notes panel",
    accRequired: "Please enter an account (username or email)",
    emailInvalid: "Invalid email format",
    usernameInvalid: "Username must be 3–32 letters, digits, underscores, dots, or hyphens (or enter an email)",
    opFailed: "Operation failed, please try again later",
    errInvalidCreds: "Incorrect username/email or password",
    errAlreadyReg: "Account already registered — please switch to Sign In",
    errEmailDisabled: "Email login is disabled in Supabase Auth → Providers → Email",
    errNotConfirmed: "Email not confirmed — disable Confirm email in Supabase Auth settings",
    errPwdShort: "Password must be at least 6 characters",
    errRateLimit: "Too many requests — please wait 1 minute and try again",
    errNetwork: "Unable to reach cloud notes service — check your network connection",
    hlColorTip: " highlighter",
    btnAnnotate: "🖍 Annotate",
    btnHighlightOnly: "Highlight",
    loginBeforeAnnotate: "Please sign in first to save your private inline annotations",
    loginBeforeHighlight: "Please sign in first to highlight text",
    popCreateTitle: "🖍 Inline Annotation (Markdown & $LaTeX$)",
    colorLabel: "Color:",
    btnPreview: "Preview MD",
    btnBackEdit: "Back to Edit",
    popCreatePlaceholder: "Write your thoughts, derivation notes, or trading takeaways (supports **bold**, lists, $math$; leave blank for highlight-only)...",
    emptyNotePreview: "(No annotation text yet)",
    btnCancel: "Cancel",
    btnSaveHl: "Save Highlight",
    btnSaving: "Saving...",
    popEditTitle: "✎ Edit Annotation",
    popViewTitle: "💬 My Inline Annotation",
    dragTip: "Drag header to move",
    closeSelToolbar: "Dismiss",
    annotateBtnText: "Mark",
    annotateBtnTitle: "Tap-to-annotate mode (bypass mobile system copy menu)",
    annotateBanner: "🖍 Tap any paragraph to highlight & annotate · Tap here to exit",
    pickSentenceLabel: "Excerpt (tap to narrow to one sentence):",
    wholeParagraph: "Whole paragraph",
    hlEmptyView: "Highlight-only mark. Click 'Add Note' below to record your thoughts.",
    btnDeleteHl: "Delete",
    btnEditHl: "Edit Note",
    btnAddHlNote: "Add Note",
    popEditPlaceholder: "Supports Markdown & $LaTeX$ math...",
    btnSaveChanges: "Save Changes",
    markTipHasNote: "Click to view or edit your annotation",
    markTipNoNote: "Click to add a note or change highlight color",
    badgeTip: "Click to view annotation",
    errLoadNotes: "Failed to load notes: ",
    errSaveHl: "Failed to save highlight: ",
    errUpdateHl: "Failed to update highlight: ",
    errPwdMismatch: "Passwords do not match",
    signingIn: "Signing in...",
    creatingAcc: "Creating your account...",
    accCreatedNoSession: "Account created! Disable Confirm email in Supabase (or verify your email) before signing in.",
    loginSuccess: "Signed in — synced your English edition notes & highlights",
    logoutSuccess: "Signed out — cleared personal highlights and session on this page",
    errEmptyContent: "Note content cannot be empty",
    savingCloud: "Saving to cloud...",
    noteUpdated: "Note updated and synced to cloud",
    noteSaved: "New note saved to cloud",
    errSave: "Save failed: ",
    confirmDelete: "Delete this note/highlight? This cannot be undone.",
    deletedOk: "Deleted",
    errDelete: "Delete failed: ",
    nothingToExport: "No English edition notes or highlights to export yet",
    exportTitle: "# Quantitative BTC Perpetual Futures Textbook — Personal Notes & Highlights (EN)",
    exportAccount: "> Account: `",
    exportDate: "> Export Date: ",
    exportStats: function (nb, hl, total) { return "> Summary: " + nb + " notebook notes · " + hl + " inline highlights (" + total + " total · English edition)"; },
    exportHlHead: "### 🖍 Highlight #",
    exportQuote: "> **Excerpt**: ",
    exportNbHead: "📓 Chapter Note #",
    exportRecordedAt: "> Updated: ",
    exportFilenamePrefix: "BTC_Quant_Textbook_Notes_EN_",
    exportedOk: function (n) { return "Exported " + n + " notes & highlights as Markdown"; },
    diagLoadingTitle: "Connecting to cloud notes...",
    diagLoadingDesc: "Loading Supabase client SDK, please wait 1–2 seconds.",
    diagFailedTitle: "Cloud SDK Failed to Load",
    diagFailedDesc: "Supabase config detected, but the browser could not load Supabase JS SDK from CDN (jsdelivr / unpkg). Check your network and retry.",
    diagRetryBtn: "Retry Connection",
    diagNoCfgTitle: "Supabase Config Not Detected",
    diagNoCfgDesc: "Make sure assets/notes-config.js is uploaded and hard-refresh (Ctrl+Shift+R).",
    tabLogin: "Sign In",
    tabRegister: "Sign Up",
    authHintLogin: "Sign in to write Markdown notebook entries and highlight/annotate text directly on the page. English & Chinese notes are stored separately.",
    authHintReg: "Create a personal account (username like tiger or email). Every user's notes & highlights are strictly isolated via database RLS.",
    lblAccount: "Account (Username or Email)",
    phAccount: "e.g. tiger or you@example.com",
    lblPassword: "Password (min 6 chars)",
    phPassword: "Enter password",
    lblConfirmPwd: "Confirm Password",
    phConfirmPwd: "Re-enter password",
    btnProcessing: "Processing...",
    btnLoginSubmit: "Sign In & Sync Notes",
    btnRegSubmit: "Create Account & Start",
    filterAll: "All",
    filterNb: "📓 Notebook",
    filterHl: "🖍 Highlights",
    tagHl: "🖍 Highlight",
    tagNb: "📓 Notebook",
    hlCardEmpty: "(Highlight only — click Edit to add a note)",
    btnLocate: "Locate ↗",
    btnJumpCh: "Go to Chapter →",
    btnEdit: "Edit",
    btnDelete: "Delete",
    tabChapter: "This Chapter",
    tabAll: "All Chapters",
    chTipSuffix: " · Markdown & $LaTeX$ supported · Select text to highlight (EN isolated)",
    phTitle: "Title / section tag (optional, e.g. 2.1 Kelly takeaways)",
    phContent: "Supports Markdown (**bold**, - lists, `code`, > quote) & $LaTeX$ math. Press Ctrl+Enter to save...",
    emptyEditorPreview: "(Nothing entered yet)",
    btnSaveNb: "Save Notebook Note",
    syncingList: "Syncing notes & highlights from cloud...",
    emptyChList: "No English notes in this chapter yet. Write a note above or select any text on the page to highlight & annotate.",
    phSearch: "🔍 Filter English notes & highlighted excerpts...",
    syncingShort: "Syncing from cloud...",
    emptySearch: "No matching notes or highlights found.",
    emptyAll: "No English edition notes yet."
  } : {
    fabTitle: "打开我的云端读书笔记与划线标注（中文版）",
    fabAria: "打开云端笔记面板",
    fabText: "笔记",
    drawerAria: "云端个人读书笔记",
    selToolbarAria: "划词标注工具条",
    hlPopoverAria: "原文划线批注",
    headerTitle: "✎ 云端笔记 & 标注",
    langBadge: "中文",
    exportBtn: "导出 .md",
    logoutBtn: "退出",
    closeDrawerAria: "关闭笔记面板",
    accRequired: "请输入账号（用户名或邮箱）",
    emailInvalid: "邮箱格式不正确",
    usernameInvalid: "用户名需为 3~32 位字母、数字、下划线或点号（或直接填邮箱）",
    opFailed: "操作失败，请稍后重试",
    errInvalidCreds: "账号或密码错误，请重新检查",
    errAlreadyReg: "该账号已被注册，请直接切换到「账号登录」",
    errEmailDisabled: "后台未开启账号密码登录：请在 Supabase → Authentication → Providers → Email 打开 Enable Email provider 并保存",
    errNotConfirmed: "账号尚未验证：请先在 Supabase 后台 Authentication → Providers → Email 中关闭 Confirm email",
    errPwdShort: "密码长度至少需要 6 位",
    errRateLimit: "操作过于频繁，请稍等 1 分钟再试",
    errNetwork: "无法连接云端笔记服务，请检查网络或代理设置",
    hlColorTip: "荧光笔",
    btnAnnotate: "🖍 划线批注",
    btnHighlightOnly: "仅高亮",
    loginBeforeAnnotate: "请先登录你的账号，登录后即可在书上保存专属划线批注",
    loginBeforeHighlight: "请先登录你的账号后再做正文高亮",
    popCreateTitle: "🖍 书内划线批注（支持 Markdown & $公式$）",
    colorLabel: "荧光色：",
    btnPreview: "预览 MD",
    btnBackEdit: "返回编辑",
    popCreatePlaceholder: "写下你对这句话的理解、推导心得或实盘感悟（支持 **粗体**、列表、$公式$；留空则为纯高亮）...",
    emptyNotePreview: "（尚未输入批注文字）",
    btnCancel: "取消",
    btnSaveHl: "保存标注",
    btnSaving: "保存中...",
    popEditTitle: "✎ 编辑原文批注",
    popViewTitle: "💬 我的书内批注",
    dragTip: "按住标题栏可拖动位置",
    closeSelToolbar: "收起",
    annotateBtnText: "标注",
    annotateBtnTitle: "点段标注模式（彻底绕开手机系统复制/翻译菜单）",
    annotateBanner: "🖍 已开启点段标注：轻点任意段落即可高亮批注 · 点此退出",
    pickSentenceLabel: "选中原文（可点选精确到单句）：",
    wholeParagraph: "整段",
    hlEmptyView: "当前为纯高亮标记，点击下方「写下感悟」补充你的理解。",
    btnDeleteHl: "删除标注",
    btnEditHl: "编辑批注",
    btnAddHlNote: "写下感悟",
    popEditPlaceholder: "支持 Markdown 语法与 $LaTeX$ 公式...",
    btnSaveChanges: "保存修改",
    markTipHasNote: "点击查看或编辑你的批注",
    markTipNoNote: "点击添加感悟或修改高亮颜色",
    badgeTip: "点击查看批注",
    errLoadNotes: "加载笔记失败：",
    errSaveHl: "保存划线标注失败：",
    errUpdateHl: "更新标注失败：",
    errPwdMismatch: "两次输入的密码不一致",
    signingIn: "正在登录...",
    creatingAcc: "正在创建专属账号...",
    accCreatedNoSession: "账号已创建！请先在 Supabase 后台关闭 Confirm email（或查收验证邮件）后再登录",
    loginSuccess: "登录成功，已同步你的中文版专属笔记与书内划线",
    logoutSuccess: "已退出登录，当前页面已清空个人高亮与会话",
    errEmptyContent: "笔记正文不能为空",
    savingCloud: "正在保存到云端...",
    noteUpdated: "笔记已更新并同步至云端",
    noteSaved: "新笔记已保存至云端",
    errSave: "保存失败：",
    confirmDelete: "确认删除这条记录？删除后无法恢复。",
    deletedOk: "已删除",
    errDelete: "删除失败：",
    nothingToExport: "你还没有任何中文版笔记或划线标注可导出",
    exportTitle: "# 《BTC 短线与波段合约量化交易认知教材》个人学习笔记与划词标注（中文版）",
    exportAccount: "> 账号：`",
    exportDate: "> 导出日期：",
    exportStats: function (nb, hl, total) { return "> 统计：笔记本笔记 " + nb + " 条 · 书内划词标注 " + hl + " 条（共 " + total + " 条 · 中文版）"; },
    exportHlHead: "### 🖍 划词标注 #",
    exportQuote: "> **原文摘录**：",
    exportNbHead: "📓 章节笔记 #",
    exportRecordedAt: "> 记录时间：",
    exportFilenamePrefix: "BTC量化教材笔记_ZH_",
    exportedOk: function (n) { return "已导出 " + n + " 条笔记与标注为 Markdown 文件"; },
    diagLoadingTitle: "正在连接云端笔记服务...",
    diagLoadingDesc: "正在加载 Supabase 客户端 SDK，请稍候 1~2 秒。",
    diagFailedTitle: "云端 SDK 加载失败",
    diagFailedDesc: "已检测到你的 Supabase 配置，但当前网络未能从 CDN（jsdelivr / unpkg）拉取 Supabase JS SDK。请检查网络连接后点击下方重试。",
    diagRetryBtn: "重新连接云端服务",
    diagNoCfgTitle: "尚未检测到 Supabase 配置",
    diagNoCfgDesc: "请确认已将最新的 assets/notes-config.js 上传到 GitHub 仓库并按 Ctrl+Shift+R 强制刷新页面缓存。",
    tabLogin: "账号登录",
    tabRegister: "注册新账号",
    authHintLogin: "登录你的专属账号后，既可在右侧记 Markdown 笔记本，也可直接在书页上划选文字做高亮与气泡批注。中文版与英文版笔记完全隔离。",
    authHintReg: "注册专属账号（支持纯用户名如 tiger 或邮箱），每个账号的笔记本与书内划线完全隔离、互不可见。",
    lblAccount: "账号（用户名或邮箱）",
    phAccount: "例如：tiger 或 you@example.com",
    lblPassword: "密码（至少 6 位）",
    phPassword: "请输入密码",
    lblConfirmPwd: "确认密码",
    phConfirmPwd: "请再次输入密码",
    btnProcessing: "处理中...",
    btnLoginSubmit: "登录并同步笔记",
    btnRegSubmit: "注册并开始记笔记",
    filterAll: "全部",
    filterNb: "📓 笔记本",
    filterHl: "🖍 书内标注",
    tagHl: "🖍 书内标注",
    tagNb: "📓 笔记本",
    hlCardEmpty: "（纯高亮标记，点「编辑」可补充感悟）",
    btnLocate: "定位原文 ↗",
    btnJumpCh: "跳转该章 →",
    btnEdit: "编辑",
    btnDelete: "删除",
    tabChapter: "本章记录",
    tabAll: "全书总览",
    chTipSuffix: " · 支持 Markdown & $公式$，正文划词可直接标注（中文版独立存储）",
    phTitle: "标题/小节标签（选填，例如：2.1 凯利公式体会）",
    phContent: "支持 Markdown（**粗体**、- 列表、`代码`、> 引用）与 $LaTeX$ 公式，Ctrl+Enter 快捷保存...",
    emptyEditorPreview: "（尚未输入正文）",
    btnSaveNb: "保存笔记本笔记",
    syncingList: "正在从云端同步笔记与划线标注...",
    emptyChList: "本章暂无记录。你可以在上方写笔记本笔记，或直接用鼠标/手指划选教材正文做高亮批注。",
    phSearch: "🔍 筛选全书笔记与原文划词摘录...",
    syncingShort: "正在从云端同步...",
    emptySearch: "未找到匹配的笔记或划词标注。",
    emptyAll: "暂无记录。"
  };

  const CHAPTER_CATALOG = IS_EN ? [
    { key: "HOME", label: "Home Guide", order: 0 },
    { key: "chapters/ch01", label: "Ch. 1 Risk Management", order: 1 },
    { key: "chapters/ch02", label: "Ch. 2 Probability & Statistics", order: 2 },
    { key: "chapters/ch03", label: "Ch. 3 Market Microstructure", order: 3 },
    { key: "chapters/ch04", label: "Ch. 4 Financial Derivatives", order: 4 },
    { key: "chapters/ch05", label: "Ch. 5 Game Theory", order: 5 },
    { key: "chapters/ch06", label: "Ch. 6 Behavioral Finance", order: 6 },
    { key: "chapters/ch07", label: "Ch. 7 Technical Analysis", order: 7 },
    { key: "chapters/ch08", label: "Ch. 8 Quantitative Finance", order: 8 },
    { key: "chapters/ch09", label: "Ch. 9 Complex Systems Theory", order: 9 },
    { key: "chapters/ch10", label: "Ch. 10 Asset Pricing Theory", order: 10 },
    { key: "chapters/ch11", label: "Ch. 11 Macroeconomics", order: 11 },
    { key: "chapters/ch12", label: "Ch. 12 Money & Finance", order: 12 },
    { key: "chapters/ch13", label: "Ch. 13 Microeconomics", order: 13 },
    { key: "chapters/ch14", label: "Ch. 14 Blockchain & Cryptoeconomics", order: 14 },
    { key: "chapters/appendix", label: "Appendix & Quick Reference", order: 15 }
  ] : [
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

  const HIGHLIGHT_COLORS = IS_EN ? [
    { id: "lime", label: "Acid Lime", hex: "#CCFF00" },
    { id: "cyan", label: "Laser Cyan", hex: "#00F0FF" },
    { id: "magenta", label: "Neon Pink", hex: "#FF4DA6" },
    { id: "amber", label: "Amber Gold", hex: "#FFC83D" }
  ] : [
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
    activePopoverNoteId: null,
    popoverDragPos: null, // { left, top, width } while popover stays open
    annotateMode: false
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
    if (!val) return { error: T.accRequired };
    if (val.includes("@")) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return { error: T.emailInvalid };
      return { email: val.toLowerCase(), username: val.split("@")[0] };
    }
    if (!/^[a-zA-Z0-9._-]{3,32}$/.test(val)) {
      return { error: T.usernameInvalid };
    }
    return { email: val.toLowerCase() + "@" + USERNAME_DOMAIN, username: val };
  }

  function translateAuthError(err) {
    const msg = (err && err.message) ? String(err.message) : T.opFailed;
    const lower = msg.toLowerCase();
    if (lower.includes("invalid login credentials")) return T.errInvalidCreds;
    if (lower.includes("user already registered") || lower.includes("already been registered")) return T.errAlreadyReg;
    if (lower.includes("email logins are disabled")) return T.errEmailDisabled;
    if (lower.includes("email not confirmed")) return T.errNotConfirmed;
    if (lower.includes("password should be at least")) return T.errPwdShort;
    if (lower.includes("rate limit") || lower.includes("too many requests")) return T.errRateLimit;
    if (lower.includes("failed to fetch") || lower.includes("network")) return T.errNetwork;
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
  fab.title = T.fabTitle;
  fab.setAttribute("aria-label", T.fabAria);
  fab.innerHTML = '<span class="notes-fab-icon" aria-hidden="true">✎</span><span class="notes-fab-text">' + escapeHtml(T.fabText) + '</span><span class="notes-fab-badge" id="acid-notes-badge" hidden>0</span>';

  const annotateModeBtn = document.createElement("button");
  annotateModeBtn.id = "acid-annotate-mode-btn";
  annotateModeBtn.type = "button";
  annotateModeBtn.title = T.annotateBtnTitle;
  annotateModeBtn.setAttribute("aria-label", T.annotateBtnTitle);
  annotateModeBtn.setAttribute("aria-pressed", "false");
  annotateModeBtn.innerHTML = '<span aria-hidden="true">🖍</span><span>' + escapeHtml(T.annotateBtnText) + "</span>";

  const annotateBanner = document.createElement("button");
  annotateBanner.id = "acid-annotate-banner";
  annotateBanner.type = "button";
  annotateBanner.textContent = T.annotateBanner;
  annotateBanner.hidden = true;

  const backdrop = document.createElement("div");
  backdrop.id = "acid-notes-backdrop";
  backdrop.setAttribute("aria-hidden", "true");

  const drawer = document.createElement("aside");
  drawer.id = "acid-notes-drawer";
  drawer.setAttribute("role", "dialog");
  drawer.setAttribute("aria-label", T.drawerAria);
  drawer.setAttribute("aria-hidden", "true");

  const selToolbar = document.createElement("div");
  selToolbar.id = "acid-sel-toolbar";
  selToolbar.setAttribute("role", "toolbar");
  selToolbar.setAttribute("aria-label", T.selToolbarAria);
  selToolbar.hidden = true;

  const hlPopover = document.createElement("div");
  hlPopover.id = "acid-hl-popover";
  hlPopover.setAttribute("role", "dialog");
  hlPopover.setAttribute("aria-label", T.hlPopoverAria);
  hlPopover.hidden = true;

  document.body.appendChild(annotateModeBtn);
  document.body.appendChild(annotateBanner);
  document.body.appendChild(fab);
  document.body.appendChild(backdrop);
  document.body.appendChild(drawer);
  document.body.appendChild(selToolbar);
  document.body.appendChild(hlPopover);

  function setAnnotateMode(enabled) {
    state.annotateMode = Boolean(enabled);
    document.body.classList.toggle("acid-annotate-mode", state.annotateMode);
    annotateModeBtn.classList.toggle("active", state.annotateMode);
    annotateModeBtn.setAttribute("aria-pressed", String(state.annotateMode));
    annotateBanner.hidden = !state.annotateMode;
    if (state.annotateMode) {
      hideSelectionToolbar();
      if (window.getSelection) {
        try { window.getSelection().removeAllRanges(); } catch (e) {}
      }
    }
  }

  annotateModeBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    if (!state.user) {
      openDrawer();
      setStatus(T.loginBeforeAnnotate, "info");
      return;
    }
    setAnnotateMode(!state.annotateMode);
  });

  annotateBanner.addEventListener("click", function (e) {
    e.stopPropagation();
    setAnnotateMode(false);
  });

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
    if (state.annotateMode) setAnnotateMode(false);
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
      else if (state.annotateMode) setAnnotateMode(false);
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
      mark.title = hasComment ? T.markTipHasNote : T.markTipNoNote;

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
      badge.title = T.badgeTip;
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

  // ==================== Selection Toolbar & Draggable Inline Popover ====================
  let toolbarInteractUntil = 0;
  let isDraggingPopover = false;

  function isMobileOrTouch() {
    if (window.innerWidth <= 900) return true;
    try {
      return Boolean(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
    } catch (e) {
      return false;
    }
  }

  function hideSelectionToolbar() {
    selToolbar.hidden = true;
    selToolbar.classList.remove("sel-mobile-dock");
    selToolbar.innerHTML = "";
  }

  function closeHlPopover() {
    hlPopover.hidden = true;
    hlPopover.classList.remove("hl-pop-dragged", "hl-mobile-sheet");
    hlPopover.style.left = "";
    hlPopover.style.top = "";
    hlPopover.style.width = "";
    hlPopover.innerHTML = "";
    state.activePopoverNoteId = null;
    state.popoverDragPos = null;
    isDraggingPopover = false;
  }

  function enablePopoverDrag(headEl) {
    if (!headEl) return;
    headEl.title = T.dragTip;
    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;
    let boxWidth = 0;

    function clampPos(x, y, w) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const maxX = Math.max(8, vw - w - 8);
      const maxY = Math.max(8, vh - 56);
      return {
        left: Math.round(Math.max(8, Math.min(maxX, x))),
        top: Math.round(Math.max(8, Math.min(maxY, y)))
      };
    }

    headEl.addEventListener("pointerdown", function (e) {
      if (e.target && e.target.closest && e.target.closest("button, a, input, textarea")) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();

      const rect = hlPopover.getBoundingClientRect();
      boxWidth = Math.round(rect.width) || 340;
      origLeft = rect.left;
      origTop = rect.top;
      startX = e.clientX;
      startY = e.clientY;
      pointerId = e.pointerId;
      isDraggingPopover = true;

      hlPopover.classList.remove("hl-mobile-sheet");
      hlPopover.classList.add("hl-pop-dragged");
      hlPopover.style.width = boxWidth + "px";
      hlPopover.style.left = Math.round(origLeft) + "px";
      hlPopover.style.top = Math.round(origTop) + "px";
      headEl.classList.add("dragging");

      try { headEl.setPointerCapture(pointerId); } catch (err) {}
    });

    headEl.addEventListener("pointermove", function (e) {
      if (pointerId === null || e.pointerId !== pointerId) return;
      e.preventDefault();
      const pos = clampPos(origLeft + (e.clientX - startX), origTop + (e.clientY - startY), boxWidth);
      hlPopover.style.left = pos.left + "px";
      hlPopover.style.top = pos.top + "px";
      state.popoverDragPos = { left: pos.left, top: pos.top, width: boxWidth };
    });

    function endDrag(e) {
      if (pointerId === null || (e && e.pointerId !== pointerId)) return;
      try { headEl.releasePointerCapture(pointerId); } catch (err) {}
      pointerId = null;
      headEl.classList.remove("dragging");
      setTimeout(function () { isDraggingPopover = false; }, 60);
    }

    headEl.addEventListener("pointerup", endDrag);
    headEl.addEventListener("pointercancel", endDrag);
  }

  function applyPopoverPlacement(anchorRect, preferAbove) {
    if (state.popoverDragPos) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const w = Math.min(state.popoverDragPos.width || 360, vw - 16);
      const left = Math.round(Math.max(8, Math.min(vw - w - 8, state.popoverDragPos.left)));
      const top = Math.round(Math.max(8, Math.min(vh - 56, state.popoverDragPos.top)));
      hlPopover.classList.remove("hl-mobile-sheet");
      hlPopover.classList.add("hl-pop-dragged");
      hlPopover.style.width = w + "px";
      hlPopover.style.left = left + "px";
      hlPopover.style.top = top + "px";
      hlPopover.hidden = false;
      return;
    }
    hlPopover.classList.remove("hl-pop-dragged");
    hlPopover.style.width = "";
    if (window.innerWidth <= 900) {
      hlPopover.classList.add("hl-mobile-sheet");
      hlPopover.style.left = "";
      hlPopover.style.top = "";
      hlPopover.hidden = false;
    } else {
      hlPopover.classList.remove("hl-mobile-sheet");
      positionFloatingBox(hlPopover, anchorRect, preferAbove);
    }
  }

  function captureCurrentSelection() {
    const sel = window.getSelection ? window.getSelection() : null;
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) return null;
    const root = document.querySelector(".markdown-section");
    if (!root) return null;

    const range = sel.getRangeAt(0);
    const inRoot =
      root.contains(range.commonAncestorContainer) ||
      root.contains(range.startContainer) ||
      root.contains(range.endContainer);
    if (!inRoot) return null;
    if (isExcludedElement(range.startContainer) && isExcludedElement(range.endContainer)) return null;

    // Extract clean text from index matching selection range
    const idxData = buildTextIndex(root);
    let selStart = -1;
    let selEnd = -1;

    for (let i = 0; i < idxData.entries.length; i++) {
      const entry = idxData.entries[i];
      try {
        if (range.intersectsNode(entry.node)) {
          const sOff = entry.node === range.startContainer ? range.startOffset : 0;
          const eOff = entry.node === range.endContainer ? range.endOffset : entry.node.nodeValue.length;
          if (selStart === -1) selStart = entry.start + sOff;
          selEnd = entry.start + eOff;
        }
      } catch (err) {}
    }

    let rawQuote = selStart !== -1 && selEnd > selStart ? idxData.fullText.slice(selStart, selEnd) : "";
    let quote = rawQuote.trim();

    // Fallback for mobile browsers where cross-element selection offsets miss text entries
    if (quote.length < 2) {
      const selStr = (sel.toString() || "").trim();
      if (selStr.length >= 2 && selStr.length <= 3500) {
        const foundIdx = idxData.fullText.indexOf(selStr);
        if (foundIdx !== -1) {
          selStart = foundIdx;
          selEnd = foundIdx + selStr.length;
          rawQuote = selStr;
          quote = selStr;
        } else {
          // Try collapsing line breaks / excess whitespace across paragraphs
          const compact = selStr.replace(/\s+/g, " ").trim();
          const firstChunk = compact.slice(0, Math.min(24, compact.length));
          const approxIdx = firstChunk.length >= 2 ? idxData.fullText.indexOf(firstChunk) : -1;
          if (approxIdx !== -1) {
            selStart = approxIdx;
            selEnd = Math.min(idxData.fullText.length, approxIdx + compact.length);
            rawQuote = idxData.fullText.slice(selStart, selEnd);
            quote = rawQuote.trim();
          } else {
            // Still allow highlighting/annotating even if KaTeX split text nodes
            rawQuote = compact;
            quote = compact;
            selStart = 0;
            selEnd = compact.length;
          }
        }
      }
    }

    if (quote.length < 2 || quote.length > 3500) return null;

    // Trim leading/trailing whitespace offsets for accurate prefix/suffix
    const leadTrim = rawQuote.indexOf(quote);
    const exactStart = selStart + (leadTrim >= 0 ? leadTrim : 0);
    const exactEnd = exactStart + quote.length;
    const prefix = idxData.fullText.slice(Math.max(0, exactStart - 36), exactStart);
    const suffix = idxData.fullText.slice(exactEnd, Math.min(idxData.fullText.length, exactEnd + 36));

    let rect = range.getBoundingClientRect();
    if ((!rect || (rect.width === 0 && rect.height === 0)) && range.getClientRects) {
      const rects = range.getClientRects();
      if (rects && rects.length > 0) rect = rects[0];
    }
    const ch = getCurrentChapterInfo();

    return {
      quote_text: quote,
      quote_prefix: prefix,
      quote_suffix: suffix,
      chapter_key: ch.key,
      chapter_title: ch.title,
      color: state.selectedColor,
      rect: {
        top: rect ? rect.top : 120,
        bottom: rect ? rect.bottom : 150,
        left: rect ? rect.left : 20,
        right: rect ? rect.right : 220,
        width: rect ? rect.width : 200
      }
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

  function buildBlockSelectionInfo(blockEl) {
    const root = document.querySelector(".markdown-section");
    if (!root || !blockEl || !root.contains(blockEl)) return null;
    const idxData = buildTextIndex(root);
    let selStart = -1;
    let selEnd = -1;
    for (let i = 0; i < idxData.entries.length; i++) {
      const entry = idxData.entries[i];
      if (blockEl.contains(entry.node)) {
        if (selStart === -1) selStart = entry.start;
        selEnd = entry.end;
      }
    }
    if (selStart === -1 || selEnd <= selStart) return null;
    const rawQuote = idxData.fullText.slice(selStart, selEnd);
    const quote = rawQuote.trim();
    if (quote.length < 2) return null;
    const trimmedQuote = quote.length > 3200 ? quote.slice(0, 3200) : quote;
    const leadTrim = rawQuote.indexOf(quote);
    const exactStart = selStart + (leadTrim >= 0 ? leadTrim : 0);
    const exactEnd = exactStart + trimmedQuote.length;
    const rect = blockEl.getBoundingClientRect();
    const ch = getCurrentChapterInfo();
    return {
      quote_text: trimmedQuote,
      quote_prefix: idxData.fullText.slice(Math.max(0, exactStart - 36), exactStart),
      quote_suffix: idxData.fullText.slice(exactEnd, Math.min(idxData.fullText.length, exactEnd + 36)),
      chapter_key: ch.key,
      chapter_title: ch.title,
      color: state.selectedColor,
      fromParagraphTap: true,
      full_index_start: exactStart,
      full_text_ref: idxData.fullText,
      rect: { top: rect.top, bottom: rect.bottom, left: rect.left, right: rect.right, width: rect.width }
    };
  }

  function splitIntoSentences(text) {
    if (!text || text.length < 18) return [];
    const parts = text.match(/[^。！？.!?\n]+[。！？.!?]?/g) || [];
    const cleaned = parts.map(function (s) { return s.trim(); }).filter(function (s) { return s.length >= 4; });
    return cleaned.length > 1 ? cleaned.slice(0, 12) : [];
  }

  function showSelectionToolbar(selInfo) {
    state.pendingHighlight = selInfo;
    selToolbar.innerHTML = "";
    const mobileDock = isMobileOrTouch();

    function guardToolbarTouch(e) {
      toolbarInteractUntil = Date.now() + 650;
      e.stopPropagation();
    }

    // Bind fast tap on mobile touchend (prevents iOS/Android OS copy menu swallowing first click)
    function bindFastAction(btn, fn) {
      let lastFired = 0;
      function run(e) {
        const now = Date.now();
        if (now - lastFired < 360) return;
        lastFired = now;
        toolbarInteractUntil = now + 650;
        e.stopPropagation();
        if (e.type === "touchend") e.preventDefault();
        fn(e);
      }
      btn.addEventListener("pointerdown", guardToolbarTouch);
      btn.addEventListener("touchstart", guardToolbarTouch, { passive: true });
      btn.addEventListener("mousedown", function (e) { e.preventDefault(); });
      btn.addEventListener("touchend", run, { passive: false });
      btn.addEventListener("click", run);
    }

    const dotsWrap = el("div", "sel-color-dots");
    HIGHLIGHT_COLORS.forEach(function (c) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "sel-color-dot sel-dot-" + c.id + (state.selectedColor === c.id ? " active" : "");
      dot.title = c.label + T.hlColorTip;
      dot.setAttribute("aria-label", c.label);
      bindFastAction(dot, function () {
        state.selectedColor = c.id;
        if (state.pendingHighlight) state.pendingHighlight.color = c.id;
        showSelectionToolbar(state.pendingHighlight);
      });
      dotsWrap.appendChild(dot);
    });
    selToolbar.appendChild(dotsWrap);

    const annotateBtn = el("button", "sel-action-btn sel-action-primary", T.btnAnnotate);
    annotateBtn.type = "button";
    bindFastAction(annotateBtn, function () {
      const info = state.pendingHighlight;
      hideSelectionToolbar();
      if (!info) return;
      if (!state.user) {
        openDrawer();
        setStatus(T.loginBeforeAnnotate, "info");
        return;
      }
      openCreateHighlightPopover(info);
    });
    selToolbar.appendChild(annotateBtn);

    const quickHlBtn = el("button", "sel-action-btn", T.btnHighlightOnly);
    quickHlBtn.type = "button";
    bindFastAction(quickHlBtn, function () {
      const info = state.pendingHighlight;
      hideSelectionToolbar();
      if (!info) return;
      if (!state.user) {
        openDrawer();
        setStatus(T.loginBeforeHighlight, "info");
        return;
      }
      saveHighlightRecord(info, "", info.color || state.selectedColor);
    });
    selToolbar.appendChild(quickHlBtn);

    if (mobileDock) {
      const dismissBtn = el("button", "sel-dismiss-btn", "✕");
      dismissBtn.type = "button";
      dismissBtn.setAttribute("aria-label", T.closeSelToolbar);
      bindFastAction(dismissBtn, function () {
        hideSelectionToolbar();
        state.pendingHighlight = null;
      });
      selToolbar.appendChild(dismissBtn);

      selToolbar.classList.add("sel-mobile-dock");
      selToolbar.style.left = "";
      selToolbar.style.top = "";
      selToolbar.hidden = false;
    } else {
      selToolbar.classList.remove("sel-mobile-dock");
      positionFloatingBox(selToolbar, selInfo.rect, true);
    }
  }

  function openCreateHighlightPopover(selInfo) {
    closeHlPopover();
    hlPopover.innerHTML = "";
    let activeSel = Object.assign({}, selInfo);
    let chosenColor = activeSel.color || state.selectedColor;
    let previewOn = false;

    const head = el("div", "hl-pop-header");
    const titleGroup = el("div", "hl-pop-title-group");
    titleGroup.appendChild(el("span", "hl-pop-grip", "⋮⋮"));
    titleGroup.appendChild(el("span", "hl-pop-title", T.popCreateTitle));
    head.appendChild(titleGroup);
    const closeBtn = el("button", "notes-close-btn", "✕");
    closeBtn.type = "button";
    closeBtn.addEventListener("click", closeHlPopover);
    head.appendChild(closeBtn);
    enablePopoverDrag(head);
    hlPopover.appendChild(head);

    const quoteBox = el("div", "hl-pop-quote hl-quote-" + chosenColor, "“" + (activeSel.quote_text.length > 140 ? activeSel.quote_text.slice(0, 140) + "…" : activeSel.quote_text) + "”");
    hlPopover.appendChild(quoteBox);

    // When opened via mobile tap-paragraph mode, allow 1-tap narrowing to a specific sentence
    if (selInfo.fromParagraphTap) {
      const sentences = splitIntoSentences(selInfo.quote_text);
      if (sentences.length > 1) {
        const pickerWrap = el("div", "hl-sentence-picker");
        pickerWrap.appendChild(el("div", "hl-sentence-label", T.pickSentenceLabel));
        const chipsRow = el("div", "hl-sentence-chips");

        function selectQuoteSlice(newText, chipEl) {
          chipsRow.querySelectorAll(".hl-sentence-chip").forEach(function (b) { b.classList.remove("active"); });
          chipEl.classList.add("active");
          let newPrefix = selInfo.quote_prefix || "";
          let newSuffix = selInfo.quote_suffix || "";
          if (selInfo.full_text_ref && typeof selInfo.full_index_start === "number") {
            const relOff = selInfo.quote_text.indexOf(newText);
            if (relOff !== -1) {
              const absStart = selInfo.full_index_start + relOff;
              const absEnd = absStart + newText.length;
              newPrefix = selInfo.full_text_ref.slice(Math.max(0, absStart - 36), absStart);
              newSuffix = selInfo.full_text_ref.slice(absEnd, Math.min(selInfo.full_text_ref.length, absEnd + 36));
            }
          }
          activeSel.quote_text = newText;
          activeSel.quote_prefix = newPrefix;
          activeSel.quote_suffix = newSuffix;
          quoteBox.textContent = "“" + (newText.length > 140 ? newText.slice(0, 140) + "…" : newText) + "”";
        }

        const allChip = el("button", "hl-sentence-chip active", T.wholeParagraph);
        allChip.type = "button";
        allChip.addEventListener("click", function () { selectQuoteSlice(selInfo.quote_text, allChip); });
        chipsRow.appendChild(allChip);

        sentences.forEach(function (sent, idx) {
          const shortLabel = (idx + 1) + ". " + (sent.length > 22 ? sent.slice(0, 22) + "…" : sent);
          const chip = el("button", "hl-sentence-chip", shortLabel);
          chip.type = "button";
          chip.title = sent;
          chip.addEventListener("click", function () { selectQuoteSlice(sent, chip); });
          chipsRow.appendChild(chip);
        });
        pickerWrap.appendChild(chipsRow);
        hlPopover.appendChild(pickerWrap);
      }
    }

    const colorBar = el("div", "hl-pop-colors");
    colorBar.appendChild(el("span", "hl-pop-color-label", T.colorLabel));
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
    const prevToggle = el("button", "notes-mini-btn hl-preview-toggle", T.btnPreview);
    prevToggle.type = "button";
    colorBar.appendChild(prevToggle);
    hlPopover.appendChild(colorBar);

    const textarea = document.createElement("textarea");
    textarea.className = "notes-textarea hl-pop-textarea";
    textarea.rows = 4;
    textarea.placeholder = T.popCreatePlaceholder;
    hlPopover.appendChild(textarea);

    const previewBox = el("div", "hl-pop-preview notes-md-body");
    previewBox.hidden = true;
    hlPopover.appendChild(previewBox);

    prevToggle.addEventListener("click", function () {
      previewOn = !previewOn;
      prevToggle.textContent = previewOn ? T.btnBackEdit : T.btnPreview;
      textarea.hidden = previewOn;
      previewBox.hidden = !previewOn;
      if (previewOn) {
        previewBox.innerHTML = textarea.value.trim()
          ? renderMarkdownSafe(textarea.value)
          : '<span class="notes-md-empty">' + escapeHtml(T.emptyNotePreview) + '</span>';
      }
    });

    const foot = el("div", "hl-pop-actions");
    const cancelBtn = el("button", "notes-secondary-btn", T.btnCancel);
    cancelBtn.type = "button";
    cancelBtn.addEventListener("click", closeHlPopover);
    const saveBtn = el("button", "notes-primary-btn", T.btnSaveHl);
    saveBtn.type = "button";
    saveBtn.addEventListener("click", async function () {
      saveBtn.disabled = true;
      saveBtn.textContent = T.btnSaving;
      await saveHighlightRecord(activeSel, textarea.value, chosenColor);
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

    applyPopoverPlacement(selInfo.rect, false);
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
      const titleGroup = el("div", "hl-pop-title-group");
      titleGroup.appendChild(el("span", "hl-pop-grip", "⋮⋮"));
      titleGroup.appendChild(el("span", "hl-pop-title", isEdit ? T.popEditTitle : T.popViewTitle));
      head.appendChild(titleGroup);
      const closeBtn = el("button", "notes-close-btn", "✕");
      closeBtn.type = "button";
      closeBtn.addEventListener("click", closeHlPopover);
      head.appendChild(closeBtn);
      enablePopoverDrag(head);
      hlPopover.appendChild(head);

      const quoteBox = el("div", "hl-pop-quote hl-quote-" + chosenColor, "“" + (note.quote_text.length > 140 ? note.quote_text.slice(0, 140) + "…" : note.quote_text) + "”");
      hlPopover.appendChild(quoteBox);

      const colorBar = el("div", "hl-pop-colors");
      colorBar.appendChild(el("span", "hl-pop-color-label", T.colorLabel));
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
          contentWrap.appendChild(el("span", "notes-md-empty", T.hlEmptyView));
        }
        hlPopover.appendChild(contentWrap);

        const foot = el("div", "hl-pop-actions");
        const delBtn = el("button", "notes-mini-btn notes-mini-del", T.btnDeleteHl);
        delBtn.type = "button";
        delBtn.style.marginRight = "auto";
        delBtn.addEventListener("click", async function () {
          await handleDeleteNote(note.id);
          closeHlPopover();
        });
        const editBtn = el("button", "notes-primary-btn", note.content && note.content.trim() ? T.btnEditHl : T.btnAddHlNote);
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
        textarea.placeholder = T.popEditPlaceholder;
        hlPopover.appendChild(textarea);

        const foot = el("div", "hl-pop-actions");
        const cancelBtn = el("button", "notes-secondary-btn", T.btnCancel);
        cancelBtn.type = "button";
        cancelBtn.addEventListener("click", function () {
          isEdit = false;
          renderPop();
        });
        const saveBtn = el("button", "notes-primary-btn", T.btnSaveChanges);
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

      const rect = anchorEl.getBoundingClientRect();
      applyPopoverPlacement(rect, false);
    }

    renderPop();
  }

  // Selection & mark-click listeners (desktop mouse + mobile long-press / selection-handle drag)
  let selTimer = null;
  function scheduleSelectionSync(delay) {
    if (state.open || !hlPopover.hidden) return;
    if (Date.now() < toolbarInteractUntil) return;
    if (selTimer) clearTimeout(selTimer);
    selTimer = setTimeout(function () {
      if (state.open || !hlPopover.hidden || Date.now() < toolbarInteractUntil) return;
      const info = captureCurrentSelection();
      if (info) {
        showSelectionToolbar(info);
      } else {
        hideSelectionToolbar();
      }
    }, delay);
  }

  function handleSelectionPointerEnd(e) {
    if (state.open || !hlPopover.hidden) return;
    if (e && e.target && (selToolbar.contains(e.target) || hlPopover.contains(e.target) || drawer.contains(e.target))) return;
    scheduleSelectionSync(e && e.type === "touchend" ? 160 : 50);
  }

  document.addEventListener("mouseup", handleSelectionPointerEnd);
  document.addEventListener("touchend", handleSelectionPointerEnd, { passive: true });
  document.addEventListener("touchcancel", function () {
    // Crucial for iOS/Android: OS long-press text selection fires touchcancel instead of touchend
    scheduleSelectionSync(180);
  }, { passive: true });
  document.addEventListener("contextmenu", function (e) {
    if (isMobileOrTouch() && e.target && document.querySelector(".markdown-section") && document.querySelector(".markdown-section").contains(e.target)) {
      scheduleSelectionSync(220);
    }
  });
  document.addEventListener("selectionchange", function () {
    scheduleSelectionSync(isMobileOrTouch() ? 140 : 75);
  });

  // Lightweight fallback watcher for mobile WebViews that suppress selectionchange during OS menu takeover
  let lastWatchedQuote = "";
  setInterval(function () {
    if (!isMobileOrTouch()) return;
    if (state.open || !hlPopover.hidden || state.annotateMode || Date.now() < toolbarInteractUntil) return;
    const sel = window.getSelection ? window.getSelection() : null;
    const txt = sel && !sel.isCollapsed ? (sel.toString() || "").trim() : "";
    if (txt.length >= 2) {
      if (selToolbar.hidden || txt !== lastWatchedQuote) {
        const info = captureCurrentSelection();
        if (info) {
          lastWatchedQuote = txt;
          showSelectionToolbar(info);
        }
      }
    } else if (lastWatchedQuote) {
      lastWatchedQuote = "";
      if (!selToolbar.hidden) hideSelectionToolbar();
    }
  }, 320);

  // One-tap paragraph annotate mode handler (completely bypasses mobile OS Copy/Translate popup)
  document.addEventListener("click", function (e) {
    if (!state.annotateMode) return;
    if (e.target && (annotateModeBtn.contains(e.target) || annotateBanner.contains(e.target) || hlPopover.contains(e.target) || drawer.contains(e.target) || fab.contains(e.target))) {
      return;
    }
    const root = document.querySelector(".markdown-section");
    if (!root || !root.contains(e.target)) return;
    const block = e.target.closest ? e.target.closest("p, li, blockquote, td") : null;
    if (!block || !root.contains(block) || isExcludedElement(block)) return;
    // Allow clicking an existing highlight directly
    if (e.target.closest && e.target.closest("mark.acid-hl, .acid-hl-comment-badge")) return;
    const info = buildBlockSelectionInfo(block);
    if (!info) return;
    e.preventDefault();
    e.stopPropagation();
    setAnnotateMode(false);
    openCreateHighlightPopover(info);
  }, true);

  function handleOutsideDismiss(e) {
    if (isDraggingPopover || Date.now() < toolbarInteractUntil) return;
    if (!selToolbar.hidden && !selToolbar.contains(e.target)) {
      if (e.type === "mousedown") hideSelectionToolbar();
    }
    if (!hlPopover.hidden && !hlPopover.contains(e.target) && !(e.target.closest && e.target.closest("mark.acid-hl, .acid-hl-comment-badge"))) {
      closeHlPopover();
    }
  }

  document.addEventListener("mousedown", handleOutsideDismiss);
  document.addEventListener("touchstart", function (e) {
    if (isDraggingPopover || Date.now() < toolbarInteractUntil) return;
    if (!hlPopover.hidden && !hlPopover.contains(e.target) && !(e.target.closest && e.target.closest("mark.acid-hl, .acid-hl-comment-badge"))) {
      closeHlPopover();
    }
  }, { passive: true });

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
  const NOTE_SELECT = "id, lang, chapter_key, chapter_title, title, content, note_type, quote_text, quote_prefix, quote_suffix, highlight_color, created_at, updated_at";

  async function fetchNotes() {
    if (!sb || !state.user) return;
    state.loading = true;
    if (state.open) renderDrawer();
    try {
      const res = await sb
        .from("book_notes")
        .select(NOTE_SELECT)
        .eq("lang", SITE_LANG)
        .order("updated_at", { ascending: false });
      if (res.error) throw res.error;
      state.notes = res.data || [];
      setStatus("", "info");
    } catch (err) {
      setStatus(T.errLoadNotes + translateAuthError(err), "error");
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
          lang: SITE_LANG,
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
      window.alert(T.errSaveHl + translateAuthError(err));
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
      window.alert(T.errUpdateHl + translateAuthError(err));
    }
  }

  async function handleAuthSubmit(accountRaw, password, confirmPwd) {
    if (!sb) return;
    const norm = normalizeAccountInput(accountRaw);
    if (norm.error) { setStatus(norm.error, "error"); return; }
    if (!password || password.length < 6) { setStatus(T.errPwdShort, "error"); return; }
    if (state.authMode === "register" && password !== confirmPwd) { setStatus(T.errPwdMismatch, "error"); return; }

    state.saving = true;
    setStatus(state.authMode === "login" ? T.signingIn : T.creatingAcc, "info");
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
        setStatus(T.accCreatedNoSession, "ok");
        state.authMode = "login";
      } else {
        state.user = res.data.user || (res.data.session && res.data.session.user) || null;
        setStatus(T.loginSuccess, "ok");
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
    setStatus(T.logoutSuccess, "info");
    updateFabBadge();
    renderDrawer();
  }

  async function handleSaveNotebookNote(titleInput, contentInput) {
    if (!sb || !state.user) return;
    const title = (titleInput || "").trim();
    const content = (contentInput || "").trim();
    const editingNote = state.editingId ? state.notes.find(function (n) { return n.id === state.editingId; }) : null;
    if (!editingNote && !content) {
      setStatus(T.errEmptyContent, "error");
      return;
    }
    if (editingNote && editingNote.note_type !== "highlight" && !content) {
      setStatus(T.errEmptyContent, "error");
      return;
    }

    const ch = getCurrentChapterInfo();
    state.saving = true;
    setStatus(T.savingCloud, "info");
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
        setStatus(T.noteUpdated, "ok");
        applyChapterHighlights();
      } else {
        const res = await sb
          .from("book_notes")
          .insert({
            user_id: state.user.id,
            lang: SITE_LANG,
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
        setStatus(T.noteSaved, "ok");
      }
      updateFabBadge();
      renderDrawer();
    } catch (err) {
      setStatus(T.errSave + translateAuthError(err), "error");
    } finally {
      state.saving = false;
      renderStatus();
    }
  }

  async function handleDeleteNote(noteId) {
    if (!sb || !state.user) return;
    if (!window.confirm(T.confirmDelete)) return;
    try {
      const res = await sb.from("book_notes").delete().eq("id", noteId);
      if (res.error) throw res.error;
      state.notes = state.notes.filter(function (n) { return n.id !== noteId; });
      if (state.editingId === noteId) state.editingId = null;
      setStatus(T.deletedOk, "info");
      updateFabBadge();
      applyChapterHighlights();
      if (state.open) renderDrawer();
    } catch (err) {
      setStatus(T.errDelete + translateAuthError(err), "error");
    }
  }

  function handleExportMarkdown() {
    if (!state.user) return;
    if (!state.notes.length) {
      setStatus(T.nothingToExport, "info");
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
      T.exportTitle,
      "",
      T.exportAccount + username + "`  ",
      T.exportDate + dateStr + "  ",
      T.exportStats(nbCount, hlCount, state.notes.length),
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
          lines.push(T.exportHlHead + (idx + 1) + " (" + formatTime(note.updated_at || note.created_at) + ")");
          lines.push("");
          lines.push(T.exportQuote + note.quote_text.replace(/\n+/g, " "));
          lines.push("");
          if (note.content && note.content.trim()) {
            lines.push(note.content);
            lines.push("");
          }
        } else {
          const heading = note.title ? "📓 " + (idx + 1) + ". " + note.title : T.exportNbHead + (idx + 1);
          lines.push("### " + heading);
          lines.push("");
          lines.push(T.exportRecordedAt + formatTime(note.updated_at || note.created_at));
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
    a.download = T.exportFilenamePrefix + username.replace(/[^a-zA-Z0-9_\u4e00-\u9fff-]/g, "_") + "_" + dateStr + ".md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    setStatus(T.exportedOk(state.notes.length), "ok");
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
    left.appendChild(el("span", "notes-header-title", T.headerTitle));
    left.appendChild(el("span", "notes-user-pill", T.langBadge));
    if (state.user) {
      left.appendChild(el("span", "notes-user-pill", "@" + formatDisplayUser(state.user)));
    }
    header.appendChild(left);

    const actions = el("div", "notes-header-actions");
    if (state.user) {
      const exportBtn = el("button", "notes-icon-btn", T.exportBtn);
      exportBtn.type = "button";
      exportBtn.addEventListener("click", handleExportMarkdown);
      actions.appendChild(exportBtn);

      const logoutBtn = el("button", "notes-icon-btn notes-btn-danger-ghost", T.logoutBtn);
      logoutBtn.type = "button";
      logoutBtn.addEventListener("click", handleLogout);
      actions.appendChild(logoutBtn);
    }

    const closeBtn = el("button", "notes-close-btn", "✕");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", T.closeDrawerAria);
    closeBtn.addEventListener("click", closeDrawer);
    actions.appendChild(closeBtn);

    header.appendChild(actions);
    return header;
  }

  function buildDiagnosticView() {
    const wrap = el("div", "notes-setup-card");
    if (sdkStatus === "loading") {
      wrap.appendChild(el("h3", "notes-card-title", T.diagLoadingTitle));
      wrap.appendChild(el("p", "notes-card-desc", T.diagLoadingDesc));
      return wrap;
    }
    if (sdkStatus === "sdk_failed") {
      wrap.appendChild(el("h3", "notes-card-title", T.diagFailedTitle));
      wrap.appendChild(el("p", "notes-card-desc", T.diagFailedDesc));
      const retryBtn = el("button", "notes-primary-btn", T.diagRetryBtn);
      retryBtn.type = "button";
      retryBtn.addEventListener("click", async function () {
        sdkStatus = "loading";
        renderDrawer();
        await initAuth();
      });
      wrap.appendChild(retryBtn);
      return wrap;
    }
    wrap.appendChild(el("h3", "notes-card-title", T.diagNoCfgTitle));
    wrap.appendChild(el("p", "notes-card-desc", T.diagNoCfgDesc));
    return wrap;
  }

  function buildAuthView() {
    const wrap = el("div", "notes-auth-wrap");
    const modeTabs = el("div", "notes-tabs");
    const loginTab = el("button", "notes-tab" + (state.authMode === "login" ? " active" : ""), T.tabLogin);
    loginTab.type = "button";
    loginTab.addEventListener("click", function () { state.authMode = "login"; setStatus("", "info"); renderDrawer(); });
    const regTab = el("button", "notes-tab" + (state.authMode === "register" ? " active" : ""), T.tabRegister);
    regTab.type = "button";
    regTab.addEventListener("click", function () { state.authMode = "register"; setStatus("", "info"); renderDrawer(); });
    modeTabs.appendChild(loginTab);
    modeTabs.appendChild(regTab);
    wrap.appendChild(modeTabs);

    wrap.appendChild(
      el(
        "p",
        "notes-auth-hint",
        state.authMode === "login" ? T.authHintLogin : T.authHintReg
      )
    );

    const form = document.createElement("form");
    form.className = "notes-auth-form";

    const accLabel = el("label", "notes-label", T.lblAccount);
    const accInput = document.createElement("input");
    accInput.className = "notes-input";
    accInput.type = "text";
    accInput.autocomplete = "username";
    accInput.placeholder = T.phAccount;
    accInput.required = true;
    accLabel.appendChild(accInput);
    form.appendChild(accLabel);

    const pwdLabel = el("label", "notes-label", T.lblPassword);
    const pwdInput = document.createElement("input");
    pwdInput.className = "notes-input";
    pwdInput.type = "password";
    pwdInput.autocomplete = state.authMode === "login" ? "current-password" : "new-password";
    pwdInput.placeholder = T.phPassword;
    pwdInput.minLength = 6;
    pwdInput.required = true;
    pwdLabel.appendChild(pwdInput);
    form.appendChild(pwdLabel);

    let confirmInput = null;
    if (state.authMode === "register") {
      const cLabel = el("label", "notes-label", T.lblConfirmPwd);
      confirmInput = document.createElement("input");
      confirmInput.className = "notes-input";
      confirmInput.type = "password";
      confirmInput.autocomplete = "new-password";
      confirmInput.placeholder = T.phConfirmPwd;
      confirmInput.minLength = 6;
      confirmInput.required = true;
      cLabel.appendChild(confirmInput);
      form.appendChild(cLabel);
    }

    const submitBtn = el(
      "button",
      "notes-primary-btn",
      state.saving ? T.btnProcessing : (state.authMode === "login" ? T.btnLoginSubmit : T.btnRegSubmit)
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
      { id: "all", text: T.filterAll + " (" + list.length + ")" },
      { id: "notebook", text: T.filterNb + " (" + nbCnt + ")" },
      { id: "highlight", text: T.filterHl + " (" + hlCnt + ")" }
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
    const badgeText = isHl ? T.tagHl : T.tagNb;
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
      card.appendChild(el("div", "notes-md-empty", T.hlCardEmpty));
    }

    const foot = el("div", "notes-item-actions");
    if (isHl) {
      const locBtn = el("button", "notes-mini-btn notes-mini-jump", T.btnLocate);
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
      const jumpBtn = el("button", "notes-mini-btn notes-mini-jump", T.btnJumpCh);
      jumpBtn.type = "button";
      jumpBtn.addEventListener("click", function () {
        window.location.hash = note.chapter_key === "HOME" ? "#/" : "#/" + note.chapter_key;
        state.activeTab = "chapter";
        if (window.innerWidth <= 900) closeDrawer();
        else renderDrawer();
      });
      foot.appendChild(jumpBtn);
    }

    const editBtn = el("button", "notes-mini-btn", T.btnEdit);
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

    const delBtn = el("button", "notes-mini-btn notes-mini-del", T.btnDelete);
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
    const chTab = el("button", "notes-tab" + (state.activeTab === "chapter" ? " active" : ""), T.tabChapter + " (" + chapterNotes.length + ")");
    chTab.type = "button";
    chTab.addEventListener("click", function () { state.activeTab = "chapter"; renderDrawer(); });
    const allTab = el("button", "notes-tab" + (state.activeTab === "all" ? " active" : ""), T.tabAll + " (" + state.notes.length + ")");
    allTab.type = "button";
    allTab.addEventListener("click", function () { state.activeTab = "all"; renderDrawer(); });
    tabs.appendChild(chTab);
    tabs.appendChild(allTab);
    wrap.appendChild(tabs);

    if (state.activeTab === "chapter") {
      const tipBar = el("div", "notes-chapter-pill");
      tipBar.appendChild(el("span", "notes-chapter-dot", "●"));
      tipBar.appendChild(el("span", "", ch.title + T.chTipSuffix));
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
      titleInput.placeholder = T.phTitle;
      titleInput.value = editingNote ? (editingNote.title || "") : "";
      editor.appendChild(titleInput);

      const contentArea = document.createElement("textarea");
      contentArea.className = "notes-textarea";
      contentArea.rows = 4;
      contentArea.placeholder = T.phContent;
      contentArea.value = editingNote ? (editingNote.content || "") : "";
      contentArea.hidden = state.editorPreview;
      editor.appendChild(contentArea);

      const previewArea = el("div", "notes-editor-preview notes-md-body");
      previewArea.hidden = !state.editorPreview;
      if (state.editorPreview) {
        previewArea.innerHTML = contentArea.value.trim()
          ? renderMarkdownSafe(contentArea.value)
          : '<span class="notes-md-empty">' + escapeHtml(T.emptyEditorPreview) + '</span>';
      }
      editor.appendChild(previewArea);

      const btnRow = el("div", "notes-editor-actions");
      const previewBtn = el("button", "notes-mini-btn", state.editorPreview ? T.btnBackEdit : T.btnPreview);
      previewBtn.type = "button";
      previewBtn.style.marginRight = "auto";
      previewBtn.addEventListener("click", function () {
        state.editorPreview = !state.editorPreview;
        contentArea.hidden = state.editorPreview;
        previewArea.hidden = !state.editorPreview;
        previewBtn.textContent = state.editorPreview ? T.btnBackEdit : T.btnPreview;
        if (state.editorPreview) {
          previewArea.innerHTML = contentArea.value.trim()
            ? renderMarkdownSafe(contentArea.value)
            : '<span class="notes-md-empty">' + escapeHtml(T.emptyEditorPreview) + '</span>';
        }
      });
      btnRow.appendChild(previewBtn);

      if (editingNote) {
        const cancelBtn = el("button", "notes-secondary-btn", T.btnCancel);
        cancelBtn.type = "button";
        cancelBtn.addEventListener("click", function () { state.editingId = null; state.editorPreview = false; renderDrawer(); });
        btnRow.appendChild(cancelBtn);
      }

      const saveBtn = el("button", "notes-primary-btn", editingNote ? T.btnSaveChanges : T.btnSaveNb);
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
        listWrap.appendChild(el("div", "notes-empty", T.syncingList));
      } else if (filteredCh.length === 0) {
        listWrap.appendChild(el("div", "notes-empty", T.emptyChList));
      } else {
        filteredCh.forEach(function (note) { listWrap.appendChild(buildNoteCard(note, false)); });
      }
      wrap.appendChild(listWrap);
    } else {
      const searchBox = document.createElement("input");
      searchBox.className = "notes-input notes-search-input";
      searchBox.type = "search";
      searchBox.placeholder = T.phSearch;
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
      container.appendChild(el("div", "notes-empty", T.syncingShort));
      return;
    }
    const q = (state.searchQuery || "").trim().toLowerCase();
    const filtered = applyTypeFilter(state.notes).filter(function (n) {
      if (!q) return true;
      const hay = (chapterLabel(n.chapter_key, n.chapter_title) + " " + (n.title || "") + " " + (n.quote_text || "") + " " + (n.content || "")).toLowerCase();
      return hay.includes(q);
    });

    if (filtered.length === 0) {
      container.appendChild(el("div", "notes-empty", q ? T.emptySearch : T.emptyAll));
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
    if (state.annotateMode) setAnnotateMode(false);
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
