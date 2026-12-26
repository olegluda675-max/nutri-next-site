/* Общая логика сайта Nutri Next */
(function () {
  const burger = document.querySelector(".burger-btn");
  const nav = document.querySelector(".main-nav");
  if (burger && nav) {
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
        burger.focus();
      }
    });
  }

  // Toast-уведомление
  let toastTimer = null;
  window.nnToast = function (text) {
    let el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  };

  // Копирование текста / почты
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const text = btn.getAttribute("data-copy");
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      window.nnToast("Скопировано: " + text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      window.nnToast("Скопировано: " + text);
    }
  });

  // Фильтрация событий 2026 на странице мероприятий
  const filterBtns = document.querySelectorAll("[data-event-filter]");
  const eventRows = document.querySelectorAll("[data-event-type]");
  if (filterBtns.length && eventRows.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-event-filter");
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        eventRows.forEach((row) => {
          const type = row.getAttribute("data-event-type");
          const show = filter === "all" || type === filter;
          row.style.display = show ? "" : "none";
        });
      });
    });
  }
})();
