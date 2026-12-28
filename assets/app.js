(function () {
  var work = document.getElementById("work"), chips = document.getElementById("chips");
  var flat = [];                                   // every clip on the page

  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  (window.GROUPS || []).forEach(function (g) {
    var box = document.createElement("section");
    box.className = "group"; box.id = g.id;
    box.innerHTML = '<h2 class="group-title">' + g.name + '</h2>';
    g.projects.forEach(function (p) { box.appendChild(project(p, g)); });
    work.appendChild(box);
    var li = document.createElement("li"), a = document.createElement("a");
    a.href = "#" + g.id; a.textContent = g.name;
    li.appendChild(a); chips.appendChild(li);
  });

  function project(p, g) {
    var sec = document.createElement("article"), label = p.name || g.name;
    sec.className = "proj rv"; sec.id = p.id; sec.style.setProperty("--c", p.accent);
    sec.innerHTML = '<div class="proj-head">' + (p.name ? '<h3><i></i>' + p.name + '</h3>' : '') +
      '<div class="proj-meta"><b>' + p.tag + '</b>' + p.text + '</div></div>' +
      '<div class="row-wrap"><button class="row-btn prev" type="button" aria-label="Scroll left">' + ARROW + '</button>' +
      '<div class="row"></div><button class="row-btn next" type="button" aria-label="Scroll right">' + ARROW + '</button></div>';
    var row = sec.querySelector(".row"), first = flat.length, start = p.start || 0;
    p.clips.forEach(function (c, i) {
      var idx = flat.length; flat.push({ p: p, c: c, name: label, first: first, count: p.clips.length });
      var b = document.createElement("button");
      b.className = "card " + c.kind; b.style.setProperty("--c", p.accent);
      b.style.setProperty("--i", Math.min(Math.max(i - start, 0), 6));
      b.setAttribute("aria-label", "Play " + label + " - " + c.title);
      b.innerHTML = '<img loading="lazy" decoding="async" draggable="false" src="posters/' + c.slug + '.jpg" alt="' + label + ' - ' + c.title + '">' +
        '<span class="p"><svg viewBox="0 0 24 24"><path d="M6 4v16l14-8z" fill="#fff"/></svg></span><span class="t">' + c.title + '</span>';
      b.addEventListener("click", function () { open(idx); });
      row.appendChild(b);
    });
    carousel(sec, row, start);
    return sec;
  }

  // one row: arrows, mouse drag, and an optional starting position
  function carousel(sec, row, start) {
    var prev = sec.querySelector(".row-btn.prev"), next = sec.querySelector(".row-btn.next"), touched = false;
    function update() {
      var max = row.scrollWidth - row.clientWidth;
      prev.hidden = row.scrollLeft <= 4; next.hidden = row.scrollLeft >= max - 4;
    }
    function place() {
      if (!touched && row.children[start]) row.scrollLeft = row.children[start].offsetLeft - row.children[0].offsetLeft;
      update();
    }
    function page(dir) { touched = true; row.scrollBy({ left: dir * row.clientWidth * 0.8, behavior: "smooth" }); }
    prev.addEventListener("click", function () { page(-1); });
    next.addEventListener("click", function () { page(1); });
    row.addEventListener("scroll", update, { passive: true });
    ["wheel", "touchstart", "keydown"].forEach(function (t) { row.addEventListener(t, function () { touched = true; }, { passive: true }); });

    var down = null, moved = false;
    row.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = { x: e.clientX, left: row.scrollLeft }; moved = false;
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - down.x;
      if (!moved && Math.abs(dx) < 6) return;
      moved = touched = true; row.classList.add("drag"); row.scrollLeft = down.left - dx;
    });
    window.addEventListener("pointerup", function () { down = null; row.classList.remove("drag"); });
    row.addEventListener("click", function (e) { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);

    if ("ResizeObserver" in window) new ResizeObserver(place).observe(row);
    else { window.addEventListener("resize", place); setTimeout(place, 0); }
  }

  // showreel
  var reel = document.getElementById("reel"), box = document.getElementById("showreel"), rp = document.getElementById("reelPlay");
  rp.addEventListener("click", function () { reel.controls = true; box.classList.add("playing"); reel.play(); });
  reel.addEventListener("ended", function () { box.classList.remove("playing"); reel.controls = false; });

  // lightbox
  var lb = document.getElementById("lightbox"), lv = document.getElementById("lbVideo"), cap = document.getElementById("lbCap"), cur = 0;
  function show(i) {
    cur = i;
    var it = flat[cur], h = it.c.kind === "h";
    lv.pause(); lv.src = "media/" + it.c.slug + ".mp4"; lv.poster = "posters/" + it.c.slug + ".jpg";
    lv.style.aspectRatio = h ? "16/9" : "9/16";
    lv.style.height = h ? "auto" : "min(100%, 78dvh)";
    lv.style.width = h ? "min(100%, 1200px)" : "auto";
    cap.textContent = it.name + " / " + it.c.title + "   (" + (cur - it.first + 1) + " of " + it.count + ")";
    lv.play().catch(function () {});
  }
  function step(d) { var it = flat[cur]; show(it.first + (cur - it.first + d + it.count) % it.count); }
  function open(i) { if (!lb.open) lb.showModal(); show(i); }
  function close() { lv.pause(); lv.removeAttribute("src"); lv.load(); if (lb.open) lb.close(); }
  document.getElementById("lbClose").addEventListener("click", close);
  document.getElementById("lbPrev").addEventListener("click", function () { step(-1); });
  document.getElementById("lbNext").addEventListener("click", function () { step(1); });
  lb.addEventListener("cancel", function (e) { e.preventDefault(); close(); });
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.open) return;
    if (e.key === "ArrowLeft") step(-1); else if (e.key === "ArrowRight") step(1);
  });

  // about: live CCTV clock + typewriter text
  var clock = document.getElementById("clock");
  function tick() {
    var d = new Date(), p = function (n) { return (n < 10 ? "0" : "") + n; };
    clock.textContent = p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear() + " " + p(d.getHours()) + ":" + p(d.getMinutes()) + ":" + p(d.getSeconds());
  }
  tick(); setInterval(tick, 1000);

  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var typed = false;
  function startTyping() {
    if (typed) return; typed = true;
    var nodes = Array.prototype.slice.call(document.querySelectorAll(".about .type"));
    var jobs = nodes.map(function (n) { var v = n.querySelector(".vis"); return { n: n, v: v, text: n.querySelector(".sr").textContent, ms: +n.getAttribute("data-speed") || 12 }; });
    if (reduced) { jobs.forEach(function (j) { j.v.textContent = j.text; }); return; }
    var k = 0;
    (function next() {
      if (k >= jobs.length) return;
      var j = jobs[k++], i = 0; j.n.classList.add("typing");
      var t0 = Date.now();
      (function step() {
        i = Math.min(j.text.length, Math.floor((Date.now() - t0) / j.ms) + 1); j.v.textContent = j.text.slice(0, i);
        if (i < j.text.length) setTimeout(step, 16); else { j.n.classList.remove("typing"); next(); }
      })();
    })();
  }
  // reserve the final height so the layout does not jump while typing
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () {
    if (typed) return;
    document.querySelectorAll(".about .type").forEach(function (n) {
      var v = n.querySelector(".vis"); v.textContent = n.querySelector(".sr").textContent;
      n.style.minHeight = n.offsetHeight + "px"; v.textContent = "";
    });
  });
  window.addEventListener("resize", function () { if (typed) document.querySelectorAll(".about .type").forEach(function (n) { n.style.minHeight = ""; }); });

  // scroll reveal
  var els = document.querySelectorAll(".rv, .contact, .about");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); if (x.target.id === "about") startTyping(); io.unobserve(x.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { e.classList.add("rv"); io.observe(e); });
  } else { els.forEach(function (e) { e.classList.add("in"); }); startTyping(); }
})();
