(() => {
  "use strict";

  const STORAGE_KEYS = {
    lang: "portfolio-lang",
    scheme: "color-scheme"
  };

  const storage = {
    get(key) {
      try { return localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch {}
    },
    remove(key) {
      try { localStorage.removeItem(key); } catch {}
    }
  };

  /* English copy lives solely in index.html (SSOT) and is captured lazily on first switch to VI. */
  const VI_MESSAGES = {
    doc_title: "Duy Lương (@lmduy2612) — Kỹ sư Phần mềm Cấp cao Freelance · Hệ thống AI-Native",
    doc_desc: "Duy Lương (@lmduy2612) — Kỹ sư Phần mềm Cấp cao nhận dự án freelance & hợp đồng từ xa: hệ thống Hybrid RAG, đường ống LLM thời gian thực và kiến trúc Backend phân tán.",
    skip: "Chuyển tới nội dung chính",
    nav_systems: "Hệ thống",
    nav_architecture: "Kiến trúc",
    nav_stack: "Công nghệ",
    nav_oss: "Mã nguồn mở",
    lang_switcher_label: "Chuyển ngôn ngữ",
    theme_to_dark: "Chuyển sang giao diện tối",
    theme_to_light: "Chuyển sang giao diện sáng",
    hero_title: "Kỹ sư Phần mềm Cấp cao xây dựng hệ thống AI-Native.",
    hero_lead: "Sẵn sàng nhận dự án freelance & hợp đồng từ xa toàn cầu — thiết kế hệ thống Hybrid RAG, luồng xử lý LLM thời gian thực và backend phân tán vận hành ổn định từ Việt Nam.",
    hero_cta: "Bắt đầu dự án",
    hero_systems: "Xem hệ thống",
    hero_github: "Hồ sơ GitHub",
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
    ref_s3_v: "SimHash 64-bit (Hamming \u2264 3)",
    ref_s4_k: "04 · Làm giàu",
    ref_s4_v: "Trích xuất LLM theo lô",
    ref_d1: "Loại bỏ tin rác, lừa đảo đặt cọc và bản ghi không đổi ngay tại Redis và Regex trước khi tốn token LLM.",
    ref_d2: "Tính dấu vân tay SimHash 64-bit liên sàn để gộp tin trùng lặp trong ngưỡng khoảng cách Hamming \u2264 3.",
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
    contact_title: "Liên hệ Freelance & Hợp đồng",
    contact_desc: "Sẵn sàng nhận dự án freelance, hợp đồng và tư vấn kỹ thuật từ xa toàn cầu — Hybrid RAG, đường ống LLM và backend phân tán.",
    copy_email: "Sao chép Email"
  };

  const COPY_FEEDBACK = {
    en: {
      ok: (email) => `Copied ${email} to clipboard.`,
      err: (email) => `Email address: ${email}`
    },
    vi: {
      ok: (email) => `Đã sao chép ${email}.`,
      err: (email) => `Địa chỉ email: ${email}`
    }
  };

  let currentLang = "en";

  function initLanguage() {
    const langSwitch = document.querySelector(".lang-switch");
    const langBtns = langSwitch ? Array.from(langSwitch.querySelectorAll(".lang-btn")) : [];
    const metaDesc = document.querySelector('meta[name="description"]');

    let enMeta = null;
    let textBindings = null;
    let ariaBindings = null;

    function captureEnglishOnce() {
      if (enMeta) return;
      enMeta = {
        title: document.title,
        desc: metaDesc ? metaDesc.getAttribute("content") || "" : ""
      };
      textBindings = Array.from(document.querySelectorAll("[data-i18n]"), (el) => ({
        el,
        key: el.dataset.i18n,
        en: el.textContent
      }));
      ariaBindings = Array.from(document.querySelectorAll("[data-i18n-aria]"), (el) => ({
        el,
        key: el.dataset.i18nAria,
        en: el.getAttribute("aria-label") || ""
      }));
    }

    function applyLanguage(lang, persist = true) {
      const target = lang === "vi" ? "vi" : "en";
      currentLang = target;

      /* Fast path: initial HTML is already English, so avoid 90+ DOM writes on load. */
      if (target === "en" && !enMeta) {
        if (persist) storage.set(STORAGE_KEYS.lang, target);
        return;
      }

      captureEnglishOnce();
      const useVi = target === "vi";

      document.documentElement.lang = target;
      document.title = useVi ? VI_MESSAGES.doc_title : enMeta.title;
      if (metaDesc) {
        metaDesc.setAttribute("content", useVi ? VI_MESSAGES.doc_desc : enMeta.desc);
      }

      for (const { el, key, en } of textBindings) {
        el.textContent = useVi ? (VI_MESSAGES[key] ?? en) : en;
      }
      for (const { el, key, en } of ariaBindings) {
        el.setAttribute("aria-label", useVi ? (VI_MESSAGES[key] ?? en) : en);
      }
      for (const btn of langBtns) {
        btn.setAttribute("aria-pressed", String(btn.dataset.lang === target));
      }

      if (persist) storage.set(STORAGE_KEYS.lang, target);
    }

    const saved = storage.get(STORAGE_KEYS.lang);
    if (saved === "vi") {
      applyLanguage("vi", false);
    }

    langSwitch?.addEventListener("click", (event) => {
      const btn = event.target.closest(".lang-btn");
      const nextLang = btn?.dataset.lang;
      if (nextLang && nextLang !== currentLang) {
        applyLanguage(nextLang);
      }
    });

    window.addEventListener("storage", (event) => {
      if (event.key !== STORAGE_KEYS.lang) return;
      const nextLang = event.newValue === "vi" ? "vi" : "en";
      if (nextLang !== currentLang) {
        applyLanguage(nextLang, false);
      }
    });
  }

  /* 2-State Theme Toggle synced with <meta name="color-scheme"> and html[data-theme] */
  function initThemeToggle() {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const toggleBtn = document.getElementById("theme-toggle");
    if (!meta || !toggleBtn) return;

    const root = document.documentElement;
    const darkMedia = window.matchMedia("(prefers-color-scheme: dark)");

    const getSystemScheme = () => (darkMedia.matches ? "dark" : "light");

    const getRenderedScheme = () => (
      meta.content === "light" || meta.content === "dark" ? meta.content : getSystemScheme()
    );

    function applyTheme(scheme) {
      if (scheme === "light" || scheme === "dark") {
        meta.content = scheme;
        root.dataset.theme = scheme;
      } else {
        meta.content = "light dark";
        delete root.dataset.theme;
      }
    }

    toggleBtn.addEventListener("click", () => {
      const target = getRenderedScheme() === "dark" ? "light" : "dark";
      if (target === getSystemScheme()) {
        applyTheme(null);
        storage.remove(STORAGE_KEYS.scheme);
      } else {
        applyTheme(target);
        storage.set(STORAGE_KEYS.scheme, target);
      }
    });

    window.addEventListener("storage", (event) => {
      if (event.key !== STORAGE_KEYS.scheme) return;
      applyTheme(event.newValue === "light" || event.newValue === "dark" ? event.newValue : null);
    });
  }

  /* Accessible ARIA Tabs with delegated events & O(1) DOM updates */
  function initTabs() {
    const tablist = document.querySelector('[role="tablist"]');
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));
    let activeIndex = Math.max(0, tabs.findIndex((t) => t.getAttribute("aria-selected") === "true"));

    function activateTab(nextIndex, moveFocus) {
      if (nextIndex === activeIndex) {
        if (moveFocus) tabs[nextIndex].focus();
        return;
      }

      const prevTab = tabs[activeIndex];
      const nextTab = tabs[nextIndex];

      prevTab.setAttribute("aria-selected", "false");
      prevTab.tabIndex = -1;
      if (panels[activeIndex]) panels[activeIndex].hidden = true;

      nextTab.setAttribute("aria-selected", "true");
      nextTab.tabIndex = 0;
      if (panels[nextIndex]) panels[nextIndex].hidden = false;

      activeIndex = nextIndex;
      if (moveFocus) nextTab.focus();
    }

    tablist.addEventListener("click", (event) => {
      const tab = event.target.closest('[role="tab"]');
      const index = tab ? tabs.indexOf(tab) : -1;
      if (index !== -1) activateTab(index, false);
    });

    tablist.addEventListener("keydown", (event) => {
      const tab = event.target.closest('[role="tab"]');
      const index = tab ? tabs.indexOf(tab) : -1;
      if (index === -1) return;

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
  }

  /* Copy Email with polite live-region feedback */
  function initCopyEmail() {
    const copyBtn = document.getElementById("copy-email");
    const statusEl = document.getElementById("copy-status");
    if (!copyBtn || !statusEl) return;

    let clearTimer = null;

    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "lmduy2612@gmail.com";
      const messages = COPY_FEEDBACK[currentLang] || COPY_FEEDBACK.en;

      if (clearTimer) clearTimeout(clearTimer);

      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(email);
          statusEl.textContent = messages.ok(email);
        } else {
          statusEl.textContent = messages.err(email);
        }
      } catch {
        statusEl.textContent = messages.err(email);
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
