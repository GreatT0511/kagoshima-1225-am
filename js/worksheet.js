/* =========================================================
   worksheet.js — ワーク記入欄（.write-field）の自動保存
   内容は端末の localStorage にのみ保存され、外部には送信されない
   ========================================================= */
(function () {
  'use strict';

  var PREFIX = 'ws:' + location.pathname.replace(/-en\.html$/, '.html') + ':';
  var clearMessage = document.documentElement.lang === 'en'
    ? 'Clear all your entries on this page?'
    : 'このページの記入内容をすべて消去します。よろしいですか？';
  var fields = document.querySelectorAll('.write-field, .studio-practice [data-save]');

  function autoGrow(el) {
    if (el.tagName !== 'TEXTAREA') return;
    el.style.height = 'auto';
    el.style.height = el.scrollHeight + 'px';
  }

  fields.forEach(function (el, i) {
    var key = PREFIX + (el.id || 'field-' + i);
    var isCheckbox = el.type === 'checkbox';
    try {
      var saved = localStorage.getItem(key);
      if (saved !== null) {
        if (isCheckbox) el.checked = saved === 'true';
        else el.value = saved;
      }
    } catch (e) {}
    autoGrow(el);
    el.addEventListener('input', function () {
      autoGrow(el);
      try { localStorage.setItem(key, isCheckbox ? String(el.checked) : el.value); } catch (e) {}
    });
  });

  /* 「記入を消去」ボタン */
  document.querySelectorAll('.worksheet-clear').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!confirm(clearMessage)) return;
      fields.forEach(function (el, i) {
        if (el.type === 'checkbox') el.checked = false;
        else el.value = '';
        autoGrow(el);
        try { localStorage.removeItem(PREFIX + (el.id || 'field-' + i)); } catch (e) {}
      });
    });
  });

  window.addEventListener('resize', function () {
    fields.forEach(autoGrow);
  });
})();
