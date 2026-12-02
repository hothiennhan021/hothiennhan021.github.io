const i18n = {
  en: {
    navHome: "Home",
    navAbout: "About",
    navProjects: "Projects",
    btnProjects: "View Projects",
    btnAbout: "About Me",
    btnDownloadCv: "Download CV",
    infoLocLabel: "Location",
    infoUniLabel: "University",
    infoLinksLabel: "Connect",
    aboutTitle: "About Me",
    eduHeading: "Education",
    eduDegree: "Bachelor's Degree in Computer Engineering",
    eduBio: "Undergraduate in Computer Engineering at UIT.",
    interestsHeading: "Interests",
    aiTitle: "Emerging Tech & Tools",
    aiDesc: "Exploring interesting new tools and modern workflows.",
    gamesTitle: "Video Games",
    gamesDesc: "Enjoying popular competitive and strategy games in my free time.",
    gameLq: "Arena of Valor (AoV)",
    projectsTitle: "Projects",
    projFeaturedLabel: "Featured Repository",
    projSubtitle: "Multi-model AI Code Review & Orchestration Skills",
    projViewRepo: "View on GitHub",
    projDesc:
      "A collection of custom Agent Skills for Google Antigravity and Claude Code that orchestrate multiple models (Gemini, Claude, and Codex) with strict read-only reviewers, clear role boundaries, anti-spam guardrails, and unattended overnight execution.",
    projSkillsLabel: "Included Skills",
    projSkillsHint: "Select a skill to inspect workflow",
    projDiagramLabel: "Workflow Architecture",
    projDiagramZoom: "View full size ↗",
    projDiagramCaption:
      "Visual overview of how Gemini, Claude, and Codex collaborate across the 5 autonomous review pipelines. Click to inspect clearly.",
    backToTop: "Back to top ↑",
    ranks: {
      lol: "League of Legends — Emerald (10/2023)",
      tft: "Teamfight Tactics — Top 800 Ladder, VN Server (09/2024)",
      lq: "Arena of Valor — Warlord (12/2025) · Server's Best Marja (02/2026)"
    },
    skills: {
      "codex-review": {
        platform: "Antigravity",
        desc: "Runs read-only Codex review in a hands-off autonomous fix loop until all valid issues are resolved and approved."
      },
      "claude-codex-review": {
        platform: "Antigravity",
        desc: "3-phase dual-reviewer pipeline: Claude initial review → Codex strict review-fix loop → Claude final sign-off."
      },
      "gemini-claude-codex": {
        platform: "Antigravity",
        desc: "Tri-model overnight pipeline: Claude as Chief Architect, Codex as read-only scout & reviewer, and Gemini as strict implementer."
      },
      "claude-anti": {
        platform: "Antigravity",
        desc: "Dual-model Claude ↔ Gemini architecture, implementation, rebuttal, and review loop without requiring Codex."
      },
      "agy-review": {
        platform: "Claude Code",
        desc: "Invokes Antigravity CLI as a read-only external reviewer inside Claude Code with anti-spam and convergence guardrails."
      }
    }
  },
  vi: {
    navHome: "Trang chủ",
    navAbout: "Giới thiệu",
    navProjects: "Dự án",
    btnProjects: "Xem Dự án",
    btnAbout: "Về bản thân",
    btnDownloadCv: "Tải CV",
    infoLocLabel: "Khu vực",
    infoUniLabel: "Trường học",
    infoLinksLabel: "Kết nối",
    aboutTitle: "Về bản thân",
    eduHeading: "Học vấn",
    eduDegree: "Cử nhân Kỹ thuật Máy tính",
    eduBio: "Sinh viên Cử nhân Kỹ thuật Máy tính tại UIT.",
    interestsHeading: "Sở thích & Quan tâm",
    aiTitle: "Công nghệ & Công cụ mới",
    aiDesc: "Hứng thú tìm hiểu và trải nghiệm các công nghệ, công cụ mới mẻ.",
    gamesTitle: "Trò chơi điện tử",
    gamesDesc: "Thích các tựa game chiến thuật và giải trí phổ biến sau giờ học.",
    gameLq: "Liên Quân Mobile",
    projectsTitle: "Dự án",
    projFeaturedLabel: "Repository tiêu biểu",
    projSubtitle: "Bộ Agent Skills điều phối & review code đa mô hình AI",
    projViewRepo: "Xem trên GitHub",
    projDesc:
      "Bộ Agent Skills tùy biến cho Google Antigravity và Claude Code, kết hợp đa mô hình (Gemini, Claude và Codex) với cơ chế reviewer chỉ đọc nghiêm ngặt, phân vai rõ ràng, chống lặp vô ích và hỗ trợ chạy tự động xuyên đêm.",
    projSkillsLabel: "Các Skill nổi bật",
    projSkillsHint: "Chọn một skill để xem luồng hoạt động",
    projDiagramLabel: "Sơ đồ luồng hoạt động",
    projDiagramZoom: "Xem phóng to ↗",
    projDiagramCaption:
      "Minh họa cách Gemini, Claude và Codex phối hợp qua 5 quy trình review tự động. Bấm vào hình để phóng to rõ nét.",
    backToTop: "Lên đầu trang ↑",
    ranks: {
      lol: "Liên Minh Huyền Thoại — Lục Bảo (10/2023)",
      tft: "Đấu Trường Chân Lý (TFT) — Top 800 BXH Máy chủ VN (09/2024)",
      lq: "Liên Quân Mobile — Chiến Thần (12/2025) · Top Chiến Lực Server — Marja (02/2026)"
    },
    skills: {
      "codex-review": {
        platform: "Antigravity",
        desc: "Chạy Codex review ở chế độ chỉ đọc theo vòng lặp tự động sửa lỗi cho tới khi không còn vấn đề tồn đọng."
      },
      "claude-codex-review": {
        platform: "Antigravity",
        desc: "Quy trình 3 giai đoạn: Claude rà soát ban đầu → Codex review & sửa liên tục → Claude kiểm tra chốt cuối."
      },
      "gemini-claude-codex": {
        platform: "Antigravity",
        desc: "Pipeline 3 mô hình chạy xuyên đêm: Claude kiến trúc trưởng, Codex tóm tắt & review chỉ đọc, Gemini thực thi chính xác."
      },
      "claude-anti": {
        platform: "Antigravity",
        desc: "Quy trình phối hợp Claude ↔ Gemini (thiết kế, phản biện, chốt phương án và sửa lỗi) không cần tới Codex."
      },
      "agy-review": {
        platform: "Claude Code",
        desc: "Gọi Antigravity CLI làm reviewer độc lập chỉ đọc ngay trong Claude Code kèm cơ chế chống spam và hội tụ."
      }
    }
  }
};

