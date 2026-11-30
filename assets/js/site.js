/* __________haus — page behaviour (landing video, work previews, small-screen menu) */
(function () {
  var root = document.documentElement.getAttribute("data-root") || "";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var data = window.HAUS || { projects: [] };

  function url(path) { return root + path + (data.version ? "?v=" + data.version : ""); }

  /* Small-screen menu: only shown by CSS when the links don't fit */
  var menuButton = document.querySelector(".menu-button");
  var nav = document.getElementById("site-nav");
  if (menuButton && nav) {
    function setMenu(open) {
      nav.classList.toggle("is-open", open);
      menuButton.setAttribute("aria-expanded", open ? "true" : "false");
      menuButton.textContent = open ? "CLOSE" : "MENU";
      if (open) { var first = nav.querySelector("a"); if (first) first.focus(); }
    }
    menuButton.addEventListener("click", function () {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenu(false); menuButton.focus();
      }
    });
  }

  /* Landing: hero reel */
  var hero = document.querySelector(".hero-video");
  if (hero && data.hero) {
    var mobile = window.matchMedia("(max-width: 700px) and (orientation: portrait)").matches;
    var poster = url(mobile ? data.hero.posterMobile : data.hero.posterDesktop);
    hero.poster = poster;
    var pause = document.querySelector(".pause-button");
    if (reduceMotion) {
      hero.removeAttribute("autoplay");
      hero.src = url(mobile ? data.hero.mobile : data.hero.desktop);
      hero.preload = "none";
      if (pause) { pause.textContent = "PLAY"; pause.setAttribute("aria-label", "Play background video"); }
    } else {
      hero.src = url(mobile ? data.hero.mobile : data.hero.desktop);
      var p = hero.play(); if (p && p.catch) p.catch(function () {});
    }
    if (pause) {
      pause.addEventListener("click", function () {
        if (hero.paused) {
          hero.play(); pause.textContent = "PAUSE"; pause.setAttribute("aria-label", "Pause background video");
        } else {
          hero.pause(); pause.textContent = "PLAY"; pause.setAttribute("aria-label", "Play background video");
        }
      });
    }
  }

  /* Work: project list + framed preview */
  var list = document.querySelector(".work-list");
  if (list) {
    var frame = document.querySelector(".work-frame");
    var capClient = document.querySelector(".work-caption .client");
    var capYear = document.querySelector(".work-caption .year");
    var count = document.querySelector(".work-count");
    if (count) count.textContent = "Work (" + data.projects.length + ")";

    data.projects.forEach(function (p, i) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.className = "work-entry";
      a.href = "#";
      a.innerHTML =
        '<div class="row"><span>Client: ' + esc(p.client) + '</span><span>' + esc(p.year) + '</span></div>' +
        '<div class="title">Title: ' + esc(p.title) + '</div>' +
        (p.type ? '<div>Type: ' + esc(p.type) + '</div>' : '');
      a.setAttribute("aria-haspopup", "dialog");
      a.addEventListener("click", function (e) {
        e.preventDefault();
        if (small.matches) openPopup(i);
      });
      a.addEventListener("mouseenter", function () { show(i); });
      a.addEventListener("focus", function () { show(i); });
      li.appendChild(a);
      list.appendChild(li);
    });

    var current = -1;
    function fill(target, p) {
      target.innerHTML = "";
      if (p.clip && !reduceMotion) {
        var v = document.createElement("video");
        v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = true;
        v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
        if (p.image) v.poster = url(p.image);
        v.src = url(p.clip);
        target.appendChild(v);
        var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
      } else if (p.image) {
        var img = document.createElement("img");
        img.src = url(p.image); img.alt = "";
        target.appendChild(img);
      }
    }
    function show(i) {
      if (!frame || i === current) return;
      current = i;
      var p = data.projects[i];
      fill(frame, p);
      if (capClient) capClient.textContent = p.client;
      if (capYear) capYear.textContent = p.year;
    }

    /* Small screens: tap a project to open it in a popup */
    var small = window.matchMedia("(max-width: 900px)");
    var popup = document.querySelector(".work-popup");
    var popFrame = popup && popup.querySelector(".work-popup-frame");
    var opener = null;
    function openPopup(i) {
      if (!popup || !popup.showModal) return;
      var p = data.projects[i];
      opener = list.querySelectorAll(".work-entry")[i];
      fill(popFrame, p);
      popup.querySelector(".client").textContent = p.client;
      popup.querySelector(".year").textContent = p.year;
      popup.querySelector(".title").textContent = p.title;
      popup.setAttribute("aria-label", p.client + ", " + p.title);
      document.documentElement.classList.add("popup-open");
      popup.showModal();
    }
    if (popup) {
      popup.querySelector(".work-popup-close").addEventListener("click", function () { popup.close(); });
      popup.addEventListener("click", function (e) { if (e.target === popup) popup.close(); });
      popup.addEventListener("close", function () {
        popFrame.innerHTML = "";
        document.documentElement.classList.remove("popup-open");
        if (opener) opener.focus({ preventScroll: true });
      });
      small.addEventListener("change", function () { if (!small.matches && popup.open) popup.close(); });
    }
    if (window.matchMedia("(min-width: 901px)").matches && data.projects.length) show(0);
  }

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
})();
