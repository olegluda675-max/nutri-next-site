/* Маршрутизация экосистемы СФПП: дерево конгрессных маршрутов и помощник Nutri Next */
(function () {
  var tree = document.querySelector("[data-nn-tree]");
  if (tree) {
    var data = {
      zdorovie: {
        kicker: "Воронеж · ВГУИТ",
        title: "Конференция Nutri Next — Здоровье",
        text: "25–26 марта 2027 года. Превентивная медицина, корпоративное здоровье, технологии производства и региональная практика.",
        more: "Четыре секции: «Превентивная медицина», «Корпоративное здоровье», «Технологии производства», «Регионы».",
        href: "zdorovie.html", link: "Открыть программу →", ext: false
      },
      racion: {
        kicker: "Москва · РЭУ имени Плеханова",
        title: "Конференция Nutri Next — Рацион",
        text: "22 апреля 2027 года. Продукт и рецептура, доказательность, организованное питание, рынок и полка.",
        more: "Четыре секции: «Продукт и рецептура», «Доказательность», «Организованное питание», «Рынок и полка».",
        href: "racion.html", link: "Открыть программу →", ext: false
      },
      uchastie: {
        kicker: "Участие и партнёрство",
        title: "Маршрут участника",
        text: "Слушатель, спикер, партнёр, регионы, вузы и СМИ — выберите формат и направьте запрос организаторам.",
        more: "На главной странице можно собрать свой маршрут из секций обеих конференций и отправить его одним письмом на sfpp@sfpp.ru.",
        href: "uchastie.html", link: "Форматы участия →", ext: false
      },
      support: {
        kicker: "Государственная поддержка",
        title: "Поддержка.Tech",
        text: "Интерактивная платформа господдержки: маршруты и каталог мер для предприятий пищевой индустрии.",
        more: "Помогает подготовить проект к программам поддержки и связать производственные планы с отраслевыми мерами.",
        href: "https://xn--80ahaefyxhn.tech/", link: "Перейти на Поддержка.Tech →", ext: true
      },
      sfpp: {
        kicker: "Основной портал",
        title: "Ассоциация «СФПП»",
        text: "Портал Ассоциации: стратегия, наука, мероприятия, документы и отраслевые сервисы.",
        more: "Адреса портала: сфпп.com и sfpp.ru. Единая почта Ассоциации — sfpp@sfpp.ru.",
        href: "https://xn--o1aaem.com/", link: "Перейти на сфпп.com →", ext: true
      }
    };
    var nodes = tree.querySelectorAll("[data-nn-node]");
    function select(key) {
      var d = data[key];
      if (!d) return;
      nodes.forEach(function (n) { n.classList.toggle("is-active", n.getAttribute("data-nn-node") === key); });
      tree.querySelector("[data-nn-t-kicker]").innerHTML = '<span class="kicker-dot"></span>' + d.kicker;
      tree.querySelector("[data-nn-t-title]").textContent = d.title;
      tree.querySelector("[data-nn-t-text]").textContent = d.text;
      tree.querySelector("[data-nn-t-more]").textContent = d.more;
      var a = tree.querySelector("[data-nn-t-link]");
      a.href = d.href;
      a.textContent = d.link;
      if (d.ext) { a.setAttribute("rel", "noopener"); } else { a.removeAttribute("rel"); }
    }
    nodes.forEach(function (n) {
      n.addEventListener("click", function () { select(n.getAttribute("data-nn-node")); });
      n.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(n.getAttribute("data-nn-node")); }
      });
    });
  }

  var box = document.querySelector("[data-nn-assistant]");
  if (box) {
    var btn = box.querySelector(".nn-assistant-btn");
    var panel = box.querySelector(".nn-assistant-panel");
    var close = box.querySelector(".nn-assistant-close");
    function setOpen(open) {
      panel.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      if (open) { close.focus(); } 
    }
    btn.addEventListener("click", function () { setOpen(panel.hidden); });
    close.addEventListener("click", function () { setOpen(false); btn.focus(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) { setOpen(false); btn.focus(); }
    });
  }
})();