let currentLang = "en";
let activeGame = null;
let activeSkill = "codex-review";

function setTheme(themeName) {
  document.documentElement.setAttribute("data-theme", themeName);
  document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-theme-btn") === themeName);
  });
  try {
    localStorage.setItem("portfolio-theme", themeName);
  } catch (_) {}
}

function renderSkillDetail() {
  const box = document.getElementById("skill-detail");
  if (!box) return;
  const info = i18n[currentLang].skills[activeSkill];
  if (!info) return;
  box.innerHTML = `<span class="skill-detail-meta">${info.platform}</span> ${info.desc}`;
}

function selectSkill(skillKey, btnEl) {
  activeSkill = skillKey;
  const explorer = btnEl.closest(".skills-explorer");
  if (explorer) {
    explorer.querySelectorAll(".tag-interactive").forEach((b) => b.classList.remove("revealed"));
  }
  btnEl.classList.add("revealed");
  renderSkillDetail();
}

function toggleGame(gameKey, btnEl) {
  const box = document.getElementById("game-detail");
  const card = btnEl.closest(".interest-card");
  const allBtns = card ? card.querySelectorAll(".tag-interactive") : [];

  if (activeGame === gameKey) {
    activeGame = null;
    box.classList.add("hidden");
    allBtns.forEach((b) => b.classList.remove("revealed"));
    return;
  }

  activeGame = gameKey;
  allBtns.forEach((b) => b.classList.remove("revealed"));
  btnEl.classList.add("revealed");
  box.textContent = i18n[currentLang].ranks[gameKey];
  box.classList.remove("hidden");
}

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (i18n[lang][key]) {
      el.textContent = i18n[lang][key];
    }
  });

  if (activeGame) {
    document.getElementById("game-detail").textContent = i18n[lang].ranks[activeGame];
  }

  renderSkillDetail();

  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-vi").classList.toggle("active", lang === "vi");
}

// Scroll progress bar + active nav link highlight
function initScrollExperience() {
  const progressBar = document.getElementById("scroll-progress");
  const sections = document.querySelectorAll("main > section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const updateScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (progressBar) progressBar.style.width = pct + "%";

    let currentId = "home";
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 180) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
    });
  };

  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  // Reveal elements smoothly as they enter viewport
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }
}

// Subtle pointer ambient glow (desktop only)
function initAmbientGlow() {
  const glow = document.getElementById("ambient-glow");
  if (!glow || window.matchMedia("(pointer: coarse)").matches) return;

  window.addEventListener(
    "pointermove",
    (e) => {
      glow.style.setProperty("--mx", e.clientX + "px");
      glow.style.setProperty("--my", e.clientY + "px");
    },
    { passive: true }
  );
}

function openLightbox(src, alt) {
  const modal = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  if (!modal || !img) return;
  img.src = src;
  img.alt = alt || "";
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeLightbox(event) {
  if (event && event.target !== event.currentTarget) return;
  const modal = document.getElementById("lightbox");
  if (!modal) return;
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

window.addEventListener("DOMContentLoaded", () => {
  try {
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme && ["sage", "ocean", "amber", "rose"].includes(savedTheme)) {
      setTheme(savedTheme);
    }
  } catch (_) {}

  renderSkillDetail();
  initScrollExperience();
  initAmbientGlow();
});
