/* =====================================================================
   Renders the content from data.js and adds the interactions.
   You shouldn't need to edit this file to change text: use data.js.
   ===================================================================== */
(function () {
  "use strict";

  var D = window.PORTFOLIO;
  if (!D) return;
  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var unfilled = [];

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  // A value like "[[https://github.com/your-username]]" is a placeholder: hide it.
  function isPlaceholder(v, where) {
    var p = !v || /^\s*\[\[/.test(v);
    if (p && v && where) unfilled.push(where + ": " + v);
    return p;
  }
  function ext(url) { return /^https?:\/\//i.test(url); }
  function linkAttrs(url) {
    return 'href="' + esc(url) + '"' + (ext(url) ? ' target="_blank" rel="noopener noreferrer"' : "");
  }

  var ICON = {
    arrow: '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14"/></svg>',
    grid: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14m0 0-6-6m6 6 6-6"/></svg>',
    linkedin: '<svg class="fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
    github: '<svg class="fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></svg>',
    flask: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    badge: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 12l2 2 4-4"/><path d="M12 3l2.4 1.8 3 .1.9 2.9 2.4 1.8-.9 2.9.9 2.9-2.4 1.8-.9 2.9-3 .1L12 21l-2.4-1.8-3-.1-.9-2.9-2.4-1.8.9-2.9-.9-2.9 2.4-1.8.9-2.9 3-.1Z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    award: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="m8.5 14 -1.5 7 5-3 5 3-1.5-7"/></svg>',
    lang: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h9M8.5 3v2M6 5c.5 3 2.5 5.5 5.5 7M11 5c-.8 3.5-3 6-6.5 7.5M13 21l4-10 4 10M14.5 17.5h5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5Z" fill="currentColor" stroke="none"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>',
    chev: '<span class="chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></span>'
  };

  var id = D.identity;
  var hasGithub = !isPlaceholder(id.github, "identity.github");
  var hasKaggle = !isPlaceholder(id.kaggle, "identity.kaggle");
  var hasPhoto = !isPlaceholder(id.photo, "identity.photo");

  /* ---------- hero ---------- */
  $("#hero-badge span:last-child").textContent = id.badge;
  var parts = id.name.split(" ");
  var last = parts.slice(-2).join(" ");
  var first = parts.slice(0, -2).join(" ");
  $("#hero-title").innerHTML = (first ? '<span class="line first"><span>' + esc(first) + "</span></span> " : "") +
    '<span class="line"><span>' + esc(last) + "</span></span>";

  // scrolling tech strip (two copies so the loop is seamless)
  if (D.marquee && D.marquee.length) {
    var mq = D.marquee.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
    $("#marquee").innerHTML = mq + mq.replace(/<span>/g, '<span class="dup">');
  }
  $("#hero-headline").textContent = id.headline;
  $("#hero-keywords").innerHTML = id.keywords.map(function (k) { return "<span>" + esc(k) + "</span>"; }).join("");
  $("#hero-pitch").textContent = id.pitch;

  var ctas = [
    '<a class="btn btn-primary" href="#projects">View projects ' + ICON.grid + "</a>",
    '<a class="btn" data-resume ' + linkAttrs(id.resume) + ' target="_blank" rel="noopener noreferrer">' + ICON.down + " Download resume</a>",
    '<a class="btn" ' + linkAttrs(id.linkedin) + ">" + ICON.linkedin + " LinkedIn</a>"
  ];
  if (hasGithub) ctas.push('<a class="btn" ' + linkAttrs(id.github) + ">" + ICON.github + " GitHub</a>");
  $("#hero-ctas").innerHTML = ctas.join("");

  $("#hero-facts").innerHTML = D.quickFacts.map(function (f) {
    return '<li class="reveal"><span class="num">' + esc(f.value) + '</span><span class="lbl">' + esc(f.label) + "</span></li>";
  }).join("");

  // code card: build the final HTML lines, then "type" them in
  (function codeCard() {
    var lines = D.heroCode;
    var html = [];
    html.push('<span class="k">' + esc(lines[0][0]) + '</span> <span class="v">' + esc(lines[0][1]) + '</span> <span class="p">' + esc(lines[0][2]) + "</span>");
    for (var i = 1; i < lines.length; i++) {
      html.push('  <span class="v">' + esc(lines[i][0]) + '</span><span class="p">:</span> <span class="s">' + esc(lines[i][1]) + '</span><span class="p">,</span>');
    }
    html.push('<span class="p">};</span>');
    var plain = lines.map(function (l, i) { return i === 0 ? l.join(" ") : l[0] + ": " + l[1]; }).join("; ");
    $("#code-card").setAttribute("aria-label", "Profile summary: " + plain);

    var target = $("#code-body");
    if (reduceMotion) { target.innerHTML = html.join("\n"); return; }
    var n = 0;
    target.innerHTML = '<span class="caret"></span>';
    function next() {
      n++;
      target.innerHTML = html.slice(0, n).join("\n") + (n < html.length ? "\n" : " ") + '<span class="caret"></span>';
      if (n < html.length) setTimeout(next, 170);
    }
    setTimeout(next, 450);
  })();

  /* ---------- about ---------- */
  $("#about-text").innerHTML = D.about.paragraphs.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  $("#about-side").innerHTML =
    (hasPhoto
      ? '<img class="avatar" src="' + esc(id.photo) + '" alt="Photo of ' + esc(id.name) + '" width="84" height="84" />'
      : '<div class="avatar mono" aria-hidden="true">' + esc(id.initials) + "</div>") +
    "<h3>" + esc(id.name) + "</h3>" +
    '<p class="sub">Goes by ' + esc(id.shortName) + " · " + esc(id.headline) + "</p>" +
    '<div class="kv">' +
      "<div>" + ICON.pin + "<span>" + esc(id.location) + "</span></div>" +
      "<div>" + ICON.badge + "<span>" + esc(id.workStatus) + "</span></div>" +
      "<div>" + ICON.globe + "<span>" + esc(id.openTo) + "</span></div>" +
    "</div>" +
    '<div class="looking"><strong>What I\'m looking for</strong>' + esc(D.about.lookingFor) + "</div>";

  $("#principles").innerHTML = D.about.principles.map(function (p, i) {
    return '<li class="reveal"><span class="n">0' + (i + 1) + "</span><h3>" + esc(p.title) + "</h3><p>" + esc(p.text) + "</p></li>";
  }).join("");

  /* ---------- featured projects ---------- */
  $("#featured").innerHTML = D.featured.map(function (f) {
    var links = f.links.filter(function (l) { return !isPlaceholder(l.url, f.name + " link"); }).map(function (l) {
      return '<a class="btn ' + (l.primary ? "btn-primary" : "") + '" ' + linkAttrs(l.url) + ">" + esc(l.label) + " " + ICON.arrow + "</a>";
    }).join("");
    var labels = (f.labels || []).map(function (l) {
      var ic = /private/i.test(l) ? ICON.lock : ICON.flask;
      return '<span class="label">' + ic + esc(l) + "</span>";
    }).join("");
    var flowId = "flow-" + f.id;
    return (
      '<article class="feature reveal" id="' + esc(f.id) + '" aria-labelledby="' + esc(f.id) + '-title">' +
        '<div class="feature-main">' +
          "<div>" +
            '<div class="feature-top"><span class="live-pill"><span class="pulse" aria-hidden="true"></span>Live</span><span class="kicker">' + esc(f.kicker) + "</span></div>" +
            '<h3 id="' + esc(f.id) + '-title">' + esc(f.name) + "</h3>" +
            (f.tagline ? '<p class="tagline">' + esc(f.tagline) + "</p>" : "") +
            '<p class="role">' + esc(f.role) + "</p>" +
            '<p class="one-liner">' + esc(f.oneLiner) + "</p>" +
            (f.what ? '<p class="what">' + esc(f.what) + "</p>" : "") +
            (labels ? '<div class="labels">' + labels + "</div>" : "") +
            '<div class="feature-links">' + links + "</div>" +
            (f.note ? '<p class="note">' + ICON.clock + "<span>" + esc(f.note) + "</span></p>" : "") +
            (f.credit ? '<p class="note">' + ICON.info + "<span>" + esc(f.credit) + "</span></p>" : "") +
            '<ul class="highlights">' + f.highlights.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>" +
          "</div>" +
          '<div class="flow" data-flow id="' + flowId + '">' +
            '<div class="flow-head"><p class="flow-title" id="' + flowId + '-t">' + esc(f.flow.title) + "</p>" +
            '<button class="btn btn-small flow-play" type="button" aria-label="Play the ' + esc(f.flow.title.toLowerCase()) + ' walkthrough">' + ICON.play + "<span>Play</span></button></div>" +
            '<div class="flow-steps" role="group" aria-labelledby="' + flowId + '-t"><span class="bar" aria-hidden="true"></span>' +
              f.flow.steps.map(function (s, i) {
                return '<button class="flow-step" type="button" aria-pressed="' + (i === 0) + '" data-i="' + i + '"><span class="num" aria-hidden="true"></span><span>' + esc(s.label) + "</span></button>";
              }).join("") +
            "</div>" +
            '<p class="flow-detail" aria-live="polite"></p>' +
            '<p class="flow-caption">Click a step, or press Play.</p>' +
          "</div>" +
        "</div>" +
        '<div class="feature-foot"><p class="tags-title">Tech stack</p><div class="tags">' +
          f.tags.map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") +
        "</div></div>" +
        '<details class="more"><summary><span>How I built it</span>' + ICON.chev + "</summary>" +
          '<ol class="steps-list">' + f.howIBuiltIt.map(function (s) {
            var m = s.match(/^([^:]{3,40}):\s(.*)$/);
            return "<li>" + (m ? '<span class="lead">' + esc(m[1]) + ":</span> " + esc(m[2]) : esc(s)) + "</li>";
          }).join("") + "</ol>" +
        "</details>" +
      "</article>"
    );
  }).join("");

  // flow widgets
  $all("[data-flow]").forEach(function (el, k) {
    var data = D.featured[k].flow.steps;
    var steps = $all(".flow-step", el);
    var detail = $(".flow-detail", el);
    var bar = $(".bar", el);
    var play = $(".flow-play", el);
    var timer = null;
    var current = 0;

    function show(i) {
      current = i;
      steps.forEach(function (s, j) {
        s.setAttribute("aria-pressed", String(j === i));
        s.classList.toggle("done", j < i);
      });
      detail.innerHTML = "<strong>" + esc(data[i].label) + ".</strong> " + esc(data[i].detail);
      var first = steps[0], cur = steps[i];
      bar.style.height = (cur.offsetTop - first.offsetTop) + "px";
    }
    function stop() {
      clearInterval(timer); timer = null;
      play.innerHTML = ICON.play + "<span>Play</span>";
    }
    function start() {
      if (current >= steps.length - 1) show(0);
      play.innerHTML = ICON.pause + "<span>Pause</span>";
      timer = setInterval(function () {
        if (current >= steps.length - 1) { stop(); return; }
        show(current + 1);
      }, 1900);
    }
    steps.forEach(function (s, i) { s.addEventListener("click", function () { stop(); show(i); }); });
    play.addEventListener("click", function () { timer ? stop() : start(); });
    show(0);
    window.addEventListener("resize", function () { show(current); });

    // auto-play once when it scrolls into view (not with reduced motion)
    if (!reduceMotion && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { io.disconnect(); if (!timer && current === 0) start(); }
      }, { threshold: 0.6 });
      io.observe(el);
    }
  });

  /* ---------- experience ---------- */
  $("#timeline").innerHTML = D.experience.filter(function (e) { return e.show; }).map(function (e) {
    var current = /present/i.test(e.dates);
    var org = e.link ? "<a " + linkAttrs(e.link) + ">" + esc(e.org) + "</a>" : esc(e.org);
    var groups = e.groups && e.groups.length
      ? '<details class="more"><summary><span>See full details (' + e.groups.length + " areas of work)</span>" + ICON.chev + "</summary>" +
          '<div class="t-groups">' + e.groups.map(function (g) {
            return "<div><h4>" + esc(g.title) + '</h4><ul class="bullets">' + g.items.map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") + "</ul></div>";
          }).join("") + "</div></details>"
      : "";
    return (
      '<li class="t-item reveal' + (current ? " current" : "") + '"><span class="t-dot" aria-hidden="true"></span>' +
        '<div class="t-card">' +
          '<div class="t-head"><h3>' + esc(e.role) + ' <span class="at">at</span> ' + org + '</h3><span class="t-dates">' + esc(e.dates) + "</span></div>" +
          '<p class="t-meta">' + esc(e.meta) + "</p>" +
          '<ul class="bullets">' + e.summary.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" +
          groups +
        "</div>" +
      "</li>"
    );
  }).join("");

  /* ---------- publications ---------- */
  $("#pubs").innerHTML = D.publications.map(function (p, i) {
    var authors = esc(p.authors).replace("M. D. Shaikh", "<b>M. D. Shaikh</b>");
    var pills = p.status.map(function (s) {
      return '<span class="pill' + (/preparation|submitted/i.test(s) ? " muted" : "") + '">' + esc(s) + "</span>";
    }).join("");
    var link = p.link && !isPlaceholder(p.link, "publication link")
      ? '<a class="btn btn-small" ' + linkAttrs(p.link) + ">" + esc(p.linkLabel || "Read paper") + " " + ICON.arrow + "</a>"
      : "";
    return (
      '<li class="pub reveal"><span class="pub-n" aria-hidden="true">0' + (i + 1) + "</span>" +
        "<div><h3>" + esc(p.title) + '</h3><p class="authors">' + authors + '</p><p class="venue">' + esc(p.venue) + '</p><div class="pills">' + pills + "</div></div>" +
        "<div>" + link + "</div>" +
      "</li>"
    );
  }).join("");

  /* ---------- more projects ---------- */
  var catLabel = {};
  D.projectFilters.forEach(function (f) { catLabel[f.id] = f.label; });

  $("#project-grid").innerHTML = D.projects.map(function (p) {
    var links = (p.links || []).filter(function (l) { return !isPlaceholder(l.url, p.title + " · " + l.label); }).map(function (l) {
      return '<a class="text-link" ' + linkAttrs(l.url) + ">" + esc(l.label) + " ↗</a>";
    }).join("");
    var details = p.details && p.details.length
      ? "<details><summary>Details</summary><ul>" + p.details.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul></details>"
      : "";
    return (
      '<li class="card reveal" data-cat="' + esc(p.category.join(" ")) + '">' +
        '<p class="card-cat">' + esc(p.category.map(function (c) { return catLabel[c] || c; }).join(" · ")) + "</p>" +
        "<h3>" + esc(p.title) + "</h3>" +
        (p.label ? '<span class="label card-label">' + (/progress/i.test(p.label) ? ICON.clock : ICON.lock) + esc(p.label) + "</span>" : "") +
        "<p>" + esc(p.description) + "</p>" +
        details +
        '<div class="tags">' + p.tags.map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>" +
        (links ? '<div class="card-links">' + links + "</div>" : "") +
      "</li>"
    );
  }).join("");

  $("#filters").innerHTML = D.projectFilters.map(function (f, i) {
    var count = f.id === "all" ? D.projects.length : D.projects.filter(function (p) { return p.category.indexOf(f.id) > -1; }).length;
    return '<button class="chip" type="button" data-filter="' + esc(f.id) + '" aria-pressed="' + (i === 0) + '">' + esc(f.label) + '<span class="count">' + count + "</span></button>";
  }).join("");

  $("#filters").addEventListener("click", function (ev) {
    var btn = ev.target.closest(".chip");
    if (!btn) return;
    var f = btn.getAttribute("data-filter");
    $all(".chip", this).forEach(function (c) { c.setAttribute("aria-pressed", String(c === btn)); });
    var shown = 0;
    $all("#project-grid .card").forEach(function (card) {
      var match = f === "all" || card.getAttribute("data-cat").split(" ").indexOf(f) > -1;
      card.classList.toggle("hide", !match);
      card.classList.remove("pop");
      if (match) { shown++; void card.offsetWidth; card.classList.add("pop", "in"); }
    });
    $("#filter-status").textContent = "Showing " + shown + " project" + (shown === 1 ? "" : "s");
  });

  /* ---------- skills ---------- */
  function skillGroups(list) {
    return list.map(function (g) {
      return '<div class="skill-group reveal"><h3>' + esc(g.group) + ' <span class="c">' + g.items.length + "</span></h3>" +
        '<div class="tags">' + g.items.map(function (s) { return '<span class="tag">' + esc(s) + "</span>"; }).join("") + "</div></div>";
    }).join("");
  }
  $("#skills-list").innerHTML = skillGroups(D.skills);
  $("#skills-secondary").innerHTML = skillGroups(D.skillsSecondary);

  var skillInput = $("#skill-input");
  skillInput.addEventListener("input", function () {
    var q = this.value.trim().toLowerCase();
    var mainWrap = $("#skills-list"), secWrap = $("#skills-secondary");
    [mainWrap, secWrap].forEach(function (w) { w.classList.toggle("searching", !!q); });
    var mainHits = 0, secHits = [];
    [mainWrap, secWrap].forEach(function (w, wi) {
      $all(".skill-group", w).forEach(function (g) {
        var any = false;
        $all(".tag", g).forEach(function (t) {
          var hit = !!q && t.textContent.toLowerCase().indexOf(q) > -1;
          t.classList.toggle("match", hit);
          if (hit) { any = true; if (wi === 0) mainHits++; else secHits.push($("h3", g).firstChild.textContent.trim()); }
        });
        g.classList.toggle("has-match", any);
      });
    });
    var status = $("#skill-status");
    if (!q) { status.textContent = ""; return; }
    if (mainHits) status.textContent = "✓ " + mainHits + " match" + (mainHits === 1 ? "" : "es") + " in my core skills.";
    else if (secHits.length) status.textContent = "Found under “" + secHits[0] + "”.";
    else status.textContent = "Not on my list yet, but I pick things up fast. Ask me about it!";
  });

  /* ---------- education & certifications ---------- */
  $("#edu").innerHTML = D.education.map(function (e) {
    return '<li class="reveal"><h3>' + esc(e.degree) + '</h3><p class="school">' + esc(e.school) + '</p><p class="meta"><span>' + esc(e.place) + "</span><span>" + esc(e.dates) + "</span>" +
      (D.showGPA && e.grade ? '<span class="grade">' + esc(e.grade) + "</span>" : "") + "</p></li>";
  }).join("");

  var certHtml = '<div class="cert-box reveal">' +
    "<div><h3>Certifications</h3><ul class=\"cert-list\">" + D.certifications.map(function (c) {
      return '<li><span class="ico">' + ICON.award + "</span><span>" + esc(c.name) + (c.issuer ? "<small>" + esc(c.issuer) + "</small>" : "") + "</span></li>";
    }).join("") + "</ul></div>";
  if (D.showInProgressCerts && D.inProgressCerts.length) {
    certHtml += '<div><h3>In progress</h3><ul class="cert-list progress-list">' + D.inProgressCerts.map(function (c) {
      return '<li><span class="ico">' + ICON.clock + "</span><span>" + esc(c) + "</span></li>";
    }).join("") + "</ul></div>";
  }
  certHtml += '<div><h3>Languages</h3><ul class="cert-list">' + D.spokenLanguages.map(function (l) {
    return '<li><span class="ico">' + ICON.lang + "</span><span>" + esc(l.name) + "<small>" + esc(l.level) + "</small></span></li>";
  }).join("") + "</ul></div></div>";
  $("#certs").innerHTML = certHtml;

  /* ---------- contact ---------- */
  $("#contact-title").textContent = D.contact.heading;
  $("#contact-text").textContent = D.contact.text;
  var actions = [
    '<a class="btn btn-primary" href="mailto:' + esc(id.email) + '">' + ICON.mail + " Email me</a>",
    '<button class="btn" type="button" id="copy-email">' + ICON.copy + " Copy email</button>",
    '<a class="btn" ' + linkAttrs(id.linkedin) + ">" + ICON.linkedin + " LinkedIn</a>"
  ];
  if (hasGithub) actions.push('<a class="btn" ' + linkAttrs(id.github) + ">" + ICON.github + " GitHub</a>");
  if (id.showPhone && id.phone) actions.push('<a class="btn" href="tel:' + esc(id.phone.replace(/[^\d+]/g, "")) + '">' + ICON.phone + " " + esc(id.phone) + "</a>");
  $("#contact-actions").innerHTML = actions.join("");
  $("#contact-refs").innerHTML = '<span class="email-line">' + esc(id.email) + "</span><br />" + esc(D.contact.references);

  var toastEl = $("#toast"), toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }
  $("#copy-email").addEventListener("click", function () {
    var done = function () { toast("Email copied: " + id.email); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(id.email).then(done, function () { fallbackCopy(); });
    } else fallbackCopy();
    function fallbackCopy() {
      var ta = document.createElement("textarea");
      ta.value = id.email; ta.setAttribute("readonly", ""); ta.style.position = "absolute"; ta.style.left = "-9999px";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast(id.email); }
      document.body.removeChild(ta);
    }
  });

  /* ---------- footer ---------- */
  $("#footer-credit").innerHTML = esc(D.footer.credit) + " · © " + new Date().getFullYear();
  var fl = [
    '<li><a href="mailto:' + esc(id.email) + '">Email</a></li>',
    "<li><a " + linkAttrs(id.linkedin) + ">LinkedIn</a></li>"
  ];
  if (hasGithub) fl.push("<li><a " + linkAttrs(id.github) + ">GitHub</a></li>");
  if (hasKaggle) fl.push("<li><a " + linkAttrs(id.kaggle) + ">Kaggle</a></li>");
  fl.push('<li><a data-resume href="' + esc(id.resume) + '" target="_blank" rel="noopener noreferrer">Resume</a></li>');
  $("#footer-links").innerHTML = fl.join("");

  // keep every resume link pointing at the path in data.js
  $all("[data-resume]").forEach(function (a) { a.setAttribute("href", id.resume); });

  /* ---------- theme toggle ---------- */
  var root = document.documentElement;
  var themeBtn = $("#theme-toggle");
  function syncThemeLabel() {
    var dark = root.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
  syncThemeLabel();
  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncThemeLabel();
  });

  /* ---------- mobile menu ---------- */
  var menuBtn = $("#menu-toggle"), navLinks = $("#nav-links");
  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", function () { setMenu(!navLinks.classList.contains("open")); });
  navLinks.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navLinks.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
  });
  document.addEventListener("click", function (e) {
    if (navLinks.classList.contains("open") && !e.target.closest(".nav")) setMenu(false);
  });

  /* =====================================================================
     v3: architecture explorer, hero canvas, scroll + card motion
     ===================================================================== */

  /* ---------- section headings: split into words for the reveal ---------- */
  $all(".section-head h2").forEach(function (h) {
    var words = h.textContent.trim().split(/\s+/);
    h.innerHTML = words.map(function (w, i) {
      return '<span class="w"><span style="--i:' + i + '">' + esc(w) + "</span></span>";
    }).join(" ");
  });

  /* ---------- architecture explorer ---------- */
  (function architecture() {
    var systems = D.architecture || [];
    var root = $("#arch");
    if (!systems.length || !root) { var sec = $("#systems"); if (sec) sec.hidden = true; return; }

    var SVGNS = "http://www.w3.org/2000/svg";
    var KIND = { input: "Input / data", code: "Deterministic code", ai: "AI / ML model", human: "People / outside party" };
    var tabsEl = $("#arch-tabs"), stage = $("#arch-stage"), svg = $("#arch-edges"), panel = $("#arch-panel");
    var titleEl = $("#arch-title"), capEl = $("#arch-caption"), detailEl = $("#arch-detail");
    var legendEl = $("#arch-legend"), playBtn = $("#arch-play");
    var current = 0, nodes = {}, edges = [], activeId = null, timer = null, traceIdx = -1, touched = false, packetTimer;

    tabsEl.innerHTML = '<span class="arch-glider" aria-hidden="true"></span>' + systems.map(function (s, i) {
      return '<button class="arch-tab" role="tab" type="button" id="arch-tab-' + i + '" aria-controls="arch-panel" aria-selected="' +
        (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-i="' + i + '">' + esc(s.tab) +
        (s.badge ? '<span class="arch-badge">' + esc(s.badge) + "</span>" : "") + "</button>";
    }).join("");
    var tabs = $all(".arch-tab", tabsEl), glider = $(".arch-glider", tabsEl);

    function moveGlider() {
      var t = tabs[current];
      glider.style.width = t.offsetWidth + "px";
      glider.style.transform = "translateX(" + t.offsetLeft + "px)";
      var l = t.offsetLeft, r = l + t.offsetWidth;
      if (l < tabsEl.scrollLeft) tabsEl.scrollLeft = l - 10;
      else if (r > tabsEl.scrollLeft + tabsEl.clientWidth) tabsEl.scrollLeft = r - tabsEl.clientWidth + 10;
    }

    function setPlayLabel(playing) {
      playBtn.innerHTML = playing ? ICON.pause + "<span>Pause</span>"
        : ICON.play + "<span>" + (traceIdx >= 0 ? "Trace again" : "Trace the flow") + "</span>";
      playBtn.setAttribute("aria-pressed", String(!!playing));
    }

    function showDetail(id) {
      if (!id) { detailEl.innerHTML = '<span class="hint">Hover or tap any box to see what it does.</span>'; return; }
      var n = nodes[id].data;
      detailEl.innerHTML = "<strong>" + esc(n.title) + "</strong>" +
        '<span class="kp ' + esc(n.kind) + '">' + esc(KIND[n.kind] || n.kind) + "</span>" +
        (n.mine ? '<span class="kp mine">Built by me</span>' : "") +
        '<span class="d">' + esc(n.text) + "</span>";
    }

    function highlight() {
      var trace = systems[current].trace || [];
      var visited = traceIdx >= 0 ? trace.slice(0, traceIdx + 1) : [];
      Object.keys(nodes).forEach(function (k) {
        var el = nodes[k].el;
        var related = !activeId || k === activeId || edges.some(function (e) {
          return (e.from === activeId && e.to === k) || (e.to === activeId && e.from === k);
        });
        el.classList.toggle("active", k === activeId);
        el.classList.toggle("dim", !related);
        el.classList.toggle("lit", visited.indexOf(k) > -1 && k !== activeId);
        el.setAttribute("aria-pressed", String(k === activeId));
      });
      edges.forEach(function (e) {
        var hot = !!activeId && (e.from === activeId || e.to === activeId);
        e.path.classList.toggle("hot", hot);
        e.path.classList.toggle("dim", !!activeId && !hot);
        e.path.setAttribute("marker-end", hot ? "url(#ah-hot)" : "url(#ah)");
        if (e.dot) e.dot.classList.toggle("dim", !!activeId && !hot);
      });
    }

    function activate(id) {
      activeId = id;
      showDetail(id);
      highlight();
    }

    function rectOf(el) {
      return { w: el.offsetWidth, h: el.offsetHeight, cx: el.offsetLeft + el.offsetWidth / 2, cy: el.offsetTop + el.offsetHeight / 2 };
    }
    function pathFor(a, b) {
      var dx = b.cx - a.cx, dy = b.cy - a.cy, sx, sy, ex, ey, k;
      if (Math.abs(dx) > Math.abs(dy) * 0.9) {
        var dir = dx > 0 ? 1 : -1;
        sx = a.cx + dir * a.w / 2; sy = a.cy; ex = b.cx - dir * (b.w / 2 + 7); ey = b.cy;
        k = Math.max(22, Math.abs(ex - sx) / 2);
        return "M" + sx + "," + sy + " C" + (sx + dir * k) + "," + sy + " " + (ex - dir * k) + "," + ey + " " + ex + "," + ey;
      }
      var dv = dy > 0 ? 1 : -1;
      sx = a.cx; sy = a.cy + dv * a.h / 2; ex = b.cx; ey = b.cy - dv * (b.h / 2 + 7);
      k = Math.max(18, Math.abs(ey - sy) / 2);
      return "M" + sx + "," + sy + " C" + sx + "," + (sy + dv * k) + " " + ex + "," + (ey - dv * k) + " " + ex + "," + ey;
    }

    function drawEdges(animate) {
      var s = systems[current];
      clearTimeout(packetTimer);
      svg.setAttribute("width", stage.clientWidth);
      svg.setAttribute("height", stage.clientHeight);
      svg.setAttribute("viewBox", "0 0 " + stage.clientWidth + " " + stage.clientHeight);
      svg.innerHTML =
        '<defs><marker id="ah" viewBox="0 0 8 8" refX="2" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="ah" d="M0,0 L8,4 L0,8 z"/></marker>' +
        '<marker id="ah-hot" viewBox="0 0 8 8" refX="2" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path class="ah-hot" d="M0,0 L8,4 L0,8 z"/></marker></defs>';
      edges = [];
      s.edges.forEach(function (e, k) {
        if (!nodes[e[0]] || !nodes[e[1]]) return;
        var p = document.createElementNS(SVGNS, "path");
        p.setAttribute("d", pathFor(rectOf(nodes[e[0]].el), rectOf(nodes[e[1]].el)));
        p.setAttribute("class", "edge");
        p.setAttribute("marker-end", "url(#ah)");
        p.id = "edge-" + s.id + "-" + k;
        svg.appendChild(p);
        var len = p.getTotalLength();
        var dot = null;
        if (!reduceMotion) {
          dot = document.createElementNS(SVGNS, "circle");
          dot.setAttribute("r", "3.5");
          dot.setAttribute("class", "packet");
          var am = document.createElementNS(SVGNS, "animateMotion");
          am.setAttribute("dur", Math.max(1.3, len / 95).toFixed(2) + "s");
          am.setAttribute("repeatCount", "indefinite");
          am.setAttribute("begin", ((k * 0.43) % 1.8).toFixed(2) + "s");
          var mp = document.createElementNS(SVGNS, "mpath");
          mp.setAttribute("href", "#" + p.id);
          mp.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", "#" + p.id);
          am.appendChild(mp);
          dot.appendChild(am);
          svg.appendChild(dot);
        }
        edges.push({ from: e[0], to: e[1], path: p, dot: dot });
        if (animate && !reduceMotion && p.animate) {
          p.style.strokeDasharray = len + " " + len;
          var anim = p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
            { duration: 650, delay: 250 + k * 80, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" });
          anim.onfinish = function () { p.style.strokeDasharray = ""; p.classList.add("flowing"); };
        } else if (!reduceMotion) {
          p.classList.add("flowing");
        }
      });
      if (!reduceMotion) {
        packetTimer = setTimeout(function () {
          edges.forEach(function (e) { if (e.dot) e.dot.classList.add("on"); });
        }, animate ? 300 + s.edges.length * 80 + 600 : 0);
      }
      highlight();
    }

    function layout(animate) {
      var s = systems[current];
      var W = stage.clientWidth;
      var cols = 0, rows = 0;
      s.nodes.forEach(function (n) { cols = Math.max(cols, n.col + 1); rows = Math.max(rows, n.row + 1); });
      var vertical = W < 620;
      stage.classList.toggle("vertical", vertical);
      var C = vertical ? rows : cols, R = vertical ? cols : rows;
      var cellW = W / C;
      var nodeW = Math.min(cellW - (vertical ? 12 : 26), vertical ? 170 : 196);
      s.nodes.forEach(function (n) { nodes[n.id].el.style.width = nodeW + "px"; });
      var maxH = 0;
      s.nodes.forEach(function (n) { maxH = Math.max(maxH, nodes[n.id].el.offsetHeight); });
      var rowH = maxH + (vertical ? 44 : 40);
      stage.style.height = R * rowH + "px";
      s.nodes.forEach(function (n) {
        var el = nodes[n.id].el;
        var c = vertical ? n.row : n.col, r = vertical ? n.col : n.row;
        el.style.left = (cellW * (c + 0.5) - nodeW / 2) + "px";
        el.style.top = (rowH * (r + 0.5) - el.offsetHeight / 2) + "px";
      });
      drawEdges(animate);
    }

    function render(i, animate) {
      stopTrace();
      current = i; activeId = null; traceIdx = -1;
      var s = systems[i];
      tabs.forEach(function (t, j) {
        t.setAttribute("aria-selected", String(j === i));
        t.tabIndex = j === i ? 0 : -1;
      });
      panel.setAttribute("aria-labelledby", "arch-tab-" + i);
      moveGlider();
      titleEl.textContent = s.title;
      capEl.textContent = s.caption || "";

      var kinds = {}, hasMine = false;
      s.nodes.forEach(function (n) { kinds[n.kind] = true; if (n.mine) hasMine = true; });
      legendEl.innerHTML = ["input", "code", "ai", "human"].filter(function (k) { return kinds[k]; }).map(function (k) {
        return '<li><span class="sw sw-' + k + '"></span>' + KIND[k] + "</li>";
      }).join("") + (hasMine ? '<li><span class="sw sw-mine">Built by me</span>marked parts are mine</li>' : "");

      $all(".arch-node", stage).forEach(function (n) { n.remove(); });
      nodes = {};
      s.nodes.forEach(function (n, k) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "arch-node k-" + n.kind + (n.mine ? " mine" : "") + (animate && !reduceMotion ? " enter" : "");
        if (animate) b.style.animationDelay = k * 55 + "ms";
        b.setAttribute("data-id", n.id);
        b.setAttribute("aria-pressed", "false");
        b.innerHTML = (n.mine ? '<span class="mine-tag" aria-hidden="true">Built by me</span>' : "") +
          '<span class="t">' + esc(n.title) + '</span><span class="s">' + esc(n.sub || "") + "</span>";
        stage.appendChild(b);
        nodes[n.id] = { el: b, data: n };
      });
      layout(animate);
      showDetail(null);
      setPlayLabel(false);
    }

    function stopTrace() {
      if (timer) { clearInterval(timer); timer = null; }
      setPlayLabel(false);
    }
    function startTrace() {
      var trace = systems[current].trace || [];
      if (!trace.length) return;
      stopTrace();
      traceIdx = 0;
      activate(trace[0]);
      setPlayLabel(true);
      timer = setInterval(function () {
        if (traceIdx >= trace.length - 1) { stopTrace(); return; }
        traceIdx++;
        activate(trace[traceIdx]);
      }, 1600);
    }

    // events
    tabsEl.addEventListener("click", function (e) {
      var t = e.target.closest(".arch-tab");
      if (!t) return;
      touched = true;
      var i = +t.getAttribute("data-i");
      if (i !== current) render(i, true);
    });
    tabsEl.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      var n = tabs.length, i = current;
      if (e.key === "ArrowRight") i = (current + 1) % n;
      if (e.key === "ArrowLeft") i = (current - 1 + n) % n;
      if (e.key === "Home") i = 0;
      if (e.key === "End") i = n - 1;
      touched = true;
      render(i, true);
      tabs[i].focus();
    });
    stage.addEventListener("click", function (e) {
      var b = e.target.closest(".arch-node");
      if (!b) return;
      touched = true; stopTrace(); traceIdx = -1;
      var id = b.getAttribute("data-id");
      activate(activeId === id && e.detail > 0 && e.pointerType !== "mouse" ? null : id);
    });
    stage.addEventListener("pointerover", function (e) {
      if (e.pointerType !== "mouse") return;
      var b = e.target.closest(".arch-node");
      if (!b || timer) return;
      touched = true; traceIdx = -1;
      activate(b.getAttribute("data-id"));
    });
    stage.addEventListener("focusin", function (e) {
      var b = e.target.closest(".arch-node");
      if (b && !timer) activate(b.getAttribute("data-id"));
    });
    playBtn.addEventListener("click", function () {
      touched = true;
      if (timer) stopTrace(); else startTrace();
    });

    var rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () { moveGlider(); layout(false); }, 120);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { moveGlider(); layout(false); });

    render(0, false);

    // first time it scrolls into view: draw it in, then trace once
    if ("IntersectionObserver" in window) {
      var seen = false;
      var io = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting || seen) return;
        seen = true; io.disconnect();
        if (!touched) {
          render(current, true);
          if (!reduceMotion) setTimeout(function () { if (!touched) startTrace(); }, 1400);
        }
      }, { threshold: 0.45 });
      io.observe(root);
    }
  })();

  /* ---------- hero: drifting network canvas ---------- */
  (function heroCanvas() {
    var cv = $("#hero-canvas");
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d"), hero = $("#hero");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var pts = [], W = 0, H = 0, mouse = { x: -9999, y: -9999 }, visible = true, raf = 0, col = {};

    function readColors() {
      var cs = getComputedStyle(document.documentElement);
      col.a = cs.getPropertyValue("--accent-strong").trim() || "#ea580c";
      col.l = cs.getPropertyValue("--faint").trim() || "#888";
    }
    function size() {
      W = hero.clientWidth; H = hero.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      cv.style.width = W + "px"; cv.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(72, (W * H) / 15000));
      pts = [];
      for (var i = 0; i < n; i++) {
        pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28, r: 1 + Math.random() * 1.5, hot: Math.random() < 0.16 });
      }
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      var i, j, p, q, dx, dy, d;
      for (i = 0; i < pts.length; i++) {
        p = pts[i];
        if (!reduceMotion) {
          p.x += p.vx; p.y += p.vy;
          dx = mouse.x - p.x; dy = mouse.y - p.y; d = Math.sqrt(dx * dx + dy * dy);
          if (d < 180) { p.x += dx * 0.0025; p.y += dy * 0.0025; }
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
        }
      }
      ctx.lineWidth = 1;
      for (i = 0; i < pts.length; i++) {
        p = pts[i];
        for (j = i + 1; j < pts.length; j++) {
          q = pts[j]; dx = p.x - q.x; dy = p.y - q.y; d = dx * dx + dy * dy;
          if (d < 15000) {
            ctx.globalAlpha = (1 - d / 15000) * 0.35;
            ctx.strokeStyle = (p.hot && q.hot) ? col.a : col.l;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        dx = mouse.x - p.x; dy = mouse.y - p.y; d = Math.sqrt(dx * dx + dy * dy);
        if (d < 170) {
          ctx.globalAlpha = (1 - d / 170) * 0.55;
          ctx.strokeStyle = col.a;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      for (i = 0; i < pts.length; i++) {
        p = pts[i];
        ctx.globalAlpha = p.hot ? 0.9 : 0.55;
        ctx.fillStyle = p.hot ? col.a : col.l;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    function loop() {
      draw();
      if (visible && !document.hidden && !reduceMotion) raf = requestAnimationFrame(loop);
      else raf = 0;
    }
    function kick() { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop); }

    readColors(); size(); draw();
    if (!reduceMotion) {
      kick();
      hero.addEventListener("pointermove", function (e) {
        var r = hero.getBoundingClientRect();
        mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      });
      hero.addEventListener("pointerleave", function () { mouse.x = mouse.y = -9999; });
      document.addEventListener("visibilitychange", kick);
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (en) { visible = en[0].isIntersecting; kick(); }).observe(hero);
      }
    }
    var st;
    window.addEventListener("resize", function () { clearTimeout(st); st = setTimeout(function () { size(); draw(); }, 150); });
    new MutationObserver(function () { readColors(); draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  })();

  /* ---------- quick facts: count numbers up ---------- */
  if (!reduceMotion) {
    $all("#hero-facts .num").forEach(function (el) {
      var target = parseInt(el.textContent, 10);
      if (isNaN(target) || String(target) !== el.textContent.trim()) return;
      el.textContent = "0";
      var start = null;
      setTimeout(function () {
        requestAnimationFrame(function step(t) {
          if (!start) start = t;
          var k = Math.min(1, (t - start) / 900);
          el.textContent = String(Math.round(target * (1 - Math.pow(1 - k, 3))));
          if (k < 1) requestAnimationFrame(step);
        });
      }, 1000);
    });
  }

  /* ---------- timeline line fills as you scroll ---------- */
  var tlEl = $("#timeline"), tlItems = $all("#timeline .t-item");
  function timelineProgress() {
    if (!tlEl) return;
    var r = tlEl.getBoundingClientRect(), mark = window.innerHeight * 0.6;
    var p = Math.max(0, Math.min(1, (mark - r.top) / r.height));
    tlEl.style.setProperty("--p", p.toFixed(3));
    tlItems.forEach(function (it) { it.classList.toggle("passed", r.top + it.offsetTop + 34 < mark); });
  }

  /* ---------- cards: pointer spotlight + gentle tilt ---------- */
  $all(".feature, .principles li, .t-card, .pub, .skill-group, .edu li, .cert-box").forEach(function (el) { el.classList.add("spot"); });
  $all("#project-grid .card").forEach(function (el) { el.classList.add("spot", "tilt"); });
  if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
    document.addEventListener("pointermove", function (e) {
      var el = e.target.closest && e.target.closest(".spot");
      if (!el) return;
      var r = el.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top;
      el.style.setProperty("--sx", x + "px");
      el.style.setProperty("--sy", y + "px");
      if (el.classList.contains("tilt")) {
        var rx = (y / r.height - 0.5) * -5, ry = (x / r.width - 0.5) * 6;
        el.style.transform = "perspective(900px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateY(-4px)";
      }
    }, { passive: true });
    document.addEventListener("pointerout", function (e) {
      var el = e.target.closest && e.target.closest(".spot");
      if (!el || el.contains(e.relatedTarget)) return;
      el.style.removeProperty("--sx"); el.style.removeProperty("--sy");
      if (el.classList.contains("tilt")) el.style.transform = "";
    });
  }

  /* ---------- scroll: progress bar, header border, active nav ---------- */
  var header = $(".site-header"), bar = $("#progress-bar"), ticking = false;
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? h.scrollTop / max : 0) + ")";
    timelineProgress();
    header.classList.toggle("scrolled", h.scrollTop > 8);
    ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  if ("IntersectionObserver" in window) {
    var navMap = {};
    $all(".nav-links a").forEach(function (a) { navMap[a.getAttribute("href").slice(1)] = a; });
    // sections that belong to a nav item
    var sectionToNav = { about: "about", projects: "projects", systems: "projects", "more-projects": "projects", experience: "experience", research: "research", skills: "skills", education: "skills", contact: "contact" };
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var key = sectionToNav[en.target.id];
        Object.keys(navMap).forEach(function (k) {
          navMap[k].classList.toggle("active", k === key);
          if (k === key) navMap[k].setAttribute("aria-current", "true"); else navMap[k].removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(sectionToNav).forEach(function (s) { var el = document.getElementById(s); if (el) spy.observe(el); });
    var heroEl = $("#hero");
    new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) Object.keys(navMap).forEach(function (k) { navMap[k].classList.remove("active"); navMap[k].removeAttribute("aria-current"); });
    }, { rootMargin: "-45% 0px -50% 0px" }).observe(heroEl);

    // reveal on scroll
    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); rev.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    $all(".reveal").forEach(function (el) { rev.observe(el); });
  } else {
    $all(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- hero spotlight follows the pointer ---------- */
  if (!reduceMotion) {
    var hero = $("#hero"), bg = $(".hero-bg");
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      bg.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
      bg.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
    });
  }

  /* ---------- tell the owner what's still unfilled ---------- */
  if (unfilled.length && window.console) {
    console.info("[portfolio] Hidden until you fill them in (edit assets/js/data.js):\n- " + unfilled.join("\n- "));
  }
})();
