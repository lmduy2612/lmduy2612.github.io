(() => {
  "use strict";

  const I18N = {
    en: {
      doc_title: "Duy Luong (@lmduy2612) — Senior Software Engineer · AI-Native Systems",
      doc_desc: "Duy Luong (@lmduy2612) — Senior Software Engineer building production Hybrid RAG engines, streaming LLM pipelines, and distributed backends.",
      skip: "Skip to main content",
      nav_systems: "Systems",
      nav_architecture: "Architecture",
      nav_stack: "Stack",
      nav_oss: "Open Source",
      lang_switcher_label: "Language switcher",
      theme_to_dark: "Switch to dark theme",
      theme_to_light: "Switch to light theme",
      hero_title: "Senior Software Engineer building AI-Native systems.",
      hero_lead: "I design production Hybrid RAG engines, streaming LLM pipelines, and resilient distributed backends from Vietnam.",
      hero_cta: "Explore Systems",
      hero_github: "GitHub Profile",
      hero_contact: "Contact",
      metric_1_label: "GitHub Engineering",
      metric_2_label: "Live Indexed Records",
      metric_3_label: "Hybrid RAG Retrieval",
      metric_4_label: "Merged OSS PRs",
      systems_title: "Production Systems",
      systems_desc: "Live AI-Native platforms and backend infrastructure engineered for reliability and throughput.",
      sys_1_role: "Career Intelligence & AI Copilot",
      sys_1_summary: "Multi-industry job intelligence platform indexing 25,000+ active listings across 23+ sources. Combines Hybrid RAG (Qdrant 768-dim vectors + BM25 Reciprocal Rank Fusion), a multiplexed SSE copilot with 6 deterministic MCP tools, 64-bit SimHash deduplication, and a Two-Phase ACID token ledger.",
      sys_2_role: "B2B Labor Market Intelligence",
      sys_2_summary: "B2B market demand and compensation benchmarking platform tracking hiring velocity across Vietnamese boards. Powered by 6-hour differential Python ETL pipelines, corporate entity resolution, an RBAC-protected Node.js API, and Redis-cached analytical queries.",
      sys_3_name: "LLM Gateway & Quality Systems",
      sys_3_role: "Cost-Aware Routing & Verification",
      sys_3_summary: "Dual-lane LLM routing architecture isolating interactive SSE chat from batched structured extraction, paired with Tree-sitter AST impact analysis, zero-mock contract testing, 3-viewport Playwright E2E gates, and zero-downtime Blue-Green rollouts.",
      arch_title: "AI-Native Architecture",
      arch_desc: "Core patterns powering retrieval accuracy, deterministic tooling, and transactional safety.",
      arch_tablist_label: "Architecture patterns",
      tab_rag: "Hybrid RAG & MCP",
      tab_refinery: "Data & LLM Refinery",
      tab_acid: "Distributed ACID & E2E",
      rag_s1_k: "01 · Guardrail",
      rag_s1_v: "Anti-Hijack Intent Router",
      rag_s2_k: "02 · Retrieval",
      rag_s2_v: "768d Qdrant + BM25 RRF",
      rag_s3_k: "03 · Grounding",
      rag_s3_v: "6 Deterministic MCP Tools",
      rag_s4_k: "04 · Delivery",
      rag_s4_v: "Multiplexed SSE Stream",
      rag_d1: "Fuses dense 768-dim semantic embeddings with PostgreSQL BM25 full-text search via Reciprocal Rank Fusion so exact titles and semantic intent both rank cleanly.",
      rag_d2: "Offloads calculations, salary normalization, and DB lookups to deterministic MCP tools instead of trusting raw LLM arithmetic.",
      rag_d3: "Filters internal prompt artifacts via a stream valve before tokens reach the client SSE channel.",
      ref_s1_k: "01 · Ingest",
      ref_s1_v: "Differential Crawl & Delta Set",
      ref_s2_k: "02 · Pre-Filter",
      ref_s2_v: "Sub-ms Regex Veto",
      ref_s3_k: "03 · Dedup",
      ref_s3_v: "64-bit SimHash (Hamming <= 3)",
      ref_s4_k: "04 · Enrich",
      ref_s4_v: "Batched Structured LLM",
      ref_d1: "Drops spam, deposit scams, and unchanged records deterministically in Redis and Regex before spending a single LLM token.",
      ref_d2: "Computes 64-bit SimHash fingerprints across cross-board listings to merge duplicates within Hamming distance 3.",
      ref_d3: "Batches structured JSON extraction and Ghost Job freshness scoring on low-latency models separate from user-facing chat traffic.",
      acid_s1_k: "01 · Lock",
      acid_s1_v: "Row-Locked Reserve",
      acid_s2_k: "02 · Execute",
      acid_s2_v: "Idempotent AI Call",
      acid_s3_k: "03 · Reconcile",
      acid_s3_v: "Settle or Auto-Refund",
      acid_s4_k: "04 · Release",
      acid_s4_v: "3-Viewport E2E & Blue-Green",
      acid_d1: "Uses PostgreSQL row-level locks to reserve credits prior to AI execution and settle or automatically refund on upstream failure.",
      acid_d2: "Maps static AST dependencies before refactoring shared modules and enforces zero-mock API contracts against isolated staging databases.",
      acid_d3: "Verifies desktop, tablet, and mobile viewports via Playwright before switching Blue-Green Nginx upstreams.",
      stack_title: "Technical Stack",
      stack_desc: "Technologies used daily across retrieval, backend services, interfaces, and delivery.",
      stack_1_k: "AI & RAG",
      stack_2_k: "Backend & Data",
      stack_3_k: "Frontend & Web",
      stack_4_k: "Systems & Quality",
      oss_title: "Open-Source Contributions",
      oss_desc: "Selected merged pull requests from 50+ external contributions across TypeScript, Rust, and Go.",
      oss_caption: "Selected merged pull requests in Heliobond/frontend",
      oss_col_pr: "Pull Request",
      oss_col_issue: "Problem Solved",
      oss_col_fix: "Engineering Fix",
      pr_1_issue: "CSP nonce regex rejected valid Base64 tokens and failed accessibility audit",
      pr_1_fix: "Updated regex for full Base64 characters (+, /, =) and isolated lockfile changes",
      pr_2_issue: "Hard-coded allowHttp: false broke local and plain-HTTP RPC endpoints",
      pr_2_fix: "Replaced static flag with allowHttpFor(RPC_URL) and dynamic network passphrases",
      pr_3_issue: "Port collisions across concurrent E2E production test runs",
      pr_3_fix: "Enforced dynamic port allocation and disabled reuseExistingServer in Playwright",
      pr_4_issue: "Mobile Cumulative Layout Shift (CLS) in hero visual",
      pr_4_fix: "Rendered static SVG in SSR and reserved explicit CSS container dimensions",
      pr_5_issue: "Divergent Soroban contract ABI call assertions in test suite",
      pr_5_fix: "Pinned contract-spec fixtures and validated every Contract.call against ABI",
      contact_title: "Contact",
      contact_desc: "Available for Senior Software Engineer and AI-Native Systems roles worldwide.",
      copy_email: "Copy Email",
      copied_ok: "Copied lmduy2612@gmail.com to clipboard.",
      copied_err: "Email address: lmduy2612@gmail.com"
    },
    vi: {
      doc_title: "Duy Lương (@lmduy2612) — Kỹ sư Phần mềm Cấp cao · Hệ thống AI-Native",
      doc_desc: "Duy Lương (@lmduy2612) — Kỹ sư Phần mềm Cấp cao xây dựng hệ thống Hybrid RAG, đường ống LLM thời gian thực và kiến trúc Backend phân tán.",
      skip: "Chuyển tới nội dung chính",
      nav_systems: "Hệ thống",
      nav_architecture: "Kiến trúc",
      nav_stack: "Công nghệ",
      nav_oss: "Mã nguồn mở",
      lang_switcher_label: "Chuyển ngôn ngữ",
      theme_to_dark: "Chuyển sang giao diện tối",
      theme_to_light: "Chuyển sang giao diện sáng",
      hero_title: "Kỹ sư Phần mềm Cấp cao xây dựng hệ thống AI-Native.",
      hero_lead: "Thiết kế hệ thống Hybrid RAG, luồng xử lý LLM thời gian thực và backend phân tán vận hành ổn định trên môi trường thực tế.",
      hero_cta: "Xem hệ thống",
      hero_github: "Hồ sơ GitHub",
      hero_contact: "Liên hệ",
      metric_1_label: "Kinh nghiệm GitHub",
      metric_2_label: "Dữ liệu đang lập chỉ mục",
      metric_3_label: "Truy hồi Hybrid RAG",
      metric_4_label: "PR mã nguồn mở đã gộp",
      systems_title: "Hệ thống vận hành thực tế",
      systems_desc: "Các nền tảng AI-Native và hạ tầng backend đang chạy thật, tối ưu độ tin cậy và thông lượng.",
      sys_1_role: "Nền tảng việc làm & Trợ lý AI",
      sys_1_summary: "Nền tảng phân tích việc làm đa ngành lập chỉ mục hơn 25.000 tin tuyển dụng từ hơn 23 nguồn. Kết hợp Hybrid RAG (Qdrant vector 768 chiều + BM25 RRF), trợ lý SSE đa luồng với 6 công cụ MCP xác định, khử trùng lặp SimHash 64-bit và sổ cái ACID hai pha.",
      sys_2_role: "Phân tích thị trường lao động B2B",
      sys_2_summary: "Nền tảng đo lường nhu cầu tuyển dụng và mức lương cho doanh nghiệp. Vận hành bằng pipeline ETL Python chu kỳ 6 giờ, định danh pháp nhân, API Node.js phân quyền RBAC và lớp đệm Redis cho truy vấn thống kê.",
      sys_3_name: "Cổng định tuyến LLM & Kiểm định",
      sys_3_role: "Tối ưu chi phí & Cổng chất lượng",
      sys_3_summary: "Kiến trúc tách luồng LLM giữa chat SSE độ trễ thấp và trích xuất dữ liệu theo lô, kết hợp phân tích phụ thuộc AST Tree-sitter, kiểm thử hợp đồng không dữ liệu giả, Playwright E2E 3 kích thước màn hình và triển khai Blue-Green.",
      arch_title: "Kiến trúc AI-Native",
      arch_desc: "Các mẫu thiết kế cốt lõi đảm bảo độ chính xác truy hồi, công cụ xác định và an toàn giao dịch.",
      arch_tablist_label: "Các mẫu kiến trúc",
      tab_rag: "Hybrid RAG & MCP",
      tab_refinery: "Làm sạch dữ liệu & LLM",
      tab_acid: "Giao dịch ACID & E2E",
      rag_s1_k: "01 · Bảo vệ",
      rag_s1_v: "Định tuyến ý định chống chèn lệnh",
      rag_s2_k: "02 · Truy hồi",
      rag_s2_v: "Qdrant 768d + BM25 RRF",
      rag_s3_k: "03 · Xác thực",
      rag_s3_v: "6 công cụ MCP xác định",
      rag_s4_k: "04 · Truyền tải",
      rag_s4_v: "Luồng SSE đa kênh",
      rag_d1: "Hợp nhất vector ngữ nghĩa 768 chiều với tìm kiếm toàn văn BM25 trên PostgreSQL qua Reciprocal Rank Fusion để xếp hạng chính xác cả từ khóa lẫn ngữ cảnh.",
      rag_d2: "Giao toàn bộ phép tính, chuẩn hóa lương và truy vấn dữ liệu cho công cụ MCP xác định thay vì để LLM tự suy đoán.",
      rag_d3: "Lọc bỏ mảnh prompt nội bộ bằng van luồng trước khi token đi tới kênh SSE phía trình duyệt.",
      ref_s1_k: "01 · Thu thập",
      ref_s1_v: "Thu thập vi phân & Delta Set",
      ref_s2_k: "02 · Tiền lọc",
      ref_s2_v: "Regex dưới 1 mili-giây",
      ref_s3_k: "03 · Khử trùng",
      ref_s3_v: "SimHash 64-bit (Hamming <= 3)",
      ref_s4_k: "04 · Làm giàu",
      ref_s4_v: "Trích xuất LLM theo lô",
      ref_d1: "Loại bỏ tin rác, lừa đảo đặt cọc và bản ghi không đổi ngay tại Redis và Regex trước khi tốn token LLM.",
      ref_d2: "Tính dấu vân tay SimHash 64-bit liên sàn để gộp tin trùng lặp trong ngưỡng khoảng cách Hamming <= 3.",
      ref_d3: "Gom lô trích xuất JSON có cấu trúc và chấm điểm tin ảo trên mô hình độ trễ thấp, tách biệt luồng chat người dùng.",
      acid_s1_k: "01 · Khóa dòng",
      acid_s1_v: "Tạm giữ ACID theo dòng",
      acid_s2_k: "02 · Thực thi",
      acid_s2_v: "Gọi AI bất biến (Idempotent)",
      acid_s3_k: "03 · Đối soát",
      acid_s3_v: "Quyết toán hoặc hoàn tự động",
      acid_s4_k: "04 · Phát hành",
      acid_s4_v: "E2E 3 màn hình & Blue-Green",
      acid_d1: "Dùng khóa mức dòng trên PostgreSQL để tạm giữ số dư trước khi chạy AI và tự động hoàn tiền nếu nhà cung cấp lỗi.",
      acid_d2: "Lập đồ thị phụ thuộc AST trước khi tái cấu trúc mô-đun dùng chung và kiểm tra hợp đồng API thật trên cơ sở dữ liệu kiểm thử.",
      acid_d3: "Kiểm thử tự động bằng Playwright trên desktop, tablet và mobile trước khi chuyển luồng Nginx Blue-Green.",
      stack_title: "Công nghệ cốt lõi",
      stack_desc: "Ngăn xếp công nghệ sử dụng hằng ngày cho truy hồi ngữ nghĩa, backend, giao diện và vận hành.",
      stack_1_k: "AI & RAG",
      stack_2_k: "Backend & Dữ liệu",
      stack_3_k: "Frontend & Web",
      stack_4_k: "Hệ thống & Chất lượng",
      oss_title: "Đóng góp mã nguồn mở",
      oss_desc: "Một số Pull Request tiêu biểu trong hơn 50 đóng góp đã gộp trên TypeScript, Rust và Go.",
      oss_caption: "Danh sách Pull Request đã gộp tại Heliobond/frontend",
      oss_col_pr: "Pull Request",
      oss_col_issue: "Vấn đề xử lý",
      oss_col_fix: "Giải pháp kỹ thuật",
      pr_1_issue: "Biểu thức chính quy CSP nonce từ chối chuỗi Base64 hợp lệ và lỗi trợ năng",
      pr_1_fix: "Cập nhật regex hỗ trợ đủ ký tự Base64 (+, /, =) và cô lập thay đổi lockfile",
      pr_2_issue: "Cấu hình cứng allowHttp: false làm lỗi endpoint RPC HTTP cục bộ",
      pr_2_fix: "Thay cờ tĩnh bằng allowHttpFor(RPC_URL) và passphrase mạng động",
      pr_3_issue: "Xung đột cổng mạng khi chạy song song các bài kiểm thử E2E",
      pr_3_fix: "Cấp phát cổng động và tắt reuseExistingServer trong cấu hình Playwright",
      pr_4_issue: "Xê dịch bố cục (CLS) trên mobile tại khối hiển thị đầu trang",
      pr_4_fix: "Kết xuất SVG tĩnh từ SSR và cố định kích thước khung chứa bằng CSS",
      pr_5_issue: "Khẳng định gọi ABI hợp đồng Soroban bị lệch trong bộ kiểm thử",
      pr_5_fix: "Cố định fixture đặc tả hợp đồng và đối chiếu mọi Contract.call với ABI",
      contact_title: "Liên hệ",
      contact_desc: "Sẵn sàng trao đổi các vị trí Senior Software Engineer và AI-Native Systems.",
      copy_email: "Sao chép Email",
      copied_ok: "Đã sao chép lmduy2612@gmail.com.",
      copied_err: "Địa chỉ email: lmduy2612@gmail.com"
    }
  };

  let currentLang = "en";

  function applyLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    currentLang = lang in I18N ? lang : "en";

    document.documentElement.lang = currentLang;
    document.title = dict.doc_title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", dict.doc_desc);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && dict[key]) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.lang === currentLang ? "true" : "false");
    });

    try {
      localStorage.setItem("portfolio-lang", currentLang);
    } catch (e) {}
  }

  function initLanguage() {
    let initial = "en";
    try {
      const saved = localStorage.getItem("portfolio-lang");
      if (saved === "en" || saved === "vi") {
        initial = saved;
      }
    } catch (e) {}

    applyLanguage(initial);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if (nextLang && nextLang !== currentLang) {
          applyLanguage(nextLang);
        }
      });
    });
  }

  /* 2-State Theme Toggle (follows modern-web-guidance dark-mode-toggle) */
  function initThemeToggle() {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const toggleBtn = document.getElementById("theme-toggle");
    if (!meta || !toggleBtn) return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    function getSystemScheme() {
      return mediaQuery.matches ? "dark" : "light";
    }

    function getRenderedScheme() {
      if (meta.content === "light" || meta.content === "dark") {
        return meta.content;
      }
      return getSystemScheme();
    }

    toggleBtn.addEventListener("click", () => {
      const target = getRenderedScheme() === "dark" ? "light" : "dark";
      const systemScheme = getSystemScheme();

      if (target === systemScheme) {
        meta.content = "light dark";
        try {
          localStorage.removeItem("color-scheme");
        } catch (e) {}
      } else {
        meta.content = target;
        try {
          localStorage.setItem("color-scheme", target);
        } catch (e) {}
      }
    });

    window.addEventListener("storage", (event) => {
      if (event.key !== "color-scheme") return;
      if (event.newValue === "light" || event.newValue === "dark") {
        meta.content = event.newValue;
      } else {
        meta.content = "light dark";
      }
    });
  }

  /* Accessible ARIA Tabs */
  function initTabs() {
    const tablist = document.querySelector('[role="tablist"]');
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

    function activateTab(index, moveFocus) {
      tabs.forEach((tab, i) => {
        const selected = i === index;
        tab.setAttribute("aria-selected", selected ? "true" : "false");
        tab.tabIndex = selected ? 0 : -1;
        if (panels[i]) {
          panels[i].hidden = !selected;
        }
      });
      if (moveFocus) {
        tabs[index].focus();
      }
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(index, false));
      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(nextIndex, true);
        }
      });
    });
  }

  /* Copy Email with polite live-region feedback */
  function initCopyEmail() {
    const copyBtn = document.getElementById("copy-email");
    const statusEl = document.getElementById("copy-status");
    if (!copyBtn || !statusEl) return;

    let clearTimer = null;

    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "lmduy2612@gmail.com";
      const dict = I18N[currentLang] || I18N.en;

      if (clearTimer) clearTimeout(clearTimer);

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
          statusEl.textContent = dict.copied_ok;
        } else {
          statusEl.textContent = dict.copied_err;
        }
      } catch (e) {
        statusEl.textContent = dict.copied_err;
      }

      clearTimer = setTimeout(() => {
        statusEl.textContent = "";
      }, 4000);
    });
  }

  initLanguage();
  initThemeToggle();
  initTabs();
  initCopyEmail();
})();
