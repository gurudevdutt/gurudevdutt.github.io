(function () {
  var nav = document.querySelector("[data-mode-nav]");
  if (!nav) return;
  var buttons = nav.querySelectorAll("button[data-mode]");
  var deeper = document.querySelectorAll(".go-deeper");
  if (!buttons.length || !deeper.length) {
    nav.hidden = true;
    return;
  }
  nav.hidden = false;

  function show(mode) {
    buttons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-mode") === mode ? "true" : "false");
    });
    deeper.forEach(function (node) {
      node.hidden = mode !== "deeper";
    });
  }

  nav.addEventListener("click", function (event) {
    var btn = event.target.closest("button[data-mode]");
    if (!btn) return;
    show(btn.getAttribute("data-mode"));
  });

  show("read");
})();
