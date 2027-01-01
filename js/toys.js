/*
 * toys.js — HOMEの遊び
 *  1. 管理人のおすすめ：data/picks.js からランダムに1つ出す
 *  2. 3分さわらないと出るスクリーンセーバー
 *
 * 安全方針は retro.js と同じ。外部通信なし、innerHTML 不使用。
 */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function link(text, href) {
    var a = el("a", "", text);
    a.href = href;
    if (/^https:/.test(href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; a.className = "ext"; }
    return a;
  }

  /* ---------- 1. おすすめ ---------- */
  var picks = (Array.isArray(window.YY_PICKS) ? window.YY_PICKS : []).filter(function (p) {
    return p && typeof p.title === "string" && typeof p.url === "string" && /^https:\/\//.test(p.url);
  });
  // 種類ごとに分け、種類→その中の1件の順で選ぶ。どちらも一巡するまで同じものを出さない
  var groups = {}, bags = {}, kinds = [];
  picks.forEach(function (p) {
    var k = "k:" + String(p.kind || "");
    (groups[k] = groups[k] || []).push(p);
  });
  function shuffled(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i];
      a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function nextPick() {
    if (!kinds.length) kinds = shuffled(Object.keys(groups));
    var k = kinds.pop();
    if (!bags[k] || !bags[k].length) bags[k] = shuffled(groups[k]);
    return bags[k].pop();
  }
  function showPick() {
    var p = nextPick(), card = $("pick-card");
    card.textContent = "";
    card.appendChild(el("span", "pick__kind", String(p.kind || "").slice(0, 12)));
    var h = el("p", "pick__title");
    h.appendChild(link(p.title.slice(0, 80), p.url));
    card.appendChild(h);
    card.appendChild(el("p", "pick__text", String(p.text || "").slice(0, 120)));
  }
  if ($("pick") && picks.length) {
    $("pick").hidden = false;
    showPick();
    $("pick-next").addEventListener("click", showPick);
  }

  /* ---------- 2. スクリーンセーバー ---------- */
  var saver = null, idleTimer = 0;
  var IDLE_MS = 180000;

  function startSaver() {
    if (saver || reduce) return;
    var cv = document.createElement("canvas");
    var ctx = cv.getContext("2d");
    if (!ctx) return;
    cv.className = "saver";
    cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);

    var W, H, scale = Math.min(window.devicePixelRatio || 1, 2);
    function size() {
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * scale; cv.height = H * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
    }
    size();
    var stars = [];
    for (var i = 0; i < 160; i++) stars.push({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() });
    var fs = Math.max(22, Math.min(40, W / 14));
    var t = { x: W * 0.3, y: H * 0.4, vx: 70, vy: 52, c: 0 };
    var colors = ["#39ff88", "#6ec6ff", "#ffe14a", "#ff3b6b", "#c79bff"];
    var last = 0, id = 0, born = Date.now(), sx = null, sy = null;

    function frame(now) {
      var dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#fff";
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        s.z -= dt * 0.18;
        if (s.z <= 0.02) { s.x = Math.random() * 2 - 1; s.y = Math.random() * 2 - 1; s.z = 1; }
        var px = W / 2 + s.x / s.z * W / 2, py = H / 2 + s.y / s.z * H / 2;
        var r = (1 - s.z) * 2 + 0.4;
        ctx.fillRect(px, py, r, r);
      }
      ctx.font = fs + "px 'Times New Roman', serif";
      var tw = ctx.measureText("Yoshioka Yutaka").width;
      t.x += t.vx * dt; t.y += t.vy * dt;
      if (t.x < 0 || t.x + tw > W) { t.vx = t.x < 0 ? Math.abs(t.vx) : -Math.abs(t.vx); t.c++; }
      if (t.y < fs || t.y > H - 8) { t.vy = t.y < fs ? Math.abs(t.vy) : -Math.abs(t.vy); t.c++; }
      ctx.fillStyle = colors[t.c % colors.length];
      ctx.fillText("Yoshioka Yutaka", t.x, t.y);
      id = window.requestAnimationFrame(frame);
    }
    id = window.requestAnimationFrame(frame);

    function stop(e) {
      if (e.type === "pointermove") {
        if (sx === null) { sx = e.clientX; sy = e.clientY; return; }
        if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) < 12) return;
      }
      if (Date.now() - born < 500) return;
      if (e.type === "keydown") e.preventDefault();
      window.cancelAnimationFrame(id);
      ["pointermove", "keydown", "wheel"].forEach(function (n) { window.removeEventListener(n, stop, true); });
      window.removeEventListener("resize", size);
      cv.remove();
      saver = null;
      poke();
    }
    ["pointermove", "keydown", "wheel"].forEach(function (n) { window.addEventListener(n, stop, { capture: true, passive: n === "wheel" }); });
    cv.addEventListener("click", stop); // 下のリンクは押されない
    window.addEventListener("resize", size);
    saver = cv;
  }

  // 紹介動画の再生中と、写真を大きく開いている間は出さない
  function playing() {
    return Array.prototype.some.call(document.querySelectorAll("video"), function (v) { return !v.paused && !v.ended; });
  }

  function poke() {
    window.clearTimeout(idleTimer);
    if (reduce || saver) return;
    idleTimer = window.setTimeout(function () {
      if (document.hidden || playing() || document.querySelector("dialog[open]")) { poke(); return; }
      startSaver();
    }, IDLE_MS);
  }
  ["pointermove", "pointerdown", "keydown", "scroll", "touchstart"].forEach(function (n) {
    window.addEventListener(n, poke, { passive: true });
  });
  poke();
})();
