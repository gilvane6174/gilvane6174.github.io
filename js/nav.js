/*
 * nav.js — スマホのハンバーガーメニュー（ご依頼ページ）
 *  - ボタンで開閉。リンクを押したとき・メニューの外を押したとき・Escキーで閉じる
 *  - JavaScript が動かないときはボタンを出さず、ふつうのメニューのまま表示する
 *  - 外部通信なし。DOM へは属性とクラスの付け外しだけ
 */
(function () {
  "use strict";

  var btn = document.querySelector(".nav-toggle");
  if (!btn) return;
  var menu = document.getElementById(btn.getAttribute("aria-controls"));
  if (!menu) return;
  var head = btn.closest("header");
  var root = document.documentElement;

  function measure() {
    if (head) root.style.setProperty("--ws-head-h", head.offsetHeight + "px");
  }
  function isOpen() { return btn.getAttribute("aria-expanded") === "true"; }
  function setOpen(open) {
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    if (open) { measure(); menu.classList.add("is-open"); }
    else menu.classList.remove("is-open");
  }

  root.classList.add("has-navtoggle");
  btn.hidden = false;
  setOpen(false);
  measure();

  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    setOpen(!isOpen());
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("click", function (e) {
    if (isOpen() && !menu.contains(e.target) && !btn.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isOpen()) { setOpen(false); btn.focus(); }
  });
  window.addEventListener("resize", function () {
    measure();
    if (window.innerWidth > 768 && isOpen()) setOpen(false);
  });
})();
