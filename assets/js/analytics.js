(function () {
  var SITE = "gurudevdutt";

  if (location.hostname !== "gurudevdutt.github.io") return;

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://gc.zgo.at/count.js";
  script.setAttribute("data-goatcounter", "https://" + SITE + ".goatcounter.com/count");
  document.body.appendChild(script);
})();
