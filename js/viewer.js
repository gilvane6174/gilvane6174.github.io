/*
 * viewer.js — 画面の写真と紹介動画を、ページの上に大きく開く（HOMEとご依頼ページ）
 *  - 右上の「×」、まわりの暗い所、Escキーで閉じる。写真は、写真そのものを押しても閉じる
 *  - 動画は、ページの中の動画をそのまま移して使い、閉じたら止めて元の場所へ戻す
 *  - 使えないブラウザや JavaScript が動かないときは、これまでどおり（写真は別に開き、動画はその場で開く）
 *  - 外部通信なし。見た目は css/base.css の .viewer
 */
(function () {
  "use strict";

  var dialog = document.createElement("dialog");
  if (typeof dialog.showModal !== "function") return;

  dialog.className = "viewer";
  var close = document.createElement("button");
  close.type = "button";
  close.className = "viewer__close";
  close.setAttribute("aria-label", "閉じる");
  close.textContent = "×";
  var stage = document.createElement("div");
  stage.className = "viewer__stage";
  var caption = document.createElement("p");
  caption.className = "viewer__caption";
  dialog.appendChild(close);
  dialog.appendChild(stage);
  dialog.appendChild(caption);
  document.body.appendChild(dialog);

  var video = null, home = null; // 開いている動画と、元の場所

  function open(node, text) {
    stage.appendChild(node);
    caption.textContent = text;
    dialog.setAttribute("aria-label", text);
    document.documentElement.classList.add("has-viewer");
    dialog.showModal();
  }

  function openImage(link) {
    var small = link.querySelector("img");
    var note = link.parentNode.querySelector("figcaption");
    var img = document.createElement("img");
    img.src = link.href;
    img.alt = small.alt;
    img.width = small.width;
    img.height = small.height;
    img.addEventListener("click", function () { dialog.close(); });
    open(img, note ? note.textContent : small.alt);
  }

  function openVideo(box) {
    video = box.querySelector("video");
    home = box;
    open(video, video.getAttribute("aria-label"));
  }

  close.addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (e) {
    if (e.target === dialog || e.target === stage || e.target === caption) dialog.close();
  });
  dialog.addEventListener("close", function () {
    if (video) {
      video.pause();
      home.appendChild(video);
      video = home = null;
    }
    stage.textContent = "";
    document.documentElement.classList.remove("has-viewer");
  });

  document.addEventListener("click", function (e) {
    // 新しいタブで開く操作は、そのまま通す
    if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var link = e.target.closest(".shots a, .w-shots a");
    var summary = e.target.closest(".movie > summary");
    if (!link && !summary) return;
    e.preventDefault();
    if (link) openImage(link);
    else openVideo(summary.parentNode);
  });
})();
