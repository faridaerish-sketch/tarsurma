/* =========================================================================
   AINARAW — digital QR menu
   Interface logic. Menu content lives in data/menu.js, settings in
   data/config.js — this file does not need to change when the menu changes.
   ========================================================================= */
(function () {
  "use strict";

  var CONFIG = window.AINARAW_CONFIG || {};
  var MENU = window.AINARAW_MENU || { categories: [], items: [] };
  var CUR = CONFIG.currency || "₸";
  var STORE_KEY = "ainaraw.v1";

  /* ---------------------------------------------------------------------
     Interface texts / Интерфейс мәтіндері
     --------------------------------------------------------------------- */
  var T = {
    kz: {
      heroEyebrow: "Қош келдіңіз",
      welcome: "Дәмді сәттер осында басталады.",
      openMenu: "Мәзірді ашу",
      ourMenu: "Біздің мәзір",
      menuTitle: "Мәзір",
      sampleNote: "Үлгі мәзір — нақты өнімдер мен бағалар жақында енгізіледі",
      searchPh: "Мәзірден іздеу…",
      all: "Барлығы",
      favorites: "Таңдаулылар",
      add: "Қосу",
      addToCart: "Себетке қосу",
      added: "себетке қосылды",
      ingredients: "Құрамы",
      size: "Көлемі",
      price: "Бағасы",
      quantity: "Саны",
      cart: "Себет",
      yourOrder: "Сіздің тапсырысыңыз",
      subtotal: "Аралық сома",
      total: "Барлығы",
      custName: "Атыңыз",
      optional: "міндетті емес",
      orderType: "Алу тәсілі",
      pickup: "Алып кету",
      delivery: "Жеткізу",
      table: "Үстелге",
      deliveryAddress: "Жеткізу мекенжайы",
      tableNo: "Үстел нөмірі",
      comment: "Қосымша пікір",
      commentPh: "Мысалы: қантсыз, сүті бөлек…",
      orderWhatsapp: "WhatsApp арқылы тапсырыс беру",
      waHint: "WhatsApp ашылады — хабарламаны тексеріп, өзіңіз жібересіз.",
      clearCart: "Себетті тазалау",
      clearConfirm: "Себеттегі барлық өнімді өшіру керек пе?",
      remove: "Өшіру",
      emptyCart: "Себет бос",
      emptyCartText: "Мәзірден ұнаған өніміңізді таңдаңыз.",
      backToMenu: "Мәзірге оралу",
      nothingFound: "Ештеңе табылмады",
      nothingFoundText: "Басқа сөзбен іздеп көріңіз.",
      noFavs: "Таңдаулылар әзірге бос",
      noFavsText: "Өнім суретіндегі ♡ белгісін басыңыз.",
      address: "Мекенжай",
      hours: "Жұмыс уақыты",
      openMap: "Картадан ашу",
      contacts: "Байланыс",
      menuNav: "Мәзір",
      pcs: "дана",
      items: "өнім",
      hit: "Хит",
      new: "Жаңа",
      recommend: "Ұсынамыз",
      favAdded: "таңдаулыларға қосылды",
      favRemoved: "таңдаулылардан алынды",
      msgNew: "Жаңа тапсырыс:",
      msgTotal: "Барлығы",
      msgName: "Тапсырыс беруші",
      msgType: "Алу тәсілі",
      msgAddress: "Мекенжай",
      msgTable: "Үстел",
      msgComment: "Пікір",
      notSpecified: "көрсетілмеген"
    },
    ru: {
      heroEyebrow: "Добро пожаловать",
      welcome: "Вкусные моменты начинаются здесь.",
      openMenu: "Открыть меню",
      ourMenu: "Наше меню",
      menuTitle: "Меню",
      sampleNote: "Образец меню — реальные позиции и цены скоро появятся",
      searchPh: "Поиск по меню…",
      all: "Все",
      favorites: "Избранное",
      add: "Добавить",
      addToCart: "В корзину",
      added: "добавлен в корзину",
      ingredients: "Состав",
      size: "Объём",
      price: "Цена",
      quantity: "Количество",
      cart: "Корзина",
      yourOrder: "Ваш заказ",
      subtotal: "Промежуточный итог",
      total: "Итого",
      custName: "Ваше имя",
      optional: "необязательно",
      orderType: "Способ получения",
      pickup: "Самовывоз",
      delivery: "Доставка",
      table: "За столик",
      deliveryAddress: "Адрес доставки",
      tableNo: "Номер столика",
      comment: "Комментарий",
      commentPh: "Например: без сахара, молоко отдельно…",
      orderWhatsapp: "Заказать через WhatsApp",
      waHint: "Откроется WhatsApp — проверьте сообщение и отправьте его сами.",
      clearCart: "Очистить корзину",
      clearConfirm: "Удалить все позиции из корзины?",
      remove: "Удалить",
      emptyCart: "Корзина пуста",
      emptyCartText: "Выберите что-нибудь вкусное в меню.",
      backToMenu: "Вернуться в меню",
      nothingFound: "Ничего не найдено",
      nothingFoundText: "Попробуйте другой запрос.",
      noFavs: "В избранном пока пусто",
      noFavsText: "Нажмите ♡ на фотографии позиции.",
      address: "Адрес",
      hours: "Часы работы",
      openMap: "Открыть на карте",
      contacts: "Контакты",
      menuNav: "Меню",
      pcs: "шт.",
      items: "поз.",
      hit: "Хит",
      new: "Новинка",
      recommend: "Рекомендуем",
      favAdded: "добавлен в избранное",
      favRemoved: "удалён из избранного",
      msgNew: "Новый заказ:",
      msgTotal: "Итого",
      msgName: "Имя клиента",
      msgType: "Способ получения",
      msgAddress: "Адрес",
      msgTable: "Столик",
      msgComment: "Комментарий",
      notSpecified: "не указано"
    }
  };

  /* ---------------------------------------------------------------------
     Icons
     --------------------------------------------------------------------- */
  var I = {
    coffee: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 3.5c0 1.5 1 1.5 1 3M11.5 3.5c0 1.5 1 1.5 1 3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    tea: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 10h11v3.5A5.5 5.5 0 0 1 10.5 19 5.5 5.5 0 0 1 5 13.5z" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M16 11h1.4a2.2 2.2 0 0 1 0 4.4H16M3.5 21h15" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M12 10V5.5l2.5-1.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    cold: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h12l-1.5 14h-9z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M13 6l2-4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><rect x="8.5" y="10" width="3.2" height="3.2" rx=".8" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="12.2" y="13" width="3" height="3" rx=".8" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',
    lemonade: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h11l-1.3 12H7.3z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><circle cx="17" cy="6.5" r="3" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M17 3.5v6M14 6.5h6" stroke="currentColor" stroke-width="1"/></svg>',
    dessert: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 19h17l-2-8.5h-13z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M4.4 14.5h15.2" stroke="currentColor" stroke-width="1.2"/><circle cx="12" cy="7" r="2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M12 5c0-1 .8-2 2-2" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',
    croissant: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 15c1-5 5-8 9-8s8 3 9 8c-1.5 1-3 1-4 .5l-1.5-4.5-1.5 5c-1.2.4-2.8.4-4 0l-1.5-5L7 15.5c-1 .5-2.5.5-4-.5z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
    breakfast: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M9 9.5c1.5-2 5-1.5 5.5 1 .5 2.5-2 4-4 3.5S7.5 11.5 9 9.5z" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="11.6" cy="11.6" r="1.5" fill="currentColor"/></svg>',
    signature: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14l-7 8z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 13v7M8.5 20h7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M17.5 2.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" fill="currentColor"/></svg>',
    all: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    minus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M5 19l8-8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    cup: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10l-1.2 16H8.2z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M7.4 9h9.2" stroke="currentColor" stroke-width="1.3"/></svg>',
    bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 11.2a1 1 0 0 1-1 .8H8a1 1 0 0 1-1-.8z" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linejoin="round"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8" stroke="currentColor" stroke-width="1.3" fill="none"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M16 16l4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>'
  };

  /* ---------------------------------------------------------------------
     State
     --------------------------------------------------------------------- */
  var items = (MENU.items || []).filter(function (p) { return p && p.available !== false; });
  var byId = {};
  items.forEach(function (p) { byId[p.id] = p; });
  var categories = (MENU.categories || []).filter(function (c) {
    return items.some(function (p) { return p.category === c.id; });
  });

  var state = {
    lang: "kz",
    cart: {},          // { id: qty }
    favs: [],          // [id]
    filter: "all",     // "all" | category id | "fav"
    query: "",
    orderType: (CONFIG.orderTypes || ["pickup", "delivery"])[0]
  };

  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      if (s.lang === "kz" || s.lang === "ru") state.lang = s.lang;
      else state.lang = CONFIG.defaultLanguage === "ru" ? "ru" : "kz";
      if (s.cart && typeof s.cart === "object") {
        Object.keys(s.cart).forEach(function (id) {
          var q = parseInt(s.cart[id], 10);
          if (byId[id] && q > 0) state.cart[id] = Math.min(q, 99);
        });
      }
      if (Array.isArray(s.favs)) state.favs = s.favs.filter(function (id) { return byId[id]; });
    } catch (e) { state.lang = CONFIG.defaultLanguage === "ru" ? "ru" : "kz"; }
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "kz" || q === "ru") state.lang = q;
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify({ lang: state.lang, cart: state.cart, favs: state.favs })); } catch (e) {}
  }

  /* ---------------------------------------------------------------------
     Helpers
     --------------------------------------------------------------------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function t(key) { return (T[state.lang] && T[state.lang][key]) || T.kz[key] || key; }
  function L(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] || obj.kz || obj.ru || "";
  }
  function other(obj) {
    if (!obj || typeof obj === "string") return "";
    return state.lang === "kz" ? (obj.ru || "") : (obj.kz || "");
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function num(n, sep) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, sep); }
  function money(n) { return num(n, " ") + " " + CUR; }
  function moneyHTML(n) { return num(n, " ") + "<small>" + CUR + "</small>"; }
  function price(p) { var v = Number(p.price); return isFinite(v) && v > 0 ? v : 0; }
  function cartCount() { return Object.keys(state.cart).reduce(function (s, id) { return s + state.cart[id]; }, 0); }
  function cartTotal() { return Object.keys(state.cart).reduce(function (s, id) { return s + price(byId[id]) * state.cart[id]; }, 0); }
  function isFav(id) { return state.favs.indexOf(id) !== -1; }
  function catName(id) { var c = categories.filter(function (x) { return x.id === id; })[0]; return c ? L(c.name) : ""; }

  function stepperHTML(id, qty, scope) {
    return '<div class="stepper" data-scope="' + scope + '">' +
      '<button type="button" data-action="dec" data-id="' + esc(id) + '" aria-label="−">' + I.minus + '</button>' +
      '<output aria-live="polite">' + qty + '</output>' +
      '<button type="button" class="plus" data-action="inc" data-id="' + esc(id) + '" aria-label="+">' + I.plus + '</button></div>';
  }
  function labelsHTML(p) {
    return (p.labels || []).filter(function (l) { return T.kz[l]; }).map(function (l) {
      return '<span class="label label--' + esc(l) + '">' + esc(t(l)) + '</span>';
    }).join("");
  }
  function favBtnHTML(id) {
    var on = isFav(id);
    return '<button type="button" class="fav' + (on ? " is-on" : "") + '" data-action="fav" data-id="' + esc(id) + '" aria-pressed="' + on + '" aria-label="' + esc(t("favorites")) + '">' + I.heart + '</button>';
  }

  /* ---------------------------------------------------------------------
     Static texts
     --------------------------------------------------------------------- */
  function applyTexts() {
    document.documentElement.lang = state.lang === "kz" ? "kk" : "ru";
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-placeholder]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-i18n-placeholder")); });
    $$(".lang__btn").forEach(function (b) {
      var on = b.getAttribute("data-lang") === state.lang;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on);
    });
    $("#search").setAttribute("aria-label", t("searchPh"));
    var c = CONFIG.contacts || {};
    $("#fAddress").textContent = L(c.address);
    $("#fHours").textContent = L(c.hours);
    var wa = $("#fWhatsapp");
    wa.textContent = c.phoneDisplay || ("+" + CONFIG.whatsappNumber);
    wa.href = "https://wa.me/" + String(CONFIG.whatsappNumber || "").replace(/\D/g, "");
    var ig = $("#fInstagram");
    ig.textContent = c.instagram ? "@" + c.instagram : "";
    ig.href = c.instagram ? "https://instagram.com/" + encodeURIComponent(c.instagram) : "#";
    $("#fMaps").href = c.mapsUrl || "#";
    $("#year").textContent = new Date().getFullYear();
    $("#sampleNote").hidden = !MENU.showSampleNotice;
  }

  /* ---------------------------------------------------------------------
     Chips + drawer
     --------------------------------------------------------------------- */
  function renderChips() {
    var html = '<button class="chip" role="tab" data-filter="all">' + I.all + esc(t("all")) + '</button>';
    categories.forEach(function (c) {
      html += '<button class="chip" role="tab" data-filter="' + esc(c.id) + '">' + (I[c.icon] || I.coffee) + esc(L(c.name)) + '</button>';
    });
    html += '<button class="chip" role="tab" data-filter="fav">' + I.heart + esc(t("favorites")) + '</button>';
    $("#chips").innerHTML = html;
    markChips();
  }
  function markChips() {
    $$(".chip").forEach(function (b) {
      var on = b.getAttribute("data-filter") === state.filter;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on);
    });
    var act = $(".chip.is-active");
    if (act) {
      var box = $("#chips");
      var a = act.getBoundingClientRect(), r = box.getBoundingClientRect();
      if (a.left < r.left + 16 || a.right > r.right - 24) {
        box.scrollTo({ left: box.scrollLeft + (a.left - r.left) - r.width / 2 + a.width / 2, behavior: "smooth" });
      }
    }
  }
  function renderDrawer() {
    var html = '<li class="drawer__group">' + esc(t("menuNav")) + '</li>';
    html += '<li><button data-nav="all">' + esc(t("all")) + '</button></li>';
    categories.forEach(function (c) { html += '<li><button data-nav="' + esc(c.id) + '">' + esc(L(c.name)) + '</button></li>'; });
    html += '<li class="drawer__group">AINARAW</li>';
    html += '<li><button data-nav="fav">' + esc(t("favorites")) + '</button></li>';
    html += '<li><button data-nav="cart">' + esc(t("cart")) + '</button></li>';
    html += '<li><a href="#contacts" data-nav="contacts">' + esc(t("contacts")) + '</a></li>';
    $("#drawerList").innerHTML = html;
  }

  /* ---------------------------------------------------------------------
     Menu list
     --------------------------------------------------------------------- */
  function matches(p, q) {
    if (!q) return true;
    var hay = [p.name, p.description, p.ingredients].map(function (o) {
      return o && typeof o === "object" ? (o.kz || "") + " " + (o.ru || "") : (o || "");
    }).join(" ").toLowerCase();
    return q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  function cardHTML(p) {
    var qty = state.cart[p.id] || 0;
    var action = qty
      ? stepperHTML(p.id, qty, "card")
      : '<button type="button" class="add-btn" data-action="add" data-id="' + esc(p.id) + '">' + I.plus + esc(t("add")) + '</button>';
    return '<article class="card reveal" data-open="' + esc(p.id) + '" tabindex="0" aria-label="' + esc(L(p.name)) + '">' +
      '<div class="card__media is-loading">' +
        '<div class="labels">' + labelsHTML(p) + '</div>' + favBtnHTML(p.id) +
        '<img src="' + esc(p.image) + '" alt="' + esc(L(p.name)) + '" loading="lazy" decoding="async" width="800" height="600">' +
      '</div>' +
      '<div class="card__body">' +
        '<h3 class="card__name">' + esc(L(p.name)) + '</h3>' +
        '<p class="card__desc">' + esc(L(p.description)) + '</p>' +
        '<div class="card__meta">' +
          (L(p.ingredients) ? '<span title="' + esc(t("ingredients")) + '">' + I.leaf + '<span class="ing">' + esc(L(p.ingredients)) + '</span></span>' : "") +
          (L(p.size) ? '<span title="' + esc(t("size")) + '">' + I.cup + esc(L(p.size)) + '</span>' : "") +
        '</div>' +
        '<div class="card__foot"><span class="price">' + moneyHTML(price(p)) + '</span><span class="card__action">' + action + '</span></div>' +
      '</div></article>';
  }

  function emptyHTML(title, text, icon) {
    return '<div class="empty">' + (icon || I.search) + '<strong>' + esc(title) + '</strong><p>' + esc(text) + '</p></div>';
  }

  function renderMenu() {
    var q = state.query.trim().toLowerCase();
    var list = items.filter(function (p) {
      if (state.filter === "fav" && !isFav(p.id)) return false;
      if (state.filter !== "all" && state.filter !== "fav" && p.category !== state.filter) return false;
      return matches(p, q);
    });
    var html = "";
    if (!list.length) {
      html = state.filter === "fav" && !q
        ? emptyHTML(t("noFavs"), t("noFavsText"), I.heart)
        : emptyHTML(t("nothingFound"), t("nothingFoundText"));
    } else if (state.filter === "fav") {
      html = '<section class="cat-section"><h3 class="cat-title">' + esc(t("favorites")) + '<small>' + list.length + '</small></h3><div class="grid">' + list.map(cardHTML).join("") + '</div></section>';
    } else {
      categories.forEach(function (c) {
        var ps = list.filter(function (p) { return p.category === c.id; });
        if (!ps.length) return;
        html += '<section class="cat-section" id="cat-' + esc(c.id) + '"><h3 class="cat-title">' + esc(L(c.name)) + '<small>' + ps.length + '</small></h3>' +
          '<div class="grid">' + ps.map(cardHTML).join("") + '</div></section>';
      });
    }
    $("#menuList").innerHTML = html;
    observeReveal();
  }

  /* Update a single card's action area without rerendering the list */
  function refreshCard(id) {
    $$('[data-open="' + cssEsc(id) + '"]').forEach(function (card) {
      var qty = state.cart[id] || 0;
      $(".card__action", card).innerHTML = qty
        ? stepperHTML(id, qty, "card")
        : '<button type="button" class="add-btn" data-action="add" data-id="' + esc(id) + '">' + I.plus + esc(t("add")) + '</button>';
    });
  }
  function cssEsc(s) { return window.CSS && CSS.escape ? CSS.escape(s) : String(s).replace(/"/g, '\\"'); }

  function skeleton() {
    var one = '<div class="card skeleton"><div class="card__media"></div><div class="card__body"><div class="sk" style="width:60%;height:20px"></div><div class="sk"></div><div class="sk" style="width:40%"></div></div></div>';
    $("#menuList").innerHTML = '<section class="cat-section"><div class="grid">' + one + one + one + one + '</div></section>';
  }

  /* ---------------------------------------------------------------------
     Reveal on scroll
     --------------------------------------------------------------------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    var i = 0;
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        var el = e.target;
        el.style.transitionDelay = (i++ % 4) * 70 + "ms";
        el.classList.add("is-in");
        io.unobserve(el);
      }
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: .08 }) : null;
  function observeReveal() {
    $$(".reveal:not(.is-in)").forEach(function (el) { if (io) io.observe(el); else el.classList.add("is-in"); });
  }

  /* ---------------------------------------------------------------------
     Cart
     --------------------------------------------------------------------- */
  function setQty(id, qty, opts) {
    if (!byId[id]) return;
    var before = state.cart[id] || 0;
    qty = Math.max(0, Math.min(99, qty));
    if (qty) state.cart[id] = qty; else delete state.cart[id];
    save();
    refreshCard(id);
    updateCartUI();
    if (isOpen("cart")) renderCart();
    if (qty > before && !(opts && opts.silent)) {
      toast("«" + L(byId[id].name) + "» " + t("added"));
      var fab = $("#cartFab");
      fab.classList.remove("bump"); void fab.offsetWidth; fab.classList.add("bump");
    }
  }

  function updateCartUI() {
    var n = cartCount();
    var fab = $("#cartFab");
    fab.hidden = n === 0;
    $("#cartCount").textContent = n;
    $("#cartFabTotal").textContent = money(cartTotal());
    fab.setAttribute("aria-label", t("cart") + ": " + n + " " + t("pcs") + ", " + money(cartTotal()));
  }

  function renderCart() {
    var ids = Object.keys(state.cart);
    var box = $("#cartItems");
    $("#cartForm").hidden = !ids.length;
    if (!ids.length) {
      box.innerHTML = '<div class="cart-empty">' + I.bag + '<strong>' + esc(t("emptyCart")) + '</strong><p>' + esc(t("emptyCartText")) + '</p>' +
        '<button class="btn btn--gold" data-close="cart" data-goto="menu">' + esc(t("backToMenu")) + '</button></div>';
      return;
    }
    box.innerHTML = ids.map(function (id, i) {
      var p = byId[id], q = state.cart[id];
      return '<div class="cart-item" style="animation-delay:' + i * 40 + 'ms">' +
        '<img src="' + esc(p.image) + '" alt="" loading="lazy">' +
        '<div><p class="cart-item__name">' + esc(L(p.name)) + '</p>' +
          '<div class="cart-item__sub">' + esc(L(p.size)) + (L(p.size) ? " · " : "") + money(price(p)) + '</div>' +
          '<button type="button" class="cart-item__remove" data-action="remove" data-id="' + esc(id) + '">' + esc(t("remove")) + '</button></div>' +
        '<div class="cart-item__right"><span class="cart-item__sum">' + money(price(p) * q) + '</span>' + stepperHTML(id, q, "cart") + '</div>' +
        '</div>';
    }).join("");
    var total = cartTotal();
    $("#cartSubtotal").textContent = money(total);
    $("#cartTotal").textContent = money(total);
  }

  function renderOrderTypes() {
    var types = CONFIG.orderTypes || ["pickup", "delivery"];
    if (types.indexOf(state.orderType) === -1) state.orderType = types[0];
    $("#orderType").innerHTML = types.map(function (ty) {
      return '<label><input type="radio" name="orderType" value="' + esc(ty) + '"' + (ty === state.orderType ? " checked" : "") + '><span>' + esc(t(ty)) + '</span></label>';
    }).join("");
    syncOrderFields();
  }
  function syncOrderFields() {
    $("#addressField").hidden = state.orderType !== "delivery";
    $("#tableField").hidden = state.orderType !== "table";
  }

  /* ---------------------------------------------------------------------
     WhatsApp order message
     --------------------------------------------------------------------- */
  function buildMessage() {
    var lines = [];
    lines.push("AINARAW COFFEE HOUSE");
    lines.push("");
    lines.push(t("msgNew"));
    Object.keys(state.cart).forEach(function (id, i) {
      var p = byId[id], q = state.cart[id];
      lines.push((i + 1) + ". " + L(p.name) + (L(p.size) ? " (" + L(p.size) + ")" : "") + " — " + q + " " + t("pcs") + " — " + num(price(p) * q, " ") + " " + CUR);
    });
    lines.push("");
    lines.push(t("msgTotal") + ": " + num(cartTotal(), " ") + " " + CUR);
    lines.push("");
    var name = $("#custName").value.trim();
    lines.push(t("msgName") + ": " + (name || t("notSpecified")));
    lines.push(t("msgType") + ": " + t(state.orderType));
    if (state.orderType === "delivery") {
      var addr = $("#custAddress").value.trim();
      lines.push(t("msgAddress") + ": " + (addr || t("notSpecified")));
    }
    if (state.orderType === "table") {
      var tb = $("#custTable").value.trim();
      lines.push(t("msgTable") + ": " + (tb || t("notSpecified")));
    }
    var comment = $("#custComment").value.trim();
    lines.push(t("msgComment") + ": " + (comment || "—"));
    return lines.join("\n");
  }
  function orderWhatsApp() {
    if (!cartCount()) return;
    var phone = String(CONFIG.whatsappNumber || "").replace(/\D/g, "");
    var url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(buildMessage());
    window.open(url, "_blank", "noopener");
  }
  // Exposed for testing / owner preview in the browser console
  window.AINARAW_buildOrderMessage = buildMessage;

  /* ---------------------------------------------------------------------
     Product detail
     --------------------------------------------------------------------- */
  var pd = { id: null, qty: 1 };
  function openProduct(id) {
    var p = byId[id]; if (!p) return;
    pd.id = id; pd.qty = 1;
    renderProduct();
    openLayer("product");
  }
  function renderProduct() {
    var p = byId[pd.id]; if (!p) return;
    var facts = "";
    if (L(p.ingredients)) facts += '<div><dt>' + esc(t("ingredients")) + '</dt><dd>' + esc(L(p.ingredients)) + '</dd></div>';
    if (L(p.size)) facts += '<div><dt>' + esc(t("size")) + '</dt><dd>' + esc(L(p.size)) + '</dd></div>';
    facts += '<div><dt>' + esc(t("price")) + '</dt><dd>' + money(price(p)) + '</dd></div>';
    $("#productBody").innerHTML =
      '<div class="pd__media"><div class="labels">' + labelsHTML(p) + '</div>' + favBtnHTML(p.id) +
        '<img src="' + esc(p.image) + '" alt="' + esc(L(p.name)) + '"></div>' +
      '<div class="pd__body">' +
        '<p class="eyebrow">' + esc(catName(p.category)) + '</p>' +
        '<h2 class="pd__name" id="pName">' + esc(L(p.name)) + '</h2>' +
        (other(p.name) ? '<p class="pd__alt">' + esc(other(p.name)) + '</p>' : "") +
        '<p class="pd__text">' + esc(L(p.details) || L(p.description)) + '</p>' +
        '<dl class="pd__facts">' + facts + '</dl>' +
        '<div class="pd__buy"><span class="field" style="margin:0"><span>' + esc(t("quantity")) + '</span></span>' + stepperHTML(p.id, pd.qty, "pd") + '</div>' +
        '<button type="button" class="btn btn--green pd__add" data-action="pd-add">' + esc(t("addToCart")) + '<span class="btn-total">' + money(price(p) * pd.qty) + '</span></button>' +
      '</div>';
  }

  /* ---------------------------------------------------------------------
     Layers (drawer / product / cart)
     --------------------------------------------------------------------- */
  var layers = {
    drawer: { el: "#drawer", ov: "#drawerOverlay" },
    product: { el: "#productSheet", ov: "#productOverlay" },
    cart: { el: "#cartSheet", ov: "#cartOverlay" }
  };
  var lastFocus = {};
  function isOpen(name) { return $(layers[name].el).classList.contains("is-open"); }
  function openLayer(name) {
    var L_ = layers[name], el = $(L_.el), ov = $(L_.ov);
    lastFocus[name] = document.activeElement;
    ov.hidden = false;
    requestAnimationFrame(function () { ov.classList.add("is-open"); el.classList.add("is-open"); });
    el.setAttribute("aria-hidden", "false");
    document.body.classList.add("lock");
    if (name === "drawer") $("#menuBtn").setAttribute("aria-expanded", "true");
    setTimeout(function () { var f = $("[data-close]", el); if (f) f.focus({ preventScroll: true }); }, 60);
  }
  function closeLayer(name) {
    var L_ = layers[name], el = $(L_.el), ov = $(L_.ov);
    if (!el.classList.contains("is-open")) return;
    el.classList.remove("is-open"); ov.classList.remove("is-open");
    el.setAttribute("aria-hidden", "true");
    if (name === "drawer") $("#menuBtn").setAttribute("aria-expanded", "false");
    setTimeout(function () { ov.hidden = true; }, 320);
    if (!Object.keys(layers).some(isOpen)) document.body.classList.remove("lock");
    if (lastFocus[name] && lastFocus[name].focus) lastFocus[name].focus({ preventScroll: true });
  }

  /* ---------------------------------------------------------------------
     Toast
     --------------------------------------------------------------------- */
  var toastTimer;
  function toast(msg) {
    var el = $("#toast");
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-show"); }, 1800);
  }

  /* ---------------------------------------------------------------------
     Navigation
     --------------------------------------------------------------------- */
  function scrollToMenuList() {
    var headerH = $("#header").offsetHeight;
    var bar = $("#catbar");
    var target = $("#menuList").getBoundingClientRect().top + window.scrollY - headerH - bar.offsetHeight - 4;
    window.scrollTo({ top: Math.max(0, target), behavior: "smooth" });
  }
  function setFilter(f, scroll) {
    state.filter = f;
    markChips();
    renderMenu();
    if (scroll !== false) scrollToMenuList();
  }
  function toggleFav(id, btn) {
    var i = state.favs.indexOf(id);
    if (i === -1) state.favs.push(id); else state.favs.splice(i, 1);
    save();
    var on = isFav(id);
    $$('.fav[data-id="' + cssEsc(id) + '"]').forEach(function (b) {
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on);
    });
    if (btn) { btn.classList.remove("pop"); void btn.offsetWidth; btn.classList.add("pop"); }
    toast("«" + L(byId[id].name) + "» " + t(on ? "favAdded" : "favRemoved"));
    if (state.filter === "fav") renderMenu();
  }

  /* ---------------------------------------------------------------------
     Events
     --------------------------------------------------------------------- */
  function bind() {
    // Language
    $$(".lang__btn").forEach(function (b) {
      b.addEventListener("click", function () {
        var l = b.getAttribute("data-lang");
        if (l === state.lang) return;
        state.lang = l; save();
        renderAll();
        if (isOpen("product")) renderProduct();
      });
    });

    // Header + catbar state on scroll
    var header = $("#header"), bar = $("#catbar"), hero = $(".hero");
    var onScroll = function () {
      var y = window.scrollY;
      header.classList.toggle("is-solid", y > hero.offsetHeight - header.offsetHeight - 10);
      bar.classList.toggle("is-stuck", bar.getBoundingClientRect().top <= header.offsetHeight + 1);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Hero CTA (smooth scroll handled by CSS; this keeps focus sensible)
    $("#openMenuBtn").addEventListener("click", function (e) {
      e.preventDefault();
      $("#menu").scrollIntoView({ behavior: "smooth" });
    });

    // Chips
    $("#chips").addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      setFilter(b.getAttribute("data-filter"));
    });

    // Search
    var search = $("#search"), clear = $("#searchClear"), timer;
    search.addEventListener("input", function () {
      clear.hidden = !search.value;
      // Іздеу бүкіл мәзір бойынша / Поиск по всему меню
      if (search.value && state.filter !== "all" && state.filter !== "fav") { state.filter = "all"; markChips(); }
      clearTimeout(timer);
      timer = setTimeout(function () { state.query = search.value; renderMenu(); }, 120);
    });
    search.addEventListener("keydown", function (e) { if (e.key === "Enter") { search.blur(); scrollToMenuList(); } });
    clear.addEventListener("click", function () { search.value = ""; clear.hidden = true; state.query = ""; renderMenu(); search.focus(); });

    // Menu list (delegation)
    $("#menuList").addEventListener("click", function (e) {
      var a = e.target.closest("[data-action]");
      if (a) {
        e.stopPropagation();
        var id = a.getAttribute("data-id"), act = a.getAttribute("data-action");
        if (act === "add" || act === "inc") setQty(id, (state.cart[id] || 0) + 1);
        else if (act === "dec") setQty(id, (state.cart[id] || 0) - 1);
        else if (act === "fav") toggleFav(id, a);
        return;
      }
      var card = e.target.closest("[data-open]");
      if (card) openProduct(card.getAttribute("data-open"));
    });
    $("#menuList").addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-open]")) {
        e.preventDefault(); openProduct(e.target.getAttribute("data-open"));
      }
    });

    // Product sheet
    $("#productBody").addEventListener("click", function (e) {
      var a = e.target.closest("[data-action]"); if (!a) return;
      var act = a.getAttribute("data-action");
      if (act === "inc") pd.qty = Math.min(99, pd.qty + 1);
      else if (act === "dec") pd.qty = Math.max(1, pd.qty - 1);
      else if (act === "fav") { toggleFav(pd.id, a); return; }
      else if (act === "pd-add") {
        setQty(pd.id, (state.cart[pd.id] || 0) + pd.qty);
        closeLayer("product");
        return;
      }
      $("output", $("#productBody")).textContent = pd.qty;
      $(".btn-total", $("#productBody")).textContent = money(price(byId[pd.id]) * pd.qty);
    });

    // Cart
    $("#cartFab").addEventListener("click", function () { renderCart(); openLayer("cart"); });
    $("#cartItems").addEventListener("click", function (e) {
      var a = e.target.closest("[data-action]"); if (!a) return;
      var id = a.getAttribute("data-id"), act = a.getAttribute("data-action");
      if (act === "inc") setQty(id, state.cart[id] + 1, { silent: true });
      else if (act === "dec") setQty(id, state.cart[id] - 1);
      else if (act === "remove") setQty(id, 0);
    });
    $("#orderType").addEventListener("change", function (e) {
      if (e.target.name === "orderType") { state.orderType = e.target.value; syncOrderFields(); }
    });
    $("#waBtn").addEventListener("click", orderWhatsApp);
    $("#clearCart").addEventListener("click", function () {
      if (!confirm(t("clearConfirm"))) return;
      var ids = Object.keys(state.cart);
      state.cart = {}; save();
      ids.forEach(refreshCard);
      updateCartUI(); renderCart();
    });

    // Drawer
    $("#menuBtn").addEventListener("click", function () { renderDrawer(); openLayer("drawer"); });
    $("#drawerList").addEventListener("click", function (e) {
      var b = e.target.closest("[data-nav]"); if (!b) return;
      var nav = b.getAttribute("data-nav");
      closeLayer("drawer");
      if (nav === "cart") { renderCart(); openLayer("cart"); }
      else if (nav === "contacts") { e.preventDefault(); $("#contacts").scrollIntoView({ behavior: "smooth" }); }
      else setFilter(nav);
    });

    // Close buttons / overlays / Escape
    document.addEventListener("click", function (e) {
      var c = e.target.closest("[data-close]");
      if (c) {
        closeLayer(c.getAttribute("data-close"));
        if (c.getAttribute("data-goto") === "menu") setFilter("all");
      }
    });
    Object.keys(layers).forEach(function (name) {
      $(layers[name].ov).addEventListener("click", function () { closeLayer(name); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      ["product", "cart", "drawer"].some(function (n) { if (isOpen(n)) { closeLayer(n); return true; } return false; });
    });

    // Image loading states (load/error don't bubble — use capture)
    document.addEventListener("load", function (e) {
      if (e.target.tagName === "IMG") {
        e.target.classList.add("is-loaded");
        var m = e.target.closest(".is-loading"); if (m) m.classList.remove("is-loading");
      }
    }, true);
    document.addEventListener("error", function (e) {
      var img = e.target;
      if (img.tagName === "IMG" && !img.dataset.fallback) {
        img.dataset.fallback = "1";
        img.src = "images/favicon.svg";
        img.style.objectFit = "contain"; img.style.padding = "18%";
      }
    }, true);
  }

  function renderAll() {
    applyTexts();
    renderChips();
    renderMenu();
    renderOrderTypes();
    updateCartUI();
    if (isOpen("cart")) renderCart();
    if (isOpen("drawer")) renderDrawer();
  }

  /* ---------------------------------------------------------------------
     Init
     --------------------------------------------------------------------- */
  load();
  applyTexts();
  skeleton();
  bind();

  var started = Date.now();
  var didStart = false;
  function ready() {
    if (didStart) return;
    didStart = true;
    renderAll();
    var wait = Math.max(0, 650 - (Date.now() - started));
    setTimeout(function () {
      $("#splash").classList.add("is-done");
      document.body.classList.add("is-ready");
    }, wait);
  }
  if (document.readyState === "complete") ready();
  else {
    window.addEventListener("load", ready);
    setTimeout(ready, 2500);
  }
})();
