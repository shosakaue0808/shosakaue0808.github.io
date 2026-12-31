// You normally don't need to edit this file.
// Text, links, and videos are in index.html. Colors and layout are in style.css.

// ----- 1. Choose the language before the page is drawn -----
// Order: ?lang=ja in the address, then the visitor's last choice, then their browser language.
(function () {
  var lang = new URLSearchParams(location.search).get("lang");
  if (lang !== "en" && lang !== "ja") {
    try { lang = localStorage.getItem("lang"); } catch (e) { lang = null; }
  }
  if (lang !== "en" && lang !== "ja") {
    lang = (navigator.language || "en").toLowerCase().indexOf("ja") === 0 ? "ja" : "en";
  }
  document.documentElement.lang = lang;
})();

document.addEventListener("DOMContentLoaded", function () {
  // ----- 2. EN / Japanese buttons -----
  var buttons = document.querySelectorAll(".lang-switch button");

  function show(lang) {
    document.documentElement.lang = lang;
    document.title = lang === "ja" ? "阪上 奨 | Sho Sakaue" : "Sho Sakaue";
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var lang = b.dataset.lang;
      show(lang);
      try { localStorage.setItem("lang", lang); } catch (e) {}
      // Keep the address in step, so a copied link opens in the same language
      try {
        var url = new URL(location.href);
        url.searchParams.set("lang", lang);
        history.replaceState(null, "", url);
      } catch (e) {}
    });
  });

  show(document.documentElement.lang);

  // ----- 3. Demo videos: turn data-video="..." into a player -----
  document.querySelectorAll(".video").forEach(function (box) {
    var src = (box.dataset.video || "").trim();
    box.dataset.video = src;
    if (!src) return;

    var youtube = src.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/);
    var player;
    if (youtube) {
      player = document.createElement("iframe");
      player.src = "https://www.youtube-nocookie.com/embed/" + youtube[1];
      player.title = "Demo video";
      player.loading = "lazy";
      player.referrerPolicy = "strict-origin-when-cross-origin";
      player.allowFullscreen = true;
    } else {
      player = document.createElement("video");
      player.src = src;
      player.controls = true;
      player.playsInline = true;
      player.preload = "metadata";
    }
    box.appendChild(player);
  });
});
