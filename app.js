(() => {
  "use strict";

  const SCHEME_KEY = "color-scheme";

  const storage = {
    set(key, value) {
      try { localStorage.setItem(key, value); } catch {}
    },
    remove(key) {
      try { localStorage.removeItem(key); } catch {}
    }
  };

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
        storage.remove(SCHEME_KEY);
      } else {
        applyTheme(target);
        storage.set(SCHEME_KEY, target);
      }
    });

    window.addEventListener("storage", (event) => {
      if (event.key !== SCHEME_KEY) return;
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

      if (clearTimer) clearTimeout(clearTimer);

      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(email);
          statusEl.textContent = `Copied ${email} to clipboard.`;
        } else {
          statusEl.textContent = `Email address: ${email}`;
        }
      } catch {
        statusEl.textContent = `Email address: ${email}`;
      }

      clearTimer = setTimeout(() => {
        statusEl.textContent = "";
      }, 4000);
    });
  }

  initThemeToggle();
  initTabs();
  initCopyEmail();
})();
