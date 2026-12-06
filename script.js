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
        gemini: "Native Antigravity model orchestrating state handoffs and fast verification.",
        claude: "Headless Claude Code CLI (claude -p) for architecture specs and read-only audits.",
        codex: "Sandboxed Codex CLI for workspace-write implementation and read-only diff review.",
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
        gemini: "Mô hình nền trên Antigravity điều phối trạng thái và kiểm chứng nhanh.",
        claude: "Claude Code CLI (claude -p) lập đặc tả kiến trúc và kiểm toán chỉ đọc.",
        codex: "Codex CLI triển khai code trong sandbox và review diff ở chế độ chỉ đọc.",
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
          "Zero-loss token-optimized Agent Skills (v4) for Google Antigravity and Claude Code powered by an atomic 0-token PowerShell engine (ai-flow.ps1), combining Gemini, Claude, and Codex with Wave DAG routing, built-in v1 anti-drift presets, Clean-CWD 90% KV caching, and unattended overnight execution.",
        visualHeading: "Skill Workflows",
        highlights: [
          "11 modular skills backed by ai-flow.ps1 v4 (0 LLM tokens): 1-turn atomic spec/audit/delegation pipelines, <40 ms secret-safe warm Git snapshots, directory-grouped repo maps, 1-hop caller slicing, and detached worktree Waves.",
          "Cuts SKILL.md token footprint by 72.5% per skill (~70% total across 11 skills vs. 10 in v1, 60% per-skill idle YAML cut) with 100% v1 output quality parity via built-in role presets, automatic truncated-slice Read/Grep fallback, and plugin-stripped codex.exe (-3k..8k cold tokens/call).",
          "Immutable EOF-append ISSUES_LEDGER.md, 1-line JSONL / strict JSON-schema findings, and overnight-runner.ps1 with exact terminal-event usage accounting across Gemini, OpenAI, and Anthropic."
        ],
        tech: [
          ["ai-flow.ps1 (v4 Engine)", "0-Token Core", "Embeds v1 anti-drift presets, 1-turn atomic pipelines, <40 ms warm Git snapshots, and log compression."],
          ["Antigravity & run_workflow", "Host & DAG", "Executes parallel branch waves, stateful sharded Cold-Eye councils, and subagent context firewalls (<35k tok)."],
          ["Claude CLI (claude -p)", "Architect", "Auto-switches between Clean-CWD 0-tool brain (--tools=\"\", 90% KV cache) and Read/Grep review when slices truncate."],
          ["Codex CLI (Native Rust)", "Worker & Audit", "Executes plugin/MCP-stripped workspace-write builds, detached worktree waves, and parallel read-only diff audits."],
          ["Antigravity CLI & Runner", "Automation", "Powers schema-validated agy --mode plan reviews and milestone-scoped overnight failover."],
          ["Static-Prefix + ISSUES_LEDGER", "Protocol", "Append-only EOF ledger + 1-line JSONL findings eliminating false-positive re-litigation and A->B->A churn."]
        ]
      },
      vi: {
        category: "Quy trình AI",
        summary:
          "Bộ 11 Agent Skills tối ưu token tuyệt đối (v4) giữ nguyên 100% chất lượng v1 cho Google Antigravity và Claude Code, vận hành trên động cơ nguyên tử 0-token (ai-flow.ps1), phối hợp Gemini, Claude và Codex với Wave DAG, Clean-CWD 90% KV Cache và chạy xuyên đêm.",
        visualHeading: "Sơ đồ từng Skill",
        highlights: [
          "11 skill tích hợp động cơ ai-flow.ps1 v4 (0 LLM token): pipeline spec/audit/ủy quyền 1-turn nguyên tử, chụp warm Git snapshot bảo mật <40 ms, gom nhóm REPO_MAP theo thư mục, trích xuất caller 1-hop và cô lập nhánh bằng detached worktree.",
          "Cắt giảm 72.5% token mỗi SKILL.md (~70% tổng thể trên 11 skill so với 10 skill ở v1, giảm ~60% thuế YAML thụ động/skill) mà giữ nguyên 100% chất lượng v1 nhờ preset đặc tả nhúng sẵn, tự động mở Read/Grep khi cắt lát file dài và gỡ sạch MCP/plugin thừa trên codex.exe (-3k..8k cold token/lệnh).",
          "Sổ cái chỉ-nối-cuối-file ISSUES_LEDGER.md, chuẩn JSONL / strict JSON Schema không xung đột, và overnight-runner đo chính xác token thực tế của Gemini, OpenAI và Anthropic."
        ],
        tech: [
          ["ai-flow.ps1 (Động cơ v4)", "Lõi 0-Token", "Nhúng sẵn preset đặc tả v1, pipeline 1-turn nguyên tử, warm Git snapshot <40 ms và nén log kiểm thử."],
          ["Antigravity & run_workflow", "Nền tảng & DAG", "Thực thi Wave song song cô lập nhánh, hội đồng Cold-Eye giữ trạng thái và tường lửa ngữ cảnh (<35k token)."],
          ["Claude CLI (claude -p)", "Kiến trúc", "Tự động chuyển giữa Clean-CWD 0-tool (--tools=\"\", 90% KV Cache) và Read/Grep khi file dài bị cắt lát."],
          ["Codex CLI (Native Rust)", "Thực thi", "Triển khai code workspace-write tắt sạch plugin/MCP thừa, chạy Wave worktree và kiểm toán diff song song."],
          ["Antigravity CLI & Runner", "Tự động hóa", "Chạy agy --mode plan ép JSON Schema từ Claude Code và overnight-runner có chống kẹt snapshot."],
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

  let lang = "en";
  let mode = document.documentElement.getAttribute("data-mode") === "light" ? "light" : "dark";
  let accent = document.documentElement.getAttribute("data-accent") || "sky";
  let activeGame = null;
  let activeSkill = "codex-review";
  let activeProject = null;
  let lbOpen = false;
  let i18nNodes = [];
  let shellEls = [];
  let modalEl, modalPanel, modalBody, lbEl, lbImg, tipEl, scheduleMeasure, wakeAmbient, pulseAmbient;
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
    if (nextMode === mode) return;
    mode = nextMode;

    const commit = () => {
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
    if (!["sky", "emerald", "violet", "amber"].includes(nextAccent) || nextAccent === accent) return;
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
      if (modeBtn) return applyMode(mode === "light" ? "dark" : "light", modeBtn);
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
      if (activeTipPill) hideTip();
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

  // Smooth dual-spring Gaussian aurora behind stationary backlit blueprint grid + card spotlights
  function initPointerMotion() {
    const glow = $("ambient-glow");
    const trail = $("ambient-trail");

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let ox = 0;
    let oy = 0;
    let cs = 1;
    let lastT = 0;
    let hasPointer = false;
    let originSynced = false;
    let glowActive = false;
    let rafQueued = false;
    let spotCard = null;
    let sx = 0;
    let sy = 0;

    const queueTick = () => {
      if (!rafQueued) {
        rafQueued = true;
        requestAnimationFrame(tickPointer);
      }
    };

    const resetMotion = () => {
      if (!rmq.matches && finePointer.matches) return;
      spotCard = null;
      glowActive = false;
      lastT = 0;
      cs = 1;
      hasPointer = false;
      originSynced = false;
      if (glow) glow.style.transform = "";
      if (trail) trail.style.transform = "";
    };
    rmq.addEventListener("change", resetMotion);
    finePointer.addEventListener("change", resetMotion);

    window.addEventListener("resize", () => {
      if (!hasPointer) {
        if (originSynced) {
          originSynced = false;
          glowActive = false;
          lastT = 0;
          cs = 1;
          if (glow) glow.style.transform = "";
        }
        return;
      }
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      sx = Math.min(w, Math.max(0, sx));
      sy = Math.min(h, Math.max(0, sy));
      tx = Math.min(w, Math.max(0, tx));
      ty = Math.min(h, Math.max(0, ty));
      if (
        originSynced &&
        (cx < 0 || cy < 0 || cx > w || cy > h || ox < 0 || oy < 0 || ox > w || oy > h) &&
        !isOverlayOpen() &&
        finePointer.matches &&
        !rmq.matches
      ) {
        glowActive = true;
        queueTick();
      }
    }, { passive: true });

    wakeAmbient = () => {
      if (!hasPointer || !glow || isOverlayOpen() || rmq.matches || !finePointer.matches) return;
      tx = sx;
      ty = sy;
      glowActive = true;
      queueTick();
    };

    pulseAmbient = () => {
      if (!glow || isOverlayOpen() || rmq.matches || !finePointer.matches) return;
      if (hasPointer) {
        tx = sx;
        ty = sy;
      }
      cs = 1.1;
      glowActive = true;
      queueTick();
    };

    const tickPointer = (now) => {
      rafQueued = false;
      if (rmq.matches || !finePointer.matches || lbOpen || dlg.lb.t) {
        spotCard = null;
        glowActive = false;
        lastT = 0;
        return;
      }

      // 1. Read phase (strictly before style mutations)
      const c = spotCard;
      spotCard = null;
      const rect = c && c.isConnected ? c.getBoundingClientRect() : null;
      const canGlow = glowActive && Boolean(glow) && !isOverlayOpen();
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

      if (canGlow) {
        const dt = lastT ? Math.min(50, Math.max(1, now - lastT)) : 16.67;
        lastT = now;
        const f = dt / 16.67;
        const aGlow = 1 - Math.pow(0.8, f);
        const aTrail = 1 - Math.pow(0.925, f);

        const dist = hasPointer ? Math.hypot(tx - cx, ty - cy) : 0;
        const ts = 1 + Math.min(0.14, dist * 0.00055);

        cx += (tx - cx) * aGlow;
        cy += (ty - cy) * aGlow;
        cs += (ts - cs) * aGlow;
        if (hasPointer) {
          ox += (tx - ox) * aTrail;
          oy += (ty - oy) * aTrail;
        }

        if (
          Math.hypot(tx - cx, ty - cy) > 0.35 ||
          (hasPointer && Math.hypot(tx - ox, ty - oy) > 0.6) ||
          Math.abs(cs - 1) > 0.002
        ) {
          glow.style.transform = `translate3d(${(cx - 280).toFixed(1)}px, ${(cy - 280).toFixed(1)}px, 0) scale(${cs.toFixed(3)})`;
          if (trail && hasPointer) {
            trail.style.transform = `translate3d(${(ox - 380).toFixed(1)}px, ${(oy - 380).toFixed(1)}px, 0)`;
          }
          queueTick();
        } else {
          cs = 1;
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
          lastT = 0;
        }
      } else {
        glowActive = false;
        lastT = 0;
      }
    };

    window.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch" || !finePointer.matches || rmq.matches) return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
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
