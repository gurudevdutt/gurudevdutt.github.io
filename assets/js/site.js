(function () {
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem("pe-theme"); } catch (e) {}
  if (stored === "light" || stored === "dark") root.setAttribute("data-theme", stored);

  function currentTheme() {
    var attr = root.getAttribute("data-theme");
    if (attr) return attr;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function setTheme(next) {
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("pe-theme", next); } catch (e) {}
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

  function card(article) {
    var a = document.createElement("a");
    a.className = "article-card";
    a.href = article.url;
    a.innerHTML =
      '<span class="kicker"></span><h3></h3><p></p>';
    a.querySelector(".kicker").textContent = article.audience || article.topics || "Exploration";
    a.querySelector("h3").textContent = article.title;
    a.querySelector("p").textContent = article.summary || "";
    return a;
  }

  var mount = document.querySelector("[data-article-index]");
  if (!mount) return;
  var src = mount.getAttribute("data-src") || "explorations/catalog.json";
  fetch(src, { cache: "no-store" })
    .then(function (res) { return res.ok ? res.json() : { articles: [] }; })
    .then(function (data) {
      var articles = (data && data.articles) || [];
      var published = articles.filter(function (item) {
        return item && item.published === true && item.title && item.url;
      });
      if (!published.length) return;
      var grid = mount.querySelector(".article-grid");
      if (!grid) {
        grid = document.createElement("div");
        grid.className = "article-grid";
        mount.appendChild(grid);
      }
      published.forEach(function (item) { grid.appendChild(card(item)); });
      mount.hidden = false;
    })
    .catch(function () { /* Keep the homepage usable if the catalog is absent. */ });
})();
