const i18n = {
  en: {
    navHome: "Home",
    navAbout: "About",
    btnAbout: "About Me",
    btnDownloadCv: "Download CV",
    infoLocLabel: "Location",
    infoUniLabel: "University",
    infoLinksLabel: "Connect",
    backHome: "Back to Home",
    aboutTitle: "About Me",
    eduHeading: "Education",
    eduDegree: "Bachelor's Degree in Computer Engineering",
    eduBio: "Undergraduate in Computer Engineering at UIT.",
    interestsHeading: "Interests",
    gamesTitle: "Video Games",
    gamesDesc: "Enjoying popular competitive and strategy games in my free time.",
    gameLq: "Arena of Valor (AoV)",
    aiTitle: "Emerging Tech & Tools",
    aiDesc: "Exploring interesting new tools and modern workflows.",
    ranks: {
      lol: "League of Legends — Emerald (10/2023)",
      tft: "Teamfight Tactics — Top 800 Ladder, VN Server (09/2024)",
      lq: "Arena of Valor — Warlord (12/2025) · Server's Best Marja (02/2026)"
    }
  },
  vi: {
    navHome: "Trang chủ",
    navAbout: "Giới thiệu",
    btnAbout: "Về bản thân",
    btnDownloadCv: "Tải CV",
    infoLocLabel: "Khu vực",
    infoUniLabel: "Trường học",
    infoLinksLabel: "Kết nối",
    backHome: "Quay lại Trang chủ",
    aboutTitle: "Về bản thân",
    eduHeading: "Học vấn",
    eduDegree: "Cử nhân Kỹ thuật Máy tính",
    eduBio: "Sinh viên Cử nhân Kỹ thuật Máy tính tại UIT.",
    interestsHeading: "Sở thích & Quan tâm",
    gamesTitle: "Trò chơi điện tử",
    gamesDesc: "Thích các tựa game chiến thuật và giải trí phổ biến sau giờ học.",
    gameLq: "Liên Quân Mobile",
    aiTitle: "Công nghệ & Công cụ mới",
    aiDesc: "Hứng thú tìm hiểu và trải nghiệm các công nghệ, công cụ mới mẻ.",
    ranks: {
      lol: "Liên Minh Huyền Thoại — Lục Bảo (10/2023)",
      tft: "Đấu Trường Chân Lý (TFT) — Top 800 BXH Máy chủ VN (09/2024)",
      lq: "Liên Quân Mobile — Chiến Thần (12/2025) · Top Chiến Lực Server — Marja (02/2026)"
    }
  }
};

let currentLang = "en";
let activeGame = null;

function navigateTo(page) {
  document.querySelectorAll(".page-view").forEach((view) => {
    view.classList.remove("active");
  });
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.remove("active");
  });

  const targetView = document.getElementById("page-" + page);
  const targetNav = document.getElementById("nav-" + page);
  if (targetView) targetView.classList.add("active");
  if (targetNav) targetNav.classList.add("active");

  window.scrollTo({ top: 0, behavior: "smooth" });
  if (history.replaceState) {
    history.replaceState(null, "", "#" + page);
  }
}

function toggleGame(gameKey, btnEl) {
  const box = document.getElementById("game-detail");
  const allBtns = document.querySelectorAll(".tag-interactive");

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

  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-vi").classList.toggle("active", lang === "vi");
}

window.addEventListener("DOMContentLoaded", () => {
  if (window.location.hash === "#about") {
    navigateTo("about");
  }
});

window.addEventListener("hashchange", () => {
  const hash = window.location.hash === "#about" ? "about" : "home";
  navigateTo(hash);
});
