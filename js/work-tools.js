/*
 * work-tools.js — ご依頼ページの小さな道具
 *  - 相談用の文面をコピーするボタン、印刷・PDF保存のボタン
 *  - 外部通信なし。JavaScript が動かないときはボタンを出さない
 */
(function () {
  "use strict";
  var tools = document.getElementById("w-tools");
  var src = document.getElementById("w-template");
  var msg = document.getElementById("w-copied");
  if (!tools || !src || !msg) return;
  tools.hidden = false;

  // コピーできない環境では、文面を選択した状態にする
  function selectText() {
    var r = document.createRange();
    r.selectNodeContents(src);
    var s = window.getSelection();
    s.removeAllRanges();
    s.addRange(r);
    msg.textContent = "文面を選択しました。そのままコピーしてください。";
  }
  document.getElementById("w-copy").addEventListener("click", function () {
    if (!navigator.clipboard || !navigator.clipboard.writeText) { selectText(); return; }
    navigator.clipboard.writeText(src.textContent).then(function () {
      msg.textContent = "コピーしました。";
    }, selectText);
  });
  document.getElementById("w-print").addEventListener("click", function () { window.print(); });
})();
