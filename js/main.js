/* =========================================================
   main.js — テーマ切替・ページ遷移・ナビ・スクロール演出
   ========================================================= */
(function () {
  'use strict';

  /* ---- テーマ（localStorage 保存。初期適用は <head> のインラインスクリプト） ---- */
  var themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('kagoshima-1225-am:theme', next); } catch (e) {}
    });
  }

  /* 言語を切り替えても同じ実習・事例を開く。 */
  var languageLink = document.querySelector('[data-language-switch]');
  if (languageLink) {
    var alternatePage = languageLink.getAttribute('href');
    function syncLanguageLink() {
      languageLink.setAttribute('href', alternatePage + location.hash);
    }
    syncLanguageLink();
    window.addEventListener('hashchange', syncLanguageLink);
  }

  /* ---- ページ遷移オーバーレイ ---- */
  var overlay = document.querySelector('.page-transition-overlay');
  if (overlay) {
    window.addEventListener('load', function () {
      setTimeout(function () { overlay.classList.add('loaded'); }, 350);
    });
    /* 内部リンクはカーテンを閉じてから遷移する */
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || a.target === '_blank' || a.hasAttribute('download')) return;
      if (/^https?:\/\//.test(href) || /^mailto:/.test(href)) return;
      if (a.pathname === location.pathname && a.search === location.search) return;
      e.preventDefault();
      overlay.classList.remove('loaded');
      overlay.classList.add('exiting');
      setTimeout(function () { window.location.href = href; }, 450);
    });
    /* bfcache から戻ったときにカーテンが残らないように */
    window.addEventListener('pageshow', function (e) {
      if (e.persisted) {
        overlay.classList.remove('exiting');
        overlay.classList.add('loaded');
      }
    });
  }

  /* ---- ナビ（スクロールで背景を出す） ---- */
  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- ドロワー（モバイルメニュー） ---- */
  var drawer = document.getElementById('drawer');
  var backdrop = document.getElementById('drawerBackdrop');
  var navToggle = document.getElementById('navToggle');
  var drawerClose = document.getElementById('drawerClose');
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    if (backdrop) backdrop.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (navToggle) navToggle.addEventListener('click', function () { setDrawer(true); });
  if (drawerClose) drawerClose.addEventListener('click', function () { setDrawer(false); });
  if (backdrop) backdrop.addEventListener('click', function () { setDrawer(false); });
  if (drawer) drawer.addEventListener('click', function (e) {
    if (e.target.closest('a')) setDrawer(false);
  });

  /* ---- スクロール演出（控えめなフェードイン。JSが動かない環境でも読めるよう
          data-animate は付けすぎない） ---- */
  var animated = document.querySelectorAll('[data-animate]');
  if (animated.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
      animated.forEach(function (el) { io.observe(el); });
    } else {
      animated.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  /* ---- 画像ライトボックス（.screenshot img をタップで全画面、再タップで実寸） ---- */
  var shots = document.querySelectorAll('.screenshot img');
  if (shots.length) {
    var lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.hidden = true;
    lb.innerHTML = '<img alt=""><button type="button" class="lightbox-close"><span class="material-symbols-outlined">close</span></button>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector('img');
    var lbClose = lb.querySelector('.lightbox-close');
    lbClose.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Close' : '閉じる');
    function closeLb() {
      lb.hidden = true;
      lb.classList.remove('is-actual');
      document.body.style.overflow = '';
    }
    shots.forEach(function (img) {
      img.addEventListener('click', function () {
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt;
        lb.hidden = false;
        document.body.style.overflow = 'hidden';
      });
    });
    lbImg.addEventListener('click', function (e) {
      e.stopPropagation();
      lb.classList.toggle('is-actual');
    });
    lbClose.addEventListener('click', closeLb);
    lb.addEventListener('click', closeLb);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lb.hidden) closeLb();
    });
  }
})();
