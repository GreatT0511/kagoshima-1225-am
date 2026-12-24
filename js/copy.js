/* =========================================================
   copy.js — プロンプトボックスのワンクリックコピー＋トースト
   ========================================================= */
(function () {
  'use strict';

  var toast = document.getElementById('toast');
  var toastTimer = null;

  function showToast() {
    if (!toast) return;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2000);
  }

  function copyText(text, box) {
    var done = function () {
      showToast();
      if (box) {
        box.classList.add('copied');
        setTimeout(function () { box.classList.remove('copied'); }, 1200);
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done);
    } else {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  document.addEventListener('click', function (e) {
    var box = e.target.closest('.prompt-box');
    if (!box) return;
    var content = box.querySelector('.prompt-content');
    if (!content) return;
    copyText(content.textContent.trim(), box);
  });
})();
