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
      catNet: "Networked · .NET 8",
      catFpga: "FPGA · DE2",
      catStm: "Embedded · STM32",
      inspectCta: "View details & tech →",
      projDesc: "Multi-model AI code review & orchestration skills for Google Antigravity and Claude Code.",
      kyvuongDesc:
        "Multiplayer online & offline Chess desktop platform in C# (.NET 8) with authoritative TCP sockets, Elo matchmaking, dual SQL/JSON storage, and hybrid cloud/local analysis.",
      snakeDesc:
        "Verilog HDL Snake game with real-time 640×480 VGA display, 4 difficulty levels, and 7-segment telemetry on Altera DE2.",
      stmDesc:
        'Bare-metal dodging game on STM32F429I-Discovery using onboard L3GD20 gyroscope, 2.4" TFT LCD (LTDC/SDRAM), and UART1 telemetry.',
      modalHighlights: "Highlights",
      modalTech: "Technologies Used",
      modalGithubNote: "Source code & documentation",
      modalViewGithub: "View Repository on GitHub",
      expandLabel: "Expand ↗",
      backToTop: "Back to top ↑",
      ranks: {
        lol: "League of Legends — Emerald (10/2023)",
        tft: "Teamfight Tactics — Top 800 Ladder, VN Server (09/2024)",
        lq: "Arena of Valor — Warlord (12/2025) · Server's Best Marja (02/2026)"
      },
      tips: {
        agy: "Host agentic IDE & CLI executing modular SKILL.md workflows.",
        gemini: "Rank-3 worker executing delegated builds/tests, with Gemini Carbon re-analysis authority.",
        claude: "Rank-1 architect & chief judge (claude -p) locking specs, rulings, and read-only sign-offs.",
        codex: "Rank-2 read-only critic/auditor (and sole delegated writer in Claude+Codex or single-worker flows).",
        verilog: "Synthesizable synchronous RTL for game logic, VGA timing, and I/O.",
        de2: "Altera DE2 development board (50 MHz clock, VGA DAC, 7-seg LEDs).",
        cyclone2: "EP2C35F672C6 FPGA fabric executing parallel hardware logic.",
        ps2: "Hardware shift-register decoder for PS/2 keyboard controls & skills.",
        stm32: "180 MHz ARM Cortex-M4F MCU driving bare-metal game loop & LCD.",
        barec: "Direct HAL/register firmware in C with deterministic 20 ms frame timing.",
        l3gd20: "3-axis SPI5 MEMS gyroscope (±500 dps) with 4°/s deadzone filtering.",
        dotnet8: "6-project C# / .NET 8 solution separating domain logic, TCP transport, server, SQL data, and UI.",
        wpf: "WPF game board & engine analysis views paired with a WinForms auth, lobby, and friend client.",
        tcpsock: "Line-framed UTF-8 asynchronous TCP protocol with server-side move validation & SemaphoreSlim locks.",
        mssql: "Dual persistence: SQL Server online + zero-install local JSON offline store with BCrypt & Elo (K=32)."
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
      catNet: "Lập trình mạng · .NET 8",
      catFpga: "FPGA · DE2",
      catStm: "Hệ thống nhúng · STM32",
      inspectCta: "Xem chi tiết & công nghệ →",
      projDesc: "Bộ Agent Skills điều phối & review code đa mô hình AI cho Google Antigravity và Claude Code.",
      kyvuongDesc:
        "Nền tảng Cờ vua trực tuyến & Offline nhiều người chơi bằng C# (.NET 8) với TCP Socket Server, ghép trận Elo, kho dữ liệu kép SQL/JSON và phân tích ván đấu lai đám mây/cục bộ.",
      snakeDesc:
        "Game rắn săn mồi bằng Verilog HDL hiển thị VGA 640×480 thời gian thực, 4 mức độ khó và LED 7 đoạn trên kit Altera DE2.",
      stmDesc:
        'Game né cầu lửa chạy bare-metal trên kit STM32F429I-Discovery, dùng cảm biến L3GD20, màn hình TFT 2.4" (LTDC/SDRAM) và log UART1.',
      modalHighlights: "Điểm nổi bật",
      modalTech: "Công nghệ sử dụng",
      modalGithubNote: "Mã nguồn & tài liệu chi tiết",
      modalViewGithub: "Xem mã nguồn trên GitHub",
      expandLabel: "Phóng to ↗",
      backToTop: "Lên đầu trang ↑",
      ranks: {
        lol: "Liên Minh Huyền Thoại — Lục Bảo (10/2023)",
        tft: "Đấu Trường Chân Lý (TFT) — Top 800 BXH Máy chủ VN (09/2024)",
        lq: "Liên Quân Mobile — Chiến Thần (12/2025) · Top Chiến Lực Server — Marja (02/2026)"
      },
      tips: {
        agy: "IDE & CLI tác tử nạp quy trình SKILL.md và điều phối công cụ tự động.",
        gemini: "Worker Bậc 3 thực thi code/test được giao, kèm đặc quyền phân tích lại của Gemini Carbon.",
        claude: "Kiến trúc sư & Giám khảo Bậc 1 (claude -p) khóa đặc tả, phán quyết tranh chấp và nghiệm thu chỉ-đọc.",
        codex: "Kiểm toán viên chỉ-đọc Bậc 2 (và Worker thực thi khi đi cặp Claude+Codex hoặc gọi đơn).",
        verilog: "Ngôn ngữ mô tả phần cứng RTL tổng hợp toàn bộ logic game, VGA và I/O.",
        de2: "Kit phát triển Altera DE2 (xung 50 MHz, DAC VGA, LED 7 đoạn, nút nhấn).",
        cyclone2: "Chip FPGA EP2C35F672C6 chạy song song toàn bộ các khối mạch số.",
        ps2: "Mạch thanh ghi dịch giải mã tín hiệu bàn phím PS/2 và kỹ năng trong game.",
        stm32: "Vi điều khiển ARM Cortex-M4F 180 MHz chạy vòng lặp game và quét LCD.",
        barec: "Firmware C chạy trực tiếp trên HAL/thanh ghi với chu kỳ khung hình 20 ms.",
        l3gd20: "Con quay hồi chuyển 3 trục SPI5 (±500 dps) tích hợp lọc vùng chết 4°/s.",
        dotnet8: "Solution C# / .NET 8 gồm 6 project tách biệt engine cờ vua, mạng TCP, server, dữ liệu SQL và giao diện.",
        wpf: "Bàn cờ & cửa sổ phân tích WPF kết hợp sảnh chờ, xác thực OTP và bạn bè trên WinForms.",
        tcpsock: "Giao thức TCP bất đồng bộ đóng khung theo dòng UTF-8, kiểm tra nước đi hợp lệ tại Server.",
        mssql: "Lưu trữ kép: SQL Server trực tuyến + kho JSON Offline cục bộ không cần cài đặt, băm BCrypt & Elo (K=32)."
      }
    }
  };

  const skillKeys = [
    "orchestrator",
    "max-optimize",
    "gemini-claude-codex",
    "claude-anti",
    "claude-codex",
    "codex",
    "claude",
    "codex-review",
    "claude-codex-review",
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
      en: {
        category: "AI Workflows",
        summary:
          "Zero-loss token-optimized Agent Skills (v4) for Google Antigravity and Claude Code powered by an atomic 0-token PowerShell engine (ai-flow.ps1), enforcing the Claude > Codex > Gemini cascading hierarchy (+ Gemini Carbon re-analysis), v1 anti-drift presets, Clean-CWD static-prefix KV caching, and unattended overnight execution.",
        visualHeading: "Skill Workflows",
        highlights: [
          "Strict Claude > Codex > Gemini hierarchy across 11 modular skills: higher-ranked models architect, audit read-only, and rule on disputes while delegating code edits to the lowest-ranked model present (with Gemini Carbon re-analysis authority).",
          "Cuts SKILL.md token footprint by 69.0% per skill (~66% total across 11 skills vs. 10 in v1, ~60% per-skill idle YAML cut) while preserving 100% of v1's anti-drift role presets and full-file visibility via ai-flow.ps1, truncated-slice Read/Grep auto-switch, and plugin-stripped codex.exe (-3k..8k cold tokens/call).",
          "Hardened production engine: sub-second (~500-700 ms warm-index) --no-renames secret-safe Git snapshots, conflict-guarded wave-merge worktrees, atomic rollback sync-skills, dual stderr+stdout quota detection, and quota-confirmed overnight failover."
        ],
        tech: [
          ["ai-flow.ps1 (v4 Engine)", "0-Token Core", "Embeds v1 anti-drift presets, 1-turn atomic pipelines, sub-second warm Git snapshots, and atomic rollback sync."],
          ["Antigravity & Gemini Carbon", "Rank-3 & Host", "Executes delegated Wave builds/tests and exercises evidence-backed Gemini Carbon spec/diff re-analysis."],
          ["Claude CLI (claude -p)", "Rank-1 Brain", "Read-only architect & chief judge switching between Clean-CWD --tools=\"\" (static-prefix KV cache) and Read/Grep review."],
          ["Codex CLI (Native Rust)", "Rank-2 Audit", "Plugin/MCP-stripped read-only diff/design auditor (and delegated writer in Claude+Codex or single-worker routes)."],
          ["Antigravity CLI & Runner", "Automation", "Powers Claude > Gemini agy-review (--mode plan audit + --mode auto fix) and quota-confirmed overnight failover."],
          ["Static-Prefix + ISSUES_LEDGER", "Protocol", "Append-only EOF ledger + 1-line JSONL findings eliminating false-positive re-litigation and A->B->A churn."]
        ]
      },
      vi: {
        category: "Quy trình AI",
        summary:
          "Bộ 11 Agent Skills tối ưu token tuyệt đối (v4) bảo toàn trọn vẹn 100% bộ khung đặc tả và tầm nhìn toàn file chuẩn v1 cho Google Antigravity và Claude Code, vận hành trên động cơ nguyên tử 0-token (ai-flow.ps1) theo luật phân cấp Claude > Codex > Gemini (kèm đặc quyền phân tích lại của Gemini Carbon), Clean-CWD static-prefix KV Cache và chạy xuyên đêm.",
        visualHeading: "Sơ đồ từng Skill",
        highlights: [
          "Luật phân cấp bất biến Claude > Codex > Gemini trên 11 skill: mô hình bậc cao chỉ lập đặc tả, kiểm toán chỉ-đọc và phán quyết, giao việc sửa code cho mô hình bậc thấp nhất có mặt (Gemini Carbon giữ quyền phân tích lại có bằng chứng).",
          "Cắt giảm 69.0% token mỗi SKILL.md (~66% tổng thể trên 11 skill so với 10 skill ở v1, giảm ~60% thuế YAML thụ động/skill) mà vẫn giữ trọn 100% bộ khung đặc tả và tầm nhìn ngữ cảnh chuẩn v1 nhờ preset nhúng sẵn, tự mở Read/Grep khi cắt lát file dài và gỡ sạch plugin thừa trên codex.exe (-3k..8k cold token/lệnh).",
          "Động cơ thực chiến chống lỗi biên: warm-index Git snapshot --no-renames bảo mật dưới 1 giây (~500–700 ms trên Windows), wave-merge chặn ghi đè xung đột, sync-skills hoán đổi hoàn tác nguyên tử, bắt quota kép stderr+stdout và overnight-runner chuyển pha khi xác nhận hết quota."
        ],
        tech: [
          ["ai-flow.ps1 (Động cơ v4)", "Lõi 0-Token", "Nhúng sẵn preset đặc tả v1, pipeline 1-turn nguyên tử, warm-index Git snapshot dưới 1 giây và đồng bộ hoàn tác nguyên tử."],
          ["Antigravity & Gemini Carbon", "Bậc 3 & Host", "Thực thi sửa code/test theo Wave và thực hiện đặc quyền phân tích lại có bằng chứng của Gemini Carbon."],
          ["Claude CLI (claude -p)", "Bậc 1 Kiến trúc", "Kiến trúc sư & Giám khảo chỉ-đọc tự chuyển giữa Clean-CWD --tools=\"\" (static-prefix KV Cache) và Read/Grep khi cắt lát."],
          ["Codex CLI (Native Rust)", "Bậc 2 Kiểm toán", "Kiểm toán thiết kế/diff chỉ-đọc tắt sạch plugin thừa (và làm Worker khi đi cặp Claude+Codex hoặc gọi đơn)."],
          ["Antigravity CLI & Runner", "Tự động hóa", "Vận hành agy-review theo Claude > Gemini (--mode plan quét + --mode auto sửa) và overnight-runner chuyển pha theo quota."],
          ["Static-Prefix + ISSUES_LEDGER", "Giao thức", "Sổ cái nối cuối file + JSONL 1 dòng triệt tiêu bắt lặp lỗi giả và dao động A->B->A."]
        ]
      },
      type: "skills"
    },
    "ky-vuong-online": {
      cat: "net",
      title: "ky-vuong-online",
      github: "https://github.com/hothiennhan021/ky-vuong-online",
      en: {
        category: "Networked · .NET 8",
        summary:
          "Multiplayer desktop Chess platform built across a 6-project C# / .NET 8 solution, pairing an authoritative asynchronous TCP socket server and full FIDE chess engine with WPF/WinForms interfaces, dual SQL Server / Offline JSON persistence, and hybrid cloud/local post-game analysis.",
        visualHeading: "Gameplay, Analysis & Architecture",
        highlights: [
          "Full FIDE rule engine (ChessLogic) enforcing pin/check legality, KQkq castling rights, En Passant, 4-piece promotion, threefold repetition, and 50-move draws on both client and server.",
          "Zero-install Offline Demo Mode: fast 3s SQL probe auto-switches to a seeded local JSON store (player1/player2), local OTP auto-fill, and a 1-click loopback launcher (127.0.0.1:8888) when offline.",
          "Hybrid post-game analysis replaying UCI history via Lichess Cloud Eval / Chess-API with a 60s circuit breaker falling back to a ~25–38 ms/move local Alpha-Beta + PST evaluator."
        ],
        photoLabels: [
          "Dual-Client TCP Sync",
          "Live Match & Chat",
          "Checkmate & DB Log",
          "15s Match Confirmation",
          "Best-Move Cloud Arrow",
          "Move Quality Stats",
          "Elo Leaderboard",
          "Draw.io Orthogonal Architecture"
        ],
        tech: [
          ["C# · .NET 8 (6 Projects)", "Architecture", "Modular solution decoupling ChessLogic, ChessData, ChessClient, Server, ChessUI, and AccountUI."],
          ["Async TCP Sockets", "Networking", "UTF-8 line-framed protocol guarded by SemaphoreSlim write/session locks and delimiter sanitization."],
          ["ChessLogic & Alpha-Beta", "Domain & AI", "Full FIDE move generator, FEN/UCI serializer, and built-in Alpha-Beta + PST offline evaluator."],
          ["WPF & WinForms Hybrid UI", "Desktop UI", "Perspective-flipped WPF chessboard & analysis views launched from a WinForms lobby & friend manager."],
          ["SQL Server & Offline JSON", "Dual Store", "Auto-switches between SQL Server and an atomic local JSON store with BCrypt hashes and K=32 Elo."],
          ["Lichess Cloud & Dual OTP", "Integrations", "Combines Lichess Cloud Eval + local engine fallback and TLS 587 SMTP + offline OTP auto-fill."]
        ]
      },
      vi: {
        category: "Lập trình mạng · .NET 8",
        summary:
          "Nền tảng Cờ vua nhiều người chơi trên Desktop gồm 6 project C# / .NET 8, kết hợp TCP Socket Server bất đồng bộ kiểm tra luật FIDE tại máy chủ, giao diện WPF/WinForms, lưu trữ kép SQL Server / JSON Offline và phân tích ván đấu lai Đám mây – Nội bộ.",
        visualHeading: "Bàn cờ, Phân tích & Kiến trúc",
        highlights: [
          "Engine luật cờ vua FIDE đầy đủ (ChessLogic): lọc nước đi hợp lệ khi bị ghim/chiếu, đồng bộ quyền nhập thành KQkq, bắt tốt qua đường, phong cấp 4 quân, lặp thế cờ 3 lần và luật 50 nước.",
          "Chế độ Demo Offline tự động cho máy thi/máy test không có mạng: thăm dò SQL nhanh 3s tự chuyển sang kho JSON cục bộ có sẵn tài khoản mẫu (player1/player2) và tự điền OTP cục bộ.",
          "Phân tích ván đấu lai (Hybrid): ưu tiên Lichess Cloud Eval / Chess-API khi có mạng và ngắt mạch chuyển tức thì sang engine Alpha-Beta nội bộ (~25–38 ms/nước) khi mất kết nối."
        ],
        photoLabels: [
          "Đồng bộ 2 Client TCP",
          "Ván đấu & Chat trực tiếp",
          "Chiếu bí & Lưu kết quả",
          "Xác nhận ghép trận 15s",
          "Mũi tên gợi ý nước đi",
          "Thống kê chất lượng nước",
          "Bảng xếp hạng Elo",
          "Kiến trúc Draw.io Mũi tên vuông"
        ],
        tech: [
          ["C# · .NET 8 (6 Projects)", "Kiến trúc", "Tách biệt rõ ChessLogic, ChessData, ChessClient, Server, ChessUI và AccountUI trong một Solution."],
          ["Async TCP Sockets", "Mạng", "Giao thức đóng khung theo dòng UTF-8, đồng bộ luồng bằng SemaphoreSlim và chống tiêm ký tự phân tách."],
          ["ChessLogic & Alpha-Beta", "Luật & AI", "Sinh nước đi FIDE, chuỗi hóa FEN/UCI và tích hợp OfflineChessEvaluator (Alpha-Beta + PST)."],
          ["WPF & WinForms UI", "Giao diện", "Bàn cờ xoay góc nhìn Trắng/Đen và phân tích trên WPF kết hợp sảnh chờ, OTP và bạn bè trên WinForms."],
          ["SQL Server & JSON Offline", "Lưu trữ kép", "Tự động chuyển dự phòng giữa SQL Server và kho JSON cục bộ nguyên tử, băm BCrypt & Elo (K=32)."],
          ["Lichess Eval & OTP Kép", "Tích hợp", "Kết hợp chấm điểm Lichess / Engine cục bộ và gửi OTP qua TLS 587 SMTP / tự điền khi Offline."]
        ]
      },
      type: "photos",
      photos: [
        ["kyvuong-dual-sync.webp", "Kỳ Vương Online — Real-time Dual-Client White/Black Sync & TCP Server Log", 3684, 2160],
        ["kyvuong-gameplay.webp", "Kỳ Vương Online — Live WPF Match, Legal Move Highlights & Chat", 3072, 2090],
        ["kyvuong-checkmate.webp", "Kỳ Vương Online — Checkmate Overlay & Database Persistence Log", 3072, 2090],
        ["kyvuong-match-found.webp", "Kỳ Vương Online — 15-Second Matchmaking Confirmation Dialog", 2744, 1766],
        ["kyvuong-analysis-arrow.webp", "Kỳ Vương Online — Post-Game Analysis Board & Best-Move Suggestion Arrow", 2864, 1874],
        ["kyvuong-analysis-stats.webp", "Kỳ Vương Online — Lichess Cloud Eval Move Classification & Mate-in-1", 3062, 2160],
        ["kyvuong-leaderboard.webp", "Kỳ Vương Online — Global Elo Rating Leaderboard", 2550, 1748],
        ["kyvuong-arch.svg", "Kỳ Vương Online — Orthogonal Draw.io 6-Project .NET 8 Online/Offline Architecture", 1280, 880]
      ]
    },
    "fpga-de2-snake-vga": {
      cat: "fpga",
      title: "de2-snake-vga",
      github: "https://github.com/hothiennhan021/de2-snake-vga",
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
        photoLabels: ["Altera DE2 Kit", "Start Menu", "Gameplay (Level 4)", "Victory Screen"],
        tech: [
          ["Verilog HDL (RTL)", "Hardware", "Synthesizable synchronous RTL describing snake datapath, collision checks, and dynamic tick dividers."],
          ["Altera DE2 · Cyclone II", "FPGA Target", "Runs at 50 MHz on EP2C35F672C6 with Quartus II synthesis, driving 7-segment BCD score displays."],
          ["VGA 640×480 @ 60 Hz", "Display", "25 MHz pixel-clock HSYNC/VSYNC generator rendering RGB frames on the fly without a framebuffer."],
          ["5-State Hardware FSM", "Control", "Deterministic state machine governing MENU, PLAYING, PAUSE, GAME_OVER, and WIN transitions."],
          ["16-Bit LFSR", "PRNG", "Feedback polynomial shift register generating pseudo-random apple coordinates free of body/trap overlaps."],
          ["PS/2 & Input Conditioning", "Peripherals", "11-bit PS/2 scan-code decoder, 10 ms KEY[3:0] button debouncers, and SW[1:2] edge detectors."]
        ]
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
        photoLabels: ["Kit Altera DE2", "Màn hình chờ", "Màn chơi (Mức 4)", "Màn hình thắng"],
        tech: [
          ["Verilog HDL (RTL)", "Phần cứng", "Mạch số đồng bộ khả tổng hợp mô tả thanh ghi thân rắn, kiểm tra va chạm và bộ chia xung tốc độ động."],
          ["Altera DE2 · Cyclone II", "Kit FPGA", "Tổng hợp trên Quartus II nạp lên chip EP2C35F672C6 (50 MHz), giải mã BCD ra dãy LED 7 đoạn."],
          ["VGA 640×480 @ 60 Hz", "Hiển thị", "Tạo xung đồng bộ ngang/dọc 25 MHz vẽ màu trực tiếp theo tọa độ tia quét, không tốn RAM đệm ảnh."],
          ["Máy trạng thái 5 mức", "Điều khiển", "FSM đồng bộ quản lý chặt chẽ các pha MENU, PLAYING, PAUSE, GAME_OVER và WIN."],
          ["Thanh ghi dịch LFSR 16-bit", "Sinh mồi", "Đa thức hồi tiếp tuyến tính tạo tọa độ mồi giả ngẫu nhiên và tự né các ô trùng thân rắn/bẫy."],
          ["PS/2 & Xử lý tín hiệu vào", "Ngoại vi", "Giải mã khung 11-bit bàn phím PS/2, chống dội 10 ms cho KEY[3:0] và bắt cạnh lên SW[1:2]."]
        ]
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
        photoLabels: ["Start Screen", "Shield Active", "Gameplay"],
        tech: [
          ["STM32F429ZIT6", "MCU", "180 MHz ARM Cortex-M4F with FPU running 20 ms (50 FPS) game physics, collision, and RNG."],
          ["Bare-Metal C (HAL/BSP)", "Firmware", "Deterministic super-loop firmware in C running directly on STM32CubeF4 HAL/BSP without an RTOS."],
          ["L3GD20 Gyroscope", "MEMS SPI5", "3-axis angular-rate sensor over SPI5 (±500 dps) with 4°/s deadzone filtering for tilt control."],
          ["LTDC & ILI9341 LCD", "Display", 'Hardware LCD-TFT controller + DMA2D rendering 32-bit ARGB8888 frames onto the 240×320 2.4" TFT.'],
          ["64-Mbit External SDRAM", "Framebuffer", "FMC-mapped SDRAM at 0xD0000000 with bounds-checked dirty-circle redraw to prevent HardFaults."],
          ["USART1 (115200 8N1)", "Telemetry", "Streams live printf logs of GyroX/GyroY angular rates, dash cooldowns, and scores over PA9/PA10."]
        ]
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
        photoLabels: ["Màn hình chờ", "Kích hoạt Khiên", "Chơi thực tế"],
        tech: [
          ["STM32F429ZIT6", "Vi điều khiển", "ARM Cortex-M4F 180 MHz tích hợp FPU xử lý vật lý, va chạm và sinh ngẫu nhiên ở nhịp 20 ms (50 FPS)."],
          ["C Bare-Metal (HAL/BSP)", "Firmware", "Vòng lặp điều khiển C chạy trực tiếp trên STM32CubeF4 HAL/BSP không qua RTOS, phản hồi tức thời."],
          ["Con quay L3GD20", "MEMS SPI5", "Cảm biến vận tốc góc 3 trục giao tiếp SPI5 (±500 dps), lọc vùng chết 4°/s để nghiêng mạch mượt."],
          ["LTDC & LCD ILI9341", "Hiển thị", 'Bộ điều khiển đồ họa LTDC kết hợp DMA2D vẽ khung hình 32-bit ARGB8888 lên màn TFT 240×320 2.4".'],
          ["SDRAM ngoài 64-Mbit", "Bộ nhớ khung", "Ánh xạ qua FMC tại 0xD0000000, xóa/vẽ lại vùng bẩn có kẹp biên an toàn chống lỗi HardFault."],
          ["USART1 (115200 8N1)", "Truyền tin", "Xuất trực tiếp log printf vận tốc góc GyroX/GyroY, hồi chiêu tốc biến và điểm số qua chân PA9/PA10."]
        ]
      },
      type: "photos",
      photos: [
        ["stm32-start.jpg", "STM32 Gyro Dodge — Start Screen", 1274, 1484],
        ["stm32-shield.jpg", "STM32 Gyro Dodge — Shield Active", 1266, 1554],
        ["stm32-gameplay.jpg", "STM32 Gyro Dodge — Gameplay", 1220, 1622]
      ]
    }
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const COOL_ACCENTS = ["sky", "cobalt", "emerald", "violet"];
  let lang = "en";
  let mode = document.documentElement.getAttribute("data-mode") === "light" ? "light" : "dark";
  let targetMode = mode;
  const rawAccent = document.documentElement.getAttribute("data-accent") || "sky";
  let accent = COOL_ACCENTS.includes(rawAccent) ? rawAccent : "sky";
  let activeGame = null;
  let activeSkill = "codex-review";
  let activeProject = null;
  let lbOpen = false;
  let i18nNodes = [];
  let shellEls = [];
  let modalEl, modalPanel, modalBody, lbEl, lbImg, tipEl, scheduleMeasure, wakeAmbient, pulseAmbient, notifyScrollField;
  let activeTipPill = null;
  let tipHideT = 0;
  let navScrollRaf = 0;
  let arriveTimer = 0;
  let langTimer = 0;

  const dlg = { modal: { t: 0, fn: null, tr: null }, lb: { t: 0, fn: null, tr: null } };
  const isOverlayOpen = () => Boolean(activeProject || lbOpen || dlg.modal.t || dlg.lb.t);
  const warmed = new Set();
  const rmq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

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

  function hideTip() {
    if (tipHideT) { clearTimeout(tipHideT); tipHideT = 0; }
    if (activeTipPill) {
      activeTipPill.removeAttribute("aria-describedby");
      activeTipPill = null;
    }
    if (tipEl) {
      tipEl.classList.remove("is-shown");
      tipEl.setAttribute("aria-hidden", "true");
    }
  }

  function showTip(pill) {
    if (!tipEl || !finePointer.matches || activeProject || lbOpen) return;
    const key = pill.getAttribute("data-tip");
    const text = i18n[lang].tips[key];
    if (!text) return;

    if (tipHideT) { clearTimeout(tipHideT); tipHideT = 0; }
    const prevPill = activeTipPill;
    const glide =
      tipEl.classList.contains("is-shown") &&
      prevPill &&
      prevPill.parentElement === pill.parentElement;

    if (prevPill && prevPill !== pill) {
      prevPill.removeAttribute("aria-describedby");
    }
    activeTipPill = pill;
    pill.setAttribute("aria-describedby", "tech-tip");

    const rect = pill.getBoundingClientRect();
    const navBottom = shellEls[0] ? shellEls[0].getBoundingClientRect().bottom : 64;
    const catHost = pill.closest("[data-cat]");
    if (catHost) tipEl.setAttribute("data-cat", catHost.getAttribute("data-cat"));
    else tipEl.removeAttribute("data-cat");
    tipEl.textContent = text;
    const tw = tipEl.offsetWidth || 260;
    const th = tipEl.offsetHeight || 44;
    const x = Math.min(window.innerWidth - tw - 12, Math.max(12, rect.left + rect.width * 0.5 - tw * 0.5));
    const above = rect.top - th - 10;
    const below = rect.bottom + 10;
    const y =
      above >= navBottom + 6 || below + th + 12 > window.innerHeight
        ? Math.max(navBottom + 6, above)
        : below;

    if (!glide) {
      tipEl.style.transition = "none";
      tipEl.classList.remove("is-shown");
      tipEl.style.setProperty("--tx", `${x.toFixed(1)}px`);
      tipEl.style.setProperty("--ty", `${y.toFixed(1)}px`);
      void tipEl.offsetWidth;
      tipEl.style.transition = "";
    } else {
      tipEl.style.setProperty("--tx", `${x.toFixed(1)}px`);
      tipEl.style.setProperty("--ty", `${y.toFixed(1)}px`);
    }
    tipEl.classList.add("is-shown");
    tipEl.setAttribute("aria-hidden", "false");
  }

  function syncLock() {
    const open = Boolean(activeProject || lbOpen);
    if (open) hideTip();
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
    $("modal-tech").innerHTML = copy.tech
      .map(
        ([name, role, desc]) =>
          `<div class="tech-card"><div class="tech-head"><span class="tech-name">${esc(name)}</span><span class="tech-role">${esc(role)}</span></div><p class="tech-desc">${esc(desc)}</p></div>`
      )
      .join("");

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
      if (wakeAmbient) wakeAmbient();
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
    const mainEl = shellEls[1];
    if (mainEl && !rmq.matches) {
      mainEl.classList.remove("lang-switching");
      void mainEl.offsetWidth;
      mainEl.classList.add("lang-switching");
      if (langTimer) clearTimeout(langTimer);
      langTimer = window.setTimeout(() => mainEl.classList.remove("lang-switching"), 220);
    }
    const dict = i18n[next];
    for (let i = 0; i < i18nNodes.length; i++) {
      const k = i18nNodes[i].getAttribute("data-i18n");
      if (dict[k]) i18nNodes[i].textContent = dict[k];
    }
    if (activeGame) $("game-detail").textContent = dict.ranks[activeGame];
    if (activeProject) renderModal();
    if (activeTipPill) showTip(activeTipPill);

    const isEn = next === "en";
    setToggleState($("btn-en"), "active", "aria-pressed", isEn);
    setToggleState($("btn-vi"), "active", "aria-pressed", !isEn);
    if (scheduleMeasure) scheduleMeasure();
  }

  function syncThemeControls() {
    const modeBtn = $("theme-mode-btn");
    if (modeBtn) modeBtn.setAttribute("aria-pressed", String(mode === "light"));
    const metaTheme = $("meta-theme-color");
    if (metaTheme) metaTheme.setAttribute("content", mode === "light" ? "#F6F8FB" : "#0C1017");
    document.querySelectorAll("[data-accent-btn]").forEach((b) => {
      setToggleState(b, "active", "aria-pressed", b.getAttribute("data-accent-btn") === accent);
    });
  }

  function applyMode(nextMode, originBtn) {
    if (nextMode !== "light" && nextMode !== "dark") return;
    if (nextMode === targetMode) return;
    targetMode = nextMode;

    const commit = () => {
      mode = targetMode;
      if (mode === "light") document.documentElement.setAttribute("data-mode", "light");
      else document.documentElement.removeAttribute("data-mode");
      syncThemeControls();
      try { localStorage.setItem("portfolio-mode", mode); } catch (_) {}
      if (pulseAmbient) pulseAmbient();
    };

    if (document.startViewTransition && !rmq.matches && originBtn) {
      const r = originBtn.getBoundingClientRect();
      const x = r.left + r.width * 0.5;
      const y = r.top + r.height * 0.5;
      const maxR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      const vt = document.startViewTransition(commit);
      vt.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [`circle(0px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`, `circle(${maxR.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`]
            },
            {
              duration: 380,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)"
            }
          );
        })
        .catch(() => {});
    } else {
      commit();
    }
  }

  function setAccent(nextAccent) {
    if (!COOL_ACCENTS.includes(nextAccent) || nextAccent === accent) return;
    accent = nextAccent;
    if (accent === "sky") document.documentElement.removeAttribute("data-accent");
    else document.documentElement.setAttribute("data-accent", accent);
    syncThemeControls();
    try { localStorage.setItem("portfolio-accent", accent); } catch (_) {}
    if (pulseAmbient) pulseAmbient();
  }

  const jumpScroll = (y) => {
    try {
      window.scrollTo({ top: y, behavior: "instant" });
    } catch (_) {
      window.scrollTo(0, y);
    }
  };

  let cancelActiveGlide = null;

  function smoothNavigateTo(hash) {
    if (!hash || hash.charAt(0) !== "#") return false;
    const target = document.getElementById(hash.slice(1));
    if (!target) return false;

    if (cancelActiveGlide) cancelActiveGlide();

    const onScrollKey = (e) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) {
        if (cancelActiveGlide) cancelActiveGlide();
      }
    };
    const cancelGlide = () => {
      if (navScrollRaf) {
        cancelAnimationFrame(navScrollRaf);
        navScrollRaf = 0;
      }
      window.removeEventListener("wheel", cancelGlide);
      window.removeEventListener("touchstart", cancelGlide);
      window.removeEventListener("keydown", onScrollKey);
      if (cancelActiveGlide === cancelGlide) cancelActiveGlide = null;
    };
    cancelActiveGlide = cancelGlide;

    const navH = shellEls[0] ? shellEls[0].offsetHeight : 64;
    const startY = window.scrollY;
    const rawDest = hash === "#home" ? 0 : target.getBoundingClientRect().top + startY - navH + 4;
    const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const destY = Math.min(maxY, Math.max(0, rawDest));
    const delta = destY - startY;

    let arrived = false;
    const triggerArrival = () => {
      if (arrived || rmq.matches || target.tagName !== "SECTION") return;
      arrived = true;
      document.querySelectorAll(".section-arriving").forEach((el) => el.classList.remove("section-arriving"));
      void target.offsetWidth;
      target.classList.add("section-arriving");
      if (arriveTimer) clearTimeout(arriveTimer);
      arriveTimer = window.setTimeout(() => target.classList.remove("section-arriving"), 540);
    };

    const handoffFocus = () => {
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };

    if (rmq.matches || Math.abs(delta) < 6) {
      cancelGlide();
      jumpScroll(destY);
      history.replaceState(null, "", hash);
      handoffFocus();
      triggerArrival();
      return true;
    }

    window.addEventListener("wheel", cancelGlide, { passive: true, once: true });
    window.addEventListener("touchstart", cancelGlide, { passive: true, once: true });
    window.addEventListener("keydown", onScrollKey);
    history.replaceState(null, "", hash);
    handoffFocus();

    const dur = Math.min(620, Math.max(360, Math.abs(delta) * 0.32));
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const ease = 1 - Math.pow(1 - p, 5);
      jumpScroll(startY + delta * ease);
      if (p >= 0.35) triggerArrival();
      if (p < 1) {
        navScrollRaf = requestAnimationFrame(step);
      } else {
        cancelGlide();
      }
    };
    navScrollRaf = requestAnimationFrame(step);
    return true;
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
      else if (activeTipPill) hideTip();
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
      const accentBtn = t.closest("[data-accent-btn]");
      if (accentBtn) return setAccent(accentBtn.getAttribute("data-accent-btn"));
      const modeBtn = t.closest("#theme-mode-btn");
      if (modeBtn) return applyMode(targetMode === "light" ? "dark" : "light", modeBtn);
      const anchor = t.closest('a[href^="#"]');
      if (anchor && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
        if (smoothNavigateTo(anchor.getAttribute("href"))) {
          e.preventDefault();
          return;
        }
      }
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

    document.addEventListener("pointerover", (e) => {
      if (e.pointerType === "touch") return;
      const pill = e.target.closest(".meta-pill[data-tip]");
      if (!pill) return;
      if (tipHideT) { clearTimeout(tipHideT); tipHideT = 0; }
      if (pill !== activeTipPill) showTip(pill);
    }, { passive: true });

    document.addEventListener("pointerout", (e) => {
      if (!activeTipPill) return;
      const pill = e.target.closest(".meta-pill[data-tip]");
      if (pill === activeTipPill && !pill.contains(e.relatedTarget)) {
        if (tipHideT) clearTimeout(tipHideT);
        tipHideT = window.setTimeout(hideTip, 65);
      }
    }, { passive: true });

    window.addEventListener("blur", hideTip, { passive: true });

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

    const clearSectionTransforms = () => {
      for (let i = 0; i < offsets.length; i++) {
        const sc = offsets[i].box;
        if (sc) {
          sc.style.opacity = "";
          sc.style.transform = "";
          offsets[i].atRest = true;
        }
      }
    };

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

      // Reversible GPU scroll-linked section depth & glide transitions
      if (!rmq.matches && offsets.length > 1) {
        const winH = lastWinH || 800;
        const enterFull = winH * 0.58;
        const enterStart = Math.max(enterFull + 120, winH * 0.96);
        const enterSpan = enterStart - enterFull;
        const bottomSpan = Math.max(80, winH * 0.34);
        const bottomBoost = maxScroll > 0 ? Math.min(1, Math.max(0, (y - (maxScroll - bottomSpan)) / bottomSpan)) : 1;

        for (let i = 0; i < offsets.length; i++) {
          const item = offsets[i];
          const box = item.box;
          if (!box) continue;

          const vTop = item.top - y;
          const vBottom = vTop + item.height;

          let pIn = 1;
          if (i > 0 && vTop > enterFull) {
            const rawIn = Math.min(1, Math.max(0, (enterStart - vTop) / enterSpan));
            const easedIn = rawIn * rawIn * (3 - 2 * rawIn);
            pIn = vTop < winH ? Math.max(easedIn, bottomBoost) : easedIn;
          }

          let pOut = 1;
          if (y > 4 && vTop < 40 && i < offsets.length - 1) {
            const effExitStart = Math.min(winH * 0.5, item.height + 40);
            if (vBottom < effExitStart) {
              const effExitEnd = Math.min(84, effExitStart - 120);
              const effExitSpan = effExitStart - effExitEnd;
              const rawOut = Math.min(1, Math.max(0, (vBottom - effExitEnd) / effExitSpan));
              pOut = rawOut * rawOut * (3 - 2 * rawOut);
            }
          }

          if (pIn < 0.999) {
            const dy = (1 - pIn) * 32;
            const sc = 0.98 + 0.02 * pIn;
            const op = 0.22 + 0.78 * pIn;
            box.style.opacity = op.toFixed(3);
            box.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
            item.atRest = false;
          } else if (pOut < 0.999) {
            const dy = -(1 - pOut) * 24;
            const sc = 0.983 + 0.017 * pOut;
            const op = 0.24 + 0.76 * pOut;
            box.style.opacity = op.toFixed(3);
            box.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
            item.atRest = false;
          } else if (!item.atRest) {
            box.style.opacity = "";
            box.style.transform = "";
            item.atRest = true;
          }
        }
      }
    };

    const measure = () => {
      measureQ = false;
      lastDocH = document.documentElement.scrollHeight;
      lastWinH = window.innerHeight;
      const y = window.scrollY;
      maxScroll = Math.max(0, lastDocH - lastWinH);
      offsets = sections.map((s) => {
        const r = s.getBoundingClientRect();
        return {
          id: s.id,
          top: r.top + y,
          height: r.height || s.offsetHeight || 400,
          box: s.querySelector(":scope > .container"),
          atRest: false
        };
      });
      if (rmq.matches) clearSectionTransforms();
      render();
    };

    scheduleMeasure = () => {
      if (!measureQ) { measureQ = true; requestAnimationFrame(measure); }
    };

    window.addEventListener("scroll", () => {
      if (activeTipPill) hideTip();
      if (notifyScrollField) notifyScrollField(window.scrollY);
      if (!scrollQ) { scrollQ = true; requestAnimationFrame(render); }
    }, { passive: true });
    window.addEventListener("resize", () => {
      if (activeTipPill) hideTip();
      scheduleMeasure();
    }, { passive: true });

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
    const settleState = new Map();
    const clearSettle = (el) => {
      const st = settleState.get(el);
      if (!st) return;
      clearTimeout(st.t);
      el.removeEventListener("transitionend", st.fn);
      settleState.delete(el);
    };
    const settleAll = () => {
      reveals.forEach((el) => {
        clearSettle(el);
        el.classList.add("is-visible", "is-settled");
      });
    };

    if ("IntersectionObserver" in window && !rmq.matches) {
      const enterIo = new IntersectionObserver((entries) => {
        for (let i = 0; i < entries.length; i++) {
          if (!entries[i].isIntersecting) continue;
          const el = entries[i].target;
          if (el.classList.contains("is-visible")) continue;
          clearSettle(el);
          el.classList.add("is-visible");
          const fn = (ev) => {
            if (ev && (ev.target !== el || ev.propertyName !== "opacity")) return;
            clearSettle(el);
            if (el.classList.contains("is-visible")) el.classList.add("is-settled");
          };
          el.addEventListener("transitionend", fn);
          settleState.set(el, { t: window.setTimeout(() => fn(), 920), fn });
        }
      }, { threshold: 0.1, rootMargin: "0px 0px -20px 0px" });

      const exitIo = new IntersectionObserver((entries) => {
        for (let i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) continue;
          const el = entries[i].target;
          clearSettle(el);
          el.classList.remove("is-visible", "is-settled");
        }
      }, { threshold: 0, rootMargin: "48px 0px 48px 0px" });

      reveals.forEach((el) => {
        enterIo.observe(el);
        exitIo.observe(el);
      });
      rmq.addEventListener("change", (e) => {
        if (e.matches) {
          enterIo.disconnect();
          exitIo.disconnect();
          clearSectionTransforms();
          settleAll();
        }
      });
    } else {
      settleAll();
    }
  }

  // Interactive cool-spectrum hexagonal constellation field + dual-spring aurora + card spotlights
  function initPointerMotion() {
    const glow = $("ambient-glow");
    const trail = $("ambient-trail");
    const canvas = $("bg-canvas");
    const ctx = canvas && canvas.getContext ? canvas.getContext("2d", { alpha: true }) : null;

    const PALETTES = {
      dark: {
        base: [142, 168, 198, 0.095],
        sky:     { c1: [92, 200, 220],  c2: [110, 168, 254], nodeA: 0.54, lineA: 0.115 },
        cobalt:  { c1: [110, 168, 254], c2: [92, 200, 220],  nodeA: 0.55, lineA: 0.115 },
        emerald: { c1: [82, 209, 160],  c2: [92, 200, 220],  nodeA: 0.52, lineA: 0.11 },
        violet:  { c1: [171, 160, 243], c2: [110, 168, 254], nodeA: 0.54, lineA: 0.115 }
      },
      light: {
        base: [71, 98, 130, 0.09],
        sky:     { c1: [14, 136, 198],  c2: [59, 130, 246],  nodeA: 0.43, lineA: 0.1 },
        cobalt:  { c1: [37, 99, 235],   c2: [14, 165, 233],  nodeA: 0.43, lineA: 0.1 },
        emerald: { c1: [5, 150, 105],   c2: [14, 136, 198],  nodeA: 0.42, lineA: 0.095 },
        violet:  { c1: [109, 40, 217],  c2: [37, 99, 235],   nodeA: 0.42, lineA: 0.095 }
      }
    };

    const COL_STEP = 48;
    const ROW_STEP = 42;
    const WRAP_H = ROW_STEP * 2;
    const LENS_R = 235;
    const LINK_R = 162;
    const CURSOR_RAY_R = 118;

    let vw = 0;
    let vh = 0;
    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let ox = 0;
    let oy = 0;
    let cs = 1;
    let scrollTarget = window.scrollY || 0;
    let scrollCur = scrollTarget;
    let pulseEnergy = 0;
    let lastT = 0;
    let hasPointer = false;
    let originSynced = false;
    let glowActive = false;
    let fieldDirty = true;
    let rafQueued = false;
    let spotCard = null;
    let sx = 0;
    let sy = 0;

    const activeBuf = [];

    const resizeCanvas = () => {
      if (!canvas || !ctx) return;
      vw = window.innerWidth || 1;
      vh = window.innerHeight || 1;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(vw / COL_STEP) + 2;
      rows = Math.ceil(vh / ROW_STEP) + 4;
      fieldDirty = true;
    };

    const drawField = (velBoost) => {
      if (!ctx || vw <= 0 || vh <= 0) return;
      ctx.clearRect(0, 0, vw + 1, vh + 1);

      const mPal = PALETTES[mode] || PALETTES.dark;
      const aPal = mPal[accent] || mPal.sky;
      const [br, bg, bb, ba] = mPal.base;
      const [c1r, c1g, c1b] = aPal.c1;
      const [c2r, c2g, c2b] = aPal.c2;

      const interactive = !rmq.matches && (hasPointer || pulseEnergy > 0.01);
      const focusX = hasPointer ? cx : vw * 0.52;
      const focusY = hasPointer ? cy : vh * 0.24;
      const lensR = LENS_R + pulseEnergy * 55;
      const lensR2 = lensR * lensR;
      const linkR2 = LINK_R * LINK_R;

      const yShift = rmq.matches ? 0 : -(((scrollCur * 0.18) % WRAP_H + WRAP_H) % WRAP_H);
      const invHalfW = 2 / Math.max(1, vw);
      const invHalfH = 2 / Math.max(1, vh);

      activeBuf.length = 0;
      ctx.fillStyle = `rgba(${br}, ${bg}, ${bb}, ${ba})`;
      ctx.beginPath();

      for (let r = -1; r < rows; r++) {
        const baseY = r * ROW_STEP + yShift;
        if (baseY < -28 || baseY > vh + 28) continue;
        const stagger = (r & 1) ? COL_STEP * 0.5 : 0;
        const ny = (baseY - vh * 0.46) * invHalfH;
        const ny2 = ny * ny;

        for (let col = -1; col < cols; col++) {
          const baseX = col * COL_STEP + stagger;
          if (baseX < -28 || baseX > vw + 28) continue;

          const nx = (baseX - vw * 0.5) * invHalfW;
          if (nx * nx * 0.72 + ny2 * 0.68 > 1.28) continue;

          if (interactive) {
            const dx = baseX - focusX;
            const dy = baseY - focusY;
            const d2 = dx * dx + dy * dy;
            if (d2 < lensR2) {
              const d = Math.sqrt(d2);
              const u = 1 - d / lensR;
              const s = u * u * (3 - 2 * u);
              const push = (d / (d + 28)) * s * (10.5 + velBoost * 3.5);
              const px = d > 0.001 ? baseX + (dx / d) * push : baseX;
              const py = d > 0.001 ? baseY + (dy / d) * push : baseY;
              activeBuf.push(px, py, s, d2);
              continue;
            }
          }

          ctx.rect(baseX - 0.85, baseY - 0.85, 1.7, 1.7);
        }
      }
      ctx.fill();

      if (!activeBuf.length) return;

      // 1. Subtle constellation neighbor filaments near the cursor
      const maxPairD2 = 66 * 66;
      const lineBaseA = aPal.lineA * (1 + velBoost * 0.25 + pulseEnergy * 0.35);
      ctx.lineWidth = 0.9;
      for (let i = 0; i < activeBuf.length; i += 4) {
        if (activeBuf[i + 3] > linkR2) continue;
        const x1 = activeBuf[i];
        const y1 = activeBuf[i + 1];
        const s1 = activeBuf[i + 2];

        for (let j = i + 4; j < activeBuf.length; j += 4) {
          if (activeBuf[j + 3] > linkR2) continue;
          const dx = x1 - activeBuf[j];
          const dy = y1 - activeBuf[j + 1];
          const pd2 = dx * dx + dy * dy;
          if (pd2 < maxPairD2) {
            const strength = Math.min(s1, activeBuf[j + 2]) * (1 - pd2 / maxPairD2);
            const alpha = lineBaseA * strength;
            if (alpha > 0.012) {
              ctx.strokeStyle = `rgba(${c1r}, ${c1g}, ${c1b}, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(x1, y1);
              ctx.lineTo(activeBuf[j], activeBuf[j + 1]);
              ctx.stroke();
            }
          }
        }
      }

      // 2. Gossamer cursor-to-node rays when pointer is active
      if (hasPointer) {
        const rayR2 = CURSOR_RAY_R * CURSOR_RAY_R;
        for (let i = 0; i < activeBuf.length; i += 4) {
          const d2 = activeBuf[i + 3];
          if (d2 < rayR2) {
            const k = 1 - Math.sqrt(d2) / CURSOR_RAY_R;
            const alpha = (0.11 + velBoost * 0.05) * k * k;
            if (alpha > 0.01) {
              ctx.strokeStyle = `rgba(${c2r}, ${c2g}, ${c2b}, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(focusX, focusY);
              ctx.lineTo(activeBuf[i], activeBuf[i + 1]);
              ctx.stroke();
            }
          }
        }
      }

      // 3. Illuminated cool-gradient pearls inside the lens
      for (let i = 0; i < activeBuf.length; i += 4) {
        const px = activeBuf[i];
        const py = activeBuf[i + 1];
        const s = activeBuf[i + 2];
        const rad = 1.05 + s * 1.45;
        const mr = Math.round(c2r + (c1r - c2r) * s);
        const mg = Math.round(c2g + (c1g - c2g) * s);
        const mb = Math.round(c2b + (c1b - c2b) * s);
        const alpha = ba + (aPal.nodeA - ba) * s;
        ctx.fillStyle = `rgba(${mr}, ${mg}, ${mb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const queueTick = () => {
      if (!rafQueued) {
        rafQueued = true;
        requestAnimationFrame(tickPointer);
      }
    };

    const resetMotion = () => {
      spotCard = null;
      glowActive = false;
      lastT = 0;
      cs = 1;
      pulseEnergy = 0;
      scrollCur = window.scrollY || 0;
      scrollTarget = scrollCur;
      if (rmq.matches || !finePointer.matches) {
        hasPointer = false;
        originSynced = false;
        if (glow) glow.style.transform = "";
        if (trail) trail.style.transform = "";
      }
      fieldDirty = true;
      drawField(0);
    };
    rmq.addEventListener("change", resetMotion);
    finePointer.addEventListener("change", resetMotion);

    resizeCanvas();
    drawField(0);

    window.addEventListener("resize", () => {
      resizeCanvas();
      if (!hasPointer) {
        if (originSynced) {
          originSynced = false;
          glowActive = false;
          lastT = 0;
          cs = 1;
          if (glow) glow.style.transform = "";
        }
        drawField(0);
        return;
      }
      const w = vw || 1;
      const h = vh || 1;
      sx = Math.min(w, Math.max(0, sx));
      sy = Math.min(h, Math.max(0, sy));
      tx = Math.min(w, Math.max(0, tx));
      ty = Math.min(h, Math.max(0, ty));
      if (!isOverlayOpen() && finePointer.matches && !rmq.matches) {
        glowActive = true;
        queueTick();
      } else {
        drawField(0);
      }
    }, { passive: true });

    notifyScrollField = (nextY) => {
      scrollTarget = nextY;
      if (rmq.matches || isOverlayOpen()) return;
      fieldDirty = true;
      queueTick();
    };

    wakeAmbient = () => {
      fieldDirty = true;
      if (rmq.matches || isOverlayOpen()) {
        drawField(0);
        return;
      }
      if (hasPointer && finePointer.matches && glow) {
        tx = sx;
        ty = sy;
        glowActive = true;
      }
      queueTick();
    };

    pulseAmbient = () => {
      fieldDirty = false;
      drawField(0);
      if (rmq.matches || isOverlayOpen() || !finePointer.matches || !glow) return;
      if (hasPointer) {
        tx = sx;
        ty = sy;
      }
      cs = 1.1;
      pulseEnergy = 1;
      glowActive = true;
      queueTick();
    };

    const tickPointer = (now) => {
      rafQueued = false;
      if (rmq.matches || lbOpen || dlg.lb.t) {
        spotCard = null;
        glowActive = false;
        pulseEnergy = 0;
        lastT = 0;
        if (fieldDirty) {
          fieldDirty = false;
          drawField(0);
        }
        return;
      }

      // 1. Read phase (strictly before style mutations)
      const c = spotCard;
      spotCard = null;
      const rect = c && c.isConnected && finePointer.matches ? c.getBoundingClientRect() : null;
      const overlayBlocked = isOverlayOpen();
      const canGlow = glowActive && Boolean(glow) && finePointer.matches && !overlayBlocked;
      if (!originSynced && canGlow) {
        originSynced = true;
        const gr = glow.getBoundingClientRect();
        cx = gr.left + gr.width * 0.5;
        cy = gr.top + gr.height * 0.5;
        if (trail) {
          const tr = trail.getBoundingClientRect();
          ox = tr.left + tr.width * 0.5;
          oy = tr.top + tr.height * 0.5;
        }
      }
      if (!hasPointer && originSynced) {
        tx = cx;
        ty = cy;
      }

      // 2. Write phase
      if (rect) {
        c.style.setProperty("--px", `${(sx - rect.left).toFixed(1)}px`);
        c.style.setProperty("--py", `${(sy - rect.top).toFixed(1)}px`);
      }

      const dt = lastT ? Math.min(50, Math.max(1, now - lastT)) : 16.67;
      lastT = now;
      const f = dt / 16.67;
      const aScroll = 1 - Math.pow(0.76, f);
      scrollCur += (scrollTarget - scrollCur) * aScroll;
      const scrollMoving = Math.abs(scrollTarget - scrollCur) > 0.25;
      if (!scrollMoving) scrollCur = scrollTarget;

      let velBoost = 0;
      let stillAnimatingGlow = false;

      if (canGlow) {
        const aGlow = 1 - Math.pow(0.8, f);
        const aTrail = 1 - Math.pow(0.925, f);

        const dist = hasPointer ? Math.hypot(tx - cx, ty - cy) : 0;
        velBoost = Math.min(1, dist / 140);
        const ts = 1 + Math.min(0.14, dist * 0.00055);

        cx += (tx - cx) * aGlow;
        cy += (ty - cy) * aGlow;
        cs += (ts - cs) * aGlow;
        pulseEnergy *= Math.pow(0.86, f);
        if (pulseEnergy < 0.008) pulseEnergy = 0;

        if (hasPointer) {
          ox += (tx - ox) * aTrail;
          oy += (ty - oy) * aTrail;
        }

        if (
          Math.hypot(tx - cx, ty - cy) > 0.35 ||
          (hasPointer && Math.hypot(tx - ox, ty - oy) > 0.6) ||
          Math.abs(cs - 1) > 0.002 ||
          pulseEnergy > 0
        ) {
          glow.style.transform = `translate3d(${(cx - 280).toFixed(1)}px, ${(cy - 280).toFixed(1)}px, 0) scale(${cs.toFixed(3)})`;
          if (trail && hasPointer) {
            trail.style.transform = `translate3d(${(ox - 380).toFixed(1)}px, ${(oy - 380).toFixed(1)}px, 0)`;
          }
          stillAnimatingGlow = true;
        } else {
          cs = 1;
          pulseEnergy = 0;
          if (!hasPointer) {
            glow.style.transform = "";
            originSynced = false;
          } else {
            cx = tx;
            cy = ty;
            ox = tx;
            oy = ty;
            glow.style.transform = `translate3d(${(cx - 280).toFixed(1)}px, ${(cy - 280).toFixed(1)}px, 0)`;
            if (trail) {
              trail.style.transform = `translate3d(${(ox - 380).toFixed(1)}px, ${(oy - 380).toFixed(1)}px, 0)`;
            }
          }
          glowActive = false;
        }
      } else {
        glowActive = false;
        pulseEnergy = 0;
      }

      if (!overlayBlocked && (stillAnimatingGlow || scrollMoving || fieldDirty)) {
        fieldDirty = false;
        drawField(velBoost);
      }

      if (stillAnimatingGlow || scrollMoving) {
        queueTick();
      } else {
        lastT = 0;
      }
    };

    window.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch" || !finePointer.matches || rmq.matches) return;
      const w = vw || window.innerWidth || 1;
      const h = vh || window.innerHeight || 1;
      sx = Math.min(w, Math.max(0, e.clientX));
      sy = Math.min(h, Math.max(0, e.clientY));
      hasPointer = true;
      if (lbOpen || dlg.lb.t) return;

      const card = e.target.closest(".surface-card, .project-card, .tech-card");
      if (card) spotCard = card;

      if (glow && !isOverlayOpen()) {
        tx = sx;
        ty = sy;
        glowActive = true;
        fieldDirty = true;
      }

      if (spotCard || glowActive) queueTick();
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
    tipEl = $("tech-tip");
    syncThemeControls();
    initUI();
    initScroll();
    initPointerMotion();
  });
})();
