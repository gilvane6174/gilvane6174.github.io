/*
 * common.js — 全ページ共通
 * ・他サイトの iframe に埋め込まれたら表示を止める（クリックジャッキング対策）
 *   GitHub Pages は HTTP ヘッダーを設定できず、frame-ancestors を
 *   <meta> CSP で指定しても無効なため、JS 側で補う。
 * ・ライト／ダーク表示の切り替え
 *   - 新しく開いたときはダーク表示（同じタブの中では選んだ表示を引き継ぐ）
 *   - 切り替えた表示は、そのタブを開いている間だけ覚える（sessionStorage）。閉じると忘れる
 *   - [data-theme-switch] の場所に「ライト」「ダーク」の2つのボタンを作る
 *   - <html data-theme-float> のページには、右下に浮いた切替ボタンも作る（狭い画面では CSS で隠す）
 *   - <html data-theme-fixed="dark"> のページ（地下室・改造中）は固定で、ボタンを作らない
 *   - <head> の中で読み込むので、表示前に色が決まり、ちらつかない
 *   - 印刷するときは、一時的にライト表示にして閉じた項目も開く
 * ・外部への通信は一切しない。
 */
(function () {
  "use strict";
  try {
    if (window.top !== window.self) {
      document.documentElement.style.display = "none";
      window.top.location.replace(window.self.location.href);
    }
  } catch (e) {
    // 別オリジンで top にアクセスできない場合も表示を止めたまま
    document.documentElement.style.display = "none";
  }
})();

(function () {
  "use strict";
  var KEY = "yy_theme";
  var root = document.documentElement;
  var fixed = root.getAttribute("data-theme-fixed");

  // 以前の版が端末に残した設定は使わずに消す（初期表示をダークにそろえるため）
  try { window.localStorage.removeItem(KEY); } catch (e) { /* 使えなくても問題なし */ }

  function saved() {
    try {
      var v = window.sessionStorage.getItem(KEY);
      return (v === "light" || v === "dark") ? v : null;
    } catch (e) { return null; }
  }
  function save(v) {
    try { window.sessionStorage.setItem(KEY, v); } catch (e) { /* 保存できなくても切り替えは効く */ }
  }
  function current() { return root.getAttribute("data-theme") === "light" ? "light" : "dark"; }

  // 印刷するときだけ、白い紙で読めるライト表示にして、閉じた項目もすべて開く（終わったら元に戻す）
  var beforePrint = null;
  var closedForPrint = [];
  window.addEventListener("beforeprint", function () {
    beforePrint = current();
    root.setAttribute("data-theme", "light");
    var ds = document.querySelectorAll("details:not([open])");
    for (var i = 0; i < ds.length; i++) { ds[i].setAttribute("open", ""); closedForPrint.push(ds[i]); }
  });
  window.addEventListener("afterprint", function () {
    if (beforePrint) root.setAttribute("data-theme", beforePrint);
    beforePrint = null;
    for (var i = 0; i < closedForPrint.length; i++) closedForPrint[i].removeAttribute("open");
    closedForPrint = [];
  });

  if (fixed === "light" || fixed === "dark") {
    root.setAttribute("data-theme", fixed);
    return;
  }
  root.setAttribute("data-theme", saved() || "dark");

  var floatBtn = null;
  var switches = [];

  function refresh() {
    var cur = current();
    if (floatBtn) {
      var next = cur === "light" ? "ダーク" : "ライト";
      floatBtn.textContent = "";
      var icon = document.createElement("span");
      icon.className = "theme-toggle__icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = cur === "light" ? "☾" : "☀";
      var text = document.createElement("span");
      text.className = "theme-toggle__text";
      text.textContent = next + "表示";
      floatBtn.appendChild(icon);
      floatBtn.appendChild(text);
      floatBtn.setAttribute("aria-label", next + "表示に切り替える");
    }
    for (var i = 0; i < switches.length; i++) {
      switches[i].setAttribute("aria-pressed", switches[i].getAttribute("data-value") === cur ? "true" : "false");
    }
  }

  function setTheme(v) {
    if (v === current()) return;
    save(v);
    root.setAttribute("data-theme", v);
    var ev;
    try { ev = new CustomEvent("yy-themechange", { detail: v }); }
    catch (e) { ev = document.createEvent("CustomEvent"); ev.initCustomEvent("yy-themechange", false, false, v); }
    document.dispatchEvent(ev);
    refresh();
  }

  function setup() {
    // 「ライト」「ダーク」の2つのボタン
    var boxes = document.querySelectorAll("[data-theme-switch]");
    for (var i = 0; i < boxes.length; i++) {
      var box = boxes[i];
      var label = document.createElement("span");
      label.className = "theme-switch__label";
      label.textContent = "表示";
      box.appendChild(label);
      [["light", "ライト"], ["dark", "ダーク"]].forEach(function (pair) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "theme-switch__btn";
        b.setAttribute("data-value", pair[0]);
        b.textContent = pair[1];
        b.addEventListener("click", function () { setTheme(pair[0]); });
        box.appendChild(b);
        switches.push(b);
      });
      box.hidden = false;
    }
    // 右下に浮いた切替ボタン
    if (root.hasAttribute("data-theme-float")) {
      floatBtn = document.createElement("button");
      floatBtn.type = "button";
      floatBtn.className = "theme-toggle";
      floatBtn.addEventListener("click", function () { setTheme(current() === "light" ? "dark" : "light"); });
      document.body.appendChild(floatBtn);
    }
    refresh();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup);
  else setup();
})();

// 紹介動画：閉じたら止める。ほかの動画を再生したら、先の動画を止める
(function () {
  "use strict";
  document.addEventListener("toggle", function (e) {
    var d = e.target;
    if (!d.classList || !d.classList.contains("movie") || d.open) return;
    var v = d.querySelector("video");
    if (v) v.pause();
  }, true);
  document.addEventListener("play", function (e) {
    var all = document.querySelectorAll("video");
    for (var i = 0; i < all.length; i++) if (all[i] !== e.target) all[i].pause();
  }, true);
})();
