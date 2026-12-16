(function () {
  'use strict';

  var STORAGE_KEY = 'preferred-lang';
  var DEFAULT_LANG = 'zh';

  function applyLanguage(lang) {
    // Show/hide content blocks
    var zhBlocks = document.querySelectorAll('.lang-zh');
    var enBlocks = document.querySelectorAll('.lang-en');

    if (lang === 'zh') {
      for (var i = 0; i < zhBlocks.length; i++) {
        zhBlocks[i].style.display = 'block';
      }
      for (var j = 0; j < enBlocks.length; j++) {
        enBlocks[j].style.display = 'none';
      }
    } else {
      for (var k = 0; k < zhBlocks.length; k++) {
        zhBlocks[k].style.display = 'none';
      }
      for (var l = 0; l < enBlocks.length; l++) {
        enBlocks[l].style.display = 'block';
      }
    }

    // Update navigation link text
    var navLinks = document.querySelectorAll('nav a[data-zh]');
    for (var m = 0; m < navLinks.length; m++) {
      navLinks[m].textContent = lang === 'zh'
        ? navLinks[m].getAttribute('data-zh')
        : navLinks[m].getAttribute('data-en');
    }

    // Update toggle button label
    var btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.textContent = lang === 'zh' ? 'EN' : '中';
    }

    // Update html lang attribute
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    buildToc(lang);
  }

  function buildToc(lang) {
    var tocEl = document.getElementById('page-toc');
    if (!tocEl) return;

    var selector = lang === 'zh' ? '.lang-zh' : '.lang-en';
    var container = document.querySelector(selector);
    if (!container) return;

    var headings = container.querySelectorAll('h1, h2');
    if (headings.length === 0) {
      tocEl.style.display = 'none';
      return;
    }

    var ul = document.createElement('ul');
    for (var i = 0; i < headings.length; i++) {
      var h = headings[i];
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      if (h.tagName === 'H2') {
        li.style.marginLeft = '1em';
      }
      li.appendChild(a);
      ul.appendChild(li);
    }

    var details = document.createElement('details');
    var summary = document.createElement('summary');
    summary.textContent = lang === 'zh' ? '页面目录' : 'Contents';
    details.open = !!tocEl.querySelector('details[open]');
    details.appendChild(summary);
    details.appendChild(ul);
    tocEl.replaceChildren(details);
    tocEl.style.display = '';
  }

  function init() {
    var saved;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    var lang = (saved === 'en' || saved === 'zh') ? saved : DEFAULT_LANG;

    applyLanguage(lang);

    var btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var current = document.documentElement.lang === 'en' ? 'en' : 'zh';
        var next = current === 'zh' ? 'en' : 'zh';
        try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
        applyLanguage(next);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
