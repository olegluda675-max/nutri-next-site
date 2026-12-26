/* Nutri Next — вкладки деловой программы и форматов участия, фильтр треков по аудитории */
(function () {
  function initTabs(group) {
    const tabs = Array.from(group.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;
    const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls")));
    function select(idx, focus) {
      tabs.forEach((t, i) => {
        const on = i === idx;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        if (panels[i]) panels[i].hidden = !on;
      });
      if (focus) tabs[idx].focus();
    }
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(i, false));
      t.addEventListener("keydown", (e) => {
        const vertical = group.getAttribute("aria-orientation") === "vertical";
        const next = vertical ? "ArrowDown" : "ArrowRight";
        const prev = vertical ? "ArrowUp" : "ArrowLeft";
        let n = null;
        if (e.key === next) n = (i + 1) % tabs.length;
        else if (e.key === prev) n = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") n = 0;
        else if (e.key === "End") n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); select(n, true); }
      });
    });
    const current = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
    select(current < 0 ? 0 : current, false);
  }

  function initFilter(box) {
    const chips = Array.from(box.querySelectorAll("[data-cg-aud]"));
    const cards = Array.from(box.querySelectorAll("[data-cg-auds]"));
    const out = box.querySelector("[data-cg-count]");
    function apply(aud) {
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c.getAttribute("data-cg-aud") === aud)));
      let shown = 0;
      cards.forEach((card) => {
        const list = (card.getAttribute("data-cg-auds") || "").split(/\s+/);
        const match = aud === "all" || list.includes(aud);
        card.classList.toggle("is-dim", !match);
        card.classList.toggle("is-match", aud !== "all" && match);
        card.querySelectorAll("[data-cg-tag]").forEach((tag) => {
          tag.classList.toggle("is-on", aud !== "all" && tag.getAttribute("data-cg-tag") === aud);
        });
        if (match) shown++;
      });
      if (out) {
        const label = chips.find((c) => c.getAttribute("data-cg-aud") === aud);
        out.textContent = aud === "all"
          ? "Показаны все треки: " + cards.length
          : "Треки для аудитории «" + (label ? label.textContent.trim() : "") + "»: " + shown + " из " + cards.length;
      }
    }
    chips.forEach((c) => c.addEventListener("click", () => apply(c.getAttribute("data-cg-aud"))));
    apply("all");
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-cg-tabs]").forEach(initTabs);
    document.querySelectorAll("[data-cg-filter]").forEach(initFilter);
  });
  if (document.readyState !== "loading") {
    document.querySelectorAll("[data-cg-tabs]").forEach(initTabs);
    document.querySelectorAll("[data-cg-filter]").forEach(initFilter);
  }
})();
