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
    projDesc: "Multi-model AI code review & orchestration skills for Google Antigravity and Claude Code.",
    projDiagramZoom: "Expand ↗",
    stmDesc:
      'Bare-metal dodging game on STM32F429I-Discovery using onboard L3GD20 gyroscope, 2.4" TFT LCD (LTDC/SDRAM), and UART1 telemetry.',
    stmImg1: "Start Screen",
    stmImg2: "Shield Active",
    stmImg3: "Gameplay",
    stmImg4: "UART1 Log",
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
    projDesc: "Bộ Agent Skills điều phối & review code đa mô hình AI cho Google Antigravity và Claude Code.",
    projDiagramZoom: "Phóng to ↗",
    stmDesc:
      'Game né cầu lửa chạy bare-metal trên kit STM32F429I-Discovery, dùng cảm biến L3GD20, màn hình TFT 2.4" (LTDC/SDRAM) và log UART1.',
    stmImg1: "Màn hình chờ",
    stmImg2: "Kích hoạt Khiên",
    stmImg3: "Chơi thực tế",
    stmImg4: "Log UART1",
    backToTop: "Lên đầu trang ↑",
    ranks: {
      lol: "Liên Minh Huyền Thoại — Lục Bảo (10/2023)",
      tft: "Đấu Trường Chân Lý (TFT) — Top 800 BXH Máy chủ VN (09/2024)",
      lq: "Liên Quân Mobile — Chiến Thần (12/2025) · Top Chiến Lực Server — Marja (02/2026)"
    }
  }
};

const skillImages = {
  "codex-review": "assets/skill-codex-review.svg",
  "claude-codex-review": "assets/skill-claude-codex-review.svg",
  "gemini-claude-codex": "assets/skill-gemini-claude-codex.svg",
  "claude-anti": "assets/skill-claude-anti.svg",
  "agy-review": "assets/skill-agy-review.svg"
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

function renderSkillDiagram() {
  const img = document.getElementById("skill-diagram-img");
  if (!img) return;
  img.src = skillImages[activeSkill] || skillImages["codex-review"];
  img.alt = activeSkill + " workflow";
}

function selectSkill(skillKey, btnEl) {
  activeSkill = skillKey;
  const explorer = btnEl.closest(".skills-explorer");
  if (explorer) {
    explorer.querySelectorAll(".tag-interactive").forEach((b) => b.classList.remove("revealed"));
  }
  btnEl.classList.add("revealed");
  renderSkillDiagram();
}

function openCurrentSkillLightbox() {
  openLightbox(skillImages[activeSkill] || skillImages["codex-review"], activeSkill + " workflow");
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

  renderSkillDiagram();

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

  renderSkillDiagram();
  initScrollExperience();
  initAmbientGlow();
});
