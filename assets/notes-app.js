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

  const CHAPTER_MAP = {};
  CHAPTER_CATALOG.forEach(function (c) {
    CHAPTER_MAP[c.key] = c;
  });

  const cfg = window.BTC_BOOK_NOTES_CONFIG || {};
  const SUPABASE_URL = (cfg.SUPABASE_URL || "").trim();
  const SUPABASE_ANON_KEY = (cfg.SUPABASE_ANON_KEY || "").trim();
  const USERNAME_DOMAIN = (cfg.USERNAME_DOMAIN || "btcbook.local").trim();
  const IS_CONFIGURED = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY && window.supabase && typeof window.supabase.createClient === "function");

  let sb = null;
  if (IS_CONFIGURED) {
    sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        storageKey: "btc-quant-book-notes-auth"
      }
    });
  }

  const state = {
    open: false,
    user: null,
    authMode: "login", // "login" | "register"
    activeTab: "chapter", // "chapter" | "all"
    notes: [],
    loading: false,
    saving: false,
    editingId: null,
    searchQuery: "",
    statusMsg: "",
    statusType: "info" // "info" | "ok" | "error"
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
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        return { error: "邮箱格式不正确" };
      }
      return { email: val.toLowerCase(), username: val.split("@")[0] };
    }
    if (!/^[a-zA-Z0-9._-]{3,32}$/.test(val)) {
      return { error: "用户名需为 3~32 位字母、数字、下划线或点号（或直接填邮箱）" };
    }
    return {
      email: val.toLowerCase() + "@" + USERNAME_DOMAIN,
      username: val
    };
  }

  function translateAuthError(err) {
    const msg = (err && err.message) ? String(err.message) : "操作失败，请稍后重试";
    const lower = msg.toLowerCase();
    if (lower.includes("invalid login credentials")) return "账号或密码错误，请重新检查";
    if (lower.includes("user already registered") || lower.includes("already been registered")) return "该账号已被注册，请直接切换到「登录」";
    if (lower.includes("email not confirmed")) return "账号尚未验证：请管理员在 Supabase 后台关闭 Confirm email，或查收验证邮件";
    if (lower.includes("password should be at least")) return "密码长度至少需要 6 位";
    if (lower.includes("rate limit") || lower.includes("too many requests")) return "操作过于频繁，请稍等 1 分钟再试";
    if (lower.includes("failed to fetch") || lower.includes("network")) return "无法连接云端笔记服务，请检查网络或 Supabase 配置";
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

  function setStatus(msg, type) {
    state.statusMsg = msg || "";
    state.statusType = type || "info";
    renderStatus();
  }

  // ==================== DOM Construction ====================
  const fab = document.createElement("button");
  fab.id = "acid-notes-fab";
  fab.type = "button";
  fab.title = "打开我的云端读书笔记";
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

  document.body.appendChild(fab);
  document.body.appendChild(backdrop);
  document.body.appendChild(drawer);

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
    // 若手机端左侧目录抽屉开着，先自动关闭避免叠加
    if (window.innerWidth <= 900 && document.body.classList.contains("close")) {
      document.body.classList.remove("close");
    }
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
    if (e.key === "Escape" && state.open) closeDrawer();
  });

  // ==================== Supabase Data Operations ====================
  async function fetchNotes() {
    if (!sb || !state.user) return;
    state.loading = true;
    renderDrawer();
    try {
      const res = await sb
        .from("book_notes")
        .select("id, chapter_key, chapter_title, title, content, created_at, updated_at")
        .order("updated_at", { ascending: false });
      if (res.error) throw res.error;
      state.notes = res.data || [];
      setStatus("", "info");
    } catch (err) {
      setStatus("加载笔记失败：" + translateAuthError(err), "error");
    } finally {
      state.loading = false;
      updateFabBadge();
      renderDrawer();
    }
  }

  async function handleAuthSubmit(accountRaw, password, confirmPwd) {
    if (!sb) return;
    const norm = normalizeAccountInput(accountRaw);
    if (norm.error) {
      setStatus(norm.error, "error");
      return;
    }
    if (!password || password.length < 6) {
      setStatus("密码长度至少需要 6 位", "error");
      return;
    }
    if (state.authMode === "register" && password !== confirmPwd) {
      setStatus("两次输入的密码不一致", "error");
      return;
    }

    state.saving = true;
    setStatus(state.authMode === "login" ? "正在登录..." : "正在创建专属账号...", "info");
    renderDrawer();

    try {
      let res;
      if (state.authMode === "login") {
        res = await sb.auth.signInWithPassword({
          email: norm.email,
          password: password
        });
      } else {
        res = await sb.auth.signUp({
          email: norm.email,
          password: password,
          options: {
            data: { username: norm.username }
          }
        });
      }
      if (res.error) throw res.error;

      if (state.authMode === "register" && !res.data.session) {
        setStatus("账号已创建！如果后台开启了邮箱验证，请先验证邮箱后再登录（建议管理员在 Supabase 关闭 Confirm email）", "ok");
        state.authMode = "login";
      } else {
        state.user = res.data.user || (res.data.session && res.data.session.user) || null;
        setStatus("登录成功，已同步你的专属笔记", "ok");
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
    try {
      await sb.auth.signOut();
    } catch (e) {}
    state.user = null;
    state.notes = [];
    state.editingId = null;
    state.searchQuery = "";
    setStatus("已退出登录，当前设备已清空会话", "info");
    updateFabBadge();
    renderDrawer();
  }

  async function handleSaveNote(titleInput, contentInput) {
    if (!sb || !state.user) return;
    const title = (titleInput || "").trim();
    const content = (contentInput || "").trim();
    if (!content) {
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
          .select("id, chapter_key, chapter_title, title, content, created_at, updated_at")
          .single();
        if (res.error) throw res.error;
        state.notes = state.notes.map(function (n) {
          return n.id === state.editingId ? res.data : n;
        });
        state.editingId = null;
        setStatus("笔记已更新并同步至云端", "ok");
      } else {
        const res = await sb
          .from("book_notes")
          .insert({
            user_id: state.user.id,
            chapter_key: ch.key,
            chapter_title: ch.title,
            title: title,
            content: content
          })
          .select("id, chapter_key, chapter_title, title, content, created_at, updated_at")
          .single();
        if (res.error) throw res.error;
        state.notes.unshift(res.data);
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
    if (!window.confirm("确认删除这条笔记？删除后无法恢复。")) return;
    try {
      const res = await sb.from("book_notes").delete().eq("id", noteId);
      if (res.error) throw res.error;
      state.notes = state.notes.filter(function (n) { return n.id !== noteId; });
      if (state.editingId === noteId) state.editingId = null;
      setStatus("笔记已删除", "info");
      updateFabBadge();
      renderDrawer();
    } catch (err) {
      setStatus("删除失败：" + translateAuthError(err), "error");
    }
  }

  function handleExportMarkdown() {
    if (!state.user) return;
    if (!state.notes.length) {
      setStatus("你还没有任何笔记可导出", "info");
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

    const lines = [
      "# 《BTC 短线与波段合约量化交易认知教材》个人学习笔记",
      "",
      "> 账号：`" + username + "`  ",
      "> 导出日期：" + dateStr + "  ",
      "> 笔记总数：" + state.notes.length + " 条",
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
        const heading = note.title ? (idx + 1) + ". " + note.title : "笔记 #" + (idx + 1);
        lines.push("### " + heading);
        lines.push("");
        lines.push("> 记录时间：" + formatTime(note.updated_at || note.created_at));
        lines.push("");
        lines.push(note.content);
        lines.push("");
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
    setStatus("已导出 " + state.notes.length + " 条笔记为 Markdown 文件", "ok");
  }

  // ==================== Safe DOM Rendering ====================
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
    left.appendChild(el("span", "notes-header-title", "✎ 云端个人笔记"));
    if (state.user) {
      left.appendChild(el("span", "notes-user-pill", "@" + formatDisplayUser(state.user)));
    }
    header.appendChild(left);

    const actions = el("div", "notes-header-actions");
    if (state.user) {
      const exportBtn = el("button", "notes-icon-btn", "导出 .md");
      exportBtn.type = "button";
      exportBtn.title = "一键导出全部个人笔记为 Markdown 文件";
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

  function buildUnconfiguredView() {
    const wrap = el("div", "notes-setup-card");
    wrap.appendChild(el("h3", "notes-card-title", "尚未绑定 Supabase 云端数据库"));
    wrap.appendChild(el("p", "notes-card-desc", "本站点已内置完整的「多账号密码登录 + 数据库行级硬隔离 + 按章归档 + 导出 Markdown」功能。只需 3 步完成免费云端绑定即可多人使用："));

    const ol = document.createElement("ol");
    ol.className = "notes-setup-steps";
    [
      "前往 supabase.com 免费创建一个项目（无需信用卡）。",
      "在项目 SQL Editor 中粘贴运行仓库根目录的 supabase_setup.sql（建表并开启 RLS 隔离），并在 Authentication → Providers → Email 中关闭 Confirm email。",
      "将 Project URL 与 anon public Key 填入 assets/notes-config.js 并上传 GitHub，刷新页面即可注册登录做笔记。"
    ].forEach(function (txt) {
      ol.appendChild(el("li", "", txt));
    });
    wrap.appendChild(ol);
    return wrap;
  }

  function buildAuthView() {
    const wrap = el("div", "notes-auth-wrap");

    const modeTabs = el("div", "notes-tabs");
    const loginTab = el("button", "notes-tab" + (state.authMode === "login" ? " active" : ""), "账号登录");
    loginTab.type = "button";
    loginTab.addEventListener("click", function () {
      state.authMode = "login";
      setStatus("", "info");
      renderDrawer();
    });
    const regTab = el("button", "notes-tab" + (state.authMode === "register" ? " active" : ""), "注册新账号");
    regTab.type = "button";
    regTab.addEventListener("click", function () {
      state.authMode = "register";
      setStatus("", "info");
      renderDrawer();
    });
    modeTabs.appendChild(loginTab);
    modeTabs.appendChild(regTab);
    wrap.appendChild(modeTabs);

    wrap.appendChild(
      el(
        "p",
        "notes-auth-hint",
        state.authMode === "login"
          ? "输入你的专属账号和密码，云端笔记严格按账号隔离，手机与电脑自动同步。"
          : "注册专属账号（支持纯用户名如 tiger 或邮箱），你的笔记仅自己可见，绝不与他人串号。"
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

  function buildNoteCard(note, showJump) {
    const card = el("div", "notes-item-card" + (state.editingId === note.id ? " editing" : ""));
    const top = el("div", "notes-item-top");
    top.appendChild(el("div", "notes-item-title", note.title || "无标题笔记"));
    top.appendChild(el("span", "notes-item-time", formatTime(note.updated_at || note.created_at)));
    card.appendChild(top);

    const body = el("div", "notes-item-content", note.content);
    card.appendChild(body);

    const foot = el("div", "notes-item-actions");
    if (showJump) {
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
      if (state.activeTab !== "chapter") {
        window.location.hash = note.chapter_key === "HOME" ? "#/" : "#/" + note.chapter_key;
        state.activeTab = "chapter";
      }
      renderDrawer();
    });
    foot.appendChild(editBtn);

    const delBtn = el("button", "notes-mini-btn notes-mini-del", "删除");
    delBtn.type = "button";
    delBtn.addEventListener("click", function () {
      handleDeleteNote(note.id);
    });
    foot.appendChild(delBtn);

    card.appendChild(foot);
    return card;
  }

  function buildWorkspaceView() {
    const wrap = el("div", "notes-workspace");
    const ch = getCurrentChapterInfo();
    const chapterNotes = state.notes.filter(function (n) { return n.chapter_key === ch.key; });

    // Tabs: 本章笔记 / 全书总览
    const tabs = el("div", "notes-tabs");
    const chTab = el("button", "notes-tab" + (state.activeTab === "chapter" ? " active" : ""), "本章笔记 (" + chapterNotes.length + ")");
    chTab.type = "button";
    chTab.addEventListener("click", function () {
      state.activeTab = "chapter";
      renderDrawer();
    });
    const allTab = el("button", "notes-tab" + (state.activeTab === "all" ? " active" : ""), "全书总览 (" + state.notes.length + ")");
    allTab.type = "button";
    allTab.addEventListener("click", function () {
      state.activeTab = "all";
      renderDrawer();
    });
    tabs.appendChild(chTab);
    tabs.appendChild(allTab);
    wrap.appendChild(tabs);

    if (state.activeTab === "chapter") {
      // Current chapter indicator
      const locBar = el("div", "notes-chapter-pill");
      locBar.appendChild(el("span", "notes-chapter-dot", "●"));
      locBar.appendChild(el("span", "", "当前归档：" + ch.title));
      wrap.appendChild(locBar);

      // Editor form
      const editingNote = state.editingId
        ? state.notes.find(function (n) { return n.id === state.editingId; })
        : null;

      const editor = el("div", "notes-editor");
      const titleInput = document.createElement("input");
      titleInput.className = "notes-input notes-title-input";
      titleInput.type = "text";
      titleInput.placeholder = "小节/主题标签（选填，例如：2.1 凯利公式实盘体会）";
      titleInput.value = editingNote ? (editingNote.title || "") : "";
      editor.appendChild(titleInput);

      const contentArea = document.createElement("textarea");
      contentArea.className = "notes-textarea";
      contentArea.rows = 4;
      contentArea.placeholder = "在此记录你的推导理解、策略灵感或实盘坑点（支持 Ctrl+Enter 快捷保存）...";
      contentArea.value = editingNote ? (editingNote.content || "") : "";
      contentArea.addEventListener("keydown", function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
          e.preventDefault();
          handleSaveNote(titleInput.value, contentArea.value);
        }
      });
      editor.appendChild(contentArea);

      const btnRow = el("div", "notes-editor-actions");
      if (editingNote) {
        const cancelBtn = el("button", "notes-secondary-btn", "取消编辑");
        cancelBtn.type = "button";
        cancelBtn.addEventListener("click", function () {
          state.editingId = null;
          renderDrawer();
        });
        btnRow.appendChild(cancelBtn);
      }
      const saveBtn = el("button", "notes-primary-btn", editingNote ? "保存修改" : "保存本章笔记");
      saveBtn.type = "button";
      saveBtn.disabled = state.saving;
      saveBtn.addEventListener("click", function () {
        handleSaveNote(titleInput.value, contentArea.value);
      });
      btnRow.appendChild(saveBtn);
      editor.appendChild(btnRow);
      wrap.appendChild(editor);

      // Current chapter notes list
      const listWrap = el("div", "notes-list");
      if (state.loading) {
        listWrap.appendChild(el("div", "notes-empty", "正在从云端同步笔记..."));
      } else if (chapterNotes.length === 0) {
        listWrap.appendChild(el("div", "notes-empty", "本章还没有笔记，在上方写下第一条思考吧。"));
      } else {
        chapterNotes.forEach(function (note) {
          listWrap.appendChild(buildNoteCard(note, false));
        });
      }
      wrap.appendChild(listWrap);
    } else {
      // All notes overview grouped by chapter + search filter
      const searchBox = document.createElement("input");
      searchBox.className = "notes-input notes-search-input";
      searchBox.type = "search";
      searchBox.placeholder = "🔍 筛选你的全书笔记（关键词 / 章节名）...";
      searchBox.value = state.searchQuery;
      searchBox.addEventListener("input", function () {
        state.searchQuery = searchBox.value;
        renderAllNotesList(allListWrap);
      });
      wrap.appendChild(searchBox);

      const allListWrap = el("div", "notes-list");
      renderAllNotesList(allListWrap);
      wrap.appendChild(allListWrap);
    }

    return wrap;
  }

  function renderAllNotesList(container) {
    container.innerHTML = "";
    if (state.loading) {
      container.appendChild(el("div", "notes-empty", "正在从云端同步笔记..."));
      return;
    }
    const q = (state.searchQuery || "").trim().toLowerCase();
    const filtered = state.notes.filter(function (n) {
      if (!q) return true;
      const hay = (chapterLabel(n.chapter_key, n.chapter_title) + " " + (n.title || "") + " " + (n.content || "")).toLowerCase();
      return hay.includes(q);
    });

    if (filtered.length === 0) {
      container.appendChild(el("div", "notes-empty", q ? "未找到包含该关键词的笔记。" : "你还没有记录任何笔记，切到「本章笔记」开始记录吧。"));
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

        grouped[key].forEach(function (note) {
          groupEl.appendChild(buildNoteCard(note, true));
        });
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
    if (!IS_CONFIGURED) {
      body.appendChild(buildUnconfiguredView());
    } else if (!state.user) {
      body.appendChild(buildAuthView());
    } else {
      body.appendChild(buildWorkspaceView());
    }
    drawer.appendChild(body);
    renderStatus();
  }

  // ==================== Lifecycle & Route Sync ====================
  window.addEventListener("hashchange", function () {
    // 切换章节时自动刷新当前章节笔记计数与视图（非编辑态）
    setTimeout(function () {
      state.editingId = null;
      updateFabBadge();
      if (state.open) renderDrawer();
    }, 80);
  });

  async function initAuth() {
    renderDrawer();
    if (!sb) return;
    try {
      const sessionRes = await sb.auth.getSession();
      state.user = (sessionRes.data && sessionRes.data.session && sessionRes.data.session.user) || null;
      if (state.user) {
        await fetchNotes();
      } else {
        updateFabBadge();
        if (state.open) renderDrawer();
      }
    } catch (e) {}

    sb.auth.onAuthStateChange(function (event, session) {
      const nextUser = (session && session.user) || null;
      const changed = (nextUser && nextUser.id) !== (state.user && state.user.id);
      state.user = nextUser;
      if (!nextUser) {
        state.notes = [];
        state.editingId = null;
        updateFabBadge();
        if (state.open) renderDrawer();
      } else if (changed && event === "SIGNED_IN") {
        fetchNotes();
      }
    });
  }

  initAuth();
})();
