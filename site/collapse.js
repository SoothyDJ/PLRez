/* Makes every titled box on the site collapsible. All boxes start expanded.
   Click the title (or press Enter / Space on it) to close or open the box. */
(function () {
  var path = location.pathname;
  /* [which pages, box selector, title selector inside the box] */
  var rules = [
    [/\/site\/work\/|data-migration/, 'main section', ':scope > h2'],
    [/youtube-pipeline/, '.example', ':scope > h2'],
    [/^\/(index\.html)?$/, 'main > section', 'h2'],
    [/^\/(index\.html)?$/, '.work-group', ':scope > h3'],
    [/workday-test-plan/, '.glass-panel:not(#placeholder):not(#loading)', 'h2, h3, h4'],
    [/ai-agent/, '.card', ':scope > label'],
    [/job-seeker/, '.card:has(.api-row)', 'label'],
    [/job-seeker/, '.input-col', ':scope > label'],
    [/job-seeker/, '.step-card', '.step-title'],
    [/job-seeker/, '.output-card', 'h3'],
    [/support-ops/, '.rounded-xl:not(.max-w-5xl)', 'h3'],
    [/llm-resource/, '.card', 'h3'],
    [/llm-resource/, '.hud-panel', '.hud-label'],
    [/llm-resource/, 'div:has(> h2)', ':scope > h2']
  ];

  var css = document.createElement('style');
  css.textContent =
    '.cb-title{cursor:pointer}' +
    '.cb-title::after{content:"\\25BE";display:inline-block;margin-left:.5em;opacity:.6}' +
    '.cb-title[onclick]::after{content:none}' +
    '.cb-arrow{cursor:pointer;margin-left:.5em;padding:0 .3em}.cb-arrow::after{content:"\\25BE"}.cb-closed .cb-arrow::after{content:"\\25B8"}' +
    '.cb-closed>.cb-title::after,.cb-closed .cb-title::after{content:"\\25B8"}' +
    '.cb-closed>:not(.cb-path),.cb-closed .cb-path:not(.cb-title)>:not(.cb-path){display:none!important}' +
    '.cb-closed{height:auto!important;min-height:0!important;align-self:start}' +
    '.cb-closed .cb-title{margin-bottom:0!important}';
  document.head.appendChild(css);

  function make(box, title) {
    if (box.classList.contains('cb-box') || title.classList.contains('cb-title') || title.style.display === 'none') return;
    box.classList.add('cb-box');
    title.classList.add('cb-title');
    for (var node = title; node !== box; node = node.parentElement) node.classList.add('cb-path');
    title.setAttribute('tabindex', '0');
    title.setAttribute('aria-expanded', 'true');

    function toggle() {
      var closed = box.classList.toggle('cb-closed');
      title.setAttribute('aria-expanded', String(!closed));
    }
    /* A title that already does something on click keeps doing it, and gets its own arrow to toggle. */
    var target = title;
    if (title.hasAttribute('onclick')) {
      target = document.createElement('span');
      target.className = 'cb-arrow';
      title.appendChild(target);
    }
    target.addEventListener('click', function (e) {
      e.stopPropagation();
      toggle();
    });
    title.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  }

  /* The web resume has headings but no boxes: group each heading with what follows it. */
  if (/resume\.html/.test(path)) {
    Array.prototype.forEach.call(document.querySelectorAll('main > h2'), function (h) {
      var box = document.createElement('div');
      h.parentNode.insertBefore(box, h);
      box.appendChild(h);
      while (box.nextSibling && box.nextSibling.nodeName !== 'H2') box.appendChild(box.nextSibling);
      make(box, h);
    });
  }

  rules.forEach(function (r) {
    if (!r[0].test(path)) return;
    Array.prototype.forEach.call(document.querySelectorAll(r[1]), function (box) {
      var title = box.querySelector(r[2]);
      /* a box owns a title only if no smaller box of the same kind sits between them */
      if (title && title.parentElement.closest(r[1]) === box) make(box, title);
    });
  });
})();
