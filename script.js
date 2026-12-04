(() => {
  "use strict";

  const i18n = {
    en: {
      navHome: "Home",
      navAbout: "About",
      navProjects: "Projects",
      heroTagline: "Computer Engineering undergraduate at UIT, VNU-HCM.",
      btnProjects: "View Projects",
      btnAbout: "About Me",
      infoLocLabel: "Location",
      infoUniLabel: "University",
      featured: "Featured",
      aboutTitle: "About Me",
      eduHeading: "Education",
      eduDegree: "Bachelor's Degree in Computer Engineering",
      eduBio: "Undergraduate in Computer Engineering at UIT.",
      interestsHeading: "Interests",
      gamesTitle: "Video Games",
      gamesDesc: "Enjoying popular competitive and strategy games in my free time.",
      gameLq: "Arena of Valor (AoV)",
      projectsTitle: "Projects",
      catAi: "AI Workflows",
      catFpga: "FPGA · DE2",
      catStm: "Embedded · STM32",
      inspectCta: "View details →",
      projDesc: "Multi-model AI code review & orchestration skills for Google Antigravity and Claude Code.",
      snakeDesc:
        "Verilog HDL Snake game with real-time 640×480 VGA display, 4 difficulty levels, and 7-segment telemetry on Altera DE2.",
      stmDesc:
        'Bare-metal dodging game on STM32F429I-Discovery using onboard L3GD20 gyroscope, 2.4" TFT LCD (LTDC/SDRAM), and UART1 telemetry.',
      modalHighlights: "Highlights",
      modalGithubNote: "Source code & documentation",
      modalViewGithub: "View Repository on GitHub",
      expandLabel: "Expand ↗",
      backToTop: "Back to top ↑",
      ranks: {
        lol: "League of Legends — Emerald (10/2023)",
        tft: "Teamfight Tactics — Top 800 Ladder, VN Server (09/2024)",
        lq: "Arena of Valor — Warlord (12/2025) · Server's Best Marja (02/2026)"
      }
    },
    vi: {
      navHome: "Trang chủ",
      navAbout: "Giới thiệu",
      navProjects: "Dự án",
      heroTagline: "Sinh viên Cử nhân Kỹ thuật Máy tính tại UIT, ĐHQG-HCM.",
      btnProjects: "Xem Dự án",
      btnAbout: "Về bản thân",
      infoLocLabel: "Khu vực",
      infoUniLabel: "Trường học",
      featured: "Nổi bật",
      aboutTitle: "Về bản thân",
      eduHeading: "Học vấn",
      eduDegree: "Cử nhân Kỹ thuật Máy tính",
      eduBio: "Sinh viên Cử nhân Kỹ thuật Máy tính tại UIT.",
      interestsHeading: "Sở thích & Quan tâm",
      gamesTitle: "Trò chơi điện tử",
      gamesDesc: "Thích các tựa game chiến thuật và giải trí phổ biến sau giờ học.",
      gameLq: "Liên Quân Mobile",
      projectsTitle: "Dự án",
      catAi: "Quy trình AI",
      catFpga: "FPGA · DE2",
      catStm: "Hệ thống nhúng · STM32",
      inspectCta: "Xem chi tiết →",
      projDesc: "Bộ Agent Skills điều phối & review code đa mô hình AI cho Google Antigravity và Claude Code.",
      snakeDesc:
        "Game rắn săn mồi bằng Verilog HDL hiển thị VGA 640×480 thời gian thực, 4 mức độ khó và LED 7 đoạn trên kit Altera DE2.",
      stmDesc:
        'Game né cầu lửa chạy bare-metal trên kit STM32F429I-Discovery, dùng cảm biến L3GD20, màn hình TFT 2.4" (LTDC/SDRAM) và log UART1.',
      modalHighlights: "Điểm nổi bật",
      modalGithubNote: "Mã nguồn & tài liệu chi tiết",
      modalViewGithub: "Xem mã nguồn trên GitHub",
      expandLabel: "Phóng to ↗",
      backToTop: "Lên đầu trang ↑",
      ranks: {
        lol: "Liên Minh Huyền Thoại — Lục Bảo (10/2023)",
        tft: "Đấu Trường Chân Lý (TFT) — Top 800 BXH Máy chủ VN (09/2024)",
        lq: "Liên Quân Mobile — Chiến Thần (12/2025) · Top Chiến Lực Server — Marja (02/2026)"
      }
    }
  };

  const skillKeys = [
    "codex-review",
    "claude-codex-review",
    "gemini-claude-codex",
    "claude-anti",
    "claude",
    "codex",
    "claude-codex",
    "max-optimize",
    "skill-update",
    "agy-review"
  ];
  const skillMeta = (k) => ({
    src: `assets/skill-${k}.svg`,
    w: 940,
    h: k === "gemini-claude-codex" || k === "claude-anti" ? 232 : 132
  });

  const projectsData = {
    "ai-review-skills": {
      cat: "ai",
      title: "ai-review-skills",
      github: "https://github.com/hothiennhan021/ai-review-skills",
      tags: ["Google Antigravity", "Claude Code", "Gemini", "Claude", "Codex"],
      en: {
        category: "AI Workflows",
        summary:
          "Custom Agent Skills for Google Antigravity and Claude Code combining Gemini, Claude, and Codex with strict read-only reviewers, clear role boundaries, and unattended execution.",
        visualHeading: "Skill Workflows",
        highlights: [
          "10 modular skills covering cascading perfection loops, solo Claude delegation, Claude-planned Codex builds, Gemini-directed Codex execution, and tri-model overnight pipelines.",
          "Strict read-only reviewer roles with anti-spam and convergence guardrails.",
          "Compact Markdown handoffs between architect, reviewer, and implementer."
        ]
      },
      vi: {
        category: "Quy trình AI",
        summary:
          "Bộ Agent Skills tùy biến cho Google Antigravity và Claude Code, phối hợp Gemini, Claude và Codex với cơ chế reviewer chỉ đọc, phân vai rõ ràng và hỗ trợ chạy tự động.",
        visualHeading: "Sơ đồ từng Skill",
        highlights: [
          "10 skill chuyên biệt: từ vòng lặp tối ưu tuyệt đối phân cấp model, gọi Claude trọn gói, Claude lập kế hoạch cho Codex đến pipeline 3 mô hình chạy xuyên đêm.",
          "Cơ chế reviewer chỉ đọc nghiêm ngặt, chống lặp vô ích và đảm bảo hội tụ.",
          "Trao đổi ngắn gọn qua báo cáo Markdown giữa các vai trò thiết kế, review và thực thi."
        ]
      },
      type: "skills"
    },
    "fpga-de2-snake-vga": {
      cat: "fpga",
      title: "de2-snake-vga",
      github: "https://github.com/hothiennhan021/de2-snake-vga",
      tags: ["Verilog HDL", "Altera DE2", "VGA 640×480", "5-State FSM", "16-bit LFSR", "PS/2"],
      en: {
        category: "FPGA · DE2",
        summary:
          "Hardware implementation of the classic Snake game written in Verilog HDL on the Altera DE2 (Cyclone II), driving a real-time 640×480 @ 60 Hz VGA display with on-board 7-segment and LED telemetry.",
        visualHeading: "Hardware & Game Screens",
        highlights: [
          "Custom 25 MHz VGA timing controller rendering a 40×30 tile grid with a 26×26 playable arena.",
          "5-state game FSM (MENU, PLAYING, PAUSE, GAME_OVER, WIN) with 4 difficulty levels and progressive traps.",
          "Dynamic speed scaling (5 Hz → 25 Hz), 16-bit LFSR food spawning, Big Apple bonus, plus PS/2 Shield & Slow-Mo."
        ],
        photoLabels: ["Altera DE2 Kit", "Start Menu", "Gameplay (Level 4)", "Victory Screen"]
      },
      vi: {
        category: "FPGA · DE2",
        summary:
          "Thiết kế phần cứng game Rắn săn mồi bằng Verilog HDL trên kit Altera DE2 (Cyclone II), xuất màn hình VGA 640×480 @ 60 Hz thời gian thực kèm hiển thị điểm số trên LED 7 đoạn và LED đỏ.",
        visualHeading: "Giao diện & Phần cứng",
        highlights: [
          "Bộ điều khiển VGA 25 MHz tự viết, dựng lưới 40×30 ô với vùng chơi 26×26 mượt mà ở 60 Hz.",
          "Máy trạng thái 5 trạng thái (MENU, PLAYING, PAUSE, GAME_OVER, WIN) kèm 4 mức độ khó và bẫy tĩnh.",
          "Tăng tốc động theo điểm số (5 Hz → 25 Hz), sinh mồi bằng LFSR 16-bit, Táo lớn (+3) và kỹ năng Khiên / Làm chậm qua bàn phím PS/2."
        ],
        photoLabels: ["Kit Altera DE2", "Màn hình chờ", "Màn chơi (Mức 4)", "Màn hình thắng"]
      },
      type: "photos",
      photos: [
        ["snake-de2-kit.jpg", "Altera DE2 Development Board — Live Hardware Demo", 1920, 1440],
        ["snake-menu.jpg", "DE2 Snake — Start Menu", 1920, 1440],
        ["snake-level4.jpg", "DE2 Snake — Level 4 Gameplay", 1920, 1440],
        ["snake-win.jpg", "DE2 Snake — Victory Screen", 1920, 1440]
      ]
    },
    "stm32-gyro-dodge": {
      cat: "embedded",
      title: "stm32-gyro-dodge",
      github: "https://github.com/hothiennhan021/stm32-gyro-dodge",
      tags: ["STM32F429", "C (Bare-metal)", "L3GD20 Gyro", "LTDC / SDRAM", "UART1"],
      en: {
        category: "Embedded · STM32",
        summary:
          'Bare-metal survival dodging game on the STM32F429I-Discovery board. Tilt the board to dodge incoming fireballs via the L3GD20 gyroscope, rendered on the 2.4" TFT LCD with UART1 telemetry.',
        visualHeading: "Game Screens",
        highlights: [
          "Real-time tilt control driven by the onboard L3GD20 MEMS gyroscope.",
          'Smooth 240×320 rendering on the 2.4" TFT LCD backed by LTDC and 64 Mbit external SDRAM.',
          "Shield/dash cooldown feedback via onboard LEDs plus live 115200 baud UART1 score & gyro logging."
        ],
        photoLabels: ["Start Screen", "Shield Active", "Gameplay"]
      },
      vi: {
        category: "Hệ thống nhúng · STM32",
        summary:
          'Game né cầu lửa chạy bare-metal trên kit STM32F429I-Discovery: nghiêng board để điều khiển qua cảm biến con quay L3GD20, hiển thị trên màn hình TFT 2.4" và gửi log điểm qua UART1.',
        visualHeading: "Giao diện game thực tế",
        highlights: [
          "Điều khiển bằng thao tác nghiêng kit nhờ cảm biến con quay hồi chuyển L3GD20 tích hợp.",
          'Hiển thị mượt 240×320 trên màn hình TFT 2.4" qua LTDC và bộ nhớ đệm SDRAM 64 Mbit.',
          "Báo trạng thái khiên/hồi chiêu bằng LED trên board và xuất log điểm số + góc nghiêng qua UART1 (115200 baud)."
        ],
        photoLabels: ["Màn hình chờ", "Kích hoạt Khiên", "Chơi thực tế"]
      },
      type: "photos",
      photos: [
        ["stm32-start.jpg", "STM32 Gyro Dodge — Start Screen", 637, 742],
        ["stm32-shield.jpg", "STM32 Gyro Dodge — Shield Active", 633, 777],
        ["stm32-gameplay.jpg", "STM32 Gyro Dodge — Gameplay", 610, 811]
      ]
    }
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  let lang = "en";
  let activeGame = null;
  let activeSkill = "codex-review";
  let activeProject = null;
  let lbOpen = false;
  let i18nNodes = [];
  let shellEls = [];
  let modalEl, modalPanel, modalBody, lbEl, lbImg, scheduleMeasure;

  const dlg = { modal: { t: 0, fn: null, tr: null }, lb: { t: 0, fn: null, tr: null } };
  const warmed = new Set();
  const rmq = window.matchMedia("(prefers-reduced-motion: reduce)");

  function warmUrl(src) {
    if (!src || warmed.has(src) || (navigator.connection && navigator.connection.saveData)) return;
    warmed.add(src);
    const img = new Image();
    img.decoding = "async";
    img.src = src;
    if (img.decode) img.decode().catch(() => {});
  }

  function warmSkills() {
    (window.requestIdleCallback || ((cb) => setTimeout(cb, 80)))(() => {
      skillKeys.forEach((k) => warmUrl(skillMeta(k).src));
    });
  }

  function syncLock() {
    const open = Boolean(activeProject || lbOpen);
    for (let i = 0; i < shellEls.length; i++) shellEls[i].inert = open;
    if (modalEl) modalEl.inert = !activeProject || lbOpen;
    if (lbEl) lbEl.inert = !lbOpen;

    if (open) {
      if (document.body.style.overflow !== "hidden") {
        if (!(window.CSS && CSS.supports && CSS.supports("scrollbar-gutter: stable"))) {
          const sb = window.innerWidth - document.documentElement.clientWidth;
          if (sb > 0) document.body.style.paddingRight = sb + "px";
        }
        document.body.style.overflow = "hidden";
      }
    } else if (modalEl.classList.contains("hidden") && lbEl.classList.contains("hidden")) {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    }
  }

  function renderModal() {
    if (!activeProject) return;
    const proj = projectsData[activeProject];
    const copy = proj[lang];

    $("modal-category").textContent = copy.category;
    modalPanel.setAttribute("data-cat", proj.cat);
    $("modal-title").textContent = proj.title;
    $("modal-summary").textContent = copy.summary;
    $("modal-visual-heading").textContent = copy.visualHeading;
    $("modal-github-link").href = proj.github;
    $("modal-highlights").innerHTML = copy.highlights.map((h) => `<li>${esc(h)}</li>`).join("");
    $("modal-tags").innerHTML = proj.tags.map((t) => `<span class="meta-pill">${esc(t)}</span>`).join("");

    const visuals = $("modal-visuals");
    if (proj.type === "skills") {
      const curKey = skillKeys.includes(activeSkill) ? activeSkill : "codex-review";
      const cur = skillMeta(curKey);
      const pills = skillKeys
        .map((k) => `<button type="button" class="tag-soft tag-interactive${k === curKey ? " revealed" : ""}" data-skill="${k}" aria-pressed="${k === curKey}">${k}</button>`)
        .join("");
      visuals.innerHTML = `<div class="skills-explorer"><div class="explorer-head"><div class="tag-list">${pills}</div><button type="button" class="diagram-zoom-btn" data-action="expand-skill">${esc(i18n[lang].expandLabel)}</button></div><button type="button" class="diagram-frame" data-action="expand-skill" aria-label="Expand skill workflow"><img id="skill-diagram-img" src="${cur.src}" alt="${curKey} workflow" width="${cur.w}" height="${cur.h}" decoding="async" /></button></div>`;
    } else {
      visuals.innerHTML = `<div class="photo-gallery">${proj.photos
        .map(([f, alt, w, h], i) => `<button type="button" class="photo-tile" data-photo-idx="${i}"><img src="assets/${esc(f)}" alt="${esc(alt)}" width="${w}" height="${h}" decoding="async" /><span class="photo-label">${esc(copy.photoLabels[i])}</span></button>`)
        .join("")}</div>`;
    }
  }

  function resetDlg(el, st) {
    if (st.t) { clearTimeout(st.t); st.t = 0; }
    if (st.fn) { el.removeEventListener("animationend", st.fn); st.fn = null; }
  }

  function openDlg(el, closeId, st, tr) {
    resetDlg(el, st);
    st.tr = tr || document.activeElement;
    el.classList.remove("is-closing", "hidden");
    syncLock();
    $(closeId).focus({ preventScroll: true });
  }

  function closeDlg(el, st, doneCb) {
    if (!el || el.classList.contains("hidden") || el.classList.contains("is-closing")) return;
    resetDlg(el, st);
    syncLock();

    const tr = st.tr;
    st.tr = null;
    if (tr && tr.isConnected && tr.focus && !tr.closest("[inert], .hidden, .is-closing")) {
      tr.focus({ preventScroll: true });
    }

    const finish = () => {
      resetDlg(el, st);
      el.classList.remove("is-closing");
      el.classList.add("hidden");
      if (doneCb) doneCb();
      syncLock();
    };

    if (rmq.matches) finish();
    else {
      el.classList.add("is-closing");
      st.fn = (e) => { if (e.target === el) finish(); };
      el.addEventListener("animationend", st.fn);
      st.t = window.setTimeout(finish, 220);
    }
  }

  function openModal(id, tr) {
    const proj = projectsData[id];
    if (!proj) return;
    activeProject = id;
    if (proj.type === "skills") warmSkills();
    renderModal();
    openDlg(modalEl, "modal-close-btn", dlg.modal, tr);
    modalBody.scrollTop = 0;
  }

  function closeModal() {
    if (!activeProject) return;
    activeProject = null;
    closeDlg(modalEl, dlg.modal);
  }

  function openLb(src, alt, tr) {
    lbOpen = true;
    if (lbImg.getAttribute("src") !== src) {
      lbImg.removeAttribute("src");
      lbImg.src = src;
    }
    lbImg.alt = alt || "";
    openDlg(lbEl, "lightbox-close-btn", dlg.lb, tr);
  }

  function closeLb() {
    if (!lbOpen) return;
    lbOpen = false;
    closeDlg(lbEl, dlg.lb, () => {
      if (!lbOpen) lbImg.removeAttribute("src");
    });
  }

  const setToggleState = (el, cls, attr, on) => {
    el.classList.toggle(cls, on);
    el.setAttribute(attr, String(on));
  };

  function selectSkill(key, btn) {
    if (!skillKeys.includes(key)) return;
    activeSkill = key;
    const box = btn.closest(".skills-explorer");
    if (box) box.querySelectorAll("[data-skill]").forEach((b) => setToggleState(b, "revealed", "aria-pressed", b === btn));
    const img = $("skill-diagram-img");
    const cur = skillMeta(key);
    if (img && img.getAttribute("src") !== cur.src) {
      img.src = cur.src;
      img.width = cur.w;
      img.height = cur.h;
      img.alt = key + " workflow";
    }
  }

  function toggleGame(key, btn) {
    const box = $("game-detail");
    const btns = btn.closest(".interest-card").querySelectorAll("[data-game]");
    activeGame = activeGame === key ? null : key;
    box.classList.toggle("hidden", !activeGame);
    if (activeGame) box.textContent = i18n[lang].ranks[key];
    btns.forEach((b) => setToggleState(b, "revealed", "aria-expanded", Boolean(activeGame && b === btn)));
    if (scheduleMeasure) scheduleMeasure();
  }

  function setLang(next) {
    if (!i18n[next] || next === lang) return;
    lang = next;
    document.documentElement.lang = next;
    const dict = i18n[next];
    for (let i = 0; i < i18nNodes.length; i++) {
      const k = i18nNodes[i].getAttribute("data-i18n");
      if (dict[k]) i18nNodes[i].textContent = dict[k];
    }
    if (activeGame) $("game-detail").textContent = dict.ranks[activeGame];
    if (activeProject) renderModal();

    const isEn = next === "en";
    setToggleState($("btn-en"), "active", "aria-pressed", isEn);
    setToggleState($("btn-vi"), "active", "aria-pressed", !isEn);
    if (scheduleMeasure) scheduleMeasure();
  }

  function bindBackdrop(el, closeFn) {
    let armed = false;
    el.addEventListener("pointerdown", (e) => { armed = e.button === 0 && e.target === el; });
    el.addEventListener("pointerup", (e) => { if (e.target !== el) armed = false; });
    el.addEventListener("pointercancel", () => { armed = false; });
    el.addEventListener("click", (e) => {
      if (armed && e.target === el) closeFn();
      armed = false;
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lbOpen) { e.preventDefault(); closeLb(); }
      else if (activeProject) { e.preventDefault(); closeModal(); }
      return;
    }
    if (e.key !== "Tab" || (!lbOpen && !activeProject)) return;
    const dialog = lbOpen ? lbEl : modalEl;
    const list = Array.from(
      dialog.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
    ).filter((n) => !n.closest(".hidden, [inert]"));
    if (!list.length) return;

    const first = list[0];
    const last = list[list.length - 1];
    const cur = document.activeElement;
    if (first === last || !dialog.contains(cur)) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
    } else if (e.shiftKey && cur === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && cur === last) {
      e.preventDefault();
      first.focus();
    }
  });

  function initUI() {
    document.addEventListener("click", (e) => {
      const t = e.target;
      const langBtn = t.closest("[data-lang]");
      if (langBtn) return setLang(langBtn.getAttribute("data-lang"));
      const gameBtn = t.closest("[data-game]");
      if (gameBtn) return toggleGame(gameBtn.getAttribute("data-game"), gameBtn);
      const card = t.closest(".project-card[data-project-id]");
      if (card) return openModal(card.getAttribute("data-project-id"), card);
      const skillBtn = t.closest("[data-skill]");
      if (skillBtn) return selectSkill(skillBtn.getAttribute("data-skill"), skillBtn);
      const expBtn = t.closest('[data-action="expand-skill"]');
      if (expBtn) return openLb(skillMeta(activeSkill).src, activeSkill + " workflow", expBtn);
      const tile = t.closest("[data-photo-idx]");
      if (tile && activeProject) {
        const p = projectsData[activeProject].photos[Number(tile.getAttribute("data-photo-idx"))];
        if (p) openLb("assets/" + p[0], p[1], tile);
      }
    });

    $("modal-close-btn").addEventListener("click", closeModal);
    $("lightbox-close-btn").addEventListener("click", closeLb);
    bindBackdrop(modalEl, closeModal);
    bindBackdrop(lbEl, closeLb);

    document.querySelectorAll(".project-card[data-project-id]").forEach((card) => {
      let done = false;
      const warm = () => {
        if (done) return;
        done = true;
        const proj = projectsData[card.getAttribute("data-project-id")];
        if (!proj) return;
        if (proj.type === "photos") proj.photos.forEach((p) => warmUrl("assets/" + p[0]));
        else { warmUrl(skillMeta(activeSkill).src); warmSkills(); }
      };
      card.addEventListener("pointerenter", warm, { passive: true, once: true });
      card.addEventListener("focusin", warm, { passive: true, once: true });
    });
  }

  function initScroll() {
    const bar = $("scroll-progress");
    const sections = Array.from(document.querySelectorAll("main > section[id]"));
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    let maxScroll = 1;
    let lastDocH = -1;
    let lastWinH = window.innerHeight || 800;
    let offsets = [];
    let activeId = "";
    let scrollQ = false;
    let measureQ = false;

    const render = () => {
      scrollQ = false;
      const y = window.scrollY;
      const r = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      bar.style.transform = `scaleX(${r.toFixed(4)})`;

      let curId = "home";
      if (maxScroll <= 0 || y <= 4) {
        curId = "home";
      } else if (offsets.length && y >= maxScroll - 2) {
        curId = offsets[offsets.length - 1].id;
      } else {
        const line = y + 160 + r * r * r * Math.max(0, lastWinH * 0.75 - 160);
        for (let i = 0; i < offsets.length; i++) {
          if (line >= offsets[i].top) curId = offsets[i].id;
        }
      }

      if (curId !== activeId) {
        activeId = curId;
        for (let i = 0; i < navLinks.length; i++) {
          navLinks[i].classList.toggle("active", navLinks[i].getAttribute("href") === "#" + curId);
        }
      }
    };

    const measure = () => {
      measureQ = false;
      lastDocH = document.documentElement.scrollHeight;
      lastWinH = window.innerHeight;
      const y = window.scrollY;
      maxScroll = Math.max(0, lastDocH - lastWinH);
      offsets = sections.map((s) => ({ id: s.id, top: s.getBoundingClientRect().top + y }));
      render();
    };

    scheduleMeasure = () => {
      if (!measureQ) { measureQ = true; requestAnimationFrame(measure); }
    };

    window.addEventListener("scroll", () => {
      if (!scrollQ) { scrollQ = true; requestAnimationFrame(render); }
    }, { passive: true });
    window.addEventListener("resize", scheduleMeasure, { passive: true });

    if ("ResizeObserver" in window) {
      new ResizeObserver(() => {
        if (!measureQ && (document.documentElement.scrollHeight !== lastDocH || window.innerHeight !== lastWinH)) {
          scheduleMeasure();
        }
      }).observe(document.body);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleMeasure).catch(() => {});
    }
    scheduleMeasure();

    const reveals = Array.from(document.querySelectorAll(".reveal"));
    const settleAll = () => reveals.forEach((el) => el.classList.add("is-visible", "is-settled"));

    if ("IntersectionObserver" in window && !rmq.matches) {
      const io = new IntersectionObserver((entries) => {
        for (let i = 0; i < entries.length; i++) {
          if (!entries[i].isIntersecting) continue;
          const el = entries[i].target;
          el.classList.add("is-visible");
          io.unobserve(el);
          let t = 0;
          const settle = (ev) => {
            if (ev && (ev.target !== el || ev.propertyName !== "opacity")) return;
            el.removeEventListener("transitionend", settle);
            if (t) clearTimeout(t);
            el.classList.add("is-settled");
          };
          el.addEventListener("transitionend", settle);
          t = window.setTimeout(() => settle(), 950);
        }
      }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
      reveals.forEach((el) => io.observe(el));
      rmq.addEventListener("change", (e) => {
        if (e.matches) { io.disconnect(); settleAll(); }
      });
    } else {
      settleAll();
    }
  }

  function initGlow() {
    const glow = $("ambient-glow");
    if (!glow || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let tx = window.innerWidth * 0.5;
    let ty = window.innerHeight * 0.2;
    let q = false;
    window.addEventListener("pointermove", (e) => {
      if (activeProject || lbOpen || rmq.matches) return;
      tx = e.clientX;
      ty = e.clientY;
      if (!q) {
        q = true;
        requestAnimationFrame(() => {
          q = false;
          glow.style.transform = `translate3d(${(tx - 420).toFixed(1)}px, ${(ty - 420).toFixed(1)}px, 0)`;
        });
      }
    }, { passive: true });
  }

  window.addEventListener("DOMContentLoaded", () => {
    i18nNodes = document.querySelectorAll("[data-i18n]");
    shellEls = ["header.nav-bar", "main", "footer.site-footer"].map((s) => document.querySelector(s)).filter(Boolean);
    modalEl = $("project-modal");
    modalPanel = modalEl.querySelector(".modal-panel");
    modalBody = $("modal-body");
    lbEl = $("lightbox");
    lbImg = $("lightbox-img");
    initUI();
    initScroll();
    initGlow();
  });
})();
