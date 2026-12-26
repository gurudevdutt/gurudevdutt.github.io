(function () {
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem("mw-theme") || localStorage.getItem("pe-theme"); } catch (e) {}
  if (stored === "light" || stored === "dark") root.setAttribute("data-theme", stored);

  function currentTheme() {
    var attr = root.getAttribute("data-theme");
    if (attr) return attr;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function setTheme(next) {
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("mw-theme", next); } catch (e) {}
    var btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      btn.setAttribute("aria-pressed", next === "dark" ? "true" : "false");
      btn.textContent = next === "dark" ? "Light" : "Dark";
    }
  }

  document.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-theme-toggle]");
    if (!btn) return;
    setTheme(currentTheme() === "dark" ? "light" : "dark");
  });

  setTheme(currentTheme());

  function kicker(item) {
    var kind = item.kind && String(item.kind).replace(/^\w/, function (c) { return c.toUpperCase(); });
    return kind || item.audience || item.topics || "Exploration";
  }

  function card(article, featured) {
    var a = document.createElement("a");
    a.className = featured ? "article-card featured-card" : "article-card";
    a.href = article.url;
    a.innerHTML =
      (article.preview ? '<img class="card-preview" alt="">' : "") +
      '<div class="card-copy"><span class="kicker"></span><h3></h3><p class="card-sub"></p><p class="card-sum"></p><p class="card-topics"></p></div>';
    if (article.preview) {
      var img = a.querySelector(".card-preview");
      img.src = article.preview;
      img.alt = article.title || "";
    }
    a.querySelector(".kicker").textContent = kicker(article);
    a.querySelector("h3").textContent = article.title;
    var sub = a.querySelector(".card-sub");
    var sum = a.querySelector(".card-sum");
    var topics = a.querySelector(".card-topics");
    if (article.subtitle) sub.textContent = article.subtitle;
    else sub.remove();
    if (article.summary) sum.textContent = article.summary;
    else sum.remove();
    if (article.topics) topics.textContent = article.topics;
    else topics.remove();
    return a;
  }

  var mount = document.querySelector("[data-article-index]");
  if (!mount) return;
  var existing = mount.querySelector(".article-grid .article-card");
  if (existing) {
    mount.hidden = false;
    return;
  }
  var src = mount.getAttribute("data-src") || "explorations/catalog.json";
  fetch(src, { cache: "no-store" })
    .then(function (res) { return res.ok ? res.json() : { articles: [] }; })
    .then(function (data) {
      var articles = (data && data.articles) || [];
      var published = articles.filter(function (item) {
        return item && item.published === true && item.title && item.url;
      });
      if (!published.length) return;
      published.sort(function (a, b) {
        return (b.featured === true) - (a.featured === true);
      });
      var grid = mount.querySelector(".article-grid");
      if (!grid) {
        grid = document.createElement("div");
        grid.className = "article-grid";
        mount.appendChild(grid);
      }
      published.forEach(function (item, i) {
        grid.appendChild(card(item, item.featured === true && i === 0));
      });
      mount.hidden = false;
    })
    .catch(function () { /* Keep the homepage usable if the catalog is absent. */ });
})();
