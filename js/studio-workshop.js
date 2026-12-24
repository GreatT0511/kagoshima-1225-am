/* 実習のプロンプト・シートに貼り付ける設定をコピーする。 */
(function () {
  'use strict';

  const workshop = document.getElementById('studio-workshop');
  if (!workshop) return;

  const status = workshop.querySelector('.status');
  const english = document.documentElement.lang === 'en';
  let statusTimer;

  workshop.addEventListener('click', async function (event) {
    const button = event.target.closest('button[data-copy]');
    if (!button) return;

    const source = document.getElementById(button.dataset.copy);
    if (!source || !workshop.contains(source)) return;

    let message = english ? 'Copied' : 'コピーしました';
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
    } catch {
      // コピー権限がない端末では、閉じた解説内のテキストも開いて選択する。
      for (let node = source.parentElement; node !== workshop; node = node.parentElement) {
        if (node.tagName === 'DETAILS') node.open = true;
      }
      source.scrollIntoView({ block: 'center' });
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(source);
      selection.removeAllRanges();
      selection.addRange(range);
      message = english ? 'Copy the selected text.' : '選択した本文をコピーしてください';
    }

    status.textContent = message;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(function () { status.textContent = ''; }, 3000);
  });
})();
