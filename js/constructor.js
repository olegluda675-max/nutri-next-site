/* Интерактивная модель программы двух конференций Nutri Next */
(function () {
  const roots = document.querySelectorAll("[data-nn-constructor]");
  if (!roots.length || !window.NN_DATA) return;

  const prefersReduced = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ROUTE_KEY = "nn_personal_route_v1";
  const loadRoute = () => {
    try {
      const raw = localStorage.getItem(ROUTE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };
  const saveRoute = (items) => {
    try {
      localStorage.setItem(ROUTE_KEY, JSON.stringify(items));
    } catch {}
  };

  function gearPath(cx, cy, rOuter, rInner, teeth) {
    const pts = [];
    const step = (Math.PI * 2) / teeth;
    for (let i = 0; i < teeth; i++) {
      const a0 = i * step;
      const a1 = a0 + step * 0.22;
      const a2 = a0 + step * 0.34;
      const a3 = a0 + step * 0.66;
      const a4 = a0 + step * 0.78;
      pts.push([cx + Math.cos(a0) * rInner, cy + Math.sin(a0) * rInner]);
      pts.push([cx + Math.cos(a1) * rOuter, cy + Math.sin(a1) * rOuter]);
      pts.push([cx + Math.cos(a2) * rOuter, cy + Math.sin(a2) * rOuter]);
      pts.push([cx + Math.cos(a3) * rInner, cy + Math.sin(a3) * rInner]);
      pts.push([cx + Math.cos(a4) * rInner, cy + Math.sin(a4) * rInner]);
    }
    return pts.map((p, idx) => (idx === 0 ? "M" : "L") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ") + " Z";
  }

  function buildGearSvg(cls, rOuter, rInner, teeth) {
    const d = gearPath(100, 100, rOuter, rInner, teeth);
    return `<svg class="mech-gear ${cls}" viewBox="0 0 200 200" aria-hidden="true">
      <path d="${d}" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2.4"/>
      <circle cx="100" cy="100" r="${(rInner * 0.68).toFixed(1)}" fill="none" stroke="currentColor" stroke-width="2"/>
      <circle cx="100" cy="100" r="${(rInner * 0.28).toFixed(1)}" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="2"/>
    </svg>`;
  }

  function buildBottleSvg(conf, lockedSet, focusedIdx, uid) {
    const isComplete = lockedSet.size === 4;
    const isFilled = (i) => lockedSet.has(i);
    const clipId = "nnBottleClip_" + uid;
    const glassGrad = "nnGlassGrad_" + uid;
    const capGrad = "nnCapGrad_" + uid;
    const strawGrad = "nnStrawGrad_" + uid;
    const grainGrad = "nnGrainGrad_" + uid;
    const prebioGrad = "nnPrebioGrad_" + uid;
    const yogGrad = "nnYogGrad_" + uid;
    const ringGrad = "nnRingGrad_" + uid;

    return `
    <svg viewBox="0 0 300 480" role="img" aria-label="Интерактивная модель бутылочки конференции ${conf.shortTitle}">
      <defs>
        <clipPath id="${clipId}">
          <path d="M116 86 L184 86 L184 128 C184 148 228 164 228 206 L228 424 A26 26 0 0 1 202 450 L98 450 A26 26 0 0 1 72 424 L72 206 C72 164 116 148 116 128 Z"/>
        </clipPath>
        <linearGradient id="${glassGrad}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.22"/>
          <stop offset="45%" stop-color="#5FE3D0" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#15C39E" stop-opacity="0.16"/>
        </linearGradient>
        <linearGradient id="${capGrad}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffe07d"/>
          <stop offset="55%" stop-color="#ffae33"/>
          <stop offset="100%" stop-color="#e87e1c"/>
        </linearGradient>
        <linearGradient id="${strawGrad}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#e02552"/>
          <stop offset="50%" stop-color="#ff4d6d"/>
          <stop offset="100%" stop-color="#c91f48"/>
        </linearGradient>
        <linearGradient id="${prebioGrad}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#7fd321"/>
          <stop offset="55%" stop-color="#a6f052"/>
          <stop offset="100%" stop-color="#6ac218"/>
        </linearGradient>
        <linearGradient id="${grainGrad}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#f2a227"/>
          <stop offset="50%" stop-color="#ffd05c"/>
          <stop offset="100%" stop-color="#df8c16"/>
        </linearGradient>
        <linearGradient id="${yogGrad}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#f5ede1"/>
          <stop offset="45%" stop-color="#fffdf8"/>
          <stop offset="100%" stop-color="#e7ddce"/>
        </linearGradient>
        <linearGradient id="${ringGrad}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3FA2F6"/>
          <stop offset="35%" stop-color="#96E246"/>
          <stop offset="68%" stop-color="#FFBE3C"/>
          <stop offset="100%" stop-color="#FF586E"/>
        </linearGradient>
      </defs>

      <!-- Тень и кольцо завершённой сборки -->
      <ellipse cx="150" cy="458" rx="88" ry="14" fill="#04161F" opacity="0.65"/>
      <ellipse class="bottle-complete-ring ${isComplete ? "active" : ""}" cx="150" cy="262" rx="122" ry="206" transform="rotate(-7 150 262)" fill="none" stroke="url(#${ringGrad})" stroke-width="2.4" stroke-dasharray="10 8"/>

      <g transform="rotate(-7 150 260)">
        <!-- Пустой стеклянный корпус -->
        <path d="M116 86 L184 86 L184 128 C184 148 228 164 228 206 L228 424 A26 26 0 0 1 202 450 L98 450 A26 26 0 0 1 72 424 L72 206 C72 164 116 148 116 128 Z" fill="url(#${glassGrad})" stroke="rgba(183,203,214,0.45)" stroke-width="2.2"/>

        <!-- Направляющие слоёв (видны до сборки) -->
        <g clip-path="url(#${clipId})" opacity="${isComplete ? 0 : 0.28}">
          <line x1="65" y1="362" x2="235" y2="362" stroke="#5FE3D0" stroke-width="1.5" stroke-dasharray="5 5"/>
          <line x1="65" y1="296" x2="235" y2="296" stroke="#96E246" stroke-width="1.5" stroke-dasharray="5 5"/>
          <line x1="65" y1="234" x2="235" y2="234" stroke="#FFBE3C" stroke-width="1.5" stroke-dasharray="5 5"/>
          <line x1="65" y1="168" x2="235" y2="168" stroke="#FF586E" stroke-width="1.5" stroke-dasharray="5 5"/>
        </g>

        <!-- СЛОИ ВНУТРИ БУТЫЛОЧКИ -->
        <g clip-path="url(#${clipId})">
          <!-- Слой 01: Основа (йогурт, снизу) -->
          <g class="bottle-layer-group ${isFilled(0) ? "is-filled" : "is-empty"} ${focusedIdx === 0 ? "is-focused" : ""}" data-bottle-layer="0" tabindex="0" role="button" aria-label="Слой 01: Основа — ${conf.sections[0].title}">
            <path d="M68 362 Q115 352 150 364 T232 360 L232 456 L68 456 Z" fill="url(#${yogGrad})"/>
            <path d="M76 392 Q128 380 175 394 T224 386" fill="none" stroke="#e4d6c0" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
            <path d="M84 420 Q135 408 182 424 T220 416" fill="none" stroke="#e8dcc8" stroke-width="3.5" stroke-linecap="round" opacity="0.75"/>
            <rect x="70" y="360" width="160" height="4" fill="#5FE3D0" opacity="0.75"/>
          </g>

          <!-- Слой 02: Функциональный ингредиент (лаймовый пребиотик) -->
          <g class="bottle-layer-group ${isFilled(1) ? "is-filled" : "is-empty"} ${focusedIdx === 1 ? "is-focused" : ""}" data-bottle-layer="1" tabindex="0" role="button" aria-label="Слой 02: Функциональный ингредиент — ${conf.sections[1].title}">
            <path d="M68 298 Q112 288 152 300 T232 296 L232 364 Q188 358 148 366 T68 362 Z" fill="url(#${prebioGrad})"/>
            <circle cx="102" cy="322" r="5" fill="#e8ffbd" opacity="0.8"/>
            <circle cx="128" cy="340" r="4" fill="#e8ffbd" opacity="0.7"/>
            <circle cx="176" cy="320" r="6" fill="#e8ffbd" opacity="0.72"/>
            <circle cx="198" cy="342" r="4.5" fill="#e8ffbd" opacity="0.65"/>
            <circle cx="152" cy="328" r="3.5" fill="#ffffff" opacity="0.6"/>
          </g>

          <!-- Слой 03: Белок и клетчатка (злаки и гранола) -->
          <g class="bottle-layer-group ${isFilled(2) ? "is-filled" : "is-empty"} ${focusedIdx === 2 ? "is-focused" : ""}" data-bottle-layer="2" tabindex="0" role="button" aria-label="Слой 03: Белок и клетчатка — ${conf.sections[2].title}">
            <path d="M68 234 Q114 224 152 236 T232 232 L232 300 Q188 292 148 302 T68 298 Z" fill="url(#${grainGrad})"/>
            <ellipse cx="104" cy="256" rx="11" ry="5" transform="rotate(-18 104 256)" fill="#c97210" opacity="0.85"/>
            <ellipse cx="136" cy="272" rx="10" ry="4.5" transform="rotate(24 136 272)" fill="#b8650c" opacity="0.8"/>
            <ellipse cx="172" cy="254" rx="12" ry="5.5" transform="rotate(-32 172 254)" fill="#cf7d18" opacity="0.88"/>
            <ellipse cx="200" cy="274" rx="9" ry="4.5" transform="rotate(14 200 274)" fill="#b8650c" opacity="0.82"/>
            <ellipse cx="150" cy="284" rx="8" ry="4" transform="rotate(-10 150 284)" fill="#d68b24" opacity="0.75"/>
          </g>

          <!-- Слой 04: Вкус (клубника) -->
          <g class="bottle-layer-group ${isFilled(3) ? "is-filled" : "is-empty"} ${focusedIdx === 3 ? "is-focused" : ""}" data-bottle-layer="3" tabindex="0" role="button" aria-label="Слой 04: Вкус — ${conf.sections[3].title}">
            <path d="M68 166 Q114 156 150 168 T232 164 L232 236 Q188 228 148 238 T68 234 Z" fill="url(#${strawGrad})"/>
            <!-- Ломтики клубники -->
            <g transform="translate(108 196) rotate(-14)">
              <ellipse cx="0" cy="0" rx="16" ry="20" fill="#ff738a"/>
              <ellipse cx="0" cy="2" rx="10" ry="13" fill="#ffd9df"/>
              <circle cx="-5" cy="-4" r="1.4" fill="#d91e46"/>
              <circle cx="5" cy="-2" r="1.4" fill="#d91e46"/>
              <circle cx="0" cy="8" r="1.4" fill="#d91e46"/>
            </g>
            <g transform="translate(160 202) rotate(16)">
              <ellipse cx="0" cy="0" rx="18" ry="22" fill="#ff2e58"/>
              <ellipse cx="0" cy="3" rx="11" ry="14" fill="#ffc2cd"/>
              <circle cx="-6" cy="-5" r="1.5" fill="#9c0d2d"/>
              <circle cx="6" cy="-3" r="1.5" fill="#9c0d2d"/>
              <circle cx="0" cy="9" r="1.5" fill="#9c0d2d"/>
            </g>
            <g transform="translate(196 188) rotate(8)">
              <ellipse cx="0" cy="0" rx="13" ry="16" fill="#ff667e"/>
              <ellipse cx="0" cy="2" rx="7" ry="10" fill="#ffe0e5"/>
            </g>
            <!-- Листочек сверху -->
            <path d="M132 166 Q124 142 146 138 Q154 156 132 166 Z" fill="#63d12c"/>
            <path d="M168 164 Q180 140 198 148 Q186 164 168 164 Z" fill="#82e83c"/>
          </g>
        </g>

        <!-- Фирменная этикетка на бутылочке -->
        <g>
          <rect x="88" y="256" width="124" height="106" rx="12" fill="rgba(255,252,247,0.95)" stroke="${conf.accent}" stroke-width="2.5"/>
          <text x="150" y="286" text-anchor="middle" font-family="Unbounded, Montserrat, sans-serif" font-size="16" font-weight="700" fill="#07202E">Nutri Next</text>
          <text x="150" y="306" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="800" letter-spacing="1.6" fill="#A8683F">НУТРИ НЕКСТ</text>
          <line x1="106" y1="316" x2="194" y2="316" stroke="rgba(27,16,64,0.16)" stroke-width="1"/>
          <text x="150" y="332" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#0E8F74">Не просто еда</text>
          <text x="150" y="349" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="800" fill="${conf.id === 'racion' ? '#0E8F74' : '#A8683F'}">${conf.shortTitle}</text>
        </g>

        <!-- Стеклянный блик и контур -->
        <path d="M92 204 L92 418" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity="0.28"/>
        <circle cx="92" cy="182" r="4.5" fill="#ffffff" opacity="0.4"/>
        <path d="M116 86 L184 86 L184 128 C184 148 228 164 228 206 L228 424 A26 26 0 0 1 202 450 L98 450 A26 26 0 0 1 72 424 L72 206 C72 164 116 148 116 128 Z" fill="none" stroke="rgba(214,236,240,0.68)" stroke-width="2.5"/>
        <!-- Кольцо горлышка -->
        <rect x="110" y="84" width="80" height="10" rx="5" fill="#fffaf2" stroke="#0E3346" stroke-width="2"/>

        <!-- Крышка (закрывается при 4/4) -->
        <g class="bottle-cap-group ${isComplete ? "is-closed" : "is-open"}">
          <path d="M150 48 Q166 18 192 26 Q180 48 150 48 Z" fill="#82e23b"/>
          <path d="M148 48 Q138 26 124 32 Q132 46 148 48 Z" fill="#52c41a"/>
          <rect x="106" y="50" width="88" height="36" rx="10" fill="url(#${capGrad})" stroke="#0E3346" stroke-width="2.5"/>
          <line x1="122" y1="56" x2="122" y2="80" stroke="#a6520e" stroke-width="2" opacity="0.45"/>
          <line x1="136" y1="56" x2="136" y2="80" stroke="#a6520e" stroke-width="2" opacity="0.45"/>
          <line x1="150" y1="56" x2="150" y2="80" stroke="#a6520e" stroke-width="2" opacity="0.45"/>
          <line x1="164" y1="56" x2="164" y2="80" stroke="#a6520e" stroke-width="2" opacity="0.45"/>
          <line x1="178" y1="56" x2="178" y2="80" stroke="#a6520e" stroke-width="2" opacity="0.45"/>
        </g>
      </g>
    </svg>`;
  }

  function createConstructor(root, index) {
    const fixedMode = root.getAttribute("data-fixed-mode"); // "racion" | "zdorovie" | null
    const initialMode = fixedMode || "zdorovie";
    const initialPreset = root.getAttribute("data-initial-locked"); // optional e.g. "0,1"

    let state = {
      mode: initialMode, // "racion" | "zdorovie" | "compare"
      locked: new Set(
        initialPreset
          ? initialPreset.split(",").map((x) => Number(x.trim())).filter((n) => !Number.isNaN(n))
          : []
      ),
      focused: 0,
      moving: false,
      autoTimer: null,
      route: loadRoute()
    };

    const looseOffsets = [
      { x: "20px", y: "-3px", r: "-1.3deg" },
      { x: "-14px", y: "2px", r: "1.2deg" },
      { x: "24px", y: "-2px", r: "-1deg" },
      { x: "-10px", y: "3px", r: "1.4deg" }
    ];

    function stopAuto() {
      if (state.autoTimer) {
        clearInterval(state.autoTimer);
        state.autoTimer = null;
      }
      state.moving = false;
    }

    function pulseMoving() {
      if (prefersReduced()) return;
      state.moving = true;
      const mech = root.querySelector(".mechanism-stage");
      if (mech) mech.classList.add("is-moving");
      clearTimeout(root._moveTimer);
      root._moveTimer = setTimeout(() => {
        if (!state.autoTimer) {
          state.moving = false;
          const m = root.querySelector(".mechanism-stage");
          if (m) m.classList.remove("is-moving");
        }
      }, 1100);
    }

    function lockSection(idx, justSnapped = true) {
      if (state.mode === "compare") return;
      if (!state.locked.has(idx)) {
        state.locked.add(idx);
        pulseMoving();
      }
      state.focused = idx;
      render(justSnapped ? idx : -1);
    }

    function startAutoAssemble() {
      stopAuto();
      if (state.mode === "compare") state.mode = fixedMode || "zdorovie";
      state.locked = new Set();
      state.focused = 0;

      if (prefersReduced()) {
        state.locked = new Set([0, 1, 2, 3]);
        render(-1);
        return;
      }

      state.moving = true;
      render(-1);
      let step = 0;
      const runStep = () => {
        if (step >= 4) {
          stopAuto();
          render(-1);
          return;
        }
        state.locked.add(step);
        state.focused = step;
        render(step);
        step++;
      };
      setTimeout(() => {
        runStep();
        state.autoTimer = setInterval(runStep, 680);
      }, 180);
    }

    function toggleRouteItem(confId, secIdx) {
      const conf = window.NN_DATA.conferences[confId];
      const sec = conf.sections[secIdx];
      const key = confId + ":" + sec.num;
      const exists = state.route.findIndex((item) => item.key === key);
      if (exists >= 0) {
        state.route.splice(exists, 1);
        if (window.nnToast) window.nnToast("Убрано из маршрута: " + sec.title);
      } else {
        state.route.push({
          key,
          confId,
          confShort: conf.shortTitle,
          num: sec.num,
          title: sec.title,
          color: sec.color
        });
        if (window.nnToast) window.nnToast("Добавлено в маршрут: " + conf.shortTitle + " · " + sec.title);
      }
      saveRoute(state.route);
      render(-1);
    }

    function buildMailtoRoute() {
      const lines = state.route.map(
        (item) => "• Конференция Nutri Next — " + item.confShort + " — Секция " + item.num + " «" + item.title + "»"
      );
      const subject = encodeURIComponent("Запрос по выбранному маршруту Nutri Next");
      const body = encodeURIComponent(
        "Здравствуйте! Интересуют следующие секции конференций Nutri Next:\n\n" +
        lines.join("\n") +
        "\n\nПрошу направить подробности об участии."
      );
      return "mailto:" + window.NN_DATA.emails.official + "?subject=" + subject + "&body=" + body;
    }

    function render(snappedIdx) {
      const isCompare = state.mode === "compare";
      const conf = window.NN_DATA.conferences[isCompare ? "racion" : state.mode];
      const count = state.locked.size;
      const complete = count === 4;

      const tabsHtml = fixedMode
        ? ""
        : `<div class="conf-tabs" role="tablist" aria-label="Выбор модели конференции">
            <button type="button" class="conf-tab ${state.mode === "zdorovie" ? "active" : ""}" data-mode="zdorovie" role="tab" aria-selected="${state.mode === "zdorovie"}" style="--tab-col:#E0A57A">
              <span class="tab-dot"></span>Здоровье · 25–26 марта · Воронеж
            </button>
            <button type="button" class="conf-tab ${state.mode === "racion" ? "active" : ""}" data-mode="racion" role="tab" aria-selected="${state.mode === "racion"}" style="--tab-col:#5FE3D0">
              <span class="tab-dot"></span>Рацион · 22 апреля · Москва
            </button>
            <button type="button" class="conf-tab ${state.mode === "compare" ? "active" : ""}" data-mode="compare" role="tab" aria-selected="${state.mode === "compare"}" style="--tab-col:#5FE3D0">
              <span class="tab-dot"></span>Сравнить обе модели
            </button>
          </div>`;

      const controlsHtml = isCompare
        ? `<div class="constructor-controls">
            <button type="button" class="btn btn-primary btn-sm" data-action="back-single">Вернуться к сборке</button>
          </div>`
        : `<div class="constructor-controls">
            <span class="progress-chip ${complete ? "complete" : ""}">${complete ? "✓ Модель собрана · 4/4" : "Сборка: " + count + " / 4"}</span>
            <button type="button" class="btn btn-primary btn-sm" data-action="assemble">${complete ? "↻ Повторить сборку" : "▶ Запустить сборку"}</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="step" ${complete ? "disabled style=\"opacity:.45;cursor:not-allowed\"" : ""}>Шаг +1</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="reset">Разобрать</button>
          </div>`;

      let bodyHtml = "";

      if (isCompare) {
        const rac = window.NN_DATA.conferences.racion;
        const zdr = window.NN_DATA.conferences.zdorovie;
        bodyHtml = `
          <div class="compare-grid">
            ${[rac, zdr].map((c) => `
              <div class="compare-col" style="--col-accent:${c.accent}">
                <div class="compare-col-head">
                  <div>
                    <h3>${c.shortTitle}</h3>
                    <div class="mech-meta"><span class="mech-meta-tag">${c.month}</span><span class="mech-meta-tag">${c.city} · ${c.venue}</span></div>
                  </div>
                  <a class="btn btn-secondary btn-sm" href="${c.page}">Подробнее →</a>
                </div>
                ${c.sections.map((s) => `
                  <div class="compare-row" style="--piece-color:${s.color}">
                    <span class="piece-num" style="width:36px;height:36px;font-size:12px">${s.num}</span>
                    <div>
                      <strong>${s.title}</strong>
                      <span>${s.subtitle}</span>
                      <span class="piece-layer-tag" style="--piece-color:${s.color};--piece-soft:${s.soft}">Слой: ${s.layer}</span>
                    </div>
                  </div>
                `).join("")}
              </div>
            `).join("")}
          </div>
          <p class="bottle-hint mt-16">Обе конференции построены по единой четырёхслойной логике моделирования питания: Основа → Функциональный ингредиент → Белок и клетчатка → Вкус.</p>
        `;
      } else {
        const sec = conf.sections[state.focused] || conf.sections[0];
        const inRoute = state.route.some((item) => item.key === conf.id + ":" + sec.num);
        const statusMsg =
          count === 0
            ? "Нажимайте на детали-секции справа, слои бутылочки слева или кнопку «Запустить сборку»."
            : complete
              ? "Все 4 секции сцепились в единый механизм, крышка модели закрыта. Выберите любую секцию для деталей."
              : "Собрано " + count + " из 4 секций. Нажмите следующую деталь, чтобы заполнить слой «" + (conf.sections.find((_, i) => !state.locked.has(i))?.layer || "") + "».";

        bodyHtml = `
          <div class="constructor-stage">
            <div class="bottle-stage">
              <div class="bottle-svg-wrap">
                ${buildBottleSvg(conf, state.locked, state.focused, index)}
              </div>
              <p class="bottle-hint">
                ${complete
                  ? "Бутылочка собрана целиком · нажмите на слой, чтобы открыть секцию"
                  : "Модель конференции · каждый слой заполняется при установке секции"}
              </p>
            </div>

            <div class="mechanism-stage ${state.moving ? "is-moving" : ""} ${complete ? "is-complete" : ""}">
              <div class="mech-gears-bg">
                ${buildGearSvg("mech-gear-1", 86, 68, 16)}
                ${buildGearSvg("mech-gear-2", 80, 60, 11)}
                ${buildGearSvg("mech-gear-3", 84, 65, 14)}
              </div>

              <div>
                <div class="mech-header">
                  <div class="mech-title-block">
                    <h3>${conf.title}</h3>
                    <div class="mech-meta">
                      <span class="mech-meta-tag">${conf.month}</span>
                      <span class="mech-meta-tag">${conf.city}</span>
                      <span class="mech-meta-tag">${conf.venue}</span>
                    </div>
                  </div>
                  ${fixedMode ? "" : `<a class="btn btn-secondary btn-sm" href="${conf.page}">Страница конференции →</a>`}
                </div>

                <div class="assembly-meter" aria-hidden="true">
                  <div class="assembly-meter-fill" style="width:${(count / 4) * 100}%"></div>
                </div>

                <div class="puzzle-spine">
                  ${conf.sections.map((s, idx) => {
                    const locked = state.locked.has(idx);
                    const active = state.focused === idx;
                    const off = looseOffsets[idx];
                    return `
                      <div class="puzzle-slot-row" style="--piece-color:${s.color};--piece-soft:${s.soft};--piece-glow:${s.glow}">
                        <div class="puzzle-socket" data-socket="${idx}" aria-hidden="true">
                          <span class="socket-badge">${s.num}</span>
                          <span>Слот ${s.num} · ${s.layer}</span>
                          <span>Установить</span>
                        </div>
                        <button
                          type="button"
                          class="puzzle-piece ${locked ? "is-locked" : "is-loose"} ${active ? "is-active" : ""} ${snappedIdx === idx ? "just-snapped" : ""}"
                          data-piece="${idx}"
                          style="--loose-x:${off.x};--loose-y:${off.y};--loose-r:${off.r}"
                          aria-pressed="${locked}"
                        >
                          <span class="piece-num">${s.num}</span>
                          <span class="piece-body">
                            <strong>${s.title}</strong>
                            <p>${s.subtitle}</p>
                            <span class="piece-layer-tag">Слой: ${s.layer}</span>
                          </span>
                          <span class="piece-status">${locked ? "✓ В сборке" : "+ Собрать"}</span>
                        </button>
                      </div>
                    `;
                  }).join("")}
                </div>
              </div>

              <div class="mech-footer">
                <span class="mech-status-text">${statusMsg}</span>
                <button type="button" class="btn btn-secondary btn-sm" data-action="add-route">
                  ${inRoute ? "✓ Секция в маршруте" : "+ В мой маршрут"}
                </button>
              </div>
            </div>
          </div>

          <div class="section-inspector" style="--ins-color:${sec.color}">
            <div>
              <span class="inspector-badge">Секция ${sec.num} · Слой: ${sec.layer}</span>
              <h4>${sec.title}</h4>
              <p>${sec.description}</p>
              <div class="topic-chips">
                ${sec.topics.map((t) => `<span class="topic-chip">${t}</span>`).join("")}
              </div>
            </div>
            <div class="inspector-side">
              <dl style="margin:0">
                <dt>Конференция</dt>
                <dd>${conf.shortTitle} · ${conf.month} · ${conf.venue}</dd>
                <dt>Аудитория</dt>
                <dd>${sec.audience}</dd>
                <dt>Ожидаемый результат</dt>
                <dd>${sec.outcome}</dd>
              </dl>
              <div class="inspector-actions">
                <button type="button" class="btn ${inRoute ? "btn-lime" : "btn-secondary"} btn-sm" data-action="add-route">
                  ${inRoute ? "✓ В моём маршруте" : "+ Добавить в маршрут"}
                </button>
                <a class="btn btn-primary btn-sm" href="uchastie.html">Участие →</a>
              </div>
            </div>
          </div>
        `;
      }

      const routeHtml = state.route.length
        ? `
          <div class="route-tray">
            <div>
              <strong style="font-size:14.5px">Мой маршрут участника (${state.route.length})</strong>
              <div class="route-pills">
                ${state.route.map((item) => `
                  <span class="route-pill" style="border-color:${item.color}">
                    <span>${item.confShort} · ${item.num} ${item.title}</span>
                    <button type="button" data-remove-route="${item.key}" aria-label="Убрать ${item.title}">×</button>
                  </span>
                `).join("")}
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px">
              <a class="btn btn-lime btn-sm" href="${buildMailtoRoute()}">Отправить запрос по почте</a>
              <button type="button" class="btn btn-secondary btn-sm" data-action="copy-route">Скопировать список</button>
            </div>
          </div>
        `
        : "";

      root.innerHTML = `
        <div class="constructor-shell">
          <div class="constructor-topbar">
            ${tabsHtml || `<div><span class="kicker"><span class="kicker-dot"></span>Интерактивная модель · ${conf.shortTitle}</span></div>`}
            ${controlsHtml}
          </div>
          ${bodyHtml}
          ${routeHtml}
        </div>
      `;

      // Обработчики событий
      root.querySelectorAll("[data-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          stopAuto();
          const m = btn.getAttribute("data-mode");
          if (m !== state.mode) {
            state.mode = m;
            state.focused = 0;
            render(-1);
          }
        });
      });

      const backSingle = root.querySelector('[data-action="back-single"]');
      if (backSingle) backSingle.addEventListener("click", () => { state.mode = "racion"; render(-1); });

      const btnAssemble = root.querySelector('[data-action="assemble"]');
      if (btnAssemble) btnAssemble.addEventListener("click", startAutoAssemble);

      const btnReset = root.querySelector('[data-action="reset"]');
      if (btnReset) btnReset.addEventListener("click", () => {
        stopAuto();
        state.locked = new Set();
        state.focused = 0;
        render(-1);
      });

      const btnStep = root.querySelector('[data-action="step"]');
      if (btnStep) btnStep.addEventListener("click", () => {
        stopAuto();
        for (let i = 0; i < 4; i++) {
          if (!state.locked.has(i)) {
            lockSection(i, true);
            break;
          }
        }
      });

      root.querySelectorAll("[data-piece]").forEach((el) => {
        el.addEventListener("click", () => {
          stopAuto();
          const idx = Number(el.getAttribute("data-piece"));
          lockSection(idx, !state.locked.has(idx));
        });
      });

      root.querySelectorAll("[data-socket]").forEach((el) => {
        el.addEventListener("click", () => {
          stopAuto();
          const idx = Number(el.getAttribute("data-socket"));
          lockSection(idx, true);
        });
      });

      root.querySelectorAll("[data-bottle-layer]").forEach((el) => {
        const activate = () => {
          stopAuto();
          const idx = Number(el.getAttribute("data-bottle-layer"));
          lockSection(idx, !state.locked.has(idx));
        };
        el.addEventListener("click", activate);
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            activate();
          }
        });
      });

      root.querySelectorAll('[data-action="add-route"]').forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!isCompare) toggleRouteItem(conf.id, state.focused);
        });
      });

      root.querySelectorAll("[data-remove-route]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.getAttribute("data-remove-route");
          state.route = state.route.filter((item) => item.key !== key);
          saveRoute(state.route);
          render(-1);
        });
      });

      const copyRouteBtn = root.querySelector('[data-action="copy-route"]');
      if (copyRouteBtn) {
        copyRouteBtn.addEventListener("click", async () => {
          const text = state.route
            .map((item) => "• Nutri Next. " + item.confShort + " — " + item.num + " " + item.title)
            .join("\n");
          try {
            await navigator.clipboard.writeText(text);
          } catch {}
          if (window.nnToast) window.nnToast("Маршрут скопирован");
        });
      }
    }

    // Публичный хук для удобного тестирования состояний
    root._nnSetState = (patch) => {
      stopAuto();
      if (patch.mode) state.mode = patch.mode;
      if (Array.isArray(patch.locked)) state.locked = new Set(patch.locked);
      if (typeof patch.focused === "number") state.focused = patch.focused;
      render(typeof patch.snapped === "number" ? patch.snapped : -1);
    };

    render(-1);
  }

  roots.forEach((root, idx) => createConstructor(root, idx));
})();
